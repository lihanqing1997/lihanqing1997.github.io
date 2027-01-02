---
layout: note-detail
breadcrumb_child_label_en: "17. Schwarz lemma and automorphisms of the disk"
breadcrumb_child_label_fr: "17. Lemme de Schwarz et automorphismes du disque"
breadcrumb_child_label_zh: "17. 施瓦茨引理与圆盘自同构"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/mobius-transformations/"
note_next_url: "/notes/complex-analysis/harmonic-functions/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Normalize a disk automorphism.
{: .note-learning-goal}

### Schwarz lemma

\begin{theorem}\label{theorem-schwarz-lemma}
If \(f:\mathbb D\to\mathbb D\) is holomorphic and \(f(0)=0\), then \(|f(z)|\le |z|\) and \(|f'(0)|\le1\). If equality occurs at a nonzero point or in the derivative, then \(f(z)=e^{i\theta}z\).
\end{theorem}

<span id="proof-by-maximum-principle"></span>

\begin{proof}\label{proof-1}
Define \(g(z)=f(z)/z\) for \(z\ne0\), and set \(g(0)=f'(0)\). The removable singularity theorem makes \(g\) holomorphic. On \(|z|=r\), \(|g(z)|\le1/r\); letting \(r\uparrow1\) gives \(|g|\le1\).

On each disc of radius \(r\) the boundary estimate extends to its interior by the maximum principle, so the limit applies at every fixed point \(|z|<1\). At zero it yields the derivative bound and elsewhere the bound on \(f\) after multiplication by \(|z|\). Either equality case gives an interior value of \(g\) of modulus one. The maximum principle now makes \(g\) constant of modulus one, hence \(f(z)=e^{i\theta}z\).
\end{proof}

### Automorphisms of the disc

\begin{theorem}\label{theorem-automorphisms-of-the-disc}
Every biholomorphic automorphism of \(\mathbb D\) has the form \[ e^{i\theta}\frac{z-a}{1-\overline a z},\qquad |a|<1. \] Compose with the automorphism sending \(a\) to \(0\), then apply Schwarz's lemma.
\end{theorem}

\begin{proof}\label{proof-of-theorem-automorphisms-of-the-disc}
Put \(\phi_a(z)=(z-a)/(1-\overline a z)\). Subtracting squared moduli gives \(1-|\phi_a(z)|^2=(1-|a|^2)(1-|z|^2)/|1-\overline a z|^2\). The inverse is \(\phi_{-a}\), so this is a disc automorphism. For a given automorphism \(F\) take \(a=F^{-1}(0)\). Both \(H=F\circ\phi_a^{-1}\) and \(H^{-1}\) fix zero. Schwarz's lemma gives \(|H(z)|\le|z|\) and \(|z|\le|H(z)|\) on applying it to the inverse at \(H(z)\). Equality gives a rotation. Composing on the right by \(\phi_a\) proves the formula.
\end{proof}

### Schwarz-Pick estimate

\begin{theorem}\label{theorem-schwarz-pick-estimate}
Holomorphic maps \(f:\mathbb D\to\mathbb D\) contract the pseudohyperbolic metric: \[ \left|\frac{f(z)-f(w)}{1-\overline{f(w)}f(z)}\right|\le \left|\frac{z-w}{1-\overline w z}\right|. \]
\end{theorem}

\begin{proof}\label{proof-of-theorem-schwarz-pick-estimate}
Fix \(w\) in the disc and let \(\phi_w\) be the preceding automorphism. The holomorphic self-map \(\phi_{f(w)}\circ f\circ\phi_w^{-1}\) fixes zero. Apply Schwarz's lemma at \(\phi_w(z)\) to obtain \(|\phi_{f(w)}(f(z))|\le|\phi_w(z)|\). Substitution gives the displayed bound, with nonzero denominators since the products inside them have modulus less than one.
\end{proof}

### Fixed points

\begin{corollary}\label{corollary-fixed-points}
A disc automorphism fixing an interior point is conjugate by a disc automorphism to a rotation. A nonidentity automorphism has at most one fixed point inside the disc.
\end{corollary}

\begin{proof}\label{proof-of-corollary-fixed-points}
If \(F(a)=a\) then \(\phi_a\circ F\circ\phi_a^{-1}\) fixes zero. By the classification above this is a rotation. A second fixed point would give a nonzero \(w\) with \(e^{i\theta}w=w\), forcing \(e^{i\theta}=1\) and hence \(F\) to be the identity.
\end{proof}

### Geometric meaning

\begin{remark}\label{remark-geometric-meaning}
Schwarz-Pick turns holomorphic self-maps into contractions for the intrinsic geometry of the disc. This is the beginning of complex hyperbolic geometry.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Schwarz lemma and equality

\begin{theorem}[Schwarz]\label{theorem-schwarz}
If
\(f:\mathbb D\to\mathbb D\) is holomorphic and \(f(0)=0\), then
\[
|f(z)|\le|z|,\qquad |f'(0)|\le1.
\]
If equality holds at one nonzero point or in the derivative bound, then
\(f(z)=e^{i\alpha}z\).
\end{theorem}

\begin{proof}\label{proof-2}
Define
\(g(z)=f(z)/z\) for \(z\ne0\) and \(g(0)=f'(0)\). For \(0<r<1\), the maximum
principle on \(|z|\le r\) gives \(|g(z)|\le1/r\); let \(r\uparrow1\). Equality
at an interior point makes \(g\) constant of unit modulus.
\end{proof}

### Normalization by a disk automorphism {#automorphisms-of-the-disc-1}

For \(a\in\mathbb D\),
\[
\phi_a(z)=\frac{a-z}{1-\bar a z}
\]
is an involutive automorphism exchanging \(0\) and \(a\). Every automorphism of
\(\mathbb D\) is
\[
e^{i\theta}\phi_a(z).
\]
Indeed, compose an automorphism with \(\phi_{f(0)}\) to fix zero and apply
Schwarz to the map and its inverse.

### Schwarz--Pick and the pseudohyperbolic metric

\begin{theorem}[Schwarz--Pick]\label{theorem-schwarz-pick}
Every
holomorphic \(f:\mathbb D\to\mathbb D\) satisfies
\[
\left|
\frac{f(z)-f(w)}{1-\overline{f(w)}f(z)}
\right|
\le
\left|\frac{z-w}{1-\bar wz}\right|,
\]
and
\[
\frac{|f'(z)|}{1-|f(z)|^2}
\le\frac1{1-|z|^2}.
\]
Equality at one nontrivial pair or derivative point occurs exactly for disc
automorphisms.
\end{theorem}

\begin{proof}\label{proof-3}
Apply Schwarz's lemma to
\[
\phi_{f(w)}\circ f\circ\phi_w,
\]
which fixes \(0\). The value inequality is Schwarz's bound. Differentiate at
zero and use
\(|\phi_a'(a)|=1/(1-|a|^2)\) to obtain the infinitesimal inequality. Equality
uses the equality case of Schwarz.
\end{proof}

The line element
\[
\mathrm{d}s_{\mathbb D}=\frac{2|\mathrm{d}z|}{1-|z|^2}
\]
is therefore contracted by holomorphic self-maps and preserved by
automorphisms. Its integrated distance is
\[
d_{\mathbb D}(z,w)
=2\operatorname{artanh}
\left|\frac{z-w}{1-\bar wz}\right|.
\]

### Denjoy--Wolff behavior

If a holomorphic self-map of the disc is not an elliptic automorphism, its
iterates converge locally uniformly to a unique point in
\(\overline{\mathbb D}\), the Denjoy--Wolff point. Schwarz--Pick supplies the
metric contraction behind this theorem, though boundary fixed-point analysis
is needed when the limit lies on \(\partial\mathbb D\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For real \(a=1/2\), \((z-a)/(1-az)\) sends \(a\) to zero and zero to \(-1/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can a disk self-map fixing zero send \(1/4\) to \(1/2\)?

\begin{hint}
Use Schwarz's inequality.
\end{hint}

\begin{solution}
It requires \(|f(1/4)|\le1/4\). The proposed image is too large.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 3–4 on conformality, linear transformations and Schwarz’s lemma.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
