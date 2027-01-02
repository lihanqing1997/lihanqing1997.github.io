---
layout: note-detail
breadcrumb_child_label_en: "15. Submanifold geometry"
breadcrumb_child_label_fr: "15. Géométrie des sous-variétés"
breadcrumb_child_label_zh: "15. 子流形几何"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/curvature-tensors/"
note_next_url: "/notes/differential-geometry/lie-groups-and-lie-algebras/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Separate intrinsic and extrinsic curvature.
{: .note-learning-goal}

An embedded submanifold inherits an intrinsic metric, but its bending in
the ambient manifold is captured by the second fundamental form. The Gauss,
Codazzi, and Ricci equations relate intrinsic curvature to this extrinsic
data.

### Tangential and normal decomposition

Let \(i:M^m\hookrightarrow(\overline M^{m+k},\overline g)\) be an isometric
immersion. Along \(M\),
\[
T\overline M|_M=TM\oplus NM.
\]
For tangent fields \(X,Y\), decompose the ambient derivative:
\[
\overline\nabla_XY=\nabla_XY+\mathrm{II}(X,Y),
\]
where \(\nabla_XY\) is tangential and
\(\mathrm{II}(X,Y)\in NM\) is the second fundamental form.

\begin{proposition}\label{proposition-tangential-and-normal-decomposition}
The tangential component
is the Levi-Civita connection of the induced metric, and
\(\mathrm{II}\) is a symmetric \(NM\)-valued bilinear form.
\end{proposition}

\begin{proof}\label{proof-1}
Orthogonal projection preserves
the connection rules. Ambient metric compatibility descends to the
tangential component. Ambient torsion-freeness gives
\[
0=\overline\nabla_XY-\overline\nabla_YX-[X,Y].
\]
Separating tangential and normal components proves both that \(\nabla\) is
torsion free and that \(\mathrm{II}(X,Y)=\mathrm{II}(Y,X)\).
\end{proof}

### Shape operator and mean curvature

For a normal field \(\nu\), the Weingarten equation is
\[
\overline\nabla_X\nu=-A_\nu X+\nabla_X^\perp\nu,
\]
and
\[
g(A_\nu X,Y)=\overline g(\mathrm{II}(X,Y),\nu).
\]
For a hypersurface with unit normal \(\nu\), eigenvalues of \(A=A_\nu\) are
the principal curvatures. The mean-curvature vector is
\[
H=\frac1m\operatorname{tr}_g\mathrm{II}.
\]
The immersion is minimal exactly when \(H=0\).

\begin{example}[round sphere]\label{example-round-sphere}
For
\(S^m(r)\subset\mathbb R^{m+1}\) with outward normal \(\nu=x/r\),
\[
\overline\nabla_X\nu=\frac1rX.
\]
With the convention above, \(A=-r^{-1}I\) and
\(\mathrm{II}(X,Y)=-r^{-1}g(X,Y)\nu\). Reversing the normal reverses these
signs but not the intrinsic curvature.
\end{example}

### Gauss and Codazzi equations

\begin{theorem}[Gauss equation]\label{theorem-gauss-equation}
\[
\begin{aligned}
g(R(X,Y)Z,W)
={}&\overline g(\overline R(X,Y)Z,W)\\
&+\overline g(\mathrm{II}(X,W),\mathrm{II}(Y,Z))
-\overline g(\mathrm{II}(X,Z),\mathrm{II}(Y,W)).
\end{aligned}
\]
\end{theorem}

\begin{proof}\label{proof-2}
Expand
\(\overline R(X,Y)Z\) using
\(\overline\nabla_XY=\nabla_XY+\mathrm{II}(X,Y)\), then take its tangential
component and pair with \(W\). Derivatives of \(\mathrm{II}\) contribute only
normal components; the tangential parts of differentiating a normal field are
converted to shape operators by the Weingarten equation.
\end{proof}

For a surface in \(\mathbb R^3\), the ambient curvature vanishes and the
Gauss equation gives
\[
K=\det A=k_1k_2.
\]
Thus Gaussian curvature, apparently defined through bending in space, is
intrinsic. This is Gauss's *Theorema Egregium*.

The Codazzi equation controls covariant derivatives of \(\mathrm{II}\):
\[
(\nabla_X\mathrm{II})(Y,Z)-(\nabla_Y\mathrm{II})(X,Z)
=(\overline R(X,Y)Z)^\perp.
\]
Together with the normal Ricci equation, these are the compatibility
conditions for reconstructing an immersion from first and second fundamental
forms.

### First variation of volume

\begin{theorem}\label{theorem-first-variation-of-volume}
For a compactly supported normal variation with field \(V\), interpreting the change in volume on a compact region containing the support,
\[
\left.\frac{\mathrm{d}}{\mathrm{d}t}\right|_0
\operatorname{Vol}(M_t)
=-m\int_M\overline g(H,V)\,\mathrm{d}V_g.
\]
Hence minimal submanifolds are precisely critical points of volume.
\end{theorem}

\begin{proof}\label{proof-of-theorem-first-variation-of-volume}
At time zero take an orthonormal tangent frame \(e_i\). Differentiating the induced metric in the variation gives \(\dot g_{ij}=\langle\overline\nabla_{e_i}V,e_j\rangle+\langle e_i,\overline\nabla_{e_j}V\rangle\) by commuting the parameter directions. The derivative of the volume density is half the metric trace of this expression times the density.

Differentiating \(\langle V,e_i\rangle=0\) along \(e_i\) turns the trace factor into \(-\sum_i\langle V,\mathrm{II}(e_i,e_i)\rangle=-m\langle V,H\rangle\). Integrate over the compact support. If \(H\) vanishes all first variations vanish. Conversely test with \(V\) equal to \(H\) times a nonnegative smooth cutoff near any point with \(H\ne0\), using the normal exponential variation. This gives a strictly negative derivative.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A round cylinder of radius two has principal curvatures zero and \(1/2\) up to normal sign. Their product is zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What is the magnitude of its mean curvature under the average convention?

\begin{hint}
Average the principal curvatures.
\end{hint}

\begin{solution}
Taking half their sum gives magnitude \(1/4\), even though Gaussian curvature vanishes.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Riemannian Manifolds*, 2nd ed., Chapters 2 and 4–8 on metrics, connections, geodesics and curvature.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
