---
layout: note-detail
breadcrumb_child_label_en: "4. Minibatches, AdamW, and validation loss"
breadcrumb_child_label_fr: "4. Mini-lots, AdamW et perte de validation"
breadcrumb_child_label_zh: "4. 小批量、AdamW 与验证损失"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/learning-features/"
note_next_url: "/notes/transformers/embeddings-and-position/"
note_template: unified-v1
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Calculate a parameter update, combine token gradients across batches, and interpret a change in validation loss.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="attention" lab_label="Lab 2 · Attention" %}
{:/nomarkdown}

Let \(\theta_{t-1}\) be the parameters before update \(t\). A *minibatch* \(B\) supplies a loss \(L_B(\theta)\) and a gradient \(g_t=\nabla_\theta L_B(\theta_{t-1})\). An *optimizer* uses \(g_t\) and possibly earlier gradients to choose the new parameters \(\theta_t\).

If \(B\) exceeds available memory, split it into smaller *microbatches* \(B_1,\ldots,B_K\). What weights should their gradients receive to reproduce the update from all of \(B\)?

### From one document to a minibatch {#from-one-document-to-a-minibatch}

Let \(s_i(\theta)\) be the sum of negative token log likelihoods in document \(i\), with \(n_i\) real targets. For a batch \(B\), optimizing the average over tokens gives \(g=\sum_{i\in B}\nabla s_i/\sum_{i\in B}n_i\). If two devices return mean gradients \(g^{(1)},g^{(2)}\) from 40 and 120 targets, respectively, their shares of the 160 targets are \(40/160=1/4\) and \(120/160=3/4\). The pooled gradient is \(g=\tfrac14 g^{(1)}+\tfrac34 g^{(2)}\). **Giving both devices equal weight silently changes the objective if their target counts differ.**

### Taking one step on the decoder bias {#decoder-first-step}

Continue the <a href="../learning-features/#decoder-readout-gradient">two-class readout</a>. The frozen features and weights supply initial odds \(2:1\) for \(B\). After adding a bias \(c_B\), its probability and the loss on the target \(B\) become

\[
p_B(c_B)=\frac{2e^{c_B}}{1+2e^{c_B}},\qquad \ell(c_B)=\log(1+2e^{c_B})-\log 2-c_B.
\]

The gradient at zero is \(-1/3\). Plain gradient descent with learning rate \(\eta=0.3\) yields \(c_B^{(1)}=0-0.3(-1/3)=0.1\). The new probability is about \(0.6885\), up from \(2/3\), and the loss falls from about \(0.4055\) to \(0.3732\) nats. This update used one example and varied a single scalar. You can reproduce it in <a href="../from-prompt-to-probabilities/#trace-decoder">the decoder calculation</a>. **Changing a shared bias also changes the predictions on other prefixes, whose targets might differ.**

In many dimensions the gradients can alternate sign or have very different scales. Adam uses two running averages, \(m_t\) for the gradient \(g_t\) and \(v_t\) for its coordinatewise square \(g_t^2\). For a constant mean gradient \(g\), initializing the first average at zero gives \(\mathbb E[m_t]=(1-\beta_1)\sum_{s=1}^t\beta_1^{t-s}g=(1-\beta_1^t)g\). Dividing \(m_t\) by \(1-\beta_1^t\) corrects this initialization effect. The same argument applies to \(v_t\) with \(\beta_2\) when \(\mathbb E[g_t^2]\) is constant.

\begin{definition}[[Definition 4.1 (AdamW update).](#adamw-step){: .note-permalink}]
Let \(g_t\) be a gradient of the data loss, with \(m_0=v_0=0\), \(0\le\beta_1,\beta_2<1\), and \(\epsilon>0\). Products, square roots, and division below act coordinatewise:
\[
\begin{aligned}
m_t&=\beta_1m_{t-1}+(1-\beta_1)g_t,\\
v_t&=\beta_2v_{t-1}+(1-\beta_2)g_t^2,\\
\hat m_t&=m_t/(1-\beta_1^t),\qquad \hat v_t=v_t/(1-\beta_2^t),\\
\theta_t&=(1-\eta_t\lambda)\theta_{t-1}-\eta_t\hat m_t/(\sqrt{\hat v_t}+\epsilon).
\end{aligned}
\]
AdamW combines adaptive moment estimates with decoupled weight decay. The learning rate \(\eta_t\) sets the step scale, \(\lambda\) controls shrinkage, and \(\epsilon\) keeps division well defined when a second moment is small. The first moment averages signed gradients. The second moment changes the units of a step in each coordinate. AdamW applies weight decay separately from that rescaling. <a href="#source-adam" aria-label="Source 1">[1]</a> <a href="#source-adamw" aria-label="Source 2">[2]</a>
\end{definition}
{: #adamw-step data-result-number="4.1"}

\begin{example}[[Worked example 4.2 (Why the first step depends mostly on sign).](#first-update){: .note-permalink}]
Let \(\theta_0=(2,-1)\), \(g_1=(4,-2)\), \(\eta=0.01\), \(\lambda=0.1\). Bias correction gives \(\hat m_1=g_1,\hat v_1=g_1^2\). Neglecting \(\epsilon\) relative to 2, the data step is \((-0.01,0.01)\). Applying the decay factor \(0.999\) gives \(\theta_1\simeq(1.988,-0.989)\). This sign-like first step need not persist once gradients change across batches.
\end{example}
{: #first-update data-result-number="4.2"}

### Interpreting a learning curve {#interpreting-a-learning-curve}

On a fixed validation set with the same tokenizer, write \(p_j\) for the model probability of observed target \(j\) among \(N\) scored positions. The mean validation loss and the geometric mean assigned probability are
\[
L_{\mathrm{val}}=-\frac1N\sum_{j=1}^N\log p_j,\qquad
G=\left(\prod_{j=1}^N p_j\right)^{1/N}=e^{-L_{\mathrm{val}}}.
\]
A drop from \(2.0\) to \(1.8\) nats gives \(G_{\mathrm{new}}/G_{\mathrm{old}}=e^{0.2}\simeq1.22\). A token's probability can rise while its rank stays the same, so this ratio alone cannot determine the change in top-1 accuracy.

Separate validation documents from training data and keep duplicate families together when forming splits. If you tune the learning rate \(\eta\) using \(L_{\mathrm{val}}\), that set participates in model selection. Reserve independent data for the final comparison.

### Can four small batches reproduce one large update? {#gradient-accumulation}

Suppose memory can hold one microbatch at a time. For microbatch \(j\), let \(n_j\) be the number of scored tokens and \(g_j\) its gradient averaged over those tokens. Accumulate the *sums* \(n_j g_j\) at the same parameter values. Divide once by \(\sum_j n_j\), then update AdamW’s moments and take one parameter step. With matching stochastic choices and the same token-level forward computations this gives the large-batch gradient, up to arithmetic rounding.

A scalar example shows why the ordering matters. Two equally sized microbatches give gradients \(3\) and \(-1\). The full gradient is \(1\). Clipping its absolute value at \(1\) leaves \(1\). Clipping each gradient first gives \(1\) and \(-1\), whose average is zero. Both runs processed exactly the same examples. Only one updates the model. Stepping the optimizer after each microbatch also changes the weights used for the following gradient and advances the moment estimates twice.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-averaging-batches" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-averaging-batches">Exercise 4.1.</a></strong> One microbatch has 2 targets with average gradient 3. Another has 6 targets with average gradient 1. Find the gradient for the combined batch and explain how to accumulate it with one optimizer update.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

For microbatch \(k\), multiply its mean gradient \(g_k\) by its number of targets \(n_k\). What denominator gives the mean over both groups?

</details>

<details markdown="1">
<summary>Solution</summary>

Hold \(\theta\) at the same value for both microbatches. Recover the two gradient sums, \(2\cdot3=6\) and \(6\cdot1=6\). The full token-average gradient is \((6+6)/(2+6)=1.5\). Averaging the two reported means instead would give \((3+1)/2=2\), giving each of the two targets in the first group three times the weight of a target in the second.

Accumulate \(\nabla s_1/8\) and \(\nabla s_2/8\), then call the optimizer once. An update after the first microbatch evaluates the second gradient at new weights. For AdamW it also advances both running moments twice.

</details>

</li>

<li id="exercise-bias-correction" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-bias-correction">Exercise 4.2.</a></strong> Take one scalar with \(\theta_0=2\), \(g_1=4\), \(\beta_1=0.9\), \(\beta_2=0.99\), \(\lambda=0.1\) and \(\eta=0.01\). Compute the first AdamW update ignoring \(\epsilon\) here. What if \(g_1\) is multiplied by 10?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Separate uncorrected moments, bias correction, the adaptive step and the decay term.

</details>

<details markdown="1">
<summary>Solution</summary>

The raw moments are \(m_1=0.4\) and \(v_1=0.16\). Divide by \(0.1\) and \(0.01\) respectively to get \(\hat m_1=4\), \(\hat v_1=16\). The new value is \((1-0.001)2-0.01(4/\sqrt{16})=1.988\). Scaling the gradient by 10 multiplies the numerator and the square root by 10, so the data step is again \(-0.01\) under the stated approximation. In later iterations the ratio depends on the history of gradients.

</details>

</li>

<li id="exercise-validation-probability" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-validation-probability">Exercise 4.3.</a></strong> A validation set contains one binary prediction with observed class \(B\). Two checkpoints assign \(B\) probabilities \(0.6\) and \(0.8\). Compute their accuracy, their losses, and the improvement on the probability scale.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Accuracy checks which class ranks first. Negative log-likelihood uses the actual probability of the observation.

</details>

<details markdown="1">
<summary>Solution</summary>

In both cases \(B\) is the more probable class, so each accuracy is 1. The losses are \(-\log0.6\simeq0.511\) and \(-\log0.8\simeq0.223\) nats. Exponentiating their difference gives \(e^{0.511-0.223}\simeq1.33\), the ratio \(0.8/0.6\). On a single item this says exactly how its probability changed. Generalizing to unseen documents requires a validation sample that represents those documents.

</details>

</li>

<li id="exercise-accumulate-clipping" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-accumulate-clipping">Exercise 4.4.</a></strong> Two microbatches contain 10 and 30 scored targets. Their mean gradients are \(4\) and \(-1\). With a scalar clipping threshold of \(1\), calculate the update direction if you clip after accumulation and if you clip each mean first.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Restore the two token sums before averaging. Apply the clipping rule at the indicated stage.

</details>

<details markdown="1">
<summary>Solution</summary>

The true batch gradient is \((10\cdot4+30(-1))/40=0.25\), so global clipping keeps it. Clipping first gives \((10\cdot1+30(-1))/40=-0.5\). Descent therefore moves the parameter in opposite directions. A log reporting only the number of processed tokens would miss this implementation difference.

</details>

</li>

</ol>

<p class="tf-onward">We can now learn the parameters. What information is present in an embedding row before learning a predictor? <a href="../embeddings-and-position/">Token embeddings and position →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-adam"><a href="https://arxiv.org/abs/1412.6980">Kingma and Ba (2015), “Adam,” Algorithm 1</a></li>
<li id="source-adamw"><a href="https://arxiv.org/abs/1711.05101">Loshchilov and Hutter (2019), decoupled weight decay</a></li>
<li id="source-stanford"><a href="https://cs336.stanford.edu/">Stanford CS336, Language Modeling from Scratch, assignments on training, systems and evaluation</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
