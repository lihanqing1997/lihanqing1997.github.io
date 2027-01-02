---
layout: note-detail
breadcrumb_child_label_en: "15. Conformal maps"
breadcrumb_child_label_fr: "15. Applications conformes"
breadcrumb_child_label_zh: "15. 共形映射"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/evaluation-of-integrals-by-residues/"
note_next_url: "/notes/complex-analysis/mobius-transformations/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Test local conformality.
{: .note-learning-goal}

### Angle preservation

\begin{definition}\label{definition-angle-preservation}
A holomorphic map \(f\) is conformal at \(a\) if \(f'(a)\ne0\). Its derivative is multiplication by the complex number \(f'(a)\), so infinitesimal lengths are scaled by \(|f'(a)|\) and angles are rotated by \(\arg f'(a)\).
\end{definition}

### Local inverse theorem

\begin{theorem}\label{theorem-local-inverse-theorem}
If \(f\) is holomorphic near \(a\) and \(f'(a)\ne0\), then \(f\) is biholomorphic between neighborhoods of \(a\) and \(f(a)\). The inverse is holomorphic and satisfies \((f^{-1})'(f(a))=1/f'(a)\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-local-inverse-theorem}
The Cauchy–Riemann equations make the real derivative at \(a\) multiplication by \(f'(a)\), with real determinant \(|f'(a)|^2>0\). Holomorphy gives continuous real partial derivatives, so the real inverse function theorem supplies neighborhoods with a continuous differentiable inverse. Shrink the source so \(f'\) stays nonzero. If \(w=f(z)\) and \(w'\to w\) then \(z'=f^{-1}(w')\to z\). The inverse difference quotient \((z'-z)/(w'-w)\) is the reciprocal of the original one and tends to \(1/f'(z)\). This proves complex differentiability throughout the target neighborhood.
\end{proof}

### Critical points

\begin{remark}\label{remark-critical-points}
If \(f'(a)=0\) and \(f(z)-f(a)=(z-a)^m g(z)\), \(m\ge2\), then locally the map multiplies angles by \(m\). Critical points are precisely where conformality fails.
\end{remark}

### Biholomorphic equivalence

\begin{definition}\label{definition-biholomorphic-equivalence}
Two domains are conformally equivalent if there is a bijective holomorphic map between them whose inverse is holomorphic. Such maps preserve analytic structure but not necessarily Euclidean size or shape.
\end{definition}

### Mapping boundaries

\begin{example}\label{example-mapping-boundaries}
The exponential map sends horizontal strips to annuli or punctured planes depending on the strip width. The map \(z\mapsto z^2\) sends a half-plane angle to a full-plane angle, illustrating angle multiplication at a critical point.
\end{example}

### Geometry from analysis

\begin{remark}\label{remark-geometry-from-analysis}
Conformal mapping theory is where complex differentiability becomes geometry: analytic formulas classify and transform planar shapes.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Local conformality and global injectivity

A holomorphic map with nonzero derivative is locally angle preserving and a
local diffeomorphism. A *conformal equivalence* between domains is a
biholomorphic map. Local conformality does not imply global injectivity:
\(e^z\) has no critical points but is \(2\pi i\)-periodic.

\begin{proposition}\label{proposition-local-conformality-and-global-injectivity}
If \(f:\Omega\to\Omega'\)
is holomorphic and injective, then \(f'(z)\ne0\) throughout \(\Omega\), and its
inverse is holomorphic with
\[
(f^{-1})'(f(z))=\frac1{f'(z)}.
\]
\end{proposition}

\begin{proof}\label{proof-1}
If \(f'\) vanished to order
\(m-1\), then locally
\(f(z)-f(a)=(z-a)^mg(z)\), \(m\ge2\), and nearby regular values would have
\(m\) preimages, contradicting injectivity. The real inverse function theorem
then gives a \(C^1\) inverse; its differential is multiplication by
\(1/f'(z)\), so it satisfies Cauchy--Riemann.
\end{proof}

### Boundary correspondence and transformed geometry

Conformal maps preserve angles but not lengths or areas:
\[
\mathrm{d}s_{\Omega'}=|f'(z)|\,\mathrm{d}s_\Omega,
\qquad
\mathrm{d}A_{\Omega'}=|f'(z)|^2\,\mathrm{d}A_\Omega.
\]
Harmonic functions pull back: if \(u\) is harmonic on \(\Omega'\), then
\(u\circ f\) is harmonic on \(\Omega\). This lets one transfer Dirichlet
problems and Green functions between conformally equivalent domains.

### Standard transformations

- \(z\mapsto (z-i)/(z+i)\) maps the upper half-plane to the unit disc.
- \(z\mapsto z^\alpha\), with a chosen logarithm branch, maps sectors to sectors and can straighten corners.
- \(z\mapsto e^z\) maps horizontal strips to sectors or annuli and the full plane to the punctured plane as a covering map.
- Joukowski's map \(z+\frac1z\) maps the exterior of the unit disc to the complement of a line segment, with branching at \(\pm1\).

### Conformal invariants

Simple connectedness, connectivity of complements, harmonic measure, and
the hyperbolic metric are conformally invariant in their natural senses.
Euclidean diameter and boundary smoothness are not. To disprove equivalence,
one seeks an invariant; to construct a map, one composes standard maps while
tracking domains and branch choices at every step.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The derivative of \(z^2\) is nonzero away from zero, where the local map rotates and scales. At zero it doubles arguments.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Where is \(z^3-3z\) locally conformal?

\begin{hint}
Find the critical points.
\end{hint}

\begin{solution}
The derivative \(3(z^2-1)\) vanishes exactly at \(1,-1\). All other finite points admit a conformal neighborhood.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 3–4 on conformality, linear transformations and Schwarz’s lemma.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
