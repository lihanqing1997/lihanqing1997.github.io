---
layout: note-detail
breadcrumb_child_label_en: "14. Statistical manifolds and cubic tensor"
breadcrumb_child_label_fr: "14. Variétés statistiques et tenseur cubique"
breadcrumb_child_label_zh: "14. 统计流形与三阶张量"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/dual-connections/"
note_next_url: "/notes/information-geometry/alpha-connections/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Evaluate the cubic tensor.
{: .note-learning-goal}

A statistical manifold is not only Riemannian. It carries a cubic tensor that measures the difference between dual affine connections and the Levi-Civita connection.

### Amari-Chentsov tensor

The cubic tensor is the third-order score moment in a parametric model.

\begin{definition}\label{definition-amari-chentsov-tensor}
The Amari-Chentsov tensor is
\[
C_{ijk}(\theta)=\mathbb E_\theta[s_is_js_k].
\]
It is symmetric in all indices under regularity conditions.
\end{definition}

\begin{proposition}\label{proposition-amari-chentsov-tensor}
Under reparametrization, \(C_{ijk}\) transforms as a covariant 3-tensor.
\end{proposition}

\begin{proof}
Each score component transforms by the chain rule with one Jacobian factor. Multiplying three score components and taking expectation gives three Jacobian factors, which is exactly the covariant tensor transformation law.
\end{proof}

### Difference of dual connections

The cubic tensor records how far the exponential and mixture connections are from Levi-Civita.

\begin{definition}\label{definition-difference-of-dual-connections}
For a statistical manifold, the \(\alpha\)-connections satisfy
\[
\Gamma^{(\alpha)}_{ijk}
=\Gamma^{(0)}_{ijk}-\frac{\alpha}{2}C_{ijk},
\]
where \(\Gamma_{ijk}=g_{k\ell}\Gamma^\ell_{ij}\).
\end{definition}

\begin{remark}\label{remark-difference-of-dual-connections}
Here \(\alpha=0\) is Levi-Civita, \(\alpha=1\) is the exponential connection, and \(\alpha=-1\) is the mixture connection, up to convention.
\end{remark}

### Symmetry and torsion

Because the cubic tensor is symmetric, the \(\alpha\)-connections remain torsion-free.

\begin{proposition}\label{proposition-symmetry-and-torsion}
If \(\nabla^{(0)}\) is torsion-free and \(C_{ijk}\) is symmetric in \(i,j\), then every \(\nabla^{(\alpha)}\) is torsion-free.
\end{proposition}

\begin{proof}
Torsion in coordinates is the antisymmetric part of \(\Gamma^k_{ij}\) in \(i,j\). The Levi-Civita part has no antisymmetric component, and the added tensor term is symmetric in \(i,j\), so the antisymmetric part remains zero.
\end{proof}

### Skewness of the model

The cubic tensor captures third-order asymmetry of the model around a distribution.

\begin{remark}\label{remark-skewness-of-the-model}
For normal location families the cubic tensor vanishes in the location direction; for exponential families it encodes third cumulants of sufficient statistics.
\end{remark}

<!-- rigorous-expansion-2026 -->

### The Amari--Chentsov tensor

\begin{definition}\label{definition-the-amari-chentsov-tensor}
For tangent vectors
\(u,v,w\) with score representatives \(\ell_u,\ell_v,\ell_w\), define
\[
C_\theta(u,v,w)
=P_\theta(\ell_u\ell_v\ell_w).
\]
In coordinates,
\(C_{ijk}=P_\theta(\ell_i\ell_j\ell_k)\). It is a symmetric covariant
three-tensor.
\end{definition}

\begin{proof}[Verification.]
Multilinearity and
symmetry follow from multiplication. Under
\(\eta=\eta(\theta)\), each score contributes one Jacobian factor:
\[
C^{(\eta)}_{abc}
=\frac{\partial\theta^i}{\partial\eta^a}
\frac{\partial\theta^j}{\partial\eta^b}
\frac{\partial\theta^k}{\partial\eta^c}C^{(\theta)}_{ijk},
\]
which is the tensor transformation law.
\end{proof}

### Third-order information and skewness

The Fisher metric captures second-order separation of nearby laws. The cubic
tensor records the leading asymmetry between opposite directions. Under smooth
regularity,
\[
D_{\mathrm{KL}}(P_\theta\|P_{\theta+h})
=\frac12g_{ij}h^ih^j
+\frac16A_{ijk}h^ih^jh^k+O(\|h\|^4),
\]
where \(A\) combines derivatives of \(g\) and \(C\); reversing KL changes the
odd-order part. Thus \(C\) is not itself a scalar skewness coefficient, but it
is the intrinsic tensor governing the difference between dual third-order
geometries.

\begin{example}[Bernoulli]\label{example-bernoulli}
With parameter
\(p\), the score is \((X-p)/\{p(1-p)\}\), so
\[
C_{ppp}
=\frac{1-2p}{p^2(1-p)^2}.
\]
It vanishes at \(p=1/2\), where the binary model is locally symmetric, and
changes sign across that point.
\end{example}

\begin{example}[normal location]\label{example-normal-location}
In the
fixed-variance normal location family, the score is centered Gaussian and all
third moments vanish. Hence \(C=0\), the exponential and mixture connections
coincide with Levi--Civita on this one-dimensional submanifold, and its
information geometry is Euclidean.
\end{example}

### Connections encoded by the cubic tensor

For the standard statistical dual pair,
\[
\nabla^{(\alpha)}
=\nabla^{(0)}-\frac{\alpha}{2}C^\sharp,
\qquad
g(C^\sharp(X,Y),Z)=C(X,Y,Z).
\]
Consequently,
\[
\nabla^{(\alpha)}-\nabla^{(-\alpha)}
=-\alpha C^\sharp.
\]
The metric and cubic tensor together determine the whole one-parameter family
of alpha-connections. A statistical manifold may therefore be defined
abstractly as a Riemannian manifold equipped with a symmetric cubic tensor, or
equivalently with a torsion-free dual pair.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For Bernoulli probability \(p\), the third score moment is \(1/p^2-1/(1-p)^2\). At \(p=1/2\) it vanishes by symmetry.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find its sign at \(p=1/4\).

\begin{hint}
Compare both denominators.
\end{hint}

\begin{solution}
The difference is \(16-16/9=128/9>0\). The less probable outcome has the larger positive score.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, chapters on differential geometry and dual connections. Compare the metric and the two connection coefficients in the same coordinates.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
