---
layout: note-detail
breadcrumb_child_label_en: "5. Discretization, consistency, and convergence"
breadcrumb_child_label_fr: "5. Discrétisation, consistance et convergence"
breadcrumb_child_label_zh: "5. 离散化、一致性与收敛"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/perturbation-theory/"
note_next_url: "/notes/numerical-analysis/polynomial-interpolation/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Infer a convergence order.
{: .note-learning-goal}

Discretization replaces an infinite or continuous object by a finite one. The main question is whether the finite objects return to the original problem as resolution increases.

### Discretization

\begin{definition}\label{definition-discretization}
A discretization is a family of finite problems \(\Phi_h(x_h)=y_h\), indexed by a resolution parameter \(h\downarrow0\), together with restriction and reconstruction maps between the continuous and discrete spaces.
\end{definition}

### Consistency

\begin{definition}\label{definition-consistency}
A discretization is consistent if the exact continuous solution, when inserted into the discrete equations, leaves a residual that tends to zero as \(h\downarrow0\). The rate of this residual is the local truncation order.
\end{definition}

### Stability

\begin{definition}\label{definition-stability}
A discretization is stable if perturbations in the discrete data or residual produce uniformly controlled perturbations in the discrete solution. Stability is a bound on the inverse discrete operator, not a formal Taylor expansion.
\end{definition}

### Lax equivalence principle

\begin{theorem}\label{theorem-lax-equivalence-principle}
For a well-posed linear evolution and a consistent linear scheme in the common-space formulation below, stability on each fixed time interval is equivalent to convergence for all initial data.
\end{theorem}

\begin{proof}\label{proof-of-theorem-lax-equivalence-principle}
The evolution proof below works on each fixed time interval. For smooth initial data sum the one-step defects propagated by the remaining powers. A uniform power bound times \(O(1/h)\) defects of size \(o(h)\) tends to zero. Extend by density using the bound. In reverse, convergence for every datum makes all those powers pointwise bounded, so the uniform boundedness principle applies.
\end{proof}

### Meaning of order

\begin{remark}\label{remark-meaning-of-order}
An order statement such as \(O(h^p)\) describes asymptotic behavior under fixed regularity assumptions. It is not a promise that the visible error decreases at rate \(p\) before the mesh is fine enough or after roundoff dominates.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Continuous and discrete problems

Let \(L:X\to Y\) define \(Lu=f\), and let
\(L_h:X_h\to Y_h\) define
\(L_hu_h=f_h\). Restriction or interpolation maps
\(R_h:X\to X_h\), \(S_h:Y\to Y_h\) compare the levels. The local truncation
error is
\[
\tau_h(u)=L_hR_hu-S_hLu.
\]
Consistency means \(\tau_h(u)\to0\) for sufficiently regular exact solutions.

### Stability converts consistency into convergence

\begin{theorem}\label{theorem-stability-converts-consistency-into-convergence}
Suppose \(L_h\) is invertible
and uniformly stable:
\[
\|L_h^{-1}\|_{Y_h\to X_h}\le C.
\]
If \(L_hu_h=S_hf\) and \(Lu=f\), then
\[
\|u_h-R_hu\|_{X_h}
\le C\|\tau_h(u)\|_{Y_h}.
\]
Thus consistency implies convergence.
\end{theorem}

\begin{proof}\label{proof-1}
Subtract:
\[
L_h(u_h-R_hu)
=S_hf-L_hR_hu=-\tau_h(u).
\]
Applying \(L_h^{-1}\) yields \(u_h-R_hu=-L_h^{-1}\tau_h(u)\). The operator norm inequality gives \(\|u_h-R_hu\|_{X_h}\le C\|\tau_h(u)\|_{Y_h}\). Since \(C\) is independent of \(h\), consistency makes the right side tend to zero.
\end{proof}

This elementary identity is the common skeleton behind finite differences,
finite elements, quadrature, and time stepping. The norms and regularity class
must be stated: a scheme can be stable in one norm and unstable in another.

### Lax equivalence for linear evolution schemes

\begin{theorem}[Lax--Richtmyer, schematic]\label{theorem-lax-richtmyer-schematic}
Let \(S(t)\) be a strongly continuous exact semigroup on a Banach space. For bounded linear steps \(B_h\) with \(h\) in a sequence decreasing to zero suppose that for a dense class of \(x\) the defects \(\|B_h S(jh)x-S((j+1)h)x\|\) are uniformly \(o(h)\) on \(0\le jh\le T\). Then uniform boundedness of \(\|B_h^n\|\) for \(nh\le T\) is equivalent to \(\sup_{nh\le T}\|B_h^n x-S(nh)x\|\to0\) for every \(x\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-lax-richtmyer-schematic}
For \(x\) in the dense class telescope \(B_h^nx-S(nh)x=\sum_{j=0}^{n-1}B_h^{n-1-j}(B_hS(jh)x-S((j+1)h)x)\). A uniform power bound \(M\) gives sup error at most \(MT\,o(h)/h\), tending to zero. Strong continuity and uniform boundedness give \(K=\sup_{0\le t\le T}\|S(t)\|<\infty\).

Replacing any \(x\) by a dense-class \(z\) thus costs at most \((M+K)\|x-z\|\) in the error, proving convergence by approximation. Conversely for each \(x\) convergence bounds \(\|B_h^nx\|\) over all sufficiently small mesh sizes and grid times. The finitely many larger meshes each contribute finitely many operators. Uniform boundedness on the entire Banach space now gives one operator norm bound.
\end{proof}

Pointwise boundedness on a dense class alone is insufficient for the converse. For instance \(T_nx=nx_n\) on \(\ell^2\) converges to zero on every finitely supported sequence while its operator norm is \(n\). Linearity and well-posedness are essential. Nonlinear schemes
need different compactness or monotonicity arguments.

### Order and regularity

A method has consistency order \(p\) if
\(\|\tau_h(u)\|\le C(u)h^p\). Stability then yields global order \(p\), but
only when \(u\) has the derivatives used in the Taylor expansion. Corners,
shocks, layers, and nonsmooth coefficients reduce observed order. A formal
Taylor calculation is not a convergence theorem without stability and
regularity.

### Conservation and monotonicity

For nonlinear conservation laws, weak solutions are nonunique unless an
entropy condition is imposed. Conservative, consistent, monotone schemes
converge to the entropy solution under suitable compactness. Here monotonicity
plays the stabilizing role and supplies discrete maximum principles. This is
one reason discretizations should preserve structural properties rather than
only match derivatives formally.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
When halving the mesh reduces error from 0.04 to 0.01, the observed order is \(\log_2(4)=2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Predict the next error under the same power law.

\begin{hint}
Divide by the same ratio.
\end{hint}

\begin{solution}
The prediction is \(0.01/4=0.0025\). It assumes the leading error term still dominates.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Atkinson, *An Introduction to Numerical Analysis*, 2nd ed., treatment of interpolation and error formulas.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
