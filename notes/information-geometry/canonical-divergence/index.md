---
layout: note-detail
breadcrumb_child_label_en: "24. Canonical divergence"
breadcrumb_child_label_fr: "24. Divergence canonique"
breadcrumb_child_label_zh: "24. 典范散度"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/legendre-duality-potential-functions/"
note_next_url: "/notes/information-geometry/dual-geodesics-pythagorean-theorem/"
note_kind: chapter
note_chapter: 24
---
{% capture lesson %}

**Learning goal.** Evaluate the Fenchel gap.
{: .note-learning-goal}

The canonical divergence of a dually flat manifold is the Bregman divergence determined by its potential. It is the global contrast compatible with the local dualistic geometry.

### Definition in dual coordinates

The divergence pairs a point in primal coordinates with a point in dual coordinates.

\begin{definition}\label{definition-definition-in-dual-coordinates}
For points \(p,q\) with primal coordinates \(\theta(p),\theta(q)\) and dual coordinates \(\eta(p),\eta(q)\),
\[
D(p,q)=\psi(\theta(p))+\psi^*(\eta(q))-\theta^i(p)\eta_i(q).
\]
\end{definition}

\begin{proposition}\label{proposition-definition-in-dual-coordinates}
The canonical divergence is nonnegative and vanishes exactly on the diagonal.
\end{proposition}

\begin{proof}\label{proof-1}
By Fenchel's inequality, \(\psi(\theta)+\psi^*(\eta)\ge\theta^i\eta_i\). Equality holds exactly when \(\eta=\nabla\psi(\theta)\), which means the two coordinate descriptions refer to the same point.
\end{proof}

### Bregman form

In primal coordinates, the canonical divergence is a Bregman divergence.

\begin{proposition}\label{proposition-bregman-form}
The canonical divergence can be written as
\[
D(p,q)=\psi(\theta_p)-\psi(\theta_q)-(\theta_p^i-\theta_q^i)\partial_i\psi(\theta_q).
\]
\end{proposition}

\begin{proof}\label{proof-2}
Use \(\psi^*(\eta_q)=\theta_q^i\eta_i(q)-\psi(\theta_q)\) and \(\eta_i(q)=\partial_i\psi(\theta_q)\) in the definition.
\end{proof}

### Metric and connections

The canonical divergence regenerates the Hessian metric and the dual flat connections.

\begin{theorem}\label{theorem-metric-and-connections}
The second mixed derivatives of \(D\) give \(g\), and the third derivatives give the flat dual connections associated with \(\theta\) and \(\eta\).
\end{theorem}

\begin{proof}\label{proof-3}
In Bregman form, differentiating twice at the diagonal gives the Hessian \(\partial_i\partial_j\psi\). Third derivatives with respect to the first affine coordinate vanish for the flat primal connection, while the corresponding dual derivatives encode the dual affine structure through the Legendre transform.
\end{proof}

### Asymmetry

The canonical divergence is generally asymmetric because the two affine coordinate systems play different roles.

\begin{remark}\label{remark-asymmetry}
Symmetry occurs essentially in the quadratic Euclidean case. In statistical examples, asymmetry is a feature: it records the difference between exponential and mixture linearity.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Definition from a dual affine structure

On a dually flat manifold with paired coordinates
\(\eta=\nabla\psi(\theta)\) and \(\varphi=\psi^*\), define
\[
\mathcal D(p,q)
=\psi(\theta(p))+\varphi(\eta(q))
-\theta(p)^\top\eta(q).
\]
Fenchel--Young immediately gives \(\mathcal D(p,q)\ge0\), with equality only at
\(p=q\) under strict convexity.

\begin{proposition}\label{proposition-definition-from-a-dual-affine-structure}
\[
\mathcal D(p,q)
=B_\psi(\theta(p),\theta(q))
=B_\varphi(\eta(q),\eta(p)).
\]
\end{proposition}

\begin{proof}\label{proof-4}
At \(q\),
\(\varphi(\eta(q))=\theta(q)^\top\eta(q)-\psi(\theta(q))\). Substitute this
into the definition:
\[
\mathcal D(p,q)
=\psi(\theta(p))-\psi(\theta(q))
-\eta(q)^\top\{\theta(p)-\theta(q)\}.
\]
This is \(B_\psi\). Legendre reciprocity gives the dual form.
\end{proof}

### Recovery of metric and connections

\begin{theorem}\label{theorem-recovery-of-metric-and-connections}
Diagonal derivatives of
\(\mathcal D\) recover the Hessian metric and the primal--dual flat
connections:
\[
-\partial_i\partial_{j'}\mathcal D|=g_{ij},
\]
while the appropriate third mixed derivatives vanish in primal affine
coordinates for \(\nabla\) and in dual affine coordinates for \(\nabla^*\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-recovery-of-metric-and-connections}
Write \(\mathcal D=\psi(\theta)+\varphi(\eta')-\theta^\top\eta'\) with primed and unprimed coordinates independent. In primal coordinates \(\partial_i\mathcal D=\eta_i-\eta'_i\), so \(-\partial_{j'}\partial_i\mathcal D=\partial_{j'}\eta'_i\) gives the Hessian on the diagonal. A second unprimed derivative makes the mixed expression independent of the unprimed point and hence gives zero connection coefficients there. Interchanging the two points and using the dual coordinates gives the same calculation with \(\varphi\) for the dual connection. These zero coefficients in their respective affine charts establish flatness.
\end{proof}

Therefore canonical divergence is not an arbitrary loss placed on the
manifold: it integrates the complete dually flat structure. Conversely, the
same metric alone cannot determine it because third-order duality data are
missing.

### Symmetrization and energy

\begin{proposition}\label{proposition-symmetrization-and-energy}
The symmetrized canonical
divergence satisfies
\[
\mathcal D(p,q)+\mathcal D(q,p)
=\{\theta(p)-\theta(q)\}^\top\{\eta(p)-\eta(q)\}.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-symmetrization-and-energy}
Write the canonical expression in both orders and add. At each point \(\psi(\theta)+\varphi(\eta)=\theta^\top\eta\) by Legendre duality. The two diagonal products minus the two crossed products factor as the displayed pairing. Positivity follows by adding the two supporting-plane inequalities for \(\psi\).
\end{proof}

This is nonnegative by monotonicity of \(\nabla\psi\). For the straight
primal segment \(\theta(t)=\theta(q)+t\{\theta(p)-\theta(q)\}\),
\[
\mathcal D(p,q)+\mathcal D(q,p)
=\int_0^1
g_{\theta(t)}(\dot\theta,\dot\theta)\,\mathrm{d}t.
\]
Thus symmetrized divergence equals the energy of a particular affine path, not
generally the squared Fisher--Rao distance, which minimizes energy over all
paths.

### Examples

For Euclidean potential \(\psi(\theta)=\|\theta\|^2/2\),
\(\mathcal D(p,q)=\|\theta(p)-\theta(q)\|^2/2\). For an exponential family,
it is KL with an orientation determined by which point supplies natural and
mean coordinates. For positive definite matrices with
\(\psi(\Theta)=-\log\det\Theta\), it becomes the LogDet divergence
\[
\operatorname{tr}(\Theta_q^{-1}\Theta_p)
-\log\det(\Theta_q^{-1}\Theta_p)-d.
\]

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(F(x)=x^2/2\) and \(F^*(u)=u^2/2\), the gap equals \((x-u)^2/2\). At \(x=3,u=1\) it is two.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
For \(F(x)=x^2\) find the zero-gap pairs.

\begin{hint}
Use \(F^*(u)=u^2/4\).
\end{hint}

\begin{solution}
The gap is \((x-u/2)^2\). It vanishes exactly when \(u=2x\), the gradient relation.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, treatment of dually flat spaces, canonical divergences and the projection theorem.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
