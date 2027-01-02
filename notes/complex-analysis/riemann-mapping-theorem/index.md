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
Every nonempty simply connected proper domain \(U\subsetneq\mathbb C\) is biholomorphic to the unit disc. After choosing \(a\in U\), there is a unique biholomorphism \(f:U\to\mathbb D\) with \(f(a)=0\) and \(f'(a)>0\).
\end{theorem}

\begin{proof}\label{proof-1}
We first construct an injective holomorphic map to the disc. A nowhere-zero holomorphic \(h\) on \(U\) has a square root there. Indeed, a primitive \(L\) of \(h'/h\) exists by simple connectedness. Choose its additive constant so \(e^{L(a)}=h(a)\). Then \((he^{-L})'=0\) and \(he^{-L}=1\), so \(e^{L/2}\) works.

Pick \(b\notin U\) and take \(q(z)=\sqrt{z-b}\) using this construction. Squaring shows injectivity. Its open image contains a disc \(D(q(a),r)\) and misses \(D(-q(a),r)\), since opposite nonzero values would have equal squares and would come from the same point. Therefore \(z\mapsto r/(2(q(z)+q(a)))\) is injective with modulus at most \(1/2\). A disc automorphism sends its value at \(a\) to zero and a rotation makes its nonzero derivative positive.

Consider all injective holomorphic disc-valued maps with this normalization. The supremum \(M\) of their derivatives at \(a\) is positive and finite by the example and Cauchy's estimate on a fixed small circle about \(a\). By Montel's theorem in Chapter 21, a sequence approaching \(M\) has a subsequence converging locally uniformly to a holomorphic \(f\). Chapter 7 gives \(f'(a)=M\) and \(f(a)=0\). As \(|f|\le1\) and \(f\) is nonconstant, the maximum principle puts the image in the open disc.

If \(f(p)=f(q)\) for distinct \(p,q\), choose a small closed disc about \(p\) excluding \(q\) such that \(f-f(q)\) has no boundary zero. On that boundary \(f_n-f_n(q)\) converges uniformly to \(f-f(q)\) along the subsequence. Eventually the error is smaller than the positive minimum modulus there. Rouché gives a zero of \(f_n-f_n(q)\) in the disc, contradicting injectivity. Thus the limit belongs to the family.

The square-root improvement proved in the extremal-map argument below rules out an omitted value. The resulting bijection has holomorphic inverse. Indeed, at a point of local order \(m\) write \(f(z)-f(p)=(z-p)^m h(z)\) with \(h\) nonvanishing on a disc. A local logarithm as above gives an \(m\)th root of \(h\). In the local coordinate \((z-p)h(z)^{1/m}\), whose derivative at \(p\) is nonzero, the map is the \(m\)th power up to translation. Injectivity forces \(m=1\), so the inverse theorem applies everywhere. The normalized uniqueness argument below completes the proof.
\end{proof}

### Why proper matters

\begin{remark}\label{remark-why-proper-matters}
The whole plane is simply connected but not biholomorphic to \(\mathbb D\), because a bounded entire biholomorphic image would contradict Liouville's theorem. The theorem is exactly about proper simply connected plane domains.
\end{remark}

### Extremal construction

\begin{example}
The strict improvement can be seen on an explicit map. The injection \(z\mapsto z/2\) of the unit disc fixes zero and has derivative \(1/2\). It misses \(3/4\). Composing with \(\phi_{3/4}\), taking a holomorphic square root and normalizing again multiplies its derivative magnitude by \((1+3/4)/(2\sqrt{3/4})>1\), as computed below. Such a map cannot be extremal.
\end{example}

### Uniqueness

\begin{proposition}\label{proposition-uniqueness}
If two biholomorphisms onto the disc satisfy \(f(a)=g(a)=0\) and positive real derivative at \(a\), then \(g\circ f^{-1}\) is an automorphism of \(\mathbb D\) fixing \(0\), hence a rotation. The derivative normalization forces the rotation to be the identity.
\end{proposition}

\begin{proof}\label{proof-of-proposition-uniqueness}
Put \(H=g\circ f^{-1}\). Both \(H\) and its inverse fix zero. Schwarz's lemma applied in both directions implies \(|H(z)|=|z|\) throughout the disc, so \(H(z)=e^{i\theta}z\). The derivative at zero is \(g'(a)/f'(a)\), a positive real number. The only positive real number of modulus one is one. Thus \(H\) is the identity and \(g=f\).
\end{proof}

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

\begin{proof}\label{proof-of-theorem-riemann-mapping}
Apply the construction in the first theorem with \(U=\Omega\) and \(a=z_0\). The omitted point of the plane supplies the initial injection, and the compact convergence argument gives an injective map attaining the positive derivative supremum. The next proposition forces surjectivity. The local order argument in the first proof gives a holomorphic inverse. Two such maps differ by a disc rotation by the uniqueness proposition, and their positive derivatives force that rotation to be the identity.
\end{proof}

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

\begin{proof}\label{proof-2}
Suppose \(b\in\mathbb D\) is omitted. Then \(s=|b|\) lies strictly between zero and one because \(f(z_0)=0\). Put \(\phi_b(w)=(w-b)/(1-\overline b w)\). The nonvanishing function \(\phi_b\circ f\) has a holomorphic square root \(g\) by the logarithm construction in the first proof. Squaring shows \(g\) is injective and \(|g|<1\).

At \(z_0\) we have \(|g(z_0)|=\sqrt s\). Differentiate \(g^2=\phi_b\circ f\) and use \(\phi_b'(0)=1-s^2\) to get \(2\sqrt s\,|g'(z_0)|=(1-s^2)f'(z_0)\). Now set \(G=\phi_{g(z_0)}\circ g\). Since \(|\phi_c'(c)|=1/(1-|c|^2)\),
\[
\frac{|G'(z_0)|}{f'(z_0)}
=\frac{1-s^2}{2\sqrt s(1-s)}
=\frac{1+s}{2\sqrt s}>1.
\]
The last inequality is strict because \((1-\sqrt s)^2>0\). A rotation makes \(G'(z_0)\) positive without changing its magnitude. This gives an admissible map with larger derivative, contradicting maximality.
\end{proof}

### How the normalizations determine the map {#uniqueness-1}

\begin{proof}[Proof of normalized uniqueness.]\label{proof-3}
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
