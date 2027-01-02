---
layout: note-detail
breadcrumb_child_label_en: "5. Cauchy integral formula"
breadcrumb_child_label_fr: "5. Formule intégrale de Cauchy"
breadcrumb_child_label_zh: "5. 柯西积分公式"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/cauchy-theorem/"
note_next_url: "/notes/complex-analysis/cauchy-estimates-and-analyticity/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Extract derivatives by a contour.
{: .note-learning-goal}

### Integral representation

\begin{theorem}\label{theorem-integral-representation}
If \(f\) is holomorphic on a neighborhood of \(\overline{D(a,r)}\), then for \(|z-a|<r\), \[ f(z)=\frac{1}{2\pi i}\int_{|\zeta-a|=r}\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}\zeta. \] Values inside the circle are determined by boundary values.
\end{theorem}

### Derivative formula

\begin{corollary}\label{corollary-derivative-formula}
Under the same hypotheses, \[ f^{(n)}(z)=\frac{n!}{2\pi i}\int_{|\zeta-a|=r}\frac{f(\zeta)}{(\zeta-z)^{n+1}}\,\mathrm{d}\zeta. \] Thus holomorphic functions are automatically infinitely complex differentiable.
\end{corollary}

### Proof mechanism

\begin{proof}
Subtract \(f(z)\) inside the numerator: \((f(\zeta)-f(z))/(\zeta-z)\) is holomorphic near \(z\), so its integral vanishes by Cauchy's theorem. The remaining integral is \(f(z)\int(\zeta-z)^{-1}\,\mathrm{d}\zeta=2\pi i f(z)\).
\end{proof}

### Mean value property

\begin{corollary}\label{corollary-mean-value-property}
For a circle centered at \(a\), Cauchy's formula implies \(f(a)=(2\pi)^{-1}\int_0^{2\pi}f(a+re^{it})\,\mathrm{d}t\). Holomorphic functions equal their circular averages.
\end{corollary}

### Analyticity follows

\begin{theorem}\label{theorem-analyticity-follows}
Expanding \((\zeta-z)^{-1}\) as a geometric series inside the contour gives a convergent power series for \(f\). Hence every holomorphic function is analytic.
\end{theorem}

### Boundary dependence

\begin{remark}\label{remark-boundary-dependence}
The formula is local: the contour must lie in the domain. Singularities between the point and the contour change the representation by adding residue contributions.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Interior values from boundary data

\begin{theorem}[Cauchy integral formula]\label{theorem-cauchy-integral-formula}
Let
\(\Gamma\) be a positively oriented cycle null-homologous in \(\Omega\), and
let \(f\) be holomorphic on \(\Omega\). For
\(z\in\Omega\setminus\Gamma\),
\[
\frac1{2\pi i}\int_\Gamma\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}\zeta
=\operatorname{Ind}(\Gamma,z)f(z).
\]
\end{theorem}

\begin{proof}
Define
\[
g(\zeta)=
\begin{cases}
\dfrac{f(\zeta)-f(z)}{\zeta-z},&\zeta\ne z,\\
f'(z),&\zeta=z.
\end{cases}
\]
The removable value makes \(g\) holomorphic. Cauchy's theorem gives
\(\int_\Gamma g\,\mathrm{d}\zeta=0\), hence
\[
\int_\Gamma\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}\zeta
=f(z)\int_\Gamma\frac{\mathrm{d}\zeta}{\zeta-z}
=2\pi i\,\operatorname{Ind}(\Gamma,z)f(z).
\]
\end{proof}

### All derivatives at once

\begin{theorem}\label{theorem-all-derivatives-at-once}
If the circle
\(|\zeta-z_0|=r\) and its interior lie in \(\Omega\), then for
\(|z-z_0|<r\) and \(n\ge0\),
\[
f^{(n)}(z)
=\frac{n!}{2\pi i}
\int_{|\zeta-z_0|=r}
\frac{f(\zeta)}{(\zeta-z)^{n+1}}\,\mathrm{d}\zeta.
\]
\end{theorem}

\begin{proof}
On a compact subdisc, the
denominator stays uniformly away from zero, so differentiation under the
contour integral is justified by uniform convergence. Repeatedly differentiating
\((\zeta-z)^{-1}\) gives \(n!(\zeta-z)^{-n-1}\).
\end{proof}

### Taylor expansion and analytic rigidity

\begin{corollary}\label{corollary-taylor-expansion-and-analytic-rigidity}
Every holomorphic function
is analytic. For \(|z-z_0|<r\),
\[
f(z)=\sum_{n=0}^{\infty}
\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n.
\]
\end{corollary}

\begin{proof}
On the contour,
\[
\frac1{\zeta-z}
=\frac1{\zeta-z_0}
\sum_{n\ge0}\frac{(z-z_0)^n}{(\zeta-z_0)^{n+1}},
\]
with uniform convergence for \(z\) in a smaller disc. Integrate termwise and
use the derivative formula for the coefficients.
\end{proof}

### Mean value and boundary dependence

Parametrizing a circle gives
\[
f(z_0)=\frac1{2\pi}\int_0^{2\pi}
f(z_0+re^{it})\,\mathrm{d}t.
\]
Taking real parts yields the harmonic mean-value property. More broadly, the
formula says a holomorphic function inside a contour is determined by its
boundary values, a nonlocal rigidity that has no analogue for arbitrary smooth
functions.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The positive unit-circle integral of \(e^z/z^3\) is \(2\pi i\,e^0/2!=\pi i\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Integrate \(\sin z/z^4\) on the same contour.

\begin{hint}
Find the third derivative at zero.
\end{hint}

\begin{solution}
The third derivative is \(-\cos z\), so the integral is \(-2\pi i/6=-\pi i/3\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapter 4 on complex integration and the Cauchy formula.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
