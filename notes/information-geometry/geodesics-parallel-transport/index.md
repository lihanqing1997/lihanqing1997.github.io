---
layout: note-detail
breadcrumb_child_label_en: "12. Geodesics and parallel transport"
breadcrumb_child_label_fr: "12. Géodésiques et transport parallèle"
breadcrumb_child_label_zh: "12. 测地线与平行移动"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/affine-connections-covariant-derivatives/"
note_next_url: "/notes/information-geometry/dual-connections/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Solve a parallel transport equation.
{: .note-learning-goal}

Geodesics and parallel transport are the dynamical objects determined by a connection. They describe straightness, not necessarily shortest distance unless the connection is Levi-Civita.

### Geodesic equation

A geodesic has zero covariant acceleration.

\begin{definition}\label{definition-geodesic-equation}
A curve \(\theta(t)\) is a \(\nabla\)-geodesic if
\[
\nabla_{\dot\theta}\dot\theta=0.
\]
In coordinates,
\[
\ddot\theta^k+\Gamma^k_{ij}(\theta)\dot\theta^i\dot\theta^j=0.
\]
\end{definition}

\begin{proposition}\label{proposition-geodesic-equation}
For a flat connection with affine coordinates, geodesics are straight lines in those coordinates.
\end{proposition}

\begin{proof}
In affine coordinates for a flat connection, \(\Gamma^k_{ij}=0\). The geodesic equation becomes \(\ddot\theta^k=0\), whose solutions are \(\theta^k(t)=a^k+tb^k\).
\end{proof}

### Parallel transport

Parallel transport carries tangent vectors along a curve while keeping covariant derivative zero.

\begin{definition}\label{definition-parallel-transport}
A vector field \(V(t)\) along \(\theta(t)\) is parallel if
\[
\nabla_{\dot\theta}V=0.
\]
In coordinates, \(\dot V^k+\Gamma^k_{ij}\dot\theta^iV^j=0\).
\end{definition}

\begin{remark}\label{remark-parallel-transport}
For the Levi-Civita connection, parallel transport preserves inner products. For general statistical connections, this preservation may hold only in dual pairing with the conjugate connection.
\end{remark}

### Levi-Civita geodesics

For the metric connection, geodesics are locally length minimizing.

\begin{theorem}\label{theorem-levi-civita-geodesics}
The Levi-Civita connection is the unique torsion-free connection satisfying \(\nabla g=0\). Its geodesics solve the Euler-Lagrange equations of the energy functional
\[
E(\theta)=\frac12\int g_{ij}\dot\theta^i\dot\theta^j\,\mathrm{d}t.
\]
\end{theorem}

\begin{proof}
Metric compatibility and torsion-freeness determine the Christoffel symbols by the Koszul formula. Varying the energy functional and integrating by parts yields the geodesic equation with these symbols.
\end{proof}

### Statistical straightness

Mixture and exponential geodesics can be straight without minimizing Fisher-Rao length.

\begin{remark}\label{remark-statistical-straightness}
This is why information geometry distinguishes affine geodesics from Riemannian distance geodesics. The former encode statistical linearity; the latter encode Fisher length.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Autoparallels and the geodesic equation

\begin{definition}\label{definition-autoparallels-and-the-geodesic-equation}
A curve \(\gamma(t)\) is an
affinely parametrized \(\nabla\)-geodesic when
\(\nabla_{\dot\gamma}\dot\gamma=0\). In coordinates,
\[
\ddot\theta^k+\Gamma^k{}_{ij}(\theta)\dot\theta^i\dot\theta^j=0.
\]
\end{definition}

For a general affine connection, this means its velocity transports itself.
For the Levi--Civita connection, the same curves are locally stationary points
of energy and locally minimize length when restricted before their first
conjugate point.

\begin{proposition}\label{proposition-autoparallels-and-the-geodesic-equation}
Along a Levi--Civita
geodesic, speed \(g(\dot\gamma,\dot\gamma)\) is constant.
\end{proposition}

\begin{proof}
Metric compatibility and the
geodesic equation give
\[
\frac{\mathrm{d}}{\mathrm{d}t}g(\dot\gamma,\dot\gamma)
=2g(\nabla_{\dot\gamma}\dot\gamma,\dot\gamma)=0.
\]
\end{proof}

### Parallel transport and holonomy

A vector field \(V(t)\in T_{\gamma(t)}\mathcal M\) is parallel when
\[
\nabla_{\dot\gamma}V=0,\qquad
\dot V^k+\Gamma^k{}_{ij}\dot\theta^iV^j=0.
\]
This linear ODE determines an isomorphism
\(\mathcal P_\gamma:T_{\gamma(0)}\mathcal M\to T_{\gamma(1)}\mathcal M\).
If \(\nabla\) is metric compatible, parallel transport preserves inner
products. Curvature is the infinitesimal failure of transport around a loop to
return a vector unchanged.

### Exponential maps and normal coordinates

For \(v\in T_p\mathcal M\), let \(\gamma_v\) be the geodesic with
\(\gamma_v(0)=p\), \(\dot\gamma_v(0)=v\). The affine exponential map is
\(\operatorname{Exp}_p^\nabla(v)=\gamma_v(1)\), whenever defined. For the
Levi--Civita connection, sufficiently small \(v\) provide normal coordinates,
in which \(\Gamma^k{}_{ij}(p)=0\) and radial geodesics are straight rays. Metric
first derivatives vanish at \(p\), but curvature remains in second-order terms.

\begin{example}[three notions of straightness]\label{example-three-notions-of-straightness}
On a categorical simplex, mixture segments are geodesics of the mixture
connection, normalized geometric interpolations
\(p_i(t)\propto p_i(0)^{1-t}p_i(1)^t\) are geodesics of the exponential
connection, and square-root great circles are geodesics of the Levi--Civita
connection. They coincide only in exceptional one-dimensional or symmetric
configurations.
\end{example}

### Jacobi fields and statistical sensitivity

A variation through Levi--Civita geodesics has variation field \(J\)
satisfying
\[
\nabla_{\dot\gamma}^2J+R(J,\dot\gamma)\dot\gamma=0.
\]
Jacobi fields quantify how nearby geodesics separate. Positive curvature tends
to focus geodesics, negative curvature to disperse them. In statistical
manifolds this controls sensitivity of geodesic interpolation and uniqueness of
intrinsic means, though inference itself is usually governed first by local
Fisher geometry rather than global distance.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For constant connection coefficient two and path \(x(t)=t\), the equation \(v'+2v=0\) gives \(v(t)=v(0)e^{-2t}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Reverse the path from 1 to 0. Find its transport factor.

\begin{hint}
Change the velocity sign.
\end{hint}

\begin{solution}
Now \(v'-2v=0\), giving factor \(e^2\) in one time unit. The round trip has factor one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, chapters on differential geometry and dual connections. Compare the metric and the two connection coefficients in the same coordinates.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
