---
layout: note-detail
breadcrumb_child_label_en: "16. Global convergence and natural gradients"
breadcrumb_child_label_fr: "16. Convergence globale et gradients naturels"
breadcrumb_child_label_zh: "16. 全局收敛性与自然梯度"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/actor-critic-methods/"
note_next_url: "/notes/reinforcement-learning/trust-regions-and-ppo/"
note_template: unified-v1
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-5">Lab 5</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#stationarity">Gradient size and policy suboptimality</a></li><li><a href="#fisher">Fisher geometry for tabular softmax</a></li><li><a href="#convergence">An exact global guarantee</a></li><li><a href="#errors">Inexact critics</a></li></ol></details>
{:/nomarkdown}

### 16.1  Gradient size and policy suboptimality {#stationarity}

For a finite discounted MDP with \(0\le R\le1\), write \(J(\pi)=\rho^\top V^\pi\) and \(d_\pi=d_{\rho,S}^\pi\) for the normalized state occupancy. In a one-state problem with rewards \(0,1\) and \(p=\pi_\theta(1)=1/(1+e^{-\theta})\), \[J^*-J(\theta)=\frac{1-p}{1-\gamma},\qquad J'(\theta)=\frac{p(1-p)}{1-\gamma}.\] As \(\theta\to-\infty\) the derivative vanishes while the gap tends to its largest possible value.

\begin{proposition}[[Proposition 16.1 (Direct policy coordinates).](#gradient-domination){: .note-permalink}]
Suppose \(d_{\pi^*}\le C d_\pi\) pointwise for some optimal \(\pi^*\). With probabilities as coordinates on the product of simplices, \[J^*-J(\pi)\le C\max_{\pi'}\left.\frac{\mathrm{d}}{\mathrm{d}t}J((1-t)\pi+t\pi')\right|_{t=0^+}.\]
\end{proposition}
{: #gradient-domination data-result-number="16.1"}

\begin{proof}
The performance difference formula for \(\pi_t=(1-t)\pi+t\pi'\) gives \(J(\pi_t)-J(\pi)=t\sum_s d_{\pi_t}(s)\langle\pi'_s,A_s^\pi\rangle/(1-\gamma)\). Continuity follows from the resolvent. Divide by \(t\), take the limit and maximize independently at each state to get \(\sum_s d_\pi(s)\max_a A^\pi(s,a)/(1-\gamma)\). Apply [the occupancy bound](/notes/reinforcement-learning/occupancy-measures-and-duality/#policy-loss).
\end{proof}
{: data-proof-status="proof" #proof-gradient-domination}

When \(\rho\) has full support, \(d_\pi(s)\ge(1-\gamma)\rho(s)\) supplies a finite \(C\). The directional derivative is taken in probability space. Its relation to a logit derivative degenerates near the simplex boundary.

### 16.2  Fisher geometry for tabular softmax {#fisher}

Let \(\pi_\theta(a\mid s)\propto e^{\theta_{sa}}\) with finite logits. Define \(F=\mathbb E_{s\sim d_\pi,a\sim\pi_s}[zz^\top]\) for \(z=\nabla\log\pi_\theta(a\mid s)\). Under full support of \(\rho\), each state block has \[F_s=d_\pi(s)[\operatorname{diag}(\pi_s)-\pi_s\pi_s^\top],\qquad \nabla_s J=\frac{1}{1-\gamma}F_sQ_s^\pi.\] The score in this block is \(e_a-\pi_s\), so both identities follow by direct averaging. The null space consists of constant vectors, corresponding to adding a common logit.

A natural gradient solves \(Fu=\nabla J\). The minimum-norm choice is \(F^\dagger\nabla J\). Every solution induces the same policy after a step of size \(\eta(1-\gamma)\). Writing \(Q_t=Q^{\pi_t}\) gives \[\pi_{t+1}(a\mid s)=\frac{\pi_t(a\mid s)\exp(\eta Q_t(s,a))}{\sum_b\pi_t(b\mid s)\exp(\eta Q_t(s,b))}.\] This update also maximizes \(\langle p,Q_t(s,\cdot)\rangle-\eta^{-1}D_{\mathrm{KL}}(p\|\pi_{t,s})\) over \(p\).

### 16.3  An exact global guarantee {#convergence}

\begin{theorem}[[Theorem 16.2 (Last-iterate convergence).](#natural-rate){: .note-permalink}]
For any full-support \(\pi_0\), exact tabular evaluation, constant \(\eta>0\) and the update above, write \(D_0=\mathbb E_{s\sim d_{\pi^*}}D_{\mathrm{KL}}(\pi_s^*\|\pi_{0,s})\). Then \[J^*-J(\pi_T)\le \frac{D_0}{\eta T(1-\gamma)}+\frac{1}{T(1-\gamma)^2}.\] A uniform start gives \(D_0\le\log\max_s|\mathsf A(s)|\).
\end{theorem}
{: #natural-rate data-result-number="16.2"}

\begin{proof}
Fix a state and abbreviate \(\pi_{t,s}\) by \(p_t\). Taking logs in the update and averaging against \(p-p_{t+1}\) yields \[\eta\langle p-p_{t+1},Q_t\rangle=D(p\|p_t)-D(p\|p_{t+1})-D(p_{t+1}\|p_t),\] where \(D\) denotes KL divergence. Optimality of \(p_{t+1}\) relative to \(p_t\) implies \(g_t=\langle p_{t+1}-p_t,Q_t\rangle\ge0\). By policy improvement, \(0\le g_t\le V^{\pi_{t+1}}-V^{\pi_t}\) pointwise.

Use \(p=\pi_s^*\), discard the final nonpositive term and add \(\eta g_t\) to both sides. Integrate with respect to the fixed \(d_{\pi^*}\) and apply performance difference. Summing gives \[(1-\gamma)\sum_{t=0}^{T-1}(J^*-J(\pi_t))\le D_0/\eta+\mathbb E_{d_{\pi^*}}[V^{\pi_T}-V^{\pi_0}]\le D_0/\eta+1/(1-\gamma).\] Monotonicity bounds the last gap by the average of the preceding gaps.
\end{proof}
{: data-proof-status="proof" #proof-natural-rate}

### 16.4  Inexact critics {#errors}

Suppose the multiplicative step uses \(\widehat Q_t\) with \(\|\widehat Q_t-Q_t\|_\infty\le e_t\). Optimality now gives \(\langle p_{t+1}-p_t,Q_t\rangle\ge-2e_t\). The resolvent yields \(V^{\pi_{t+1}}-V^{\pi_t}\ge-2e_t\mathbf1/(1-\gamma)\). The monotonicity step of the proof needs modification even with uniform error control.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-16-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-16-1">Exercise 16.1.</a></strong> For the one-state problem, compute the natural update of the log odds.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Take the ratio of the two updated probabilities.

</details>

<details markdown="1">
<summary>Solution</summary>

Since \(Q_t(1)-Q_t(0)=1\), the log odds increase by \(\eta\) at every step. Thus \(p_T=(1+\exp(-\theta_0-T\eta))^{-1}\). The rate on this instance is faster than the general bound.

</details>

</li>

<li id="exercise-16-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-16-2">Exercise 16.2.</a></strong> Why does a deterministic start on a suboptimal action pose a problem?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Inspect the multiplicative factor.

</details>

<details markdown="1">
<summary>Solution</summary>

A zero probability stays zero. An optimal action outside the support of the initial policy is never used. The corresponding comparator KL divergence is infinite.

</details>

</li>

<li id="exercise-16-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-16-3">Exercise 16.3.</a></strong> Find a bound for the average gap using the inexact critics.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Relate \(g_t\) to the value difference by the Bellman equation, and control the two inner-product errors.

</details>

<details markdown="1">
<summary>Solution</summary>

The three-point identity applied to \(\widehat Q_t\) bounds \(\langle p^*-p_{t+1},Q_t\rangle\) by the KL difference divided by \(\eta\) plus \(2e_t\). Set \(\Delta_t=V^{\pi_{t+1}}-V^{\pi_t}\). Then \(g_t=\Delta_t-\gamma P_{\pi_{t+1}}\Delta_t\le\Delta_t+2\gamma e_t/(1-\gamma)\). Sum as above. The average gap is bounded by the exact theorem’s right side plus \(2\sum_{t<T}e_t/[T(1-\gamma)^2]\).

</details>

</li>

<li id="exercise-16-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-16-4">Exercise 16.4.</a></strong> How does changing the normalization of the Fisher matrix affect the step?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare \(F\) to \(F/(1-\gamma)\).

</details>

<details markdown="1">
<summary>Solution</summary>

At a fixed objective, scaling \(F\) by \(1/(1-\gamma)\) scales the natural direction by \(1-\gamma\). The learning rate must increase by the reciprocal factor to preserve the same logit change.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 10–11</a></li>
<li><a href="https://arxiv.org/abs/1908.00261">Agarwal, Kakade, Lee and Mahajan, On the Theory of Policy Gradient Methods</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
