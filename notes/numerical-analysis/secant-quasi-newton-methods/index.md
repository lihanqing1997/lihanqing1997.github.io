---
layout: note-detail
breadcrumb_child_label_en: "21. Secant and quasi-Newton methods"
breadcrumb_child_label_fr: "21. Méthodes sécantes et quasi-Newton"
breadcrumb_child_label_zh: "21. 割线与拟牛顿方法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/newtons-method-equations/"
note_next_url: "/notes/numerical-analysis/initial-value-problems-odes/"
note_kind: chapter
note_chapter: 21
---
{% capture lesson %}

**Learning goal.** Compute a secant step.
{: .note-learning-goal}

Secant and quasi-Newton methods approximate derivative information when exact Jacobians are expensive, noisy, or unavailable.

### Secant method

\begin{definition}\label{definition-secant-method}
For scalar root finding, the secant method replaces \(f'(x_k)\) by the slope through \(x_{k-1}\) and \(x_k\). It uses two previous points and avoids explicit derivative evaluation.
\end{definition}

### Order of secant convergence

\begin{theorem}\label{theorem-order-of-secant-convergence}
For a \(C^2\) scalar function at a simple root with nonzero second derivative, the secant method from two distinct sufficiently close initial points either terminates or converges superlinearly with order \((1+\sqrt5)/2\). It is slower than Newton per iteration but often cheaper per step.
\end{theorem}

\begin{proof}\label{proof-of-theorem-order-of-secant-convergence}
Write \(e_j=x_j-x^*\). Divide the secant formula by the first divided difference to get
\[
e_{j+1}=e_j e_{j-1}\frac{f[x_j,x_{j-1},x^*]}{f[x_j,x_{j-1}]}.
\]
This follows by subtracting the two slopes from the common endpoint \(x_j\). The denominator stays away from zero near the simple root and the numerator is bounded by \(\sup|f^{(2)}|/2\) by repeated Rolle. Thus \(|e_{j+1}|\le C|e_je_{j-1}|\). Choose a starting radius with \(Cr<1\). The errors decrease geometrically unless the root is reached. Consecutive distinct points remain distinct since a zero step would require a zero function value.

For a nonterminating sequence let \(\phi=(1+\sqrt5)/2\) and \(a_j=\log|e_j|-\phi\log|e_{j-1}|\). Since \(\phi-1=1/\phi\) the recurrence gives
\[
a_{j+1}=-a_j/\phi+\log|f^{(2)}(x^*)/(2f'(x^*))|+o(1).
\]
Subtract the constant fixed point. The remaining coefficient has magnitude below one, so geometric summation sends the initial term and any vanishing forcing to zero. Thus \(|e_{j+1}|/|e_j|^\phi\) tends to a positive finite limit. If the second derivative is zero this last conclusion need not hold.
\end{proof}

### Quasi-Newton equation

\begin{definition}\label{definition-quasi-newton-equation}
For systems, a quasi-Newton matrix \(B_k\) approximates the Jacobian and is updated to satisfy the secant equation \(B_{k+1}s_k=y_k\), where \(s_k=x_{k+1}-x_k\) and \(y_k=F(x_{k+1})-F(x_k)\).
\end{definition}

### Broyden methods

\begin{proposition}\label{proposition-broyden-methods}
Broyden updates choose a low-rank correction satisfying the secant equation while changing the current Jacobian approximation as little as possible in a chosen norm. They are useful for large nonlinear systems.
\end{proposition}

\begin{proof}\label{proof-of-proposition-broyden-methods}
In the Frobenius norm and for \(s\ne0\) put \(r=y-Bs\). The correction \(E_0=rs^\top/(s^\top s)\) has rank at most one and gives \(E_0s=r\). Any other correction is \(E_0+H\) with \(Hs=0\). Its cross inner product with \(E_0\) is \(r^\top Hs/(s^\top s)=0\), so the squared norm increases by \(\|H\|_F^2\). This is the good Broyden formula.
\end{proof}

### Derivative-free boundary

\begin{remark}\label{remark-derivative-free-boundary}
Derivative-free methods are not automatically more robust. They trade derivative cost for interpolation, sampling, or finite-difference error, so conditioning and noise still decide what accuracy is realistic.
\end{remark}

<!-- rigorous-expansion-2026 -->

### The scalar secant method

Replacing \(f'(x_k)\) by a divided difference gives
\[
x_{k+1}
=x_k-f(x_k)
\frac{x_k-x_{k-1}}{f(x_k)-f(x_{k-1})}.
\]
It uses one new function evaluation per step and no derivative.

\begin{theorem}\label{theorem-the-scalar-secant-method}
If \(f\in C^2\) near a simple
root \(x^*\), \(f'(x^*)\ne0\), and the starting points are sufficiently close,
then the secant method has order
\[
\varphi=\frac{1+\sqrt5}{2}.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Divided-difference error analysis
gives asymptotically
\[
e_{k+1}
=C e_ke_{k-1}+o(e_ke_{k-1}),
\qquad
C=\frac{f''(x^*)}{2f'(x^*)}.
\]
If \(|e_{k+1}|\asymp|e_k|^p\), consistency with
\(|e_ke_{k-1}|\) and
\(|e_k|\asymp|e_{k-1}|^p\) requires
\(p=1+1/p\), hence \(p=\varphi\).
\end{proof}

### Broyden updates

For systems, maintain an approximate Jacobian \(B_k\). With
\[
s_k=x_{k+1}-x_k,\qquad y_k=F(x_{k+1})-F(x_k),
\]
the secant condition is \(B_{k+1}s_k=y_k\). The good Broyden update
\[
B_{k+1}
=B_k+\frac{(y_k-B_ks_k)s_k^\top}{s_k^\top s_k}
\]
is the smallest Frobenius-norm change satisfying that condition.

\begin{proof}[Proof of minimal change.]\label{proof-2}
Write
\(\Delta=B_{k+1}-B_k\). The constraint is
\(\Delta s=r=y-B_ks\). Among all matrices with \(\Delta s=r\), orthogonal
projection in Frobenius inner product gives
\(\Delta=rs^\top/(s^\top s)\); every other feasible change adds a matrix
annihilating \(s\) and orthogonal to this rank-one update.
\end{proof}

### Inverse updates and Sherman--Morrison

Updating an inverse approximation \(H_k\approx F'(x_k)^{-1}\) avoids a new
factorization. Rank-one formulas cost \(O(n^2)\), but accumulated roundoff and
poor curvature can make \(H_k\) unreliable. Periodic refactorization or
preconditioned Krylov solves can be more robust in large problems.

### Superlinear convergence

\begin{theorem}[Dennis--Moré criterion, schematic]\label{theorem-dennis-more-criterion-schematic}
Let \(F\) be continuously differentiable near its root \(x^*\), let \(x_k\to x^*\) with full steps \(B_k s_k=-F(x_k)\), and assume nonsingular
\(J^*=F'(x^*)\). A quasi-Newton iteration is superlinear if
\[
\frac{\|(B_k-J^*)s_k\|}{\|s_k\|}\to0
\]
and the approximate Jacobians remain uniformly nonsingular.
\end{theorem}

\begin{proof}\label{proof-of-theorem-dennis-more-criterion-schematic}
Put \(e_k=x_k-x^*\). Uniform boundedness of \(B_k^{-1}\) and \(F(x_k)=J^*e_k+o(\|e_k\|)\) give \(s_k=O(\|e_k\|)\). Then \(J^*e_{k+1}=J^*e_k-F(x_k)+(J^*-B_k)s_k=o(\|e_k\|)\) by the directional bound. Multiplication by the fixed inverse gives the ratio limit, unless iteration has already reached the root.
\end{proof}

The criterion asks for accuracy only along actual steps, not convergence of
the entire matrix \(B_k\). Broyden updates can accumulate enough directional
information to satisfy it.

### Relation to optimization

BFGS and SR1 are quasi-Newton updates for Hessians of scalar objectives and
exploit symmetry and curvature; general Broyden updates solve vector equations
without those properties. Their detailed global convergence belongs to the
[optimization note](/notes/optimization/quasi-newton-secant-methods/);
here the common structure is secant approximation of a derivative operator.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(f(x)=x^2-2\) the chord through inputs 1 and 2 has slope three. Its zero is \(1+1/3=4/3\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What breaks for inputs \(-1,1\)?

\begin{hint}
Compare the function values.
\end{hint}

\begin{solution}
Both are \(-1\). The chord is horizontal, so the secant denominator vanishes and it has no root.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Sauer, *Numerical Analysis*, Chapter 1 on solving equations and convergence of iterations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
