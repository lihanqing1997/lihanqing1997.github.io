---
layout: note-detail
breadcrumb_child_label_en: "27. Mixture priors and density estimation"
breadcrumb_child_label_fr: "27. A priori de mélange et estimation de densité"
breadcrumb_child_label_zh: "27. 混合先验与密度估计"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/gaussian-process-priors-rkhs-geometry/"
note_next_url: "/notes/bayesian-statistics/consistency-and-contraction/"
note_kind: chapter
note_chapter: 27
---
{% capture lesson %}

**Learning goal.** Distinguish mixture density estimation from label recovery.
{: .note-learning-goal}

Mixture priors model densities by averaging kernels against an unknown mixing distribution. They are central because they turn discrete random measures into smooth density priors.

### Kernel mixtures

A mixture density is a linear smoothing of a mixing distribution.

\begin{definition}\label{definition-kernel-mixtures}
Given kernel \(k(x\mid z)\) and mixing distribution \(G\), the mixture density is
\[
p_G(x)=\int k(x\mid z)\,G(\mathrm{d}z).
\]
\end{definition}

\begin{proposition}\label{proposition-kernel-mixtures}
If \(G_n\Rightarrow G\) weakly and \(z\mapsto k(x\mid z)\) is bounded continuous for each \(x\), then \(p_{G_n}(x)\to p_G(x)\) pointwise.
\end{proposition}

\begin{proof}
This is the definition of weak convergence applied to the bounded continuous test function \(z\mapsto k(x\mid z)\).
\end{proof}

### Dirichlet process mixtures

A discrete random mixing measure can still induce a continuous random density.

\begin{definition}\label{definition-dirichlet-process-mixtures}
A Dirichlet process mixture uses \(G\sim\operatorname{DP}(\alpha G_0)\) and density \(p_G\). Even though \(G\) is discrete almost surely, \(p_G\) is smooth when \(k\) is smooth.
\end{definition}

\begin{remark}\label{remark-dirichlet-process-mixtures}
The mixture map \(G\mapsto p_G\) regularizes the random measure. This is why Dirichlet process mixtures are useful for density estimation.
\end{remark}

### KL support for mixtures

Consistency requires prior mass near the true density in KL neighborhoods.

\begin{proposition}\label{proposition-kl-support-for-mixtures}
If the kernel family can approximate \(p_0\) in KL divergence and the prior on \(G\) assigns positive mass to weak neighborhoods of approximating mixing laws, then the induced density prior has KL support at \(p_0\).
\end{proposition}

\begin{proof}
Choose a mixing law \(G^*\) with \(K(p_0,p_{G^*})<\varepsilon\). Continuity of the mixture map in the relevant topology gives a neighborhood of \(G^*\) whose image remains in a KL neighborhood. Positive prior mass of that neighborhood gives KL support.
\end{proof}

### Rates and kernel bandwidth

Contraction rates depend on approximation by mixtures and on the complexity of the mixing distribution.

\begin{remark}\label{remark-rates-and-kernel-bandwidth}
Location-scale normal mixtures can adapt to smooth densities, but the rate calculation must control tails, bandwidth, entropy of mixture classes, and prior mass near approximating mixtures.
\end{remark}

### Kernel-mixture map

\begin{definition}\label{definition-kernel-mixture-map}
For a kernel density
\(K_\sigma(x-\mu)\) and mixing measure \(G\),
\[
f_{G,\sigma}(x)
=\int K_\sigma(x-\mu)\,G(\mathrm{d}\mu).
\]
A location-scale mixture additionally integrates over \(\sigma\):
\[
f_G(x)
=\int K_\sigma(x-\mu)\,
G(\mathrm{d}\mu,\mathrm{d}\sigma).
\]
\end{definition}

\begin{proposition}\label{proposition-kernel-mixture-map}
If \(K_\sigma\) is bounded and continuous, then weak convergence \(G_n\Rightarrow G\) implies pointwise convergence
\[
f_{G_n,\sigma}(x)\to f_{G,\sigma}(x)
\]
for every \(x\). Under a common integrable envelope, convergence also holds in \(L^1\).
\end{proposition}

\begin{proof}
For fixed \(x\), the map
\(\mu\mapsto K_\sigma(x-\mu)\) is bounded and continuous, so weak convergence gives the integral limit. An integrable envelope and pointwise convergence permit dominated convergence in \(x\).
\end{proof}

### Approximation by Gaussian convolutions

\begin{theorem}\label{theorem-approximation-by-gaussian-convolutions}
If \(f_0\in L^1(\mathbb R)\) is a density and
\(\varphi_\sigma\) is a centered Gaussian density of variance \(\sigma^2\), then
\[
\|f_0*\varphi_\sigma-f_0\|_1\to0
\quad\text{as }\sigma\downarrow0.
\]
If additionally \(\|f_0(\cdot-u)-f_0\|_1\le C|u|^\beta\) for \(0<\beta\le1\), the error is \(O(\sigma^\beta)\).
\end{theorem}

\begin{proof}
Gaussian kernels form an approximate identity. Write
\[
f_0*\varphi_\sigma-f_0
=\int\{f_0(\cdot-u)-f_0(\cdot)\}
\varphi_\sigma(u)\,\mathrm{d}u.
\]
With \(Z\) standard normal, the integral triangle inequality bounds the error by \(E\|f_0(\cdot-\sigma Z)-f_0\|_1\). Translation continuity in \(L^1\) gives pointwise convergence for each fixed \(Z\), and the triangle inequality bounds the norm by two. Dominated convergence proves the limit. Under the extra condition the same expectation is at most \(C\sigma^\beta E|Z|^\beta\), finite by Gaussian tails.
\end{proof}

### Finite mixture approximation

\begin{proposition}\label{proposition-finite-mixture-approximation}
For a mixing law \(G\) on an interval of length \(D>0\), let \(G_N\) move each of \(N\) equal cells' masses to its midpoint. For \(\sigma>0\),
\[
\|G*\varphi_\sigma-G_N*\varphi_\sigma\|_\infty
\le \frac{D}{2N\sigma^2\sqrt{2\pi e}}.
\]
\end{proposition}

\begin{proof}
The absolute derivative of the kernel at \(v\) is
\(|v/\sigma|e^{-(v/\sigma)^2/2}/(\sigma^2\sqrt{2\pi})\). Differentiating \(u e^{-u^2/2}\) on the positive half-line gives a maximum at one. For each evaluation point the mean value theorem thus bounds the kernel change by \(1/(\sigma^2\sqrt{2\pi e})\) times the displacement, at most \(D/(2N)\). Integration against the probability law preserves the bound uniformly. Hence \(N\sigma^2\to\infty\) suffices for this construction. This estimate alone gives no KL guarantee or optimal support count.
\end{proof}

### Kullback-Leibler support of mixture priors

\begin{theorem}[support template]\label{theorem-support-template}
Suppose:

1. \(f_0\) can be approximated in KL divergence by some finite kernel mixture \(f_{G^\star,\sigma^\star}\);
2. the prior on \(G\) assigns positive weak mass near \(G^\star\);
3. the scale prior assigns positive mass near \(\sigma^\star\);
4. kernel and tail conditions make the mixture map KL-continuous locally.

Then
\[
\Pi\{K(f_0,f_{G,\sigma})<\varepsilon\}>0
\]
for every \(\varepsilon>0\).
\end{theorem}

\begin{proof}
Choose an approximating finite mixture within \(\varepsilon/2\). Local weak and scale neighborhoods have positive prior probability. Continuity makes every mixture in a sufficiently small product neighborhood lie within the remaining KL budget. The product prior gives positive mass to that neighborhood.
\end{proof}

### Rate balance for smooth densities

For a \(\beta\)-smooth one-dimensional density, bandwidth \(\sigma\) gives squared approximation error roughly
\[
\sigma^{2\beta}.
\]
If a separate approximation argument gives effective complexity of order \(\sigma^{-1}\) (the midpoint bound above alone does not), the corresponding complexity heuristic uses roughly \(\sigma^{-1}\) components, so stochastic complexity is of order
\[
\frac{\sigma^{-1}\log n}{n}.
\]
Balancing yields
\[
\sigma_n\asymp
(n/\log n)^{-1/(2\beta+1)},
\qquad
\varepsilon_n\asymp
(n/\log n)^{-\beta/(2\beta+1)},
\]
up to model-specific logarithms. Adaptive scale priors must put enough mass near \(\sigma_n\) while penalizing scales that make sieve entropy too large.

### Density and mixing-distribution metrics

\begin{remark}\label{remark-density-and-mixing-distribution-metrics}
Small Hellinger distance between
\(f_G\) and \(f_{G_0}\) need not imply fast Wasserstein recovery of \(G\). Deconvolution through a smooth kernel is ill-posed, and finite-mixture singularities make component parameters converge at nonstandard rates when components merge. Every contraction theorem must name whether it concerns the density, mixing measure, number of components, or predictive distribution.
\end{remark}

### Label symmetry

\begin{proposition}\label{proposition-label-symmetry}
In a finite \(K\)-component mixture with exchangeable component priors, the posterior is invariant under all \(K!\) label permutations.
\end{proposition}

\begin{proof}
Both likelihood
\[
\prod_i\sum_{k=1}^Kw_kK(y_i\mid\theta_k)
\]
and prior are unchanged by simultaneously permuting weights and component parameters. Bayes' formula preserves the symmetry.
\end{proof}

Label switching is therefore not an MCMC defect. Component-specific summaries require an identification convention or permutation-invariant functionals. Density and predictive summaries are naturally invariant.

### Posterior computation

Blocked stick-breaking truncation, slice sampling, marginal Chinese-restaurant samplers, split-merge moves, and sequential Monte Carlo expose different aspects of mixture geometry. A large occupied-cluster autocorrelation can coexist with stable density estimates, while apparently stable component labels can conceal mode trapping. Diagnostics should target the invariant quantity used in inference.

### A worked application {#worked-application}

A density likelihood cannot identify an arbitrary component label. For symmetric continuous priors compare posterior densities or masses of corresponding neighborhoods under a relabeling.

\begin{workedexample}\label{worked-application-case}
Swapping the two means and replacing mixing weight \(p\) by \(1-p\) leaves \(p f_1+(1-p)f_2\) unchanged. With symmetric priors the two labelings have equal posterior density whenever these densities exist and the prior density is symmetric.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
For component means 0 and 4 with weights 0.75 and 0.25, compare the mixture mean and the average first label over both permutations.

\begin{hint}
Move each weight with its component.
\end{hint}

\begin{solution}
The mixture mean remains \(0.75(0)+0.25(4)=1\). Averaging the first label gives \((0+4)/2=2\), which is a different estimand.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapter 22 on finite mixture models. Follow the likelihood through a permutation of the labels.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
