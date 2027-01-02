---
layout: note-detail
breadcrumb_child_label_en: "4. Sampling models and sample complexity"
breadcrumb_child_label_fr: "4. Modèles d’échantillonnage et complexité en échantillons"
breadcrumb_child_label_zh: "4. 采样模型与样本复杂度"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/occupancy-measures-and-duality/"
note_next_url: "/notes/reinforcement-learning/model-based-reinforcement-learning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<script src="/notes/reinforcement-learning/explore.js" defer></script>
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#experiment">The statistical experiment</a></li><li><a href="#risk">Accuracy, confidence and regret</a></li><li><a href="#testing">One decision as a statistical test</a></li><li><a href="#example">A decision threshold</a></li></ol></details>
{:/nomarkdown}

### 4.1  The statistical experiment {#experiment}

Let \(M\) range over a class \(\mathcal M\) of MDPs. A learning rule maps data \(D\) and possibly independent randomization to a policy \(\widehat\pi\) or a value estimate \(\widehat Q\). Its risk depends on the law of \(D\). In the following models the environment uses the same kernel \(K\).

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

Independent simulator draws from a single pair do not imply independence of the chosen queries. Conditional on the past and the current query, the next draw has distribution \(K\). In an episode even the available state is random.

### 4.2  Accuracy, confidence and regret {#risk}

\begin{definition}[[Definition 4.1 (Minimax sample complexity).](#pac){: .note-permalink}]
Fix a sampling model and loss \(L_M\). For \(0<\delta<1\), define \[N^*(\epsilon,\delta)=\inf\{n:\exists\,\mathcal A,\ \sup_{M\in\mathcal M}\mathbb P_M(L_M(\mathcal A(D_n))>\epsilon)\le\delta\}.\] The budget counts transitions unless stated otherwise. A guarantee of this form is called probably approximately correct (PAC).
\end{definition}
{: #pac data-result-number="4.1"}

Three losses are \(\|\widehat Q-Q_M^*\|_\infty\) for estimation, \(\|V_M^*-V_M^{\widehat\pi}\|_\infty\) for uniform planning, and \(J_{\rho,M}^*-J_{\rho,M}(\widehat\pi)\) for planning from \(\rho\). The last is bounded by the second. No reverse bound holds if some states are unreachable from \(\rho\).

An online algorithm incurs pseudo-regret \(\mathcal R_K=\sum_{k=1}^K[J_\rho^*-J_\rho(\pi_k)]\). Conditional on the policies, drawing a uniform index \(I\) independently yields \(\mathbb E_I[J_\rho^*-J_\rho(\pi_I)]=\mathcal R_K/K\). A bound for the last policy needs further assumptions.

### 4.3  One decision as a statistical test {#testing}

Consider a one-step MDP. Action 0 gives \(1/2\) and action 1 gives a Bernoulli reward of mean \(p\). If \(\widehat p\) is the empirical mean of \(n\) independent samples of action 1, choose that action when \(\widehat p\ge1/2\).

\begin{proposition}[[Proposition 4.2 (Achievability).](#one-step-upper){: .note-permalink}]
Uniformly over \(p\in[0,1]\), the probability of loss exceeding \(\epsilon\) is at most \(\exp(-2n\epsilon^2)\).
\end{proposition}
{: #one-step-upper data-result-number="4.2"}

\begin{proof}
With \(|p-1/2|\le\epsilon\) either action suffices. Otherwise a wrong decision requires a one-sided deviation of at least \(\epsilon\) in the appropriate direction. Apply [Hoeffding’s inequality](/notes/reinforcement-learning/concentration-inequalities/#bounded).
\end{proof}
{: data-proof-status="proof" #proof-one-step-upper}

\begin{theorem}[[Theorem 4.3 (Necessity).](#testing-lower){: .note-permalink}]
Let \(0<\epsilon\le1/12\) and \(0<\delta<1/2\). Any \((\epsilon,\delta)\)-correct algorithm, even with adaptive queries and a randomized output policy, needs \[n\ge \frac{\mathrm{kl}(1-\delta,\delta)}{192\epsilon^2},\] where \(\mathrm{kl}\) is binary relative entropy.
\end{theorem}
{: #testing-lower data-result-number="4.3"}

\begin{proof}
Use \(p_\pm=1/2\pm3\epsilon\). If \(q\) is the returned probability of action 1, its loss is \(3\epsilon(1-q)\) under \(+\) and \(3\epsilon q\) under \(-\). Thus \(E=\{q>1/2\}\) has probabilities at least \(1-\delta\) and at most \(\delta\), respectively. By the [adaptive chain rule](/notes/reinforcement-learning/information-theoretic-lower-bounds/#adaptive) and data processing, \[\mathrm{kl}(1-\delta,\delta)\le \mathbb E_+[N_1]\mathrm{kl}(p_+,p_-)\le n\frac{(6\epsilon)^2}{p_-(1-p_-)}\le192n\epsilon^2.\] Here \(N_1\) counts informative queries. The second inequality uses \(\log x\le x-1\) and the last uses \(p_-\in[1/4,1/2]\).
\end{proof}
{: data-proof-status="proof" #proof-testing-lower}

### 4.4  A decision threshold {#example}

A delivery pays \(4\) now. Charging costs \(1\) now and permits a single attempt next period, paying \(8\) with probability \(p\) and \(0\) otherwise. Both options then terminate. Their expected returns are \(4\) and \(-1+8\gamma p\). Charging is optimal when \(8\gamma p\ge5\).

{::nomarkdown}
<div class="rl-interactive" data-model="robot"></div>
{:/nomarkdown}

At \(\gamma=0.9\) the threshold is \(25/36\). If only charging reveals a Bernoulli outcome, the relevant effective sample size for a fixed design is the number of attempts. An adaptive stopping rule requires a bound valid at the stopping time.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-4-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-4-1">Exercise 4.1.</a></strong> For \(p=0.8\), find the break-even discount. What happens at equality?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Set the two expected returns equal.

</details>

<details markdown="1">
<summary>Solution</summary>

Solve \(-1+6.4\gamma=4\), giving \(\gamma=5/6.4=0.78125\). At that value every mixture of the two actions has expected return four, although their variances differ.

</details>

</li>

<li id="exercise-4-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-4-2">Exercise 4.2.</a></strong> A policy charges with probability \(q\). With \(p=0.8\) and \(\gamma=0.9\), how does mean return change as the robot increases \(q\)? Find \(J'(q)\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Average over the first decision.

</details>

<details markdown="1">
<summary>Solution</summary>

\(J(q)=4(1-q)+4.76q\). Thus \(J'(q)=0.76\). Shifting ten percentage points toward charging adds \(0.076\) expected reward per shift.

</details>

</li>

<li id="exercise-4-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-4-3">Exercise 4.3.</a></strong> In the delivery example, does one return of \(-1\) contradict an expected return of \(4.76\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Distinguish a draw from its mean.

</details>

<details markdown="1">
<summary>Solution</summary>

Failure occurs with probability \(0.2\). The possible returns are \(-1\) and \(6.2\). Their weighted mean is \(0.2(-1)+0.8(6.2)=4.76\). A single failed delivery is compatible with this model.

</details>

</li>

<li id="exercise-4-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-4-4">Exercise 4.4.</a></strong> Suppose success depends on unrecorded battery age, which also affects the dispatcher’s choice. Can we use the charged shifts to predict the result of forcing every robot to charge?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare the age distributions.

</details>

<details markdown="1">
<summary>Solution</summary>

Suppose the dispatcher tended to charge new batteries, which succeed more often. Then the charging records mostly describe new batteries. Sending the whole fleet to charge would also send older batteries, potentially lowering the mean. To estimate the fleet-wide mean from observed ages, we would need charged robots in each relevant age group and comparable success chances within each group. We could then estimate each group’s mean and average using the fleet’s age proportions. Random assignment of charging across the fleet would make the charged shifts representative directly.

</details>

</li>

<li id="exercise-4-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-4-5">Exercise 4.5.</a></strong> Compute the one-sided sufficient budget at \(\epsilon=0.05,\delta=0.05\) for the one-step problem.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Invert the exponential inequality.

</details>

<details markdown="1">
<summary>Solution</summary>

Take \(n\ge\log(20)/(2\cdot0.05^2)=599.146\ldots\), hence 600 informative samples suffice. Repeated samples from the known deterministic action contribute no information.

</details>

</li>

<li id="exercise-4-6" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-4-6">Exercise 4.6.</a></strong> Construct a sequence with bounded total regret but a suboptimal final policy at each fixed budget \(K\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The sequence may depend on the budget.

</details>

<details markdown="1">
<summary>Solution</summary>

Use an optimal policy for \(K-1\) episodes and a policy with gap one in the last. Regret is one and the final gap is one. The uniform mixture has gap \(1/K\).

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 2</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton and Barto, Reinforcement Learning: An Introduction, second edition</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
