---
layout: note-detail
breadcrumb_child_label_en: "17. Connections from third derivatives of divergence"
breadcrumb_child_label_fr: "17. Connexions issues des dérivées troisièmes de la divergence"
breadcrumb_child_label_zh: "17. 由散度三阶导数得到联络"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/divergences-local-geometry/"
note_next_url: "/notes/information-geometry/kl-divergence-canonical-example/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Separate second and third derivative information.
{: .note-learning-goal}

Divergence third derivatives explain why information geometry naturally has two affine connections. The first and second arguments of a divergence are geometrically asymmetric.

### Diagonal derivative calculus

The diagonal \(p=q\) is where a contrast function becomes local geometry.

\begin{definition}\label{definition-diagonal-derivative-calculus}
For coordinates \(\theta\) on the first argument and \(\theta'\) on the second, diagonal evaluation means setting \(\theta'=\theta\) after differentiating. Unprimed indices differentiate the first argument; primed indices differentiate the second.
\end{definition}

\begin{remark}\label{remark-diagonal-derivative-calculus}
Differentiating before restricting to the diagonal is essential. Restricting first would make \(D(p,p)=0\) identically and lose all geometry.
\end{remark}

### Connection coefficients

The third derivatives of a divergence define two sets of Christoffel symbols.

\begin{proposition}\label{proposition-connection-coefficients}
Let \(D\) generate metric \(g_{ij}=-\partial_i\partial_{j'}D|_{\mathrm{diag}}\). Define
\[
\Gamma_{ijk}=-\partial_i\partial_j\partial_{k'}D|_{\mathrm{diag}},
\qquad
\Gamma^*_{ijk}=-\partial_{i'}\partial_{j'}\partial_kD|_{\mathrm{diag}}.
\]
Then \(\Gamma\) and \(\Gamma^*\) are coefficients of torsion-free dual connections.
\end{proposition}

\begin{proof}\label{proof-1}
Symmetry of second derivatives in the unprimed pair gives \(\Gamma_{ijk}=\Gamma_{jik}\), and similarly for the primed pair, so both connections are torsion-free. Differentiating the metric expression along the diagonal gives \(\partial_kg_{ij}=\Gamma_{kij}+\Gamma^*_{kji}\), which is the coordinate duality condition.
\end{proof}

### KL divergence case

For KL divergence, the induced pair is the exponential and mixture connections.

\begin{theorem}\label{theorem-kl-divergence-case}
On a regular positive model, \(D_{\mathrm{KL}}(p_\theta\|p_{\theta'})\) induces the Fisher metric and the standard dual pair of exponential and mixture connections.
\end{theorem}

\begin{proof}\label{proof-2}
The second mixed derivative of KL gives the Fisher metric by the usual score-Hessian identity. The two possible third derivatives keep track of whether differentiation acts on the source or target argument; these yield the two Amari connections \(\alpha=\pm1\) under standard sign conventions.
\end{proof}

### Choice of divergence

The divergence fixes both local metric and preferred affine structure.

\begin{remark}\label{remark-choice-of-divergence}
A Riemannian metric alone does not determine the exponential and mixture connections. A divergence contains third-order information, and this third-order information is exactly what specifies the dual affine structure.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Eguchi's derivative construction

Let \(\mathcal D(\theta,\eta)\) be \(C^3\) near the diagonal. Adopt
\[
g_{ij}=-\partial_i\partial_{j'}\mathcal D|,
\quad
\Gamma_{ijk}=-\partial_i\partial_j\partial_{k'}\mathcal D|,
\quad
\Gamma^*_{ijk}=-\partial_{i'}\partial_{j'}\partial_k\mathcal D|.
\]
Indices on connection coefficients are lowered with \(g\).

\begin{theorem}\label{theorem-eguchi-s-derivative-construction}
If \(g\) is positive definite,
the formulas define torsion-free affine connections dual with respect to
\(g\).
\end{theorem}

\begin{proof}\label{proof-3}
Symmetry of repeated partial
derivatives in \(i,j\) makes both connections torsion free. Differentiate
\(g_{jk}=-\partial_j\partial_{k'}\mathcal D|\) along the diagonal; both
arguments move, hence
\[
\partial_i g_{jk}
=-\partial_i\partial_j\partial_{k'}\mathcal D|
-\partial_{i'}\partial_j\partial_{k'}\mathcal D|
=\Gamma_{ijk}+\Gamma^*_{ikj}.
\]
This is exactly the coordinate form of metric duality. Raising the final index
with \(g^{k\ell}\) gives affine connection coefficients.
\end{proof}

### Coordinate invariance despite non-tensorial coefficients

At first sight, third partial derivatives appear coordinate dependent.
Under a coordinate change, chain-rule terms involving second derivatives of
the transformation survive because first derivatives of \(\mathcal D\) vanish
but its second derivatives do not. Those terms are precisely the inhomogeneous
terms in the affine-connection transformation law. The construction therefore
defines genuine connections, not three-tensors.

### Bregman calculation

\begin{example}\label{example-bregman-calculation}
For a strictly convex
\(\psi\),
\[
B_\psi(\theta,\eta)
=\psi(\theta)-\psi(\eta)-\nabla\psi(\eta)^\top(\theta-\eta).
\]
The induced metric is \(g_{ij}=\partial_{ij}\psi\). In \(\theta\)-coordinates,
one of the induced connections has zero coefficients, while its dual has
\[
\Gamma^*_{ijk}=\partial_{ijk}\psi
\]
up to the argument-order convention. Thus the Hessian potential produces a
dually flat geometry.
\end{example}

### Gauge freedom

\begin{proposition}\label{proposition-gauge-freedom}
Replacing
\(\mathcal D(p,q)\) by
\[
\widetilde{\mathcal D}(p,q)
=\mathcal D(p,q)+a(p)+b(q)
\]
preserves the mixed-derivative metric and connections whenever the adjusted
function still vanishes to first order on the diagonal.
\end{proposition}

\begin{proof}\label{proof-of-proposition-gauge-freedom}
Every indicated derivative includes at least one derivative in each argument. The derivative of \(a(p)\) in the second argument vanishes, and the derivative of \(b(q)\) in the first vanishes. Commuting smooth derivatives kills both added terms before restriction to the diagonal. The inverse metric used to raise an index is also unchanged. Vanishing value and first derivatives on the diagonal remain separate requirements for a divergence.
\end{proof}

Only derivatives involving both arguments enter the geometry. This
nonuniqueness is another reason a divergence contains more global information
than the local dualistic structure it generates.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(D(x,y)=e^{x-y}-1-(x-y)\), the negative mixed second derivative is one on the diagonal. The negative \(xxy\) derivative is also one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute the negative \(xyy\) derivative.

\begin{hint}
Each differentiation in \(y\) reverses the exponential sign.
\end{hint}

\begin{solution}
Two such derivatives restore a positive exponential. The outer minus sign gives \(-1\) on the diagonal, distinguishing the two connection coefficients.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, chapters on differential geometry and dual connections. Compare the metric and the two connection coefficients in the same coordinates.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
