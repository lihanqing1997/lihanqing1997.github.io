---
layout: note-detail
breadcrumb_child_label_en: "8. Splines and piecewise approximation"
breadcrumb_child_label_fr: "8. Splines et approximation par morceaux"
breadcrumb_child_label_zh: "8. 样条与分段逼近"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/orthogonal-polynomials-approximation/"
note_next_url: "/notes/numerical-analysis/numerical-differentiation/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Check matching conditions at a knot.
{: .note-learning-goal}

Splines replace one high-degree global polynomial by many low-degree pieces joined with controlled smoothness.

### Spline space

\begin{definition}\label{definition-spline-space}
A spline of degree \(r\) with knots \(a=t_0\lt t_1\lt\cdots\lt t_m=b\) is a function that is polynomial of degree at most \(r\) on each interval and satisfies prescribed continuity conditions at the knots.
\end{definition}

### Local support

\begin{proposition}\label{proposition-local-support}
B-spline bases have local support: changing one coefficient affects only a few neighboring intervals. This locality gives sparse matrices, stable evaluation, and good behavior under local refinement.
\end{proposition}

\begin{proof}\label{proof-of-proposition-local-support}
Degree-zero B-splines are interval indicators. The degree-\(p\) recurrence combines the two neighboring degree-\((p-1)\) splines at indices \(i,i+1\), so induction bounds the support by \([t_i,t_{i+p+1}]\). Thus a single coefficient affects at most \(p+1\) nonempty spans. On a span only neighboring basis functions contribute to evaluation. Their nonnegative weights sum to one under the usual endpoint convention, so coefficient perturbations are bounded by their maximum absolute value at each point.
\end{proof}

### Cubic splines

\begin{theorem}\label{theorem-cubic-splines}
The natural cubic spline interpolant minimizes \(\int_a^b |s''(x)|^2\,\mathrm{d}x\) among twice continuously differentiable functions interpolating the same data and satisfying the same endpoint conditions. Thus smoothness is encoded variationally.
\end{theorem}

\begin{proof}\label{proof-of-theorem-cubic-splines}
Let \(v=s+h\) interpolate the same values. Then \(h\) vanishes at every knot. On each interval integrate \(\int s''h''\) by parts twice. The fourth derivative is zero since \(s\) is cubic. Terms containing \(h\) vanish at knots. Contributions \(s''h'\) cancel across internal knots by continuity and vanish at endpoints since \(s\) is natural. Therefore \(\int|v''|^2=\int|s''|^2+\int|h''|^2\). Equality forces \(h\) affine and zero at the two endpoints, hence identically zero.
\end{proof}

### Approximation order

\begin{proposition}\label{proposition-approximation-order}
For example, on knots of maximal spacing \(h\) a continuous piecewise linear interpolant has sup error at most \(h^2\|f^{(2)}\|_\infty/8\) for twice continuously differentiable \(f\), and at most \(Lh^\alpha\) for an \(\alpha\)-Hölder function with constant \(L\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-approximation-order}
On each interval \([a,b]\) the two-node interpolation formula gives error at most \(\|f^{(2)}\|_\infty(x-a)(b-x)/2\le\|f^{(2)}\|_\infty h^2/8\). For Hölder data subtract the linear interpolant as a convex average of endpoint differences. Each is bounded by \(Lh^\alpha\). Taking the maximum over intervals proves both estimates.
\end{proof}

### Why piecewise methods matter

\begin{remark}\label{remark-why-piecewise-methods-matter}
Piecewise approximation handles functions with local features much better than global polynomial approximation. This is one reason splines sit naturally between interpolation, finite elements, and nonparametric smoothing.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Spline spaces and local support

Given knots \(a=t_0<\cdots<t_m=b\), a spline of degree \(p\) with simple
interior knots is piecewise polynomial of degree at most \(p\) and belongs to
\(C^{p-1}[a,b]\). B-splines \(B_{i,p}\) form a nonnegative partition-of-unity
basis with compact support over \(p+2\) consecutive knots. Local support makes
evaluation, assembly, and knot insertion sparse.

### Cubic interpolation and variational characterization

\begin{theorem}[natural cubic spline]\label{theorem-natural-cubic-spline}
Given
data \(y_i\) at knots \(t_i\), there is a unique \(C^2\) piecewise cubic
interpolant \(s\) satisfying
\[
s(t_i)=y_i,\qquad s''(a)=s''(b)=0.
\]
Among all \(f\in H^2(a,b)\) interpolating the data, it minimizes
\[
\int_a^b|f''(x)|^2\,\mathrm{d}x.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Existence and uniqueness reduce
to a strictly diagonally dominant tridiagonal system for the knot second
derivatives. For the variational statement, write \(f=s+g\) with
\(g(t_i)=0\). On each interval, \(s^{(4)}=0\). Twice integrating by parts and
using continuity of \(s''\), interpolation zeros of \(g\), and natural boundary
conditions gives
\[
\int s''g''=0.
\]
Therefore
\[
\int|f''|^2=\int|s''|^2+\int|g''|^2.
\]
\end{proof}

### Error of cubic spline interpolation

For a quasi-uniform mesh of maximum width \(h\) and
\(f\in C^4[a,b]\), the cubic spline interpolant satisfies
\[
\|f-s\|_\infty\le Ch^4\|f^{(4)}\|_\infty,
\]
with derivative errors of order \(h^{4-k}\), \(k=1,2\), under compatible
boundary conditions. Unlike high-degree global polynomial interpolation,
refining the mesh preserves locality and avoids a rapidly growing Lebesgue
constant.

### Smoothing splines

For noisy observations \((x_i,y_i)\), the smoothing spline solves
\[
\min_{f\in H^2}
\sum_{i=1}^n\{y_i-f(x_i)\}^2
+\lambda\int|f''(x)|^2\,\mathrm{d}x.
\]
The representer theorem makes the minimizer a natural cubic spline with knots
at distinct data locations. As \(\lambda\downarrow0\) it approaches
interpolation; as \(\lambda\uparrow\infty\) it approaches a least-squares
line. The effective degrees of freedom are
\(\operatorname{tr}S_\lambda\) for the linear smoother matrix.

### Adaptive piecewise approximation

Knots should concentrate where derivatives are large or regularity is low.
Hierarchical B-splines and wavelets provide multiresolution refinement.
Approximation order alone does not choose a mesh; a posteriori indicators or
penalized model selection determine where extra degrees of freedom are useful.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Joining zero on the left to \(x^2\) on the right at zero gives matching values and first derivatives but second derivatives zero and two.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the right piece by \(x^3\).

\begin{hint}
Compare one more derivative.
\end{hint}

\begin{solution}
First and second derivatives now vanish from both sides. The third derivatives are zero and six, so the join is twice continuously differentiable only.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Atkinson, *An Introduction to Numerical Analysis*, 2nd ed., sections on piecewise interpolation, differentiation and quadrature.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
