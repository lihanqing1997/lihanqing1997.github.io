---
layout: note-detail
breadcrumb_child_label_en: "1. Numerical problems, algorithms, and error"
breadcrumb_child_label_fr: "1. Problèmes numériques, algorithmes et erreur"
breadcrumb_child_label_zh: "1. 数值问题、算法与误差"
note_back_url: "/notes/numerical-analysis/"
note_next_url: "/notes/numerical-analysis/floating-point-arithmetic/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Compare absolute and relative error.
{: .note-learning-goal}

Numerical analysis begins by separating the mathematical problem, the algorithm used to approximate it, and the several notions of error by which the approximation is judged.

### Numerical problem

\begin{definition}\label{definition-numerical-problem}
A numerical problem is a map \(\Phi:X\to Y\) between normed spaces, together with a class of admissible data \(x\in X\). An algorithm replaces \(\Phi(x)\) by a computable object \(A(x)\), often after discretizing \(X\), \(Y\), or both.
\end{definition}

### Forward error and residual

\begin{definition}\label{definition-forward-error-and-residual}
The forward error is \(\|A(x)-\Phi(x)\|_Y\). If the target is characterized by an equation \(F(y,x)=0\), the residual is \(\|F(A(x),x)\|\). A small residual is meaningful only when the equation is well conditioned.
\end{definition}

### Backward error

\begin{definition}\label{definition-backward-error}
The backward error of an approximation \(\widehat y\) is the smallest perturbation of the data for which \(\widehat y\) is exact: \(\inf\{\|\Delta x\|: \Phi(x+\Delta x)=\widehat y\}\). Backward error is often the cleanest way to express algorithmic stability.
\end{definition}

### Error decomposition

\begin{proposition}\label{proposition-error-decomposition}
In a finite computation the total error is usually decomposed as approximation error plus propagated rounding error. For a discretization parameter \(h\) and floating-point unit roundoff \(u\), one often obtains a bound of the form \(C_1h^p+C_2u h^{-q}\), which explains why simply making \(h\) smaller can eventually make the answer worse.
\end{proposition}

<span id="proof-by-comparison"></span>

\begin{proof}
Write \(y\) for the true answer, \(y_h\) for the exact discrete one and \(\widehat y_h\) for its computed value. If the errors of approximation and computation are bounded by \(C_1h^p\) and \(C_2u h^{-q}\) respectively, insert \(y_h\) and use the triangle inequality. With positive constants and exponents the derivative of this upper bound has the sign of \(pC_1h^{p+q}-qC_2u\). The minimizing scale is \((qC_2u/(pC_1))^{1/(p+q)}\). It minimizes the guarantee, while actual rounding errors can vary from step to step.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Problems, data, and algorithms

A numerical problem is a map \(F:\mathcal X\to\mathcal Y\) between normed
data and solution spaces. An algorithm implemented in finite arithmetic
produces \(\widehat y=A(x)\), which may differ from \(F(x)\) through
discretization, iteration truncation, measurement error, and rounding. These
sources should be separated before an error bound is interpreted.

\begin{definition}\label{definition-problems-data-and-algorithms}
The absolute and relative
forward errors are
\[
\|\widehat y-F(x)\|,
\qquad
\frac{\|\widehat y-F(x)\|}{\|F(x)\|},
\]
when \(F(x)\ne0\). A backward error is
\[
\eta(x,\widehat y)
=\inf\{\|\delta x\|:\widehat y=F(x+\delta x)\},
\]
with a relative version obtained by dividing by \(\|x\|\).
\end{definition}

Forward error asks whether the answer is close. Backward error asks whether
the computed answer is exact for nearby data. The latter is often easier to
prove because it follows the algebra performed by the algorithm.

### Well-posedness and conditioning

\begin{definition}\label{definition-well-posedness-and-conditioning}
A problem is well posed at
\(x\) if a solution exists, is locally unique, and depends continuously on the
data. If \(F\) is Fréchet differentiable, its absolute local condition number is
\[
\kappa_{\mathrm{abs}}(x)=\|\mathrm DF(x)\|,
\]
and its normwise relative condition number is
\[
\kappa_{\mathrm{rel}}(x)
=\frac{\|x\|}{\|F(x)\|}\|\mathrm DF(x)\|.
\]
\end{definition}

\begin{proposition}[first-order error principle]\label{proposition-first-order-error-principle}
If \(\widehat y=F(x+\delta x)\), \(F\) is differentiable at \(x\), and
\(\delta x\to0\), then
\[
\frac{\|\widehat y-F(x)\|}{\|F(x)\|}
\le
\kappa_{\mathrm{rel}}(x)
\frac{\|\delta x\|}{\|x\|}
+o\!\left(\frac{\|\delta x\|}{\|x\|}\right).
\]
\end{proposition}

\begin{proof}
Fréchet differentiability gives
\[
F(x+\delta x)-F(x)
=\mathrm DF(x)[\delta x]+o(\|\delta x\|).
\]
Take norms and insert
\(\|\delta x\|=(\|\delta x\|/\|x\|)\|x\|\).
\end{proof}

### Residuals and error estimators

If a problem is written \(G(y)=0\), the residual is \(r=G(\widehat y)\).
A small residual implies a small solution error only when the inverse problem
is conditioned. If \(\mathrm DG(y^*)\) is invertible,
\[
\widehat y-y^*
=\mathrm DG(y^*)^{-1}r+o(\|r\|).
\]
For \(Ax=b\), \(r=b-A\widehat x\) and
\[
\frac{\|\widehat x-x\|}{\|x\|}
\le\kappa(A)\frac{\|r\|}{\|b\|}
\]
under compatible norms. A tiny residual can coexist with a large error when
\(A\) is ill conditioned.

### A priori and a posteriori bounds

An a priori estimate depends on regularity and algorithm parameters before
computation, such as
\(\|u-u_h\|\le Ch^p\|u\|_{H^{p+1}}\). An a posteriori estimate uses the
computed object, typically residuals and local indicators. Adaptive methods
need a posteriori estimates that are both *reliable*
\(\|e\|\le C_{\mathrm rel}\eta\) and *efficient*
\(\eta\le C_{\mathrm eff}(\|e\|+\text{oscillation})\).

### Cost and accuracy

Complexity should state an accuracy target and a computational model. Dense
Gaussian elimination costs \(O(n^3)\) operations but only \(O(n^2)\) storage;
an iterative method may cost \(O(\operatorname{nnz}(A))\) per step but require
a condition-dependent number of steps. Bit complexity also counts precision,
which may need to grow as conditioning worsens. Operation counts without
stability and accuracy are incomplete comparisons.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Approximating 0.002 by 0.0021 gives absolute error 0.0001 and relative error 0.05.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Scale both values by 100. What changes?

\begin{hint}
Track both numerator and denominator.
\end{hint}

\begin{solution}
Absolute error becomes 0.01. The denominator scales equally, so relative error stays 0.05.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Higham, *Accuracy and Stability of Numerical Algorithms*, 2nd ed., Chapters 1–3 and 7 on rounding, conditioning and perturbations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
