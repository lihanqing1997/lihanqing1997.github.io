---
layout: note-detail
breadcrumb_child_label_en: "5. Model-based estimation"
breadcrumb_child_label_fr: "5. Estimation fondée sur un modèle"
breadcrumb_child_label_zh: "5. 基于模型的估计"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/sampling-models/"
note_next_url: "/notes/reinforcement-learning/temporal-difference-learning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#simulation">Model perturbation and policy loss</a></li><li><a href="#empirical">Planning in an empirical MDP</a></li><li><a href="#variance">The variance term and the sharp rate</a></li><li><a href="#hard-instance">A two-state lower bound</a></li><li><a href="#abstraction">Exact state aggregation</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="learning-a-model-and-planning-in-it"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="an-occupancy-weighted-error-identity"></span>
{:/nomarkdown}

### 5.1  Model perturbation and policy loss {#simulation}

Let \(M=(r,P)\) and \(\widehat M=(\widehat r,\widehat P)\) share finite state/action spaces and \(0\le\gamma<1\). Assume \(|r|,|\widehat r|\le R_{\max}\). A learned model supports simulated Bellman backups, policy search, or short model rollouts. Its usefulness depends on prediction errors at state-action pairs the planner will use.

\begin{theorem}[[Theorem 5.1 (discounted simulation bound).](#theorem-discounted-simulation-bound){: .note-permalink}]
If \(\|r-\widehat r\|_\infty\le\varepsilon_r\) and
\(\sup_{s,a}\|P(\cdot\mid s,a)-\widehat P(\cdot\mid s,a)\|_1\le\varepsilon_P\),
then every stationary policy satisfies
\[
\|V_M^\pi-V_{\widehat M}^\pi\|_\infty
\le\varepsilon_{\mathrm{val}}:=
\frac{\varepsilon_r}{1-\gamma}
+\frac{\gamma R_{\max}\varepsilon_P}{(1-\gamma)^2}.
\]
\end{theorem}
{: #theorem-discounted-simulation-bound data-result-number="5.1"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
Subtract the two Bellman equations, adding and subtracting \(\gamma P_\pi V_{\widehat M}^\pi\):
\[
(I-\gamma P_\pi)(V_M^\pi-V_{\widehat M}^\pi)
=(r_\pi-\widehat r_\pi)+\gamma(P_\pi-\widehat P_\pi)V_{\widehat M}^\pi.
\]
The right-hand side has norm at most
\(\varepsilon_r+\gamma\varepsilon_P R_{\max}/(1-\gamma)\).
The earlier Neumann-series proof gives
\[
\|(I-\gamma P_\pi)^{-1}\|_\infty
\le\sum_{t=0}^\infty\gamma^t\|P_\pi^t\|_\infty
=1/(1-\gamma).
\]
Multiplying proves the bound. These are uniform inequalities, so the conclusion remains valid for a policy selected from the same model-fitting data on an event where the model bounds hold simultaneously.
\end{proof}
{: #proof-theorem-discounted-simulation-bound data-proof-status="proof"}

If \(\widehat\pi\) is optimal in \(\widehat M\), or is uniformly \(\eta\)-suboptimal there, then
\[
\begin{aligned}
V_M^*-V_M^{\widehat\pi}
&=(V_M^{\pi^*}-V_{\widehat M}^{\pi^*})
+(V_{\widehat M}^{\pi^*}-V_{\widehat M}^{\widehat\pi})
+(V_{\widehat M}^{\widehat\pi}-V_M^{\widehat\pi})\\
&\le(2\varepsilon_{\mathrm{val}}+\eta)\mathbf1.
\end{aligned}
\]
This separates estimation and planning error. It requires model accuracy beyond the fitted policy alone because the comparator policy also appears.

\begin{proposition}[[Proposition 5.2 (where model error matters).](#proposition-where-model-error-matters){: .note-permalink}]
For a fixed policy, define
\(e^\pi(s,a)=r(s,a)-\widehat r(s,a)+
\gamma(P-\widehat P)V_{\widehat M}^\pi(s,a)\).
Then
\[
J_M(\pi)-J_{\widehat M}(\pi)
=\frac1{1-\gamma}\mathbb E_{d_{\rho,M}^\pi}[e^\pi(S,A)].
\]
\end{proposition}
{: #proposition-where-model-error-matters data-result-number="5.2"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
The preceding Bellman subtraction is
\(V_M^\pi-V_{\widehat M}^\pi=(I-\gamma P_\pi)^{-1}e_\pi^\pi\).
Multiply by \(\rho^\top\), expand the absolutely convergent resolvent, and use occupancy:
\[
\rho^\top\sum_{t=0}^\infty\gamma^tP_\pi^t e_\pi^\pi
=\frac1{1-\gamma}\sum_s d_{\rho,S,M}^\pi(s)
\sum_a\pi(a\mid s)e^\pi(s,a).
\]
All terms are bounded by a constant times \(\gamma^t\); no uncontrolled limit exchange is required.
\end{proof}
{: #proof-proposition-where-model-error-matters data-proof-status="proof"}

### 5.2  Planning in an empirical MDP {#empirical}

Assume realized rewards in \([0,1]\). For each of the \(m=|\mathsf X|\) pairs, draw \(n\) independent \((R_i,S'_i)\) from its kernel. Let \(\widehat r\) be the sample mean and \(\widehat P\) the empirical successor distribution. Solve the empirical Bellman equations for \(\widehat Q^*\) and take a greedy policy. The total sample count is \(mn\).

\begin{theorem}[[Theorem 5.3 (A fixed-function bound).](#elementary-bound){: .note-permalink}]
With probability at least \(1-\delta\), \[\|\widehat Q^*-Q^*\|_\infty\le \frac{1}{(1-\gamma)^2}\sqrt{\frac{\log(2m/\delta)}{2n}}.\]
\end{theorem}
{: #elementary-bound data-result-number="5.3"}

\begin{proof}
Let \(\mathcal TQ=r+\gamma P\max_a Q(\cdot,a)\) be the optimal action-value operator and \(\widehat{\mathcal T}\) its empirical version. Contraction gives \[(1-\gamma)\|\widehat Q^*-Q^*\|_\infty\le\|(\widehat{\mathcal T}-\mathcal T)Q^*\|_\infty.\] Each coordinate on the right is the centered empirical mean of \(R_i+\gamma V^*(S'_i)\), which lies in \([0,(1-\gamma)^{-1}]\). Apply Hoeffding and a union bound. The true \(V^*\) is fixed before sampling. The same concentration step with \(\widehat V^*\) would need a uniform or dependence argument.
\end{proof}
{: data-proof-status="proof" #proof-elementary-bound}

A uniform action-value error \(e\) implies \(V^*(s)-Q^*(s,\widehat\pi(s))\le 2e\). Applying the policy resolvent gives \(\|V^*-V^{\widehat\pi}\|_\infty\le 2e/(1-\gamma)\). This reduction can lose a factor of the effective horizon.

### 5.3  The variance term and the sharp rate {#variance}

For fixed \(\pi\), let \(\sigma_\pi^2(s)=\operatorname{Var}(G\mid S_0=s)\) and \(\nu_\pi(s)=\operatorname{Var}(R_1+\gamma V^\pi(S_1)\mid S_0=s)\), with action randomness included. Total variance conditional on \((A_0,R_1,S_1)\) gives \[\sigma_\pi^2=\nu_\pi+\gamma^2P_\pi\sigma_\pi^2.\]

\begin{proposition}[[Proposition 5.4 (Accumulated conditional deviation).](#total-variance){: .note-permalink}]
Writing \(B=(1-\gamma)^{-1}\) and taking square roots componentwise, \[\|(I-\gamma P_\pi)^{-1}\sqrt{\nu_\pi}\|_\infty\le\sqrt{2}\,B^{3/2}.\]
\end{proposition}
{: #total-variance data-result-number="5.4"}

\begin{proof}
Put \(D=(I-\gamma P_\pi)^{-1}\). Its nonnegative rows sum to \(B\). Cauchy–Schwarz gives \((D\sqrt{\nu_\pi})^2\le B D\nu_\pi\) componentwise. Moreover \(D\nu_\pi=\sigma_\pi^2+\gamma(1-\gamma)DP_\pi\sigma_\pi^2\le(1+\gamma)B^2\mathbf1\) since \(0\le G\le B\). Combine the inequalities.
\end{proof}
{: data-proof-status="proof" #proof-total-variance}

**Sharp result from the text.** For the tabular discounted generative model with known rewards in \([0,1]\), a common action set of size \(A\) and \(S\) states, the minimax order for estimating \(Q^*\) in sup norm, up to logarithms, is \[\widetilde\Theta\!\left(\frac{SA}{(1-\gamma)^3\epsilon^2}\right)\] in the small-error, high-confidence regime with \(\gamma\) near one. See Agarwal et al., Theorems 2.6–2.7, for the exact statements and the separate planning guarantee. The elementary proof gives exponent four. The variance calculation explains the improvement for a fixed policy. Extending it to the policy optimized on the sample is an additional step.

### 5.4  A two-state lower bound {#hard-instance}

\begin{example}[[Example 5.5 (Sensitivity to a rare exit).](#hard-chain){: .note-permalink}]
A state pays one and returns to itself with probability \(p\). Otherwise it moves to a zero-reward absorbing state. Its value is \(v(p)=1/(1-\gamma p)\). For \(h=1-\gamma\le1/2\), take \(p=1-h\) and \(q=p+24\epsilon h^2\) where \(0<\epsilon\le1/24\). Then \(q\le1-h/2\) and \[v(q)-v(p)=\frac{\gamma(q-p)}{(1-\gamma p)(1-\gamma q)}\ge3\epsilon.\] Yet \(\mathrm{kl}(p,q)\le(q-p)^2/[q(1-q)]\le2304\epsilon^2 h^3\). Testing on the midpoint of the values gives a lower bound \(\mathrm{kl}(1-\delta,\delta)/(2304\epsilon^2 h^3)\) on expected informative queries under \(p\). This proves the horizon dependence for a single pair.
\end{example}
{: #hard-chain data-result-number="5.5"}

{::nomarkdown}
<span class="rl-anchor" id="latent-states-and-planning-consistency"></span>
{:/nomarkdown}

### 5.5  Exact state aggregation {#abstraction}

Assume states sharing a label have the same available actions. A representation \(z=\phi(s)\) is an exact controlled abstraction if, whenever \(\phi(s)=\phi(\widetilde s)\), for every action \(a\),
\[
r(s,a)=r(\widetilde s,a),\qquad
\sum_{s':\phi(s')=z'}P(s'\mid s,a)
=\sum_{s':\phi(s')=z'}P(s'\mid\widetilde s,a)
\quad\text{for every }z'.
\]
These equalities define a well-defined latent reward and transition kernel. For any \(v\) on latent states, the ground Bellman backup of \(v\circ\phi\) equals \((T_{\mathrm{latent}}v)\circ\phi\), by substitution into the displayed sums. Iterating from zero and taking the uniform contraction limit proves \(V^*=V_{\mathrm{latent}}^*\circ\phi\), and a latent greedy policy is optimal in the original MDP. Predicting observations well does not imply these reward-and-control identities.

\begin{example}[[Worked example 5.6 (small transition error, long-horizon effect).](#example-small-transition-error-long-horizon-effect){: .note-permalink}]
State \(g\) gives reward one and stays in \(g\) with probability \(1-p\), otherwise entering a zero-reward absorbing state. A model incorrectly sets \(p=0\). Then
\[
V_M(g)=\frac1{1-\gamma+\gamma p},\qquad
V_{\widehat M}(g)=\frac1{1-\gamma},
\]
\[
V_{\widehat M}(g)-V_M(g)
=\frac{\gamma p}{(1-\gamma)(1-\gamma+\gamma p)}.
\]
The row \(\ell^1\) error is \(2p\). For \(p\ll1-\gamma\), the actual value error is approximately \(\gamma p/(1-\gamma)^2\), exhibiting the squared effective-horizon dependence.
\end{example}
{: #example-small-transition-error-long-horizon-effect data-result-number="5.6"}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-5-1" markdown="1">

<span class="rl-anchor" id="exercise-36-1"></span>

<span class="rl-anchor" id="exercise-22-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-5-1">Exercise 5.1.</a></strong> Two states share a latent label but have action rewards \((1,0)\) and \((0,1)\). Can a policy using only that label be optimal in both states?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write the two expected rewards as functions of the same action probability.

</details>

<details markdown="1">
<summary>Solution</summary>

No. The first state requires the first action, the second requires the second. A shared randomized action probability \(q\) gives rewards \(q\) and \(1-q\); at least one is at most \(1/2\). The abstraction violates reward consistency.

</details>

</li>

<li id="exercise-5-2" markdown="1">

<span class="rl-anchor" id="exercise-36-2"></span>

<span class="rl-anchor" id="exercise-22-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-5-2">Exercise 5.2.</a></strong> If \(\gamma=0.9\), \(R_{\max}=1\), \(\varepsilon_r=0.01\), and \(\varepsilon_P=0.001\), evaluate the uniform planning-loss guarantee.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the reward and transition contributions to the simulation bound, then account for policy selection.

</details>

<details markdown="1">
<summary>Solution</summary>

\(\varepsilon_{\mathrm{val}}=0.01/0.1+0.9(0.001)/0.1^2=0.19\). Exact planning gives a policy-loss bound \(2\varepsilon_{\mathrm{val}}=0.38\).

</details>

</li>

<li id="exercise-5-3" markdown="1">

<span class="rl-anchor" id="exercise-36-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-5-3">Exercise 5.3.</a></strong> If each reward is overestimated by \(0.1\) and transitions are exact, what is the value error at \(\gamma=0.98\) in a continuing chain?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Add the discounted shifts.

</details>

<details markdown="1">
<summary>Solution</summary>

Each time contributes \(0.1\gamma^t\), so the total is \(0.1/(1-0.98)=5\). A small per-step error can matter at long horizons.

</details>

</li>

<li id="exercise-5-4" markdown="1">

<span class="rl-anchor" id="exercise-36-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-5-4">Exercise 5.4.</a></strong> In a one-step task true rewards are \((2,1)\) and modeled rewards are \((2,3)\). Decompose the regret of optimizing the model.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Insert the modeled values of both actions.

</details>

<details markdown="1">
<summary>Solution</summary>

The true optimal action has model error zero. The model prefers the second by one, contributing \(-1\) to the decomposition. Its overestimate on the selected action is two. The total is \(0-1+2=1\).

</details>

</li>

<li id="exercise-5-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-5-5">Exercise 5.5.</a></strong> Why can the variance identity have a nonzero cross term between reward and continuation even for deterministic policies?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Return to the joint kernel.

</details>

<details markdown="1">
<summary>Solution</summary>

The conditional variance contains \(2\gamma\operatorname{Cov}(R_1,V^\pi(S_1)\mid S_0)\). If the reward is the indicator of entering a state whose continuation value is one and the alternative has value zero, that covariance is \(p(1-p)\).

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 2, Theorems 2.6–2.7</a></li>
<li><a href="https://arxiv.org/abs/2301.04104">Hafner and coauthors, DreamerV3</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
