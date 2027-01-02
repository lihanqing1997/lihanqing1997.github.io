---
layout: note-detail
breadcrumb_child_label_en: "50. Itô formula"
breadcrumb_child_label_fr: "50. Formule d’Itô"
breadcrumb_child_label_zh: "50. 伊藤公式"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/stochastic-integration-semimartingales/"
note_next_url: "/notes/probability-theory/applications-ito-formula/"
note_kind: chapter
note_chapter: 50
---
{% capture lesson %}

**Learning goal.** Separate continuous quadratic corrections from exact jump remainders.
{: .note-learning-goal}

Ito's formula is Taylor's theorem evaluated on paths whose squared increments do not disappear. The first-order terms become stochastic and finite-variation integrals; quadratic terms converge to covariation; jumps retain the exact nonlinear Taylor remainder.

### Continuous one-dimensional formula

\begin{theorem}[Ito formula]\label{theorem-ito-formula}
Let
\(X=X_0+M+A\) be a continuous semimartingale and
\(f\in C^2(\mathbb R)\). Then
\[
f(X_t)
=
f(X_0)
+\int_0^tf'(X_s)\,\mathrm{d}X_s
+\frac12\int_0^tf''(X_s)\,\mathrm{d}[X]_s.
\]
Since \([X]=[M]\), only the local-martingale part contributes to the second-order term.
\end{theorem}

\begin{proof}
Stop so that \(X\), \(f'\), and
\(f''\) remain bounded on the relevant range. On a partition,
\[
f(X_{t_{i+1}})-f(X_{t_i})
=
f'(X_{t_i})\Delta X_i
+\frac12f''(X_{t_i})(\Delta X_i)^2+r_i,
\]
where
\[
|r_i|
\le\frac12\omega_{f''}
\!\left(\max_j|\Delta X_j|\right)(\Delta X_i)^2.
\]
Continuity makes the maximum increment tend to zero in probability, while the sums of squared increments are tight, so
\(\sum_i r_i\to0\) in probability. The first sums converge by the definition of semimartingale integration, and the quadratic sums converge to
\(\int f''(X_s)\,\mathrm{d}[X]_s\). Remove localization.
\end{proof}

\begin{corollary}[Ito process]\label{corollary-ito-process}
If
\[
X_t=X_0+\int_0^tb_s\,\mathrm{d} s
+\int_0^t\sigma_s\,\mathrm{d}B_s,
\]
then
\[
\begin{aligned}
f(X_t)=f(X_0)
&+\int_0^tf'(X_s)\sigma_s\,\mathrm{d}B_s\\
&+\int_0^t
\left\{f'(X_s)b_s+\frac12f''(X_s)\sigma_s^2\right\}\mathrm{d} s.
\end{aligned}
\]
\end{corollary}

\begin{proof}
Assume predictable coefficients with \(\int_0^t(|b_s|+\sigma_s^2)\,\mathrm{d}s<\infty\) locally. The drift integral is continuous of finite variation, hence has zero bracket and cross variation. Chapter 48 gives \([X]_t=\int_0^t\sigma_s^2\,\mathrm{d}s\). Substitute into the continuous formula and apply associativity to the martingale term. Stopping \(X\) on compact ranges bounds both derivatives during this substitution.
\end{proof}

### Time-dependent and multidimensional forms

\begin{theorem}\label{theorem-time-dependent-and-multidimensional-forms}
Let
\(X=(X^1,\ldots,X^d)\) be a continuous semimartingale and
\(f\in C^{1,2}([0,T]\times\mathbb R^d)\). Then
\[
\begin{aligned}
f(t,X_t)=f(0,X_0)
&+\int_0^t\partial_sf(s,X_s)\,\mathrm{d} s\\
&+\sum_i\int_0^t\partial_if(s,X_s)\,\mathrm{d}X_s^i\\
&+\frac12\sum_{i,j}\int_0^t
\partial_{ij}f(s,X_s)\,\mathrm{d}[X^i,X^j]_s.
\end{aligned}
\]
\end{theorem}

\begin{proof}
Apply multivariate Taylor expansion to
\((t,X_t)\). Time has finite variation, so
\([t]=[t,X^i]=0\). Spatial quadratic products converge to the covariations. The same modulus-of-continuity remainder bound as in one dimension makes all terms of order higher than two vanish.
\end{proof}

\begin{corollary}[product rule]\label{corollary-product-rule}
For continuous semimartingales,
\[
\mathrm{d}(X_tY_t)
=
X_t\,\mathrm{d}Y_t+Y_t\,\mathrm{d}X_t
+\mathrm{d}[X,Y]_t.
\]
\end{corollary}

\begin{proof}
Apply the two-dimensional formula to
\(f(x,y)=xy\), whose mixed Hessian entries are one.
\end{proof}

### Formula with jumps

\begin{theorem}\label{theorem-formula-with-jumps}
Let \(X\) be a cadlag semimartingale and \(f\in C^2(\mathbb R)\). Then
\[
\begin{aligned}
f(X_t)=f(X_0)
&+\int_0^tf'(X_{s-})\,\mathrm{d}X_s
+\frac12\int_0^tf''(X_{s-})\,\mathrm{d}[X]^c_s\\
&+\sum_{0<s\le t}
\left\{
f(X_s)-f(X_{s-})-f'(X_{s-})\Delta X_s
\right\}.
\end{aligned}
\]
\end{theorem}

\begin{proof}
Fix a horizon. Write \(R(x,y)=f(y)-f(x)-f'(x)(y-x)\). On the compact range containing the path and its left limits, \(|R(x,y)|\le C|y-x|^2\). The jump sum therefore converges absolutely since \(\sum(\Delta X)^2\le[X]_t\).

First suppose \(f\) is a polynomial. The identity holds for constants and the identity map. If it holds for \(f\), apply the product formula to \(X f(X)\). The continuous local martingale part of \(f(X)\) is \(f'(X_-)\cdot M^c\) by the induction hypothesis, because the corrections have finite variation. Thus continuous covariation contributes \(f'(X_-)\,\mathrm{d}[X]^c\). Together with the term \(X_- f''(X_-)/2\) this is exactly half the second derivative of \(xf(x)\). At a jump from \(x\) to \(y\), the correction is \(xR(x,y)+(y-x)(f(y)-f(x))\), precisely the remainder for \(xf(x)\). The first-order coefficient is \(f(x)+xf'(x)\). Induction and linearity prove the polynomial case.

For general \(f\), approximate \(f''\) uniformly on each \([-m,m]\) by polynomials with error \(1/m^3\) by Weierstrass. Integrate twice matching \(f(0),f'(0)\). The resulting functions and first two derivatives converge uniformly on each compact set. Up to the first exit from a fixed compact interval, the left-limit integrands converge uniformly, so stochastic integrals converge in probability by the good-integrator property for bounded predictable integrands (Protter, Chapter II, bounded convergence theorem for stochastic integrals). The continuous bracket error is bounded by half the second derivative error times the bracket. On paths staying inside, the jump error is bounded by the same factor times \(\sum(\Delta X)^2\) by Taylor's formula. The probability of leaving tends to zero as the compact range expands since càdlàg paths are bounded on compact time intervals. This proves the identity at each time and simultaneously by right continuity.
\end{proof}

### The differential mnemonic

\begin{remark}\label{remark-the-differential-mnemonic}
For an Ito process
\(\mathrm{d}X_t=b_t\,\mathrm{d}t+\sigma_t\,\mathrm{d}B_t\), the rules
\[
(\mathrm{d}B_t)^2=\mathrm{d}t,\qquad
\mathrm{d}t\,\mathrm{d}B_t=0,\qquad
(\mathrm{d}t)^2=0
\]
summarize quadratic-variation limits. They correctly reproduce
\[
\mathrm{d}f(X_t)
=
f'(X_t)\,\mathrm{d}X_t
+\frac12f''(X_t)\sigma_t^2\,\mathrm{d}t,
\]
but the theorem and its integrals, not formal infinitesimal algebra, provide the definition.
\end{remark}

\begin{workedexample}[Cubing a count]\label{application-50}
For a unit jump from \(x\) to \(x+1\), the cubic increment is \(3x^2+3x+1\). The first-order integral accounts for \(3x^2\). The jump remainder \(3x+1\) retains the cubic contribution even though the continuous bracket is zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-50}
Compute the drift of \(e^{aB_t+bt}\) and choose \(b\) to cancel it.

\begin{hint}
Apply the exponential formula to \(X_t=aB_t+bt\).
\end{hint}

\begin{solution}
The bracket is \(a^2t\), so the drift is \(e^{X_t}(b+a^2/2)\,\mathrm{d}t\). Taking \(b=-a^2/2\) cancels it. The resulting local martingale is a true martingale since its independent future multiplicative increment has mean one by the normal moment generating function.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 3.
- Revuz and Yor, Continuous Martingales and Brownian Motion, Chapter IV, for change of variables.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
