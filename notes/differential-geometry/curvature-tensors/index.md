---
layout: note-detail
breadcrumb_child_label_en: "14. Curvature tensors"
breadcrumb_child_label_fr: "14. Tenseurs de courbure"
breadcrumb_child_label_zh: "14. 曲率张量"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/geodesics-and-exponential-map/"
note_next_url: "/notes/differential-geometry/submanifold-geometry/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Compute scalar curvature in constant curvature.
{: .note-learning-goal}

Curvature measures the failure of covariant derivatives to commute and the
failure of parallel transport to be path independent. Its contractions
control volume, geodesic deviation, and the geometry of the metric itself.

### Riemann curvature

\begin{definition}\label{definition-riemann-curvature}
With the convention used
here,
\[
R(X,Y)Z
=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z.
\]
The \((0,4)\)-tensor is
\[
\operatorname{Rm}(X,Y,Z,W)=g(R(X,Y)Z,W).
\]
\end{definition}

\begin{proposition}\label{proposition-riemann-curvature}
\(R\) is
\(C^\infty(M)\)-linear in all three arguments and hence is a tensor.
\end{proposition}

\begin{proof}\label{proof-1}
Expand, for example,
\(R(fX,Y)Z\). Derivatives of \(f\) from the first two terms cancel those from
\([fX,Y]=f[X,Y]-Y(f)X\). The other slots are similar. This cancellation is
why the bracket term is required.
\end{proof}

In coordinates,
\[
R^\ell{}_{kij}
=\partial_i\Gamma^\ell_{jk}-\partial_j\Gamma^\ell_{ik}
+\Gamma^m_{jk}\Gamma^\ell_{im}
-\Gamma^m_{ik}\Gamma^\ell_{jm}.
\]

### Symmetries and Bianchi identities

\begin{theorem}\label{theorem-symmetries-and-bianchi-identities}
For the Levi-Civita
connection,
\[
\begin{aligned}
\operatorname{Rm}(X,Y,Z,W)&=-\operatorname{Rm}(Y,X,Z,W),\\
\operatorname{Rm}(X,Y,Z,W)&=-\operatorname{Rm}(X,Y,W,Z),\\
\operatorname{Rm}(X,Y,Z,W)&=\operatorname{Rm}(Z,W,X,Y),
\end{aligned}
\]
and
\[
R(X,Y)Z+R(Y,Z)X+R(Z,X)Y=0.
\]
The covariant derivative satisfies the second Bianchi identity
\[
(\nabla_XR)(Y,Z)+(\nabla_YR)(Z,X)+(\nabla_ZR)(X,Y)=0.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-symmetries-and-bianchi-identities}
Compute at a point in normal coordinates with \(R(X,Y)=[\nabla_X,\nabla_Y]-\nabla_{[X,Y]}\). Christoffel symbols and first metric derivatives vanish there. Lowering the last index gives \(2R_{ijkl}=g_{jl,ik}-g_{jk,il}-g_{il,jk}+g_{ik,jl}\) where commas denote partial derivatives. This follows by differentiating the Christoffel formula and subtracting with \(i,j\) exchanged. Symmetry of the metric and commuting partials give both skew symmetries and pair interchange.

The cyclic sum over \(i,j,k\) cancels every second derivative with its opposite, proving the first Bianchi identity. For the second use the full curvature expression \(\partial_i\Gamma_j-\partial_j\Gamma_i+[\Gamma_i,\Gamma_j]\). At the chosen point every derivative of the product terms contains a zero Christoffel factor. Covariant differentiation reduces there to ordinary differentiation. The cyclic sum of \(\partial_k(\partial_i\Gamma_j-\partial_j\Gamma_i)\) vanishes by equality of mixed partials. Tensoriality extends the identities to every frame.
\end{proof}

### Sectional, Ricci, and scalar curvature

\begin{definition}\label{definition-sectional-ricci-and-scalar-curvature}
For a two-plane
\(\sigma=\operatorname{span}(u,v)\),
\[
K(\sigma)=
\frac{\operatorname{Rm}(u,v,v,u)}
{|u|^2|v|^2-g(u,v)^2}.
\]
For an orthonormal frame \((e_i)\),
\[
\operatorname{Ric}(X,Y)=\sum_i\operatorname{Rm}(e_i,X,Y,e_i),
\qquad
\operatorname{Scal}=\sum_i\operatorname{Ric}(e_i,e_i).
\]
\end{definition}

Sectional curvature determines the full Riemann tensor. Ricci curvature is
its trace and governs infinitesimal volume distortion; scalar curvature is a
second trace.

\begin{example}[constant curvature]\label{example-constant-curvature}
A
manifold has constant sectional curvature \(\kappa\) exactly when
\[
\operatorname{Rm}(X,Y,Z,W)
=\kappa\bigl(g(X,W)g(Y,Z)-g(X,Z)g(Y,W)\bigr).
\]
Then \(\operatorname{Ric}=(n-1)\kappa g\) and
\(\operatorname{Scal}=n(n-1)\kappa\). Euclidean space, the round sphere, and
hyperbolic space realize \(\kappa=0,1,-1\) after scaling.
\end{example}

### Geodesic deviation

\begin{theorem}[Jacobi equation]\label{theorem-jacobi-equation}
The
variational field \(J\) of a variation through geodesics satisfies
\[
\frac{D^2J}{\mathrm{d}t^2}+R(J,\dot\gamma)\dot\gamma=0.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-jacobi-equation}
Let \(T\) and \(J\) be the time and variation fields of the two-parameter map. Their parameter directions commute. Hence \(\nabla_J T=\nabla_T J\) by torsion freedom. Differentiate \(\nabla_T T=0\) along the variation and use the curvature commutator. This gives \(0=\nabla_T\nabla_J T+R(J,T)T=\nabla_T^2 J+R(J,T)T\). Restrict to the central geodesic.
\end{proof}

Positive sectional curvature focuses nearby geodesics; negative curvature
separates them. Jacobi fields also identify the differential of the
exponential map and its singular points, called conjugate points.

### Contracted Bianchi identity

Contracting the second Bianchi identity gives
\[
\operatorname{div}\!\left(
\operatorname{Ric}-\tfrac12\operatorname{Scal}\,g
\right)=0.
\]
The divergence-free Einstein tensor is therefore forced by Riemannian
geometry rather than introduced ad hoc.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For dimension three and sectional curvature two, the scalar curvature is \(3(3-1)2=12\) by summing ordered orthogonal pairs.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repeat for a surface with curvature \(-1\).

\begin{hint}
Count the ordered pairs.
\end{hint}

\begin{solution}
Two ordered distinct pairs each contribute \(-1\). Scalar curvature is \(-2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Riemannian Manifolds*, 2nd ed., Chapters 2 and 4–8 on metrics, connections, geodesics and curvature.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
