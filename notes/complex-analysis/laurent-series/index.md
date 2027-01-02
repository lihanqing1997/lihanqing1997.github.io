---
layout: note-detail
breadcrumb_child_label_en: "11. Laurent series"
breadcrumb_child_label_fr: "11. Séries de Laurent"
breadcrumb_child_label_zh: "11. 洛朗级数"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/isolated-singularities/"
note_next_url: "/notes/complex-analysis/residue-theorem/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Choose a Laurent expansion by region.
{: .note-learning-goal}

### Annular expansions

\begin{theorem}\label{theorem-annular-expansions}
If \(f\) is holomorphic on an annulus \(r<|z-a|<R\), then \[ f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n \] converges normally on compact subannuli. For a positively oriented circle \(\gamma\) centered at \(a\) in the annulus the coefficients are \(c_n=(2\pi i)^{-1}\int_\gamma f(\zeta)(\zeta-a)^{-n-1}\,\mathrm{d}\zeta\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-annular-expansions}
Fix \(r<\rho_1<s\le|z-a|\le t<\rho_2<R\). Subtract \(f(z)\) in the numerator of \(f(\zeta)/(\zeta-z)\). The resulting quotient has a removable singularity at \(z\) by Taylor expansion, so its integrals on the two positively oriented concentric circles are equal by homotopy. For the subtracted term \(f(z)/(\zeta-z)\), the outer integral equals \(2\pi i f(z)\) by the circle formula and the inner integral vanishes since \(z\) is outside. Thus the outer integral minus the inner one, divided by \(2\pi i\), recovers \(f(z)\).

On the outer circle use
\[
\frac1{\zeta-z}=\sum_{k\ge0}\frac{(z-a)^k}{(\zeta-a)^{k+1}}.
\]
On the inner circle expand the negative of the kernel as \(\sum_{k\ge0}(\zeta-a)^k/(z-a)^{k+1}\). The geometric ratios are bounded by \(t/\rho_2\) and \(\rho_1/s\), both strictly below one. The contour numerators are bounded, so both series can be integrated termwise with summable uniform bounds on the full compact subannulus. Reading off the coefficients gives the displayed formula with any positively oriented circle centered at \(a\) in the annulus by the radius independence proved below.
\end{proof}

### Principal part

\begin{definition}\label{definition-principal-part}
The negative-power part \(\sum_{n<0}c_n(z-a)^n\) is the principal part. It records precisely the obstruction to holomorphic extension at \(a\).
\end{definition}

### Coefficient independence

\begin{proposition}\label{proposition-coefficient-independence}
The coefficient integral is independent of the circle \(\gamma\) inside the annulus. This follows from Cauchy's theorem applied to the annular region between two such circles.
\end{proposition}

\begin{proof}\label{proof-of-proposition-coefficient-independence}
For fixed integer \(n\), the integrand \(f(\zeta)(\zeta-a)^{-n-1}\) is holomorphic throughout the annulus. Continuously change the radius from one admissible value to the other, keeping the center and orientation fixed. All intermediate circles stay in the annulus, so homotopy invariance makes the two integrals equal.
\end{proof}

### Classification by Laurent coefficients

\begin{corollary}\label{corollary-classification-by-laurent-coefficients}
A singularity is removable when all negative coefficients vanish, a pole when a finite positive number of negative coefficients are nonzero, and essential when infinitely many negative coefficients are nonzero.
\end{corollary}

\begin{proof}\label{proof-of-corollary-classification-by-laurent-coefficients}
With no negative coefficients the remaining power series extends across \(a\). If the last nonzero negative coefficient is \(c_{-m}\) for \(m\ge1\), multiplication by \((z-a)^m\) produces an ordinary power series with nonzero value \(c_{-m}\) at \(a\). This is exactly a pole of order \(m\). Conversely a holomorphic extension or a pole gives one of those two series by Taylor expansion and uniqueness. Infinitely many nonzero negative coefficients therefore characterize the remaining case.
\end{proof}

### Residue coefficient

\begin{definition}\label{definition-residue-coefficient}
The coefficient \(c_{-1}\) is the residue of \(f\) at \(a\), denoted \(\operatorname{Res}(f,a)\). It is the only Laurent coefficient detected by contour integration around \(a\).
\end{definition}

### Essential singularity example

\begin{example}\label{example-essential-singularity-example}
On \(0<|z|<\infty\), \(e^{1/z}=\sum_{n=0}^{\infty}z^{-n}/n!\). Its residue at \(0\) is \(1\), and the infinitely many negative powers show that \(0\) is essential.
\end{example}

<!-- rigorous-expansion-2026 -->

### Expansion on an annulus

\begin{theorem}[Laurent]\label{theorem-laurent}
If \(f\) is
holomorphic on
\[
A=\{z:r<|z-a|<R\},
\]
then uniquely
\[
f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n,
\qquad
c_n=\frac1{2\pi i}
\int_{|\zeta-a|=\rho}
\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,\mathrm{d}\zeta,
\]
for any \(r<\rho<R\). The series converges absolutely and locally uniformly on
\(A\).
\end{theorem}

\begin{proof}\label{proof-1}
Choose
\(r<\rho_1<|z-a|<\rho_2<R\). Cauchy's formula on the annular boundary gives
\[
f(z)=\frac1{2\pi i}\int_{|\zeta-a|=\rho_2}
\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}\zeta
-\frac1{2\pi i}\int_{|\zeta-a|=\rho_1}
\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}\zeta.
\]
Expand the outer kernel in powers of \((z-a)/(\zeta-a)\) and the inner kernel
in powers of \((\zeta-a)/(z-a)\). Both geometric series converge uniformly on
the contours, giving positive and negative powers. Cauchy's theorem makes the
coefficient integral independent of \(\rho\). Integrating a purported second
series against \((z-a)^{-n-1}\) proves uniqueness.
\end{proof}

### Positive and principal parts

The decomposition
\[
f(z)=
\underbrace{\sum_{n\ge0}c_n(z-a)^n}_{\text{regular part}}
+
\underbrace{\sum_{n\ge1}c_{-n}(z-a)^{-n}}_{\text{principal part}}
\]
separates behavior extendable across \(a\) from the obstruction. The
singularity is removable when the principal part vanishes, a pole when it is
finite and nonzero, and essential when it has infinitely many terms.

### Coefficient estimates on two boundaries

If \(|f|\le M_\rho\) on \(|z-a|=\rho\), then
\[
|c_n|\le M_\rho\rho^{-n}
\quad(n\in\mathbb Z).
\]
For positive \(n\), choose large \(\rho<R\); for negative \(n\), choose small
\(\rho>r\). These estimates control both tails uniformly on compact
subannuli.

\begin{example}\label{example-coefficient-estimates-on-two-boundaries}
The same function can have
different Laurent expansions on different annuli:
\[
\frac1{z(1-z)}
=\sum_{n\ge0}z^{n-1},\qquad 0<|z|<1,
\]
while for \(|z|>1\),
\[
\frac1{z(1-z)}
=-\sum_{n\ge0}z^{-n-2}.
\]
The domain, not just the center, is part of a Laurent expansion.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(|z|>1\), \(1/(z-1)=\sum_{k\ge1}z^{-k}\) by expanding in \(1/z\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the coefficient of \(z^{-1}\) on \(0<|z|<1\).

\begin{hint}
Expand in \(z\) instead.
\end{hint}

\begin{solution}
There the expansion is \(-\sum_{k\ge0}z^k\). All negative-power coefficients vanish, including the requested one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on local analytic behavior, residues and series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
