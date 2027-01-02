---
layout: note-detail
breadcrumb_child_label_en: "2. The Monge and Kantorovich problems"
breadcrumb_child_label_fr: "2. Les problèmes de Monge et de Kantorovitch"
breadcrumb_child_label_zh: "2. 蒙日问题与康托罗维奇问题"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/transport-plans-and-couplings/"
note_next_url: "/notes/optimal-transport/discrete-transport-and-assignment-problems/"
note_template: unified-v1
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Set up both optimization problems and identify when atom splitting makes a map impossible.</p>

The two classical formulations ask the same physical question at different mathematical resolutions. Monge moves each source point to one destination; Kantorovich permits randomized destinations and thereby turns a nonlinear constraint into a convex feasible set.

### Transport costs {#transport-costs}

Let \(c:X\times Y\to(-\infty,\infty]\) be a Borel cost. Unless stated otherwise, assume the cost is bounded below, so its integrals are defined without subtracting infinities. The value \(c(x,y)=+\infty\) may encode a forbidden movement. For existence results we usually assume that \(c\) is lower semicontinuous and bounded below, while duality requires additional integrability conditions.

\begin{definition}[[Definition 2.1 (Transport costs).](#definition-transport-costs){: .note-permalink aria-label="Link to definition 2.1"}]
For a measurable map \(T:X\to Y\) satisfying \(T_\#\mu=\nu\), its Monge cost is
\[
\mathcal C_M(T)=\int_X c(x,T(x))\,\mathrm{d}\mu(x).
\]
The Monge value is
\[
M_c(\mu,\nu)=\inf_{T_\#\mu=\nu}\mathcal C_M(T),
\]
with value \(+\infty\) if no admissible map exists.
\end{definition}
{: #definition-transport-costs data-result-number="2.1"}

\begin{definition}[[Definition 2.2 (Transport costs).](#definition-transport-costs-2){: .note-permalink aria-label="Link to definition 2.2"}]
The Kantorovich value is
\[
K_c(\mu,\nu)=\inf_{\pi\in\Pi(\mu,\nu)}
\int_{X\times Y}c(x,y)\,\mathrm{d}\pi(x,y).
\]
A minimizer is an optimal transport plan. If it has the form \((\operatorname{id},T)_\#\mu\), then \(T\) is an optimal transport map.
\end{definition}
{: #definition-transport-costs-2 data-result-number="2.2"}

### Kantorovich relaxation {#kantorovich-relaxation}

\begin{proposition}[[Proposition 2.3 (Kantorovich relaxation).](#proposition-kantorovich-relaxation){: .note-permalink aria-label="Link to proposition 2.3"}]
Every admissible Monge map induces an admissible Kantorovich plan with the same cost. Consequently,
\[
K_c(\mu,\nu)\le M_c(\mu,\nu).
\]
\end{proposition}
{: #proposition-kantorovich-relaxation data-result-number="2.3"}

\begin{proof}
Given \(T_\#\mu=\nu\), let \(F(x)=(x,T(x))\) and \(\pi_T=F_\#\mu\). For Borel \(A\subset X,B\subset Y\),
\[
\begin{aligned}
\pi_T(A\times Y)&=\mu(F^{-1}(A\times Y))=\mu(A),\\
\pi_T(X\times B)&=\mu(F^{-1}(X\times B))=\mu(T^{-1}(B))=\nu(B).
\end{aligned}
\]
Thus \(\pi_T\in\Pi(\mu,\nu)\). The change-of-variables identity yields, whenever the cost integral is defined (in particular for a cost bounded below),
\[
K_c(\mu,\nu)\le\int_{X\times Y}c\,\mathrm{d}\pi_T
=\int_X c\circ F\,\mathrm{d}\mu
=\mathcal C_M(T).
\]
Taking the infimum over all admissible \(T\) gives \(K_c\le M_c\). If there is no such \(T\), then \(M_c=+\infty\) and the inequality still holds.
\end{proof}
{: #proof-1 data-proof-status="proof"}

The inequality can be strict because the Monge feasible set may be empty. Even when maps exist, the relaxed problem is analytically better behaved: \(\Pi(\mu,\nu)\) is convex and weakly compact, while a weak limit of graph measures need not itself be concentrated on a graph.

\begin{example}[[Example 2.4 (Atomic obstruction).](#example-atomic-obstruction){: .note-permalink aria-label="Link to example 2.4"}]
If \(\mu=\delta_0\) and \(\nu=\tfrac12(\delta_{-1}+\delta_1)\), then \(M_c(\mu,\nu)=+\infty\) for every finite cost because no map can split the atom at \(0\). The Kantorovich problem has the unique feasible plan \(\delta_0\otimes\nu\), with value \(\tfrac12c(0,-1)+\tfrac12c(0,1)\).
\end{example}
{: #example-atomic-obstruction data-result-number="2.4"}

### When transport maps exist {#when-transport-maps-exist}

\begin{theorem}[[Theorem 2.5 (Measurable transport theorem).](#theorem-measurable-transport-theorem){: .note-permalink aria-label="Link to theorem 2.5"}]
If \(X,Y\) are standard Borel spaces, \(\mu\) is nonatomic, and \(\nu\in\mathcal P(Y)\), then there exists a measurable \(T:X\to Y\) such that \(T_\#\mu=\nu\).
\end{theorem}
{: #theorem-measurable-transport-theorem data-result-number="2.5"}

\begin{proof}[Proof using the standard-Borel representation theorem.]
We invoke the following probability theorem: there are a measurable \(U:X\to(0,1)\) and a Borel embedding \(j:Y\to[0,1]\) such that
\[
U_\#\mu=\lambda_{(0,1)},\qquad B=j(Y)\text{ is Borel},\qquad j^{-1}:B\to Y\text{ is measurable}.
\]
Put \(\eta=j_\#\nu\), \(F(t)=\eta(( -\infty,t])\), and \(Q(u)=\inf\{t:F(t)\ge u\}\). Right-continuity of \(F\) gives
\[
Q(u)\le t\ \Longleftrightarrow\ u\le F(t),\qquad
\lambda\{u:Q(u)\le t\}=F(t).
\]
(The converse uses \(F(t+1/k)\ge u\) and then \(k\to\infty\).) Thus \(Q_\#\lambda=\eta\). In particular \(E=Q^{-1}(B)\) is Borel and
\[
\lambda(E)=\eta(B)=\nu(Y)=1.
\]
Fix \(y_0\in Y\) and set \(q(u)=j^{-1}(Q(u))\) on \(E\), and \(q(u)=y_0\) elsewhere. For Borel \(A\subset Y\), \(j(A)\) is Borel and
\[
\begin{aligned}
\lambda(q^{-1}(A))
&=\lambda\{u\in E:Q(u)\in j(A)\}\\
&=\eta(j(A))=\nu(j^{-1}(j(A)))=\nu(A).
\end{aligned}
\]
The exceptional set \(E^c\) has zero measure. Finally \(T=q\circ U\) is measurable and
\[
\mu(T^{-1}(A))
=\mu(U^{-1}(q^{-1}(A)))
=\lambda(q^{-1}(A))=\nu(A).
\]
Hence \(T_\#\mu=\nu\).
\end{proof}
{: #proof-2 data-proof-status="qualified-proof"}

This theorem gives feasibility, not optimality. The central structural question is therefore: under what assumptions is an optimal Kantorovich plan concentrated on a graph? For quadratic cost and an absolutely continuous source, Brenier's theorem answers this by showing that the unique optimal plan is induced by the gradient of a convex function.

### Three elementary models {#three-elementary-models}

\begin{example}[[Example 2.6 (Translation).](#example-translation){: .note-permalink aria-label="Link to example 2.6"}]
If \(\nu=(x\mapsto x+a)_\#\mu\) on \(\mathbb R^d\), then \(T(x)=x+a\) is admissible. For \(c(x,y)=|x-y|^p\), every point travels distance \(|a|\), so the cost is \(|a|^p\). Jensen's inequality applied to any coupling gives
\[
\int|x-y|^p\,\mathrm{d}\pi
\ge\left|\int(x-y)\,\mathrm{d}\pi\right|^p
=|a|^p,
\]
proving optimality when the first moments exist.
\end{example}
{: #example-translation data-result-number="2.6"}

\begin{example}[[Example 2.7 (Dilation).](#example-dilation){: .note-permalink aria-label="Link to example 2.7"}]
If \(\mu\) is uniform on \([0,1]\), \(\nu\) is uniform on \([0,2]\), and \(c(x,y)=|x-y|^2\), then \(T(x)=2x\) is admissible. One-dimensional monotone rearrangement will show that it is the unique optimal map \(\mu\)-almost everywhere.
\end{example}
{: #example-dilation data-result-number="2.7"}

\begin{example}[[Example 2.8 (A finite assignment).](#example-a-finite-assignment){: .note-permalink aria-label="Link to example 2.8"}]
For equal-weight empirical measures with distinct source locations \(\mu=n^{-1}\sum_i\delta_{x_i}\) and \(\nu=n^{-1}\sum_j\delta_{y_j}\), every permutation \(\sigma\) induces a map with cost \(n^{-1}\sum_i c(x_i,y_{\sigma(i)})\). Kantorovich plans are doubly stochastic matrices. The Birkhoff--von Neumann theorem implies that some optimal plan is a permutation plan, although uniqueness may fail.
\end{example}
{: #example-a-finite-assignment data-result-number="2.8"}

### Convexity gained by relaxation {#convexity-gained-by-relaxation}

The Kantorovich objective is linear in \(\pi\), and its feasible set is convex. This allows compactness arguments, linear-programming duality, perturbation analysis, and entropy regularization. None of these tools requires an optimizer to be deterministic. The later theory will first solve the relaxed problem and then use duality and convex geometry to decide whether the optimizer actually comes from a map.

### Exercises {#exercises}

<p class="note-exercise-topic">feasibility before optimality</p>

<ol class="note-exercises" markdown="1">

<li id="exercise-2-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-1">Exercise 2.1.</a></strong> For \(\mu=\delta_0\), \(\nu=(\delta_{-1}+\delta_1)/2\), and \(c=|x-y|^2\), find both optimal values.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Check whether a deterministic map can split a source atom before minimizing the cost.

</details>

<details markdown="1">
<summary>Solution</summary>

The only plan has cost one. There is no admissible map, so the Monge value is \(+\infty\).

</details>

</li>

<li id="exercise-2-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-2-2">Exercise 2.2.</a></strong> Compute the optimal quadratic cost from \(\operatorname{Unif}[0,1]\) to \(\operatorname{Unif}[a,a+1]\). Explain why your candidate is globally optimal.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Try a translation, then use the difference of the means to obtain a matching lower bound.

</details>

<details markdown="1">
<summary>Solution</summary>

Translation gives cost \(a^2\). Every coupling has mean displacement \(a\), so Jensen gives the matching lower bound.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<p><a href="https://cvgmt.sns.it/paper/2813/">Santambrogio, <em>Optimal transport for applied mathematicians</em>, Chapter 1</a>, for the distinction between feasibility, existence, and map structure.</p>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
