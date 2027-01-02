---
layout: note-detail
breadcrumb_child_label_en: "7. Morera theorem and locally uniform limits"
breadcrumb_child_label_fr: "7. Théorème de Morera et limites localement uniformes"
breadcrumb_child_label_zh: "7. 莫雷拉定理与局部一致极限"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/cauchy-estimates-and-analyticity/"
note_next_url: "/notes/complex-analysis/maximum-principle/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Pass a contour identity to a limit.
{: .note-learning-goal}

### Morera theorem

\begin{theorem}\label{theorem-morera-theorem}
If \(f\) is continuous on a domain \(U\) and \(\int_{\partial T}f(z)\,\mathrm{d}z=0\) for every triangle \(T\subset U\), then \(f\) is holomorphic. The vanishing triangle integrals construct local primitives, whose derivatives recover \(f\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-morera-theorem}
Fix any disc in \(U\) with center \(a\). Define \(F(z)\) by integrating \(f\) on the segment from \(a\) to \(z\). The triangle with vertices \(a,z,z+h\) lies in the disc when \(h\) is small, so the hypothesis gives \(F(z+h)-F(z)=h\int_0^1 f(z+th)\,\mathrm dt\). Continuity makes the average tend to \(f(z)\). Hence \(F\) is holomorphic with \(F'=f\) on the disc. Cauchy's derivative formula makes \(F'\) holomorphic. These discs cover \(U\).
\end{proof}

### Locally uniform convergence

\begin{definition}\label{definition-locally-uniform-convergence}
A sequence \(f_n\) converges locally uniformly to \(f\) if convergence is uniform on every compact subset of the domain. This is the natural convergence for holomorphic functions because contour integrals live on compact curves.
\end{definition}

### Weierstrass convergence theorem

\begin{theorem}\label{theorem-weierstrass-convergence-theorem}
If \(f_n\) are holomorphic on \(U\) and \(f_n\to f\) locally uniformly, then \(f\) is holomorphic and \(f_n^{(k)}\to f^{(k)}\) locally uniformly for every \(k\). Cauchy's integral formula permits the limit to pass through the integral.
\end{theorem}

<span id="proof-by-morera"></span>

\begin{proof}\label{proof-1}
Continuity follows from locally uniform convergence. For every triangle, \(\int f\,\mathrm{d}z=\lim_n\int f_n\,\mathrm{d}z=0\), since the convergence is uniform on the triangle boundary. Morera's theorem then gives holomorphicity.

For a compact \(K\subset U\) choose \(\delta>0\) so the closed \(\delta\)-neighborhood \(L\) is compact in \(U\). Apply Cauchy's estimate to \(f_n-f\) on the circles of radius \(\delta\) centered at \(z\in K\). Then
\[
\sup_K |f_n^{(k)}-f^{(k)}|\le k!\delta^{-k}\sup_L|f_n-f|\longrightarrow0.
\]
The same radius works for every point of \(K\), which gives uniform convergence there.
\end{proof}

### Normal convergence of series

\begin{corollary}\label{corollary-normal-convergence-of-series}
If \(\sum f_n\) converges uniformly on compact subsets and each \(f_n\) is holomorphic, then the sum is holomorphic and may be differentiated term by term locally uniformly.
\end{corollary}

\begin{proof}\label{proof-of-corollary-normal-convergence-of-series}
The partial sums are holomorphic by finite linearity and converge locally uniformly by assumption. Applying the preceding convergence theorem to them gives holomorphy of the limit and locally uniform convergence of each order of their derivatives. Those derivatives are the partial sums of the corresponding series of derivatives.
\end{proof}

### Why uniformity is needed

\begin{remark}\label{remark-why-uniformity-is-needed}
Pointwise limits of holomorphic functions need not be holomorphic. Local uniform control prevents singular behavior from forming invisibly on compact sets.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Morera's converse

\begin{theorem}[Morera]\label{theorem-morera}
Let \(f\) be
continuous on a domain \(\Omega\). If
\[
\int_{\partial\Delta}f(z)\,\mathrm{d}z=0
\]
for every triangle \(\Delta\) whose closure lies in \(\Omega\), then \(f\) is
holomorphic.
\end{theorem}

\begin{proof}\label{proof-2}
On each disc \(D\Subset\Omega\),
fix \(z_0\) and define \(F(z)=\int_{[z_0,z]}f\,\mathrm{d}z\). Triangle-integral
vanishing shows this agrees with integration along any polygonal path in the
disc. The difference quotient along a segment converges to \(f(z)\), so
\(F'=f\). Hence \(f\), as the derivative of a holomorphic function, is
holomorphic; alternatively Cauchy's formula for \(F\) shows \(F'\) is
holomorphic.
\end{proof}

### Passing from compact convergence to derivative convergence {#weierstrass-convergence-theorem-1}

\begin{theorem}\label{theorem-weierstrass-convergence-theorem-2}
If holomorphic
\(f_n\) converge locally uniformly on \(\Omega\) to \(f\), then \(f\) is
holomorphic and, for every \(k\ge0\),
\[
f_n^{(k)}\to f^{(k)}
\]
locally uniformly.
\end{theorem}

\begin{proof}\label{proof-3}
Local uniform convergence gives
continuity of \(f\). Integrals over each triangle pass to the limit, so Morera
gives holomorphy. For a compact \(K\Subset\Omega\), choose contours at positive
distance around \(K\). Cauchy's derivative formula yields
\[
f_n^{(k)}(z)-f^{(k)}(z)
=\frac{k!}{2\pi i}\int_\Gamma
\frac{f_n(\zeta)-f(\zeta)}{(\zeta-z)^{k+1}}\,\mathrm{d}\zeta,
\]
and the uniform bound tends to zero on \(K\).
\end{proof}

### Normally convergent series

\begin{corollary}\label{corollary-normally-convergent-series}
If
\(\sum_n f_n\) is a series of holomorphic functions and for every compact
\(K\Subset\Omega\),
\[
\sum_n\sup_K|f_n|<\infty,
\]
then the series is holomorphic and may be differentiated termwise locally
uniformly.
\end{corollary}

\begin{proof}\label{proof-of-corollary-normally-convergent-series}
For any compact \(K\) the uniform norm of a partial tail is at most the matching tail of \(\sum_n\sup_K|f_n|\), hence tends to zero. This proves locally uniform convergence. For derivatives, take a closed \(\delta\)-neighborhood \(L\) of \(K\) contained in \(\Omega\). Cauchy's circle estimate gives \(\sup_K |f_n^{(k)}|\le k!\delta^{-k}\sup_L|f_n|\). The derivative series therefore also converges uniformly on \(K\). Applying the holomorphic limit theorem to the partial sums identifies its sum with the derivative of the original limit.
\end{proof}

This “normal convergence” is stronger than pointwise absolute convergence
and is the natural hypothesis for infinite products, Mittag--Leffler series,
and parameter-dependent expansions.

### Holomorphic parameter integrals

\begin{proposition}\label{proposition-holomorphic-parameter-integrals}
Suppose
\(f(z,t)\) is holomorphic in \(z\) for every \(t\), measurable in \(t\), and
for each compact \(K\Subset\Omega\) is dominated by an integrable
\(g_K(t)\). Then
\[
F(z)=\int f(z,t)\,\nu(\mathrm{d}t)
\]
is holomorphic, and if derivatives admit corresponding domination,
\(F'(z)=\int\partial_z f(z,t)\,\nu(\mathrm{d}t)\).
\end{proposition}

\begin{proof}\label{proof-4}
Dominated convergence gives
continuity. Fubini and Cauchy's theorem make every triangle integral of \(F\)
zero. Morera proves holomorphy. The derivative formula follows from Cauchy's
formula or dominated difference quotients.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For convergence uniform on a triangle boundary of length \(L\), the integral error is bounded by \(L\) times the uniform error, hence vanishes.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Why does this prove holomorphy for a locally uniform limit of holomorphic functions?

\begin{hint}
Check continuity as well.
\end{hint}

\begin{solution}
Local uniform convergence preserves continuity. Every closed triangle in the domain has zero boundary integral by passage to the limit. Morera applies.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on local analytic behavior, residues and series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
