---
layout: note-detail
breadcrumb_child_label_en: "33. Sparse, structured, and variational Bayesian procedures"
breadcrumb_child_label_fr: "33. Procédures bayésiennes parcimonieuses, structurées et variationnelles"
breadcrumb_child_label_zh: "33. 稀疏、结构化与变分贝叶斯程序"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/semiparametric-nonparametric-bvm/"
note_next_url: "/notes/bayesian-statistics/sparse-priors-and-shrinkage/"
note_kind: chapter
note_chapter: 33
---
{% capture lesson %}

**Learning goal.** Separate variational error from statistical error.
{: .note-learning-goal}

Modern Bayesian procedures often combine sparsity, structure, and variational approximation. The mathematical question is whether computationally tractable posteriors still concentrate near the truth with calibrated uncertainty.

### Sparse priors

Sparsity priors put most mass on low-dimensional structures inside a high-dimensional space.

\begin{definition}\label{definition-sparse-priors}
A spike-and-slab prior for \(\theta\in\mathbb R^p\) has indicators \(z_j\sim\operatorname{Bernoulli}(q)\) and
\[
\theta_j\mid z_j\sim (1-z_j)\delta_0+z_j G.
\]
\end{definition}

\begin{proposition}\label{proposition-sparse-priors}
The prior mass of a support \(S\) is \(q^{|S|}(1-q)^{p-|S|}\), before accounting for slab density on the nonzero coefficients.
\end{proposition}

\begin{proof}
The indicators are independent Bernoulli variables, so the probability of exactly the support \(S\) is the product of \(q\) over \(S\) and \(1-q\) over its complement.
\end{proof}

### Posterior contraction in sparse models

Rates depend on the true sparsity and the logarithmic cost of searching over supports.

\begin{theorem}\label{theorem-posterior-contraction-in-sparse-models}
In many sparse normal means or regression problems, the benchmark squared-error rate is of order
\[
s_0\log(p/s_0)/n
\]
for \(s_0\) nonzero coefficients.
\end{theorem}

\begin{proof}
The variance cost of estimating \(s_0\) coefficients is proportional to \(s_0/n\), and the model-selection cost is the logarithm of the number of possible supports, \(\log {p\choose s_0}\asymp s_0\log(p/s_0)\), divided by \(n\).
\end{proof}

### Variational sparse Bayes

Mean-field approximations often factorize over inclusion indicators and coefficients.

\begin{definition}\label{definition-variational-sparse-bayes}
A structured variational family may use
\[
q(z,\theta)=\prod_{j=1}^p q_j(z_j,\theta_j),
\]
or richer block factorizations that preserve known dependence.
\end{definition}

\begin{remark}\label{remark-variational-sparse-bayes}
A too-factorized family can underestimate posterior dependence and uncertainty, but may still recover support or prediction risk under suitable beta-min and design conditions.
\end{remark}

### Computation and theory

The ELBO is an optimization objective, while contraction is a statistical property. Both must be checked.

\begin{proposition}\label{proposition-computation-and-theory}
If a variational distribution is close in KL to a posterior that contracts at rate \(\varepsilon_n\), then bounded posterior functionals are close up to the variational approximation error.
\end{proposition}

\begin{proof}
Pinsker's inequality converts KL error into total variation error. Total variation controls bounded expectation differences, while posterior contraction controls the target posterior mass outside the \(\varepsilon_n\)-ball.
\end{proof}

### Spike-and-slab variational families

\begin{definition}\label{definition-spike-and-slab-variational-families}
A coordinatewise spike-and-slab variational distribution has
\[
q(\beta,z)
=\prod_{j=1}^p
\left[
\gamma_jq_j(\beta_j)1\{z_j=1\}
+(1-\gamma_j)\delta_0(\beta_j)1\{z_j=0\}
\right],
\]
where \(\gamma_j\in[0,1]\) approximates posterior inclusion probability. Structured variants retain dependence within groups or through a sparse covariance graph.
\end{definition}

\begin{proposition}\label{proposition-spike-and-slab-variational-families}
The expected variational model size is
\[
E_q|S|=\sum_{j=1}^p\gamma_j,
\]
and its entropy contains the Bernoulli term
\[
-\sum_j\{
\gamma_j\log\gamma_j+
(1-\gamma_j)\log(1-\gamma_j)
\}
\]
plus conditional slab entropies.
\end{proposition}

\begin{proof}
Since
\(|S|=\sum_jz_j\), linearity gives the first identity. Entropy of a product is the sum of factor entropies, and each mixed discrete-continuous factor decomposes into Bernoulli entropy plus \(\gamma_j\) times slab entropy.
\end{proof}

### Variational contraction from a comparison distribution

\begin{theorem}[oracle variational bound]\label{theorem-oracle-variational-bound}
Let
\(\widehat Q\) minimize
\[
\operatorname{KL}\{Q\|\Pi(\cdot\mid X^{(n)})\}
\]
over \(\mathcal Q\). Suppose there exists \(Q^\star\in\mathcal Q\), concentrated in a \(d\)-ball of radius \(\varepsilon_n\) around truth, such that
\[
\operatorname{KL}(Q^\star\|\Pi)
+E_{Q^\star}K_n(P_0,P_\theta)
\le Cn\varepsilon_n^2.
\]
For a data-independent comparator, with integrable log ratios, assume the exponential posterior bound \(E_0\log E_{\Pi(\cdot\mid X)}\exp(\lambda n d^2)\le C^\prime n\varepsilon_n^2\) for fixed \(\lambda>0\). Then
\[
E_0E_{\widehat Q}
d^2(P_\theta,P_0)
\lesssim\varepsilon_n^2
\]
up to constants and testing remainders.
\end{theorem}

\begin{proof}
Let \(P_X^*\) denote the posterior and \(D_n\) the evidence relative to truth. For a deterministic comparator, taking expectations in the KL objective gives the comparator cost plus \(E_0\log D_n\le\log E_0D_n\le0\). By optimality \(E_0\operatorname{KL}(\widehat Q\|P_X^*)\le Cn\varepsilon_n^2\). For any \(Q\) of finite KL, tilt the posterior by \(\exp(\lambda n d^2)\) and normalize. Nonnegativity of KL to the tilted law gives
\[
\lambda n E_Q d^2\le\operatorname{KL}(Q\|P_X^*)+\log E_{P_X^*}\exp(\lambda n d^2).
\]
Use truncation and monotone convergence if needed. Insert the optimum and take expectations. Divide by \(\lambda n\) to obtain the result.
\end{proof}

The theorem does not require \(\widehat Q\) to be close to the exact posterior in total variation. It proves statistical accuracy directly through one well-chosen variational approximation to truth.

### Sparse linear-regression rate

\begin{theorem}[schematic]\label{theorem-schematic}
In
\[
Y=X\beta_0+\varepsilon,\qquad
\varepsilon\sim N(0,\sigma^2I_n),
\]
suppose \(\beta_0\) is \(s_0\)-sparse, the design satisfies a sparse compatibility condition, and a spike-and-slab variational family uses a complexity prior and slabs with sufficient local mass. Specifically assume the comparator and exponential posterior bounds above for prediction loss at squared rate \(s_0\log p/n\). Then
\[
E_{\widehat Q}
\frac{\|X(\beta-\beta_0)\|_2^2}{n}
=O_{P_0}\left(
\frac{s_0\log p}{n}
\right),
\]
and if \(\|Xv\|^2/n\ge c\|v\|^2\) for \(\widehat Q\)-almost every \(v=\beta-\beta_0\) with high sampling probability, \(c>0\), then \[ E_{\widehat Q}\|\beta-\beta_0\|_2^2
=O_{P_0}\left(
\frac{s_0\log p}{n}
\right)
\]
under restricted eigenvalues.
\end{theorem}

\begin{proof}
Set \(d^2=\|X(\beta-\beta_0)\|^2/n\) and \(\varepsilon_n^2=s_0\log p/n\). The preceding inequality bounds the expected variational prediction risk by \((C+C^\prime)\varepsilon_n^2/\lambda\). Markov gives the stated stochastic order. Integrating the pointwise restricted inequality under the fit and dividing by its positive constant proves the coefficient bound on an event of probability tending to one. A restriction valid only for sparse vectors requires separate tail control if the fit also assigns mass to dense vectors.
\end{proof}

### Selection and thresholding

\begin{remark}\label{remark-selection-and-thresholding}
Rate-optimal prediction does not imply
\[
\gamma_j\to1\quad(j\in S_0),
\qquad
\gamma_j\to0\quad(j\notin S_0).
\]
Selection additionally requires beta-min separation, design incoherence, and enough variational flexibility to distinguish correlated alternatives. Thresholding at \(\gamma_j>1/2\) is a decision rule whose loss should be specified.
\end{remark}

### Mean-field underdispersion in sparse models

Even if support probabilities are accurate, factorized slabs omit posterior dependence within a selected model. For a linear functional \(a^\top\beta\),
\[
\operatorname{Var}_q(a^\top\beta)
=\sum_ja_j^2\operatorname{Var}_q(\beta_j)
\]
omits
\[
2\sum_{j<k}a_ja_k
\operatorname{Cov}_\Pi(\beta_j,\beta_k\mid X).
\]
Correlated designs can make this omission first order. Richer low-rank covariance factors or post-selection Gaussian correction can restore local dependence.

### Optimization stationarity is not statistical validity

Coordinate-ascent fixed points can be local optima. Let
\[
\mathcal L^\star=\sup_{Q\in\mathcal Q}\mathcal L(Q),
\qquad
\delta_{\mathrm{opt}}
=\mathcal L^\star-\mathcal L(\widehat Q_{\mathrm{alg}}).
\]
A statistical theorem for the global variational optimum extends to the algorithmic output only if
\[
\delta_{\mathrm{opt}}
=o_P(n\varepsilon_n^2)
\]
in the scale used by the oracle inequality. Initialization sensitivity and multiple restarts are therefore part of the inferential error analysis.

### Structured sparsity

\begin{example}[group spike-and-slab]\label{example-group-spike-and-slab}
Partition coefficients into groups \(G_1,\ldots,G_m\), introduce
\[
z_g\sim\operatorname{Bernoulli}(\gamma_g),
\]
and conditionally use a multivariate slab on \(\beta_{G_g}\). The complexity rate becomes
\[
\frac{s_G\log m+\sum_{g\in S_G}|G_g|}{n},
\]
where \(s_G\) is the number of active groups. A coordinatewise variational family cannot represent all-or-none group inclusion without additional coupling.
\end{example}

### Calibration strategies

Possible corrections include linear-response covariance, importance weighting of variational draws, refitting an exact sampler on selected coordinates, bootstrap calibration, and one-step debiasing of a target functional. Each addresses a different discrepancy. A correction should be validated for the reported functional, not justified by a generic claim that variational Bayes is “close.”

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If \(E\mathrm{KL}(\widehat Q\|\Pi_X)\le2r\) and \(E\log E_{\Pi_X}\exp(nd^2)\le3r\), tilting bounds \(EE_{\widehat Q}d^2\) by \(5r/n\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How much additional optimization error can the rate absorb?

\begin{hint}
Add the objective gap before dividing by \(n\).
\end{hint}

\begin{solution}
An expected gap \(G\) changes the bound to \((5r+G)/n\). Every \(G=O(r)\) preserves the order. This does not imply closeness in total variation.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ray and Szabó (2019), [Variational Bayes for high-dimensional linear regression with sparse priors](https://arxiv.org/abs/1904.07150). Compare the statistical bound with the numerical study of coordinate order.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
