---
layout: note-detail
breadcrumb_child_label_en: "15. Policy gradients and verifiable rewards"
breadcrumb_child_label_fr: "15. Gradients de politique et récompenses vérifiables"
breadcrumb_child_label_zh: "15. 策略梯度与可验证奖励"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/preference-learning/"
note_next_url: "/notes/transformers/inference-time-reasoning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Derive the gradient of expected reward \(J(x)\) at a fixed prompt \(x\) and interpret group-relative updates on sampled solutions.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="preference" lab_label="Lab 4 · Preferences" %}
{:/nomarkdown}

Keep the prompt \(x=\) “What is \(6\times7\)?” and sample a response \(Y\) from the current policy \(\pi_\theta(\cdot\mid x)\). Let \(a(Y)\) be its extracted final answer. The checker returns the reward \(R(x,Y)=\mathbf 1\{a(Y)=42\}\). Our observation is the pair \((Y,R(x,Y))\).

A correct final integer earns one reward for the whole response. How can that single number change the probabilities of the tokens that produced it?

### Learning when only the answer can be checked {#learning-when-only-the-answer-can-be-checked}

For a fixed problem \(x\) and a fixed *verifier* \(R\), the expected reward is \(J(x)=\mathbb E_{Y\sim\pi_\theta(\cdot\mid x)}[R(x,Y)]\). Its dependence on \(\theta\) comes from the sampling policy. Assume a finite horizon and a finite vocabulary with differentiable positive probabilities. Then
\[
\begin{aligned}
\nabla_\theta J(x)
&=\sum_y R(x,y)\nabla_\theta\pi_\theta(y\mid x)\\
&=\mathbb E_{\pi_\theta}\left[R(x,Y)\sum_t
\nabla_\theta\log\pi_\theta(Y_t\mid x,Y_{<t})\right].
\end{aligned}
\]
This is the score-function identity applied to a whole trajectory. A reward on the final answer changes the probability of sampled intermediate tokens. It supplies no individual labels for which reasoning steps were valid. The [policy gradient theorem](/notes/reinforcement-learning/policy-gradient-theorem/) develops the sequential formulation.

### The two factors in the score-function identity {#why-log-probabilities-enter}

Expand the expected reward as \(J(x)=\sum_y\pi_\theta(y\mid x)R(x,y)\). Since \(R\) is fixed, differentiating the finite sum differentiates only the probabilities. For each positive-probability response,

\[
\nabla_\theta\pi_\theta(y\mid x)=\pi_\theta(y\mid x)\nabla_\theta\log\pi_\theta(y\mid x).
\]

The first factor makes the sum an expectation under the distribution we can sample. The second can be evaluated on the sampled response, since \(\log\pi_\theta(y\mid x)=\sum_t\log\pi_\theta(y_t\mid x,y_{<t})\). **A sampled scalar reward therefore multiplies a sum of token gradients.** For independent on-policy responses \(y_i\), the sample mean of \(R_i\nabla\log\pi_\theta(y_i\mid x)\) is unbiased for this conditional gradient.

Let \(S_\theta(Y)=\nabla_\theta\log\pi_\theta(Y\mid x)\) be the score of a sampled response. Its conditional mean is zero:
\[
\mathbb E[S_\theta(Y)\mid x]=\sum_y\nabla_\theta\pi_\theta(y\mid x)=\nabla_\theta 1=0.
\]
Subtracting a fixed baseline \(b(x)\) from the reward therefore leaves \(\mathbb E[(R-b(x))S_\theta(Y)\mid x]\) unchanged from \(\mathbb E[R S_\theta(Y)\mid x]\). What happens if the same sampled response also helps determine the baseline?

### Centering within a prompt {#centering-within-a-prompt}

Take \(G\) sampled responses \(Y_1,\ldots,Y_G\) at one prompt and record rewards \(r_i=R(x,Y_i)\). Let \(\bar r\) be the group mean and \(s\) its standard deviation with divisor \(G\). With a small \(\epsilon>0\) to handle a group with \(s=0\), the *group-relative advantage* \(A_i\) measures how far response \(i\) scored above that mean:
\[
\bar r=G^{-1}\sum_i r_i,\quad
s^2=G^{-1}\sum_i(r_i-\bar r)^2,\quad
A_i=(r_i-\bar r)/(s+\epsilon).
\]
This within-group normalization supplies a relative training signal without a learned value function. A baseline containing the same response and division by a random \(s\) change the finite-sample estimator. Group relative policy optimization (GRPO) also compares each response’s probability under the current and previous policies. It limits the effect of large probability-ratio changes through clipping and uses a penalty for departure from a reference policy. <a href="#source-grpo" aria-label="Source 1">[1]</a>

\begin{example}[[Worked example 15.1 (Which trajectories get reinforced?).](#group-rewards){: .note-permalink}]
For four outcomes \(r=(1,0,1,0)\), \(\bar r=0.5,s=0.5\), giving advantages approximately \((1,-1,1,-1)\). Increasing the log probability of a positive-advantage sampled solution locally increases the unclipped reward surrogate. If a prompt is so easy that \(r=(1,1,1,1)\), every centered advantage is zero. A dataset with only such groups gives no group-relative outcome signal, even at high measured accuracy.
\end{example}
{: #group-rewards data-result-number="15.1"}

### Why the likelihood ratio and clipping appear {#why-the-likelihood-ratio-and-clipping-appear}

Suppose a response was generated by a frozen policy \(\pi_{\mathrm{old}}\). At one observed history \(h\) and token \(a\), form \(u_\theta=\pi_\theta(a\mid h)/\pi_{\mathrm{old}}(a\mid h)\). At the old parameters this is 1 and its gradient is the token score \(\nabla\log\pi_\theta(a\mid h)\). For a fixed estimated advantage \(A\), a common clipped per-token surrogate to maximize is
\[
\min\!\left\{u_\theta A,\ 
\operatorname{clip}(u_\theta,1-\delta,1+\delta)A\right\}.
\]
Take \(\delta=0.2\) and an old token probability of \(0.4\). For a positive advantage \(A=1\), raising the probability to \(0.6\) yields
\[
u=0.6/0.4=1.5,\qquad \min(1.5,1.2)=1.2 .
\]
For \(A=-1\), lowering the probability to \(0.2\) yields
\[
u=0.2/0.4=0.5,\qquad \min(-0.5,-0.8)=-0.8 .
\] The cap removes further incentive from this sampled term once the favorable move is large. It does not impose a hard bound on the full model’s probability change. Full objectives aggregate over tokens and trajectories and may add other terms. <a href="#source-grpo" aria-label="Source 1">[1]</a>

### Distillation uses a different source of targets {#distillation-uses-a-different-source-of-targets}

Let a teacher produce a response \(y^\star\) to a prompt. A student can minimize \(-\sum_t\log\pi_{\mathrm{student}}(y_t^\star\mid x,y^\star_{<t})\), possibly after filtering samples with a verifier. The student receives a target token at every response position. DeepSeek distinguishes direct RL on a pretrained base, a multi-stage R1 pipeline, and supervised distillation into smaller students. <a href="#source-r1" aria-label="Source 2">[2]</a>

### How often will a verifiable reward distinguish samples? {#informative-groups}

For one math problem, suppose independently sampled answers pass an exact verifier with probability \(p\). A group of \(G\ge2\) sampled answers has a nonzero within-group reward difference only if it contains at least one success and one failure. Its probability of supplying such a contrast is
\[
P(\text{mixed rewards}\mid p)=1-p^G-(1-p)^G .
\]
For \(G=4\) this is \(0.875\) at \(p=0.5\), but only \(0.0394\) at \(p=0.01\). Nearly every four-answer group on the second problem yields four zeros. The answer checker can be perfectly accurate throughout.

This calculation concerns the centered outcome term in a group-relative update. A mixed group makes a contrast possible. Its gradient also depends on the token scores and on the optimizer. A natural measurement during training is the mixed-group fraction *by problem*. Pooling easy and hard questions before applying this nonlinear formula can give a very different prediction.

### Whose prefixes does a student learn to complete? {#distillation-prefix-law}

Consider two prefixes \(h_1,h_2\). The teacher puts probabilities \(0.9\) and \(0.2\) on the next token being \(A\). Suppose the student has room for only one shared probability \(s\). If \(h_1\) has weight \(w\), the soft-target cross-entropy is the binary cross-entropy with target mean \(w(0.9)+(1-w)(0.2)\). Its minimizer is \(s=0.2+0.7w\). Teacher-generated prefixes with \(w=0.8\) fit \(s=0.76\). Visiting prefixes from a frozen student rollout with \(w=0.2\), then querying the same teacher at those prefixes, fits \(s=0.34\). The teacher next-token laws stayed fixed. The prefix distribution changed which approximation the student could afford. A sampled teacher token provides a noisy target with that same conditional mean. The [RL note on imitation learning](/notes/reinforcement-learning/imitation-learning/) studies what happens when a learner visits states rarely represented in demonstrations.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-binary-policy-gradient" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-binary-policy-gradient">Exercise 15.1.</a></strong> A policy emits a correct answer with probability \(p=\sigma(u)\) and earns reward 1 only for that answer. Derive \(\mathrm{d}J/\mathrm{d}u\) directly and using the score identity.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use \(\mathrm d\log p/\mathrm du=1-p\).

</details>

<details markdown="1">
<summary>Solution</summary>

Set \(p=\sigma(u)\). The expected reward is \(p(1)+(1-p)0=p\), so \(J'(u)=p(1-p)\). For a correct sample the score is \(\mathrm d\log p/\mathrm du=1-p\) and for an incorrect sample the score is \(\mathrm d\log(1-p)/\mathrm du=-p\). Averaging the reward times the score gives

\[
p\cdot1\cdot(1-p)+(1-p)\cdot0\cdot(-p)=p(1-p).
\]

At \(p=1/4\) the true derivative is \(3/16\). A four-response batch with no correct sample nevertheless gives empirical reward gradient zero; it occurs with probability \((3/4)^4\) under independent draws. A zero sample gradient is compatible with a positive population gradient.

</details>

</li>

<li id="exercise-own-baseline" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-own-baseline">Exercise 15.2.</a></strong> At a fixed prompt let \((R_i,S_i)\) be i.i.d. reward and score pairs, with \(\mathbb E[S_i]=0\) and \(\mathbb E[R_iS_i]=g\). For \(G>1\), derive the expectation of \(G^{-1}\sum_i(R_i-\bar R)S_i\). What happens with a mean that excludes response \(i\)? Ignore variance normalization.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Expand \(\mathbb E[\bar R S_i]\) into the term with index \(i\) and the other \(G-1\) terms.

</details>

<details markdown="1">
<summary>Solution</summary>

The own-index term contributes \(g/G\). For \(j\ne i\), independence gives \(\mathbb E[R_jS_i]=\mathbb E[R_j]\mathbb E[S_i]=0\). Thus \(\mathbb E[(R_i-\bar R)S_i]=(1-1/G)g\) and averaging over \(i\) preserves that factor. The leave-one-out mean uses only \(R_j\) with \(j\ne i\); its product with \(S_i\) has mean zero. The centered estimator then has expectation \(g\). Division by a random group standard deviation changes the argument and is outside this calculation.

</details>

</li>

<li id="exercise-verifier-errors" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-verifier-errors">Exercise 15.3.</a></strong> A verifier accepts a genuinely correct answer with probability \(0.9\) and a wrong answer with probability \(0.2\). Assume these conditional rates are fixed as the policy changes. If true correctness is \(p=\sigma(u)\), derive the expected recorded reward and its gradient.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Let \(C\) denote true correctness and \(R\) the verifier's binary reward. Expand \(P(R=1)\) over \(C=1\) and \(C=0\) before differentiating with respect to \(u\).

</details>

<details markdown="1">
<summary>Solution</summary>

The probability of a recorded success is \(0.9p+0.2(1-p)=0.2+0.7p\). Its derivative is \(0.7p(1-p)\), compared with \(p(1-p)\) for perfect grading. In this two-rate model increasing true accuracy still increases recorded reward. If the policy discovers a new class of wrong answers that the verifier accepts more often, the assumed fixed \(0.2\) no longer describes the wrong-answer population. That possibility requires measuring verifier behavior on new outputs.

</details>

</li>

<li id="exercise-pooled-group" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-pooled-group">Exercise 15.4.</a></strong> Half the problems have pass probability \(0.1\) and half have probability \(0.9\). Generate four independent answers to each selected problem. Predict the mixed-group fraction, then repeat the calculation using the pooled pass probability. Where does the discrepancy enter?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Condition on the common problem shared by the four answers.

</details>

<details markdown="1">
<summary>Solution</summary>

For either problem type the probability is \(1-0.9^4-0.1^4=0.3438\). Averaging gives \(0.3438\). Substituting the pooled probability \(0.5\) gives \(0.875\). That second calculation would describe four independent draws with the same marginal rate, such as draws that each received a freshly sampled problem. Responses in a real group share the problem’s difficulty.

</details>

</li>

</ol>

<p class="tf-onward">The same repeated sampling costs tokens at inference. A verifier can change both the answer returned and the time spent finding it. <a href="../inference-time-reasoning/">Inference-time computation and answer selection →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-grpo"><a href="https://arxiv.org/abs/2402.03300">Shao et al. (2024), DeepSeekMath, §4 on group-relative policy optimization</a></li>
<li id="source-r1"><a href="https://arxiv.org/abs/2501.12948">DeepSeek-AI (2025), DeepSeek-R1, §§2.2–2.4</a></li>
<li id="source-sft"><a href="https://arxiv.org/abs/2203.02155">Ouyang et al. (2022), InstructGPT, Figure 2 and §3</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture4.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 4 on policy gradients and verifiable rewards</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
