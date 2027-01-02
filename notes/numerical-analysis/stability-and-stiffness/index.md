---
layout: note-detail
breadcrumb_child_label_en: "23. Stability and stiffness"
breadcrumb_child_label_fr: "23. Stabilité et raideur"
breadcrumb_child_label_zh: "23. 稳定性与刚性"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/initial-value-problems-odes/"
note_next_url: "/notes/numerical-analysis/multistep-methods/"
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

**Learning goal.** Check absolute stability on a stiff mode.
{: .note-learning-goal}

Stability for time-stepping methods is about how numerical errors propagate along a computed trajectory.

### Test equation

\begin{definition}\label{definition-test-equation}
The scalar test equation \(\mathrm{d}y/\mathrm{d}t=\lambda y\) is used to study linear stability. A method produces \(y_{n+1}=R(h\lambda)y_n\), where \(R\) is the stability function.
\end{definition}

### Absolute stability region

\begin{definition}\label{definition-absolute-stability-region}
The absolute stability region is \(\{z\in\mathbb C: |R(z)|\le1\}\). For decaying modes with \(\operatorname{Re}\lambda\lt0\), the product \(h\lambda\) should lie in this region.
\end{definition}

### Stiffness

\begin{definition}\label{definition-stiffness}
A problem is stiff when stability forces explicit methods to take much smaller steps than accuracy alone would require. Stiffness is therefore a relation among the equation, the method, and the desired accuracy.
\end{definition}

### A-stability

\begin{theorem}\label{theorem-a-stability}
A method is A-stable if its stability region contains the entire left half-plane. Backward Euler is A-stable; no consistent explicit Runge-Kutta method is A-stable.
\end{theorem}

\begin{proof}
For \(z=h\lambda\) backward Euler gives multiplier \(1/(1-z)\). If \(\operatorname{Re}z\le0\) then \(|1-z|\ge1\), proving the bound. In an explicit Runge–Kutta scheme each successive stage on the scalar test problem is polynomial in \(z\) after scaling by the starting value. The update is therefore polynomial and consistency gives linear coefficient one. A nonconstant polynomial is unbounded along the negative real axis.
\end{proof}

### Implicit cost

\begin{remark}\label{remark-implicit-cost}
Implicit methods improve stability by requiring nonlinear or linear solves at each step. The practical method is therefore a coupled object: time discretization plus equation solver plus error controller.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Absolute stability

Apply a one-step method to \(y'=\lambda y\), \(z=h\lambda\):
\[
y_{n+1}=R(z)y_n.
\]
The absolute-stability region is
\[
\mathcal S=\{z\in\mathbb C:|R(z)|\le1\}.
\]
Explicit Euler has \(R(z)=1+z\), so on the negative real axis it requires
\(-2\le h\lambda\le0\). Implicit Euler has
\(R(z)=(1-z)^{-1}\), containing the entire left half-plane.

### A-stability and L-stability

\begin{definition}\label{definition-a-stability-and-l-stability}
A method is A-stable if
\(\{z:\operatorname{Re}z\le0\}\subset\mathcal S\). It is L-stable if it is
A-stable and \(R(z)\to0\) as \(z\to\infty\) in the left half-plane.
\end{definition}

Trapezoidal rule has
\[
R(z)=\frac{1+z/2}{1-z/2}
\]
and is A-stable but not L-stable: \(R(z)\to-1\), so very stiff modes can
oscillate numerically instead of being damped. Implicit Euler is L-stable.

### When stability limits the step size {#stiffness-1}

A problem is stiff when stability, rather than accuracy of the slow
components, forces an explicit method to take tiny steps. In a system
\(y'=Ay\) with eigenvalues spanning very different negative scales, the
stiffness ratio is often approximated by
\[
\frac{\max|\operatorname{Re}\lambda_i|}
{\min|\operatorname{Re}\lambda_i|}.
\]
This is heuristic for nonnormal or nonlinear systems; transient growth and
Jacobian variation also matter.

### Dahlquist barriers

\begin{theorem}[second Dahlquist barrier]\label{theorem-second-dahlquist-barrier}
For consistent linear multistep methods with real coefficients and coprime defining polynomials, no explicit method is A-stable and an A-stable method has order at most two.
\end{theorem}

\begin{proof}
Write \(\rho(\zeta)-z\sigma(\zeta)\) for the characteristic polynomial on the scalar test equation. In an explicit method its leading coefficient is independent of \(z\) and some lower coefficient grows without bound as \(z\) tends to minus infinity. If all roots stayed in the closed unit disk, Vieta would bound every normalized coefficient by a binomial coefficient. This proves the explicit obstruction.

Suppose now the method is A-stable and has order at least three. The rational function \(R=\rho/\sigma\) has positive real part on \(|\zeta|>1\). Indeed a value with negative real part contradicts the root condition for that test parameter. A pole or a purely imaginary value there would also produce negative real parts nearby by the open mapping theorem, using the reciprocal at a pole. This also applies at infinity in its local coordinate. Consistency and coprimality give \(\sigma(1)\ne0\). The order conditions yield \(R(e^z)=z+O(z^4)\).

The transform \(g(w)=R((1+w)/(1-w))\) maps the right half-plane holomorphically into itself, with a removable value at \(w=1\). For small real \(x>0\), \(g(x)=2x+2x^3/3+O(x^4)\) by expanding the logarithm. For \(0<t<x\) the half-plane Schwarz lemma gives
\[
\left|\frac{g(x)-g(t)}{g(x)+g(t)}\right|\le\frac{x-t}{x+t}.
\]
This follows by conjugating source and target by the half-plane to disk maps sending \(t\) and \(g(t)\) to zero. Both images \(g(x),g(t)\) are positive real, so cross multiplication gives \(g(x)/x\le g(t)/t\). Let \(t\downarrow0\). The resulting upper bound two contradicts the positive cubic term. Hence order at least three is impossible.
\end{proof}

This impossibility motivates implicit Runge--Kutta methods, whose Gauss
families are A-stable of arbitrarily high order, and BDF methods, which trade
order for large stiff-stability sectors.

### Contractivity and algebraic stability

For nonlinear dissipative systems satisfying
\[
\langle f(t,y)-f(t,z),y-z\rangle\le0,
\]
B-stable methods preserve nonexpansiveness:
\(\|y_{n+1}-z_{n+1}\|\le\|y_n-z_n\|\).
Algebraically stable implicit Runge--Kutta methods have this property. Scalar
absolute stability alone does not guarantee nonlinear contractivity.

### Solving implicit stages

Implicit methods require nonlinear solves at each step. Newton tolerances
should be tight enough that algebraic error stays below time-discretization
error. Reusing Jacobians and factorizations reduces cost; inexact Newton--Krylov
methods scale to large semidiscrete PDE systems. A nominally stable integrator
can fail if stage equations are solved inaccurately.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(y'=-100y\) with step 0.03, explicit Euler multiplies by \(-2\), amplifying an exact decaying mode.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the backward Euler multiplier.

\begin{hint}
Solve for the new value.
\end{hint}

\begin{solution}
The equation is \(y_{k+1}=y_k-3y_{k+1}\). Thus the multiplier is \(1/4\), giving decay.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ascher and Petzold, *Computer Methods for Ordinary Differential Equations and Differential-Algebraic Equations*, sections on one-step and multistep methods, stability and boundary conditions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
