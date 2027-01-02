---
layout: note-detail
breadcrumb_child_label_en: "9. The probability simplex"
breadcrumb_child_label_fr: "9. Simplexe des probabilités"
breadcrumb_child_label_zh: "9. 概率单纯形"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/cencov-theorem/"
note_next_url: "/notes/information-geometry/examples-fisher-geometry/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Construct a feasible simplex direction.
{: .note-learning-goal}

The probability simplex is the simplest full statistical manifold. Many information-geometric formulas become explicit there and reveal the meaning of Fisher geometry.

### Interior simplex

The natural manifold is the strictly positive simplex, where support does not change.

\begin{definition}\label{definition-interior-simplex}
The \(n\)-category probability simplex is
\[
\Delta_n^\circ=\{p\in\mathbb R^n:p_i>0,\ \sum_i p_i=1\}.
\]
Its tangent space at \(p\) is \(T_p\Delta_n^\circ=\{u\in\mathbb R^n:\sum_i u_i=0\}\).
\end{definition}

\begin{proposition}\label{proposition-interior-simplex}
The Fisher metric on the simplex is
\[
g_p(u,v)=\sum_i\frac{u_iv_i}{p_i}.
\]
\end{proposition}

\begin{proof}
For coordinate perturbation \(u\), the score component is \(u_i/p_i\) on category \(i\). Taking the expectation under \(p\) gives \(\sum_i p_i(u_i/p_i)(v_i/p_i)=\sum_i u_iv_i/p_i\).
\end{proof}

### Square-root sphere

The square-root map turns the simplex into a piece of a sphere.

\begin{theorem}\label{theorem-square-root-sphere}
The map \(p\mapsto 2\sqrt p\) is an isometric embedding from \((\Delta_n^\circ,g)\) into the sphere of radius \(2\).
\end{theorem}

\begin{proof}
The differential sends \(u\) to \(u_i/\sqrt{p_i}\). The Euclidean inner product of two such differentials is \(\sum_i u_iv_i/p_i\), the Fisher metric. The image has squared norm \(4\sum_i p_i=4\).
\end{proof}

### Mixture and exponential coordinates

The simplex carries two natural affine coordinate systems.

\begin{definition}\label{definition-mixture-and-exponential-coordinates}
Mixture coordinates use probabilities \(p_i\) subject to \(\sum p_i=1\). Exponential coordinates use log odds, for example \(\theta_i=\log(p_i/p_n)\) for \(i<n\). These coordinates are dual in the dually flat geometry of the simplex.
\end{definition}

\begin{remark}\label{remark-mixture-and-exponential-coordinates}
Mixture geodesics are straight lines in probabilities. Exponential geodesics are straight lines in log probabilities, followed by normalization.
\end{remark}

### Boundary behavior

The Fisher metric blows up near the boundary in probability coordinates.

\begin{remark}\label{remark-boundary-behavior}
As \(p_i\downarrow0\), the term \(u_i^2/p_i\) becomes large. This reflects the statistical singularity of changing a nearly impossible category by a fixed absolute amount.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Tangent and cotangent descriptions

For
\[
\Delta_{m-1}^{\circ}
=\{p\in\mathbb R^m:p_i>0,\ \mathbf1^\top p=1\},
\]
the tangent space is
\(T_p\Delta=\{u:\mathbf1^\top u=0\}\). A tangent vector may instead be
represented by score coordinates \(a_i=u_i/p_i\), satisfying
\(\sum_i p_i a_i=0\). In these representations,
\[
g_p(u,v)=\sum_i\frac{u_iv_i}{p_i}
=\sum_i p_i a_i b_i.
\]

### Mixture, exponential, and square-root coordinates

Three systems expose three kinds of straightness:

1. Mixture coordinates use \(p_1,\ldots,p_{m-1}\), with affine segments \(p(t)=(1-t)p+tq\).
2. Exponential coordinates \(\theta_i=\log(p_i/p_m)\) have affine segments \(p_i(t)\propto p_i^{1-t}q_i^t\).
3. Square-root coordinates \(s_i=2\sqrt{p_i}\) place the simplex on a sphere; great-circle arcs are Levi-Civita geodesics.

\begin{proposition}\label{proposition-mixture-exponential-and-square-root-coordinates}
In mixture coordinates
\(\eta_i=p_i\), \(i<m\), the Fisher matrix and inverse are
\[
g_{ij}=\frac{\delta_{ij}}{p_i}+\frac1{p_m},
\qquad
g^{ij}=p_i\delta_{ij}-p_ip_j.
\]
\end{proposition}

\begin{proof}
The coordinate tangent
\(\partial_i\) changes \(p_i\) by \(1\) and \(p_m\) by \(-1\), so its score is
\(\mathbf1_{\{X=i\}}/p_i-\mathbf1_{\{X=m\}}/p_m\). Taking products gives the
first matrix. Direct multiplication gives the inverse.
\end{proof}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### Boundary strata and metric completion

The open simplex is a manifold, but its closure is stratified by supports.
Fisher coefficients diverge as \(p_i\downarrow0\), while square-root distance
to a face remains finite. Thus the metric completion is the closed spherical
orthant. Exponential coordinates send the boundary to infinity, explaining why
an exponential-family maximum-likelihood estimate may fail to exist as a finite
natural parameter even when a limiting distribution exists.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At probabilities \((0.2,0.3,0.5)\), direction \((1,-1,0)\) preserves total mass. Positive steps remain inside until 0.3.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the entire interval of steps preserving strict positivity.

\begin{hint}
Check each altered mass.
\end{hint}

\begin{solution}
Require \(0.2+t>0\) and \(0.3-t>0\), giving \(-0.2<t<0.3\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, Chapters 1–2 on statistical models, Fisher information and invariance.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
