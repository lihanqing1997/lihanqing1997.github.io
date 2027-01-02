---
layout: note-detail
breadcrumb_child_label_en: "28. Spectral methods"
breadcrumb_child_label_fr: "28. Méthodes spectrales"
breadcrumb_child_label_zh: "28. 谱方法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/finite-element-methods/"
note_next_url: "/notes/numerical-analysis/inverse-problems-regularization/"
note_kind: chapter
note_chapter: 28
---
{% capture lesson %}

**Learning goal.** Bound a spectral tail.
{: .note-learning-goal}

Spectral methods use global basis functions such as Fourier or Chebyshev modes. For smooth solutions, they can converge much faster than low-order local methods.

### Spectral approximation

\begin{definition}\label{definition-spectral-approximation}
A spectral method approximates a function by a truncated expansion in global basis functions, typically Fourier modes for periodic domains or Chebyshev polynomials on intervals.
\end{definition}

### Spectral convergence

\begin{theorem}\label{theorem-spectral-convergence}
For analytic functions, coefficients in suitable spectral expansions decay exponentially. Truncation error can therefore decay faster than any algebraic power of the resolution parameter.
\end{theorem}

\begin{proof}\label{proof-of-theorem-spectral-convergence}
For example let a \(2\pi\)-periodic function extend holomorphically to \(|\operatorname{Im}z|<a\). For \(0<b<a\) let \(M_b\) bound it on the closed substrip by periodicity. Shift the Fourier coefficient contour down by \(b\) for positive frequencies and up for negative frequencies. Vertical sides cancel by periodicity and Cauchy gives \(|\widehat f(k)|\le M_be^{-b|k|}\). The uniform error after frequency \(N\) is at most \(2M_be^{-b(N+1)}/(1-e^{-b})\) by geometric summation. This hypothesis concerns the periodic extension, so unmatched endpoints can destroy the rate.
\end{proof}

### Pseudospectral collocation

\begin{definition}\label{definition-pseudospectral-collocation}
A pseudospectral method represents the solution globally but enforces equations at collocation nodes. Fast transforms make many Fourier and Chebyshev implementations efficient.
\end{definition}

### Aliasing

\begin{proposition}\label{proposition-aliasing}
Nonlinear products generate frequencies beyond the truncated basis. Without dealiasing, these unresolved modes fold back into lower modes and contaminate the computation.
\end{proposition}

\begin{proof}\label{proof-of-proposition-aliasing}
On the grid \(x_j=2\pi j/N\), frequencies \(k\) and \(k+mN\) agree because \(e^{imNx_j}=1\). Multiplication adds frequencies. For \(N=8\) the product of two frequency-three modes has frequency six, sampled exactly like frequency minus two. A transform on this grid cannot distinguish the product from a low mode without additional samples or filtering.
\end{proof}

### Smoothness boundary

\begin{remark}\label{remark-smoothness-boundary}
Spectral methods are excellent for smooth solutions on simple domains. Discontinuities, shocks, complex geometry, and local singularities often favor finite volume, finite difference, or finite element methods.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Global approximation

Spectral methods represent solutions by global trigonometric or orthogonal
polynomial bases. For periodic \(u\),
\[
u_N(x)=\sum_{|k|\le N}\widehat u_ke^{ikx}.
\]
Differentiation is diagonal:
\[
\widehat{u_N'}_k=ik\widehat u_k.
\]
The FFT computes transforms in \(O(N\log N)\).

### Convergence from regularity

\begin{theorem}\label{theorem-convergence-from-regularity}
If periodic
\(u\in H^s\), then its Fourier projection satisfies
\[
\|u-P_Nu\|_{H^r}
\le N^{r-s}\|u\|_{H^s},
\qquad 0\le r\le s.
\]
If \(u\) extends analytically to a strip \(|\operatorname{Im}z|<\alpha\),
then Fourier coefficients and projection error decay exponentially like
\(e^{-\alpha N}\).
\end{theorem}

\begin{proof}\label{proof-1}
Parseval gives
\[
\|u-P_Nu\|_{H^r}^2
=\sum_{|k|>N}(1+k^2)^r|\widehat u_k|^2
\le(1+N^2)^{r-s}\|u\|_{H^s}^2.
\]
For analytic \(u\), shift the contour in the Fourier coefficient integral by
\(\pm i\alpha'\), \(\alpha'<\alpha\), obtaining
\(|\widehat u_k|\le Ce^{-\alpha'|k|}\).
\end{proof}

### Chebyshev collocation

On \([-1,1]\), Chebyshev--Lobatto nodes
\[
x_j=\cos(j\pi/N)
\]
cluster near endpoints. Barycentric interpolation yields a dense
differentiation matrix \(D_N\), so derivatives at nodes are \(D_Nu\).
Fast cosine transforms avoid dense multiplication for repeated operations.
Boundary conditions can be imposed by row replacement, basis construction, or
tau methods.

### Aliasing and dealiasing

Products of two degree-\(N\) expansions contain modes through \(2N\). On an
\(N\)-point grid, unresolved modes fold into lower frequencies. The \(3/2\)
rule pads Fourier coefficients, transforms to a finer grid, multiplies, then
truncates. Without dealiasing, nonlinear conservation and stability can be
corrupted.

### Gibbs phenomenon

At a jump, spectral partial sums overshoot by a nonvanishing fraction of the
jump, although convergence holds away from it and in \(L_2\). Filtering,
domain decomposition, Gegenbauer reconstruction, or shock-capturing can reduce
oscillation. Global spectral methods are strongest for smooth solutions; they
do not turn discontinuities into exponential convergence.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Fourier coefficient magnitudes at most \(2^{-k}\) for \(k\ge1\) give a one-sided uniform tail bound \(2^{-m}\) after mode \(m\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the envelope by \(k^{-2}\).

\begin{hint}
Compare with an integral.
\end{hint}

\begin{solution}
The tail is at most \(\int_m^\infty x^{-2}\mathrm dx=1/m\). The guaranteed decay becomes algebraic.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Trefethen, *Spectral Methods in MATLAB*, sections on Fourier differentiation and spectral accuracy.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
