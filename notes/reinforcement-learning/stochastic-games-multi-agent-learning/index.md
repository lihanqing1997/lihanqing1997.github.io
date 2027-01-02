---
layout: note-detail
breadcrumb_child_label_en: "T6. Stochastic games and multi-agent learning"
breadcrumb_child_label_fr: "T6. Jeux stochastiques et apprentissage multi-agents"
breadcrumb_child_label_zh: "T6. 随机博弈与多智能体学习"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/average-reward-ergodic-control/"
note_next_url: "/notes/reinforcement-learning/concentration-inequalities/"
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
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#games">Discounted zero-sum stochastic games</a></li><li><a href="#matrix">A mixed equilibrium</a></li><li><a href="#regret">External regret and coarse correlated equilibria</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="two-player-zero-sum-markov-games"></span>
{:/nomarkdown}

### T6.1  Discounted zero-sum stochastic games {#games}

Let states, maximizing-player actions \(a\), and minimizing-player actions \(b\) be finite. The first player receives bounded reward \(r(s,a,b)\), the second its negative, and the next-state kernel is \(P(\cdot\mid s,a,b)\). Actions are chosen simultaneously using independent private randomization conditional on the common history. For a value vector \(v\), define the local matrix
\[
M_s(v)_{ab}=r(s,a,b)+\gamma\sum_{s'}P(s'\mid s,a,b)v(s'),\qquad 0\le\gamma<1.
\]
The external finite matrix-game minimax theorem states
\[
\operatorname{val}(M)=\max_{x\in\Delta_A}\min_{y\in\Delta_B}x^\top My
=\min_{y\in\Delta_B}\max_{x\in\Delta_A}x^\top My,
\]
with an attained saddle pair. This follows from finite LP duality; it is the game-theory input to the following proof.

\begin{theorem}[[Theorem T6.1 (discounted Shapley operator).](#theorem-discounted-shapley-operator){: .note-permalink}]
The operator \((Tv)(s)=\operatorname{val}(M_s(v))\) is a \(\gamma\)-contraction. Its fixed point \(v_*\) is the game value, and saddle strategies in each matrix \(M_s(v_*)\) form optimal stationary policies against arbitrary history-dependent opponents.
\end{theorem}
{: #theorem-discounted-shapley-operator data-result-number="T6.1"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
For any matrices \(M,N\) and distributions \(x,y\),
\[
|x^\top(M-N)y|\le\sum_{a,b}x_ay_b\|M-N\|_{\max}=\|M-N\|_{\max}.
\]
Taking the same min and max operations on both sides of the corresponding upper and lower inequalities yields
\(|\operatorname{val}(M)-\operatorname{val}(N)|\le\|M-N\|_{\max}\).
Also \(\|M_s(v)-M_s(w)\|_{\max}\le\gamma\|v-w\|_\infty\). Hence \(T\) contracts and has a unique bounded fixed point.
Choose a saddle pair \((x_s^*,y_s^*)\) at each state. Against any distribution \(y\),
\[
(x_s^*)^\top M_s(v_*)y\ge v_*(s);
\]
against any \(x\), \(x^\top M_s(v_*)y_s^*\le v_*(s)\).
If the maximizing player uses \(x^*\) and the opponent uses any history policy, conditioning before the simultaneous actions gives
\[
\mathbb E[R_{t+1}+\gamma v_*(S_{t+1})\mid H_t]\ge v_*(S_t).
\]
Multiply by \(\gamma^t\), take expectations, and sum \(0\le t<n\):
\[
\mathbb E\sum_{t=0}^{n-1}\gamma^tR_{t+1}
+\gamma^n\mathbb Ev_*(S_n)\ge v_*(S_0).
\]
The terminal term tends to zero, and the reward series converges in \(L^1\) since its tail is bounded by \(R_{\max}\gamma^n/(1-\gamma)\). Thus \(x^*\) guarantees at least \(v_*\). The reversed inequality proves that \(y^*\) guarantees at most \(v_*\). Playing both gives equality, proving the value and stationary optimality.
\end{proof}
{: #proof-theorem-discounted-shapley-operator data-proof-status="proof"}

The proof extends the MDP maximization to a matrix-game value. It does not extend unchanged to general-sum games, where players have distinct rewards and there is no common scalar minimax operator. If opponents are learning, one player's effective transition law changes over time; independent Q-learning no longer sees the fixed environment assumed by its convergence theorem.

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

### T6.2  A mixed equilibrium {#matrix}

For two routes, the first player receives \(+1\) for a match and \(-1\) for a mismatch. Against a first-player probability \(p\) of route one, the two pure columns yield \(2p-1\) and \(1-2p\). Maximizing the smaller number gives \(p=1/2\) and value zero. The same mixture for the column player attains the upper bound.

{::nomarkdown}
<span class="rl-anchor" id="external-regret-and-coarse-correlated-equilibrium"></span>
{:/nomarkdown}

### T6.3  External regret and coarse correlated equilibria {#regret}

For a finite *one-stage* general-sum game with utilities \(u_i(a_i,a_{-i})\), consider joint realized plays \(a^1,\ldots,a^T\). Define player \(i\)'s external regret
\[
R_{i,T}=\max_{b_i}\sum_{t=1}^T
[u_i(b_i,a_{-i}^t)-u_i(a^t)]
\]
and the empirical joint distribution
\(\widehat q_T(a)=T^{-1}\sum_t\mathbf1_{\{a^t=a\}}\).
A distribution \(q\) is a coarse correlated equilibrium (CCE) if no player benefits by committing in advance to a fixed alternative action:
\[
\mathbb E_q[u_i(b_i,A_{-i})-u_i(A)]\le0
\quad\text{for every }i,b_i.
\]

For a run of \(T\) rounds, every fixed deviation by player \(i\) can improve its mean payoff under the empirical joint distribution by at most \(R_{i,T}/T\). If every player has \(\limsup_{T\to\infty}R_{i,T}/T\le 0\), every limiting empirical distribution therefore satisfies the coarse correlated equilibrium inequalities. Each comparison uses the opponents’ moves recorded on the same rounds.

\begin{proof}
For each \(i,b_i\), the empirical definition gives the exact identity and bound
\[
\sum_a\widehat q_T(a)[u_i(b_i,a_{-i})-u_i(a)]
=\frac1T\sum_{t=1}^T[u_i(b_i,a_{-i}^t)-u_i(a^t)]
\le R_{i,T}/T.
\]
Thus if \(R_{i,T}\le\varepsilon_iT\), the empirical distribution is an approximate CCE with deviation gains at most \(\varepsilon_i\). If \(\limsup_T R_{i,T}/T\le0\), compactness of the finite simplex supplies subsequential limits. Along any convergent subsequence, every displayed finite linear sum converges; its limit is at most zero. Since there are finitely many players and alternative actions, every limit is a CCE. This proves convergence *to the equilibrium set in the empirical-distribution sense*, not convergence of the last joint action or of independent marginal policies to a Nash equilibrium.
\end{proof}
{: #proof-2 data-proof-status="proof"}

Internal/swap regret permits deviations depending on the recommended action and leads to correlated-equilibrium inequalities. In Markov games, deviations affect future state visitation, so a stagewise no-regret calculation alone does not prove equilibrium for whole policies. Cooperative learning, centralized training with decentralized execution, opponent modeling, and multi-agent credit assignment each impose additional information and optimization choices.

\begin{example}[[Worked example T6.2 (matching pennies).](#example-matching-pennies){: .note-permalink}]
In a one-state zero-sum game, let the reward matrix be
\[
M=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.
\]
If the row player chooses the first action with probability \(p\), its payoffs against the two pure columns are \(2p-1\) and \(1-2p\). Thus its guaranteed stage payoff is \(-|2p-1|\), maximized at \(p=1/2\), with value zero. The column player likewise mixes equally. With self-transition,
\[
Tv=\operatorname{val}(M+\gamma v\,\mathbf1\mathbf1^\top)=\gamma v,
\]
so \(v_*=0\). Pure best responses can keep switching even though the equilibrium value is well defined.
\end{example}
{: #example-matching-pennies data-result-number="T6.2"}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-T6-1" markdown="1">

<span class="rl-anchor" id="exercise-42-1"></span>

<span class="rl-anchor" id="exercise-27-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T6-1">Exercise T6.1.</a></strong> If a matrix-game solver has value error at most \(\eta\) at each backup, bound the asymptotic value-iteration error.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Apply the scalar contraction-with-error recurrence.

</details>

<details markdown="1">
<summary>Solution</summary>

The recursion satisfies \(e_{n+1}\le\gamma e_n+\eta\), so \(e_n\le\gamma^ne_0+\eta(1-\gamma^n)/(1-\gamma)\). Hence \(\limsup e_n\le\eta/(1-\gamma)\). This controls value error, not automatically each player's exploitability.

</details>

</li>

<li id="exercise-T6-2" markdown="1">

<span class="rl-anchor" id="exercise-42-2"></span>

<span class="rl-anchor" id="exercise-27-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T6-2">Exercise T6.2.</a></strong> Why does an empirical CCE not imply that the product of its marginal distributions is a CCE?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Identify which expectations depend on correlations between the players’ actions.

</details>

<details markdown="1">
<summary>Solution</summary>

Consider a coordination game in which both players earn \(1\) for choosing the same route and \(0\) otherwise. Suppose 75% of plays are \((L,L)\) and 25% are \((R,R)\). Both players earn \(1\) every time, so neither benefits from a fixed deviation. Now draw independently from the same marginals. The mean payoff falls to \(0.75^2+0.25^2=0.625\). Always choosing \(L\) earns \(0.75\), a profitable deviation. Independence removed the coordination visible in the joint log.

</details>

</li>

<li id="exercise-T6-3" markdown="1">

<span class="rl-anchor" id="exercise-42-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T6-3">Exercise T6.3.</a></strong> If the first player chooses route one with probability \(0.7\), what is the best reply and resulting payoff?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Take the smaller of the two payoffs.

</details>

<details markdown="1">
<summary>Solution</summary>

The payoffs are \(0.4\) and \(-0.4\). The opponent chooses route two and holds the first player to \(-0.4\).

</details>

</li>

<li id="exercise-T6-4" markdown="1">

<span class="rl-anchor" id="exercise-42-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T6-4">Exercise T6.4.</a></strong> Add a common continuation of \(3\) with discount \(0.8\) to every matrix entry. What happens to the equilibrium?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the shift in every mixed payoff.

</details>

<details markdown="1">
<summary>Solution</summary>

Every payoff increases by \(2.4\), independent of both mixtures. Best replies are unchanged and the matrix value rises from zero to \(2.4\).

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1063912/">Shapley, Stochastic Games (1953)</a></li>
<li><a href="https://tor-lattimore.com/downloads/book/book.pdf">Lattimore–Szepesvári, Bandit Algorithms</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
