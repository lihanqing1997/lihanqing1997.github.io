---
layout: note-detail
breadcrumb_child_label_en: "3. Contour integrals"
breadcrumb_child_label_fr: "3. Intégrales de contour"
breadcrumb_child_label_zh: "3. 围道积分"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/power-series-and-analytic-functions/"
note_next_url: "/notes/complex-analysis/cauchy-theorem/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Compute a contour integral by parametrization.
{: .note-learning-goal}

### Paths and contour integrals

\begin{definition}\label{definition-paths-and-contour-integrals}
A path is a piecewise \(C^1\) map \(\gamma:[a,b]\to U\). For a continuous function \(f\), define \[ \int_\gamma f(z)\,\mathrm{d}z=\int_a^b f(\gamma(t))\gamma'(t)\,\mathrm{d}t. \] Reparametrization preserving orientation does not change the integral.
\end{definition}

### Length estimate

\begin{proposition}\label{proposition-length-estimate}
If \(M=\sup_{z\in\gamma}|f(z)|\) and \(L(\gamma)\) is the path length, then \(|\int_\gamma f\,\mathrm{d}z|\le M L(\gamma)\). This estimate is the basic analytic control behind limiting arguments with contours.
\end{proposition}

\begin{proof}\label{proof-of-proposition-length-estimate}
Parametrize the path on \([a,b]\) and split at its finitely many corners. On each smooth piece the integrand is \(f(\gamma(t))\gamma'(t)\). The triangle inequality bounds the sum of integrals in modulus by \(M\int_a^b|\gamma'(t)|\,\mathrm dt\). The integral is exactly the length and counts any retracing.
\end{proof}

### Primitives

\begin{theorem}\label{theorem-primitives}
If \(f=F'\) on \(U\), then \(\int_\gamma f\,\mathrm{d}z=F(\gamma(b))-F(\gamma(a))\). Hence every closed contour integral of a function with a primitive is zero.
\end{theorem}

\begin{proof}\label{proof-of-theorem-primitives}
On each smooth subinterval the chain rule gives \((F\circ\gamma)'(t)=f(\gamma(t))\gamma'(t)\). Integrating and adding the endpoint differences cancels each interior endpoint once with each sign. Only \(F(\gamma(b))-F(\gamma(a))\) remains, and that vanishes when the endpoints coincide.
\end{proof}

### Path independence

\begin{corollary}\label{corollary-path-independence}
On a connected open set, a continuous function has a primitive if and only if its integral over every closed path is zero. One constructs the primitive by fixing a base point and integrating along paths.
\end{corollary}

\begin{proof}\label{proof-of-corollary-path-independence}
A primitive implies vanishing periods by the endpoint formula. Conversely fix \(z_0\in U\). The set reachable by polygonal paths from \(z_0\) is open, and so is its complement in \(U\), since each point has a disc in \(U\). Thus every \(z\) is reachable. Define \(F(z)\) by integrating from \(z_0\) to \(z\). Following one path and returning along another gives a closed path, so the value is independent of the choice. Append the segment from \(z\) to \(z+h\) in a small disc. The difference quotient is \(\int_0^1 f(z+th)\,\mathrm dt\), whose distance from \(f(z)\) is bounded by \(\sup_{|w-z|\le |h|}|f(w)-f(z)|\to0\).
\end{proof}

### Integral of reciprocal powers

\begin{calculation}\label{calculation-integral-of-reciprocal-powers}
On the circle \(\gamma(t)=a+re^{it}\), \(0\le t\le2\pi\), one has \(\int_\gamma (z-a)^n\,\mathrm{d}z=0\) for \(n\ne-1\), while \(\int_\gamma (z-a)^{-1}\,\mathrm{d}z=2\pi i\). This single exceptional exponent is the source of residues.
\end{calculation}

### Orientation

\begin{remark}\label{remark-orientation}
Reversing a contour changes the sign of the integral. Positively oriented boundary curves keep the region on the left as they are traversed.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Piecewise smooth and rectifiable paths

For a piecewise \(C^1\) path \(\gamma:[a,b]\to\Omega\),
\[
\int_\gamma f(z)\,\mathrm{d}z
=\int_a^b f(\gamma(t))\gamma'(t)\,\mathrm{d}t.
\]
The definition extends to rectifiable paths using line integration against the
complex measure induced by \(\gamma\). It is invariant under orientation-
preserving piecewise \(C^1\) reparametrization and changes sign under reversal.

\begin{proposition}[ML estimate]\label{proposition-ml-estimate}
If
\(|f|\le M\) on the image of \(\gamma\), then
\[
\left|\int_\gamma f(z)\,\mathrm{d}z\right|
\le M\,L(\gamma),
\qquad
L(\gamma)=\int_a^b|\gamma'(t)|\,\mathrm{d}t.
\]
\end{proposition}

\begin{proof}\label{proof-1}
Use the triangle inequality for
the real integral:
\[
\left|\int_a^bf(\gamma(t))\gamma'(t)\,\mathrm{d}t\right|
\le\int_a^b|f(\gamma(t))|\,|\gamma'(t)|\,\mathrm{d}t.
\]
\end{proof}

### Primitives and path independence

\begin{theorem}\label{theorem-primitives-and-path-independence}
For continuous
\(f:\Omega\to\mathbb C\), the following are equivalent on a connected open
set:

1. \(f\) has a holomorphic primitive \(F\), \(F'=f\);
2. the integral of \(f\) over every closed piecewise \(C^1\) path is zero;
3. \(\int_\gamma f\,\mathrm{d}z\) depends only on the endpoints.
\end{theorem}

\begin{proof}\label{proof-2}
If \(F'=f\), the chain rule gives
\(\int_\gamma f=F(\gamma(b))-F(\gamma(a))\). Endpoint dependence immediately
implies zero closed integrals. Conversely, fix \(z_0\) and define
\(F(z)=\int_{z_0}^zf\,\mathrm{d}z\) along any path. Closed-integral vanishing
makes this well defined. On a small disc, compare \(F(z+h)-F(z)\) along the
line segment and use continuity:
\[
\frac{F(z+h)-F(z)}h
=\int_0^1f(z+th)\,\mathrm{d}t\to f(z).
\]
\end{proof}

### The index of a closed curve

\begin{definition}\label{definition-the-index-of-a-closed-curve}
If \(a\notin\gamma\), the
winding number is
\[
\operatorname{Ind}(\gamma,a)
=\frac1{2\pi i}\int_\gamma\frac{\mathrm{d}z}{z-a}.
\]
\end{definition}

\begin{proposition}\label{proposition-the-index-of-a-closed-curve}
\(\operatorname{Ind}(\gamma,a)\in\mathbb Z\), is locally constant on
\(\mathbb C\setminus\gamma\), and is zero on the unbounded component.
\end{proposition}

\begin{proof}\label{proof-3}
Along the path choose a
continuous argument locally and lift
\((\gamma(t)-a)/|\gamma(t)-a|\) to \(e^{i\theta(t)}\). Closedness implies
\(\theta(b)-\theta(a)=2\pi k\). Integrating the logarithmic derivative gives
the index \(k\). Continuity in \(a\) and integer-valuedness imply local
constancy; the ML estimate forces the integral to zero as \(|a|\to\infty\).
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On the counterclockwise unit circle \(z=e^{it}\), \(\mathrm dz/z=i\,\mathrm dt\). Integration gives \(2\pi i\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the integrand by \(\bar z\) on the radius-two circle.

\begin{hint}
Express \(\bar z\) through \(z\).
\end{hint}

\begin{solution}
There \(\bar z=4/z\), so the integral is \(8\pi i\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapter 4 on complex integration and the Cauchy formula.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
