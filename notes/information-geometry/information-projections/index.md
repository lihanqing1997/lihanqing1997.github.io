---
layout: note-detail
breadcrumb_child_label_en: "26. Information projections"
breadcrumb_child_label_fr: "26. Projections d'information"
breadcrumb_child_label_zh: "26. 信息投影"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/dual-geodesics-pythagorean-theorem/"
note_next_url: "/notes/information-geometry/exponential-families-dually-flat-manifolds/"
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

**Learning goal.** Compute an information projection under a mass constraint.
{: .note-learning-goal}

Information projections minimize a divergence over a model or constraint set. Their first-order conditions are geometric orthogonality conditions.

### I- and M-projections

The names refer to the two KL directions and their relation with exponential and mixture geometry.

\begin{definition}\label{definition-i-and-m-projections}
For a set \(\mathcal C\), an I-projection often means a minimizer of \(D(P\|Q)\) or \(D(Q\|P)\) depending on convention. To avoid ambiguity, this note always states the objective explicitly:
\[
\min_{Q\in\mathcal C}D(P\|Q),\qquad \min_{Q\in\mathcal C}D(Q\|P).
\]
\end{definition}

\begin{remark}\label{remark-i-and-m-projections}
The ambiguity of terminology is common. The geometry is unambiguous once the KL order and the affine structure of \(\mathcal C\) are specified.
\end{remark}

### Moment constraints and exponential form

Minimizing KL subject to moment constraints gives exponential tilting.

\begin{theorem}\label{theorem-moment-constraints-and-exponential-form}
Minimizing \(D(Q\|P)\) subject to \(\mathbb E_Q T_j=c_j\) gives, when a solution exists,
\[
\frac{\mathrm{d}Q_\lambda}{\mathrm{d}P}
=\exp\{\lambda^jT_j-\psi(\lambda)\}.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Use Lagrange multipliers for normalization and moment constraints. The first variation of \(\int q\log(q/p)\,\mathrm{d}\mu\) plus linear constraint terms gives \(\log(q/p)+1-\alpha-\lambda^jT_j=0\). Solving yields the exponential tilt, with \(\psi\) normalizing the density.
\end{proof}

### Projection onto exponential families

Maximum likelihood can be read as a KL projection in expectation coordinates.

\begin{proposition}\label{proposition-projection-onto-exponential-families}
For an exponential family, the likelihood equations set model expectation parameters equal to empirical sufficient-statistic averages.
\end{proposition}

\begin{proof}\label{proof-2}
The log likelihood is \(\theta^i\bar T_i-\psi(\theta)\) up to constants. Differentiating gives \(\bar T_i-\partial_i\psi(\theta)\). Setting this to zero yields \(\eta_i(\theta)=\bar T_i\).
\end{proof}

### Alternating projections

Iterative proportional fitting alternates between dual affine constraint sets.

\begin{remark}\label{remark-alternating-projections}
When constraint sets are mixture-flat or exponential-flat, alternating KL projections can be analyzed through repeated Pythagorean identities.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Existence and uniqueness

An information projection is a minimizer of a directed divergence over a
model or constraint set. In finite dimensions, continuity plus compactness
gives existence; strict convexity in the optimized argument gives uniqueness.
On noncompact or infinite-dimensional sets, one instead needs coercivity,
uniform integrability, or lower semicontinuity in an appropriate topology.

\begin{theorem}[linear-family I-projection]\label{theorem-linear-family-i-projection}
Let
\[
\mathcal C=\left\{Q:E_QT_j=c_j,\ 1\le j\le k\right\}
\]
be nonempty, and let \(P\) have positive density. Under an interior constraint
qualification, the minimizer of \(D(Q\|P)\) over \(\mathcal C\) has
\[
\frac{\mathrm{d}Q_\lambda}{\mathrm{d}P}(x)
=\exp\{\lambda^\top T(x)-\psi_P(\lambda)\},
\]
where \(\lambda\) is chosen to match the moments.
\end{theorem}

\begin{proof}\label{proof-3}
Introduce multipliers for
normalization and moment constraints. The first variation of
\(\int q\log(q/p)\,\mathrm{d}\mu\) in a signed direction \(h\) is
\(\int h\{1+\log(q/p)\}\,\mathrm{d}\mu\). Stationarity therefore requires
\(\log(q/p)=\lambda^\top T-\text{constant}\). Normalization gives
\(\psi_P\), and strict convexity of KL in \(Q\) gives uniqueness.
\end{proof}

\begin{corollary}\label{corollary-existence-and-uniqueness}
For every \(Q\in\mathcal C\),
\[
D(Q\|P)=D(Q\|Q_\lambda)+D(Q_\lambda\|P).
\]
\end{corollary}

\begin{proof}\label{proof-4}
Subtract the three KL terms.
The remainder is
\[
\int(q-q_\lambda)\log(q_\lambda/p)\,\mathrm{d}\mu,
\]
which vanishes because \(\log(q_\lambda/p)\) is an affine combination of the
constrained moments.
\end{proof}

### Projection onto an exponential family

For an exponential family \(Q_\theta\), minimizing \(D(P\|Q_\theta)\)
matches \(E_PT\) to \(E_{Q_\theta}T\). This is the population form of maximum
likelihood: replacing \(P\) by the empirical distribution makes the
M-projection equation the likelihood score equation. Failure of the empirical
moment to lie in the interior of the mean space explains nonexistence of a
finite MLE.

### Convergence of cyclic Bregman projections {#alternating-projections-1}

\begin{theorem}[finite-dimensional Bregman alternation]\label{theorem-finite-dimensional-bregman-alternation}
For closed affine sets with nonempty intersection,
cyclic Bregman projections decrease the divergence to the intersection and,
under standard Legendre and coercivity conditions, converge to its projection.
\end{theorem}

\begin{proof}\label{proof-of-theorem-finite-dimensional-bregman-alternation}
Write \(x_{k+1}\) for the minimizer of \(D_\psi(\cdot,x_k)\) over the next affine set. Assume a finite cyclic list, interior minimizers, a strictly convex smooth potential, a common interior point \(z\), and a compact subset of the open domain containing the sublevel \(D_\psi(z,x)\le D_\psi(z,x_0)\). For every common point \(u\) the gradient difference \(\nabla\psi(x_{k+1})-\nabla\psi(x_k)\) is orthogonal to \(u-x_{k+1}\) by differentiation in both affine directions. The three-point formula gives \(D_\psi(u,x_k)=D_\psi(u,x_{k+1})+D_\psi(x_{k+1},x_k)\).

Taking \(u=z\) keeps iterates in the compact set and makes step divergences summable. Step lengths tend to zero, since otherwise a convergent pair of subsequences with separated limits would have zero divergence. Every cluster point therefore belongs to all the closed sets by examining the next full cycle. Summed gradient differences annihilate the direction space of the intersection. At any cluster point this is the optimality condition for projecting \(x_0\) onto the intersection. Strict convexity makes the projection unique, hence the whole compact sequence converges.
\end{proof}

Iterative proportional fitting is the KL instance for marginal constraints.
Each step rescales one margin, satisfies an exact Pythagorean identity, and
cannot increase the target divergence. For general convex sets, Dykstra
corrections are needed; naive alternation need not recover the joint
projection.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For reference \((0.2,0.3,0.5)\) and imposed third mass 0.2, minimizing candidate-to-reference KL preserves conditional proportions on the first two cells. Their new masses are \(0.32,0.48\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Verify by a derivative.

\begin{hint}
Write the first two masses as \(x,0.8-x\).
\end{hint}

\begin{solution}
The derivative is \(\log(x/0.2)-\log((0.8-x)/0.3)\). Setting it to zero gives \(x=0.32\). The second derivative is positive.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, treatment of dually flat spaces, canonical divergences and the projection theorem.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
