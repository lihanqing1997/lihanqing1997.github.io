---
layout: note-detail
breadcrumb_child_label_en: "24. Multistep methods"
breadcrumb_child_label_fr: "24. Méthodes multipas"
breadcrumb_child_label_zh: "24. 多步方法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/stability-and-stiffness/"
note_next_url: "/notes/numerical-analysis/boundary-value-problems/"
note_kind: chapter
note_chapter: 24
---
{% capture lesson %}

**Learning goal.** Check the root condition.
{: .note-learning-goal}

Multistep methods reuse previous values and slopes. They are efficient, but their stability theory has an additional root condition.

### Linear multistep method

\begin{definition}\label{definition-linear-multistep-method}
A linear multistep method has the form \(\sum_{j=0}^k \alpha_j y_{n+j}=h\sum_{j=0}^k\beta_j f(t_{n+j},y_{n+j})\). It is explicit if \(\beta_k=0\) and implicit otherwise.
\end{definition}

### Consistency

\begin{definition}\label{definition-consistency}
Consistency requires the method to reproduce constant solutions and first derivatives correctly. In coefficient form this imposes \(\rho(1)=0\) and \(\rho'(1)=\sigma(1)\), where \(\rho,\sigma\) are the characteristic polynomials.
\end{definition}

### Zero-stability

\begin{theorem}\label{theorem-zero-stability}
A linear multistep method is zero-stable exactly when every root of \(\rho\) lies in the closed unit disk and roots on the unit circle are simple. This prevents parasitic modes from growing when \(h\to0\).
\end{theorem}

\begin{proof}
Store the last \(k\) perturbations as a vector. With zero right side each step multiplies by the companion matrix of \(\rho\). The root condition proved below is exactly boundedness of its powers. The same bound controls the response to each additive defect by propagating it with the remaining powers and summing.
\end{proof}

### Dahlquist equivalence

\begin{theorem}\label{theorem-dahlquist-equivalence}
For fixed-coefficient linear multistep methods on smooth Lipschitz initial-value problems with arbitrary consistent starts, consistency plus zero-stability is equivalent to convergence on fixed time intervals. This is the ODE analogue of the consistency-stability-convergence pattern.
\end{theorem}

\begin{proof}
For sufficiency use the detailed recurrence argument below. For necessity the zero equation with arbitrary vanishing perturbations of starting values forces zero-stability as proved there. Convergence on the constant solution one implies \(\rho(1)=0\) by taking limits in the first step. For the exact solution \(y(t)=t\) the step defect is \(h[\rho'(1)-\sigma(1)]\). Sum the error recurrence over \(N\) steps with \(Nh\to T>0\). Since \(\rho(1)=0\) all interior coefficients cancel, leaving finitely many endpoint errors tending to zero. Hence \(T[\rho'(1)-\sigma(1)]=0\). These two identities are consistency.
\end{proof}

### Adams and BDF families

\begin{remark}\label{remark-adams-and-bdf-families}
Adams methods are built from polynomial interpolation of the right-hand side. Backward differentiation formulas approximate \(\mathrm{d}y/\mathrm{d}t\) using backward differences and are important for stiff equations.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Linear multistep form

A \(k\)-step method is
\[
\sum_{j=0}^k\alpha_jy_{n+j}
=h\sum_{j=0}^k\beta_jf_{n+j}.
\]
Define characteristic polynomials
\[
\rho(\zeta)=\sum_{j=0}^k\alpha_j\zeta^j,
\qquad
\sigma(\zeta)=\sum_{j=0}^k\beta_j\zeta^j.
\]
Consistency requires
\[
\rho(1)=0,\qquad \rho'(1)=\sigma(1).
\]

### Zero stability

\begin{theorem}[root condition]\label{theorem-root-condition}
A linear
multistep method is zero stable if and only if every root of \(\rho\) lies in
\(|\zeta|\le1\), and every root on the unit circle is simple.
\end{theorem}

\begin{proof}
Divide by the nonzero leading coefficient and use the companion matrix of the homogeneous recurrence. Its characteristic and minimal polynomials both equal the monic version of \(\rho\) since a companion matrix has a cyclic vector. Thus each distinct root has one Jordan block of the full multiplicity.

Inside the disk its powers decay despite polynomial factors, with a nilpotent block eventually zero. A root outside the disk grows exponentially. On the unit circle a size-two or larger block has an entry growing linearly, whereas a simple block stays bounded. This gives both directions of power boundedness, equivalent to uniform propagation of starting perturbations as the time step shrinks.
\end{proof}

The homogeneous perturbation recurrence has modes
\(n^\ell\zeta^n\). Roots outside the unit disc grow exponentially; repeated
unit-modulus roots grow polynomially. The root condition is exactly uniform
boundedness over a fixed time interval as \(h\to0\).

\begin{theorem}[Dahlquist equivalence]\label{theorem-dahlquist-equivalence-2}
A
consistent linear multistep method is convergent if and only if it is zero
stable.
\end{theorem}

\begin{proof}
Let \(e_i\) be the numerical error and let the local residuals have norm at most \(h\eta(h)\) with \(\eta(h)\to0\) by consistency. Subtract the exact and numerical recurrences. Each step advances the vector of the last \(k\) errors by the companion matrix plus a last component bounded by \(Ch(\eta(h)+\sum_{i=j}^{j+k}\|e_i\|)\) by the Lipschitz assumption. Iterating and using the power bound counts each error at most \(k+1\) times. For \(nh\le T\) this gives \(\|e_n\|\le C_T(E_0+\eta(h))+C_T h\sum_{i=k}^n\|e_i\|\) with \(E_0\) the largest starting error.

Absorb the last term for small \(h\). Induction bounds the rest by \(2C_T(E_0+\eta(h))(1+2C_T h)^n\), which tends to zero with consistent starts. For an implicit method the current step exists uniquely for small \(h\) by contraction of the right side in the newest value. Conversely if powers are unbounded choose indices \(n_j\) and unit vectors \(v_j\) with \(\|C^{n_j}v_j\|\to\infty\). Use the zero differential equation with initial vector \(v_j/\|C^{n_j}v_j\|\) and step \(T/(n_j+k)\). The starts tend to zero but a later error vector has norm one, contradicting convergence.
\end{proof}

The proof writes the global error recurrence as the stable propagation of
local truncation errors. Necessity follows by applying convergence to perturbed
starting values and the zero differential equation.

### Derivative interpolation and backward differences {#adams-and-bdf-families-1}

Adams--Bashforth methods integrate an interpolant through past derivative
values and are explicit. Adams--Moulton includes the new derivative and is
implicit. Backward differentiation formulas differentiate an interpolant
through solution values:
\[
\sum_{j=0}^k\alpha_jy_{n+j}=h f_{n+k}.
\]
BDF orders one and two are A-stable; orders three through six have large
stability sectors; BDF is not zero stable above order six.

### Starting and variable steps

A \(k\)-step method needs \(k-1\) starting values, usually from a Runge--Kutta
method of comparable order. Low-order starts can pollute global accuracy.
Variable step sizes change coefficients and invalidate fixed-step root
analysis; practical solvers control step ratios and use Nordsieck vectors to
represent scaled derivatives consistently.

### Predictor--corrector and error control

An explicit Adams predictor can initialize an implicit Adams--Moulton
corrector. Their difference estimates local error, but repeated correction is
not equivalent to solving the implicit equation exactly unless converged.
Modern variable-order solvers select both step and order based on estimated
work per accuracy.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The recurrence \(y_{k+2}-y_k=0\) has simple roots \(1,-1\). Errors can alternate but remain bounded.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace its polynomial by \((z-1)^2\).

\begin{hint}
Look for a linearly growing solution.
\end{hint}

\begin{solution}
The second difference of \(y_k=k\) is zero. The repeated unit root permits unbounded growth, violating zero stability.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ascher and Petzold, *Computer Methods for Ordinary Differential Equations and Differential-Algebraic Equations*, sections on one-step and multistep methods, stability and boundary conditions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
