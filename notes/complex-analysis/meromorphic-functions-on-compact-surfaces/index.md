---
layout: note-detail
breadcrumb_child_label_en: "25. Meromorphic functions on compact surfaces"
breadcrumb_child_label_fr: "25. Fonctions méromorphes sur surfaces compactes"
breadcrumb_child_label_zh: "25. 紧曲面上的亚纯函数"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/mittag-leffler-theorem-and-meromorphic-functions/"
note_kind: chapter
note_chapter: 25
---
{% capture lesson %}

**Learning goal.** Balance zeros and poles on the sphere.
{: .note-learning-goal}

### Compact Riemann surfaces

\begin{definition}\label{definition-compact-riemann-surfaces}
A compact Riemann surface is a compact connected one-dimensional complex manifold. Local coordinates make holomorphic and meromorphic functions meaningful exactly as in plane domains.
\end{definition}

### Meromorphic functions are maps to the sphere

\begin{proposition}\label{proposition-meromorphic-functions-are-maps-to-the-sphere}
A meromorphic function on a compact Riemann surface is the same as a holomorphic map to \(\widehat{\mathbb C}\) that is not identically \(\infty\). Poles are points mapped to \(\infty\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-meromorphic-functions-are-maps-to-the-sphere}
In a local coordinate \(z\) near a pole, \(f=z^{-m}u\) with \(u(0)\ne0\). The target chart at infinity gives \(1/f=z^m/u\), holomorphic across zero. At a finite value the usual target chart already works. Conversely, at a point mapped to infinity the local representative \(1/f\) is holomorphic and vanishes. It cannot vanish identically on a neighborhood since identity and connectedness would give the excluded constant map. Its zero thus has finite order, and taking the reciprocal produces exactly a pole of that order.
\end{proof}

### No nonconstant holomorphic functions

\begin{theorem}\label{theorem-no-nonconstant-holomorphic-functions}
Every complex-valued holomorphic function on a compact Riemann surface is constant. Its absolute value attains a maximum, so the maximum principle forces constancy.
\end{theorem}

\begin{proof}\label{proof-of-theorem-no-nonconstant-holomorphic-functions}
Continuity gives a point maximizing \(|f|\) on the compact surface. In any connected coordinate disc about this point, the ordinary maximum principle makes \(f\) constant. More generally every maximizer has such a disc. The maximizer set is nonempty, open and closed, so it is the entire connected surface. Hence \(f\) is locally constant on every chart and connectedness makes the value global.
\end{proof}

### Divisors of meromorphic functions

\begin{definition}\label{definition-divisors-of-meromorphic-functions}
The divisor of a nonzero meromorphic function records zeros with positive multiplicity and poles with negative multiplicity. On a compact surface, the total degree of this divisor is zero.
\end{definition}

### Residue theorem on compact surfaces

\begin{theorem}\label{theorem-residue-theorem-on-compact-surfaces}
The sum of residues of a meromorphic one-form on a compact Riemann surface is zero. There is no boundary; local residue contributions must cancel globally.
\end{theorem}

\begin{proof}\label{proof-of-theorem-residue-theorem-on-compact-surfaces}
The poles are isolated and form a closed set on the compact surface, hence are finite. Remove disjoint small open coordinate discs about them. On the remaining oriented compact surface with boundary a local expression \(\omega=h(z)\,\mathrm dz\) has \(\mathrm d\omega=h'(z)\,\mathrm dz\wedge\mathrm dz=0\) since \(h\) is holomorphic. Stokes applied to the real and imaginary parts gives zero total boundary integral. Each boundary circle is oriented clockwise relative to its removed disc and therefore contributes \(-2\pi i\) times the local residue by Laurent expansion. Dividing the sum by \(-2\pi i\) proves the assertion.
\end{proof}

### Sphere example

\begin{example}\label{example-sphere-example}
On \(\widehat{\mathbb C}\), meromorphic functions are rational functions. The equality between total zero order and total pole order is the usual degree count for rational functions.
\end{example}

<!-- rigorous-expansion-2026 -->

### Holomorphic maps to the sphere

Excluding the constant map to infinity, a meromorphic function on a connected Riemann surface \(X\) is equivalently a holomorphic map
\[
f:X\to\widehat{\mathbb C}.
\]
At a pole, the coordinate \(1/f\) is holomorphic and vanishes. This definition
is independent of local charts and treats zeros and poles symmetrically.

### Compactness forces constancy or surjectivity

\begin{theorem}\label{theorem-compactness-forces-constancy-or-surjectivity}
Every holomorphic
\(f:X\to\mathbb C\) on a compact connected Riemann surface is constant. Every
nonconstant meromorphic \(f:X\to\widehat{\mathbb C}\) is surjective and has
finite fibers.
\end{theorem}

\begin{proof}\label{proof-1}
\(|f|\) attains a maximum on
compact \(X\), so the maximum principle makes a complex-valued holomorphic
function constant. A nonconstant map to the sphere is open, while its compact
image is closed; connectedness of the sphere makes the image all of it.
Fibers are discrete by local factorization and compact, hence finite.
\end{proof}

### Divisors and degree

For nonzero meromorphic \(f\), its divisor is
\[
\operatorname{div}(f)
=\sum_{p\in X}\operatorname{ord}_p(f)\,[p].
\]
Only finitely many terms are nonzero on compact \(X\).

\begin{theorem}\label{theorem-divisors-and-degree}
\[
\deg\operatorname{div}(f)
=\sum_{p\in X}\operatorname{ord}_p(f)=0.
\]
Thus a meromorphic function has equally many zeros and poles, counted with
multiplicity.
\end{theorem}

\begin{proof}\label{proof-2}
The logarithmic differential
\(\mathrm{d}f/f\) is meromorphic with residue
\(\operatorname{ord}_p(f)\) at \(p\). The sum of residues of a meromorphic
one-form on a compact Riemann surface is zero, proving the identity.
\end{proof}

### Global residue theorem

\begin{theorem}\label{theorem-global-residue-theorem}
For every meromorphic
one-form \(\omega\) on compact \(X\),
\[
\sum_{p\in X}\operatorname{Res}_p\omega=0.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Remove disjoint coordinate discs
around the poles and triangulate the remaining compact surface. Integrals over
internal edges cancel pairwise. Cauchy's theorem makes the total boundary
integral zero; each negatively oriented removed boundary tends to
\(-2\pi i\operatorname{Res}_p\omega\).
\end{proof}

### Degree and Riemann--Hurwitz

A nonconstant meromorphic map has a degree \(d\), the number of preimages of
a regular value counted with multiplicity. Its ramification orders satisfy
\[
2g_X-2=d(2g_Y-2)+\sum_{p\in X}(e_p-1)
\]
for a holomorphic map \(X\to Y\). For \(Y=\widehat{\mathbb C}\), branching is
therefore constrained by the genus of \(X\). This is the bridge from elementary
complex analysis to the topology of compact Riemann surfaces.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The function \((z-1)^2/z\) has a double zero at one and simple poles at zero and infinity, as seen by substituting \(z=1/w\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the order of \((z^2+1)/(z^3-1)\) at infinity.

\begin{hint}
Use the local coordinate \(w=1/z\).
\end{hint}

\begin{solution}
The expression is \(w(1+w^2)/(1-w^3)\). The last ratio is nonzero at zero, giving a simple zero at infinity.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Forster, *Lectures on Riemann Surfaces*, chapter on compact Riemann surfaces, divisors and meromorphic functions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
