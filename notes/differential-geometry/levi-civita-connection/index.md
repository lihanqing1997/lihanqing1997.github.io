---
layout: note-detail
breadcrumb_child_label_en: "12. Levi-Civita connection"
breadcrumb_child_label_fr: "12. Connexion de Levi-Civita"
breadcrumb_child_label_zh: "12. Levi-Civita 联络"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/riemannian-metrics/"
note_next_url: "/notes/differential-geometry/geodesics-and-exponential-map/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Compute a Christoffel symbol from the metric.
{: .note-learning-goal}

Tangent vectors at different points live in different vector spaces, so
ordinary subtraction cannot differentiate vector fields. A connection
specifies how to compare them. The metric selects one canonical connection:
the unique torsion-free connection preserving inner products.

### Affine connections

\begin{definition}\label{definition-affine-connections}
An affine connection is
a map
\[
\nabla:\mathfrak X(M)\times\mathfrak X(M)\to\mathfrak X(M),
\quad (X,Y)\mapsto\nabla_XY,
\]
\(C^\infty(M)\)-linear in \(X\), \(\mathbb R\)-linear in \(Y\), and satisfying
\[
\nabla_X(fY)=X(f)Y+f\nabla_XY.
\]
In coordinates,
\[
\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\partial_k.
\]
\end{definition}

The Christoffel symbols are not tensor components; their inhomogeneous
coordinate transformation precisely cancels the non-tensorial part of
ordinary component derivatives.

### Torsion and metric compatibility

\begin{definition}\label{definition-torsion-and-metric-compatibility}
The torsion is
\[
T(X,Y)=\nabla_XY-\nabla_YX-[X,Y].
\]
The connection is metric compatible if
\[
Xg(Y,Z)=g(\nabla_XY,Z)+g(Y,\nabla_XZ).
\]
\end{definition}

\begin{theorem}[fundamental theorem of Riemannian geometry]\label{theorem-fundamental-theorem-of-riemannian-geometry}
Every Riemannian metric has a unique torsion-free,
metric-compatible connection.
\end{theorem}

\begin{proof}
Metric compatibility written
for the cyclic permutations of \(X,Y,Z\), combined using
\(\nabla_XY-\nabla_YX=[X,Y]\), gives the Koszul formula
\[
\begin{aligned}
2g(\nabla_XY,Z)
={}&Xg(Y,Z)+Yg(Z,X)-Zg(X,Y)\\
&-g(X,[Y,Z])+g(Y,[Z,X])+g(Z,[X,Y]).
\end{aligned}
\]
Nondegeneracy of \(g\) determines \(\nabla_XY\), proving uniqueness. Taking
the right side as a definition and checking the connection axioms,
torsion-freeness, and metric compatibility proves existence.
\end{proof}

In coordinates,
\[
\Gamma^k_{ij}
=\frac12g^{k\ell}
\left(\partial_ig_{j\ell}+\partial_jg_{i\ell}-\partial_\ell g_{ij}\right).
\]

### Covariant differentiation along curves

For a vector field \(V(t)=V^k(t)\partial_k\) along \(\gamma\),
\[
\frac{DV}{\mathrm{d}t}
=\left(\frac{\mathrm{d}V^k}{\mathrm{d}t}
+\Gamma^k_{ij}(\gamma)\dot\gamma^iV^j\right)\partial_k.
\]
A field is parallel if \(DV/\mathrm{d}t=0\). Linear ODE theory gives a unique
parallel field for each initial vector, defining the parallel-transport
isometry \(P_\gamma:T_{\gamma(a)}M\to T_{\gamma(b)}M\).

\begin{proposition}\label{proposition-covariant-differentiation-along-curves}
Levi-Civita parallel
transport preserves inner products.
\end{proposition}

\begin{proof}
For parallel \(V,W\),
\[
\frac{\mathrm{d}}{\mathrm{d}t}g(V,W)
=g(DV/\mathrm{d}t,W)+g(V,DW/\mathrm{d}t)=0
\]
by metric compatibility.
\end{proof}

### Connections on tensors

The connection extends uniquely by the Leibniz rule, compatibility with
contraction, and
\[
(\nabla_X\alpha)(Y)=X(\alpha(Y))-\alpha(\nabla_XY).
\]
The Hessian of a function is
\[
\operatorname{Hess}f(X,Y)=g(\nabla_X\operatorname{grad}f,Y)
=X(Yf)-(\nabla_XY)f.
\]
Torsion-freeness makes it symmetric.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In polar coordinates \(\Gamma^r_{\theta\theta}=-\partial_r(r^2)/2=-r\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find \(\Gamma^\theta_{r\theta}\) at \(r>0\).

\begin{hint}
Include the inverse angular metric.
\end{hint}

\begin{solution}
The coefficient is \(r^{-2}\partial_r(r^2)/2=1/r\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Riemannian Manifolds*, 2nd ed., Chapters 2 and 4–8 on metrics, connections, geodesics and curvature.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
