---
layout: note-detail
breadcrumb_child_label_en: "13. Dual connections"
breadcrumb_child_label_fr: "13. Connexions duales"
breadcrumb_child_label_zh: "13. 对偶联络"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/geodesics-parallel-transport/"
note_next_url: "/notes/information-geometry/statistical-manifolds-cubic-tensor/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Derive a dual connection coefficient.
{: .note-learning-goal}

Dual connections are paired through the metric. They let information geometry carry two compatible notions of straightness, typically mixture and exponential.

### Metric duality

The definition of duality says that differentiating an inner product can be split between two connections.

\begin{definition}\label{definition-metric-duality}
Two affine connections \(\nabla\) and \(\nabla^*\) are dual with respect to \(g\) if
\[
Xg(Y,Z)=g(\nabla_XY,Z)+g(Y,\nabla_X^*Z)
\]
for all vector fields \(X,Y,Z\).
\end{definition}

\begin{proposition}\label{proposition-metric-duality}
If \(\nabla\) is torsion-free, then the dual connection \(\nabla^*\), when it exists, is uniquely determined by \(g\) and \(\nabla\).
\end{proposition}

\begin{proof}\label{proof-1}
For fixed \(X,Z\), the defining identity determines the covector \(Y\mapsto g(Y,\nabla_X^*Z)\). Nondegeneracy of \(g\) identifies this covector with a unique vector \(\nabla_X^*Z\).
\end{proof}

### Average connection

The Levi-Civita connection is the midpoint of a dual pair.

\begin{theorem}\label{theorem-average-connection}
If \(\nabla\) and \(\nabla^*\) are torsion-free and dual, then
\[
\nabla^{(0)}=\frac12(\nabla+\nabla^*)
\]
is the Levi-Civita connection of \(g\).
\end{theorem}

\begin{proof}\label{proof-2}
The average connection is torsion-free. Adding the duality identity to the same identity with \(\nabla\) and \(\nabla^*\) exchanged shows that \(\nabla^{(0)}g=0\). By uniqueness of the torsion-free metric connection, it is Levi-Civita.
\end{proof}

### Dual geodesic coordinates

Dual flatness supplies primal and dual affine coordinate systems.

\begin{definition}\label{definition-dual-geodesic-coordinates}
A pair \((\nabla,\nabla^*)\) is dually flat if both connections are flat and dual with respect to \(g\). Coordinates affine for \(\nabla\) and \(\nabla^*\) are called dual affine coordinates.
\end{definition}

\begin{remark}\label{remark-dual-geodesic-coordinates}
Exponential-family natural parameters and expectation parameters are the basic statistical example.
\end{remark}

### Pythagorean geometry

Duality is the reason orthogonal projection identities involve one geodesic of each type.

\begin{remark}\label{remark-pythagorean-geometry}
The generalized Pythagorean theorem uses a \(\nabla\)-geodesic and a \(\nabla^*\)-geodesic meeting orthogonally under \(g\).
\end{remark}

<!-- rigorous-expansion-2026 -->

### The defining identity for conjugate connections {#metric-duality-1}

\begin{definition}\label{definition-metric-duality-2}
Connections \(\nabla\) and
\(\nabla^*\) are dual with respect to \(g\) if
\[
Xg(Y,Z)=g(\nabla_XY,Z)+g(Y,\nabla_X^*Z)
\]
for all vector fields \(X,Y,Z\).
\end{definition}

\begin{proposition}\label{proposition-metric-duality-2}
Given \(g\) and
\(\nabla\), there is a unique dual connection. In coordinates with lowered
last index \(\Gamma_{ijk}=g_{k\ell}\Gamma^\ell{}_{ij}\),
\[
\Gamma^*_{ikj}=\partial_i g_{jk}-\Gamma_{ijk}.
\]
Moreover \((\nabla^*)^*=\nabla\).
\end{proposition}

\begin{proof}\label{proof-3}
Apply the defining identity to
\(X=\partial_i,Y=\partial_j,Z=\partial_k\):
\[
\partial_i g_{jk}=\Gamma_{ijk}+\Gamma^*_{ikj}.
\]
Nondegeneracy of \(g\) uniquely determines the upper-index coefficients.
Solving the same equation for \(\Gamma\) proves involution.
\end{proof}

### The Levi--Civita midpoint

\begin{theorem}\label{theorem-the-levi-civita-midpoint}
If \(\nabla\) and
\(\nabla^*\) are torsion free, then
\[
\nabla^{(0)}=\frac12(\nabla+\nabla^*)
\]
is the Levi--Civita connection. Their difference
\(K=\tfrac12(\nabla-\nabla^*)\) satisfies that
\[
C(X,Y,Z)=2g(K_XY,Z)
\]
is totally symmetric.
\end{theorem}

\begin{proof}\label{proof-4}
The average is torsion free.
Adding the two duality identities with \(Y,Z\) interchanged shows
\(\nabla^{(0)}g=0\), so uniqueness identifies the Levi--Civita connection.
Subtracting them and using both torsion-free conditions gives symmetry in
\(X,Y\); metric duality gives symmetry in \(Y,Z\), hence total symmetry.
\end{proof}

### Curvature duality

\begin{proposition}\label{proposition-curvature-duality}
Curvature tensors of dual
connections satisfy
\[
g(R^\nabla(X,Y)Z,W)
=-g(Z,R^{\nabla^*}(X,Y)W).
\]
Therefore \(\nabla\) is flat if and only if \(\nabla^*\) is flat.
\end{proposition}

\begin{proof}\label{proof-of-proposition-curvature-duality}
Expand \(XYg(Z,W)\) twice by duality. It equals \(g(\nabla_X\nabla_Y Z,W)+g(\nabla_Y Z,\nabla_X^*W)+g(\nabla_X Z,\nabla_Y^*W)+g(Z,\nabla_X^*\nabla_Y^*W)\). Subtract the expression with \(X,Y\) exchanged. The two mixed terms cancel. Subtract the duality formula for \([X,Y]g(Z,W)\) and the left side becomes zero. The remaining two terms are the curvature pairings. Nondegeneracy of \(g\) gives the equivalence of vanishing curvatures.
\end{proof}

This identity follows by differentiating the duality relation twice and
antisymmetrizing in \(X,Y\). It explains why dual flatness is a paired
phenomenon rather than two unrelated assumptions.

### Dual parallel transport

If \(V\) is \(\nabla\)-parallel and \(W\) is \(\nabla^*\)-parallel along the
same curve, then
\[
\frac{\mathrm{d}}{\mathrm{d}t}g(V,W)=0.
\]
Neither transport need preserve lengths separately; what is preserved is their
dual pairing. This is the transport-level counterpart of primal and dual affine
coordinates.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For scalar metric \(g(x)=e^{2x}\), duality requires \(\Gamma+\Gamma^*=g'/g=2\). A flat coefficient zero has dual coefficient two in this chart.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Which coefficient is self-dual?

\begin{hint}
Equate the two coefficients.
\end{hint}

\begin{solution}
Twice the common coefficient must equal two. Thus both equal one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, chapters on differential geometry and dual connections. Compare the metric and the two connection coefficients in the same coordinates.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
