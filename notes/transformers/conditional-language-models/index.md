---
layout: note-detail
breadcrumb_child_label_en: "1. From multinomial regression to next-token prediction"
breadcrumb_child_label_fr: "1. De la régression multinomiale à la prédiction du prochain jeton"
breadcrumb_child_label_zh: "1. 从多项逻辑回归到下一词元预测"
note_back_url: "/notes/transformers/"
note_next_url: "/notes/transformers/tokenization-and-targets/"
note_template: unified-v1
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Derive a next-token law \(p_\theta(x_{t+1}\mid x_{1:t})\) from multinomial regression and use it to score a whole sequence.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="pack" lab_label="Lab 1 · Packed targets" %}
{:/nomarkdown}

### A regression problem with a prefix as the covariate {#a-regression-problem-with-a-prefix-as-the-covariate}

Read “The capital of Canada is Ottawa.” Treat each word as one *token* \(x_j\), and stop before Ottawa. The observed *prefix* is \(x_{1:5}=(\text{The},\text{capital},\text{of},\text{Canada},\text{is})\). The observed response is \(x_6=\text{Ottawa}\).

**In a multinomial regression, the prefix \(x_{1:t}\) supplies the covariates and the next token \(x_{t+1}\) supplies the observed category.** Before seeing \(x_{t+1}\), we want a probability for each possible continuation.

Change Canada to France. Both prefixes end in \(x_5=\text{is}\), so a predictor that sees only \(x_5\) must give them the same odds of Ottawa versus Paris. A predictor that sees \(x_{1:5}\) can change those odds. For now each city occupies one token. <a href="../tokenization-and-targets/">Chapter 2</a> shows how to handle words that occupy several.

Assume a finite vocabulary \(\mathcal V\) of size \(V\). If you know [matrix multiplication](/notes/linear-algebra/) and [conditional probability](/notes/probability-theory/), you can begin here. In the next equation, the *hidden state* \(h_t=f_\theta(x_{1:t})\) is a vector of covariates computed from the prefix. The *readout* maps \(h_t\) to one score \(z_v\) for each possible response \(v\in\mathcal V\). The parameters that construct the covariates can themselves be learned from text.

\begin{definition}[[Definition 1.1 (Next-token distribution).](#conditional-readout){: .note-permalink}]
Let \(h_t=f_\theta(x_{1:t})\in\mathbb R^d\) summarize the prefix. Give each candidate \(v\) a weight vector \(w_v\in\mathbb R^d\) and intercept \(b_v\). Its *logit* \(z_v\in\mathbb R\) is the score before normalization. Normalizing the exponentiated logits gives a categorical distribution:
\[
z_v=w_v^\top h_t+b_v,\qquad
p_\theta(v\mid x_{1:t})=\frac{\exp z_v}{\sum_{u\in\mathcal V}\exp z_u}.
\]
The parameter symbol \(\theta\) includes the readout and the parameters that construct \(h_t\). A prediction uses their current values.
\end{definition}
{: #conditional-readout data-result-number="1.1"}

For a statistical interpretation, fix the prefix, abbreviate \(p_v=p_\theta(v\mid x_{1:t})\), and choose a reference class \(u\). Write the multinomial log odds as \(\log(p_v/p_u)=\eta_v\) with \(\eta_u=0\). Exponentiating gives \(p_v=p_u e^{\eta_v}\). Since the probabilities sum to one, \(p_u=(\sum_v e^{\eta_v})^{-1}\). This is exactly the softmax formula with \(\eta_v=z_v-z_u\). The sum in its denominator runs over candidate next tokens for *one fixed prefix*. When the prefix changes, its feature vector and every candidate's score can change together.

### Which part changes when the country changes? {#which-part-changes-when-the-country-changes}

For tokens \(v,u\), the denominator cancels:
\[
\log\frac{p_\theta(v\mid x_{1:t})}{p_\theta(u\mid x_{1:t})}
=(w_v-w_u)^\top h_t+(b_v-b_u).
\]
Let \(h_C,h_F\) denote the hidden vectors computed from the Canada and France prefixes above. Subtracting the two log odds removes the intercepts. The change is \((w_v-w_u)^\top(h_C-h_F)\). Thus a change in the hidden vector matters for this comparison only through its projection onto one direction.

\begin{example}[[Worked example 1.2 (A two-dimensional readout).](#two-capitals){: .note-permalink}]
Use the vocabulary (Ottawa, Paris, other) and zero intercepts. Let \(w_O=(1,0)^\top,w_P=(0,1)^\top,w_A=0\). Suppose \(h_C=(\log 4,0)^\top\) and \(h_F=(0,\log 4)^\top\). For Canada the three dot products are \((\log 4,0,0)\). Exponentiate each to get \((4,1,1)\), then divide by their sum, 6. Changing the country exchanges the first two scores, giving
\[
p(\cdot\mid C)=\tfrac16(4,1,1),\qquad p(\cdot\mid F)=\tfrac16(1,4,1).
\]
The Ottawa-to-Paris odds change from \(4\) to \(1/4\). We supplied the two hidden vectors by hand. The next eight lessons construct a model that can learn such vectors from examples.
\end{example}
{: #two-capitals data-result-number="1.2"}

### Turning a conditional model into a sequence model {#turning-a-conditional-model-into-a-sequence-model}

Take the two-token text “Birds fly” and supply a special starting symbol \(B\). Suppose \(p_\theta(\mathrm{Birds}\mid B)=1/4\) and \(p_\theta(\mathrm{fly}\mid B,\mathrm{Birds})=1/2\). The probability of that two-token prefix is their product, \(1/8\). Its total negative log-likelihood is \(-\log(1/8)=\log 8\). Averaging over its two observed targets gives \((\log 8)/2\). This scores the first two tokens. To score the event that the text also ends here, multiply by the conditional probability of an end marker after “Birds fly,” namely \(p_\theta(E\mid B,\mathrm{Birds},\mathrm{fly})\) for an end marker \(E\).

For a general sequence, condition on the supplied start symbol throughout and suppress it in the notation. The chain rule gives the probability of an observed prefix and the training loss on its \(T\) targets:
\[
p_\theta(x_{1:T})=\prod_{t=1}^{T}p_\theta(x_t\mid x_{1:t-1}),\qquad
L(\theta)=-\frac1T\sum_{t=1}^T\log p_\theta(x_t\mid x_{1:t-1}).
\]
To score an explicitly terminated sequence, include its end-of-sequence symbol as the last target. No independence between positions is assumed. Training observes the earlier tokens in each factor. Generation samples a token and includes it in the next prefix. Throughout the note a plain logarithm is natural and its negative log-probability is measured in *nats*. Using base two measures the same information in bits. This is the autoregressive objective used in GPT-style language models. <a href="#source-gpt3" aria-label="Source 1">[1]</a>

### What does fitting a language model estimate? {#what-the-parameters-learn}

Suppose ten training prefixes are identical and have just two observed continuations, seven instances of \(A\) and three of \(B\). Temporarily give this prefix its own unrestricted probability \(q\) for \(A\). Its negative log-likelihood per target is

\[
L(q)=-\tfrac7{10}\log q-\tfrac3{10}\log(1-q),\qquad L'(q)=\frac{q-0.7}{q(1-q)}.
\]

The derivative changes sign at \(q=0.7\). Thus the best prediction for this prefix is a distribution, even though each training row has a single observed answer. Most long prefixes occur too rarely for such separate estimates. **A Transformer shares the map \(f_\theta\) across prefixes, so an update from one example can change other predictions.** In <a href="../learning-features/#readout-coordinate">chapter 3</a> we compute one such update.

For the calculations ahead, a *decoder* will mean a network that reads an ordered prefix and predicts the next token. A parameter persists across examples, such as the weight \(w_v\). A hidden vector is computed anew from each prefix, such as \(h_t\). First ask which quantities are observed, then which are computed at the current parameters, and finally which are updated during training.

**Reading the examples.** First cover the next token and predict how its probability will change if you edit one earlier word. Then trace the change through the equations. Chapters 1–4 fit a categorical predictor, chapters 5–9 construct its features, and the <a href="../from-prompt-to-probabilities/#decoder-trace">two-token decoder</a> lets you change a token or take a gradient step. The <a href="../labs/">six Python labs</a> reproduce selected calculations from the chapters.

### How much is the country name worth? {#value-of-context}

Imagine training on just these two prefixes, equally often. Give the next word only two possibilities. After “Canada is,” Ottawa occurs four times in five. After “France is,” it occurs once in five. A model that reads only the last word sees “is” in both groups. Which probability should it report?

Let \(q\) be its probability for Ottawa. Pooling the groups gives five Ottawas per ten observations, so the fitted value is \(q=1/2\). Its average loss is \(\log 2\). With the country visible, we can fit \(4/5\) and \(1/5\) separately. Write \(H(p)=-p\log p-(1-p)\log(1-p)\). Both groups now contribute \(H(4/5)\). The reduction is \(\log 2-H(4/5)\simeq0.193\) nats per prediction. Almost one fifth of a nat is lost by discarding a single earlier word in this corpus.

For readers familiar with entropy, the same calculation works for any finite prefix \(X\), its last token \(W\), and the next token \(Y\). At the two true conditional laws, subtract their expected log losses to obtain
\[
H(Y\mid W)-H(Y\mid X)=\mathbb E\!\left[\log\frac{P(Y\mid X)}{P(Y\mid W)}\right]=I(Y;X\mid W).
\]
The last equality uses the fact that \(W\) is determined by \(X\). This *conditional mutual information* is the gain available from context. A fitted model can realize less of it. Chapters 5–9 build the mechanism that carries the earlier word to the prediction.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-odds-and-loss" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-odds-and-loss">Exercise 1.1.</a></strong> In the toy readout, move from \(h_C\) to \(h_C+(0,\log 2)^\top\). What happens to the probability of Ottawa and to its loss if Ottawa is the observed token?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the masses \(e^{z_v}\) for all three classes. Ottawa's numerator \(e^{z_O}\) stays fixed. Which term changes in \(\sum_v e^{z_v}\)?

</details>

<details markdown="1">
<summary>Solution</summary>

Only the Paris coordinate of the hidden vector changes. The three new scores are \((\log 4,\log 2,0)\), so the positive masses are \((4,2,1)\). Their sum rises from 6 to 7 while Ottawa's mass stays 4. Its conditional probability falls from \(4/6\) to \(4/7\).

For an observed Ottawa the change in loss is

\[
-\log(4/7)+\log(4/6)=\log\!\left(\frac{4/6}{4/7}\right)=\log(7/6)>0.
\]

Had Paris been observed, the direction would differ. Its probability rises from \(1/6\) to \(2/7\). The observed category determines which component the likelihood scores.

</details>

</li>

<li id="exercise-reading-a-prefix" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-reading-a-prefix">Exercise 1.2.</a></strong> A two-token prefix \((A,B)\) has probability \(0.12\). The model gives \(P(A)=0.4\). Recover \(P(B\mid A)\). If this prefix is followed by an end marker with conditional probability \(0.5\), what is the probability of the terminated document?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write the chain rule twice, including the end marker only in the second product.

</details>

<details markdown="1">
<summary>Solution</summary>

Let \(q=P(B\mid A)\). The two-token event has probability \(0.4q=0.12\), hence \(q=0.3\). Requiring the document to stop imposes one more condition:

\[
P(A,B,E)=P(A)P(B\mid A)P(E\mid A,B)=0.4(0.3)(0.5)=0.06.
\]

The remaining \(0.06\) of prefix probability belongs to continuations that begin with the same two tokens and continue past them.

</details>

</li>

<li id="exercise-sharing-a-feature" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-sharing-a-feature">Exercise 1.3.</a></strong> Two prefixes have different last words but produce the same \(h\). Can a fixed linear softmax readout give them different next-token distributions? Does observing the same probability vector imply their hidden vectors are equal?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Check the forward implication in the softmax equation. For the converse, try a two-dimensional vector and weights that read only its first coordinate.

</details>

<details markdown="1">
<summary>Solution</summary>

For every candidate \(v\), equal hidden vectors give the same \(w_v^\top h+b_v\), so every normalized probability is identical. To examine the converse, take two classes with \(w_A=(1,0)^\top\), \(w_B=(0,0)^\top\) and zero biases. Both \((1,0)^\top\) and \((1,7)^\top\) give logits \((1,0)\) and hence \(p_A=e/(e+1)\). The second coordinate is invisible to this readout. More generally, the odds see only projections onto differences \(w_v-w_u\).

</details>

</li>

<li id="exercise-unequal-countries" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-unequal-countries">Exercise 1.4.</a></strong> Three quarters of the prefixes now mention Canada. The continuation probabilities stay \(4/5\) and \(1/5\). What should the predictor that sees only “is” do, and how much is the missing country worth now?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Pool next-token counts before taking logarithms. Condition on the country for the second loss.

</details>

<details markdown="1">
<summary>Solution</summary>

The pooled Ottawa probability is \((3/4)(4/5)+(1/4)(1/5)=13/20\). Its optimal loss is \(H(13/20)\simeq0.6474\). Reading the country still gives loss \(H(4/5)\simeq0.5004\), since the binary entropies of \(4/5\) and \(1/5\) agree. The gain falls to about \(0.1470\) nats. The country is easier to guess from its overall frequency, so observing it adds less information.

</details>

</li>

</ol>

<p class="tf-onward">One sentence supplies several such predictions. Which input belongs to each response? <a href="../tokenization-and-targets/">Tokenization and shifted targets →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-gpt3"><a href="https://arxiv.org/abs/2005.14165">Brown et al. (2020), “Language models are few-shot learners,” §2</a></li>
<li id="source-book"><a href="https://www.deeplearningbook.org/contents/mlp.html">Goodfellow, Bengio and Courville (2016), Deep Learning, ch. 6, especially §6.5</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture1.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 1 on tokenization, embeddings, and the end-to-end example</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
