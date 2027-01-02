---
layout: note-detail
breadcrumb_child_label_en: "T3. Linear–quadratic control"
breadcrumb_child_label_fr: "T3. Commande linéaire-quadratique"
breadcrumb_child_label_zh: "T3. 线性二次控制"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/partially-observable-problems/"
note_next_url: "/notes/reinforcement-learning/constrained-risk-sensitive-control/"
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
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#control">Discounted linear–quadratic regulation</a></li><li><a href="#riccati">The Riccati map</a></li><li><a href="#stability">Existence and stability</a></li><li><a href="#improvement">Policy evaluation and improvement</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="quadratic-cost-and-discounted-stability"></span>
{:/nomarkdown}

### T3.1  Discounted linear–quadratic regulation {#control}

Here we *minimize cost*. Let \(x_t\in\mathbb R^d\), \(u_t\in\mathbb R^m\),
\[
x_{t+1}=Ax_t+Bu_t,\qquad
J(x_0;u)=\sum_{t=0}^\infty\gamma^t(x_t^\top Qx_t+u_t^\top Ru_t),
\]
where \(0<\gamma<1\), \(Q\succ0\), \(R\succ0\), and all matrices are real with compatible dimensions. A feedback \(u=-Kx\) is *discount-stable* if the spectral radius
\(\rho(\sqrt\gamma(A-BK))<1\). Assume at least one such \(K_0\) exists. This is the stability hypothesis used below; undiscounted stability \(\rho(A-BK)<1\) is stronger.

{::nomarkdown}
<span class="rl-anchor" id="complete-the-square-before-taking-a-limit"></span>
{:/nomarkdown}

### T3.2  The Riccati map {#riccati}

\begin{proposition}[[Proposition T3.1 (one Riccati step).](#proposition-one-riccati-step){: .note-permalink}]
If the continuation cost is \(x^\top Px\), \(P\succeq0\), then
\[
\begin{gathered}
\min_u\{x^\top Qx+u^\top Ru+\gamma(Ax+Bu)^\top P(Ax+Bu)\}\\
=x^\top\mathcal R(P)x,\\
K(P)=(R+\gamma B^\top PB)^{-1}\gamma B^\top PA,\\
\mathcal R(P)=Q+\gamma A^\top PA-\gamma A^\top PBK(P).
\end{gathered}
\]
The unique minimizing control is \(u=-K(P)x\).
\end{proposition}
{: #proposition-one-riccati-step data-result-number="T3.1"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
Set \(M=R+\gamma B^\top PB\succ0\), \(N=\gamma B^\top PA\). Expand the objective:
\[
x^\top(Q+\gamma A^\top PA)x+2u^\top Nx+u^\top Mu.
\]
Since
\[
u^\top Mu+2u^\top Nx
=(u+M^{-1}Nx)^\top M(u+M^{-1}Nx)-x^\top N^\top M^{-1}Nx,
\]
the nonnegative square is uniquely minimized at \(u=-M^{-1}Nx\). Substitution yields the formula, including both discount factors in the final \(\gamma^2\) term.
\end{proof}
{: #proof-proposition-one-riccati-step data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="existence-convergence-and-verification"></span>
{:/nomarkdown}

### T3.3  Existence and stability {#stability}

Start with zero terminal cost and let the planning horizon grow. Adding a stage can only increase the optimal cost because all stage costs are nonnegative. Any one discount-stable controller supplies a finite upper bound for all those finite-horizon optima. The proof uses these lower and upper comparisons to obtain a limiting quadratic cost, then checks that the associated feedback actually attains it.

\begin{theorem}[[Theorem T3.2 (infinite-horizon discounted LQR).](#theorem-infinite-horizon-discounted-lqr){: .note-permalink}]
Under the assumptions above, \(P_0=0,\ P_{n+1}=\mathcal R(P_n)\) converges to a positive definite matrix \(P_*\) solving \(P_*=\mathcal R(P_*)\). The feedback \(K_*=K(P_*)\) is discount-stable and has optimal cost \(x^\top P_*x\) among all control sequences.
\end{theorem}
{: #theorem-infinite-horizon-discounted-lqr data-result-number="T3.2"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
The square-completion result and backward induction show that \(x^\top P_nx\) is the optimal \(n\)-step cost with zero terminal cost. Nonnegative stage costs give \(P_n\preceq P_{n+1}\).
Write \(F_0=A-BK_0\), \(C_0=Q+K_0^\top RK_0\). Discount stability implies
\[
P_{K_0}=\sum_{t=0}^\infty
(\sqrt\gamma F_0)^{t\top}C_0(\sqrt\gamma F_0)^t
\]
converges in matrix norm: for any number \(r\) strictly between the spectral radius and one, finite-dimensional Jordan form gives
\(\|(\sqrt\gamma F_0)^t\|\le Cr^t\) after increasing \(C\).
The feasible feedback \(K_0\) bounds every finite-horizon optimum:
\[
0\preceq P_n\preceq P_{K_0}.
\]
For each vector \(x\), \(x^\top P_nx\) is monotone and bounded. Taking \(x=e_i\) and \(x=e_i+e_j\) shows every matrix entry converges, hence \(P_n\to P_*\) in norm. Since
\(R+\gamma B^\top P_nB\succeq R\succ0\), matrix inversion is continuous along this sequence. Passing to the limit in the finite Riccati formula yields \(P_*=\mathcal R(P_*)\), and \(P_*\succeq P_1=Q\succ0\).

Let \(F_*=A-BK_*\). The minimizing-square identity gives
\[
P_*=Q+K_*^\top RK_*+\gamma F_*^\top P_*F_*.
\]
For any complex eigenvector \(v\ne0\) of \(F_*\) with eigenvalue \(\lambda\),
\[
(1-\gamma|\lambda|^2)v^*P_*v
=v^*(Q+K_*^\top RK_*)v>0.
\]
Thus \(\gamma|\lambda|^2<1\) for every eigenvalue, proving discount stability. Iterating the identity along \(x_t=F_*^tx_0\) gives
\[
x_0^\top P_*x_0
=\sum_{t=0}^{n-1}\gamma^t x_t^\top(Q+K_*^\top RK_*)x_t
+\gamma^n x_n^\top P_*x_n.
\]
The terminal term is
\(((\sqrt\gamma F_*)^nx_0)^\top P_*((\sqrt\gamma F_*)^nx_0)\to0\).
Therefore the feedback cost equals \(x_0^\top P_*x_0\). Any other control sequence has \(n\)-step cost at least \(x_0^\top P_nx_0\); taking \(n\to\infty\), using monotonicity of its nonnegative partial costs and \(P_n\to P_*\), proves its total cost is no smaller. No unproved terminal-limit assumption is imposed on competing controls.
\end{proof}
{: #proof-theorem-infinite-horizon-discounted-lqr data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="policy-evaluation-and-the-policy-gradient"></span>
{:/nomarkdown}

### T3.4  Policy evaluation and improvement {#improvement}

Now fix a gain \(K\), as if the controller were already installed. The closed-loop matrix \(F=A-BK\) tells us where a deviation goes, and \(C=Q+K^\top RK\) tells us how costly each deviation is under that rule. Accumulating costs forward gives \(P_K\). Accumulating the visited state second moments gives \(\Sigma_K\). A perturbation of the gain matters most in directions the controller actually visits, which is why both matrices enter the gradient.

For any discount-stable \(K\), put \(F=A-BK\), \(C=Q+K^\top RK\). Then
\[
P_K=C+\gamma F^\top P_KF
=\sum_{t\ge0}\gamma^tF^{t\top}CF^t.
\]
Let \(S_0=\mathbb E[x_0x_0^\top]\) be finite, and define the unnormalized discounted state second moment
\[
\Sigma_K=\sum_{t\ge0}\gamma^tF^tS_0F^{t\top}
=S_0+\gamma F\Sigma_KF^\top,\qquad J(K)=\operatorname{tr}(P_KS_0).
\]

To improve the controller, perturb \(K\) slightly and ask how \(J(K)\) responds. The derivative is \(\nabla_KJ=2E_K\Sigma_K\), where \(E_K=(R+\gamma B^\top P_KB)K-\gamma B^\top P_KA\) is zero when the gain already minimizes the one-step quadratic using its own continuation cost. The calculation also shows why a stationary, discount-stable gain is optimal when the initial second-moment matrix is positive definite.

\begin{proof}
Discount-stable matrices form an open set. On it, the linear map
\(\mathcal A_K(X)=X-\gamma F^\top XF\) is invertible by its norm-convergent series inverse, so \(P_K\) is differentiable in \(K\). Differentiate its finite Lyapunov equation, using \(\mathrm{d}F=-B\,\mathrm{d}K\):
\[
\begin{gathered}
\mathrm{d}P_K-\gamma F^\top(\mathrm{d}P_K)F
=(\mathrm{d}K)^\top E_K+E_K^\top\mathrm{d}K,\\
E_K=(R+\gamma B^\top P_KB)K-\gamma B^\top P_KA.
\end{gathered}
\]
Multiply by \(\Sigma_K\), take traces, and use cyclicity and
\(\Sigma_K-\gamma F\Sigma_KF^\top=S_0\):
\[
\mathrm{d}J
=\operatorname{tr}[(\mathrm{d}P_K)S_0]
=2\operatorname{tr}(\Sigma_KE_K^\top\mathrm{d}K),
\qquad \nabla_KJ=2E_K\Sigma_K.
\]
If \(S_0\succ0\), then \(\Sigma_K\succeq S_0\succ0\); a stationary point satisfies \(E_K=0\), so \(K=K(P_K)\). Its Lyapunov equation is then the Riccati equation. Completing the square gives, for every control,
\[
\begin{gathered}
x^\top Qx+u^\top Ru+\gamma(Ax+Bu)^\top P_K(Ax+Bu)-x^\top P_Kx\\
=(u+Kx)^\top(R+\gamma B^\top P_KB)(u+Kx)\ge0.
\end{gathered}
\]
For any competing control of finite cost, \(Q\succ0\) implies
\(\sum_t\gamma^t\|x_t\|^2<\infty\), hence
\(\gamma^n x_n^\top P_Kx_n\to0\). Summing the inequality and taking this limit proves that control's cost is at least \(x_0^\top P_Kx_0\). Infinite-cost controls cannot improve it. Thus a discount-stable stationary point is globally optimal under \(S_0\succ0\). This does not by itself prove that an arbitrary gradient step preserves stability.
\end{proof}
{: #proof-3 data-proof-status="proof"}

With additive independent zero-mean noise \(\xi_t\) of covariance \(W\), the optimal feedback is unchanged for this fully observed quadratic problem. Substituting \(V(x)=x^\top P_*x+c\) gives
\[
\begin{aligned}
&\mathbb E[(Ax+Bu+\xi)^\top P_*(Ax+Bu+\xi)]\\
&\qquad=(Ax+Bu)^\top P_*(Ax+Bu)+\operatorname{tr}(P_*W).
\end{aligned}
\]
The constant solves \(c=\gamma c+\gamma\operatorname{tr}(P_*W)\), hence
\(c=\gamma\operatorname{tr}(P_*W)/(1-\gamma)\).
Partially observed linear-Gaussian control additionally uses a Kalman filter; its separation principle is an external control-theory result, not a consequence of square completion alone.

\begin{example}[[Worked example T3.3 (a scalar discounted Riccati equation).](#example-a-scalar-discounted-riccati-equation){: .note-permalink}]
Take \(A=B=Q=R=1\), \(\gamma=1/2\). The equation becomes
\[
P=1+\frac{P}{2}-\frac{P^2/4}{1+P/2}
=1+\frac{P}{2+P},
\quad P^2=2.
\]
The positive solution is \(P_*=\sqrt2\), with
\[
K_*=\frac{P_*}{2+P_*}=\sqrt2-1,\qquad
F_*=2-\sqrt2,\qquad \sqrt\gamma|F_*|<1.
\]
The first finite-horizon matrices are \(P_0=0,P_1=1,P_2=4/3,P_3=7/5\), increasing to \(\sqrt2\).
\end{example}
{: #example-a-scalar-discounted-riccati-equation data-result-number="T3.3"}

For the scalar specialization \(x'=x+u\) with stage cost \(x^2+u^2\) and terminal cost \(p(x')^2\), minimizing \(x^2+u^2+\gamma p(x+u)^2\) gives \(u^*=-\gamma p x/(1+\gamma p)\).

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-T3-1" markdown="1">

<span class="rl-anchor" id="exercise-39-1"></span>

<span class="rl-anchor" id="exercise-24-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T3-1">Exercise T3.1.</a></strong> Give a scalar system that is discount-stable but not stable without discounting.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Choose a scalar closed-loop factor larger than one whose discounted square is smaller than one.

</details>

<details markdown="1">
<summary>Solution</summary>

Let \(F=1.1\), \(\gamma=1/2\). Then \(|F|>1\), but \(\sqrt\gamma|F|\approx0.778<1\); the discounted quadratic series converges although the unscaled state grows.

</details>

</li>

<li id="exercise-T3-2" markdown="1">

<span class="rl-anchor" id="exercise-39-2"></span>

<span class="rl-anchor" id="exercise-24-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T3-2">Exercise T3.2.</a></strong> In the worked example, with scalar noise variance \(W=1\), compute the additional optimal cost.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Insert the noise covariance and Riccati solution into the constant term of the value.

</details>

<details markdown="1">
<summary>Solution</summary>

The constant is \(\gamma P_*W/(1-\gamma)=\sqrt2\). Thus \(V(x)=\sqrt2 x^2+\sqrt2\).

</details>

</li>

<li id="exercise-T3-3" markdown="1">

<span class="rl-anchor" id="exercise-39-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T3-3">Exercise T3.3.</a></strong> Take \(\gamma=1/2\), \(p=2\) and \(x=4\). Compute the optimum and cost.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Substitute into the scalar gain.

</details>

<details markdown="1">
<summary>Solution</summary>

The gain is \(1/2\) so \(u=-2\). The cost is \(16+4+(1/2)2(4-2)^2=24\). Taking no action would cost \(32\).

</details>

</li>

<li id="exercise-T3-4" markdown="1">

<span class="rl-anchor" id="exercise-39-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T3-4">Exercise T3.4.</a></strong> For scalar closed-loop multiplier \(1.1\) and \(\gamma=0.8\), can the discounted quadratic cost be finite as the state grows?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Check the geometric ratio for squared states.

</details>

<details markdown="1">
<summary>Solution</summary>

The ratio is \(0.8(1.1)^2=0.968<1\). The discounted sum converges although the magnitude grows as \(1.1^t\). Discounted stability is weaker than convergence of the physical state to zero.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 14</a></li>
<li><a href="https://proceedings.mlr.press/v80/fazel18a.html">Fazel–Ge–Kakade–Mesbahi, global convergence of LQR policy-gradient methods</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
