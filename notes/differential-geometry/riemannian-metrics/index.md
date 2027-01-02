---
layout: note-detail
breadcrumb_child_label_en: "11. Riemannian metrics"
breadcrumb_child_label_fr: "11. Métriques riemanniennes"
breadcrumb_child_label_zh: "11. 黎曼度量"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/lie-derivative-and-cartan-formula/"
note_next_url: "/notes/differential-geometry/levi-civita-connection/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Compute length in polar coordinates.
{: .note-learning-goal}

A Riemannian metric equips each tangent space with an inner product that
varies smoothly. It converts topology into quantitative geometry: lengths,
angles, volumes, gradients, and distances all arise from this single tensor.

### Metrics and their existence

\begin{definition}\label{definition-metrics-and-their-existence}
A Riemannian metric on
\(M\) is a smooth symmetric \((0,2)\)-tensor \(g\) such that
\(g_p(v,v)>0\) for every \(v\ne0\). In coordinates,
\[
g=g_{ij}\,\mathrm{d}x^i\otimes\mathrm{d}x^j,
\]
where \((g_{ij})\) is positive definite.
\end{definition}

\begin{theorem}\label{theorem-metrics-and-their-existence}
Every smooth manifold admits
a Riemannian metric.
\end{theorem}

\begin{proof}
Choose a locally finite atlas
\((U_\alpha,x_\alpha)\) and a subordinate partition of unity
\((\rho_\alpha)\). Pull the Euclidean metric back to each \(U_\alpha\) and set
\[
g=\sum_\alpha\rho_\alpha\,x_\alpha^*g_{\mathrm{Euc}}.
\]
The sum is locally finite and smooth. At each point at least one
\(\rho_\alpha\) is positive, so \(g(v,v)>0\) for every nonzero \(v\).
\end{proof}

### Length, energy, and distance

\begin{definition}\label{definition-length-energy-and-distance}
For a piecewise smooth
curve \(\gamma:[a,b]\to M\),
\[
L(\gamma)=\int_a^b|\dot\gamma(t)|_g\,\mathrm{d}t,\qquad
E(\gamma)=\frac12\int_a^b|\dot\gamma(t)|_g^2\,\mathrm{d}t.
\]
The Riemannian distance is
\[
d_g(p,q)=\inf_{\gamma(a)=p,\gamma(b)=q}L(\gamma).
\]
\end{definition}

\begin{proposition}\label{proposition-length-energy-and-distance}
On a connected
Riemannian manifold, \(d_g\) is a metric and induces the original manifold
topology.
\end{proposition}

\begin{proof}
Points reachable from \(p\) by piecewise smooth paths form an open set since nearby points can be joined by straight coordinate segments. Its complement is open by the same argument with paths reversed. Connectedness thus gives finite distance everywhere. Reversing paths preserves length, constant paths have length zero, and concatenating paths within \(\epsilon\) of their respective infima gives the triangle inequality after letting \(\epsilon\downarrow0\).

Choose coordinates centered at \(p\) containing a closed Euclidean ball of radius \(r\). Compactness and positive definiteness bound \(g_x(v,v)\) between \(c|v|^2\) and \(C|v|^2\) there for \(0<c\le C\). Any curve leaving the ball already costs at least \(\sqrt c\,r\) before first exit, since its Euclidean length is at least its displacement. Any curve staying inside costs at least \(\sqrt c\,|x(q)|\). The straight coordinate segment gives the upper bound \(\sqrt C\,|x(q)|\) for \(q\) inside. Thus distinct points have positive distance, sufficiently small metric balls stay inside the chart, and each type of neighborhood contains one of the other type by these bounds.
\end{proof}

Cauchy-Schwarz gives
\[
L(\gamma)^2\le2(b-a)E(\gamma),
\]
with equality exactly for constant-speed parametrizations. Thus fixed-endpoint
energy minimizers have constant speed and minimize length.

### Musical isomorphisms and gradient

The metric defines
\[
\flat:T_pM\to T_p^*M,\quad v^\flat=g(v,\cdot),
\qquad
\sharp=(\flat)^{-1}.
\]
The gradient of \(f\) is
\[
\operatorname{grad}f=(\mathrm{d}f)^\sharp,\qquad
g(\operatorname{grad}f,X)=Xf.
\]
In coordinates, \((\operatorname{grad}f)^i=g^{ij}\partial_jf\).

### Volume and Laplacian

On an oriented manifold,
\[
\operatorname{vol}_g=\sqrt{\det(g_{ij})}\,
\mathrm{d}x^1\wedge\cdots\wedge\mathrm{d}x^n.
\]
The divergence and Laplace-Beltrami operator are
\[
\operatorname{div}X
=\frac1{\sqrt{|g|}}\partial_i(\sqrt{|g|}X^i),\qquad
\Delta_gf
=\frac1{\sqrt{|g|}}\partial_i
\left(\sqrt{|g|}g^{ij}\partial_jf\right).
\]
They satisfy Green's identity
\[
\int_M h\Delta_gf\,\mathrm{d}V_g
=-\int_Mg(\nabla h,\nabla f)\,\mathrm{d}V_g
+\int_{\partial M}h\,\partial_\nu f\,\mathrm{d}A_g.
\]

\begin{example}[conformal change]\label{example-conformal-change}
If
\(\widetilde g=e^{2u}g\) on an \(n\)-manifold, then
\[
\mathrm{d}V_{\widetilde g}=e^{nu}\mathrm{d}V_g,\qquad
\Delta_{\widetilde g}f
=e^{-2u}\bigl(\Delta_gf+(n-2)g(\nabla u,\nabla f)\bigr).
\]
In dimension two the gradient correction disappears, reflecting conformal
invariance of harmonicity.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For metric \(\mathrm dr^2+r^2\mathrm d\theta^2\), a quarter circle at radius two has speed two in angle and length \(\pi\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the length of a radial segment from radius one to three.

\begin{hint}
Hold the angle fixed.
\end{hint}

\begin{solution}
The angular contribution vanishes. Integrating \(\mathrm dr\) gives length two.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Riemannian Manifolds*, 2nd ed., Chapters 2 and 4–8 on metrics, connections, geodesics and curvature.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
