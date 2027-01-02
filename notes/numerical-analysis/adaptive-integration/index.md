---
layout: note-detail
breadcrumb_child_label_en: "11. Adaptive integration"
breadcrumb_child_label_fr: "11. Intégration adaptative"
breadcrumb_child_label_zh: "11. 自适应积分"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/numerical-integration/"
note_next_url: "/notes/numerical-analysis/direct-methods-linear-systems/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Estimate an adaptive refinement error.
{: .note-learning-goal}

Adaptive integration spends computational effort where the integrand is difficult, rather than using a uniformly fine grid everywhere.

### Local error estimate

\begin{definition}\label{definition-local-error-estimate}
An adaptive quadrature method estimates the local error on an interval by comparing two rules, often a coarse rule and a refined or embedded higher-order rule. Intervals with large estimated error are subdivided.
\end{definition}

### Adaptive Simpson principle

\begin{proposition}\label{proposition-adaptive-simpson-principle}
If \(S(a,b)\) denotes Simpson's rule and \(S(a,m)+S(m,b)\) its split version, then their difference estimates the leading error term. Recursion continues until the estimated contribution meets the tolerance.
\end{proposition}

\begin{proof}\label{proof-of-proposition-adaptive-simpson-principle}
On a smooth interval the leading Simpson error scales as the fifth power of its length. Splitting halves the length and doubles the number of panels, multiplying that term by \(2/2^5=1/16\). If the coarse error is \(E=I-S\), the difference \(S_{\rm split}-S\) has leading term \(15E/16\). Hence the refined error estimate is the difference divided by fifteen. This uses a common leading derivative, which can fail on underresolved panels.
\end{proof}

### Reliability caveat

\begin{remark}\label{remark-reliability-caveat}
A posteriori estimates can miss narrow spikes, discontinuities, or cancellation patterns if the sampling never sees them. Adaptive methods are powerful but still depend on assumptions about the integrand.
\end{remark}

### Termination and tolerance

\begin{proposition}\label{proposition-termination-and-tolerance}
Practical adaptive routines combine absolute and relative tolerances, recursion limits, and safeguards against roundoff stagnation. A returned tolerance is an algorithmic diagnostic, not a theorem unless the required regularity assumptions hold.
\end{proposition}

\begin{proof}\label{proof-of-proposition-termination-and-tolerance}
For any finite set of evaluation nodes \(x_i\) the smooth function \(\prod_i(x-x_i)^2\) vanishes at every sample but has positive integral over a nontrivial interval. A deterministic adaptive run on the zero function and on this polynomial using the nodes of that run has identical observations. Scaling the polynomial increases the missed integral arbitrarily. Thus a reported tolerance needs additional function-class assumptions for a rigorous guarantee.
\end{proof}

### Higher-dimensional boundary

\begin{remark}\label{remark-higher-dimensional-boundary}
Adaptive deterministic integration scales poorly with dimension. High-dimensional integration often shifts toward sparse grids, quasi-Monte Carlo, or probabilistic methods, which belong partly to numerical analysis and partly to statistics.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Local error estimation

Adaptive quadrature compares nested rules on an interval \(I\), such as
Simpson estimates \(S_I\) and the sum \(S_{I_L}+S_{I_R}\). If the leading
error is \(Ch^p\), halving gives
\[
\int_I f-(S_{I_L}+S_{I_R})
\approx\frac{(S_{I_L}+S_{I_R})-S_I}{2^p-1}.
\]
This is an asymptotic estimator; it can fail when the leading coefficient
vanishes accidentally or the integrand is unresolved.

### Recursive tolerance allocation

A standard strategy accepts \(I\) when the local estimate is below
\(\tau_I\), otherwise bisects and assigns \(\tau_I/2\) to each child. Then the
sum of accepted local tolerances is at most the global tolerance. Absolute and
relative criteria are often combined:
\[
\eta_I\le \tau_{\mathrm{abs},I}
+\tau_{\mathrm{rel}}|Q_I|.
\]
Pure relative tolerance is meaningless when the true integral is near zero.

\begin{proposition}[complexity under local smoothness]\label{proposition-complexity-under-local-smoothness}
Suppose a local rule has
\[
|E_I|\le C|I|^{p+1}\sup_I|f^{(p)}|.
\]
If \(f^{(p)}\) is bounded and intervals are refined until
\(|E_I|\lesssim\tau|I|/(b-a)\), a uniform worst-case mesh needs
\[
N=O(\tau^{-1/p})
\]
subintervals.
\end{proposition}

\begin{proof}\label{proof-1}
On width \(h\), the global sum
of \(N=(b-a)/h\) local errors is
\[
O(Nh^{p+1})=O(h^p).
\]
Setting this to \(\tau\) yields \(h=O(\tau^{1/p})\) and the claimed count.
Adaptivity improves the constant and local allocation when derivatives are
inhomogeneous, not this worst-case smoothness exponent.
\end{proof}

### Singularities and transformations

Endpoint algebraic singularities are better handled by a change of
variables than by blind bisection. If \(f(x)\sim x^{-\alpha}\),
\(0<\alpha<1\), set \(x=t^q\) with \(q(1-\alpha)\) large enough to smooth the
transformed integrand. Infinite intervals can use rational maps; double-
exponential transformations are effective when endpoint derivatives blow up.

### Oscillatory integrals

For
\(\int_a^bf(x)e^{i\omega g(x)}\,\mathrm{d}x\), resolving every oscillation costs
proportional to \(\omega\). Filon-type rules interpolate the slow amplitude and
integrate against the oscillatory factor analytically. Steepest descent and
stationary phase identify where asymptotic contribution is concentrated.
Ordinary local-error estimators can mistake cancellation for accuracy.

### Reliability failures

A narrow spike between sampled nodes, discontinuity, NaN, or highly
oscillatory alias can make two nested rules agree while both are wrong. Robust
software limits recursion depth, checks nonfinite values, samples endpoint and
interior structure, and reports a diagnostic when the requested tolerance is
not certified. An error estimate is data, not an oracle.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(x^2\) on \([0,1]\), one trapezoid gives \(1/2\) and two give \(3/8\). Dividing their difference by three estimates fine error \(1/24\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Check against the exact integral.

\begin{hint}
Integrate the quadratic.
\end{hint}

\begin{solution}
The fine result exceeds \(1/3\) by \(3/8-1/3=1/24\). The second-order scaling is exact here.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Atkinson, *An Introduction to Numerical Analysis*, 2nd ed., sections on piecewise interpolation, differentiation and quadrature.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
