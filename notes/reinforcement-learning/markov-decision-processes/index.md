---
layout: note-detail
breadcrumb_child_label_en: "1. Markov decision processes"
breadcrumb_child_label_fr: "1. Processus de décision markoviens"
breadcrumb_child_label_zh: "1. 马尔可夫决策过程"
note_back_url: "/notes/reinforcement-learning/"
note_next_url: "/notes/reinforcement-learning/bellman-optimality-equations/"
note_template: unified-v1
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#model">The environment</a></li><li><a href="#policy">Policies and trajectory laws</a></li><li><a href="#returns">Expected return and Markovization</a></li><li><a href="#values">Value, action value and advantage</a></li><li><a href="#evaluation">Policy evaluation</a></li><li><a href="#shaping">Potential-based rewards</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="a-common-model-and-notation"></span>
{:/nomarkdown}

### 1.1  The environment {#model}

Let \(\Delta(E)\) denote the probability distributions on \(E\). Fix a finite state space \(\mathsf S\), nonempty finite action sets \(\mathsf A(s)\), initial law \(\rho\in\Delta(\mathsf S)\) and discount \(0\le\gamma<1\). Write \(\mathsf X=\{(s,a):s\in\mathsf S,\ a\in\mathsf A(s)\}\).

\begin{definition}[[Definition 1.1 (Discounted Markov decision process).](#definition-finite-discounted-mdp-and-trajectory-law){: .note-permalink}]
A Markov decision process (MDP) specifies \(\mathcal M=(\mathsf S,\mathsf A,K,\gamma,\rho)\). Its environment kernel assigns to each \((s,a)\in\mathsf X\) a probability measure \[K(\cdot\mid s,a)\in\Delta([-R_{\max},R_{\max}]\times\mathsf S).\] Given the history \(H_t=(S_0,A_0,R_1,\ldots,A_{t-1},R_t,S_t)\), set \(\mathcal H_t=\sigma(H_t)\). The Markov assumption is \[\mathbb P((R_{t+1},S_{t+1})\in C\mid\mathcal H_t,A_t)=K(C\mid S_t,A_t)\] for every measurable \(C\).
\end{definition}
{: #definition-finite-discounted-mdp-and-trajectory-law data-result-number="1.1"}

For fixed \((s,a)\), \(K(\cdot\mid s,a)\) is a joint distribution. Varying \((s,a)\) gives the kernel. Its transition marginal \(P\) and mean reward \(r\) are \[P(s'\mid s,a)=\int K(\mathrm{d}u,s'\mid s,a),\qquad r(s,a)=\sum_{s'}\int u\,K(\mathrm{d}u,s'\mid s,a).\] The tuple \((\mathsf S,\mathsf A,P,r,\gamma,\rho)\) suffices for expected-return planning with Markov policies. Simulating a transition also requires the joint law.

{::nomarkdown}
<span class="rl-anchor" id="exercise-2-4"></span>
{:/nomarkdown}

\begin{example}[[Example 1.2 (Dependence).](#joint-law){: .note-permalink}]
Let \(K(\cdot\mid s,a)=0.7\delta_{(3,B)}+0.3\delta_{(-1,A)}\), with \(\delta_x\) a point mass. Then \(r(s,a)=1.8\), \(P(B\mid s,a)=0.7\), and \(\mathbb P(R_{t+1}=3,S_{t+1}=B\mid s,a)=0.7\). Multiplying the marginals would give \(0.49\).
\end{example}
{: #joint-law data-result-number="1.2"}

{::nomarkdown}
<span class="rl-anchor" id="from-a-policy-to-a-markov-chain"></span>
{:/nomarkdown}

### 1.2  Policies and trajectory laws {#policy}

\begin{definition}[[Definition 1.3 (Policy).](#policy-as-a-distribution){: .note-permalink}]
A policy \(\pi=(\pi_t)_{t\ge0}\) is a sequence of probability kernels from histories to actions satisfying \[\mathbb P_\rho^\pi(A_t=a\mid\mathcal H_t)=\pi_t(a\mid H_t).\] A **Markov policy** has \(\pi_t(\cdot\mid H_t)=\pi_t(\cdot\mid S_t)\), where \(\pi_t(\cdot\mid s)\in\Delta(\mathsf A(s))\). A **stationary** Markov policy uses the same kernel \(\pi\) at every time. A **deterministic** Markov policy uses \(\delta_{f_t(s)}\) for some action rule \(f_t\).
\end{definition}
{: #policy-as-a-distribution data-result-number="1.3"}

For a Markov policy and a state of positive probability, \(\pi_t(a\mid s)=\mathbb P_\rho^\pi(A_t=a\mid S_t=s)\). The kernel specifies actions at zero-probability states as well. Combined with the environment, it induces a stochastic process whose finite trajectory laws are \[\mathbb P_\rho^\pi(\mathrm{d}h_n)=\rho(s_0)\prod_{t=0}^{n-1}\pi_t(a_t\mid h_t)\,K(\mathrm{d}r_{t+1},s_{t+1}\mid s_t,a_t).\]

{::nomarkdown}
<span class="rl-anchor" id="exercise-2-2"></span>
{:/nomarkdown}

\begin{example}[[Example 1.4 (Conditioning on the current state).](#persistent-coin){: .note-permalink}]
In a one-state MDP let \(A_0\) be a fair bit. One policy takes \(A_t=A_0\) forever. A second draws a fresh fair bit at each time. Both give \(\mathbb P(A_t=1\mid S_t=s)=1/2\). Only the second is Markov in this state space. For the first, \(\mathbb P(A_1=1\mid H_1)=A_0\). The probabilities of \(A_1=A_0\) are \(1\) and \(1/2\).
\end{example}
{: #persistent-coin data-result-number="1.4"}

\begin{proposition}[[Proposition 1.5 (From a policy to a Markov chain).](#proposition-from-a-policy-to-a-markov-chain){: .note-permalink}]
Under a stationary Markov policy,
\[
P_\pi(s,s')=\sum_a\pi(a\mid s)P(s'\mid s,a),\qquad
r_\pi(s)=\sum_a\pi(a\mid s)r(s,a)
\]
are the state transition matrix and expected one-step reward.
\end{proposition}
{: #proposition-from-a-policy-to-a-markov-chain data-result-number="1.5"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
For every \(s'\), conditional expectation and the finite partition by actions give
\[
\begin{aligned}
\mathbb P(S_{t+1}=s'\mid\mathcal H_t)
&=\sum_a\mathbb P(A_t=a\mid\mathcal H_t)
\mathbb P(S_{t+1}=s'\mid\mathcal H_t,A_t=a)\\
&=\sum_a\pi(a\mid S_t)P(s'\mid S_t,a)=P_\pi(S_t,s').
\end{aligned}
\]
Thus the conditional law depends only on \(S_t\). Likewise,
\[
\mathbb E[R_{t+1}\mid\mathcal H_t]
=\sum_a\pi(a\mid S_t)r(S_t,a)=r_\pi(S_t).
\]
Both calculations use the environment kernel; the policy does not change \(K\).
\end{proof}
{: #proof-proposition-from-a-policy-to-a-markov-chain data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="discounting-and-legitimate-limiting-operations"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="history-dependence-and-markovization"></span>
{:/nomarkdown}

### 1.3  Expected return and Markovization {#returns}

\begin{proposition}[[Proposition 1.6 (return and truncation).](#proposition-return-and-truncation){: .note-permalink}]
For every policy, define
\[
G^{(n)}=\sum_{t=0}^{n-1}\gamma^tR_{t+1},\qquad
G=\sum_{t=0}^{\infty}\gamma^tR_{t+1},\qquad J_\rho(\pi)=\mathbb E_\rho^\pi G.
\]
Then \(G\) exists absolutely almost surely,
\[
|G|\le\frac{R_{\max}}{1-\gamma},\qquad
|G-G^{(n)}|\le\frac{R_{\max}\gamma^n}{1-\gamma},
\]
and \(J_\rho(\pi)=\sum_{t\ge0}\gamma^t\mathbb E_\rho^\pi r(S_t,A_t)\).
\end{proposition}
{: #proposition-return-and-truncation data-result-number="1.6"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
The deterministic majorant gives
\[
\sum_{t\ge0}|\gamma^tR_{t+1}|
\le R_{\max}\sum_{t\ge0}\gamma^t=\frac{R_{\max}}{1-\gamma}.
\]
For \(m>n\),
\[
|G^{(m)}-G^{(n)}|\le R_{\max}\sum_{t=n}^{m-1}\gamma^t
\le\frac{R_{\max}\gamma^n}{1-\gamma}.
\]
Hence partial sums are Cauchy and the same bound holds for the infinite tail. In particular, \(\mathbb E|G-G^{(n)}|\to0\). Finite linearity and the tower property yield
\[
\mathbb E G^{(n)}
=\sum_{t=0}^{n-1}\gamma^t\mathbb E R_{t+1}
=\sum_{t=0}^{n-1}\gamma^t\mathbb E r(S_t,A_t).
\]
The bound \(|\mathbb E G^{(n)}-\mathbb E G|\le\mathbb E|G^{(n)}-G|\) shows that the left side tends to \(\mathbb E G\); the right side is an absolutely convergent numerical series since \(|r|\le R_{\max}\). This proves the identity without exchanging an uncontrolled infinite sum and expectation.
\end{proof}
{: #proof-proposition-return-and-truncation data-proof-status="proof"}

The control objective is \(\sup_\pi J_\rho(\pi)\). **Planning** assumes that the environment model is given. **Reinforcement learning** uses observations to estimate values or optimize a policy when the model is partly or wholly unknown. The sampling law is specified in [Chapter 4](/notes/reinforcement-learning/sampling-models/#experiment).

\begin{theorem}[[Theorem 1.7 (History dependence and Markovization).](#theorem-history-dependence-and-markovization){: .note-permalink}]
For any history-dependent policy \(\pi\), there is a possibly time-dependent Markov policy \(\bar\pi_t(a\mid s)\) with the same joint law of \((S_t,A_t)\) at every time. Consequently \(J_\rho(\bar\pi)=J_\rho(\pi)\).
\end{theorem}
{: #theorem-history-dependence-and-markovization data-result-number="1.7"}

{::nomarkdown}
<span class="rl-anchor" id="proof-3"></span>
{:/nomarkdown}

\begin{proof}
Set \(m_t(s,a)=\mathbb P_\rho^\pi(S_t=s,A_t=a)\) and \(m_t(s)=\sum_a m_t(s,a)\). Define
\[
\bar\pi_t(a\mid s)=\frac{m_t(s,a)}{m_t(s)}\quad\text{if }m_t(s)>0,
\]
and choose any probability vector when \(m_t(s)=0\). Suppose the state law under \(\bar\pi\) is \(m_t\), as it is at \(t=0\). Then
\[
\mathbb P^{\bar\pi}(S_t=s,A_t=a)=m_t(s)\bar\pi_t(a\mid s)=m_t(s,a),
\]
including zero-mass states, and
\[
\mathbb P^{\bar\pi}(S_{t+1}=s')
=\sum_{s,a}m_t(s,a)P(s'\mid s,a)=m_{t+1}(s').
\]
Induction proves equality of all state-action marginals. For every \(n\), the expected truncated rewards therefore agree. The previous tail bound gives
\[
|J_\rho(\bar\pi)-J_\rho(\pi)|
\le\frac{2R_{\max}\gamma^n}{1-\gamma}\longrightarrow0.
\]
This does not make \(\bar\pi\) stationary. Stationary optimality will follow later from Bellman verification.
\end{proof}
{: #proof-theorem-history-dependence-and-markovization data-proof-status="proof"}

The Markovized policy can depend on \(\rho\). Its time marginals suffice to evaluate \(J_\rho\) because expectation is linear. The persistent-coin example shows why this argument cannot establish equality of trajectory laws.

### 1.4  Value, action value and advantage {#values}

\begin{definition}[[Definition 1.8 (Values and advantages).](#definition-values-and-advantages){: .note-permalink}]
In the finite discounted model defined above, \(\mathbb E_s^\pi\) denotes the process initialized at \(S_0=s\), even if \(\rho(s)=0\). For a stationary policy \(\pi\), define
\[
V^\pi(s)=\mathbb E_s^\pi\sum_{t\ge0}\gamma^tR_{t+1},\qquad
Q^\pi(s,a)=\mathbb E_{s,a}^\pi\sum_{t\ge0}\gamma^tR_{t+1}.
\]
In \(\mathbb E_{s,a}^\pi\), the first action is forced to be \(a\); subsequent actions follow \(\pi\). This definition covers actions with \(\pi(a\mid s)=0\), where an ordinary conditional expectation would not specify a unique value. Write
\[
A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s),\qquad
J_\rho(\pi)=\sum_s\rho(s)V^\pi(s).
\]
\end{definition}
{: #definition-values-and-advantages data-result-number="1.8"}

\begin{proposition}[[Proposition 1.9 (one-step identities).](#proposition-one-step-identities){: .note-permalink}]
\[
Q^\pi(s,a)=r(s,a)+\gamma\sum_{s'}P(s'\mid s,a)V^\pi(s'),\qquad
V^\pi(s)=\sum_a\pi(a\mid s)Q^\pi(s,a).
\]
In particular, \(\sum_a\pi(a\mid s)A^\pi(s,a)=0\).
\end{proposition}
{: #proposition-one-step-identities data-result-number="1.9"}

\begin{proof}
For an \(n\)-step return after the forced action, conditioning on the first transition gives
\[
\mathbb E_{s,a}^\pi G^{(n+1)}
=r(s,a)+\gamma\sum_{s'}P(s'\mid s,a)\mathbb E_{s'}^\pi G^{(n)}.
\]
The error in each truncated expectation is bounded uniformly by \(R_{\max}\gamma^n/(1-\gamma)\). Thus the finite sum over states converges term by term and gives the first identity. Conditioning on the first action similarly yields
\[
\mathbb E_s^\pi G^{(n)}
=\sum_a\pi(a\mid s)\mathbb E_{s,a}^\pi G^{(n)}
\longrightarrow\sum_a\pi(a\mid s)Q^\pi(s,a).
\]
Finally,
\[
\sum_a\pi(a\mid s)A^\pi(s,a)
=V^\pi(s)-V^\pi(s)\sum_a\pi(a\mid s)=0.
\]
\end{proof}
{: #proof-proposition-one-step-identities data-proof-status="proof"}

### 1.5  Policy evaluation {#evaluation}

\begin{definition}[[Definition 1.10 (Policy Bellman operator).](#definition-policy-bellman-operator){: .note-permalink}]
Retain the finite discounted model and use column vectors for values and rewards. For a fixed stationary policy, define
\[
T^\pi V=r_\pi+\gamma P_\pi V.
\]
The one-step identities give \(V^\pi=T^\pi V^\pi\). We also write \(P_aV(s):=\sum_{s'}P(s'\mid s,a)V(s')\) for a single action backup. The operator is affine. It is linear exactly when \(r_\pi=0\).
\end{definition}
{: #definition-policy-bellman-operator data-result-number="1.10"}

\begin{theorem}[[Theorem 1.11 (resolvent and uniqueness).](#theorem-resolvent-and-uniqueness){: .note-permalink}]
\[
(I-\gamma P_\pi)^{-1}=\sum_{t=0}^{\infty}\gamma^tP_\pi^t,
\qquad V^\pi=\sum_{t=0}^{\infty}\gamma^tP_\pi^tr_\pi.
\]
The matrix series converges in the operator norm induced by \(\|\cdot\|_\infty\), and the value series converges uniformly.
\end{theorem}
{: #theorem-resolvent-and-uniqueness data-result-number="1.11"}

\begin{proof}
For any vector \(z\),
\[
|(P_\pi z)(s)|\le\sum_{s'}P_\pi(s,s')|z(s')|
\le\|z\|_\infty,\quad\text{so }\|P_\pi^t\|_{\infty\to\infty}\le1.
\]
Let \(B_n=\sum_{t=0}^{n-1}\gamma^tP_\pi^t\). For \(m>n\),
\[
\|B_m-B_n\|_{\infty\to\infty}
\le\sum_{t=n}^{m-1}\gamma^t\le\frac{\gamma^n}{1-\gamma}.
\]
Thus \(B_n\to B\) in matrix norm. Finite telescoping gives both identities
\[
(I-\gamma P_\pi)B_n=B_n(I-\gamma P_\pi)
=I-\gamma^nP_\pi^n.
\]
The remainder norm is at most \(\gamma^n\to0\). Continuity of matrix multiplication implies \((I-\gamma P_\pi)B=B(I-\gamma P_\pi)=I\). Hence the inverse exists. Moreover,
\[
\left\|V^\pi-B_nr_\pi\right\|_\infty
\le\frac{\gamma^n\|r_\pi\|_\infty}{1-\gamma}.
\]
Finally, the Markov property gives \((P_\pi^tr_\pi)(s)=\mathbb E_s^\pi r(S_t,A_t)\), so this series agrees with the expected return already defined. Invertibility also proves uniqueness of the Bellman solution.
\end{proof}
{: #proof-theorem-resolvent-and-uniqueness data-proof-status="proof"}

Index vectors by admissible state-action pairs and set
\[
P_Q^\pi((s,a),(s',a'))=P(s'\mid s,a)\pi(a'\mid s').
\]
Every row sums to one. The same calculation therefore gives
\[
Q^\pi=r+\gamma P_Q^\pi Q^\pi,
\qquad Q^\pi=(I-\gamma P_Q^\pi)^{-1}r.
\]
In operator notation, \((\Pi_\pi Q)(s)=\sum_a\pi(a\mid s)Q(s,a)\), so \(V^\pi=\Pi_\pi Q^\pi\) and \(Q^\pi=r+\gamma PV^\pi\). The two equations describe the same prediction problem at different points in the action cycle.

\begin{proposition}[[Proposition 1.12 (Order, subsolutions, and supersolutions).](#proposition-order-subsolutions-and-supersolutions){: .note-permalink}]
If \(U\le T^\pi U\), then \(U\le V^\pi\). If \(U\ge T^\pi U\), then \(U\ge V^\pi\). Increasing \(r_\pi\) while keeping \(P_\pi\) fixed increases the value.
\end{proposition}
{: #proposition-order-subsolutions-and-supersolutions data-result-number="1.12"}

\begin{proof}
Let \(e=T^\pi U-U\). Subtract \((I-\gamma P_\pi)U=r_\pi-e\) from the equation for \(V^\pi\):
\[
V^\pi-U=(I-\gamma P_\pi)^{-1}e
=\sum_{t\ge0}\gamma^tP_\pi^te.
\]
If \(e\ge0\), every term is nonnegative; if \(e\le0\), every term is nonpositive. For rewards \(\tilde r_\pi\ge r_\pi\),
\[
\widetilde V^\pi-V^\pi
=\sum_{t\ge0}\gamma^tP_\pi^t(\tilde r_\pi-r_\pi)\ge0.
\]
All series converge in sup norm by the previous theorem.
\end{proof}
{: #proof-proposition-order-subsolutions-and-supersolutions data-proof-status="proof"}

\begin{example}[[Worked example 1.13 (solve the system and check the series).](#example-solve-the-system-and-check-the-series){: .note-permalink}]
Take \(\gamma=1/2\), \(P_\pi=\begin{pmatrix}1/2&1/2\\0&1\end{pmatrix}\), and \(r_\pi=(1,2)^\top\). Then
\[
V_2=2+\tfrac12V_2=4,\quad
V_1=1+\tfrac14V_1+\tfrac14V_2,
\quad V_1=\tfrac83.
\]
Starting from state 1, the expected reward at time \(t\) is \(2-2^{-t}\). Hence
\[
\sum_{t\ge0}2^{-t}(2-2^{-t})=4-\frac4{3}=\frac83,
\]
which independently verifies the matrix solution.
\end{example}
{: #example-solve-the-system-and-check-the-series data-result-number="1.13"}

### 1.6  Potential-based rewards {#shaping}

\begin{proposition}[[Proposition 1.14 (Potential-based reward shaping).](#proposition-potential-based-reward-shaping){: .note-permalink}]
Let \(\Phi:\mathsf S\to\mathbb R\) be bounded and define the shaped reward
\[
R'_{t+1}=R_{t+1}+\gamma\Phi(S_{t+1})-\Phi(S_t).
\]
Then \(V'^\pi(s)=V^\pi(s)-\Phi(s)\) and \(Q'^\pi(s,a)=Q^\pi(s,a)-\Phi(s)\); advantages and action rankings are unchanged.
\end{proposition}
{: #proposition-potential-based-reward-shaping data-result-number="1.14"}

\begin{proof}
For every path and finite \(n\),
\[
\begin{aligned}
\sum_{t=0}^{n-1}\gamma^t(R'_{t+1}-R_{t+1})
&=\sum_{t=0}^{n-1}\gamma^{t+1}\Phi(S_{t+1})
-\sum_{t=0}^{n-1}\gamma^t\Phi(S_t)\\
&=-\Phi(S_0)+\gamma^n\Phi(S_n).
\end{aligned}
\]
The last term is bounded in absolute value by \(\gamma^n\|\Phi\|_\infty\to0\), both pathwise and in \(L^1\). Taking limits and then expectations under a specified initial state or forced first action gives
\[
V'^\pi=V^\pi-\Phi,\qquad Q'^\pi(s,a)=Q^\pi(s,a)-\Phi(s).
\]
Subtract the two identities to get \(A'^\pi=A^\pi\). The subtraction in \(Q\) is independent of the action, so it preserves each greedy set.
\end{proof}
{: #proof-proposition-potential-based-reward-shaping data-proof-status="proof"}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-1-1" markdown="1">

<span class="rl-anchor" id="exercise-2-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-1-1">Exercise 1.1.</a></strong> If \(R_{\max}=1\) and \(\gamma=0.9\), how many terms guarantee return truncation error at most \(0.01\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Insert the reward and discount values into the deterministic tail bound and solve the geometric inequality.

</details>

<details markdown="1">
<summary>Solution</summary>

The absolute error after \(n\) terms is at most \(0.9^n/(1-0.9)=10(0.9)^n\). Requiring \(10(0.9)^n\le0.01\) gives \(0.9^n\le0.001\). Since \(\log(0.9)<0\), division reverses the inequality: \(n\ge\log(0.001)/\log(0.9)\approx65.56\). Taking \(66\) terms guarantees the requested accuracy for every permitted reward path.

</details>

</li>

<li id="exercise-1-2" markdown="1">

<span class="rl-anchor" id="exercise-2-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-1-2">Exercise 1.2.</a></strong> A corridor has the same appearance at every location. Only the last cell pays for moving right. Is the appearance a Markov state?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare the next reward at two locations.

</details>

<details markdown="1">
<summary>Solution</summary>

Just before the exit the next right move pays, while at the start it does not. Identical observations imply different conditional reward laws given the position history. Position, or a sufficient belief about it, supplies missing information.

</details>

</li>

<li id="exercise-1-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-1-3">Exercise 1.3.</a></strong> For the persistent coin, set \(R_{t+1}=A_t\) and \(0<\gamma<1\). Compare the variances of the two returns.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute all covariances, or factor out the common bit.

</details>

<details markdown="1">
<summary>Solution</summary>

Both means are \(1/[2(1-\gamma)]\). With one bit, \(G=A_0/(1-\gamma)\) has variance \(1/[4(1-\gamma)^2]\). With independent bits, the variances add to \(\sum_{t\ge0}\gamma^{2t}/4=1/[4(1-\gamma^2)]\). Their ratio is \((1+\gamma)/(1-\gamma)\).

</details>

</li>

<li id="exercise-1-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-1-4">Exercise 1.4.</a></strong> For the two-state linear system in Worked example 1.13, shape with \(\Phi=(1,0)^\top\). Compute the new mean reward and value.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Apply the shaping transformation to the mean reward and subtract the potential from the value.

</details>

<details markdown="1">
<summary>Solution</summary>

\(r'_\pi=r_\pi+\gamma P_\pi\Phi-\Phi=(1/4,2)^\top\). Thus \(V'^\pi=(5/3,4)^\top=V^\pi-\Phi\).

</details>

</li>

<li id="exercise-1-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-1-5">Exercise 1.5.</a></strong> If \(\|\tilde r_\pi-r_\pi\|_\infty\le\epsilon\) with the same transition matrix, bound the value change.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Apply the policy resolvent to the reward difference and bound its operator norm.

</details>

<details markdown="1">
<summary>Solution</summary>

Use the resolvent: \(\|\widetilde V^\pi-V^\pi\|_\infty\le\sum_{t\ge0}\gamma^t\epsilon=\epsilon/(1-\gamma)\). Equality is possible for a constant reward shift.

</details>

</li>

<li id="exercise-1-6" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-1-6">Exercise 1.6.</a></strong> If \(\pi(a\mid s)=0\), can observational data from \(\pi\) alone identify \(Q^\pi(s,a)\) without further assumptions?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Change only the unobserved reward.

</details>

<details markdown="1">
<summary>Solution</summary>

Keep all transitions and all other rewards fixed. Two models paying respectively zero and one on \((s,a)\) have the same data law. Forcing \(a\) once changes the expected return by one since all later actions follow \(\pi\). The estimand is well defined in each model.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 1</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton–Barto, Reinforcement Learning: An Introduction, second edition</a></li>
<li><a href="/notes/probability-theory/conditional-expectation/">conditional expectation</a></li>
<li><a href="/notes/probability-theory/conditional-probability-regular-conditional-distributions/">conditional kernels</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
