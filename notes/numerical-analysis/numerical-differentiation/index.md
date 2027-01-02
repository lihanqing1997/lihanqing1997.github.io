---
layout: note-detail
breadcrumb_child_label_en: "9. Numerical differentiation"
breadcrumb_child_label_fr: "9. Différentiation numérique"
breadcrumb_child_label_zh: "9. 数值微分"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/splines-piecewise-approximation/"
note_next_url: "/notes/numerical-analysis/numerical-integration/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Balance difference error and rounding.
{: .note-learning-goal}

Numerical differentiation is delicate because differentiation amplifies high-frequency error and rounding noise.

### Finite differences

\begin{definition}\label{definition-finite-differences}
The forward difference \((f(x+h)-f(x))/h\), backward difference \((f(x)-f(x-h))/h\), and centered difference \((f(x+h)-f(x-h))/(2h)\) approximate \(\mathrm{d}f/\mathrm{d}x\).
\end{definition}

### Truncation error

\begin{proposition}\label{proposition-truncation-error}
If \(f\) is smooth, Taylor expansion gives first-order error for one-sided differences and second-order error for centered differences. Higher-order formulas are obtained by forcing more Taylor coefficients to cancel.
\end{proposition}

\begin{proof}\label{proof-of-proposition-truncation-error}
Taylor at \(x\) gives \(f(x+h)-f(x)=hf'(x)+h^2 f^{(2)}(x)/2+O(h^3)\). Division by \(h\) leaves a first-order term. Subtract the expansion at \(-h\) from that at \(h\). Even powers cancel, so division by \(2h\) leaves \(h^2 f^{(3)}(x)/6+o(h^2)\) for \(C^3\) data. In a weighted stencil each Taylor coefficient is multiplied by the corresponding power moment of the offsets. Matching those moments cancels lower-order errors.
\end{proof}

### Roundoff barrier

\begin{theorem}\label{theorem-roundoff-barrier}
For finite precision data, the differentiation error has the typical form \(C_1h^p+C_2u/h\). The optimal step size balances truncation error against cancellation and is not obtained by taking \(h\) as small as possible.
\end{theorem}

\begin{proof}\label{proof-of-theorem-roundoff-barrier}
Errors of size \(O(u)\) in numerator values cost \(O(u/h)\) after division by step length. Add the truncation bound \(C_1h^p\). For positive constants the derivative of the sum vanishes at \(pC_1h^{p+1}=C_2u\) and changes from negative to positive there. Thus the minimizing step scales as \(u^{1/(p+1)}\), explaining the failure of indefinite refinement.
\end{proof}

### Ill-posedness

\begin{remark}\label{remark-ill-posedness}
Differentiation is not a continuous operation from uniform noisy data to uniform derivative estimates. Reliable numerical differentiation therefore needs smoothness assumptions, regularization, or model-based structure.
\end{remark}

### Complex-step derivative

\begin{proposition}\label{proposition-complex-step-derivative}
For analytic real-valued functions extendable to complex inputs, \(\operatorname{Im} f(x+ih)/h\) approximates \(f'(x)\) without subtractive cancellation. This is a useful computational trick when complex arithmetic is available.
\end{proposition}

\begin{proof}\label{proof-of-proposition-complex-step-derivative}
For a holomorphic extension real on the real axis, the Taylor coefficients at the real point are real. Hence the imaginary part at \(x+ih\) is \(hf'(x)-h^3 f^{(3)}(x)/6+O(h^5)\). Divide by \(h\). No nearby real function values are subtracted. The implementation must preserve the imaginary perturbation, so an operation such as taking a real absolute value can invalidate the estimate.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Finite-difference formulas

Taylor expansion gives
\[
\frac{f(x+h)-f(x)}h
=f'(x)+\frac h2f''(x)+O(h^2),
\]
and the centered formula
\[
\frac{f(x+h)-f(x-h)}{2h}
=f'(x)+\frac{h^2}{6}f^{(3)}(x)+O(h^4).
\]
Symmetry cancels even powers and raises the order.

\begin{theorem}[general weights]\label{theorem-general-weights}
A formula
\[
D_hf(x)=\frac1h\sum_{j=0}^m w_j f(x+c_jh)
\]
is exact for polynomials of degree at most \(p\) if and only if
\[
\sum_jw_jc_j^k=
\begin{cases}
1,&k=1,\\
0,&0\le k\le p,\ k\ne1.
\end{cases}
\]
If \(f\in C^{p+1}\), its truncation error is \(O(h^p)\), subject to the first
nonvanishing moment.
\end{theorem}

\begin{proof}\label{proof-1}
Substitute Taylor expansions
\[
f(x+c_jh)=\sum_k
\frac{f^{(k)}(x)}{k!}c_j^kh^k.
\]
Coefficient matching gives the moment conditions and the leading remainder.
\end{proof}

### Roundoff versus truncation

If function values have relative errors of order \(u\), a first-difference
roundoff contribution is roughly \(u|f(x)|/h\). For a centered formula,
\[
\text{error}\lesssim C_1h^2+C_2u/h.
\]
Balancing terms gives
\[
h_{\mathrm{opt}}\asymp u^{1/3},
\qquad
\text{minimum error}\asymp u^{2/3},
\]
after restoring problem scales. Taking \(h\) arbitrarily small makes the answer
worse.

### Richardson extrapolation

If
\[
D_h=D+c h^p+O(h^{p+q}),
\]
then
\[
D_{\mathrm{ext}}
=\frac{2^pD_{h/2}-D_h}{2^p-1}
=D+O(h^{p+q}).
\]
Repeated extrapolation produces high order, but also combines nearby noisy
quantities with large coefficients. Smooth asymptotic expansions and roundoff
control are required.

### Complex-step differentiation

For a real-analytic function evaluated with complex arithmetic,
\[
f(x+ih)=f(x)+ihf'(x)-\frac{h^2}{2}f''(x)+O(h^3),
\]
so
\[
f'(x)=\frac{\operatorname{Im}f(x+ih)}h+O(h^2).
\]
There is no subtractive cancellation, permitting very small \(h\). The method
fails for nonanalytic code paths such as absolute values, comparisons, or
complex-unsafe library routines.

### Automatic differentiation

Automatic differentiation applies the chain rule to the computational
graph. Forward mode propagates directional derivatives at a cost proportional
to the number of input directions; reverse mode propagates adjoints at a cost
comparable to one function evaluation for scalar output, but stores or
recomputes intermediates. It gives derivatives of the implemented algorithm,
which may differ from derivatives of an ideal mathematical problem at
nondifferentiable branches or unconverged iterative solvers.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For error model \(h+u/h\) with \(u>0\), differentiation gives minimizer \(\sqrt u\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Use the centered model \(h^2+u/h\).

\begin{hint}
Differentiate for \(h>0\).
\end{hint}

\begin{solution}
The derivative has sign of \(2h^3-u\). Thus \((u/2)^{1/3}\) minimizes the bound.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Atkinson, *An Introduction to Numerical Analysis*, 2nd ed., sections on piecewise interpolation, differentiation and quadrature.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
