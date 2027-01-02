---
layout: note-detail
breadcrumb_child_label_en: "10. Data mixtures, duplication, and leakage"
breadcrumb_child_label_fr: "10. Mélanges de données, doublons et fuites"
breadcrumb_child_label_zh: "10. 数据混合、重复与泄漏"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/from-prompt-to-probabilities/"
note_next_url: "/notes/transformers/scaling-laws/"
note_template: unified-v1
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Derive the pretraining loss \(L_\alpha(\theta)\) for a mixture of sources with token shares \(\alpha_j\), then quantify the effect of repeating a document.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="allocation" lab_label="Lab 3 · Compute allocation" %}
{:/nomarkdown}

During *pretraining*, imagine sampling one prediction position from the corpus. Record its source \(J\) (say, prose or code), its prefix \(X\), and the observed next token \(Y\). The loss of that observation is \(-\log p_\theta(Y\mid X)\).

Two laboratories can use the same decoder, optimizer, and token budget, yet train toward different predictions. What changes if one draws most of its tokens from prose and the other from code?

### Sampling distributions are modeling decisions {#sampling-distributions-are-modeling-decisions}

For \(K\) sources let \(\alpha_j=P(J=j)\) be the token share of source \(j\), and \(P_j\) the law of \((X,Y)\) given \(J=j\). Its mean loss is \(L_j(\theta)=\mathbb E_{P_j}[-\log p_\theta(Y\mid X)]\). Averaging over the source gives the mixture loss
\[
L_\alpha(\theta)=\sum_{j=1}^K\alpha_j L_j(\theta),\qquad \sum_j\alpha_j=1 .
\]
Filtering changes a component \(P_j\). Oversampling changes a mixture weight \(\alpha_j\). If sources have different risks, the validation ranking depends on the population over which the risk is averaged. A fall in \(L_\alpha\) can conceal a rise in one \(L_j\). Evaluate each source separately to find out. Document quality filtering, near-duplicate removal, and source mixtures are empirical design choices. <a href="#source-data" aria-label="Source 1">[1]</a> <a href="#source-gpt3" aria-label="Source 2">[2]</a>

\begin{example}[[Worked example 10.1 (A ranking that reverses).](#mixture-ranking){: .note-permalink}]
For prose and code, suppose held-out mean losses are \((1.0,2.0)\) for model A and \((1.2,1.4)\) for B. Let \(a\) be the prose share of target tokens. Then
\[
L_A(a)=2-a,\qquad L_B(a)=1.4-0.2a,\qquad L_A-L_B=0.6-0.8a.
\]
A wins when \(a>0.75\). At \(a=0.9\) the losses are \(1.10\) and \(1.22\). At \(a=0.5\) they are \(1.50\) and \(1.30\). **Changing the fraction of prose tokens reverses which model has the lower average loss.**
\end{example}
{: #mixture-ranking data-result-number="10.1"}

### Which conditional distribution does the mixture favor? {#source-given-prefix}

Return to a particular prefix \(X=x\). Suppose the predictor sees \(x\) but does not see the source label \(J\). Under log loss its target is \(P(Y=y\mid X=x)\). The relevant source share is now \(w_j(x)=P(J=j\mid X=x)\), which can differ from the corpus share \(\alpha_j\). All variables here are discrete. For \(P(X=x)>0\),

\[
w_j(x)=P(J=j\mid X=x)=\frac{\alpha_j P_j(X=x)}{\sum_i\alpha_iP_i(X=x)},\qquad
P(Y=y\mid x)=\sum_j w_j(x)P_j(Y=y\mid x).
\]

For example, let \(\alpha_{\mathrm{prose}}=\alpha_{\mathrm{code}}=1/2\). If \(P_{\mathrm{prose}}(X=x)=0.01\) and \(P_{\mathrm{code}}(X=x)=0.09\), then \(w_{\mathrm{code}}(x)=0.09/(0.01+0.09)=0.9\). If the next token is a closing parenthesis with probabilities \(0.2\) and \(0.8\) respectively, its mixture probability is \(0.1(0.2)+0.9(0.8)=0.74\). A naive half-and-half average gives \(0.50\) because it discards the evidence about source in the observed prefix.

At this prefix write \(q_y=P(Y=y\mid X=x)\) for the true next-token law, and \(p_y\) for a proposed probability with \(p_y>0\) wherever \(q_y>0\). The increase in expected loss over using \(q\) is
\[
\sum_{y:q_y>0}q_y(-\log p_y+\log q_y)=D_{\mathrm{KL}}(q\Vert p)\ge0.
\]
Equality holds at \(p=q\). A model that can fit each prefix freely would learn this conditional law. A finite network with shared weights \(\theta\) may have to trade accuracy at one prefix for accuracy at another.

### Duplicates act as weights {#duplicates-act-as-weights}

If document \(i\) contributes \(n_i\) tokens, mean loss \(\ell_i\), and appears \(m_i\) times, the corpus objective is \(\sum_i m_i n_i\ell_i/\sum_i m_i n_i\). A frequently mirrored page can influence estimation as strongly as many independently authored pages. **Deduplicating exact copies changes the objective.** Grouping near-duplicates before splitting also reduces the chance that validation contains paraphrases of training examples. <a href="#source-data" aria-label="Source 1">[1]</a>

### Leakage in an apparently random split {#leakage-in-an-apparently-random-split}

Assign each copy independently to training with probability \(a\). For a cluster of \(m\) copies, the probability that the cluster appears on both sides is
\[
1-a^m-(1-a)^m .
\]
For \(a=0.8,m=5\), this is \(0.672\). An independently randomized split of rows can therefore yield substantially dependent train and test content. A cluster-level split places all copies on one side. The appropriate cluster depends on the deployment question, for example a document family, author, or time period.

### Can a validation sample answer a different deployment question? {#reweight-validation}

Suppose the validation tokens are three quarters prose and one quarter code, while deployment is half of each. Keep the within-source token distributions fixed. A plain validation mean estimates performance under the first set of shares. To estimate the second risk, multiply a prose token’s loss by \(0.5/0.75=2/3\) and a code token’s loss by \(0.5/0.25=2\), then average over validation tokens.

More generally, let \(a_j\) and \(b_j\) be the validation and deployment probabilities for source \(j\), and \(L_j\) its common conditional mean loss. If \(a_j>0\) wherever \(b_j>0\), then
\[
\mathbb E_{\mathrm{val}}\!\left[\frac{b_J}{a_J}\ell\right]=\sum_j a_j\frac{b_j}{a_j}L_j=\sum_j b_jL_j .
\]
The equality justifies reweighting when only the mix changes. A source absent from validation has no measured \(L_j\). A source that appears in one long document can receive a large weight while supplying very little independent evidence.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-weight-per-document" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-weight-per-document">Exercise 10.1.</a></strong> Two documents have 100 and 900 tokens, with mean losses 1 and 3. Compare equal-token and equal-document weighting. How many total copies of the first document produce equal document contributions under token weighting?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Document \(i\) contributes \(m_i n_i\) scored tokens if its \(n_i\) targets appear in \(m_i\) copies. Normalize those counts to find the document weights.

</details>

<details markdown="1">
<summary>Solution</summary>

Choose a token uniformly from the 1,000 tokens. The probabilities of landing in the documents are \(100/1000\) and \(900/1000\), giving mean loss \(0.1(1)+0.9(3)=2.8\). Choosing a document uniformly and averaging its token loss instead gives \(0.5(1)+0.5(3)=2\).

With \(m\) total copies of the short document, its token share becomes \(100m/(100m+900)\). Setting that share equal to \(1/2\) yields \(100m=900\), hence \(m=9\): eight added copies. This equalizes objective weights while repeating exactly the same content.

</details>

</li>

<li id="exercise-change-mixture" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-change-mixture">Exercise 10.2.</a></strong> In the prefix example, reduce the code share to \(1/4\). Compute the new posterior code share at that prefix and the new probability of a closing parenthesis. Which inputs to the calculation were held fixed?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Multiply each source share by its prefix probability before normalizing.

</details>

<details markdown="1">
<summary>Solution</summary>

The two joint masses are \(0.75(0.01)=0.0075\) for prose and \(0.25(0.09)=0.0225\) for code. The posterior code share is \(0.0225/0.03=0.75\). The closing probability becomes \(0.25(0.2)+0.75(0.8)=0.65\). Only the source proportions changed. The within-source prefix frequencies and target laws remained fixed, and the rarer code source still supplies most occurrences of this prefix.

</details>

</li>

<li id="exercise-duplicate-split" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-duplicate-split">Exercise 10.3.</a></strong> Split copies independently, with training probability \(a=0.8\). For a family of two identical copies, find the probability the family appears on both sides. Given that a specified copy is in validation, find the probability its twin is in training. Why are the two answers different?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Enumerate the two possible orders of a split family. In the conditional question the side of one copy is already known.

</details>

<details markdown="1">
<summary>Solution</summary>

The disjoint orders (train, validation) and (validation, train) each have probability \(0.8(0.2)\), summing to \(0.32\). Conditioning on the specified copy being in validation leaves its twin's independent assignment untouched, so the conditional probability is \(0.8\). The first denominator includes all families, the second includes only cases in which the specified copy is evaluated. Assigning the family as one unit makes both kinds of cross-split leakage impossible for this pair.

</details>

</li>

<li id="exercise-missing-domain" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-missing-domain">Exercise 10.4.</a></strong> You observe losses of 1 nat on prose and 2 nats on code, and have no medical documents. Deployment is \(40\%\) prose, \(40\%\) code and \(20\%\) medical text. If an external study justifies \(1\le L_{\mathrm{med}}\le4\) for this same model and population, bound deployment loss. What happens without that upper bound?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Split the target risk into a measured contribution and a term containing the unobserved conditional mean.

</details>

<details markdown="1">
<summary>Solution</summary>

Treat the first two domain means as given. Their weighted contribution is \(0.4(1)+0.4(2)=1.2\). Adding the external interval gives \(1.2+0.2[1,4]=[1.4,2.0]\) nats. With no finite upper bound, probabilities assigned to medical targets can approach zero, so the upper bound on mean log loss disappears. More prose observations cannot estimate the missing conditional risk.

</details>

</li>

</ol>

<p class="tf-onward">Once the data mix is specified, how should a fixed training budget be divided between tokens and parameters? <a href="../scaling-laws/">Compute budgets and scaling laws →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-data"><a href="https://arxiv.org/abs/2107.06499">Lee et al. (2022), experiments on training data deduplication</a></li>
<li id="source-gpt3"><a href="https://arxiv.org/abs/2005.14165">Brown et al. (2020), “Language models are few-shot learners,” §2</a></li>
<li id="source-stanford"><a href="https://cs336.stanford.edu/">Stanford CS336, Language Modeling from Scratch, assignments on training, systems and evaluation</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
