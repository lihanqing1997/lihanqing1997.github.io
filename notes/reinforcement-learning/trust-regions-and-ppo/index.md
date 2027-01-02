---
layout: note-detail
breadcrumb_child_label_en: "17. Regularized and constrained policy optimization"
breadcrumb_child_label_fr: "17. Optimisation de politiques avec régularisation et contraintes"
breadcrumb_child_label_zh: "17. 正则化与约束策略优化"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/policy-gradient-convergence/"
note_next_url: "/notes/reinforcement-learning/deep-q-networks/"
note_template: unified-v1
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<script src="/notes/reinforcement-learning/explore.js" defer></script>
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-5">Lab 5</a><a href="/notes/reinforcement-learning/labs/#lab-6">Lab 6</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#regularization">KL-regularized returns</a></li><li><a href="#soft-bellman">Regularized Bellman operators</a></li><li><a href="#surrogate">The error of a local surrogate</a></li><li><a href="#trust-regions">Trust region policy optimization</a></li><li><a href="#ppo">Clipped policy objectives</a></li></ol></details>
{:/nomarkdown}

### 17.1  KL-regularized returns {#regularization}

For each state choose a reference distribution \(\mu(a\mid s)>0\), and let \(\tau>0\). Define
\[
\mathrm{KL}(p\|\mu)=\sum_a p_a\log\frac{p_a}{\mu_a},
\qquad 0\log0=0.
\]
We maximize discounted reward minus \(\tau\mathrm{KL}(\pi(\cdot\mid s)\|\mu(\cdot\mid s))\). For uniform \(\mu\) on \(m\) actions,
\(-\mathrm{KL}(\pi\|\mu)=H(\pi)-\log m\). Thus adding Shannon entropy instead changes values by \(\tau\log m/(1-\gamma)\) when every state has \(m\) actions; it does not change the optimal policy in that case.

\begin{theorem}[[Theorem 17.1 (finite Gibbs variational formula).](#theorem-finite-gibbs-variational-formula){: .note-permalink}]
For \(q\in\mathbb R^m\),
\[
\max_{p\in\Delta_m}\{p^\top q-\tau\mathrm{KL}(p\|\mu)\}
=\tau\log\sum_a\mu_a e^{q_a/\tau},\qquad
p_a^*=\frac{\mu_a e^{q_a/\tau}}{\sum_b\mu_b e^{q_b/\tau}}.
\]
The maximizer is unique.
\end{theorem}
{: #theorem-finite-gibbs-variational-formula data-result-number="17.1"}

\begin{proof}
Let \(Z=\sum_a\mu_a e^{q_a/\tau}>0\). Then
\(\log(p_a^*/\mu_a)=q_a/\tau-\log Z\), so for every \(p\),
\[
p^\top q-\tau\mathrm{KL}(p\|\mu)
=\tau\log Z-\tau\mathrm{KL}(p\|p^*).
\]
For \(p_a>0\), \(-\log(p_a^*/p_a)\ge1-p_a^*/p_a\). Multiplication by \(p_a\) and summation give
\[
\mathrm{KL}(p\|p^*)\ge
\sum_{a:p_a>0}(p_a-p_a^*)=\sum_{a:p_a=0}p_a^*\ge0.
\]
Since \(p^*\) is strictly positive, equality requires full support and equality in the logarithm inequality at every action, hence \(p=p^*\). Substitution gives the result.
\end{proof}
{: #proof-theorem-finite-gibbs-variational-formula data-proof-status="proof"}

{::nomarkdown}
<div class="rl-interactive" data-model="tokens"></div>
{:/nomarkdown}

### 17.2  Regularized Bellman operators {#soft-bellman}

Use \((PV)(s,a)=\sum_x P(x\mid s,a)V(x)\) and \(\mu_{\min}=\min_{s,a}\mu(a\mid s)>0\).

Set
\[
(T_\tau V)(s)=\tau\log\sum_a\mu(a\mid s)
\exp\!\left(\frac{r(s,a)+\gamma PV(s,a)}{\tau}\right),
\]
\[
T_{\pi,\tau}V=r_\pi-\tau\,\mathrm{KL}(\pi\|\mu)+\gamma P_\pi V.
\]
The variational formula gives \(T_\tau V=\max_\pi T_{\pi,\tau}V\), state by state.

Iterating \(T_\tau\) converges to a unique value table \(V_\tau\). At each state, apply the Gibbs formula to the action scores computed from that table. The resulting policy attains the maximum discounted reward with the stated KL penalty. To verify this, first show that soft updates shrink differences between tables, then compare the fixed point with what any policy can earn.

\begin{proof}
If \(\|V-W\|_\infty\le e\), each action score differs by at most \(\gamma e\). Therefore
\[
e^{-\gamma e/\tau}\sum_a\mu_a e^{q_W(a)/\tau}
\le\sum_a\mu_a e^{q_V(a)/\tau}
\le e^{\gamma e/\tau}\sum_a\mu_a e^{q_W(a)/\tau}.
\]
Taking \(\tau\log\) proves \(\|T_\tau V-T_\tau W\|_\infty\le\gamma e\).
Hence \(T_\tau\) has a unique fixed point \(V_\tau\). Let \(\pi_\tau\) be its Gibbs maximizer. Then
\(T_{\pi_\tau,\tau}V_\tau=T_\tau V_\tau=V_\tau\), so policy evaluation identifies \(V_\tau=V_\tau^{\pi_\tau}\).
For any possibly history-dependent action distribution \(p_t(\cdot\mid H_t)\), the variational inequality gives
\[
V_\tau(S_t)\ge
\mathbb E[R_{t+1}+\gamma V_\tau(S_{t+1})\mid H_t]
-\tau\mathrm{KL}(p_t(\cdot\mid H_t)\|\mu(\cdot\mid S_t)).
\]
Iterating conditional expectations for \(H\) steps yields a bound on the regularized partial return plus \(\gamma^H\mathbb E V_\tau(S_H)\). The terminal term tends to zero because \(V_\tau\) is bounded. Also, with \(\mu_{\min}=\min_{s,a}\mu(a\mid s)>0\),
\[
0\le\mathrm{KL}(p\|\mu)\le\log(1/\mu_{\min}),
\]
so the regularized return tails are uniformly bounded by
\(\gamma^H[R_{\max}+\tau\log(1/\mu_{\min})]/(1-\gamma)\).
Passing to the limit proves optimality among these policies, with equality for \(\pi_\tau\).
\end{proof}
{: #proof-2 data-proof-status="proof"}

\begin{proposition}[[Proposition 17.2 (zero-temperature value limit).](#proposition-zero-temperature-value-limit){: .note-permalink}]
\[
0\le V^*(s)-V_\tau(s)
\le\frac{\tau\log(1/\mu_{\min})}{1-\gamma}.
\]
\end{proposition}
{: #proposition-zero-temperature-value-limit data-result-number="17.2"}

\begin{proof}
The penalty is nonnegative, so every regularized policy value is at most its unregularized value, and \(V_\tau\le V^*\). Let \(\pi^*\) be a deterministic unregularized optimal policy. Its per-state penalty is
\(\tau\log[1/\mu(\pi^*(s)\mid s)]\le\tau\log(1/\mu_{\min})\). Thus
\[
V_\tau\ge V_\tau^{\pi^*}
\ge V^{\pi^*}-\sum_{t=0}^\infty\gamma^t\tau\log(1/\mu_{\min})\,\mathbf1
=V^*-\frac{\tau\log(1/\mu_{\min})}{1-\gamma}\mathbf1 .
\]
The bound is uniform in states; consequently \(V_\tau\to V^*\) uniformly as \(\tau\downarrow0\).
\end{proof}
{: #proof-proposition-zero-temperature-value-limit data-proof-status="proof"}

\begin{example}[[Worked example 17.3 (Gibbs probabilities and value).](#example-gibbs-probabilities-and-value){: .note-permalink}]
One state has rewards \(0,\log3\), uniform reference \((1/2,1/2)\), \(\tau=1\), and \(\gamma=1/2\). The common continuation factor cancels from the Gibbs probabilities:
\[
\pi_\tau=(1/4,3/4),\qquad
V_\tau=\tfrac12V_\tau+\log[(1+3)/2]=\tfrac12V_\tau+\log2.
\]
Hence \(V_\tau=2\log2\), whereas \(V^*=2\log3\). The gap \(2\log(3/2)\) is smaller than the bound \(2\log2\).
\end{example}
{: #example-gibbs-probabilities-and-value data-result-number="17.3"}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

### 17.3  The error of a local surrogate {#surrogate}

For two stationary policies define \(d=d_{\rho,S}^\pi\), \(d'=d_{\rho,S}^{\pi'}\),
\(f(s)=\sum_a\pi'(a\mid s)A^\pi(s,a)\), and
\[
\mathcal L_\pi(\pi')=J_\rho(\pi)+\frac{d^\top f}{1-\gamma},
\qquad \epsilon=\max_s\sum_a|\pi'(a\mid s)-\pi(a\mid s)|.
\]

\begin{proposition}[[Proposition 17.4 (surrogate error).](#proposition-surrogate-error){: .note-permalink}]
\[
|J_\rho(\pi')-\mathcal L_\pi(\pi')|
\le\frac{\gamma\epsilon\|f\|_\infty}{(1-\gamma)^2}.
\]
\end{proposition}
{: #proposition-surrogate-error data-result-number="17.4"}

\begin{proof}
Subtract the occupancy flow equations to obtain, as row vectors,
\[
(d'-d)^\top=\gamma(d'-d)^\top P_{\pi'}
+\gamma d^\top(P_{\pi'}-P_\pi).
\]
A stochastic matrix does not increase the \(\ell^1\) norm of a signed row vector, and
\[
\sum_{s'}|P_{\pi'}(s,s')-P_\pi(s,s')|
\le\sum_a|\pi'(a\mid s)-\pi(a\mid s)|
\sum_{s'}P(s'\mid s,a)\le\epsilon.
\]
Therefore \((1-\gamma)\|d'-d\|_1\le\gamma\epsilon\).
The performance-difference identity gives
\[
J_\rho(\pi')-\mathcal L_\pi(\pi')=\frac{(d'-d)^\top f}{1-\gamma},
\]
and Hölder's inequality proves the bound. In particular, a surrogate gain exceeding the displayed error certifies improvement. Moreover
\(\|f\|_\infty=\|\sum_a(\pi'-\pi)A^\pi\|_\infty
\le\epsilon\|A^\pi\|_\infty\), giving a quadratic bound in \(\epsilon\).
\end{proof}
{: #proof-proposition-surrogate-error data-proof-status="proof"}

Take old policy \(\pi_0\) with positive support, state law \(d_{0,S}=d_{\rho,S}^{\pi_0}\) and advantage \(A_0=A^{\pi_0}\). Then \((1-\gamma)[\mathcal L_{\pi_0}(\pi_\theta)-J_\rho(\pi_0)]\) equals

\[
L(\theta)=\mathbb E_{d_{0,S},\pi_0}[r_\theta A_0],\qquad r_\theta=\frac{\pi_\theta(a\mid s)}{\pi_0(a\mid s)}.
\]

The state law is held fixed in \(L\). The omitted derivative at equality multiplies \(\sum_a\pi_0(a\mid s)A_0(s,a)=0\), so the scaled surrogate and the scaled objective agree to first order.

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

### 17.4  Trust region policy optimization {#trust-regions}

Trust region policy optimization (TRPO) limits the average forward KL divergence \(\mathbb E_{d_{0,S}}D_{\mathrm{KL}}(\pi_0\Vert\pi_\theta)\). Its first derivative vanishes at equality. Under smoothness and fixed support its Hessian there is the Fisher matrix \(F=\mathbb E_{d_{0,S},\pi_0}[zz^\top]\), with \(z=\nabla\log\pi_0(a\mid s)\) evaluated at the old parameters.

Write \(g=\nabla L(\theta_0)\). Linearize the gain and keep the quadratic term in KL. For positive definite \(F\) and \(g\ne0\),

\[
\max_u g^\top u\quad\text{subject to}\quad \tfrac12u^\top Fu\le d.
\]

The Lagrange equation is \(g=\eta Fu\). Substitution into the active constraint gives

\[
u=\sqrt{\frac{2d}{g^\top F^{-1}g}}\,F^{-1}g.
\]

The direction is the **natural gradient**. For a scalar Bernoulli logit with \(p=0.2\), \(F=p(1-p)=0.16\). When \(g>0\) and \(d=0.005\), the local step is \(0.25\) logit units. The true KL must still be checked. In practice TRPO approximately solves the linear system using matrix-vector products and backtracks if the sampled improvement or KL check fails. Damping changes the metric.

{::nomarkdown}
<span class="rl-anchor" id="lesson-3"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-4"></span>
{:/nomarkdown}

### 17.5  Clipped policy objectives {#ppo}

Proximal policy optimization (PPO) replaces the constrained step in its clipped variant by the sample contribution

\[
\ell(r,A)=\min\{rA,\operatorname{clip}(r,1-\epsilon,1+\epsilon)A\}.
\]

For \(A>0\) this is \(A\min(r,1+\epsilon)\). For \(A<0\) multiplication reverses the ordering, giving \(A\max(r,1-\epsilon)\). A change that makes the surrogate worse still produces a corrective gradient outside the interval.

Take \(\epsilon=0.2\). Raising a helpful action’s probability from \(0.2\) to \(0.3\) gives ratio \(1.5\) and raw contribution \(1.5(3)=4.5\). PPO counts only \(1.2(3)=3.6\), so this sample supplies no incentive for a further increase. Now suppose the action was harmful, with \(A=-3\). The same increase gives \(-4.5\), worse than the clipped \(-3.6\). The minimum retains \(-4.5\), so decreasing its probability can still improve the objective. This is why the sign of the advantage matters.

{::nomarkdown}
<div class="rl-interactive" data-model="ppo"></div>
{:/nomarkdown}

\begin{example}[[Example 17.5 (Clipping and divergence).](#clipping-limit){: .note-permalink}]
For old probabilities \((1/2,1/2)\), advantages \((1,-1)\) and candidate \((p,1-p)\), the two ratios are \(2p,2(1-p)\). With clip width \(0.2\) the mean clipped objective is constant for every \(0.6\le p<1\). Meanwhile \(D_{\mathrm{KL}}(\pi_0\|\pi_p)=-\frac12\log(4p(1-p))\to\infty\) as \(p\uparrow1\). A flat clipped objective supplies no hard KL bound.
\end{example}
{: #clipping-limit data-result-number="17.5"}

Before the first update all ratios should be one. Afterward track the mean of \(\log\pi_0-\log\pi_\theta\) on the old actions, the fraction with \(|r-1|>\epsilon\), and fresh evaluation returns. The sample KL estimate can be negative. The ratio diagnostic counts both sides even when the minimum leaves the term active. Shared parameters can move one action while optimizing another.

The exact formula uses discounted occupancy. Uniformly averaging all time steps in fixed-length rollouts changes the weighting unless the sampling scheme reproduces that occupancy. Log the choice along with advantage normalization and the number of epochs when comparing implementations.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-17-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-1">Exercise 17.1.</a></strong> Show that for a fixed score vector \(q\), Gibbs probability concentrates on its maximizers as \(\tau\downarrow0\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Factor the largest exponential out of the partition function and compare each remaining exponent.

</details>

<details markdown="1">
<summary>Solution</summary>

Write \(M=\max_a q_a\). For a suboptimal action, \(p_\tau(a)=\mu_a e^{-(M-q_a)/\tau}/\sum_b\mu_b e^{-(M-q_b)/\tau}\to0\). On the maximizing set the limiting probabilities are proportional to \(\mu_a\). This statement fixes \(q\); a temperature-dependent score needs separate analysis.

</details>

</li>

<li id="exercise-17-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-2">Exercise 17.2.</a></strong> What is the exact optimization loss from using \(p\) instead of the Gibbs policy for a fixed \(q\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the exact KL remainder in the Gibbs variational identity.

</details>

<details markdown="1">
<summary>Solution</summary>

The variational identity gives \(\tau\mathrm{KL}(p\|p^*)\). This measures a one-state policy update error, not by itself the total return loss after visitation distributions change.

</details>

</li>

<li id="exercise-17-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-3">Exercise 17.3.</a></strong> For a reward gap of \(\tau\log 3\) and reference odds \(1:9\), find the new probability.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Multiply odds before converting to probabilities.

</details>

<details markdown="1">
<summary>Solution</summary>

The odds become \(3:9=1:3\). Thus the probability is \(1/(1+3)=1/4\), even though the action has larger reward.

</details>

</li>

<li id="exercise-17-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-4">Exercise 17.4.</a></strong> Add the same constant \(c\) to every action score in the one-step Gibbs problem. What changes?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Factor \(e^{c/\tau}\) out of the partition sum.

</details>

<details markdown="1">
<summary>Solution</summary>

It cancels from every probability. The log partition multiplied by \(\tau\) increases by \(c\). A shared shift leaves the policy unchanged while changing the optimal value.

</details>

</li>

<li id="exercise-17-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-5">Exercise 17.5.</a></strong> Let \(\gamma=1/2\), \(\epsilon=0.1\), and \(\|A^\pi\|_\infty\le2\). What surrogate gain suffices to certify strict improvement?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the quadratic surrogate-error bound and require a strictly larger surrogate gain.

</details>

<details markdown="1">
<summary>Solution</summary>

The quadratic error is at most \(\gamma\epsilon^2\|A^\pi\|_\infty/(1-\gamma)^2=0.04\). A gain strictly larger than \(0.04\) suffices.

</details>

</li>

<li id="exercise-17-6" markdown="1">

<span class="rl-anchor" id="exercise-24-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-6">Exercise 17.6.</a></strong> With \(\epsilon=0.2\), \(A=-2\) and \(r=0.6\), compute both terms and the local derivative with respect to \(r\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

A smaller probability is favorable for a negative advantage.

</details>

<details markdown="1">
<summary>Solution</summary>

The raw term is \(-1.2\) and the clipped term is \(-1.6\). The minimum is \(-1.6\), constant for \(r<0.8\), so the derivative is zero.

</details>

</li>

<li id="exercise-17-7" markdown="1">

<span class="rl-anchor" id="exercise-24-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-7">Exercise 17.7.</a></strong> The old probabilities are \((0.2,0.8)\) and the new ones \((0.3,0.7)\). Find both ratios and the forward KL.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Weight the negative log ratios by the old probabilities.

</details>

<details markdown="1">
<summary>Solution</summary>

The ratios are \(1.5\) and \(0.875\). The KL is \(-0.2\log 1.5-0.8\log 0.875\approx0.0257\) nats. A single outlying ratio does not determine the average divergence.

</details>

</li>

<li id="exercise-17-8" markdown="1">

<span class="rl-anchor" id="exercise-24-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-8">Exercise 17.8.</a></strong> Show that the local TRPO step has predicted gain \(\sqrt{2d\,g^\top F^{-1}g}\). What if \(g=0\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the active constraint only if a gain is possible.

</details>

<details markdown="1">
<summary>Solution</summary>

Set \(q=g^\top F^{-1}g\). Multiplying the step by \(g^\top\) gives \(q\sqrt{2d/q}=\sqrt{2dq}\). If \(g=0\) every feasible step has zero linear gain and the normalized formula is undefined. Zero is a feasible choice.

</details>

</li>

<li id="exercise-17-9" markdown="1">

<span class="rl-anchor" id="exercise-24-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-9">Exercise 17.9.</a></strong> An implementation sets the denominator to the current actor and differentiates through both log probabilities. Why does the policy loss stop learning?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Differentiate the log ratio.

</details>

<details markdown="1">
<summary>Solution</summary>

The same log probability cancels itself, so \(r\equiv1\) and \(\nabla r=0\). Store detached log probabilities at collection and reuse those exact numbers for every epoch. A detached copy refreshed every minibatch also loses the intended reference point.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 12</a></li>
<li><a href="https://proceedings.mlr.press/v37/schulman15.html">TRPO</a></li>
<li><a href="https://arxiv.org/abs/1707.06347">PPO</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
