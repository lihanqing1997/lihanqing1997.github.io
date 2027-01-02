---
layout: note-detail
breadcrumb_child_label_en: "26. Finite difference methods for PDEs"
breadcrumb_child_label_fr: "26. Méthodes de différences finies pour EDP"
breadcrumb_child_label_zh: "26. 偏微分方程的有限差分方法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/boundary-value-problems/"
note_next_url: "/notes/numerical-analysis/finite-element-methods/"
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

**Learning goal.** Test a difference stencil.
{: .note-learning-goal}

Finite difference methods approximate partial derivatives on grids. Their analysis combines Taylor expansion, stability, and discrete operator theory.

### Finite difference operator

\begin{definition}\label{definition-finite-difference-operator}
A finite difference operator replaces derivatives by differences of nearby grid values. For example, the centered second difference \((u_{i-1}-2u_i+u_{i+1})/h^2\) approximates \(\partial^2 u/\partial x^2\).
\end{definition}

### Elliptic model problem

\begin{proposition}\label{proposition-elliptic-model-problem}
The standard finite difference discretization of the Dirichlet Poisson problem produces a sparse linear system whose matrix is a discrete Laplacian. Maximum principles and energy estimates give stability.
\end{proposition}

\begin{proof}\label{proof-of-proposition-elliptic-model-problem}
In a rectangular grid each second derivative contributes a diagonal term and two neighbors along its axis. Thus the negative Laplacian in \(d\) dimensions has at most \(2d+1\) entries per row. With zero boundary extension its quadratic form is a sum over grid edges of squared differences divided by the corresponding squared spacings. A vector of zero energy is constant on each component connected to the boundary, hence zero under Dirichlet data.
\end{proof}

### Heat equation stability

\begin{theorem}\label{theorem-heat-equation-stability}
For the explicit heat scheme, stability requires a parabolic step restriction of the form \(\Delta t\le C h^2\). Implicit schemes relax this restriction but require linear solves.
\end{theorem}

\begin{proof}\label{proof-of-theorem-heat-equation-stability}
For \(u_t=\kappa u_{xx}\) with centered differences and forward Euler, a Fourier mode of angle \(\theta\) has multiplier \(1-4r\sin^2(\theta/2)\), where \(r=\kappa\Delta t/h^2\). Absolute value at most one for all modes requires and suffices that \(0\le r\le1/2\) on a periodic grid admitting the alternating mode. At these values the physical stencil is also a convex average. Backward Euler has multiplier \(1/(1+4r\sin^2(\theta/2))\), bounded for every \(r\ge0\), and requires solving a coupled system.
\end{proof}

### Hyperbolic CFL condition

\begin{theorem}\label{theorem-hyperbolic-cfl-condition}
For a convergent explicit local scheme for wave or transport equations, the limiting numerical domain of dependence must contain the physical one. Otherwise convergence fails even if the formal truncation error is small.
\end{theorem}

\begin{proof}\label{proof-of-theorem-hyperbolic-cfl-condition}
For \(u_t+a u_x=0\) the solution at \((x,T)\) equals the initial value at \(x-aT\). A fixed explicit stencil reaching at most \(m\) neighbors per step sees initial points only within \(m h T/\Delta t\) of \(x\) after \(T/\Delta t\) steps. If the limiting radius is strictly below \(|a|T\) along a subsequence, choose two smooth initial functions agreeing on the numerical interval but differing near the physical foot. The computed values agree but the exact ones differ, contradicting convergence for both. For waves both characteristic feet must be included by the same argument.
\end{proof}

### Discrete conservation

\begin{remark}\label{remark-discrete-conservation}
For conservation laws, the discretization should respect flux balance and entropy conditions. Smooth Taylor analysis alone does not capture shocks or weak solutions.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Elliptic finite differences

For \(-\Delta u=f\) on a rectangular grid, the five-point stencil is
\[
-\Delta_hu_{ij}
=\frac{4u_{ij}-u_{i+1,j}-u_{i-1,j}-u_{i,j+1}-u_{i,j-1}}{h^2}.
\]
Taylor expansion gives second-order consistency for \(u\in C^4\). The matrix is
symmetric positive definite under Dirichlet conditions and an M-matrix, giving
a discrete maximum principle.

\begin{theorem}\label{theorem-elliptic-finite-differences}
On a rectangle with smooth
solution and Dirichlet data,
\[
\|u_h-R_hu\|_\infty\le Ch^2\|u\|_{C^4}.
\]
\end{theorem}

\begin{proof}\label{proof-1}
The error solves
\(-\Delta_he=\tau_h\), with \(\|\tau_h\|_\infty=O(h^2)\). A discrete barrier
such as \(x(L-x)+y(H-y)\) and the maximum principle bounds
\(\|(-\Delta_h)^{-1}\|_{\infty\to\infty}\) independently of \(h\). Apply it to
the error equation.
\end{proof}

### Heat equation and the CFL condition

Forward Euler with centered space differences gives
\[
u_j^{n+1}
=u_j^n+\mu(u_{j-1}^n-2u_j^n+u_{j+1}^n),
\qquad \mu=\frac{\Delta t}{h^2}.
\]
Fourier mode \(e^{ij\xi}\) has amplification
\[
G(\xi)=1-4\mu\sin^2(\xi/2).
\]
Stability requires \(|G(\xi)|\le1\) for all \(\xi\), hence
\[
0\le\mu\le\frac12.
\]
This parabolic CFL restriction makes explicit time steps scale like \(h^2\).
Backward Euler is unconditionally stable; Crank--Nicolson is A-stable but can
retain oscillatory stiff modes.

### Advection and numerical diffusion

For \(u_t+au_x=0\), \(a>0\), upwind discretization is
\[
u_j^{n+1}=u_j^n-\nu(u_j^n-u_{j-1}^n),
\qquad \nu=a\Delta t/h.
\]
It is stable and monotone for \(0\le\nu\le1\). Its modified equation is
\[
u_t+au_x
=\frac{ah}{2}(1-\nu)u_{xx}+O(h^2),
\]
revealing artificial diffusion. Centered explicit Euler has no damping and is
unstable for pure advection.

### Von Neumann analysis and its limits

Fourier analysis exactly diagnoses constant-coefficient periodic linear
schemes in \(L_2\). Variable coefficients, boundaries, nonlinearities, and
nonnormal matrices require energy estimates, matrix stability, or monotonicity.
A favorable amplification factor on the infinite grid is not by itself a
boundary-stability theorem.

### Conservation laws

A conservative update has
\[
u_j^{n+1}
=u_j^n-\frac{\Delta t}{h}
\{\widehat f_{j+1/2}-\widehat f_{j-1/2}\}.
\]
Fluxes cancel when summed, preserving total mass up to boundary terms.
Godunov's theorem says a linear monotone scheme cannot exceed first order.
High-resolution methods use nonlinear limiters to obtain higher accuracy away
from shocks while preserving entropy-compatible nonoscillatory behavior.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(u(x)=x^2\) the centered second difference divided by \(h^2\) equals two exactly after cancellation.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Evaluate it for \(x^4\) at zero.

\begin{hint}
Insert \(\pm h\).
\end{hint}

\begin{solution}
The numerator is \(2h^4\). Division gives \(2h^2\) instead of the exact zero, exhibiting second-order error.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- LeVeque, *Finite Difference Methods for Ordinary and Partial Differential Equations*, Chapter 1 on finite-difference approximations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
