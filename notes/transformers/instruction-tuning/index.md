---
layout: note-detail
breadcrumb_child_label_en: "13. Instruction tuning, response masks, and LoRA"
breadcrumb_child_label_fr: "13. Ajustement sur instructions, masques de réponse et LoRA"
breadcrumb_child_label_zh: "13. 指令微调、回答掩码与 LoRA"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/mixture-of-experts/"
note_next_url: "/notes/transformers/preference-learning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Calculate an instruction-tuning loss from response probabilities \(p_\theta(y_t\mid x,y_{<t})\) and trace which inputs receive gradients.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="preference" lab_label="Lab 4 · Preferences" %}
{:/nomarkdown}

A pretrained decoder can continue an interview by writing either participant's next line. For instruction tuning, each *demonstration* \((x,y)\) pairs the prompt \(x\) with the desired assistant response \(y\). We want to increase \(p_\theta(y\mid x)\). Which tokens should count in the likelihood if the prompt itself is supplied by the user?

### Conditional likelihood on demonstrations {#conditional-likelihood-on-demonstrations}

In demonstration \(i\), write \(x_i\) for the instructions and conversation so far, and \(y_i=(y_{i1},\ldots,y_{i m_i})\) for its \(m_i\) response tokens. The tokenizer turns the conversation into one sequence, inserting special tokens to mark where the user and assistant turns begin. Include the end token in \(y_i\) if learning to stop is part of the task. A common *supervised fine-tuning* (SFT) objective is
\[
L_{\mathrm{SFT}}(\theta)=-\frac{1}{\sum_i m_i}
\sum_i\sum_{t=1}^{m_i}\log p_\theta(y_{it}\mid x_i,y_{i,<t}).
\]
The starting weights \(\theta\) come from pretraining. During SFT the prefix \(y_{i,<t}\) contains observed tokens. At deployment it contains sampled tokens instead. An early error can therefore lead to a prefix that rarely occurred in the demonstrations. <a href="#source-sft" aria-label="Source 1">[1]</a>

\begin{example}[[Worked example 13.1 (Who is being predicted?).](#response-mask){: .note-permalink}]
Consider input/target pairs for the serialized tokens \((B,\mathrm{user},Q,\mathrm{assistant},A,E)\). Use an answer-only loss. The targets are \((\mathrm{user},Q,\mathrm{assistant},A,E)\) and the corresponding loss mask is \((0,0,0,1,1)\). If the model assigns \(0.8\) to \(A\) and \(0.5\) to \(E\) given the correct prefixes, then
\[
L=-\tfrac12(\log0.8+\log0.5)=-\tfrac12\log0.4\simeq0.458 .
\]
The loss mask is zero at prompt targets, but the decoder still conditions on the prompt \(x\). **A prompt token’s embedding can receive a gradient through its contribution to the answer representations, even though the prompt positions have zero direct prediction loss.**
\end{example}
{: #response-mask data-result-number="13.1"}

### A response mask as a conditional likelihood {#score-the-response}

Consider two legal one-token answers to the prompt “What is \(6\times7\)?”, labeled \(a\) (42) and \(b\) (48). For this local calculation both share the same stopping convention. Suppose the model probability factors for the observed demonstration are \(p_\theta(x)=0.01\) and \(p_\theta(a\mid x)=0.6\). Scoring the full serialized prompt and answer would cost \(-\log(0.01)-\log(0.6)\simeq5.116\) nats. Scoring only the answer costs \(-\log(0.6)\simeq0.511\). The removed term is \(-\log p_\theta(x)\), the cost of predicting the user's prompt. All its tokens remain visible when constructing the answer distribution.

Write an answer logit as \(z=w^\top h(x)\) in a two-class model, with \(p_\theta(a\mid x)=\sigma(z)\). If the target is \(a\), the derivative with respect to a prompt embedding \(e\) is

\[
\nabla_e[-\log \sigma(z)]=(\sigma(z)-1)J_{h,e}^\top w,
\]

where \(J_{h,e}\) is the Jacobian of the answer state with respect to that embedding. This path can carry gradient even when all losses for predicting the prompt itself have weight zero. In <a href="../preference-learning/#one-comparison-update">chapter 14</a> the same two candidate answers give a different kind of observation: which one a rater preferred.

### What probability does imitation learn? {#what-probability-does-imitation-learn}

Fix \(x\) and let \(q(y\mid x)\) be the demonstrator’s response law. In a finite response space, the population cross-entropy decomposes as
\[
-\sum_y q(y\mid x)\log p(y\mid x)=H(q)+D_{\mathrm{KL}}(q\Vert p).
\]
This follows by adding and subtracting \(-\sum_y q\log q\), with \(p>0\) wherever \(q>0\). An unrestricted conditional model minimizes expected demonstration loss at \(p=q\). If good answers are rare in the demonstrations, the objective supplies correspondingly little signal for them. InstructGPT combines demonstrations with a later, separately trained preference signal. <a href="#source-sft" aria-label="Source 1">[1]</a>

### How many weights does a LoRA adapter train? {#low-rank-adaptation}

Suppose a frozen layer maps a hidden row \(h\) to \(hW_0\), with \(W_0\) of shape \(d_{\mathrm{in}}\times d_{\mathrm{out}}\). We want a domain-specific change to this prediction while keeping one shared copy of the base weights. In low-rank adaptation (LoRA), write the effective matrix as \(W=W_0+AB\) with \(A\in\mathbb R^{d_{\mathrm{in}}\times r}\) and \(B\in\mathbb R^{r\times d_{\mathrm{out}}}\). Absorb any fixed scaling into the factors. Then
\[
hW=hW_0+(hA)B,\qquad \operatorname{rank}(W-W_0)\le r .
\]
Every correction passes through \(r\) numbers. For \(512\) input and \(768\) output features, rank \(8\) trains \(8(512+768)=10{,}240\) scalars in place of a free update with \(393{,}216\) entries. The frozen matrix still takes space and still participates in the forward pass. <a href="#source-lora">Hu et al., §4</a>

The response mask and the adapter make independent choices. The mask selects which prediction errors enter the loss. The factorization selects which changes to the model those errors can produce. You can use the same response-only likelihood with either full fine-tuning or LoRA.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-demonstration-weighting" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-demonstration-weighting">Exercise 13.1.</a></strong> Two demonstrations have 1 and 3 response targets. Their response-average losses are 2 and 0.5. Compute token-weighted and conversation-weighted SFT losses. Which objective gives equal total weight to each prompt?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

For a response with \(m_i\) targets and mean loss \(\bar\ell_i\), its total loss is \(m_i\bar\ell_i\). Which denominator counts all tokens, and which counts conversations?

</details>

<details markdown="1">
<summary>Solution</summary>

The two sums of token losses are \(1(2)=2\) and \(3(0.5)=1.5\). Pooling tokens gives \((2+1.5)/4=0.875\). Its effective weights on the two conversation means are \(1/4\) and \(3/4\). Drawing a conversation uniformly and then one of its targets gives \((2+0.5)/2=1.25\) and equal conversation weights. The latter gives each token in the shorter answer weight \(1/2\) and each token in the longer one weight \(1/6\). The two sampling schemes therefore answer different population questions.

</details>

</li>

<li id="exercise-sft-choice" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-sft-choice">Exercise 13.2.</a></strong> At a fixed prompt, eight independent demonstrations choose \(a\) six times and \(b\) twice. Give the two choices probabilities \(\sigma(u)\) and \(1-\sigma(u)\). Find the derivative of average response loss and the optimal log odds.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Treat each observed choice as a Bernoulli response with empirical mean \(6/8\).

</details>

<details markdown="1">
<summary>Solution</summary>

Writing \(p=\sigma(u)\) and \(\mathrm dp/\mathrm du=p(1-p)\) gives

\[
L=-\tfrac68\log p-\tfrac28\log(1-p),\qquad L'(u)=p-\tfrac68.
\]

The stationary point has \(p=3/4\), hence \(u=\log[(3/4)/(1/4)]=\log3\). Since \(L''=p(1-p)>0\), it is the unique finite minimum. The fitted frequency reflects what the demonstrations contain, even if an expert would always select \(a\).

</details>

</li>

<li id="exercise-stop-loss" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-stop-loss">Exercise 13.3.</a></strong> Two response models both assign the correct first token probability \(0.8\). Given that token, they assign the end marker probabilities \(0.9\) and \(0.3\). Compare their mean losses per target when the observed response contains one word followed by an end marker. What if the end marker is masked?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write a product of two conditional probabilities, then divide its negative log by two.

</details>

<details markdown="1">
<summary>Solution</summary>

The terminated-response probabilities are \(0.8(0.9)=0.72\) and \(0.8(0.3)=0.24\). Their mean losses are \(-\log(0.72)/2\simeq0.164\) and \(-\log(0.24)/2\simeq0.714\) nats. The gap is \((\log3)/2\). If the end target is masked only one target remains, so both losses equal \(-\log0.8\simeq0.223\). The choice of scored targets determines whether the evaluation measures stopping behavior.

</details>

</li>

<li id="exercise-adapter-first-step" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-adapter-first-step">Exercise 13.4.</a></strong> Why initialize one LoRA factor to zero and the other to a nonzero matrix? Let \(G=\partial L/\partial W\) be the response-loss gradient. Derive both factor gradients and compare the first step with initializing both factors to zero.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write \(\mathrm dW=(\mathrm dA)B+A\,\mathrm dB\). Match coefficients in \(\mathrm dL=\operatorname{tr}(G^\top\mathrm dW)\).

</details>

<details markdown="1">
<summary>Solution</summary>

The factor gradients are \(\nabla_A L=GB^\top\) and \(\nabla_B L=A^\top G\). With nonzero \(A\) and \(B=0\), the model begins exactly at \(W_0\). The first gradient on \(A\) vanishes, but the gradient on \(B\) can be nonzero. With both factors zero, both gradients vanish for every \(G\). Ordinary gradient descent on this loss cannot leave that initialization.

</details>

</li>

</ol>

<p class="tf-onward">A demonstration supplies one response. What can a comparison between two responses identify? <a href="../preference-learning/">Preference models, RLHF, and DPO →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-sft"><a href="https://arxiv.org/abs/2203.02155">Ouyang et al. (2022), InstructGPT, Figure 2 and §3</a></li>
<li id="source-gpt3"><a href="https://arxiv.org/abs/2005.14165">Brown et al. (2020), “Language models are few-shot learners,” §2</a></li>
<li id="source-lora"><a href="https://arxiv.org/abs/2106.09685">Hu et al. (2022), LoRA, §4.1 on low-rank weight updates and initialization</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/syllabus/">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 3 on supervised and parameter-efficient tuning</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
