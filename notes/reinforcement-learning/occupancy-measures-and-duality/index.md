---
layout: note-detail
breadcrumb_child_label_en: "3. Occupancy measures and duality"
breadcrumb_child_label_fr: "3. Mesures d’occupation et dualité"
breadcrumb_child_label_zh: "3. 占用测度与对偶性"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/bellman-optimality-equations/"
note_next_url: "/notes/reinforcement-learning/sampling-models/"
note_template: unified-v1
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#flow">Discounted state–action frequencies</a></li><li><a href="#realization">Realizing a feasible flow</a></li><li><a href="#duality">Primal and dual linear programs</a></li><li><a href="#performance">The performance difference lemma</a></li></ol></details>
{:/nomarkdown}

### 3.1  Discounted state–action frequencies {#flow}

Fix a finite discounted MDP and a start distribution \(\rho\). If \(T\) is independent of the trajectory with \(\mathbb P(T=t)=(1-\gamma)\gamma^t\), then the distribution of \((S_T,A_T)\) is the occupancy measure.

\begin{definition}[[Definition 3.1 (Normalized discounted occupancy).](#definition-normalized-discounted-occupancy){: .note-permalink}]
For any policy, including a history-dependent one, define the normalized state-action occupancy and its state marginal by
\[
d_\rho^\pi(s,a)=(1-\gamma)\sum_{t\ge0}\gamma^t\mathbb P_\rho^\pi(S_t=s,A_t=a),
\qquad d_{\rho,S}^\pi(s)=\sum_a d_\rho^\pi(s,a).
\]
All terms are nonnegative, so summing them in either order gives \(\sum_{s,a}d_\rho^\pi(s,a)=1\). This notation always reserves \(d_\rho^\pi\) for state-action mass and \(d_{\rho,S}^\pi\) for state mass.
\end{definition}
{: #definition-normalized-discounted-occupancy data-result-number="3.1"}

\begin{proposition}[[Proposition 3.2 (occupancy identities).](#proposition-occupancy-identities){: .note-permalink}]
For every bounded \(f\),
\[
\mathbb E_\rho^\pi\sum_{t\ge0}\gamma^tf(S_t,A_t)
=\frac{\langle d_\rho^\pi,f\rangle}{1-\gamma},
\]
and
\[
d_{\rho,S}^\pi(s')=(1-\gamma)\rho(s')
+\gamma\sum_{s,a}d_\rho^\pi(s,a)P(s'\mid s,a).
\]
For stationary \(\pi\), \(d_\rho^\pi(s,a)=d_{\rho,S}^\pi(s)\pi(a\mid s)\).
\end{proposition}
{: #proposition-occupancy-identities data-result-number="3.2"}

\begin{proof}
The series of absolute expected values is bounded by \(\|f\|_\infty/(1-\gamma)\). Therefore
\[
\begin{aligned}
\langle d_\rho^\pi,f\rangle
&=(1-\gamma)\sum_{t\ge0}\gamma^t
\sum_{s,a}f(s,a)\mathbb P(S_t=s,A_t=a)\\
&=(1-\gamma)\mathbb E\sum_{t\ge0}\gamma^tf(S_t,A_t).
\end{aligned}
\]
For the flow equation, isolate time zero and reindex a nonnegative series:
\[
\begin{aligned}
d_{\rho,S}^\pi(s')-(1-\gamma)\rho(s')
&=(1-\gamma)\sum_{t=1}^{\infty}\gamma^t\mathbb P(S_t=s')\\
&=\gamma(1-\gamma)\sum_{u\ge0}\gamma^u
\sum_{s,a}\mathbb P(S_u=s,A_u=a)P(s'\mid s,a)\\
&=\gamma\sum_{s,a}d_\rho^\pi(s,a)P(s'\mid s,a).
\end{aligned}
\]
Under stationarity, substitute \(\mathbb P(S_t=s,A_t=a)=\mathbb P(S_t=s)\pi(a\mid s)\) into the defining sum to obtain the factorization.
\end{proof}
{: #proof-proposition-occupancy-identities data-proof-status="proof"}

### 3.2  Realizing a feasible flow {#realization}

\begin{theorem}[[Theorem 3.3 (finite occupancy polytope).](#theorem-finite-occupancy-polytope){: .note-permalink}]
An array \(d\ge0\) is the occupancy of a stationary randomized policy if and only if its state marginal \(d_S\) satisfies the flow equations above. A realizing policy is \(\pi(a\mid s)=d(s,a)/d_S(s)\) whenever \(d_S(s)>0\).
\end{theorem}
{: #theorem-finite-occupancy-polytope data-result-number="3.3"}

\begin{proof}
Necessity was proved above. Conversely, summing the assumed flow equations gives
\[
\sum_{s,a}d(s,a)=(1-\gamma)+\gamma\sum_{s,a}d(s,a),
\quad\text{hence }\sum_{s,a}d(s,a)=1.
\]
Define \(\pi\) by the ratio and choose it arbitrarily on zero-mass states. Then \(d(s,a)=d_S(s)\pi(a\mid s)\) and, using row vectors,
\[
d_S=(1-\gamma)\rho+\gamma d_SP_\pi.
\]
The actual occupancy marginal \(\tilde d_S\) for this policy satisfies the same identity. Set \(z=d_S-\tilde d_S\). Since \(P_\pi\) is stochastic,
\[
\begin{aligned}
\|z\|_1&=\gamma\|zP_\pi\|_1\\
&\le\gamma\sum_{s'}\sum_s|z(s)|P_\pi(s,s')
=\gamma\|z\|_1.
\end{aligned}
\]
Because \(\gamma<1\), \(z=0\); hence \(d=d_\rho^\pi\). In particular, any history-dependent policy's occupancy can be realized by a stationary randomized one for the fixed initial law \(\rho\).
\end{proof}
{: #proof-theorem-finite-occupancy-polytope data-proof-status="proof"}

For a stationary policy, treating state distributions as column vectors, \[d_{\rho,S}^\pi=(1-\gamma)(I-\gamma P_\pi^\top)^{-1}\rho.\] Thus every achievable occupancy has a stationary realization. The time-by-time construction in [Chapter 1](/notes/reinforcement-learning/markov-decision-processes/#returns) preserves more marginals and can require a different policy at each time.

### 3.3  Primal and dual linear programs {#duality}

Let \(J_\rho^*=\langle\rho,V^*\rangle\), \(P_aW(s)=\sum_x P(x\mid s,a)W(x)\) and \(\langle d,r\rangle=\sum_{s,a}d(s,a)r(s,a)\). Write the flow equations as \(Bd=(1-\gamma)\rho\) where \((B^\top W)(s,a)=W(s)-\gamma P_aW(s)\). For \(d\ge0\) the Lagrangian is \[L(d,W)=\langle\rho,W\rangle+\frac{\langle d,r-B^\top W\rangle}{1-\gamma}.\] Its supremum over \(d\) is finite exactly when \(B^\top W\ge r\). See [Appendix C](/notes/reinforcement-learning/convex-optimization-and-duality/#duality) for the general form.

\begin{theorem}[[Theorem 3.4 (occupancy–Bellman duality).](#theorem-occupancybellman-duality){: .note-permalink}]
Let \(\mathcal D_\rho\) be the nonnegative arrays satisfying discounted flow. Then
\[
\max_{d\in\mathcal D_\rho}\frac{\langle d,r\rangle}{1-\gamma}
=\min_{W:\ W(s)\ge r(s,a)+\gamma P_aW(s)}\langle\rho,W\rangle
=J_\rho^*.
\]
\end{theorem}
{: #theorem-occupancybellman-duality data-result-number="3.4"}

\begin{proof}
For dual-feasible \(W\) and primal-feasible \(d\), use flow to calculate the exact gap:
\[
\begin{aligned}
\langle\rho,W\rangle-\frac{\langle d,r\rangle}{1-\gamma}
&=\frac1{1-\gamma}\sum_{s,a}d(s,a)
[W(s)-r(s,a)-\gamma P_aW(s)]\ge0.
\end{aligned}
\]
Thus every primal value is at most every dual value. Now choose \(W=V^*\) and \(d=d_\rho^{\pi^*}\). Every action selected by \(\pi^*\) is a Bellman maximizer, so
\[
d_\rho^{\pi^*}(s,a)[V^*(s)-r(s,a)-\gamma P_aV^*(s)]=0.
\]
Their gap is zero. This constructs optimizers and proves strong duality directly. For any optimal pair \((d,W)\), the same nonnegative gap sum gives complementary slackness at every positive-mass action.
\end{proof}
{: #proof-theorem-occupancybellman-duality data-proof-status="proof"}

\begin{proposition}[[Proposition 3.5 (optimality on visited states).](#proposition-optimality-on-visited-states){: .note-permalink}]
Let
\(g(s,a)=V^*(s)-r(s,a)-\gamma P_aV^*(s)\ge0\). For every policy,
\[
J_\rho^*-J_\rho(\pi)=\frac{\langle d_\rho^\pi,g\rangle}{1-\gamma}.
\]
Consequently \(\pi\) is optimal for \(\rho\) exactly when \(d_\rho^\pi(s,a)>0\) implies \(g(s,a)=0\).
\end{proposition}
{: #proposition-optimality-on-visited-states data-result-number="3.5"}

\begin{proof}
Multiply the occupancy flow equation by \(V^*(s')\) and sum:
\[
\sum_{s,a}d_\rho^\pi(s,a)[V^*(s)-\gamma P_aV^*(s)]
=(1-\gamma)\sum_s\rho(s)V^*(s).
\]
Subtract \(\langle d_\rho^\pi,r\rangle=(1-\gamma)J_\rho(\pi)\) to obtain the gap identity. All summands \(d_\rho^\pi(s,a)g(s,a)\) are nonnegative, and there are finitely many. Hence
\[
\langle d_\rho^\pi,g\rangle=0
\iff d_\rho^\pi(s,a)g(s,a)=0\quad\text{for every }s,a.
\]
Optimality for a single initial distribution places no restriction on actions at states that policy never visits.
\end{proof}
{: #proof-proposition-optimality-on-visited-states data-proof-status="proof"}

### 3.4  The performance difference lemma {#performance}

\begin{theorem}[[Theorem 3.6 (performance difference).](#theorem-performance-difference){: .note-permalink}]
For stationary policies \(\pi,\pi'\),
\[
J_\rho(\pi')-J_\rho(\pi)
=\frac1{1-\gamma}\sum_{s,a}d_\rho^{\pi'}(s,a)A^\pi(s,a).
\]
\end{theorem}
{: #theorem-performance-difference data-result-number="3.6"}

\begin{proof}
Under the trajectory law of \(\pi'\), the one-step identity gives
\[
\mathbb E A^\pi(S_t,A_t)
=\mathbb E[R_{t+1}+\gamma V^\pi(S_{t+1})-V^\pi(S_t)].
\]
Multiply by \(\gamma^t\) and sum only to \(n-1\):
\[
\begin{aligned}
\sum_{t=0}^{n-1}\gamma^t\mathbb E A^\pi(S_t,A_t)
&=\mathbb E G^{(n)}-\mathbb E V^\pi(S_0)
+\gamma^n\mathbb E V^\pi(S_n).
\end{aligned}
\]
Here \(|\gamma^n\mathbb E V^\pi(S_n)|\le\gamma^nR_{\max}/(1-\gamma)\to0\), and \(\mathbb E G^{(n)}\to J_\rho(\pi')\). Also \(|A^\pi|\le2R_{\max}/(1-\gamma)\), so the advantage series is absolutely integrable. Pass to the limit and use the occupancy identity to obtain the formula.
\end{proof}
{: #proof-theorem-performance-difference data-proof-status="proof"}

\begin{example}[[Worked example 3.7 (advantage and repeated improvement).](#example-advantage-and-repeated-improvement){: .note-permalink}]
In one state, let actions \(a,b\) have rewards \(0,1\), both returning to that state, and let \(\pi(b)=p\). Then
\[
V^\pi=\frac p{1-\gamma},\quad
Q^\pi(a)=\frac{\gamma p}{1-\gamma},\quad
Q^\pi(b)=1+\frac{\gamma p}{1-\gamma}.
\]
Thus \(A^\pi(a)=-p\), \(A^\pi(b)=1-p\). For \(\pi'(b)=q\),
\[
\mathbb E_{d^{\pi'}}A^\pi=(1-q)(-p)+q(1-p)=q-p,
\quad J(\pi')-J(\pi)=\frac{q-p}{1-\gamma}.
\]
The advantage measures one-step improvement; occupancy and the horizon factor accumulate its repeated effect.
\end{example}
{: #example-advantage-and-repeated-improvement data-result-number="3.7"}

\begin{corollary}[[Corollary 3.8 (One-step suboptimality).](#policy-loss){: .note-permalink}]
For stationary \(\pi\), \[0\le J_\rho^*-J_\rho(\pi)\le \frac{\mathbb E_{s\sim d_{\rho,S}^{\pi^*}}[(TV^\pi)(s)-V^\pi(s)]}{1-\gamma}.\] If \(d_{\rho,S}^{\pi^*}\le C\nu\) pointwise, the expectation can be replaced by \(C\mathbb E_\nu[TV^\pi-V^\pi]\).
\end{corollary}
{: #policy-loss data-result-number="3.8"}

\begin{proof}
Take \(\pi'=\pi^*\) and maximize \(A^\pi(s,a)\) separately at each state. This maximum is nonnegative since \(\sum_a\pi(a\mid s)A^\pi(s,a)=0\). The density bound now applies.
\end{proof}
{: data-proof-status="proof" #proof-policy-loss}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-3-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-3-1">Exercise 3.1.</a></strong> In the one-state example, take \(p=1/4,q=3/4,\gamma=1/2\). Compute both values and the performance difference.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Evaluate the one-state geometric returns and check the occupancy advantage independently.

</details>

<details markdown="1">
<summary>Solution</summary>

\(V^\pi=1/2\), \(V^{\pi'}=3/2\), and the difference is \(1\). The occupancy advantage is \(q-p=1/2\), divided by \(1-\gamma=1/2\).

</details>

</li>

<li id="exercise-3-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-3-2">Exercise 3.2.</a></strong> Show directly from the flow equations that \(\langle d,r\rangle/(1-\gamma)\) is a linear objective over a compact polytope.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Sum the flow equations to obtain total mass, then use closedness and finite-dimensional boundedness.

</details>

<details markdown="1">
<summary>Solution</summary>

The constraints are finitely many linear equalities and inequalities. Summing flow shows \(\sum d=1\), so the feasible set is closed and bounded, hence compact. Nonemptiness follows from any stationary policy. The objective is linear, so its maximum is attained. Bellman duality is established in the optimality chapter.

</details>

</li>

<li id="exercise-3-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-3-3">Exercise 3.3.</a></strong> A chain starts at \(A\), moves to \(B\) and stays there. Compute its normalized discounted state weights.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Separate the first time from the geometric tail.

</details>

<details markdown="1">
<summary>Solution</summary>

The weight at \(A\) is \(1-\gamma\). The rest is \((1-\gamma)\sum_{t\ge1}\gamma^t=\gamma\) at \(B\). The weights sum to one, although ordinary visit counts at \(B\) diverge.

</details>

</li>

<li id="exercise-3-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-3-4">Exercise 3.4.</a></strong> Why can a dual-optimal \(W\) differ from \(V^*\) at an unreachable state?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Consider a state that no action can reach from the initial distribution.

</details>

<details markdown="1">
<summary>Solution</summary>

The objective weights \(W\) only through \(\rho\). If a state is unreachable from \(\rho\) under every action and has a self-loop of reward zero, any nonnegative value at that state satisfies its Bellman inequality without changing the objective. The minimal feasible vector is \(V^*\), but the LP minimizer need not be unique.

</details>

</li>

<li id="exercise-3-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-3-5">Exercise 3.5.</a></strong> Can two policies have the same discounted occupancy and different time-zero actions?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use a single state and \(\gamma=1/2\).

</details>

<details markdown="1">
<summary>Solution</summary>

Choose \(a\) at time zero and \(b\) thereafter, or reverse the two actions. The discounted mass at time zero is \(1/2\) and the remaining mass is \(1/2\). Each policy has occupancy \((1/2,1/2)\).

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 1, 9</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton–Barto, Reinforcement Learning: An Introduction, second edition</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
