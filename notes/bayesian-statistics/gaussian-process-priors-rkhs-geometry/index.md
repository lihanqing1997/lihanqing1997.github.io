---
layout: note-detail
breadcrumb_child_label_en: "26. Gaussian process priors and RKHS geometry"
breadcrumb_child_label_fr: "26. A priori de processus gaussiens et géométrie RKHS"
breadcrumb_child_label_zh: "26. 高斯过程先验与 RKHS 几何"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/polya-trees-histograms-tail-free-priors/"
note_next_url: "/notes/bayesian-statistics/mixture-priors-density-estimation/"
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

**Learning goal.** Separate latent and predictive Gaussian process variance.
{: .note-learning-goal}

Gaussian process priors put Gaussian laws on function spaces. Their geometry is governed by covariance kernels, reproducing-kernel Hilbert spaces, and small-ball probabilities.

### Gaussian processes

A Gaussian process is determined by its mean and covariance kernel.

\begin{definition}\label{definition-gaussian-processes}
A random function \(W\) on \(\mathcal X\) is a Gaussian process with mean \(m\) and covariance \(K\) if every finite vector \((W(x_1),\ldots,W(x_k))\) is multivariate normal with mean \(m(x_j)\) and covariance \(K(x_i,x_j)\).
\end{definition}

\begin{proposition}\label{proposition-gaussian-processes}
A symmetric positive semidefinite kernel \(K\) defines consistent finite-dimensional Gaussian distributions.
\end{proposition}

\begin{proof}\label{proof-1}
Positive semidefiniteness gives valid covariance matrices on every finite set. Consistency under marginalization follows from the corresponding property of multivariate normal distributions, and Kolmogorov extension gives a stochastic process.
\end{proof}

### RKHS and support

The RKHS is not the typical sample-path space, but it controls shifts and support.

\begin{definition}\label{definition-rkhs-and-support}
The reproducing-kernel Hilbert space \(\mathbb H\) associated with \(K\) is the Hilbert closure of finite linear combinations of \(K(x,\cdot)\), with inner product satisfying \(f(x)=\langle f,K(x,\cdot)\rangle_{\mathbb H}\).
\end{definition}

\begin{theorem}\label{theorem-rkhs-and-support}
For many Gaussian measures on Banach spaces, the support is the closure of the RKHS in the Banach norm.
\end{theorem}

\begin{proof}\label{proof-2}
The Cameron-Martin space gives directions along which Gaussian measure can be shifted absolutely continuously. Small balls around RKHS elements have positive probability, and closure gives all support points; points outside the closure have separating neighborhoods of zero Gaussian mass.
\end{proof}

### Concentration function

Posterior contraction for Gaussian priors is often expressed through approximation plus small-ball terms.

\begin{definition}\label{definition-concentration-function}
For truth \(f_0\), the concentration function is
\[
\varphi_{f_0}(\varepsilon)
=\inf_{\|h-f_0\|\le\varepsilon,h\in\mathbb H}\frac12\|h\|_{\mathbb H}^2
-\log \mathbb P(\|W\|\le\varepsilon).
\]
\end{definition}

\begin{remark}\label{remark-concentration-function}
The first term measures RKHS approximation cost; the second measures how much prior mass a small ball receives.
\end{remark}

### Kernel scale and adaptation

Length-scale hyperparameters change both smoothness and concentration.

\begin{remark}\label{remark-kernel-scale-and-adaptation}
Hierarchical Gaussian process priors place a prior on scale parameters so that the posterior can adapt to unknown regularity, but adaptation requires enough hyperprior mass near the scale that balances bias and variance.
\end{remark}

### Gaussian measures and covariance operators

\begin{definition}\label{definition-gaussian-measures-and-covariance-operators}
A process
\(W=(W_t)_{t\in T}\) is Gaussian if every finite vector
\((W_{t_1},\ldots,W_{t_k})\) is multivariate normal. It is determined by
\[
m(t)=EW_t,\qquad
K(s,t)=\operatorname{Cov}(W_s,W_t),
\]
where \(K\) is symmetric and positive semidefinite:
\[
\sum_{i,j}a_ia_jK(t_i,t_j)\ge0.
\]
\end{definition}

\begin{theorem}[Karhunen-Loève representation]\label{theorem-karhunen-loeve-representation}
For a jointly measurable Gaussian process with continuous mean let \(K\) be its continuous covariance kernel on a compact metric domain with finite reference measure with eigenpairs
\((\lambda_j,\phi_j)\) in \(L^2\). Then
\[
W(t)=m(t)+\sum_{j\ge1}
\sqrt{\lambda_j}Z_j\phi_j(t),
\qquad Z_j\stackrel{\mathrm{iid}}{\sim}N(0,1),
\]
with convergence in \(L^2(\Omega\times T)\).
\end{theorem}

\begin{proof}\label{proof-3}
Use a finite reference measure on a compact metric domain and a jointly measurable Gaussian process with continuous mean and covariance. The expected squared \(L^2\) norm after centering is \(\int K(t,t)\,\mathrm{d}\mu(t)<\infty\) by Tonelli. The integral operator is positive, self-adjoint and Hilbert–Schmidt. Expand the centered process in its orthonormal eigenbasis, including the null space.

The coefficients are jointly Gaussian because integrals are mean-square limits of finite linear combinations of evaluations (partition into small sets and use mean-square continuity). Fubini gives covariance \(\langle K\phi_i,\phi_j\rangle=\lambda_i1_{\{i=j\}}\). Null coefficients vanish almost surely. Normalize the positive ones to obtain independent standard normals. Parseval bounds the squared tail by the integrable squared norm and gives pointwise convergence of that tail to zero. Dominated convergence yields the displayed product-space convergence.
\end{proof}

### Reproducing kernel Hilbert space

\begin{definition}\label{definition-reproducing-kernel-hilbert-space}
The RKHS \(\mathbb H_K\) is the completion of finite linear combinations of
\[
K_t(\cdot)=K(t,\cdot)
\]
under
\[
\left\langle
\sum_ia_iK_{t_i},
\sum_jb_jK_{s_j}
\right\rangle_{\mathbb H}
=\sum_{i,j}a_ib_jK(t_i,s_j).
\]
It satisfies the reproducing identity
\[
h(t)=\langle h,K_t\rangle_{\mathbb H}.
\]
\end{definition}

\begin{proposition}\label{proposition-reproducing-kernel-hilbert-space}
In the Karhunen-Loève basis,
\[
\mathbb H_K
=\left\{
h=\sum_jh_j\phi_j:
\sum_j\frac{h_j^2}{\lambda_j}<\infty
\right\},
\]
with norm squared equal to the displayed sum.
\end{proposition}

\begin{proof}\label{proof-4}
The covariance operator maps
\(\phi_j\) to \(\lambda_j\phi_j\). Its square-root range consists of coefficients
\(h_j=\sqrt{\lambda_j}a_j\) for \((a_j)\in\ell^2\), giving norm
\(\sum a_j^2=\sum h_j^2/\lambda_j\).
\end{proof}

### Cameron-Martin shift

\begin{theorem}\label{theorem-cameron-martin-shift}
Let \(\mathcal L(W)\) be a centered Gaussian measure on a separable Banach space. The shifted law of \(W+h\) is equivalent to the law of \(W\) if \(h\in\mathbb H_K\), and mutually singular if \(h\notin\mathbb H_K\). For \(h\in\mathbb H_K\), the Radon-Nikodym derivative has the formal form
\[
\frac{\mathrm{d}\mathcal L(W+h)}
{\mathrm{d}\mathcal L(W)}(W)
=\exp\left\{
\langle W,h\rangle_{\mathbb H}
-\frac12\|h\|_{\mathbb H}^2
\right\},
\]
where the first term is interpreted as the associated Gaussian linear functional.
\end{theorem}
{: data-result-status="external"}

\begin{proof}[Change of measure and proof of singularity.]\label{proof-of-theorem-cameron-martin-shift}
Use the Cameron–Martin change of measure for a centered Gaussian random element of a separable Banach space (van der Vaart and van Zanten, *Reproducing kernel Hilbert spaces of Gaussian priors*, Lemma 3.2). For \(h\) in its RKHS, the associated Gaussian variable has variance \(\|h\|^2\), so the displayed exponential has mean one and is strictly positive, giving equivalence.

For the other direction, if \(|f(h)|\le C(E f(W)^2)^{1/2}\) for all continuous linear forms, the map \(f(W)\mapsto f(h)\) extends continuously to their closed Gaussian span. Riesz representation gives a variable \(U\) there with \(f(h)=E[Uf(W)]\) for every \(f\), exactly the RKHS representation of \(h\). Outside the RKHS choose \(f_j\) rescaled to have \(f_j(h)=1\) and variance below \(2^{-j}\). Chebyshev and Borel–Cantelli give \(f_j(W)\to0\) almost surely while \(f_j(W+h)\to1\). The two measurable limit sets separate the laws.
\end{proof}

The RKHS therefore measures the exponential cost of translating the prior toward an approximating function. Typical GP draws usually lie outside their RKHS, just as Brownian paths are almost surely nondifferentiable while its RKHS consists of absolutely continuous paths with square-integrable derivative.

### Support theorem

\begin{theorem}\label{theorem-support-theorem}
The support of a centered Gaussian measure in a separable Banach space \(\mathbb B\) is the \(\mathbb B\)-closure of its RKHS:
\[
\operatorname{supp}\mathcal L(W)
=\overline{\mathbb H_K}^{\,\mathbb B}.
\]
\end{theorem}

\begin{proof}\label{proof-5}
Fix a radius \(r>0\). Separability gives a countable cover by balls of radius \(r/2\), one of which has positive mass. Two independent copies have positive probability of falling there together. Their difference divided by \(\sqrt2\) has the original Gaussian law, so the ball at zero of radius \(r\) has positive mass. Equivalence under RKHS shifts transfers this to all RKHS centers, hence to their closure.

For the reverse inclusion, each point outside the closed linear span is separated from it by a continuous linear functional vanishing on the RKHS. That functional has zero variance on the Gaussian element because the covariance representer belongs to the RKHS and pairing it with the functional gives the variance. Its nonzero set is an open null neighborhood of the chosen point. Thus no outside point belongs to the support.
\end{proof}

### Open balls and a posterior contraction criterion {#concentration-function-1}

\begin{definition}\label{definition-concentration-function-2}
For truth \(f_0\in\mathbb B\),
\[
\varphi_{f_0}(\varepsilon)
=\inf_{\substack{h\in\mathbb H_K\\
\|h-f_0\|_{\mathbb B}<\varepsilon}}
\frac12\|h\|_{\mathbb H_K}^2
-\log P(\|W\|_{\mathbb B}<\varepsilon).
\]
This is the open-ball convention. Writing \(\varphi^\circ\) for this expression and \(\varphi^{\rm cl}\) for the [closed-ball definition](#definition-concentration-function), we have \(\varphi^{\rm cl}(\varepsilon)\le\varphi^\circ(\varepsilon)\le\varphi^{\rm cl}(\varepsilon/2)\) for \(\varepsilon>0\). Each inclusion enlarges the feasible approximation set and the probability of the ball, decreasing both costs.
\end{definition}

\begin{theorem}[GP contraction template]\label{theorem-gp-contraction-template}
Let the target alternative be \(d(f,f_0)>M\varepsilon_n\) in the observed experiment. Write \(r=n\varepsilon_n^2\to\infty\), and \(L_\theta\) for the likelihood ratio relative to the truth. Assume the denominator is at least \(e^{-Cr}\) with probability tending to one, the prior outside a sieve is at most \(e^{-(C+1)r}\), and on the sieve there is a test of the stated alternative with null error tending to zero and maximal miss probability at most \(e^{-(C+1)r}\). Then its posterior mass vanishes in sampling probability. A bound \(\varphi_{f_0}(\varepsilon_n)\lesssim n\varepsilon_n^2\) guides the small-ball calculation. Connecting it to likelihood neighborhoods requires a separate experiment-specific comparison.
\end{theorem}

\begin{proof}\label{proof-of-theorem-gp-contraction-template}
On the denominator event, split the posterior probability into the test and the remaining numerator multiplied by \(e^{Cr}\). Taking expectations under truth, the latter is bounded by \(e^{Cr}\int_A E_\theta(1-\phi)\,\mathrm{d}\Pi(\theta)\) for the alternative \(A\), by Tonelli and change of law. Bound by the miss probability on the sieve and by one off it. This gives \(2e^{-r}\). The expected test and the probability of denominator failure vanish. Markov gives the claim.
\end{proof}

### Conjugate GP regression

\begin{theorem}\label{theorem-conjugate-gp-regression}
Let
\[
f\sim\operatorname{GP}(m,K),\qquad
y_i=f(x_i)+\varepsilon_i,\quad
\varepsilon_i\sim N(0,\sigma^2).
\]
Write \(K_X=(K(x_i,x_j))\),
\(k_\star=(K(x_\star,x_i))\), and
\(m_X=(m(x_i))\). Then
\[
f(x_\star)\mid y
\sim N\left(
m(x_\star)+
k_\star^\top(K_X+\sigma^2I)^{-1}(y-m_X),
\right.
\]
\[
\left.
K(x_\star,x_\star)
-k_\star^\top(K_X+\sigma^2I)^{-1}k_\star
\right).
\]
\end{theorem}

\begin{proof}\label{proof-6}
The joint vector
\((f(x_\star),y)\) is Gaussian with covariance blocks
\[
\begin{bmatrix}
K(x_\star,x_\star)&k_\star^\top\\
k_\star&K_X+\sigma^2I
\end{bmatrix}.
\]
Apply the conditional multivariate-normal formula.
\end{proof}

### Kernel regularity and rescaling

Matérn kernels have polynomial spectral tails and finite smoothness controlled by their order; squared-exponential kernels have exponentially decaying spectra and analytic RKHS functions. A fixed overly smooth prior can still estimate rough truths, but may do so at a suboptimal rate because RKHS approximation is expensive. A rescaled process
\[
W^a(t)=W(at)
\]
changes effective length scale and RKHS geometry. A hyperprior on \(a\) can adapt when it allocates enough mass near the oracle scale while controlling extreme scales. Posterior learning of a length scale is a concentration problem, not merely maximizing a covariance marginal likelihood.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For two latent values of unit variance with covariance 0.6, observing the first with independent noise variance 0.5 leaves conditional variance \(1-0.6^2/1.5=0.76\) for the second.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repeat the measurement independently at the first site indefinitely. Does uncertainty disappear at the second?

\begin{hint}
Use the variance of the average noise.
\end{hint}

\begin{solution}
With \(m\) measurements replace 0.5 by \(0.5/m\). The limit is \(1-0.36=0.64\). Knowing one latent value still leaves an independent residual.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and van Zanten (2008), *Reproducing kernel Hilbert spaces of Gaussian priors*, Lemmas 3.2 and 5.1. Distinguish shifts of law from support.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
