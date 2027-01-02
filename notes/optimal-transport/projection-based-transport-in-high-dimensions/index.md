---
layout: note-detail
breadcrumb_child_label_en: "23. Projection-based transport in high dimensions"
breadcrumb_child_label_fr: "23. Transport par projections en grande dimension"
breadcrumb_child_label_zh: "23. 高维投影型传输"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/inference-for-transport-costs-maps-and-barycenters/"
note_next_url: "/notes/optimal-transport/monge-ampere-equation/"
note_template: unified-v1
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Compute sliced discrepancies while keeping their statistical, directional, and geometric limitations separate.</p>

Projection-based distances replace one difficult high-dimensional transport problem by a family of low-dimensional ones. Their appeal is mathematical as well as computational: one-dimensional transport is explicit, empirical rates improve, and the Cramér--Wold theorem preserves identifiability when all directions are retained.

### Sliced Wasserstein distance {#sliced-wasserstein-distance}

\begin{definition}[[Definition 23.1 (Sliced Wasserstein distance).](#definition-sliced-wasserstein-distance){: .note-permalink aria-label="Link to definition 23.1"}]
Let \(1\le p<\infty\) and \(\mu,\nu\in\mathcal P_p(\mathbb R^d)\). For \(\theta\in\mathbb S^{d-1}\), let \(P_\theta(x)=\theta^\top x\), and let \(\sigma\) be normalized surface measure on the sphere. Define
\[
\operatorname{SW}_p^p(\mu,\nu)
=\int_{\mathbb S^{d-1}}
W_p^p(P_{\theta\#}\mu,P_{\theta\#}\nu)\,\mathrm{d}\sigma(\theta).
\]
The max-sliced distance is
\[
\operatorname{MSW}_p(\mu,\nu)
=\sup_{\theta\in\mathbb S^{d-1}}
W_p(P_{\theta\#}\mu,P_{\theta\#}\nu).
\]
\end{definition}
{: #definition-sliced-wasserstein-distance data-result-number="23.1"}

\begin{theorem}[[Theorem 23.2 (Metric property).](#theorem-metric-property){: .note-permalink aria-label="Link to theorem 23.2"}]
\(\operatorname{SW}_p\) and \(\operatorname{MSW}_p\) are metrics on \(\mathcal P_p(\mathbb R^d)\).
\end{theorem}
{: #theorem-metric-property data-result-number="23.2"}

\begin{proof}
Symmetry and nonnegativity are immediate. Write \(a_\theta=W_p(P_{\theta\#}\mu,P_{\theta\#}\nu)\), \(b_\theta=W_p(P_{\theta\#}\nu,P_{\theta\#}\eta)\). The one-dimensional triangle inequality and Minkowski give
\[
\begin{aligned}
\operatorname{SW}_p(\mu,\eta)
&\le\left(\int(a_\theta+b_\theta)^p\,\mathrm{d}\sigma\right)^{1/p}\\
&\le\left(\int a_\theta^p\,\mathrm{d}\sigma\right)^{1/p}
+\left(\int b_\theta^p\,\mathrm{d}\sigma\right)^{1/p}
=\operatorname{SW}_p(\mu,\nu)+\operatorname{SW}_p(\nu,\eta).
\end{aligned}
\]
For the maximum version, \(\sup_\theta(a_\theta+b_\theta)\le\sup_\theta a_\theta+\sup_\theta b_\theta\) proves the analogous inequality. Finiteness follows from the projection bound in the next proposition. Measurability in direction follows from
\[
W_p(P_{\theta\#}\mu,P_{\eta\#}\mu)\le|\theta-\eta|\left(\int|x|^p\,\mathrm{d}\mu\right)^{1/p},
\]
Indeed, the coupling \((P_\theta,P_\eta)_\#\mu\) has cost
\[
\int|(\theta-\eta)^\top x|^p\,\mathrm{d}\mu(x)
\le|\theta-\eta|^p\int|x|^p\,\mathrm{d}\mu(x).
\]
Writing \(M_p(\mu)=(\int|x|^p\,\mathrm{d}\mu)^{1/p}\), triangle inequality gives
\[
|a_\theta-a_\eta|\le|\theta-\eta|(M_p(\mu)+M_p(\nu)).
\]
Thus the directional integrand is continuous and measurable. If \(\operatorname{SW}_p=0\), the integrand vanishes on a full-surface-measure set \(A\). This set is dense because every nonempty open patch has positive surface measure (for \(d=1\), each of the two directions has positive mass). For each \(\theta\), choose \(\theta_j\in A\) tending to it. For every \(r\in\mathbb R\),
\[
e^{ir\theta_j\cdot x}\to e^{ir\theta\cdot x},\qquad |e^{ir\theta_j\cdot x}|=1\in L^1(\mu)\cap L^1(\nu).
\]
Dominated convergence therefore gives
\[
\widehat\mu(r\theta)=\lim_j\widehat\mu(r\theta_j)=\lim_j\widehat\nu(r\theta_j)=\widehat\nu(r\theta).
\]
Every frequency has the form \(r\theta\); uniqueness of characteristic functions gives \(\mu=\nu\). If \(\operatorname{MSW}_p=0\), every direction already has equal projected laws, so the same conclusion holds.
\end{proof}
{: #proof-1 data-proof-status="proof"}

### Comparison with ordinary Wasserstein distance {#comparison-with-ordinary-wasserstein-distance}

\begin{proposition}[[Proposition 23.3 (Projection contraction).](#proposition-projection-contraction){: .note-permalink aria-label="Link to proposition 23.3"}]
\[
\operatorname{SW}_p(\mu,\nu)
\le\operatorname{MSW}_p(\mu,\nu)
\le W_p(\mu,\nu).
\]
\end{proposition}
{: #proposition-projection-contraction data-result-number="23.3"}

\begin{proof}
Surface measure \(\sigma\) is normalized to mass one. For the nonnegative function \(a_\theta=W_p(P_{\theta\#}\mu,P_{\theta\#}\nu)\),
\[
\int a_\theta^p\,\mathrm{d}\sigma\le(\sup_\theta a_\theta)^p\sigma(\mathbb S^{d-1})=(\operatorname{MSW}_p)^p.
\]
For any \(\pi\in\Pi(\mu,\nu)\), \((P_\theta,P_\theta)_\#\pi\) couples the projected laws, and \(|\theta|=1\) gives
\[
W_p^p(P_{\theta\#}\mu,P_{\theta\#}\nu)
\le\int|\theta^\top(x-y)|^p\,\mathrm{d}\pi
\le\int|x-y|^p\,\mathrm{d}\pi.
\]
Taking the infimum over \(\pi\), then the supremum over \(\theta\), and finally positive \(p\)-th roots, yields
\[
\operatorname{SW}_p\le\operatorname{MSW}_p\le W_p.
\]
\end{proof}
{: #proof-2 data-proof-status="proof"}

A reverse inequality requires restrictions such as compact support or regularity, and its constant generally deteriorates with dimension. Projection distances are therefore weaker quantitatively even though they identify the law.

### Quantile representation {#quantile-representation}

Every projected problem is one-dimensional:
\[
\operatorname{SW}_p^p(\mu,\nu)
=
\int_{\mathbb S^{d-1}}\int_0^1
|F_{\mu,\theta}^{-1}(u)-F_{\nu,\theta}^{-1}(u)|^p
\,\mathrm{d}u\,\mathrm{d}\sigma(\theta).
\]
Here \(F_{\mu,\theta}\) is the distribution function of \(\theta^\top X\). This formula replaces a high-dimensional coupling by sorting along directions.

### Identifiability through the Radon transform {#identifiability-through-the-radon-transform}

If \(\mu\) has density \(f\), the density of \(P_{\theta\#}\mu\) is the Radon transform
\[
\mathcal Rf(\theta,t)
=\int_{\{x:\theta^\top x=t\}}f(x)\,\mathrm{d}\mathcal H^{d-1}(x).
\]
The Fourier-slice theorem states that the one-dimensional Fourier transform in \(t\) equals \(\widehat f(s\theta)\). Thus all projected laws determine the full characteristic function and hence the original distribution.

### Empirical behavior {#empirical-behavior}

\begin{proposition}[[Proposition 23.4 (Reduction to one-dimensional rates).](#proposition-reduction-to-one-dimensional-rates){: .note-permalink aria-label="Link to proposition 23.4"}]
For the empirical measure \(\widehat\mu_n\),
\[
\mathbb E\operatorname{SW}_p^p(\widehat\mu_n,\mu)
=
\int_{\mathbb S^{d-1}}
\mathbb E W_p^p(P_{\theta\#}\widehat\mu_n,P_{\theta\#}\mu)
\,\mathrm{d}\sigma(\theta).
\]
Any one-dimensional bound that is uniform in \(\theta\) therefore transfers directly to the sliced distance without the \(n^{-p/d}\) full-dimensional quantization barrier.
\end{proposition}
{: #proposition-reduction-to-one-dimensional-rates data-result-number="23.4"}

\begin{proof}
For each Borel \(A\subset\mathbb R\),
\[
(P_{\theta\#}\widehat\mu_n)(A)
=\frac1n\sum_{i=1}^n\mathbf1_A(\theta^\top X_i),
\]
so \(P_{\theta\#}\widehat\mu_n=n^{-1}\sum_i\delta_{\theta^\top X_i}\), the empirical law of i.i.d. samples from \(P_{\theta\#}\mu\). The function
\(Z(\omega,\theta)=W_p^p(P_{\theta\#}\widehat\mu_n(\omega),P_{\theta\#}\mu)\)
is nonnegative and jointly measurable: it is measurable in the samples and continuous in direction by the preceding proof. Tonelli therefore gives
\[
\begin{aligned}
\mathbb E\operatorname{SW}_p^p(\widehat\mu_n,\mu)
&=\int\left[\int Z(\omega,\theta)\,\mathrm{d}\sigma(\theta)\right]\,\mathrm{d}\mathbb P(\omega)\\
&=\int\left[\int Z(\omega,\theta)\,\mathrm{d}\mathbb P(\omega)\right]\,\mathrm{d}\sigma(\theta).
\end{aligned}
\]
If the inner expectation is at most \(R_n\) for every direction, the right side is at most \(R_n\sigma(\mathbb S^{d-1})=R_n\).
\end{proof}
{: #proof-3 data-proof-status="proof"}

The constants may still depend on dimension through projected moments or through uniformity over directions. Slicing mitigates the geometric curse of matching but does not make high-dimensional statistics entirely dimension free.

### The sliced Wasserstein process {#the-sliced-wasserstein-process}

For inference, one studies the random field
\[
\theta\longmapsto
W_p(P_{\theta\#}\widehat\mu_n,P_{\theta\#}\mu).
\]
Uniform weak convergence over \(\theta\) requires empirical-process control of projected distribution or quantile functions. Continuous functionals of this process yield limit laws for average-sliced, max-sliced, and randomly sliced statistics. Max-slicing is nonsmooth because it also estimates the maximizing direction.

### Monte Carlo approximation over directions {#monte-carlo-approximation-over-directions}

\begin{proposition}[[Proposition 23.5 (Random slicing).](#proposition-random-slicing){: .note-permalink aria-label="Link to proposition 23.5"}]
For independent uniform directions \(\theta_1,\ldots,\theta_L\),
\[
\widehat{\operatorname{SW}}_{p,L}^p
=\frac1L\sum_{\ell=1}^L
W_p^p(P_{\theta_\ell\#}\mu,P_{\theta_\ell\#}\nu)
\]
is unbiased for \(\operatorname{SW}_p^p\). If the integrand has finite variance, its directional Monte Carlo error is \(O_{\mathbb P}(L^{-1/2})\).
\end{proposition}
{: #proposition-random-slicing data-result-number="23.5"}

With empirical measures there are two distinct errors: sample error in the projected laws and numerical integration error over directions. Their budgets should be balanced rather than conflated.

### Maximizing over subspaces {#maximizing-over-subspaces}

\begin{definition}[[Definition 23.6 (Maximizing over subspaces).](#definition-maximizing-over-subspaces){: .note-permalink aria-label="Link to definition 23.6"}]
For \(1\le k\le d\), define
\[
\operatorname{Proj}_{p,k}(\mu,\nu)
=
\sup_{E\in\operatorname{Gr}(k,d)}
W_p(P_{E\#}\mu,P_{E\#}\nu),
\]
where \(P_E\) is orthogonal projection and \(\operatorname{Gr}(k,d)\) is the Grassmannian. At \(k=1\) this is max-sliced transport; at \(k=d\) it is ordinary \(W_p\).
\end{definition}
{: #definition-maximizing-over-subspaces data-result-number="23.6"}

This is the supremum of projected Wasserstein distances. Some literature reserves “projection-robust Wasserstein” for a different sup–inf order; we specify the formula to avoid conflating them. The parameter \(k\) interpolates statistical tractability and geometric fidelity. Optimization over \(E\) is nonconvex, and a data-dependent maximizing subspace contributes additional uncertainty.

### Gaussian example {#gaussian-example}

\begin{example}[[Example 23.7 (Projected Gaussians).](#example-projected-gaussians){: .note-permalink aria-label="Link to example 23.7"}]
If \(\mu=N(m_0,\Sigma_0)\), \(\nu=N(m_1,\Sigma_1)\), then
\[
W_2^2(P_{\theta\#}\mu,P_{\theta\#}\nu)
=
\{\theta^\top(m_0-m_1)\}^2
+
\left(
\sqrt{\theta^\top\Sigma_0\theta}
-
\sqrt{\theta^\top\Sigma_1\theta}
\right)^2.
\]
Slicing averages this explicit directional discrepancy; max-slicing searches for the direction where mean or variance differs most.
\end{example}
{: #example-projected-gaussians data-result-number="23.7"}

### Limitations {#limitations}

Different directions are not coupled consistently by separate one-dimensional optimal plans, so sliced geodesics need not correspond to a single flow in \(\mathbb R^d\). A discrepancy concentrated in a small set of directions can be diluted by averaging. Finally, using finitely many random directions makes the computed quantity a random approximation to the metric. These are structural differences, not merely implementation details.

### Exercises {#exercises}

<p class="note-exercise-topic">what projections retain</p>

<ol class="note-exercises" markdown="1">

<li id="exercise-23-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-23-1">Exercise 23.1.</a></strong> For \(\mu=\delta_0\), \(\nu=\delta_a\), compute \(\operatorname{SW}_2\) and \(\operatorname{MSW}_2\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Project the displacement onto a unit direction, then distinguish averaging over directions from maximizing.

</details>

<details markdown="1">
<summary>Solution</summary>

Rotational symmetry gives \(\int\theta\theta^\top\,\mathrm{d}\sigma=I/d\). Thus \(\operatorname{SW}_2=|a|/\sqrt d\), while \(\operatorname{MSW}_2=|a|\).

</details>

</li>

<li id="exercise-23-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-23-2">Exercise 23.2.</a></strong> In two dimensions, can just the two coordinate projections identify a law?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Seek two joint distributions with identical coordinate marginals but different dependence.

</details>

<details markdown="1">
<summary>Solution</summary>

No. Compare equal mass at \((1,1),(-1,-1)\) with equal mass at \((1,-1),(-1,1)\). Coordinate marginals agree; a diagonal projection separates them.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<p><a href="https://arxiv.org/abs/1803.00567">Peyré–Cuturi, <em>Computational optimal transport</em>, §10.4</a>, for sliced and low-dimensional transport. Rates uniform over directions require assumptions beyond pointwise one-dimensional limits.</p>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
