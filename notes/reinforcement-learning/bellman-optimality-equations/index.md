---
layout: note-detail
breadcrumb_child_label_en: "2. Optimality and dynamic programming"
breadcrumb_child_label_fr: "2. Optimalité et programmation dynamique"
breadcrumb_child_label_zh: "2. 最优性与动态规划"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/markov-decision-processes/"
note_next_url: "/notes/reinforcement-learning/occupancy-measures-and-duality/"
note_template: unified-v1
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<script src="/notes/reinforcement-learning/explore.js" defer></script>
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-1">Lab 1</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#contraction">Bellman operators</a></li><li><a href="#optimality">Optimality over all policies</a></li><li><a href="#evaluation">Policy evaluation and error bounds</a></li><li><a href="#value-iteration">Value iteration and stopping</a></li><li><a href="#policy-iteration">Policy iteration</a></li><li><a href="#finite-horizon">Finite-horizon control</a></li></ol></details>
{:/nomarkdown}

### 2.1  Bellman operators {#contraction}

Use the finite discounted MDP of [Chapter 1](/notes/reinforcement-learning/markov-decision-processes/). For a column vector \(V\), write \(P_aV(s)=\sum_x P(x\mid s,a)V(x)\). Define \[T^\pi V=r_\pi+\gamma P_\pi V,\qquad (TV)(s)=\max_a\{r(s,a)+\gamma P_aV(s)\}.\] A policy is greedy for \(V\) if \(T^\pi V=TV\).

\begin{proposition}[[Proposition 2.1 (Why Bellman operators contract).](#proposition-why-bellman-operators-contract){: .note-permalink}]
Both \(T\) and \(T^\pi\) are monotone \(\gamma\)-contractions. They satisfy \(T(V+c\mathbf1)=TV+\gamma c\mathbf1\), and similarly for \(T^\pi\).
\end{proposition}
{: #proposition-why-bellman-operators-contract data-result-number="2.1"}

\begin{proof}
For finite vectors \((f_a),(g_a)\), choose \(a_f\in\arg\max_a f_a\). Then
\[
\max_a f_a-\max_a g_a=f_{a_f}-\max_a g_a
\le f_{a_f}-g_{a_f}\le\max_a|f_a-g_a|.
\]
Exchange \(f\) and \(g\) to obtain the absolute-value inequality. Apply it to Bellman scores:
\[
\begin{aligned}
|TV(s)-TW(s)|
&\le\gamma\max_a\left|\sum_{s'}P(s'\mid s,a)(V-W)(s')\right|\\
&\le\gamma\max_a\sum_{s'}P(s'\mid s,a)\|V-W\|_\infty
=\gamma\|V-W\|_\infty.
\end{aligned}
\]
For \(T^\pi\), replace the maximum by averaging over \(\pi\), which yields the same bound. If \(V\le W\), every conditional average and every action score for \(V\) is at most its counterpart for \(W\); this proves monotonicity. Finally,
\[
\sum_{s'}P(s'\mid s,a)(V(s')+c)=P_aV(s)+c
\]
because each transition row sums to one, proving the translation identity.
\end{proof}
{: #proof-proposition-why-bellman-operators-contract data-proof-status="proof"}

By the [contraction mapping theorem](/notes/reinforcement-learning/matrix-analysis-and-fixed-points/#contractions), \(T\) has a unique fixed point \(U\). From \(\|U\|_\infty\le R_{\max}+\gamma\|U\|_\infty\) we obtain \(\|U\|_\infty\le R_{\max}/(1-\gamma)\).

{::nomarkdown}
<span class="rl-anchor" id="exercise-6-3"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="verification-against-history-dependent-policies"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="action-values-and-optimal-action-support"></span>
{:/nomarkdown}

### 2.2  Optimality over all policies {#optimality}

Define \(V^*(s)=\sup_\pi\mathbb E_s^\pi G\), allowing randomized, history-dependent policies.

\begin{theorem}[[Theorem 2.2 (Bellman verification).](#theorem-bellman-verification){: .note-permalink}]
In a finite discounted MDP, \(V^*=TV^*\). A stationary deterministic policy selecting a maximizing action at every state is optimal simultaneously from every initial state. More generally, any vector \(W\) satisfying
\[
W(s)\ge r(s,a)+\gamma\sum_{s'}P(s'\mid s,a)W(s')
\quad\text{for every }s,a
\]
is an upper bound on the value of every policy.
\end{theorem}
{: #theorem-bellman-verification data-result-number="2.2"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
For any policy, average the assumed inequalities over its current conditional action law:
\[
W(S_t)\ge\mathbb E[R_{t+1}+\gamma W(S_{t+1})\mid\mathcal H_t].
\]
Multiply by \(\gamma^t\), take expectations from \(S_0=s\), and sum through \(n-1\). The continuation terms cancel:
\[
W(s)\ge\mathbb E_s^\pi\sum_{t=0}^{n-1}\gamma^tR_{t+1}
+\gamma^n\mathbb E_s^\pi W(S_n).
\]
The terminal term has absolute value at most \(\gamma^n\|W\|_\infty\to0\); the reward sum converges in \(L^1\). Hence \(W(s)\ge V^\pi(s)\) for every \(\pi\), and \(W\ge V^*\).

Apply this to the fixed point \(U\). Since each action set is finite, choose
\[
\pi^*(s)\in\arg\max_a\{r(s,a)+\gamma P_aU(s)\}.
\]
Then \(T^{\pi^*}U=TU=U\). The policy Bellman equation has a unique solution, so \(U=V^{\pi^*}\). Together,
\[
U\ge V^*\ge V^{\pi^*}=U.
\]
Thus equality holds throughout and identifies the contraction fixed point without assuming optimal continuation exists in advance.
\end{proof}
{: #proof-theorem-bellman-verification data-proof-status="proof"}

Set
\[
Q^*(s,a)=r(s,a)+\gamma P_aV^*(s).
\]
The upper-bound part of verification applies after a forced first action, while following \(\pi^*\) afterwards attains the bound. Therefore this \(Q^*\) is the supremum of forced-action returns, and
\[
V^*(s)=\max_a Q^*(s,a),\qquad
Q^*(s,a)=r(s,a)+\gamma\sum_{s'}P(s'\mid s,a)\max_bQ^*(s',b).
\]
The action-value operator is a \(\gamma\)-contraction by the same maximum inequality and stochastic-row bound already proved.

\begin{example}[[Worked example 2.3 (waiting for a future payoff).](#example-waiting-for-a-future-payoff){: .note-permalink}]
At state \(s\), action stay yields reward \(1\) and returns to \(s\); action go yields \(0\) and moves to absorbing \(g\), whose reward is always \(2\). With \(\gamma=1/2\),
\[
V^*(g)=4,\quad V^*(s)=\max\{1+V^*(s)/2,2\}=2.
\]
Both actions at \(s\) are optimal. With \(\gamma=0.9\), \(V^*(g)=20\), go gives \(18\), and stay's Bellman score at \(V^*(s)=18\) is \(17.2\); go is strictly optimal. The discount changes the preferred tradeoff, not just the numerical scale.
\end{example}
{: #example-waiting-for-a-future-payoff data-result-number="2.3"}

### 2.3  Policy evaluation and error bounds {#evaluation}

For a stationary policy in a finite discounted MDP,
\[
(I-\gamma P_\pi)V^\pi=r_\pi.
\]
A direct linear solve obtains the value without explicitly computing a matrix inverse. Alternatively, iterate \(V_{k+1}=T^\pi V_k\).

\begin{theorem}[[Theorem 2.4 (evaluation error).](#theorem-evaluation-error){: .note-permalink}]
\[
V_k-V^\pi=\gamma^kP_\pi^k(V_0-V^\pi),\qquad
\|V_k-V^\pi\|_\infty\le\gamma^k\|V_0-V^\pi\|_\infty.
\]
At any iterate, \(\|V_k-V^\pi\|_\infty\le\|T^\pi V_k-V_k\|_\infty/(1-\gamma)\).
\end{theorem}
{: #theorem-evaluation-error data-result-number="2.4"}

\begin{proof}
Subtract the fixed-point equation from one update:
\[
V_{k+1}-V^\pi
=(r_\pi+\gamma P_\pi V_k)-(r_\pi+\gamma P_\pi V^\pi)
=\gamma P_\pi(V_k-V^\pi).
\]
Induction yields the exact error identity. Since \(\|P_\pi^k\|_{\infty\to\infty}\le1\), taking norms gives the bound. For the residual,
\[
V^\pi-V_k=(I-\gamma P_\pi)^{-1}(T^\pi V_k-V_k).
\]
Its norm is at most \(\sum_{t\ge0}\gamma^t\|T^\pi V_k-V_k\|_\infty\), which equals the stated certificate.
\end{proof}
{: #proof-theorem-evaluation-error data-proof-status="proof"}

\begin{proposition}[[Proposition 2.5 (residual certificate).](#proposition-residual-certificate){: .note-permalink}]
If \(F\) is a \(\gamma\)-contraction with fixed point \(x^*\), then
\[
d(x,x^*)\le\frac{d(x,Fx)}{1-\gamma}.
\]
If \(\widetilde F\tilde x=\tilde x\), then
\[
d(x^*,\tilde x)\le\frac{d(F\tilde x,\widetilde F\tilde x)}{1-\gamma}.
\]
\end{proposition}
{: #proposition-residual-certificate data-result-number="2.5"}

\begin{proof}
The triangle inequality and contraction yield
\[
d(x,x^*)\le d(x,Fx)+d(Fx,Fx^*)
\le d(x,Fx)+\gamma d(x,x^*).
\]
Therefore \((1-\gamma)d(x,x^*)\le d(x,Fx)\). For the second statement substitute \(x=\tilde x\) and use
\[
d(\tilde x,F\tilde x)=d(\widetilde F\tilde x,F\tilde x).
\]
No contraction assumption on \(\widetilde F\) is needed once its fixed point is supplied.
\end{proof}
{: #proof-proposition-residual-certificate data-proof-status="proof"}

\begin{proposition}[[Proposition 2.6 (accumulated error).](#proposition-accumulated-error){: .note-permalink}]
If \(d(x_{k+1},Fx_k)\le\epsilon_k\), then
\[
d(x_n,x^*)\le\gamma^nd(x_0,x^*)+
\sum_{j=0}^{n-1}\gamma^{n-1-j}\epsilon_j.
\]
In particular, \(\epsilon_j\le\epsilon\) gives \(\limsup_n d(x_n,x^*)\le\epsilon/(1-\gamma)\); if \(\epsilon_j\to0\), then \(x_n\to x^*\).
\end{proposition}
{: #proposition-accumulated-error data-result-number="2.6"}

\begin{proof}
Set \(e_k=d(x_k,x^*)\). Then
\[
e_{k+1}\le d(x_{k+1},Fx_k)+d(Fx_k,Fx^*)\le\epsilon_k+\gamma e_k.
\]
Substitution, or induction on \(n\), gives the displayed finite convolution. A uniform \(\epsilon\) bounds it by \(\epsilon(1-\gamma^n)/(1-\gamma)\). For vanishing errors, fix \(\eta>0\) and choose \(N\) with \(\epsilon_j\le\eta\) for \(j\ge N\). Split
\[
\sum_{j=0}^{n-1}\gamma^{n-1-j}\epsilon_j
=\underbrace{\sum_{j=0}^{N-1}\gamma^{n-1-j}\epsilon_j}_{\longrightarrow0}
+\sum_{j=N}^{n-1}\gamma^{n-1-j}\epsilon_j
\le o(1)+\frac\eta{1-\gamma}.
\]
First let \(n\to\infty\) with \(N\) fixed, and then \(\eta\downarrow0\). This order of limits proves \(e_n\to0\). For \(\gamma=0\), the direct inequality \(e_{k+1}\le\epsilon_k\) suffices.
\end{proof}
{: #proof-proposition-accumulated-error data-proof-status="proof"}

\begin{example}[[Worked example 2.7 (a computable error certificate).](#example-a-computable-error-certificate){: .note-permalink}]
For \(F(x)=1+0.8x\), the fixed point is \(5\). At \(x=4.9\),
\[
|F(x)-x|=|4.92-4.9|=0.02,\qquad
\frac{0.02}{1-0.8}=0.1=|x-5|.
\]
The horizon factor is sharp. A Bellman residual of \(0.02\) cannot be read as a value error of \(0.02\).
\end{example}
{: #example-a-computable-error-certificate data-result-number="2.7"}

### 2.4  Value iteration and stopping {#value-iteration}

Value iteration is \(V_{k+1}=TV_k\). The contraction theorem gives
\[
\|V_k-V^*\|_\infty\le\gamma^k\|V_0-V^*\|_\infty,\qquad
\|V_k-V^*\|_\infty\le\frac{\|V_{k+1}-V_k\|_\infty}{1-\gamma}.
\]
The residual is computable with one extra backup. With \(V_0=0\), the first bound is \(\gamma^kR_{\max}/(1-\gamma)\). For \(0<\gamma<1\), error at most \(\epsilon\) is guaranteed when
\[
k\ge\frac{\log(R_{\max}/[(1-\gamma)\epsilon])}{-\log\gamma},
\]
or immediately if the requested tolerance already exceeds the initial bound.

\begin{theorem}[[Theorem 2.8 (greedy-policy loss).](#theorem-greedy-policy-loss){: .note-permalink}]
If \(\pi_V\) is greedy with respect to \(V\), then
\[
\|V^*-V^{\pi_V}\|_\infty
\le\frac{2\gamma}{1-\gamma}\|V-V^*\|_\infty
\le\frac{2\gamma}{(1-\gamma)^2}\|TV-V\|_\infty.
\]
\end{theorem}
{: #theorem-greedy-policy-loss data-result-number="2.8"}

\begin{proof}
Let \(e=\|V-V^*\|_\infty\) and \(L=\|V^*-V^{\pi_V}\|_\infty\). Since \(TV=T^{\pi_V}V\),
\[
\begin{aligned}
V^*-V^{\pi_V}
&=TV^*-T^{\pi_V}V^{\pi_V}\\
&=(TV^*-TV)+(T^{\pi_V}V-T^{\pi_V}V^{\pi_V}).
\end{aligned}
\]
Contraction and the triangle inequality imply
\[
L\le\gamma e+\gamma\|V-V^{\pi_V}\|_\infty
\le\gamma e+\gamma(e+L).
\]
Thus \((1-\gamma)L\le2\gamma e\). Substitute \(e\le\|TV-V\|_\infty/(1-\gamma)\). At \(\gamma=0\), immediate-reward greediness is already optimal and the loss is zero.
\end{proof}
{: #proof-theorem-greedy-policy-loss data-proof-status="proof"}

\begin{theorem}[[Theorem 2.9 (fair asynchronous iteration).](#theorem-fair-asynchronous-iteration){: .note-permalink}]
Update one state \(i_k\) at each step:
\[
V_{k+1}(i_k)=(TV_k)(i_k),\qquad V_{k+1}(s)=V_k(s)\quad(s\ne i_k).
\]
If every state is selected infinitely often, then \(V_k\to V^*\) in sup norm.
\end{theorem}
{: #theorem-fair-asynchronous-iteration data-result-number="2.9"}

\begin{proof}
Put \(E_k=\|V_k-V^*\|_\infty\). The changed component satisfies
\[
|V_{k+1}(i_k)-V^*(i_k)|\le\gamma E_k;
\]
all others retain their errors, so \(E_{k+1}\le E_k\). Set \(n_0=0\). Choose \(n_{j+1}>n_j\) so every state is updated at least once in \([n_j,n_{j+1})\). These finite times exist by infinite visitation and finiteness of the state set. Every update in that interval sees error at most \(E_{n_j}\), hence leaves its coordinate with error at most \(\gamma E_{n_j}\). Therefore
\[
E_{n_{j+1}}\le\gamma E_{n_j}\le\gamma^{j+1}E_0.
\]
For all \(k\ge n_j\), \(E_k\le E_{n_j}\). Given \(\epsilon>0\), choose \(j\) with \(\gamma^jE_0<\epsilon\); then every \(k\ge n_j\) satisfies \(E_k<\epsilon\). No uniform update frequency is needed.
\end{proof}
{: #proof-theorem-fair-asynchronous-iteration data-proof-status="proof"}

For the grid below, transitions are deterministic. The reward is one on first entering the goal and zero elsewhere. The goal is absorbing with zero continuation value. From \(V_0=0\), a state at distance \(d\ge1\) first has positive value on sweep \(d\), equal to \(\gamma^{d-1}\) for \(\gamma>0\).

{::nomarkdown}
<div class="rl-interactive" data-model="grid"></div>
{:/nomarkdown}

### 2.5  Policy iteration {#policy-iteration}

For stationary policies \(\pi,\pi'\), let \(g=T^{\pi'}V^\pi-V^\pi\). Each entry is the mean advantage of switching for one step.

\begin{theorem}[[Theorem 2.10 (policy improvement).](#theorem-policy-improvement){: .note-permalink}]
\[
V^{\pi'}-V^\pi=(I-\gamma P_{\pi'})^{-1}g
=\sum_{t\ge0}\gamma^tP_{\pi'}^tg.
\]
Thus \(g\ge0\) implies \(V^{\pi'}\ge V^\pi\). Under \(g\ge0\), improvement at \(s\) is strict if \(g(x)>0\) and \(\gamma^tP_{\pi'}^t(s,x)>0\) for some \(t,x\).
\end{theorem}
{: #theorem-policy-improvement data-result-number="2.10"}

\begin{proof}
Subtract \(V^\pi\) from the Bellman equation for \(\pi'\):
\[
\begin{aligned}
V^{\pi'}-V^\pi
&=r_{\pi'}+\gamma P_{\pi'}V^{\pi'}-V^\pi\\
&=g+\gamma P_{\pi'}(V^{\pi'}-V^\pi).
\end{aligned}
\]
Apply the convergent resolvent. If \(g\ge0\), all terms are nonnegative, and
\[
(V^{\pi'}-V^\pi)(s)\ge\gamma^tP_{\pi'}^t(s,x)g(x)>0
\]
under the stated condition. At \(\gamma=0\), only immediate improvement matters.
\end{proof}
{: #proof-theorem-policy-improvement data-proof-status="proof"}

**Algorithm.** Start with a deterministic \(\pi_0\). Solve \((I-\gamma P_{\pi_k})V_k=r_{\pi_k}\). Choose \(\pi_{k+1}\) greedy for \(V_k\), retaining \(\pi_k(s)\) whenever it attains the maximum. Stop if no action changes.

\begin{theorem}[[Theorem 2.11 (finite termination).](#theorem-finite-termination){: .note-permalink}]
This algorithm terminates after finitely many policy changes, at an optimal policy.
\end{theorem}
{: #theorem-finite-termination data-result-number="2.11"}

\begin{proof}
Greediness gives
\[
g_k=TV^{\pi_k}-V^{\pi_k}
=T^{\pi_{k+1}}V^{\pi_k}-T^{\pi_k}V^{\pi_k}\ge0.
\]
A changed action was not previously maximizing, by the tie rule, so \(g_k(s)>0\) at that state. The improvement identity yields
\[
V^{\pi_{k+1}}-V^{\pi_k}
=\sum_{t\ge0}\gamma^tP_{\pi_{k+1}}^tg_k\ge g_k.
\]
Every change therefore improves some component strictly and decreases none. An earlier policy cannot recur, because its value vector would recur, contradicting monotone strict improvement. Only
\[
N_{\mathrm{pol}}=\prod_s|\mathsf A(s)|
\]
deterministic policies exist. When no change occurs,
\[
TV^{\pi_k}=T^{\pi_k}V^{\pi_k}=V^{\pi_k}.
\]
Uniqueness of the optimal fixed point proves \(V^{\pi_k}=V^*\). Without the tie rule, policies can keep alternating between equal optimal actions.
\end{proof}
{: #proof-theorem-finite-termination data-proof-status="proof"}

**Modified policy iteration.** Replace the linear solve by a finite number of policy evaluation sweeps.

For iteration counts \(m_k\ge1\), set
\[
\pi_{k+1}\in\operatorname{Greedy}(V_k),\qquad
V_{k+1}=(T^{\pi_{k+1}})^{m_k}V_k,\quad m_k\ge1.
\]
For \(m_k=1\), \(V_{k+1}=T^{\pi_{k+1}}V_k=TV_k\), exactly value iteration. Holding the chosen policy fixed while increasing the number of sweeps gives
\[
\|(T^{\pi_{k+1}})^{m}V_k-V^{\pi_{k+1}}\|_\infty
\le\gamma^{m}\|V_k-V^{\pi_{k+1}}\|_\infty\longrightarrow0.
\]
Thus exact evaluation is the infinite-sweep limit. Setting \(m_k=0\) would leave the value unchanged. Approximate-greedy error bounds will be developed later.

Where a single policy \(\pi\) is greedy, \(F(V)=V-TV=(I-\gamma P_\pi)V-r_\pi\). Its Jacobian is invertible and the Newton update is
\[
V-(I-\gamma P_\pi)^{-1}F(V)
=(I-\gamma P_\pi)^{-1}r_\pi=V^\pi.
\]
This explains the relation to Newton methods on affine pieces. Across action ties, ordinary smooth differentiability need not hold.

{::nomarkdown}
<span class="rl-anchor" id="finite-horizons"></span>
{:/nomarkdown}

### 2.6  Finite-horizon control {#finite-horizon}

In an undiscounted episode of \(H\) decisions the remaining horizon is part of the decision problem. Backward induction needs no contraction.

\begin{proposition}[[Proposition 2.12 (backward induction).](#proposition-backward-induction){: .note-permalink}]
For stages \(h=1,\ldots,H\), terminal reward zero, and stage-dependent kernels and rewards,
\[
V_{H+1}^*=0,\qquad
V_h^*(s)=\max_a\left[r_h(s,a)+\sum_{s'}P_h(s'\mid s,a)V_{h+1}^*(s')\right].
\]
Stagewise maximizing actions form an optimal, generally nonstationary policy.
\end{proposition}
{: #proposition-backward-induction data-result-number="2.12"}

{::nomarkdown}
<span class="rl-anchor" id="proof-4"></span>
{:/nomarkdown}

\begin{proof}
At \(h=H+1\), all continuation returns equal zero. Suppose every policy tail from stage \(h+1\) has value at most \(V_{h+1}^*\), and a Markov tail attains it at all states. For any history ending in state \(s\),
\[
\mathbb E[\text{return from }h\mid H_h]
\le\sum_a\pi_h(a\mid H_h)
[r_h(s,a)+P_{h,a}V_{h+1}^*(s)]\le V_h^*(s).
\]
Choose an action attaining the finite maximum and then the optimal tail. Both inequalities become equalities. Induction from \(H\) down to \(1\) proves the claim; no infinite limit or contraction is needed.
\end{proof}
{: #proof-proposition-backward-induction data-proof-status="proof"}

\begin{example}[[Example 2.13 (A horizon-dependent action).](#finite-length){: .note-permalink}]
An action pays one immediately and terminates. A second action pays zero and moves to a state paying two on the next decision, then terminates. With one decision left the first action is optimal. With two decisions left the second is optimal. A stationary policy on the original state space cannot represent both choices at the same state.
\end{example}
{: #finite-length data-result-number="2.13"}

{::nomarkdown}
<span class="rl-anchor" id="exercise-5-1"></span>
{:/nomarkdown}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-2-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-1">Exercise 2.1.</a></strong> If every backup has error at most \(10^{-3}\), compare the guaranteed asymptotic value error at discounts \(0.9\) and \(0.99\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Divide the common backup error by one minus each discount.

</details>

<details markdown="1">
<summary>Solution</summary>

The bounds are \(0.01\) and \(0.1\). A longer effective horizon amplifies persistent local error; it does not merely require more iterations.

</details>

</li>

<li id="exercise-2-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-2">Exercise 2.2.</a></strong> At \(\gamma=0.95\), what residual certifies accuracy \(0.1\) for the table being tested?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Multiply the desired error by \(1-\gamma\).

</details>

<details markdown="1">
<summary>Solution</summary>

The bound is \(\|v-v^*\|_\infty\le\|Tv-v\|_\infty/(1-\gamma)\). Thus a residual of at most \(0.005\) suffices. A larger residual does not by itself disprove the desired accuracy.

</details>

</li>

<li id="exercise-2-3" markdown="1">

<span class="rl-anchor" id="exercise-6-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-3">Exercise 2.3.</a></strong> If \(Q^*(s,a)\) is tied for two actions, must the optimal policy be deterministic?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Average two equal maxima.

</details>

<details markdown="1">
<summary>Solution</summary>

Any mixture supported on maximizing actions has the same Bellman backup at \(V^*\). Its policy operator has a unique fixed point, hence that policy also attains \(V^*\). A deterministic maximizer exists but need not be unique.

</details>

</li>

<li id="exercise-2-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-4">Exercise 2.4.</a></strong> Show that equal consecutive values imply optimality even without the tie rule.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Substitute the common value into the Bellman equation of the new greedy policy.

</details>

<details markdown="1">
<summary>Solution</summary>

If \(V^{\pi'}=V^\pi\) and \(\pi'\) is greedy, then \(TV^\pi=T^{\pi'}V^\pi=T^{\pi'}V^{\pi'}=V^{\pi'}=V^\pi\). Thus \(V^\pi=V^*\), though the recorded policies might still alternate.

</details>

</li>

<li id="exercise-2-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-5">Exercise 2.5.</a></strong> Construct a policy iteration loop that changes policies forever while already optimal.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use two indistinguishable actions.

</details>

<details markdown="1">
<summary>Solution</summary>

Give both actions reward one and the same self-transition. Each policy has value \(1/(1-\gamma)\). Switching to the other action whenever tied cycles forever. Keeping the incumbent eliminates this artificial change.

</details>

</li>

<li id="exercise-2-6" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-6">Exercise 2.6.</a></strong> At \(\gamma=0.9\), what residual tolerance guarantees greedy-policy loss at most \(0.1\) by this theorem?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Solve the greedy-policy residual certificate for the allowed residual.

</details>

<details markdown="1">
<summary>Solution</summary>

Require \(2(0.9)\epsilon/(0.1)^2\le0.1\), so \(\epsilon\le1/1800\). This sufficient bound can be conservative when action gaps are large.

</details>

</li>

<li id="exercise-2-7" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-7">Exercise 2.7.</a></strong> Explain failure if a state is never updated.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use an absorbing state whose initial estimate is wrong and whose coordinate never changes.

</details>

<details markdown="1">
<summary>Solution</summary>

Take two absorbing states with zero reward. Initialize the unvisited state's value at \(1\), although its true value is \(0\). Updating only the other state leaves this error unchanged forever.

</details>

</li>

<li id="exercise-2-8" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-8">Exercise 2.8.</a></strong> At distance four and \(\gamma=0.8\), what value appears after three and four synchronous sweeps?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Count the transitions to the reward.

</details>

<details markdown="1">
<summary>Solution</summary>

After three sweeps it is still zero. On the fourth, the last transition pays one and the preceding three discount it to \(0.8^3=0.512\).

</details>

</li>

<li id="exercise-2-9" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-9">Exercise 2.9.</a></strong> Why might an in-place implementation propagate the reward in one sweep?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Choose an order starting at the goal’s neighbors.

</details>

<details markdown="1">
<summary>Solution</summary>

Update cells in order of increasing distance. Each newly updated value is available to its predecessor immediately. This changes intermediate iterates even though fair discounted updates converge to the same fixed point.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 1</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton–Barto, Reinforcement Learning: An Introduction, second edition</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
