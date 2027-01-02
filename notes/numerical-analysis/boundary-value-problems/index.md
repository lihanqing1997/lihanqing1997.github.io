---
layout: note-detail
breadcrumb_child_label_en: "25. Boundary value problems"
breadcrumb_child_label_fr: "25. Problèmes aux limites"
breadcrumb_child_label_zh: "25. 边值问题"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/multistep-methods/"
note_next_url: "/notes/numerical-analysis/finite-difference-methods-pdes/"
note_kind: chapter
note_chapter: 25
---
{% capture lesson %}

**Learning goal.** Solve a two-point boundary problem.
{: .note-learning-goal}

Boundary value problems constrain a solution at more than one point or along a boundary, making them structurally different from initial value problems.

### Boundary value problem

\begin{definition}\label{definition-boundary-value-problem}
A boundary value problem seeks a function satisfying a differential equation on a domain together with boundary conditions. For example, \(-u''(x)=f(x)\) on \([0,1]\), with \(u(0)=u(1)=0\).
\end{definition}

### Shooting method

\begin{definition}\label{definition-shooting-method}
Shooting converts a boundary value problem into an initial value problem with unknown initial slope or parameters. The unknowns are adjusted so the terminal boundary condition is met.
\end{definition}

### Finite difference discretization

\begin{proposition}\label{proposition-finite-difference-discretization}
Replacing derivatives by finite differences turns a linear boundary value problem into a linear algebra problem. For second-order elliptic problems the resulting matrix often has sparse, structured, positive definite form.
\end{proposition}

\begin{proof}\label{proof-of-proposition-finite-difference-discretization}
For \(-u^{(2)}=f\) with fixed Dirichlet data on a uniform mesh the centered stencil gives \(-u_{i-1}+2u_i-u_{i+1}=h^2f_i\). Move known endpoint terms to the right. The interior matrix is tridiagonal, and its quadratic form at \(v\) with zero endpoint extension is \(\sum_i(v_{i+1}-v_i)^2\). This vanishes only for a constant vector with zero boundary, hence only for zero. Symmetry and positive definiteness follow.
\end{proof}

### Collocation

\begin{definition}\label{definition-collocation}
Collocation chooses an approximate function in a finite-dimensional space and enforces the differential equation at selected points. It connects interpolation, residual minimization, and finite element ideas.
\end{definition}

### Well-posedness first

\begin{remark}\label{remark-well-posedness-first}
A discretization can only be expected to converge to the correct object when the continuous boundary value problem is well posed. Boundary layers, nonunique solutions, and incompatible boundary data require special care.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Two-point boundary conditions

A second-order problem
\[
-y''+p(x)y'+q(x)y=f(x),\qquad
y(a)=\alpha,\quad y(b)=\beta
\]
is not an initial-value problem: boundary data constrain both ends, and
existence can fail at eigenvalues of the associated homogeneous operator.

### Shooting

Introduce unknown initial slope \(s=y'(a)\), integrate the IVP, and solve
\[
\Phi(s)=y(b;s)-\beta=0.
\]
Newton shooting also integrates the sensitivity
\[
z'=\partial_yF(x,y)z,\qquad
z(a)=\partial_s y(a;s),
\]
to obtain \(\Phi'(s)\). Shooting is effective for nonstiff, well-conditioned
problems but unstable when growing modes make the endpoint map sensitive.

### Finite differences

On a uniform grid,
\[
-y''(x_i)
\approx-\frac{y_{i-1}-2y_i+y_{i+1}}{h^2}.
\]
For \(-y''+q(x)y=f\) with \(q\ge0\), the resulting tridiagonal matrix is
symmetric positive definite.

\begin{theorem}\label{theorem-finite-differences}
If \(y\in C^4[a,b]\), the
centered finite-difference solution satisfies
\[
\max_i|y(x_i)-y_i|
\le Ch^2\|y^{(4)}\|_\infty
\]
for the coercive Dirichlet problem.
\end{theorem}

\begin{proof}\label{proof-1}
Taylor expansion gives local
truncation error \(O(h^2)\). The discrete operator is an M-matrix and obeys a
maximum-principle inverse bound independent of \(h\). Applying that stability
bound to the error equation yields the result.
\end{proof}

### Enforcing the equation at selected nodes {#collocation-1}

Choose a finite-dimensional trial \(y_h\) and enforce the differential
equation at collocation points. Polynomial collocation at Gaussian or
Lobatto nodes yields high-order implicit Runge--Kutta and spectral BVP methods.
Convergence requires approximation quality plus stability of the collocation
operator; dense polynomial bases should use barycentric or orthogonal
representations.

### Multiple shooting and continuation

Multiple shooting breaks a long interval into subintervals, introduces
separate initial data, and enforces continuity as algebraic constraints. It
reduces exponential sensitivity of single shooting. Parameter continuation
solves a sequence of nearby BVPs and can follow nonlinear branches through
folds using pseudo-arclength constraints.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The solution of \(-u''=2\), \(u(0)=u(1)=0\) is \(x(1-x)\) by integrating twice.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the endpoint values by one and three.

\begin{hint}
Add a homogeneous solution.
\end{hint}

\begin{solution}
The affine correction is \(1+2x\). It has zero second derivative and supplies both prescribed boundary values.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ascher and Petzold, *Computer Methods for Ordinary Differential Equations and Differential-Algebraic Equations*, sections on one-step and multistep methods, stability and boundary conditions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
