---
layout: note-detail
breadcrumb_child_label_en: "3. Fisher information metric"
breadcrumb_child_label_fr: "3. Métrique d'information de Fisher"
breadcrumb_child_label_zh: "3. 费雪信息度量"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/tangent-spaces-score-representation/"
note_next_url: "/notes/information-geometry/fisher-metric-local-distinguishability/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Evaluate a Fisher norm.
{: .note-learning-goal}

The Fisher information metric is the intrinsic Riemannian metric of a regular statistical model. It measures the squared length of infinitesimal distributional change through score covariance.

### Metric tensor

The Fisher metric is the \(L^2(P_\theta)\) inner product of tangent scores.

\begin{definition}\label{definition-metric-tensor}
The Fisher information metric is
\[
g_{ij}(\theta)=\mathbb E_\theta[s_i s_j]
=\int \partial_i\ell_\theta\,\partial_j\ell_\theta\,p_\theta\,\mathrm{d}\mu.
\]
For tangent vectors \(u,v\), \(g_\theta(u,v)=\mathbb E_\theta[(u^is_i)(v^js_j)]\).
\end{definition}

\begin{proposition}\label{proposition-metric-tensor}
The metric is symmetric and positive semidefinite. It is positive definite iff no nonzero tangent direction has zero score in \(L^2(P_\theta)\).
\end{proposition}

\begin{proof}
Symmetry follows from multiplication. For any \(u\),
\[
g_\theta(u,u)=\mathbb E_\theta(u^is_i)^2\ge0.
\]
It is zero exactly when \(u^is_i=0\) almost surely.
\end{proof}

### Expected Hessian identity

Under regularity, information is both score variance and expected log-likelihood curvature.

\begin{proposition}\label{proposition-expected-hessian-identity}
If differentiation under the integral is valid, then
\[
g_{ij}(\theta)=-\mathbb E_\theta[\partial_i\partial_j\ell_\theta].
\]
\end{proposition}

\begin{proof}
The score has mean zero. Differentiate \(\mathbb E_\theta s_i=0\) with respect to \(\theta^j\). The expectation derivative identity gives
\[
0=\mathbb E_\theta(\partial_j s_i)+\mathbb E_\theta(s_is_j).
\]
Since \(\partial_js_i=\partial_j\partial_i\ell_\theta\), rearranging gives the formula.
\end{proof}

### Tensor transformation law

The Fisher matrix changes by the usual pullback rule, so the metric is coordinate-free.

\begin{theorem}\label{theorem-tensor-transformation-law}
Under a reparametrization \(\theta=\theta(\phi)\),
\[
g^{(\phi)}_{ab}
=\frac{\partial\theta^i}{\partial\phi^a}
\frac{\partial\theta^j}{\partial\phi^b}g^{(\theta)}_{ij}.
\]
\end{theorem}

\begin{proof}
The score transformation is \(s_a=(\partial\theta^i/\partial\phi^a)s_i\). Taking the \(L^2(P)\) inner product of \(s_a\) and \(s_b\) gives the displayed transformation.
\end{proof}

### Information and local identifiability

Degenerate Fisher information signals directions invisible to first order.

\begin{remark}\label{remark-information-and-local-identifiability}
A singular Fisher metric may arise from overparametrization, mixture singularities, boundary points, or nonregular models. Classical information geometry usually starts away from these singularities.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Intrinsic definition and regularity

\begin{definition}\label{definition-intrinsic-definition-and-regularity}
For tangent vectors
\(u,v\in T_\theta\mathcal M\), represented by scores
\(\ell_u,\ell_v\in L_2^0(P_\theta)\), the Fisher metric is
\[
g_\theta(u,v)=P_\theta(\ell_u\ell_v).
\]
In coordinates \(u=u^i\partial_i\), \(v=v^j\partial_j\),
\[
g_\theta(u,v)=u^iv^jg_{ij}(\theta),
\qquad
g_{ij}(\theta)=P_\theta(\partial_i\log p_\theta\,
\partial_j\log p_\theta).
\]
\end{definition}

This is a Riemannian metric only when the score map is injective.  If
\(g_\theta(u,u)=0\) for nonzero \(u\), the parametrization is locally
unidentifiable and \(g\) is merely positive semidefinite.

\begin{proposition}[expected Hessian identity]\label{proposition-expected-hessian-identity-2}
If differentiation may pass twice under the integral and the support does not
depend on \(\theta\), then
\[
g_{ij}(\theta)
=-P_\theta\{\partial_{ij}^2\log p_\theta(X)\}.
\]
\end{proposition}

\begin{proof}
Since
\(\int p_\theta\,\mathrm{d}\mu=1\),
\[
0=\partial_i\int p_\theta\,\mathrm{d}\mu
=P_\theta(\partial_i\log p_\theta).
\]
Differentiate this identity with respect to \(\theta^j\).  The derivative of
an expectation contributes both the derivative of the integrand and its product
with the score:
\[
0=P_\theta(\partial_{ij}^2\log p_\theta)
+P_\theta(\partial_i\log p_\theta\,\partial_j\log p_\theta).
\]
\end{proof}

### Pullbacks, products, and information loss

\begin{proposition}\label{proposition-pullbacks-products-and-information-loss}
Fisher information has the
following structural properties.

1. For a smooth submodel \(\theta=\theta(\eta)\) with Jacobian \(J=\partial\theta/\partial\eta^\top\), \(I_\eta=J^\top I_\theta J\).
2. For \(n\) independent observations, \(I_\theta^{(n)}=nI_\theta\).
3. If \(X\) and \(Y\) are conditionally independent given \(\theta\), then \(I_{(X,Y)}(\theta)=I_X(\theta)+I_Y(\theta)\).
4. For a statistic \(T=T(X)\), \(I_T(\theta)\preceq I_X(\theta)\).
\end{proposition}

\begin{proof}
The first property is the score
chain rule.  Independence makes the joint score a sum; centered cross terms
vanish, proving the second and third claims.  Finally, the score of the induced
law of \(T\) is
\[
\dot\ell_\theta^\top(T)
=E_\theta\{\dot\ell_\theta^X(X)\mid T\}.
\]
Conditional expectation is an orthogonal projection in \(L_2(P_\theta)\), so
for every \(a\),
\[
a^\top I_Ta
=\|E(a^\top\dot\ell^X\mid T)\|_2^2
\le \|a^\top\dot\ell^X\|_2^2
=a^\top I_Xa.
\]
\end{proof}

### Bernoulli geometry

For \(X\sim\operatorname{Bernoulli}(p)\),
\[
\dot\ell_p(X)=\frac{X-p}{p(1-p)},
\qquad
g_p=\frac{1}{p(1-p)}\,\mathrm{d}p^2.
\]
The angular coordinate \(\phi=2\arcsin\sqrt p\) satisfies
\(\mathrm{d}\phi^2=\mathrm{d}p^2/\{p(1-p)\}\).  Thus the apparently singular
metric becomes Euclidean on \(\phi\in(0,\pi)\), and the Fisher--Rao distance is
\[
d_{\mathrm{FR}}(p,q)
=2\left|\arcsin\sqrt p-\arcsin\sqrt q\right|.
\]
The divergence of \(g_p\) at \(0\) and \(1\) is a coordinate effect; the boundary
is at finite Fisher distance.

### Volume and Jeffreys measure

A \(d\)-dimensional Riemannian metric determines the volume element
\[
\mathrm{vol}_g(\mathrm{d}\theta)
=\sqrt{\det I(\theta)}\,\mathrm{d}\theta^1\cdots\mathrm{d}\theta^d.
\]
The Jacobian factors cancel under reparametrization, so this defines an
intrinsic measure.  When normalized it is Jeffreys prior.  Intrinsic does not
mean automatically proper: location models on an unbounded parameter space
usually have infinite Fisher volume.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For a Bernoulli parameter \(p=1/4\), the squared norm of velocity \(v\) is \(v^2/[p(1-p)]=16v^2/3\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the positive unit velocity.

\begin{hint}
Set the squared norm to one.
\end{hint}

\begin{solution}
The equation gives \(v^2=3/16\). Thus \(v=\sqrt3/4\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, Chapters 1–2 on statistical models, Fisher information and invariance.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
