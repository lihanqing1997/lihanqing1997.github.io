---
layout: note-detail
breadcrumb_child_label_en: "25. Dual geodesics and Pythagorean theorem"
breadcrumb_child_label_fr: "25. Géodésiques duales et théorème de Pythagore"
breadcrumb_child_label_zh: "25. 对偶测地线与毕达哥拉斯定理"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/canonical-divergence/"
note_next_url: "/notes/information-geometry/information-projections/"
note_kind: chapter
note_chapter: 25
---
{% capture lesson %}

**Learning goal.** Test a Pythagorean identity.
{: .note-learning-goal}

The generalized Pythagorean theorem is the geometric heart of information projection. It combines one primal geodesic, one dual geodesic, and Fisher orthogonality.

### Dual geodesics

In a dually flat manifold, primal and dual geodesics are straight in different coordinate systems.

\begin{definition}\label{definition-dual-geodesics}
A \(\nabla\)-geodesic is affine in \(\theta\)-coordinates. A \(\nabla^*\)-geodesic is affine in \(\eta\)-coordinates. These two notions of straightness are dual through \(g\).
\end{definition}

\begin{remark}\label{remark-dual-geodesics}
For exponential families, exponential geodesics are straight in natural parameters; mixture geodesics are straight in expectation or probability coordinates.
\end{remark}

### Three-point identity

The Pythagorean theorem follows from a Bregman three-point identity.

\begin{lemma}\label{lemma-three-point-identity}
For the canonical divergence,
\[
D(p,r)-D(p,q)-D(q,r)
=\langle \theta(q)-\theta(p),\,\eta(r)-\eta(q)\rangle.
\]
\end{lemma}

\begin{proof}\label{proof-1}
Write each divergence in Bregman form and cancel the potential terms. The remaining linear terms collect into the displayed pairing between primal and dual coordinate differences.
\end{proof}

### Generalized Pythagorean theorem

Orthogonality of primal and dual geodesics makes the three-point term vanish.

\begin{theorem}\label{theorem-generalized-pythagorean-theorem}
If the \(\nabla\)-geodesic from \(q\) to \(p\) and the \(\nabla^*\)-geodesic from \(q\) to \(r\) meet \(g\)-orthogonally at \(q\), then
\[
D(p,r)=D(p,q)+D(q,r).
\]
\end{theorem}

\begin{proof}\label{proof-2}
The tangent of the primal geodesic is represented by \(\theta(p)-\theta(q)\); the tangent of the dual geodesic is represented by \(\eta(r)-\eta(q)\). Orthogonality makes their pairing zero. The three-point identity then gives the equality.
\end{proof}

### Projection interpretation

Information projection is a Pythagorean footpoint in dual geometry.

\begin{remark}\label{remark-projection-interpretation}
Many maximum-likelihood, maximum-entropy, and variational projection statements are concrete versions of this theorem.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Primal and dual affine segments

In dual affine coordinates, the \(\nabla\)-geodesic from \(p\) to \(q\) is
straight in \(\theta\),
\[
\theta(t)=(1-t)\theta(p)+t\theta(q),
\]
whereas the \(\nabla^*\)-geodesic is straight in \(\eta\). These paths need not
coincide. Their tangent pairing is especially simple because
\(g(\partial_{\theta^i},\partial_{\eta_j})=\delta_i^j\).

### The exact three-point relation

\begin{theorem}\label{theorem-the-exact-three-point-relation}
For any \(p,q,r\),
\[
\mathcal D(p,r)
=\mathcal D(p,q)+\mathcal D(q,r)
+\{\theta(p)-\theta(q)\}^\top
\{\eta(q)-\eta(r)\}.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Write all three canonical
divergences as
\(\psi(\theta_a)+\varphi(\eta_b)-\theta_a^\top\eta_b\). Potential terms cancel,
leaving the displayed cross pairing.
\end{proof}

\begin{corollary}[Pythagorean theorem]\label{corollary-pythagorean-theorem}
If the
primal geodesic \(q\to p\) is orthogonal at \(q\) to the dual geodesic
\(q\to r\), then
\[
\mathcal D(p,r)=\mathcal D(p,q)+\mathcal D(q,r).
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-pythagorean-theorem}
Subtract the two shorter divergences from \(\mathcal D(p,r)\) using the canonical formula. Legendre equality at \(q\) leaves \((\theta(p)-\theta(q))^\top(\eta(q)-\eta(r))\). In the paired affine coordinates the metric contracts a primal and dual vector by their ordinary coordinate pairing. The two geodesic initial velocities have precisely these displacements up to reversal of the second. Orthogonality therefore makes the remainder zero.
\end{proof}

The cross term is exactly the metric pairing of the two initial tangent
vectors because one is represented in \(\theta\)-coordinates and the other in
\(\eta\)-coordinates.

### Affine submanifolds and projection

\begin{theorem}\label{theorem-affine-submanifolds-and-projection}
Let \(\mathcal C\) be closed
and primal affine, and let \(q\) minimize \(\mathcal D(p,\cdot)\) over
\(\mathcal C\) in the orientation matching the dual normal. Then the dual
geodesic from \(q\) to \(p\) is orthogonal to
\(T_q\mathcal C\), and for \(r\in\mathcal C\),
\[
\mathcal D(p,r)
=\mathcal D(p,q)+\mathcal D(q,r).
\]
\end{theorem}

\begin{proof}\label{proof-4}
First-order optimality says the
gradient of the objective at \(q\) annihilates every tangent direction in the
affine set. Under Legendre duality that gradient is the dual-coordinate
displacement from \(q\) to \(p\). Hence the required orthogonality holds, and
the three-point theorem gives equality.
\end{proof}

For merely convex sets, first-order optimality gives a nonnegative cross
term rather than zero, producing a Pythagorean inequality. This distinction is
the geometric difference between affine and convex constraints.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For half squared distance the points \((0,0),(2,0),(2,3)\) give total divergence \(13/2=2+9/2\) because the legs are orthogonal.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the last point by \((3,3)\). Find the discrepancy.

\begin{hint}
Compute the dot product of the two legs.
\end{hint}

\begin{solution}
The legs \((2,0),(1,3)\) have product two. The full divergence is nine and the leg sum is seven, a gap of two.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, treatment of dually flat spaces, canonical divergences and the projection theorem.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
