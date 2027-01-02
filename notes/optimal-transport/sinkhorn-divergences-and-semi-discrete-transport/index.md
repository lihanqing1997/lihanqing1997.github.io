---
layout: note-detail
breadcrumb_child_label_en: "11. Sinkhorn divergences and semi-discrete transport"
breadcrumb_child_label_fr: "11. Divergences de Sinkhorn et transport semi-discret"
breadcrumb_child_label_zh: "11. 辛克霍恩散度与半离散传输"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/entropic-regularization/"
note_next_url: "/notes/optimal-transport/displacement-interpolation/"
note_template: unified-v1
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Explain debiasing and recover a semi-discrete map from cell masses.</p>

Two complementary constructions improve the usability of transport without abandoning its geometry. Sinkhorn divergences remove the self-interaction bias of entropy. Semi-discrete transport keeps the source continuous and the target finite, converting the dual problem into a concave optimization over weighted geometric cells, differentiable when ties have zero source mass.

### Debiasing entropic transport {#debiasing-entropic-transport}

\begin{definition}[[Definition 11.1 (Debiasing entropic transport).](#definition-debiasing-entropic-transport){: .note-permalink aria-label="Link to definition 11.1"}]
The Sinkhorn divergence is
\[
S_\varepsilon(\mu,\nu)
=
\operatorname{OT}_\varepsilon(\mu,\nu)
-\frac12\operatorname{OT}_\varepsilon(\mu,\mu)
-\frac12\operatorname{OT}_\varepsilon(\nu,\nu).
\]
The subtraction makes every self-comparison zero. It does not remove every finite-regularization bias relative to ordinary transport.
\end{definition}
{: #definition-debiasing-entropic-transport data-result-number="11.1"}

\begin{theorem}[[Theorem 11.2 (Definiteness (external theorem)).](#theorem-definiteness-external-theorem){: .note-permalink aria-label="Link to theorem 11.2"}]
Let \(X\subset\mathbb R^d\) be compact, \(c(x,y)=|x-y|^q\) with \(0<q\le2\), and \(\varepsilon>0\). For probability measures on \(X\), \(S_\varepsilon(\mu,\nu)\ge0\) and
\[
S_\varepsilon(\mu,\nu)=0\quad\Longleftrightarrow\quad\mu=\nu.
\]
Symmetry follows when the cost is symmetric.
\end{theorem}
{: #theorem-definiteness-external-theorem data-result-number="11.2" data-result-status="external"}

This is the positive-kernel definiteness theorem of <a href="https://arxiv.org/abs/1810.08278">Feydy et al., Theorem 1</a>; its kernel-positivity argument is an external input. The statement is cost dependent: debiasing an arbitrary asymmetric or non-negative-type cost need not produce a metric-like divergence. Even in the favorable case, the triangle inequality is not generally asserted.

### Interpolation between transport and kernel discrepancies {#interpolation-between-transport-and-kernel-discrepancies}

\begin{theorem}[[Theorem 11.3 (Two limiting regimes).](#theorem-two-limiting-regimes){: .note-permalink aria-label="Link to theorem 11.3"}]
For the compact Euclidean setting above,
\[
\lim_{\varepsilon\downarrow0}S_\varepsilon(\mu,\nu)
=\operatorname{OT}_0(\mu,\nu),
\]
while
\[
\lim_{\varepsilon\to\infty}S_\varepsilon(\mu,\nu)
=
\int c\,\mathrm{d}\mu\,\mathrm{d}\nu
-\frac12\int c\,\mathrm{d}\mu\,\mathrm{d}\mu
-\frac12\int c\,\mathrm{d}\nu\,\mathrm{d}\nu.
\]
The latter is an energy-distance or maximum-mean-discrepancy form when \(-c\) induces a positive kernel modulo constants.
\end{theorem}
{: #theorem-two-limiting-regimes data-result-number="11.3"}

\begin{proof}
Define \(C(\alpha,\beta)=\int c(x,y)\,\alpha(\mathrm{d}x)\beta(\mathrm{d}y)\). The preceding chapter proves convergence of the full entropic values:
\[
\operatorname{OT}_\varepsilon(\alpha,\beta)\to
\begin{cases}\operatorname{OT}_0(\alpha,\beta),&\varepsilon\downarrow0,\\C(\alpha,\beta),&\varepsilon\to\infty.\end{cases}
\]
For \(c(x,y)=|x-y|^q\), nonnegativity and the diagonal plan imply
\[
0\le\operatorname{OT}_0(\alpha,\alpha)
\le\int c(x,x)\,\mathrm{d}\alpha(x)=0.
\]
All limiting values are finite on compact sets. Taking limits in the finite three-term expression therefore gives
\[
\begin{aligned}
\lim_{\varepsilon\downarrow0}S_\varepsilon(\mu,\nu)
&=\operatorname{OT}_0(\mu,\nu)-\tfrac12\cdot0-\tfrac12\cdot0,\\
\lim_{\varepsilon\to\infty}S_\varepsilon(\mu,\nu)
&=C(\mu,\nu)-\tfrac12C(\mu,\mu)-\tfrac12C(\nu,\nu).
\end{aligned}
\]
These substitutions are justified by convergence of objectives, including their entropy penalties, established in the preceding chapter.
\end{proof}
{: #proof-1 data-proof-status="proof"}

### Statistical smoothing and bias {#statistical-smoothing-and-bias}

For fixed \(\varepsilon>0\), positive kernels make dual potentials smooth functions of the marginals, so \(S_\varepsilon(\widehat\mu_n,\widehat\nu_m)\) can have root-sample Gaussian limits away from degenerate cases under substantially weaker dimensional conditions than unregularized transport. If \(\varepsilon=\varepsilon_n\downarrow0\), inference must balance three terms:
\[
\text{total error}
=
\text{sampling error}
+\text{entropic bias}
+\text{numerical error}.
\]
Sending \(\varepsilon_n\) to zero too quickly restores the nonsmooth and dimension-sensitive behavior of ordinary transport.

### The semi-discrete setting {#the-semi-discrete-setting}

\begin{definition}[[Definition 11.4 (The semi-discrete setting).](#definition-the-semi-discrete-setting){: .note-permalink aria-label="Link to definition 11.4"}]
Let the source be \(\mu=\rho(x)\,\mathrm{d}x\) on \(\Omega\subset\mathbb R^d\), and let
\[
\nu=\sum_{j=1}^Nb_j\delta_{y_j},\qquad b_j>0,\quad\sum_jb_j=1.
\]
For the results below assume \(\Omega\) compact, \(\mu\) absolutely continuous, the sites distinct, and \(c(x,y)=\tfrac12|x-y|^2\). Ties lie in hyperplanes of zero source mass. Semi-discrete transport seeks a measurable partition of \(\Omega\) into cells of masses \(b_j\), sending each cell to \(y_j\).
\end{definition}
{: #definition-the-semi-discrete-setting data-result-number="11.4"}

### Laguerre cells and the dual objective {#laguerre-cells-and-the-dual-objective}

\begin{definition}[[Definition 11.5 (Laguerre cells and the dual objective).](#definition-laguerre-cells-and-the-dual-objective){: .note-permalink aria-label="Link to definition 11.5"}]
For weights \(\psi\in\mathbb R^N\), define
\[
L_j(\psi)
=
\{x:c(x,y_j)-\psi_j
\le c(x,y_k)-\psi_k\ \text{for every }k\}.
\]
These are Laguerre cells. For quadratic cost they are power cells, bounded by affine hyperplanes.
\end{definition}
{: #definition-laguerre-cells-and-the-dual-objective data-result-number="11.5"}

\begin{theorem}[[Theorem 11.6 (Semi-discrete dual).](#theorem-semi-discrete-dual){: .note-permalink aria-label="Link to theorem 11.6"}]
The dual problem is the unconstrained concave maximization
\[
\max_{\psi\in\mathbb R^N}
\Phi(\psi),
\qquad
\Phi(\psi)
=
\sum_{j=1}^Nb_j\psi_j
+\int_\Omega\min_j\{c(x,y_j)-\psi_j\}\,\mathrm{d}\mu(x).
\]
At a maximizer, \(\mu(L_j(\psi))=b_j\) for every \(j\), and the optimal map is
\[
T(x)=y_j\quad\text{for }x\in L_j(\psi).
\]
\end{theorem}
{: #theorem-semi-discrete-dual data-result-number="11.6"}

\begin{proof}
For fixed \(\psi\in\mathbb R^N\), dual feasibility is
\[
\varphi(x)\le c(x,y_j)-\psi_j\quad(1\le j\le N),
\]
so the largest feasible source potential is \(m_\psi(x)=\min_j(c(x,y_j)-\psi_j)\). Since \(\mu\ge0\), choosing this largest potential maximizes its integral and yields \(\Phi(\psi)=b\cdot\psi+\int m_\psi\,\mathrm{d}\mu\). The minimum of affine functions of \(\psi\) is concave, hence \(\Phi\) is concave. Dual attainment follows from compact continuous-cost duality, restricting \(\mu\) to its compact support.

For quadratic cost and distinct sites, each tie set satisfies
\[
c(x,y_i)-c(x,y_j)=\psi_i-\psi_j,
\]
an affine hyperplane with nonzero normal \(y_j-y_i\). Their finite union is Lebesgue-null, hence \(\mu\)-null. At a point with unique minimizing index \(k(x)\), the finite gap to the other indices is positive. Therefore, for sufficiently small \(|h|\),
\[
\frac{m_{\psi+he_j}(x)-m_\psi(x)}{h}=-\mathbf1_{\{k(x)=j\}}.
\]
For every \(x,h\ne0\), the elementary minimum inequality gives
\[
|m_{\psi+he_j}(x)-m_\psi(x)|\le|h|.
\]
The quotient is bounded by the integrable constant one; dominated convergence implies
\[
\partial_{\psi_j}\Phi=b_j+\int(-\mathbf1_{L_j})\,\mathrm{d}\mu=b_j-\mu(L_j).
\]
At an unconstrained maximizer all partial derivatives vanish, so \(\mu(L_j)=b_j\). Define \(T(x)=y_j\) on cell \(j\), resolving null ties arbitrarily. Then
\[
T_\#\mu(\{y_j\})=\mu(L_j)=b_j,\qquad
m_\psi(x)+\psi_j=c(x,y_j)\quad(x\in L_j).
\]
The map is feasible and its graph is a dual contact set; the optimality certificate proves it is optimal.
\end{proof}
{: #proof-2 data-proof-status="proof"}

### Power diagrams for quadratic cost {#power-diagrams-for-quadratic-cost}

For \(c(x,y)=\tfrac12|x-y|^2\),
\[
L_j(\psi)
=
\left\{
x:x\cdot(y_k-y_j)
\le\frac{|y_k|^2-|y_j|^2}{2}+\psi_j-\psi_k
\ \forall k
\right\}.
\]
Each cell is the intersection of \(\Omega\) with a convex polyhedron; the cell is convex when \(\Omega\) is convex. Changing \(\psi_j\) moves its facets without moving the sites \(y_j\); the weights are exactly the variables required to match prescribed cell masses.

### Hessian and Newton geometry {#hessian-and-newton-geometry}

\begin{proposition}[[Proposition 11.7 (Hessian structure).](#proposition-hessian-structure){: .note-permalink aria-label="Link to proposition 11.7"}]
Assume \(\Omega\) is a bounded polytope, \(\rho\) is continuous and positive, all cells have positive mass, and the facets have stable combinatorics near the chosen weights. Assume intersections of distinct facet hyperplanes, and their intersections with boundary facets when they are not coincident, have codimension at least two; exclude coincident moving and boundary facets. For \(i\ne j\),
\[
\frac{\partial^2\Phi}{\partial\psi_i\partial\psi_j}
=
\int_{F_{ij}}
\frac{\rho(x)}
{|\nabla_xc(x,y_i)-\nabla_xc(x,y_j)|}
\,\mathrm{d}\mathcal H^{d-1}(x),
\]
where \(F_{ij}=L_i\cap L_j\) is the common facet, and
\[
\frac{\partial^2\Phi}{\partial\psi_i^2}
=-\sum_{j\ne i}\frac{\partial^2\Phi}{\partial\psi_i\partial\psi_j}.
\]
Thus the Hessian is a negative weighted graph Laplacian.
\end{proposition}
{: #proposition-hessian-structure data-result-number="11.7"}

\begin{proof}
For \(i\ne j\), set \(g_{ij}(x)=c(x,y_i)-c(x,y_j)\), \(a=\psi_i-\psi_j\), and
\[
D_{ij}=\Omega\cap\bigcap_{k\ne i,j}\{c(x,y_i)-c(x,y_k)\le\psi_i-\psi_k\}.
\]
Then \(L_i=D_{ij}\cap\{g_{ij}\le a\}\). Only the last threshold changes under \(\psi_j\mapsto\psi_j+h\); for \(h>0\), it becomes \(a-h\). Thus, exactly up to null boundaries,
\[
\mu(L_i(\psi+he_j))-\mu(L_i(\psi))
=-\int_{D_{ij}\cap\{a-h<g_{ij}\le a\}}\rho(x)\,\mathrm{d}x.
\]
Since \(g_{ij}\) is affine with nonzero gradient, the coarea formula gives
\[
\frac{\mu(L_i(\psi+he_j))-\mu(L_i(\psi))}{h}
=-\frac1h\int_{a-h}^a A_{ij}(s)\,\mathrm{d}s,
\quad
A_{ij}(s)=\int_{D_{ij}\cap\{g_{ij}=s\}}\frac{\rho}{|\nabla g_{ij}|}\,\mathrm{d}\mathcal H^{d-1}.
\]
The same formula with oriented integrals holds for \(h<0\). The stated transversality and stable-combinatorics assumptions make \(A_{ij}\) continuous at \(a\): parameterize the parallel slices in a fixed hyperplane; their indicators converge except on codimension-one boundaries within that hyperplane, a null set, and are bounded on a fixed compact set. Continuity and boundedness of \(\rho\) permit dominated convergence in this parameterization. Therefore
\[
\left|\frac1h\int_{a-h}^aA_{ij}(s)\,\mathrm{d}s-A_{ij}(a)\right|
\le\sup_{|s-a|\le|h|}|A_{ij}(s)-A_{ij}(a)|\to0.
\]
It follows that \(\partial_{\psi_j}\mu(L_i)=-w_{ij}\), with \(w_{ij}=A_{ij}(a)\). Differentiating \(\partial_{\psi_i}\Phi=b_i-\mu(L_i)\) gives \(H_{ij}=w_{ij}\) for \(i\ne j\).

The cells satisfy \(L_i(\psi+t\mathbf1)=L_i(\psi)\). Differentiating this identity gives \(\sum_jH_{ij}=0\), hence \(H_{ii}=-\sum_{j\ne i}w_{ij}\). Since \(w_{ij}=w_{ji}\ge0\),
\[
\begin{aligned}
z^\top Hz
&=-\sum_i\sum_{j\ne i}w_{ij}z_i^2+2\sum_{i<j}w_{ij}z_iz_j\\
&=-\sum_{i<j}w_{ij}(z_i^2+z_j^2-2z_iz_j)
=-\sum_{i<j}w_{ij}(z_i-z_j)^2\le0.
\end{aligned}
\]
Equality holds exactly when \(z_i=z_j\) along every edge with \(w_{ij}>0\), namely when \(z\) is constant on each connected component.
\end{proof}
{: #proof-3 data-proof-status="proof"}

After fixing a gauge such as \(\sum_j\psi_j=0\), Newton's method solves
\[
D^2\Phi(\psi)\,\Delta\psi=-\nabla\Phi(\psi).
\]
Damping keeps all cells nonempty and ensures ascent. The Laplacian structure explains both fast local convergence and ill-conditioning when cells nearly disappear.

### A one-dimensional cell calculation {#a-one-dimensional-cell-calculation}

\begin{example}[[Example 11.8 (A one-dimensional cell calculation).](#example-a-one-dimensional-cell-calculation){: .note-permalink aria-label="Link to example 11.8"}]
Let \(y_1<y_2\) and \(c(x,y)=\tfrac12|x-y|^2\). The boundary \(r\) between the two cells satisfies
\[
\frac12|r-y_1|^2-\psi_1
=
\frac12|r-y_2|^2-\psi_2,
\]
hence
\[
r=\frac{y_1+y_2}{2}+\frac{\psi_1-\psi_2}{y_2-y_1}.
\]
The mass condition \(F_\mu(r)=b_1\) determines the weight difference. Thus the semi-discrete dual recovers the quantile boundary exactly.
\end{example}
{: #example-a-one-dimensional-cell-calculation data-result-number="11.8"}

### Consistency under discretization {#consistency-under-discretization}

If discrete targets \(\nu_N\to\nu\) in \(W_2\), stability gives convergence of semi-discrete optimal values. Under uniqueness and regularity, the cell maps converge in measure to the Brenier map. This makes semi-discrete transport both a geometric solver and a principled map estimator, provided the discretization and density estimation errors are controlled.

### Exercises {#exercises}

<p class="note-exercise-topic">self-costs and cell boundaries</p>

<ol class="note-exercises" markdown="1">

<li id="exercise-11-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-11-1">Exercise 11.1.</a></strong> For uniform source on \([0,1]\), target sites 0 and 1, and weights \(b=(1/4,3/4)\), find the quadratic semi-discrete map.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The mass of the first cell fixes its boundary; monotonicity determines which target receives that cell.

</details>

<details markdown="1">
<summary>Solution</summary>

The cell boundary is the source quantile \(r=1/4\). Send \([0,1/4]\) to 0 and the rest to 1. With cost \(|x-y|^2/2\), the dual difference is \(\psi_1-\psi_2=-1/4\).

</details>

</li>

<li id="exercise-11-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-11-2">Exercise 11.2.</a></strong> For quadratic ground cost, simplify the large-\(\varepsilon\) limit of \(S_\varepsilon\). Can it distinguish all laws?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Expand the squared distance and subtract the two self-cost terms.

</details>

<details markdown="1">
<summary>Solution</summary>

Expansion leaves \(|m_\mu-m_\nu|^2\). Distinct laws with the same mean have zero limiting discrepancy, although finite-\(\varepsilon\) definiteness holds under the stated assumptions.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<p><a href="https://arxiv.org/abs/1810.08278">Feydy et al.</a>, for finite-regularization definiteness; <a href="https://arxiv.org/abs/1803.00567">Peyré–Cuturi, <em>Computational optimal transport</em>, Chapter 5</a>, for semi-discrete cells and optimization.</p>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
