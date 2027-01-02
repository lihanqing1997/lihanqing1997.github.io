---
layout: note-detail
breadcrumb_child_label_en: "21. Bregman divergences"
breadcrumb_child_label_fr: "21. Divergences de Bregman"
breadcrumb_child_label_zh: "21. 布雷格曼散度"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/f-divergences-information-monotonicity/"
note_next_url: "/notes/information-geometry/dually-flat-manifolds/"
note_kind: chapter
note_chapter: 21
---
{% capture lesson %}

**Learning goal.** Compute a Bregman divergence.
{: .note-learning-goal}

Bregman divergences arise from convex potentials. They are the divergence side of dually flat geometry and mirror descent.

### Convex potential

A Bregman divergence measures the gap between a convex function and its tangent plane.

\begin{definition}\label{definition-convex-potential}
For a differentiable strictly convex function \(\varphi\) on a convex domain,
\[
D_\varphi(x,y)=\varphi(x)-\varphi(y)-\langle\nabla\varphi(y),x-y\rangle.
\]
\end{definition}

\begin{proposition}\label{proposition-convex-potential}
\(D_\varphi(x,y)\ge0\), with equality iff \(x=y\) when \(\varphi\) is strictly convex.
\end{proposition}

\begin{proof}
Convexity gives \(\varphi(x)\ge\varphi(y)+\langle\nabla\varphi(y),x-y\rangle\). Strict convexity makes equality possible only at \(x=y\).
\end{proof}

### Metric and dual coordinates

For a \(C^2\) potential the Hessian determines the local quadratic term. It gives a Riemannian metric when it is smooth and positive definite. Strict convexity alone allows degeneracy, as for \(\varphi(x)=x^4\) at zero.

\begin{proposition}\label{proposition-metric-and-dual-coordinates}
At an interior point of a \(C^2\) potential the local quadratic expansion is
\[
D_\varphi(x,x+\mathrm{d}x)
=\frac12\partial_i\partial_j\varphi(x)\,\mathrm{d}x^i\mathrm{d}x^j+o(\|\mathrm{d}x\|^2).
\]
\end{proposition}

\begin{proof}
Write \(h=\mathrm dx\), \(g=\nabla\varphi(x)\) and \(H=\nabla^2\varphi(x)\). The two expansions give \(\varphi(x)-\varphi(x+h)=-g^\top h-h^\top Hh/2+o(\|h\|^2)\) and \(\nabla\varphi(x+h)^\top h=g^\top h+h^\top Hh+o(\|h\|^2)\). Adding them cancels the linear terms and leaves the claimed quadratic coefficient.
\end{proof}

### Generalized Pythagorean theorem

Bregman projections satisfy an exact additive identity when the residual is dual-orthogonal.

\begin{theorem}\label{theorem-generalized-pythagorean-theorem}
If \(y\) is the Bregman projection of \(x\) onto a convex affine set \(C\), then for \(z\in C\),
\[
D_\varphi(z,x)=D_\varphi(z,y)+D_\varphi(y,x)
\]
when the first-order optimality condition gives the required orthogonality; in general the right side is a lower bound.
\end{theorem}

\begin{proof}
A direct three-point identity gives
\[
D_\varphi(z,x)-D_\varphi(z,y)-D_\varphi(y,x)
=\langle\nabla\varphi(y)-\nabla\varphi(x),z-y\rangle.
\]
For projection onto an affine set, the first-order condition makes this inner product zero for feasible \(z-y\).
\end{proof}

### Examples

KL on exponential families is a Bregman divergence of the log-partition function.

\begin{remark}\label{remark-examples}
The potential \(\varphi(x)=\|x\|^2/2\) gives half the squared Euclidean distance, since \((\|x\|^2-\|y\|^2)/2-y^\top(x-y)=\|x-y\|^2/2\). KL divergence between members of the same exponential family comes from the cumulant potential.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Legendre potentials and dual coordinates

Let \(\Omega\subset\mathbb R^d\) be open and convex and let
\(\psi\in C^2(\Omega)\) be strictly convex. Its Bregman divergence is
\[
B_\psi(x,y)
=\psi(x)-\psi(y)-\langle\nabla\psi(y),x-y\rangle.
\]
Convexity gives nonnegativity; strict convexity gives equality only at
\(x=y\). It is convex in its first argument but generally not its second.

\begin{proposition}[duality]\label{proposition-duality}
If \(\psi\) is
Legendre type and \(x^*=\nabla\psi(x)\), then
\[
B_\psi(x,y)=B_{\psi^*}(y^*,x^*).
\]
\end{proposition}

\begin{proof}
Put \(y^*=\nabla\psi(y)\). Legendre duality gives \(\nabla\psi^*(x^*)=x\) and \(\psi^*(u^*)=\langle u,u^*\rangle-\psi(u)\) for \(u=x,y\). Thus
\[
\begin{aligned}
B_{\psi^*}(y^*,x^*)
&=\langle y,y^*\rangle-\psi(y)-\langle x,x^*\rangle+\psi(x)-\langle x,y^*-x^*\rangle\\
&=\psi(x)-\psi(y)-\langle y^*,x-y\rangle=B_\psi(x,y).
\end{aligned}
\]
The derivative of the dual potential is evaluated at the second argument, which explains the reversed order.
\end{proof}

### The three-point identity

\begin{lemma}\label{lemma-the-three-point-identity}
For \(x,y,z\in\Omega\),
\[
B_\psi(x,z)
=B_\psi(x,y)+B_\psi(y,z)
+\langle x-y,\nabla\psi(y)-\nabla\psi(z)\rangle.
\]
\end{lemma}

\begin{proof}
Expand the three divergences.
The potential values cancel, leaving exactly the displayed pairing.
\end{proof}

\begin{theorem}[Bregman projection]\label{theorem-bregman-projection}
Let
\(\mathcal C\subset\Omega\) be closed and convex, and suppose
\(y=\arg\min_{z\in\mathcal C}B_\psi(z,x)\) exists. Then
\[
\langle z-y,\nabla\psi(y)-\nabla\psi(x)\rangle\ge0
\quad(z\in\mathcal C)
\]
and
\[
B_\psi(z,x)\ge B_\psi(z,y)+B_\psi(y,x).
\]
\end{theorem}

\begin{proof}
Differentiate
\(t\mapsto B_\psi(y+t(z-y),x)\) at \(0+\) to obtain the variational
inequality. Insert it into the three-point identity.
\end{proof}

### Canonical examples

- \(\psi(x)=\tfrac12\|x\|_2^2\) gives squared Euclidean distance \(\tfrac12\|x-y\|_2^2\).
- \(\psi(p)=\sum_i p_i\log p_i\) on the positive orthant gives generalized KL: \(\sum_i p_i\log(p_i/q_i)-p_i+q_i\).
- \(\psi(x)=-\sum_i\log x_i\) gives Itakura--Saito geometry: \(\sum_i\{x_i/y_i-\log(x_i/y_i)-1\}\).

Bregman divergences are coordinate objects generated by a convex potential;
not every Bregman divergence is an \(f\)-divergence. On a probability simplex,
the only divergence that is both separable Bregman and an \(f\)-divergence,
under standard regularity, is KL up to scale and affine terms.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(F(x)=x^2\), subtracting the tangent at \(y\) gives \(x^2-y^2-2y(x-y)=(x-y)^2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Add an affine term \(ax+b\).

\begin{hint}
Track the gradient change.
\end{hint}

\begin{solution}
The function difference gains \(a(x-y)\) while the tangent term gains the same quantity. They cancel exactly.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, treatment of dually flat spaces, canonical divergences and the projection theorem.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
