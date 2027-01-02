---
layout: note-detail
breadcrumb_child_label_en: "19. Riemann mapping theorem"
breadcrumb_child_label_fr: "19. Théorème de représentation conforme de Riemann"
breadcrumb_child_label_zh: "19. 黎曼映射定理"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/harmonic-functions/"
note_next_url: "/notes/complex-analysis/analytic-continuation/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Fix the ambiguity of a conformal map.
{: .note-learning-goal}

### Statement

\begin{theorem}\label{theorem-statement}
Every nonempty simply connected proper domain \(U\subsetneq\mathbb C\) is biholomorphic to the unit disc. After choosing \(a\in U\), there is a unique map \(f:U\to\mathbb D\) with \(f(a)=0\) and \(f'(a)>0\).
\end{theorem}

### Why proper matters

\begin{remark}\label{remark-why-proper-matters}
The whole plane is simply connected but not biholomorphic to \(\mathbb D\), because a bounded entire biholomorphic image would contradict Liouville's theorem. The theorem is exactly about proper simply connected plane domains.
\end{remark}

### Extremal construction

\begin{proof}
Normalize maps \(f:U\to\mathbb D\) with \(f(a)=0\), and maximize \(|f'(a)|\). Normal families give a locally uniform limit of a maximizing sequence. One then proves the extremal map is injective and onto; otherwise a square-root or automorphism modification improves the derivative.
\end{proof}

### Uniqueness

\begin{proposition}\label{proposition-uniqueness}
If two normalized maps satisfy \(f(a)=g(a)=0\) and positive real derivative at \(a\), then \(g\circ f^{-1}\) is an automorphism of \(\mathbb D\) fixing \(0\), hence a rotation. The derivative normalization forces the rotation to be the identity.
\end{proposition}

### Boundary behavior

\begin{remark}\label{remark-boundary-behavior}
The theorem is an interior conformal classification. Extending the map continuously or smoothly to the boundary requires additional hypotheses such as Jordan boundary or smooth boundary.
\end{remark}

### Consequences

\begin{example}\label{example-consequences}
Simply connected domains such as half-planes, strips, and slit planes are all conformally equivalent to the disc, although explicit maps may require exponentials, square roots, or more delicate constructions.
\end{example}

<!-- rigorous-expansion-2026 -->

### Statement and normalization

\begin{theorem}[Riemann mapping]\label{theorem-riemann-mapping}
Every
nonempty simply connected proper domain
\(\Omega\subsetneq\mathbb C\) is biholomorphic to the unit disc. Given
\(z_0\in\Omega\), there is a unique such map \(f\) satisfying
\[
f(z_0)=0,\qquad f'(z_0)>0.
\]
\end{theorem}

Properness is necessary because every bounded entire function is constant,
so \(\mathbb C\) cannot be biholomorphic to \(\mathbb D\). Simple
connectedness is preserved by homeomorphisms.

### Selecting and analyzing the extremal map {#extremal-construction-1}

Let \(\mathcal F\) be the family of injective holomorphic maps
\(f:\Omega\to\mathbb D\) with \(f(z_0)=0\) and \(f'(z_0)>0\). It is nonempty:
choose \(a\notin\Omega\), take a holomorphic square root of \(z-a\), use its
separation from one reflected value, and compose with a Möbius map into the
disc.

\begin{theorem}[extremal map is onto]\label{theorem-extremal-map-is-onto}
A map
\(f\in\mathcal F\) maximizing \(f'(z_0)\) is surjective onto \(\mathbb D\).
\end{theorem}

\begin{proof}
Montel's theorem gives a locally
uniformly convergent maximizing subsequence. Hurwitz preserves injectivity for
the nonconstant limit, so an extremal exists. If \(a\in\mathbb D\setminus
f(\Omega)\), then \(\phi_a\circ f\) is nonvanishing. Since \(\Omega\) is simply
connected it has a holomorphic square root \(g\). Compose \(g\) with a disc
automorphism sending \(g(z_0)\) to zero and normalize rotation. The resulting
map lies in \(\mathcal F\) and Schwarz's lemma applied to the inverse
construction shows its derivative at \(z_0\) is larger, contradicting
extremality. Hence no point is omitted.
\end{proof}

### How the normalizations determine the map {#uniqueness-1}

\begin{proof}[Proof of normalized uniqueness.]
If
\(f,g\) are normalized maps, then \(g\circ f^{-1}\) is a disc automorphism
fixing zero. It is a rotation by Schwarz's lemma. Positivity of the derivatives
forces that rotation to be the identity.
\end{proof}

### Boundary extension

The theorem itself concerns interiors. Carathéodory's theorem says a
Riemann map extends to a homeomorphism of closures when the boundary is a Jordan
curve. More generally, continuous extension is governed by local connectivity
of the boundary, and prime ends provide the correct boundary object for
arbitrary simply connected domains. Smooth boundaries yield stronger
differentiability of the extension.

### Consequences for simply connected domains {#consequences-1}

Pulling the disc's Poisson kernel, Green function, and hyperbolic metric back
to \(\Omega\) solves boundary and metric problems conformally. The map is rarely
explicit; its force is classification and existence rather than a computational
formula.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The disk \(|z-2|<3\) maps to the unit disk by \((z-2)/3\), with positive derivative and center sent to zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Prove uniqueness with those two normalizations.

\begin{hint}
Compose one map with the inverse of the other.
\end{hint}

\begin{solution}
The resulting disk automorphism fixes zero and is a rotation by Schwarz applied both ways. Positive derivative makes the rotation the identity.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapter 6 on the Riemann mapping theorem.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
