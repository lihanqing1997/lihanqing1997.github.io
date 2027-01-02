---
layout: note-detail
breadcrumb_child_label_en: "20. Newton's method for equations"
breadcrumb_child_label_fr: "20. Méthode de Newton pour équations"
breadcrumb_child_label_zh: "20. 方程的牛顿方法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/fixed-point-iteration-bisection/"
note_next_url: "/notes/numerical-analysis/secant-quasi-newton-methods/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Derive a Newton error identity.
{: .note-learning-goal}

Here Newton's method is treated as a solver for nonlinear equations, not as an optimization method for minimizing an objective.

### Newton iteration

\begin{definition}\label{definition-newton-iteration}
For \(F:\mathbb R^d\to\mathbb R^d\), Newton's method solves \(J_F(x_k)s_k=-F(x_k)\) and updates \(x_{k+1}=x_k+s_k\), where \(J_F\) is the Jacobian.
\end{definition}

### Local quadratic convergence

\begin{theorem}\label{theorem-local-quadratic-convergence}
If \(F(x^\star)=0\), \(J_F(x^\star)\) is nonsingular, and \(J_F\) is locally Lipschitz, then Newton iterates started sufficiently close to \(x^\star\) converge quadratically.
\end{theorem}

\begin{proof}\label{proof-of-theorem-local-quadratic-convergence}
By continuity of the Jacobian and the Neumann series its inverse has norm at most a constant \(M\) on a sufficiently small ball. Set \(e=x-x^\star\). Integrating \(F'\) along the segment gives \(\|F'(x)e-F(x)\|\le L\|e\|^2/2\). Multiplication by \(F'(x)^{-1}\) gives \(\|e^+\|\le ML\|e\|^2/2\). Choose the radius so \(MLr/2<1\). Then the iterates stay in the ball and the quadratic estimate drives their errors to zero.
\end{proof}

### Kantorovich theorem

\begin{theorem}\label{theorem-kantorovich-theorem}
Kantorovich-type results give computable conditions under which Newton iterates exist, remain in a controlled ball, and converge. They combine an inverse-Jacobian bound with a Lipschitz bound on the Jacobian.
\end{theorem}

\begin{proof}\label{proof-of-theorem-kantorovich-theorem}
The explicit theorem below uses the initial scaled residual \(\beta\) and a scaled derivative Lipschitz bound \(L\). If \(2L\beta\le1\), the quadratic \(\beta-t+Lt^2/2\) has smaller root \(r=(1-\sqrt{1-2L\beta})/L\) for \(L>0\). Its Newton steps majorize the vector steps as proved there. This makes the radius computable from initial data and the derivative bound. At \(L=0\) the map is affine on the ball and one step suffices.
\end{proof}

### Damping and line search

\begin{definition}\label{definition-damping-and-line-search}
A damped Newton method uses \(x_{k+1}=x_k+\alpha_k s_k\), with \(0\lt\alpha_k\le1\), chosen to reduce a merit function such as \(\|F(x)\|^2\). Damping trades local speed for global reliability.
\end{definition}

### Relation to optimization Newton

\begin{remark}\label{remark-relation-to-optimization-newton}
Optimization Newton applies the same linearization idea to \(F=\nabla f\). Numerical analysis emphasizes residuals, Jacobian solves, conditioning, and globalization for equations, while optimization adds objective decrease and second-order optimality.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Newton's iteration and quadratic convergence

For \(F:\mathbb R^n\to\mathbb R^n\), Newton's method solves
\[
F'(x_k)s_k=-F(x_k),\qquad x_{k+1}=x_k+s_k.
\]

\begin{theorem}[local quadratic convergence]\label{theorem-local-quadratic-convergence-2}
Suppose \(F\in C^2\) near a root \(x^*\), \(F(x^*)=0\), and
\(F'(x^*)\) is invertible. Then for \(x_0\) sufficiently close,
\[
\|x_{k+1}-x^*\|
\le C\|x_k-x^*\|^2.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Let \(e_k=x_k-x^*\). Taylor's
formula gives
\[
F(x_k)=F'(x_k)e_k+R_k,\qquad
\|R_k\|\le L\|e_k\|^2/2
\]
when \(F'\) is Lipschitz. Hence
\[
e_{k+1}
=e_k-F'(x_k)^{-1}F(x_k)
=-F'(x_k)^{-1}R_k.
\]
Continuity of inversion bounds \(\|F'(x_k)^{-1}\|\) near \(x^*\), proving the
claim.
\end{proof}

### Multiple roots

For a scalar root of multiplicity \(m\),
\[
f(x)=(x-x^*)^mg(x),\qquad g(x^*)\ne0,
\]
ordinary Newton converges only linearly with factor \((m-1)/m\). If \(m\) is
known, the modified step
\[
x_{k+1}=x_k-m\frac{f(x_k)}{f'(x_k)}
\]
restores quadratic convergence.

### Newton--Kantorovich certification

\begin{theorem}[schematic]\label{theorem-schematic}
Suppose
\(\|F'(x_0)^{-1}F(x_0)\|\le\beta\),
\[
\|F'(x_0)^{-1}(F'(x)-F'(y))\|\le L\|x-y\|,
\]
and \(h=\beta L\le1/2\) for \(L>0\). Assume \(F\) is continuously differentiable on a neighborhood of the closed ball of radius \(r=(1-\sqrt{1-2h})/L\) about \(x_0\) and the estimate holds throughout the ball. Then Newton iterates are well
defined, remain in an explicit ball around \(x_0\), and converge to a unique
root there.
\end{theorem}

\begin{proof}\label{proof-of-theorem-schematic}
Normalize \(G=F'(x_0)^{-1}F\), so \(G'(x_0)=I\). Use the scalar majorant \(m(t)=\beta-t+Lt^2/2\) and its Newton iterates \(t_0=0\), \(t_{j+1}=t_j+m(t_j)/(1-Lt_j)\). For \(\beta=0\) the starting point is already the root of the radius-zero problem. Otherwise convexity puts the successive tangent zeros between \(t_j\) and the first root \(r\). They increase to \(r\) because a smaller limit would still give positive increments. Even for a double root each finite iterate stays strictly below \(r\).

We prove \(\|x_j-x_0\|\le t_j\) and \(\|G(x_j)\|\le m(t_j)\). Both hold initially. The inverse derivative has norm at most \((1-Lt_j)^{-1}\) by the Neumann series. Thus the Newton step is bounded by \(t_{j+1}-t_j\), proving the distance bound and keeping the segment inside the ball. Integrate the derivative difference along the step. The linear term cancels the old residual, leaving norm at most \(L(t_{j+1}-t_j)^2/2=m(t_{j+1})\). This completes induction. The step bounds telescope, so the iterates are Cauchy and their limit has zero residual.

For any other root \(z\) in the ball, induction gives \(\|z-x_j\|\le r-t_j\). Indeed the Taylor remainder toward \(z\) bounds the next error by \(L(r-t_j)^2/[2(1-Lt_j)]\), exactly \(r-t_{j+1}\) since \(m(r)=0\). Passing to the limit identifies \(z\) with the computed root.
\end{proof}

The scalar majorant equation behind the proof bounds step lengths and
invertibility through a Neumann series. This theorem converts local smoothness
and a residual into a computable convergence region.

### Globalization

Far from a root, a full Newton step can increase the residual or enter a
region with singular Jacobian. Line search chooses \(\alpha_k\in(0,1]\) so
\[
\|F(x_k+\alpha_ks_k)\|^2
\]
decreases sufficiently. Trust-region methods minimize a local linear or
quadratic model subject to \(\|s\|\le\Delta_k\), adapting \(\Delta_k\) by
agreement between predicted and actual decrease.

### Inexact Newton methods

Large systems solve the Newton equation only approximately:
\[
\|F'(x_k)s_k+F(x_k)\|
\le\eta_k\|F(x_k)\|.
\]
Uniform \(\eta_k<1\) gives local linear convergence; \(\eta_k\to0\) gives
superlinear convergence, and \(\eta_k=O(\|F(x_k)\|)\) preserves quadratic
convergence. Krylov tolerances should therefore tighten as the nonlinear
iterate approaches the root.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(\sqrt2\) the update \(N(x)=(x+2/x)/2\) gives \(N(1)=1.5\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Express \(N(x)-\sqrt2\) as a square for \(x>0\).

\begin{hint}
Use denominator \(2x\).
\end{hint}

\begin{solution}
The numerator becomes \(x^2-2\sqrt2x+2=(x-\sqrt2)^2\). The denominator stays away from zero near the positive root.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Sauer, *Numerical Analysis*, Chapter 1 on solving equations and convergence of iterations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
