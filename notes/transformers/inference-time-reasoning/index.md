---
layout: note-detail
breadcrumb_child_label_en: "16. Inference-time computation and answer selection"
breadcrumb_child_label_fr: "16. Calcul à l’inférence et sélection des réponses"
breadcrumb_child_label_zh: "16. 推理时计算与答案选择"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/verifiable-rewards/"
note_next_url: "/notes/transformers/decoding/"
note_template: unified-v1
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Distinguish three ways to spend a test-time budget and calculate the success rates of independent sampling and majority voting.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="evaluate" lab_label="Lab 6 · Paired evaluation" experiment="stopping-explorer" experiment_label="Try a stopping rule" %}
{:/nomarkdown}

Fix a trained model and one problem \(x\). You can afford three attempts. Let \(C_i=1\) if attempt \(i\) is correct and \(C_i=0\) otherwise. After seeing the attempts, a selector returns the answer at index \(I\in\{1,2,3\}\).

Two events now matter. A correct answer was *available* if \(\max_i C_i=1\). A correct answer was *returned* if \(C_I=1\). With outcomes \((C_1,C_2,C_3)=(0,1,0)\), only a selector choosing \(I=2\) succeeds. How much does sampling three times gain under each criterion?

### One long attempt, several attempts, or a search {#one-long-attempt-several-attempts-or-a-search}

A *trajectory* \(Y_i=(Y_{i1},\ldots,Y_{i m_i})\) is one generated token sequence from the prompt until stopping, with length \(m_i\). Even with fixed weights \(\theta\), repeated sampling from \(\pi_\theta(\cdot\mid x)\) can produce different \(Y_i\). A system can allow each trajectory more reasoning tokens, sample several fresh trajectories, or expand partial solutions and score them. These create different response procedures at fixed model weights. For \(k\) attempts with generated lengths \(m_i\), \(\sum_i m_i\) counts generated tokens. Shared prompt processing, parallelism, and verification costs complicate the conversion to latency or money.

\begin{definition}[[Definition 16.1 (At-least-one success on one prompt).](#oracle-coverage){: .note-permalink}]
For \(k\) attempts independent conditional on \(x\), let \(p_x=P(C_i=1\mid x)\) be the common single-attempt success probability. The complement of coverage is \(k\) failures, each with probability \(1-p_x\), so
\[
P(\text{at least one success}\mid x)=1-(1-p_x)^k.
\]
**The formula counts a problem as solved whenever any attempt is correct. Returning a correct answer also requires selecting one of those successful attempts.** When \(x\) varies, the benchmark quantity is \(\mathbb E_x[1-(1-p_x)^k]\).
\end{definition}
{: #oracle-coverage data-result-number="16.1"}

\begin{example}[[Worked example 16.2 (Three samples with two answer classes).](#vote-three){: .note-permalink}]
Assume each attempt independently returns one of exactly two final answers and is correct with probability \(p=0.6\). With three samples,
\[
P(\text{any correct})=1-0.4^3=0.936,\qquad
P(\text{majority correct})=3(0.6)^2(0.4)+(0.6)^3=0.648.
\]
Majority voting can be executed without ground truth. The oracle figure answers a coverage question. For open-ended strings, a voting procedure must also specify how to extract and canonicalize answers and break ties.
\end{example}
{: #vote-three data-result-number="16.2"}

### Separating generation from selection {#candidate-versus-selection}

Return to the correctness indicators \(C_i\) on a fixed prompt \(x\), and write \(p=p_x\). For two i.i.d. attempts, the number correct is \(N=C_1+C_2\). Its probabilities for \(N=0,1,2\) are \((1-p)^2\), \(2p(1-p)\), and \(p^2\). Let \(s=P(C_I=1\mid N=1,x)\) be the selector's accuracy on a mixed pair. It always returns one of the two. Then

\[
P(\text{returned answer correct}\mid x)=p^2+2p(1-p)s.
\]

With \(p=0.6\), random selection (\(s=1/2\)) gives \(0.60\), a selector with \(s=0.75\) gives \(0.72\), and a perfect selector gives \(0.84=1-(1-0.6)^2\). This isolates the mechanism behind the gain. A better generator changes \(p\). A better selector changes \(s\). A report giving only final accuracy may be consistent with many pairs \((p,s)\).

If two attempts have the same marginal \(p\) but are dependent even conditional on \(x\), the general coverage identity is \(2p-P(C_1=C_2=1\mid x)\). Perfectly duplicated attempts give coverage \(p\). Reusing a sampled prefix or a deterministic solution may therefore change the interpretation of “two attempts.”

### What a comparison must hold fixed {#what-a-comparison-must-hold-fixed}

Let \(S(M,a,B)\) denote the score of model \(M\) under answer procedure \(a\) and budget \(B\). A same-model comparison varies \(a\) or \(B\). A matched model comparison uses the same \(a,B\) across models. With performance and cost measured for several configurations, keep configurations for which another configuration cannot improve one quantity without worsening the other. OpenAI’s o1 evaluation provides a concrete single-sample, consensus, and reranking comparison in <a href="../reading-openai/">chapter 21</a>. <a href="#source-o1" aria-label="Source 1">[1]</a>

### What does early stopping buy when an answer can be checked? {#stopping-budget}

For a fixed problem, make independent attempts of equal cost, each correct with probability \(p>0\). A perfect verifier lets us stop at the first success. Cap the search at \(k\) attempts, recording failure if none succeeds. Running all \(k\) attempts has the same chance of finding an answer. Does it have the same cost?

Let \(N\) be the number of attempts actually made. Attempt \(j\) is reached exactly when the preceding \(j-1\) attempts failed. Therefore
\[
P(\text{success})=1-(1-p)^k,\qquad
\mathbb E N=\sum_{j=1}^k P(N\ge j)
=\frac{1-(1-p)^k}{p}.
\]
At \(p=1/4,\ k=4\), success probability is \(175/256\simeq0.684\) and expected cost is \(175/64\simeq2.734\) attempts. The fourth attempt is bought only on the \((3/4)^3\) fraction of problems still unresolved. If the checker accepts incorrect solutions, an early stop can discard a later correct answer.

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<script type="module" src="../study.js"></script>
{:/nomarkdown}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-different-difficulties" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-different-difficulties">Exercise 16.1.</a></strong> Half the questions have \(p_x=0.2\) and half have \(p_x=0.8\). Calculate the expected two-attempt coverage. Compare with inserting the mean \(p\) into the formula.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Evaluate the failure probability conditionally before averaging over questions.

</details>

<details markdown="1">
<summary>Solution</summary>

Fix a question first. If its single-attempt success probability is \(p_x\), two independent attempts both fail with probability \((1-p_x)^2\). Thus \(g(p_x)=1-(1-p_x)^2=2p_x-p_x^2\). Evaluate before averaging: the hard and easy success rates are \(1-0.8^2=0.36\) and \(1-0.2^2=0.96\). Their mean is \(0.66\).

Now let \(\mu=\mathbb E[p_X]\). Replacing every question by one of average difficulty gives \(g(\mu)=2\mu-\mu^2\), whereas the actual mean coverage is \(2\mu-\mathbb E[p_X^2]\). The difference is

\[
g(\mu)-\mathbb E[g(p_X)]=\mathbb E[p_X^2]-\mu^2=\operatorname{Var}(p_X)=0.09.
\]

Substitution at \(\mu=0.5\) gives \(0.75\). Both attempts in the experiment face the same question. A first failure is evidence that this particular question was difficult. Independent draws of a fresh question for each attempt would instead justify the pooled calculation.

</details>

</li>

<li id="exercise-infer-selector" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-infer-selector">Exercise 16.2.</a></strong> Two independent attempts at a fixed prompt each succeed with probability \(0.4\). A selection system returns a correct answer with probability \(0.52\). Estimate its success rate when exactly one candidate is correct. Could any selector returning only one of those two candidates achieve \(0.7\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use \(p^2\) for the probability of two correct candidates and \(2p(1-p)\) for the probability of a mixed pair. Which term depends on the selector's accuracy \(s\)?

</details>

<details markdown="1">
<summary>Solution</summary>

Both are correct with probability \(0.4^2=0.16\) and a mixed pair occurs with probability \(2(0.4)(0.6)=0.48\). Solve \(0.52=0.16+0.48s\) to get \(s=0.75\). Even a perfect selector succeeds on only \(0.16+0.48=0.64\) of cases. A claim of \(0.7\) would require changing an assumption, such as allowing the selector to produce a new answer.

</details>

</li>

<li id="exercise-third-attempt" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-third-attempt">Exercise 16.3.</a></strong> Derive the incremental gain in ideal coverage when increasing from \(k\) to \(k+1\) independent attempts on the same prompt. Compare the third attempt at \(p=0.2\) and \(p=0.8\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

An extra success changes coverage only if every earlier attempt failed.

</details>

<details markdown="1">
<summary>Solution</summary>

The event of new coverage is \(k\) failures followed by one success. Its probability is \((1-p)^k p\), also the difference between \(1-(1-p)^{k+1}\) and \(1-(1-p)^k\). At \(k=2\) this is \(0.8^2(0.2)=0.128\) for the harder question and \(0.2^2(0.8)=0.032\) for the easier one. This comparison assumes a selector capable of recognizing a correct candidate; it does not directly give the marginal gain of majority voting.

</details>

</li>

<li id="exercise-search-or-retry" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-search-or-retry">Exercise 16.4.</a></strong> A verifier always accepts a correct solution and accepts a wrong solution with probability \(1/3\). Attempts are independent, \(p=1/4\), and a rejected last attempt counts as failure. Stop on the first acceptance or after two attempts. Compute true returned accuracy, coverage of two pre-generated attempts, and expected attempts used.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

For one attempt, split the outcomes into correct acceptance, false acceptance and rejection.

</details>

<details markdown="1">
<summary>Solution</summary>

The probabilities are \(1/4,\ (3/4)(1/3)=1/4,\ 1/2\). A correct answer is returned on the first attempt or after a rejection, giving \(1/4+(1/2)(1/4)=3/8\). Coverage of two pre-generated attempts is \(1-(3/4)^2=7/16\). Expected attempts used are \(1+1/2=3/2\). The difference in accuracy includes paths where the first wrong answer is accepted and the unused second attempt would have been correct.

</details>

</li>

</ol>

<p class="tf-onward">Each attempt is a sequence of token draws. Changing how those draws are made can alter the answer distribution or just its sampling cost. <a href="../decoding/">Sampling, sequence probabilities, and speculative decoding →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-o1"><a href="https://openai.com/index/learning-to-reason-with-llms/">OpenAI (September 2024), “Learning to reason with LLMs,” Evals</a></li>
<li id="source-pass"><a href="https://arxiv.org/abs/2107.03374">Chen et al. (2021), evaluating language models trained on code, §2.1 and Appendix A</a></li>
<li id="source-r1"><a href="https://arxiv.org/abs/2501.12948">DeepSeek-AI (2025), DeepSeek-R1, §§2.2–2.4</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
