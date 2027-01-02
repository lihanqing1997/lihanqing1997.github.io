---
layout: note-detail
breadcrumb_child_label_en: "T4. Constraints, risk and robust control"
breadcrumb_child_label_fr: "T4. Contraintes, risque et commande robuste"
breadcrumb_child_label_zh: "T4. 约束、风险与鲁棒控制"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/linear-quadratic-control/"
note_next_url: "/notes/reinforcement-learning/average-reward-ergodic-control/"
note_template: unified-v1
note_kind: topic
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#constraints">Expected-cost constraints</a></li><li><a href="#risk">Risk-sensitive costs</a></li><li><a href="#cvar">Conditional value at risk</a></li><li><a href="#robust">Rectangular transition uncertainty</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="expected-constraints-and-occupancy-measures"></span>
{:/nomarkdown}

### T4.1  Expected-cost constraints {#constraints}

Return to the finite discounted reward-maximization problem. Let \(d(s,a)\) be normalized occupancy from \(\rho\), and let \(\mathcal D\) be the flow polytope proved in Chapter 3:
\[
d\ge0,\qquad \sum_a d(s,a)=(1-\gamma)\rho(s)+
\gamma\sum_{x,a}d(x,a)P(s\mid x,a).
\]
For cost functions \(c_i\) and normalized budgets \(b_i\), the constrained problem is
\[
\max_{d\in\mathcal D}\langle r,d\rangle
\quad\text{subject to }\langle c_i,d\rangle\le b_i.
\]
Dividing objective and budgets by \(1-\gamma\) converts to unnormalized discounted returns. Every feasible occupancy is realized by a stationary randomized policy; deterministic policies need not suffice under constraints.

For \(\lambda_i\ge0\), set
\[
L(d,\lambda)=\langle r,d\rangle-\sum_i\lambda_i(\langle c_i,d\rangle-b_i),
\quad g(\lambda)=\max_{d\in\mathcal D}L(d,\lambda).
\]
For feasible \(d\), \(L(d,\lambda)\ge\langle r,d\rangle\), so \(g(\lambda)\) is an upper bound on the constrained optimum. **External theorem input:** finite-dimensional linear-programming strong duality gives equality with \(\min_{\lambda\ge0}g(\lambda)\) when the displayed finite LP is feasible (its objective is bounded by compactness). This is an LP theorem, not a claim of strong duality for arbitrary neural-policy parameterizations.

\begin{proof}
At a primal-dual optimal pair \(d_*,\lambda_*\), equality of the primal and dual values gives
\[
0=g(\lambda_*)-\langle r,d_*\rangle
\ge L(d_*,\lambda_*)-\langle r,d_*\rangle
=\sum_i\lambda_{*,i}(b_i-\langle c_i,d_*\rangle)\ge0.
\]
All summands are nonnegative; hence
\(\lambda_{*,i}(b_i-\langle c_i,d_*\rangle)=0\) for every \(i\).
This proves complementary slackness. For any maximizing \(d_\lambda\),
\[
g(\lambda')\ge L(d_\lambda,\lambda')
=g(\lambda)+\sum_i(\lambda_i'-\lambda_i)
(b_i-\langle c_i,d_\lambda\rangle),
\]
so \(b_i-\langle c_i,d_\lambda\rangle\) is a subgradient of \(g\).
Projected descent therefore increases the multiplier when a cost exceeds its budget:
\(\lambda_i^+=[\lambda_i+\eta(\langle c_i,d_\lambda\rangle-b_i)]_+\).
\end{proof}
{: #proof-1 data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="entropic-risk-the-sign-of-the-parameter-matters"></span>
{:/nomarkdown}

### T4.2  Risk-sensitive costs {#risk}

Route A always costs one. Route B costs \(100\) with probability \(0.01\) and zero otherwise. Their mean costs agree. Among the worst one percent of outcomes the average costs are one and \(100\). A mean constraint alone cannot distinguish these routes.

Return to the two routes. For a constant cost of one, taking \(\eta^{-1}\log e^\eta\) always gives \(1\). On the risky route, the 1% event with cost \(100\) contributes \(0.01e^{100\eta}\) inside the logarithm. A positive \(\eta\) can make that rare event dominate the assessment. The probability tilt in the proposition below expresses exactly how much extra weight each high cost receives.

Now let \(C\) denote a *cost* on a finite outcome space with probabilities \(p_i>0\). For \(\eta\ne0\), define
\(\mathcal R_\eta(C)=\eta^{-1}\log\sum_i p_i e^{\eta C_i}\).
Positive \(\eta\) penalizes upper-tail cost; negative \(\eta\) has the opposite tilt.

\begin{proposition}[[Proposition T4.1 (entropic variational identity).](#proposition-entropic-variational-identity){: .note-permalink}]
\[
\mathcal R_\eta(C)=
\begin{cases}
\displaystyle\sup_{q\in\Delta}\left\{\mathbb E_qC-
\eta^{-1}\mathrm{KL}(q\|p)\right\},&\eta>0,\\[3pt]
\displaystyle\inf_{q\in\Delta}\left\{\mathbb E_qC-
\eta^{-1}\mathrm{KL}(q\|p)\right\},&\eta<0.
\end{cases}
\]
\end{proposition}
{: #proposition-entropic-variational-identity data-result-number="T4.1"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
Let \(Z=\sum_i p_i e^{\eta C_i}\) and \(q_i^*=p_i e^{\eta C_i}/Z\). For every \(q\),
\[
\mathrm{KL}(q\|q^*)=\mathrm{KL}(q\|p)-\eta\mathbb E_qC+\log Z,
\]
hence
\[
\mathbb E_qC-\eta^{-1}\mathrm{KL}(q\|p)
=\mathcal R_\eta(C)-\eta^{-1}\mathrm{KL}(q\|q^*).
\]
Nonnegativity of KL proves the supremum for \(\eta>0\) and the infimum for \(\eta<0\), both attained at \(q^*\). Using a supremum for both signs would reverse the second conclusion.
\end{proof}
{: #proof-proposition-entropic-variational-identity data-proof-status="proof"}

For bounded cost, the log moment-generating function is three times continuously differentiable near zero, with derivatives obtained from a finite sum (or dominated differentiation for a bounded random variable). Taylor's theorem gives
\[
\mathcal R_\eta(C)=\mathbb EC+\frac\eta2\operatorname{Var}(C)+O(\eta^2),
\qquad \eta\to0.
\]
Thus \(\mathcal R_0(C)\) is defined continuously as \(\mathbb EC\). For a discounted *total* cost, the effective future exponential parameter becomes \(\eta\gamma^t\); a stationary recursion with an unchanged parameter generally represents a different, nested risk criterion. Time consistency must be specified rather than assumed.

{::nomarkdown}
<span class="rl-anchor" id="cvar-and-a-finite-dual-representation"></span>
{:/nomarkdown}

### T4.3  Conditional value at risk {#cvar}

Suppose the dispatcher asks for the *mean cost among the worst 2% of trips*. On route B, only 1% of trips cost \(100\). The other 1% needed to fill this tail cost zero. The tail average is \([0.01(100)+0.01(0)]/0.02=50\). The threshold \(v\) below lets us compute this average even when many trips tie at the cutoff.

For upper-tail cost and \(0<\alpha<1\), define
\[
\operatorname{CVaR}_\alpha(C)
=\min_{v\in\mathbb R}\left\{v+\frac1{1-\alpha}\mathbb E(C-v)_+\right\}.
\]
The convex objective has subgradients between
\(1-\Pr(C\ge v)/(1-\alpha)\) and
\(1-\Pr(C>v)/(1-\alpha)\). A minimizing \(v\) therefore satisfies
\(\Pr(C>v)\le1-\alpha\le\Pr(C\ge v)\), the quantile condition.

The same tail average can be calculated by changing the weights on the outcomes. You may increase each outcome’s probability by a factor of at most \(1/(1-\alpha)\), while keeping the total probability at one. The largest mean cost under such weights is exactly \(\operatorname{CVaR}_\alpha(C)\). The cap forces even the worst outcomes to share weight with others when their original probability is too small to fill the tail.

\begin{proof}
For any random weight \(Z\) with \(0\le Z\le1/(1-\alpha)\) and \(\mathbb EZ=1\),
\[
\mathbb E[ZC]=v+\mathbb E[Z(C-v)]
\le v+\frac1{1-\alpha}\mathbb E(C-v)_+.
\]
Choose a minimizing quantile \(v_*\). Set \(Z=1/(1-\alpha)\) on \(C>v_*\), \(Z=0\) on \(C<v_*\), and choose a constant on \(C=v_*\) to make \(\mathbb EZ=1\). The quantile inequalities ensure this constant lies in \([0,1/(1-\alpha)]\); if the atom has zero mass, no adjustment is needed. Every displayed inequality is then an equality. Hence
\[
\operatorname{CVaR}_\alpha(C)
=\max_{\substack{0\le Z\le1/(1-\alpha)\\\mathbb EZ=1}}\mathbb E[ZC].
\]
This proof includes atoms at the quantile, where “average above the quantile” without a partial-atom convention is ambiguous.
\end{proof}
{: #proof-3 data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="rectangular-robust-control"></span>
{:/nomarkdown}

### T4.4  Rectangular transition uncertainty {#robust}

Suppose we know the cost of a flooded road but are uncertain about its flood probability. At each state and action, list the plausible transition distributions. The inner maximization asks which of those distributions gives the largest future cost. The outer minimization then chooses the action with the smallest such worst-case cost. Choosing the adverse distribution separately at each pair is the assumption called *rectangularity*.

For cost minimization with an adversarial transition row in a nonempty compact set \(\mathcal P_{s,a}\), define
\[
(T_{\mathrm{rob}}V)(s)=\min_a\{c(s,a)+
\gamma\max_{p\in\mathcal P_{s,a}}p^\top V\}.
\]
For all probability vectors \(p\),
\(|p^\top(V-W)|\le\|V-W\|_\infty\); taking maxima and then minima preserves this bound. Thus \(T_{\mathrm{rob}}\) is a \(\gamma\)-contraction. Its sequential game interpretation assumes *rectangularity*: nature can choose each admissible row independently at each visited state-action pair. A single unknown model with coupled row restrictions is a different uncertainty model and need not obey this Bellman recursion.

\begin{example}[[Worked example T4.2 (randomization and tail cost).](#example-randomization-and-tail-cost){: .note-permalink}]
One state has actions \(a,b\) with rewards \(0,1\) and costs \(0,2\). Under normalized budget \(b_1=1\), choosing \(b\) with probability \(q\) requires \(2q\le1\), so the optimal constrained policy uses \(q=1/2\). Neither deterministic policy attains this feasible reward. Separately, a cost that is \(10\) with probability \(0.1\) and \(0\) otherwise has mean \(1\), but
\(\operatorname{CVaR}_{0.9}=10\) and
\(\mathcal R_\eta=\eta^{-1}\log(0.9+0.1e^{10\eta})\).
An expectation budget and a tail-risk budget constrain different behavior.
\end{example}
{: #example-randomization-and-tail-cost data-result-number="T4.2"}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-T4-1" markdown="1">

<span class="rl-anchor" id="exercise-40-1"></span>

<span class="rl-anchor" id="exercise-25-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T4-1">Exercise T4.1.</a></strong> Compute the entropic-risk derivative at \(\eta=0\) for the worked cost distribution.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the cost variance and use the local expansion of entropic risk.

</details>

<details markdown="1">
<summary>Solution</summary>

Its second moment is \(10\), mean is \(1\), and variance is \(9\). The Taylor coefficient is \(\operatorname{Var}(C)/2=4.5\).

</details>

</li>

<li id="exercise-T4-2" markdown="1">

<span class="rl-anchor" id="exercise-40-2"></span>

<span class="rl-anchor" id="exercise-25-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T4-2">Exercise T4.2.</a></strong> Find a multiplier certifying the constrained one-state optimum.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write the two actionwise Lagrangian values and find where their upper envelope is minimized.

</details>

<details markdown="1">
<summary>Solution</summary>

The dual is \(g(\lambda)=\lambda+\max\{0,1-2\lambda\}\), \(\lambda\ge0\). It decreases to \(1/2\) on \([0,1/2]\) and increases afterward, so \(\lambda_*=1/2\), matching primal reward \(q=1/2\).

</details>

</li>

<li id="exercise-T4-3" markdown="1">

<span class="rl-anchor" id="exercise-40-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T4-3">Exercise T4.3.</a></strong> Compute the worst-five-percent mean for route B.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Fill the tail with the worst one percent, then four percent of zeros.

</details>

<details markdown="1">
<summary>Solution</summary>

The mass-weighted tail loss is \(0.01(100)+0.04(0)=1\). Divide by \(0.05\) to obtain \(20\). Averaging only outcomes strictly above the quantile would mishandle the atom at zero.

</details>

</li>

<li id="exercise-T4-4" markdown="1">

<span class="rl-anchor" id="exercise-40-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T4-4">Exercise T4.4.</a></strong> A fast action costs three and pays six. A slow action costs zero and pays two. What mixture maximizes reward under a mean cost budget of one?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Let \(p\) be the probability of the fast action.

</details>

<details markdown="1">
<summary>Solution</summary>

Cost \(3p\le1\) gives \(p\le1/3\). Reward \(2+4p\) increases with \(p\), so choose \(1/3\) and obtain \(10/3\). A pathwise budget would rule out the fast action altogether.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://www.sciencedirect.com/science/article/pii/S0378426602002716">Rockafellar–Uryasev, conditional value-at-risk for general loss distributions</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
