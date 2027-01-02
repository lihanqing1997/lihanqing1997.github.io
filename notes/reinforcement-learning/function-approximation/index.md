---
layout: note-detail
breadcrumb_child_label_en: "8. Function approximation"
breadcrumb_child_label_fr: "8. Approximation de fonctions"
breadcrumb_child_label_zh: "8. 函数逼近"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/q-learning/"
note_next_url: "/notes/reinforcement-learning/offline-reinforcement-learning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-4">Lab 4</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#projection">Linear value functions and projection</a></li><li><a href="#estimation">Least-squares TD and stochastic approximation</a></li><li><a href="#off-policy">Off-policy instability and gradient TD</a></li><li><a href="#approximation">Approximate dynamic programming</a></li><li><a href="#closure">Realizability and Bellman completeness</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="projection-geometry"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="on-policy-contraction-and-approximation-error"></span>
{:/nomarkdown}

### 8.1  Linear value functions and projection {#projection}

Fix a policy \(\pi\). With features \(\phi(s)\in\mathbb R^d\) and coefficients \(w\), approximate \(V^\pi\) by \(v_w(s)=\phi(s)^\top w\). The semi-gradient TD update is \[w_{t+1}=w_t+\alpha_t[R_{t+1}+\gamma v_{w_t}(S_{t+1})-v_{w_t}(S_t)]\phi(S_t).\] It changes the prediction at \(u\) by \(\alpha_t\delta_t\,\phi(u)^\top\phi(S_t)\). For a general feature map many coordinates change at once.

Let \(\Phi\in\mathbb R^{|\mathsf S|\times d}\) have full column rank, with row \(\phi(s)^\top\). Let \(D=\operatorname{diag}(d(s))\), where \(d(s)>0\), and write
\[
\langle u,v\rangle_D=u^\top Dv,\quad C=\Phi^\top D\Phi\succ0,\quad
\Pi_D=\Phi C^{-1}\Phi^\top D.
\]
Minimizing \(\|y-\Phi w\|_D^2\) gives the normal equations \(Cw=\Phi^\top Dy\); hence \(\Pi_Dy\) is the orthogonal projection onto \(\mathcal V=\operatorname{range}(\Phi)\). Three different targets are
\[
\Pi_DV^\pi,\qquad
\widehat V=\Pi_DT^\pi\widehat V,\qquad
\operatorname*{argmin}_{V\in\mathcal V}\|T^\pi V-V\|_D^2.
\]
The second is the projected TD fixed point; it is generally neither of the other two.

\begin{theorem}[[Theorem 8.1 (On-policy contraction and approximation error).](#theorem-on-policy-contraction-and-approximation-error){: .note-permalink}]
If \(d^\top P_\pi=d^\top\), then \(\Pi_DT^\pi\) is a \(\gamma\)-contraction on \(\mathcal V\). Its unique fixed point \(\widehat V=\Phi w^*\) solves
\[
Aw^*=b,\quad A=\Phi^\top D(I-\gamma P_\pi)\Phi,\quad b=\Phi^\top Dr_\pi,
\]
and satisfies
\[
\|\widehat V-V^\pi\|_D
\le\frac{\|\Pi_DV^\pi-V^\pi\|_D}{\sqrt{1-\gamma^2}}.
\]
\end{theorem}
{: #theorem-on-policy-contraction-and-approximation-error data-result-number="8.1"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
For every vector \(v\), Jensen's inequality at each transition row and stationarity give
\[
\begin{aligned}
\|P_\pi v\|_D^2
&=\sum_s d(s)\left(\sum_{s'}P_\pi(s,s')v(s')\right)^2\\
&\le\sum_{s,s'}d(s)P_\pi(s,s')v(s')^2
=\sum_{s'}d(s')v(s')^2=\|v\|_D^2.
\end{aligned}
\]
Projection is nonexpansive, so
\[
\|\Pi_DT^\pi V-\Pi_DT^\pi W\|_D
\le\gamma\|P_\pi(V-W)\|_D\le\gamma\|V-W\|_D.
\]
The finite-dimensional subspace is complete, so Banach's theorem gives a unique fixed point. Its projection residual is orthogonal to \(\mathcal V\):
\[
\Phi^\top D(r_\pi+\gamma P_\pi\Phi w^*-\Phi w^*)=0,
\]
equivalently \(Aw^*=b\). To see nonsingularity directly, put \(v=\Phi w\):
\[
w^\top Aw=\|v\|_D^2-\gamma\langle v,P_\pi v\rangle_D
\ge(1-\gamma)\|v\|_D^2
\ge(1-\gamma)\lambda_{\min}(C)\|w\|_2^2.
\]
Thus \(Aw=0\) forces \(w=0\); \(A\) need not be symmetric.

For the sharper approximation bound, let \(e=\widehat V-V^\pi\), \(a=\widehat V-\Pi_DV^\pi\), and \(b_0=\Pi_DV^\pi-V^\pi\). Orthogonality gives \(\|e\|_D^2=\|a\|_D^2+\|b_0\|_D^2\). Since \(T^\pi V^\pi=V^\pi\),
\[
a=\Pi_D(T^\pi\widehat V-T^\pi V^\pi)=\gamma\Pi_DP_\pi e,
\quad \|a\|_D\le\gamma\|e\|_D.
\]
Therefore \((1-\gamma^2)\|e\|_D^2\le\|b_0\|_D^2\). Taking square roots proves the claim.
\end{proof}
{: #proof-theorem-on-policy-contraction-and-approximation-error data-proof-status="proof"}

\begin{example}[[Worked example 8.2 (three different approximations).](#example-three-different-approximations){: .note-permalink}]
Take \(P_\pi=\begin{pmatrix}0&1\\1&0\end{pmatrix}\), \(d=(1/2,1/2)\), \(\gamma=1/2\), \(r=(0,1)^\top\), and \(\Phi=(1,0)^\top\). Solving Bellman gives \(V^\pi=(2/3,4/3)^\top\). The best projection is \((2/3,0)^\top\). But
\[
A=\tfrac12,\quad b=0,\quad w_{\mathrm{TD}}=0.
\]
For the Bellman-residual objective,
\[
\|T^\pi(\Phi w)-\Phi w\|_D^2
=\tfrac12[w^2+(1+w/2)^2],\quad
\frac{\mathrm{d}}{\mathrm{d}w}\|T^\pi(\Phi w)-\Phi w\|_D^2= \tfrac54w+\tfrac12.
\]
Its minimizer is \(w=-2/5\). Thus best projection, TD, and residual minimization really are distinct.
\end{example}
{: #example-three-different-approximations data-result-number="8.2"}

{::nomarkdown}
<span class="rl-anchor" id="least-squares-td-and-consistency"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="a-fully-specified-linear-td-convergence-result"></span>
{:/nomarkdown}

### 8.2  Least-squares TD and stochastic approximation {#estimation}

The population equation \(\mathbb E[\phi(S)(R+\gamma v_w(S')-v_w(S))]=0\) uses \(\phi(S)\) as instruments. Least-squares temporal difference learning (LSTD) solves its empirical analogue.

For transitions generated under \(\pi\) with stationary state marginal \(d\), set
\[
\widehat A_n=\frac1n\sum_{t=1}^n\phi_t(\phi_t-\gamma\phi'_t)^\top,\qquad
\widehat b_n=\frac1n\sum_{t=1}^n\phi_tR_t,
\quad \widehat w_n=\widehat A_n^{-1}\widehat b_n
\]
whenever the inverse exists. Here \(\phi_t=\phi(S_t)\), \(\phi'_t=\phi(S'_t)\), and \(R_t\) denotes the reward in the sampled transition tuple.

\begin{proposition}[[Proposition 8.3 (LSTD consistency).](#proposition-lstd-consistency){: .note-permalink}]
For independent transition tuples with this law, or a stationary ergodic transition sequence, \(\widehat w_n\to w^*=A^{-1}b\) almost surely; the inverse exists for all sufficiently large \(n\), almost surely.
\end{proposition}
{: #proposition-lstd-consistency data-result-number="8.3"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
Every matrix entry is integrable because the state set, features, and rewards are bounded. The strong law, or the ergodic theorem in the second setting, gives
\[
\widehat A_n\to A,\qquad \widehat b_n\to b
\]
entrywise on one probability-one event; finite dimension implies norm convergence. Set \(E_n=A^{-1}(\widehat A_n-A)\). Eventually \(\|E_n\|<1/2\), and
\[
\widehat A_n=A(I+E_n),\qquad
(I+E_n)^{-1}=\sum_{k\ge0}(-E_n)^k,\qquad
\|(I+E_n)^{-1}\|\le2.
\]
Thus the inverse exists and
\[
\|\widehat A_n^{-1}-A^{-1}\|
\le2\|E_n\|\|A^{-1}\|\to0.
\]
Finally,
\[
\|\widehat w_n-w^*\|
\le\|\widehat A_n^{-1}\|\|\widehat b_n-b\|
+\|\widehat A_n^{-1}-A^{-1}\|\|b\|\to0.
\]
This argument establishes consistency, not an independent-sample confidence interval for dependent data.
\end{proof}
{: #proof-proposition-lstd-consistency data-proof-status="proof"}

\begin{theorem}[[Theorem 8.4 (independent on-policy transition sampling).](#theorem-independent-on-policy-transition-sampling){: .note-permalink}]
Draw independent tuples \((S_n,R_n,S'_n)\) with \(S_n\sim d\), \(S'_n\sim P_\pi(S_n,\cdot)\), and the correct conditional reward law. Under the rank and stationarity assumptions above, linear TD
\[
w_{n+1}=w_n+\alpha_n\phi_n[R_n+\gamma{\phi'_n}^\top w_n-\phi_n^\top w_n]
\]
converges almost surely to \(w^*\) from any fixed finite \(w_0\), for deterministic step sizes with \(\alpha_n>0\), \(\sum_n\alpha_n=\infty\), and \(\sum_n\alpha_n^2<\infty\).
\end{theorem}
{: #theorem-independent-on-policy-transition-sampling data-result-number="8.4"}

{::nomarkdown}
<span class="rl-anchor" id="proof-3"></span>
{:/nomarkdown}

\begin{proof}
Let \(e_n=w_n-w^*\) and \(X_n=\|e_n\|_2^2\). A new tuple is independent of the preceding iterates, so the conditional mean increment is \(b-Aw_n=-Ae_n\). With \(m=(1-\gamma)\lambda_{\min}(C)>0\), the quadratic-form bound gives \(e_n^\top Ae_n\ge mX_n\). Bounded features and rewards imply for some finite constant \(K\),
\[
\mathbb E[\|\phi_n(R_n+\gamma{\phi'_n}^\top w_n-\phi_n^\top w_n)\|^2\mid w_n]
\le K(1+X_n).
\]
Expanding the square therefore gives
\[
\mathbb E[X_{n+1}\mid\mathcal F_n]
\le(1+K\alpha_n^2)X_n-2m\alpha_nX_n+K\alpha_n^2.
\]
To justify convergence rather than merely quote a stochastic-approximation slogan, define
\[
p_0=1,\quad p_n=\prod_{j<n}(1+K\alpha_j^2),\quad
U_n=\frac{X_n}{p_n}+\sum_{j=n}^\infty\frac{K\alpha_j^2}{p_{j+1}}.
\]
Since \(\log p_n\le K\sum_j\alpha_j^2<\infty\), \(p_n\to p_\infty\in[1,\infty)\). Direct substitution yields
\[
\mathbb E[U_{n+1}\mid\mathcal F_n]\le U_n-\frac{2m\alpha_nX_n}{p_{n+1}}.
\]
The nonnegative supermartingale theorem and telescoping expectations imply that \(U_n\) converges and \(\sum_n\alpha_nX_n/p_{n+1}<\infty\) almost surely. The deterministic tail tends to zero, so \(X_n\) converges. As \(p_{n+1}\le p_\infty\) and \(\sum_n\alpha_n=\infty\), its limit must be zero.

For one on-policy Markov trajectory, the tuple is not independent of \(w_n\), so the conditional mean used here is not \(b-Aw_n\). The corresponding finite-chain linear-TD theorem needs a Markov-noise argument; see the cited Tsitsiklis–Van Roy paper for that extension. It is not proved by silently treating a trajectory as independent tuples.
\end{proof}
{: #proof-theorem-independent-on-policy-transition-sampling data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="off-policy-correction-and-gradient-td"></span>
{:/nomarkdown}

### 8.3  Off-policy instability and gradient TD {#off-policy}

Let behavior \(\mu\) generate states with positive distribution \(d_\mu\), and assume \(\mu(a\mid s)>0\) whenever \(\pi(a\mid s)>0\). Define \(\rho_t=\pi(A_t\mid S_t)/\mu(A_t\mid S_t)\), \(D_\mu=\operatorname{diag}(d_\mu)\), and the temporal-difference error \(\delta_t=R_{t+1}+\gamma{\phi'_t}^\top w-\phi_t^\top w\). The target moments are
\[
\begin{gathered}
A=\mathbb E_\mu[\rho_t\phi_t(\phi_t-\gamma\phi'_t)^\top]
=\Phi^\top D_\mu(I-\gamma P_\pi)\Phi,\\
b=\mathbb E_\mu[\rho_tR_{t+1}\phi_t],\quad C=\mathbb E_\mu[\phi_t\phi_t^\top].
\end{gathered}
\]
For example, conditional on \(S_t=s\),
\[
\sum_a\mu(a\mid s)\rho(s,a)\mathbb E[\delta_t\mid s,a]
=\sum_a\pi(a\mid s)\mathbb E[\delta_t\mid s,a].
\]
Without \(\rho_t\), the mean uses the behavior policy's rewards and transitions.

\begin{example}[[Example 8.5 (Divergence of the mean iteration).](#off-policy-instability){: .note-permalink}]
Let the two states have scalar features \(1\) and \(2\). One action moves to state one from either state, the other to state two. The target always chooses the latter. The behavior chooses it with probability \(0.1\) in both states. With zero rewards and \(\gamma=0.9\), the behavior stationary law is \((0.9,0.1)\). Thus \[A=0.9(1)(1-1.8)+0.1(2)(2-1.8)=-0.68.\] The importance-weighted mean update is \(w\gets w-\alpha Aw=(1+0.68\alpha)w\). It diverges from every nonzero initial point at constant \(\alpha>0\) even though \(V^\pi=0\) is representable.
\end{example}
{: #off-policy-instability data-result-number="8.5"}

Assume \(C\succ0\). For \(\operatorname{MSPBE}(w)=(b-Aw)^\top C^{-1}(b-Aw)\), direct differentiation gives
\[
\nabla_w\operatorname{MSPBE}(w)=-2A^\top C^{-1}(b-Aw).
\]
One correctly weighted GTD2 formulation is
\[
h_{t+1}=h_t+\beta_t[\rho_t\delta_t-\phi_t^\top h_t]\phi_t,\qquad
w_{t+1}=w_t+\alpha_t\rho_t(\phi_t-\gamma\phi'_t)(\phi_t^\top h_t).
\]
For fixed \(w,h\) and a fresh tuple, their mean increments are \(b-Aw-Ch\) and \(A^\top h\). At \(h=C^{-1}(b-Aw)\), the latter equals minus half the MSPBE gradient. These identities explain the algorithm; convergence of coupled recursions further requires step-size, sampling, rank, and stability assumptions.

The auxiliary vector \(h\) estimates \(C^{-1}(b-Aw)\), the projected Bellman error in feature coordinates. For fixed \(w\), its mean update stops where \(Ch=b-Aw\). The main update then uses \(A^\top h\), which points down the gradient of the squared error above. This division of work explains why both vectors appear in the algorithm.

### 8.4  Approximate dynamic programming {#approximation}

For control, let \(\epsilon_k=V_{k+1}-TV_k\). Even if the fitting step is a regression under a particular distribution, the following bounds require uniform errors.

\begin{proposition}[[Proposition 8.6 (Errors in repeated Bellman backups).](#proposition-errors-in-repeated-bellman-backups){: .note-permalink}]
For \(V_{k+1}=TV_k+\epsilon_k\),
\[
\|V_k-V^*\|_\infty
\le\gamma^k\|V_0-V^*\|_\infty+
\sum_{j=0}^{k-1}\gamma^{k-1-j}\|\epsilon_j\|_\infty.
\]
If \(\|\epsilon_j\|_\infty\le\epsilon\), the limiting upper error is \(\epsilon/(1-\gamma)\).
\end{proposition}
{: #proposition-errors-in-repeated-bellman-backups data-result-number="8.6"}

\begin{proof}
Subtract \(TV^*=V^*\):
\[
\|V_{k+1}-V^*\|_\infty
\le\|TV_k-TV^*\|_\infty+\|\epsilon_k\|_\infty
\le\gamma\|V_k-V^*\|_\infty+\|\epsilon_k\|_\infty.
\]
Iterate this scalar recursion to get the finite convolution. Its second term is bounded by
\[
\epsilon\sum_{j=0}^{k-1}\gamma^{k-1-j}
=\epsilon\frac{1-\gamma^k}{1-\gamma}.
\]
Taking the upper limit gives the claim. Vanishing backup errors imply convergence by the finite-prefix and small-tail argument proved in the contraction chapter.
\end{proof}
{: #proof-proposition-errors-in-repeated-bellman-backups data-proof-status="proof"}

\begin{theorem}[[Theorem 8.7 (approximate greediness).](#theorem-approximate-greediness){: .note-permalink}]
Suppose \(0\le TV-T^\pi V\le\eta\mathbf1\). Then
\[
\|V^*-V^\pi\|_\infty
\le\frac{2\gamma\|V-V^*\|_\infty+\eta}{1-\gamma}.
\]
\end{theorem}
{: #theorem-approximate-greediness data-result-number="8.7"}

\begin{proof}
Insert the two approximate backups into the value difference:
\[
V^*-V^\pi=(TV^*-TV)+(TV-T^\pi V)+(T^\pi V-T^\pi V^\pi).
\]
Put \(L=\|V^*-V^\pi\|_\infty\), \(e=\|V-V^*\|_\infty\). The first term is bounded by \(\gamma e\), the second by \(\eta\), and the third by
\[
\gamma\|V-V^\pi\|_\infty
\le\gamma(e+L).
\]
Thus \(L\le2\gamma e+\eta+\gamma L\), and division by \(1-\gamma\) proves the result.
\end{proof}
{: #proof-theorem-approximate-greediness data-proof-status="proof"}

\begin{proposition}[[Proposition 8.8 (A quantified approximate policy-improvement step).](#proposition-a-quantified-approximate-policy-improvement-step){: .note-permalink}]
If \(\|\widehat V-V^\pi\|_\infty\le\epsilon\) and \(\pi'\) is \(\eta\)-greedy for \(\widehat V\), then
\[
V^{\pi'}-V^\pi\ge-\frac{2\gamma\epsilon+\eta}{1-\gamma}\mathbf1.
\]
\end{proposition}
{: #proposition-a-quantified-approximate-policy-improvement-step data-result-number="8.8"}

\begin{proof}
By monotonicity and the contraction bounds,
\[
\begin{aligned}
T^{\pi'}V^\pi
&\ge T^{\pi'}\widehat V-\gamma\epsilon\mathbf1\\
&\ge T\widehat V-(\eta+\gamma\epsilon)\mathbf1\\
&\ge TV^\pi-(\eta+2\gamma\epsilon)\mathbf1
\ge V^\pi-(\eta+2\gamma\epsilon)\mathbf1.
\end{aligned}
\]
Apply the exact improvement identity to this possibly negative advantage:
\[
V^{\pi'}-V^\pi
=(I-\gamma P_{\pi'})^{-1}(T^{\pi'}V^\pi-V^\pi)
\ge-(\eta+2\gamma\epsilon)\sum_{t\ge0}\gamma^tP_{\pi'}^t\mathbf1.
\]
Since \(P_{\pi'}^t\mathbf1=\mathbf1\), the sum is \(\mathbf1/(1-\gamma)\). This is a one-step guarantee, not a convergence theorem for arbitrary approximate policy iteration.
\end{proof}
{: #proof-proposition-a-quantified-approximate-policy-improvement-step data-proof-status="proof"}

### 8.5  Realizability and Bellman completeness {#closure}

\begin{definition}[[Definition 8.9 (Two approximation conditions).](#bellman-completeness){: .note-permalink}]
Given an action-value class \(\mathcal F\) and optimal backup \(\mathcal T\), realizability means \(Q^*\in\mathcal F\). Bellman completeness means \(\mathcal T f\in\mathcal F\) for every \(f\in\mathcal F\). In a finite horizon the latter becomes \(\mathcal T_h\mathcal F_{h+1}\subseteq\mathcal F_h\), with terminal class \(\{0\}\).
\end{definition}
{: #bellman-completeness data-result-number="8.9"}

\begin{example}[[Example 8.10 (Realizability alone).](#failure-of-closure){: .note-permalink}]
Take two states, a single action, zero rewards, \(\gamma>0\) and deterministic transitions interchanging the states. Let \(\mathcal F=\{(w,0):w\in\mathbb R\}\). Then \(Q^*=(0,0)\), but \(\mathcal T(1,0)=(0,\gamma)\notin\mathcal F\). An exact fit is possible at the fixed point and impossible for this intermediate regression target.
\end{example}
{: #failure-of-closure data-result-number="8.10"}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-8-1" markdown="1">

<span class="rl-anchor" id="exercise-15-2"></span>

<span class="rl-anchor" id="exercise-12-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-8-1">Exercise 8.1.</a></strong> Why is \(A\) invertible on-policy even though it need not be symmetric?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Apply the positive quadratic-form bound to a vector in the kernel of the moment matrix.

</details>

<details markdown="1">
<summary>Solution</summary>

If \(Aw=0\), then \(0=w^\top Aw\ge(1-\gamma)\lambda_{\min}(C)\|w\|^2\). Therefore its kernel is zero. A square matrix with zero kernel is invertible; symmetry was never used.

</details>

</li>

<li id="exercise-8-2" markdown="1">

<span class="rl-anchor" id="exercise-15-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-8-2">Exercise 8.2.</a></strong> If \(\phi(s)=(1,2)^\top\), \(\phi(u)=(2,-1)^\top\) and \(\alpha\delta=0.4\), how much do the predictions change?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Take the two inner products.

</details>

<details markdown="1">
<summary>Solution</summary>

The change at \(s\) is \(0.4(1+4)=2\). At \(u\) it is \(0.4(2-2)=0\). Shared parameters alone do not guarantee a change in every prediction.

</details>

</li>

<li id="exercise-8-3" markdown="1">

<span class="rl-anchor" id="exercise-15-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-8-3">Exercise 8.3.</a></strong> Write the population TD equation for a single constant feature in stationarity.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The expected TD error must vanish.

</details>

<details markdown="1">
<summary>Solution</summary>

With \(\phi=1\), the moment is \(\mathbb E R-(1-\gamma)w=0\). Hence \(w=\mathbb E R/(1-\gamma)\). If the reward mean is two and \(\gamma=0.9\), the constant is \(20\).

</details>

</li>

<li id="exercise-8-4" markdown="1">

<span class="rl-anchor" id="exercise-15-1"></span>

<span class="rl-anchor" id="exercise-12-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-8-4">Exercise 8.4.</a></strong> One state, rewards \(0,1\), \(\gamma=1/2\), uniform behavior, and target always selecting reward \(1\): what goes wrong if the auxiliary GTD update omits \(\rho\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the correct reward moment, then recompute the auxiliary mean without the importance ratio.

</details>

<details markdown="1">
<summary>Solution</summary>

With feature \(1\), the correct moments are \(A=1/2,b=1,C=1\), giving target value \(w=2\). The unweighted auxiliary mean is \(1/2-w/2-h\); coupled to mean \(w\)-update proportional to \(h\), its equilibrium is \(w=1,h=0\), the wrong value.

</details>

</li>

<li id="exercise-8-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-8-5">Exercise 8.5.</a></strong> At \(\gamma=0.8\), uniform backup error \(0.01\), and exact greediness, compute the eventual loss bound.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

First bound the limiting value error, then convert it to a greedy-policy loss.

</details>

<details markdown="1">
<summary>Solution</summary>

The value bound is \(0.01/0.2=0.05\); the policy bound is \(2(0.8)(0.01)/(0.2)^2=0.4\). This is a worst-case guarantee, not a claim that every fitted algorithm incurs that loss.

</details>

</li>

<li id="exercise-8-6" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-8-6">Exercise 8.6.</a></strong> If the maximum backup error is \(0.02\) per iteration and \(\gamma=0.95\), bound the limiting sup-norm contribution.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Sum the discounted error series.

</details>

<details markdown="1">
<summary>Solution</summary>

The recurrence is \(e_{k+1}\le0.95e_k+0.02\). Iterating gives \(e_k\le0.95^ke_0+0.4(1-0.95^k)\), hence the limiting upper bound is \(0.4\).

</details>

</li>

<li id="exercise-8-7" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-8-7">Exercise 8.7.</a></strong> In a discounted problem, when does Bellman completeness imply realizability?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Consider the limit of exact value iteration.

</details>

<details markdown="1">
<summary>Solution</summary>

If the class is nonempty and closed in sup norm, start at any member. All iterates stay in the class and converge to \(Q^*\), hence the limit belongs. Without closedness, \(\mathcal F=(0,1]\) in a one-state zero-reward MDP with \(0<\gamma<1\) is invariant but omits zero.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 3–4</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton–Barto, Reinforcement Learning: An Introduction, second edition</a></li>
<li><a href="https://web.mit.edu/~jnt/www/Papers/J063-97-bvr-td.pdf">Tsitsiklis–Van Roy, An analysis of temporal-difference learning with function approximation (1997)</a></li>
<li><a href="https://jmlr.csail.mit.edu/papers/volume17/14-488/14-488.pdf">Sutton–Mahmood–White (2016), §3</a></li>
<li><a href="https://arxiv.org/abs/2510.04088">Jiang–Xie, Offline reinforcement learning in large state spaces</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
