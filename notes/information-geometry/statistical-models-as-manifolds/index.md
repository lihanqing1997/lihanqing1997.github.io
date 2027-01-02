---
layout: note-detail
breadcrumb_child_label_en: "1. Statistical models as manifolds"
breadcrumb_child_label_fr: "1. Modèles statistiques comme variétés"
breadcrumb_child_label_zh: "1. 作为流形的统计模型"
note_back_url: "/notes/information-geometry/"
note_next_url: "/notes/information-geometry/tangent-spaces-score-representation/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Check whether a model is locally identifiable.
{: .note-learning-goal}

Information geometry begins by treating a statistical model as a smooth space of probability laws. Parameters are coordinates; the intrinsic object is the family of distributions and the tensors that survive reparametrization.

### Regular statistical models

A statistical manifold is a model with enough smoothness to differentiate probability laws and compare nearby distributions.

\begin{definition}\label{definition-regular-statistical-models}
Let \((\mathcal X,\mathcal A,\mu)\) be a measured space. A \(d\)-dimensional regular statistical model is a family
\[
\mathcal P=\{p_\theta:\theta\in\Theta\subset\mathbb R^d\}
\]
of positive densities such that \(\Theta\) is open, \(\theta\mapsto p_\theta(x)\) is smooth, and differentiation under \(\int p_\theta\,\mathrm{d}\mu=1\) is justified.
\end{definition}

\begin{remark}\label{remark-regular-statistical-models}
The positivity assumption avoids boundary singularities and lets every model point have the same support. Many important models with boundaries need separate treatment.
\end{remark}

### Charts and identifiability

The parameter is a chart only when different parameter values give different distributions.

\begin{proposition}\label{proposition-charts-and-identifiability}
If \(\theta\mapsto p_\theta\) is injective and has full-rank differential, then \(\Theta\) is a coordinate chart for the image \(\mathcal P\). If \(\phi=\phi(\theta)\) is a smooth reparametrization, the same distribution is described by \(p_{\theta(\phi)}\).
\end{proposition}

\begin{proof}
Injectivity identifies each point of \(\mathcal P\) with one parameter value. Full rank gives a smooth immersed image, and a smooth inverse on the image gives a chart. A reparametrization composes the chart with a diffeomorphism, so it changes coordinates without changing the point \(p\in\mathcal P\).
\end{proof}

### Curves and tangent vectors

Tangent vectors are infinitesimal changes of distributions, not merely arrows in parameter space.

\begin{definition}\label{definition-curves-and-tangent-vectors}
A smooth curve \(t\mapsto p_{\theta(t)}\) through \(p_\theta\) has tangent represented by
\[
\dot p_0=\dot\theta^i\partial_i p_\theta,
\qquad
\dot\ell_0=\dot\theta^i\partial_i\log p_\theta.
\]
The second representation is the score representation of the tangent vector.
\end{definition}

\begin{proposition}\label{proposition-curves-and-tangent-vectors}
Every tangent score \(u=\dot\theta^i\partial_i\ell_\theta\) satisfies \(\mathbb E_\theta u=0\).
\end{proposition}

\begin{proof}
Differentiate the normalization identity along the curve:
\[
0=\frac{\mathrm{d}}{\mathrm{d}t}\int p_{\theta(t)}\,\mathrm{d}\mu\bigg|_{t=0}
=\int \dot p_0\,\mathrm{d}\mu
=\int \dot\ell_0\,p_\theta\,\mathrm{d}\mu.
\]
\end{proof}

### Intrinsic viewpoint

A construction is geometric only if it transforms tensorially under changes of chart.

\begin{remark}\label{remark-intrinsic-viewpoint}
This principle is why information geometry emphasizes the Fisher metric, affine connections, duality, and divergences rather than formulas tied to one convenient parametrization.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Dominated models and regular parametrizations

Let \((\mathcal X,\mathcal A,\mu)\) be a measure space and let
\(\mathcal P=\{P_\theta:\theta\in\Theta\}\) be dominated by \(\mu\), with densities
\(p_\theta\).  A finite-dimensional manifold structure is not supplied merely by
writing a parameter \(\theta\): the map \(\theta\mapsto P_\theta\) must be locally
injective and sufficiently regular in a topology on probability measures.

\begin{definition}[regular local model]\label{definition-regular-local-model}
A
\(d\)-dimensional parametrization at \(\theta_0\in\operatorname{int}\Theta\) is
*quadratic-mean differentiable* if there is
\(\dot\ell_{\theta_0}\in L_2(P_{\theta_0})^d\) such that
\[
\int\left[
\sqrt{p_{\theta_0+h}}-\sqrt{p_{\theta_0}}
-\frac12h^\top\dot\ell_{\theta_0}\sqrt{p_{\theta_0}}
\right]^2\,\mathrm{d}\mu=o(\|h\|^2).
\]
It is regular when the coordinates are locally identifiable and
\(I_{\theta_0}=P_{\theta_0}(\dot\ell_{\theta_0}\dot\ell_{\theta_0}^{\top})\)
is nonsingular.
\end{definition}

\begin{proposition}\label{proposition-dominated-models-and-regular-parametrizations}
Quadratic-mean
differentiability forces \(P_{\theta_0}\dot\ell_{\theta_0}=0\), and the score is
unique as an element of \(L_2(P_{\theta_0})^d\).
\end{proposition}

\begin{proof}
Write \(s_\theta=\sqrt{p_\theta}\).
Because \(\|s_{\theta_0+h}\|_2^2=\|s_{\theta_0}\|_2^2=1\), expansion of the squared
norm gives
\[
0=h^\top\int \dot\ell_{\theta_0}p_{\theta_0}\,\mathrm{d}\mu+o(\|h\|).
\]
Taking \(h=te_j\) and letting \(t\to0\) proves centering.  If \(a\) and \(b\)
both satisfy the quadratic-mean expansion, then
\(\|h^\top(a-b)s_{\theta_0}\|_2=o(\|h\|)\).  Again use \(h=te_j\) to obtain
\(a_j=b_j\) in \(L_2(P_{\theta_0})\) for every \(j\).
\end{proof}

### Curves, velocities, and equivalent representations

A smooth curve \(t\mapsto P_t\) through \(P=P_0\) has velocity represented by
its score \(g\in L_2^0(P)\), where
\[
\sqrt{p_t}=\sqrt p+\frac t2g\sqrt p+o(t)\quad\text{in }L_2(\mu).
\]
Two parametrized curves represent the same tangent vector precisely when their
scores agree \(P\)-almost surely.  This quotient is essential: velocities of
density coordinates are not intrinsic, whereas scores are.

\begin{example}[a smooth submodel]\label{example-a-smooth-submodel}
If \(P\) has
density \(p\) and \(g\in L_\infty(P)\) satisfies \(Pg=0\), then
\[
p_t(x)=\frac{e^{tg(x)}p(x)}{P e^{tg}}
\]
defines a curve with score \(g\).  Truncation and approximation show that bounded
scores are dense in \(L_2^0(P)\); hence the nonparametric tangent space of an
unrestricted dominated model is \(L_2^0(P)\).
\end{example}

### Immersions, embeddings, and singular models

The density map may be viewed through the square-root embedding
\[
\iota:P\longmapsto 2\sqrt p\in L_2(\mu).
\]
Its image lies on the sphere of radius \(2\), and
\(\mathrm D\iota_P[g]=g\sqrt p\).  Pulling back the ambient \(L_2\) inner product
gives the Fisher metric.  Thus a regular statistical model is an immersed
submanifold of a Hilbert sphere; it is embedded only when its topology agrees
with the subspace topology and the parametrization has no self-identifications.

\begin{example}[Counterexample (mixture singularity)]\label{example-counterexample-mixture-singularity}
For
\[
p_{\alpha,\mu_1,\mu_2}
=\alpha\phi(\,\cdot-\mu_1)+(1-\alpha)\phi(\,\cdot-\mu_2),
\]
the points with \(\mu_1=\mu_2\) are not regular: changing \(\alpha\) leaves the
density unchanged and the Fisher information loses rank.  Label switching also
identifies \((\alpha,\mu_1,\mu_2)\) with
\((1-\alpha,\mu_2,\mu_1)\).  The resulting space is stratified rather than a
single smooth manifold.  Ordinary differential-geometric arguments must
therefore be restricted to regular strata.
\end{example}

The local manifold picture used throughout this note assumes regularity.  Its
statistical asymptotic meaning is developed in
<a href="/notes/statistical-inference/local-asymptotic-normality-contiguity/">local
asymptotic normality</a>, while infinite-dimensional tangent constructions are
treated in the semiparametric pages of statistical inference.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The mean map \(\theta\mapsto\theta^2\) for unit-variance normals has derivative \(2\theta\). Near one it has a smooth local inverse, but around zero both signs give identical laws.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does restricting \(\theta\ge0\) remove every irregularity?

\begin{hint}
Differentiate the inverse at zero.
\end{hint}

\begin{solution}
The restriction gives injectivity but the inverse square root has unbounded derivative near zero. The boundary remains irregular.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, Chapters 1–2 on statistical models, Fisher information and invariance.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
