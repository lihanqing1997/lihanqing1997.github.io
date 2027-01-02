---
layout: note-detail
breadcrumb_child_label_en: "38. Advanced variational inference"
breadcrumb_child_label_fr: "38. Inférence variationnelle avancée"
breadcrumb_child_label_zh: "38. 高级变分推断"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/bayesian-glms-high-dimensional-likelihoods/"
note_next_url: "/notes/bayesian-statistics/importance-weighted-stein-flow-variational-inference/"
note_kind: chapter
note_chapter: 38
---
{% capture lesson %}

**Learning goal.** Separate approximation, optimization and amortization errors.
{: .note-learning-goal}

### Variational objective

Variational inference is not a single algorithm. It is a family of projection problems whose statistical behavior depends on the variational family, the KL direction, and the optimization error.

\begin{definition}\label{definition-variational-objective}
For a family \(\mathcal Q\), variational Bayes chooses
\[
\hat Q\in\arg\min_{Q\in\mathcal Q}D(Q\|\Pi(\cdot\mid X))
\]
equivalently maximizing the ELBO
\[
\mathcal L(Q)=E_Q\log p(X,\theta)-E_Q\log q(\theta).
\]
\end{definition}

\begin{proposition}\label{proposition-variational-objective}
If \(\mathcal Q=\{\prod_{j=1}^m q_j(\theta_j)\}\), the coordinate ascent update satisfies
\[
\log q_j^*(\theta_j)=E_{-j}\log p(X,\theta)+\mathrm{constant}.
\]
\end{proposition}

\begin{proof}\label{proof-1}
Hold all other factors fixed and maximize the ELBO over \(q_j\) under the constraint \(\int q_j=1\). The variational derivative gives \(E_{-j}\log p(X,\theta)-\log q_j-1+\lambda=0\), hence the displayed update.
\end{proof}

### Approximation and optimization gaps

\begin{definition}\label{definition-approximation-and-optimization-gaps}
The variational error decomposes conceptually into an approximation gap \(\inf_{Q\in\mathcal Q}D(Q\|\Pi)\) and an optimization gap \(D(\hat Q\|\Pi)-\inf_{Q\in\mathcal Q}D(Q\|\Pi)\).
\end{definition}

\begin{remark}\label{remark-approximation-and-optimization-gaps}
A small ELBO gap does not automatically imply correct posterior uncertainty. Reverse KL can choose one mode, shrink tails, and underestimate dependence.
\end{remark}

### ELBO gap and posterior risk

\begin{proposition}\label{proposition-elbo-gap-and-posterior-risk}
If \(Q\) is a variational distribution and \(\Pi\) is the exact posterior, then
\[
\log m(X)-\mathcal L(Q)=\operatorname{KL}(Q\|\Pi).
\]
Thus optimizing the ELBO is exactly reverse-KL projection when optimization is exact.
\end{proposition}

\begin{proof}\label{proof-2}
Write \(\pi(\theta\mid X)=p_\theta(X)\pi(\theta)/m(X)\) and integrate \(\log q-\log\pi(\theta\mid X)\) against \(Q\). Rearranging gives the identity.
\end{proof}

### Mean-field bias

\begin{remark}\label{remark-mean-field-bias}
Mean-field factorization can be accurate for posterior means and poor for uncertainty. For theoretical work, the object to bound is not only the ELBO gap but the loss relevant to the statistical question.
\end{remark}

### Statistical variational objective

\begin{definition}\label{definition-statistical-variational-objective}
For loss
\(\ell_n(\theta;X)\) and prior \(\Pi\), a generalized variational posterior solves
\[
\widehat Q
\in\arg\min_{Q\in\mathcal Q}
\left[
E_Q\ell_n(\theta;X)
+\frac1\eta\operatorname{KL}(Q\|\Pi)
\right].
\]
For negative log likelihood and \(\eta=1\), this is equivalent to reverse-KL projection of the exact posterior.
\end{definition}

### Donsker-Varadhan variational identity

\begin{theorem}\label{theorem-donsker-varadhan-variational-identity}
For measurable \(f\) with
\(\int e^f\,\mathrm{d}\Pi<\infty\),
\[
\log\int e^f\,\mathrm{d}\Pi
=\sup_{Q\ll\Pi}
\left\{
E_Qf-\operatorname{KL}(Q\|\Pi)
\right\}.
\]
The optimizer has density
\[
\frac{\mathrm{d}Q^\star}{\mathrm{d}\Pi}
=\frac{e^f}{\int e^f\,\mathrm{d}\Pi}.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Let \(Q^\star\) be the exponential tilt. For any \(Q\ll\Pi\),
\[
\operatorname{KL}(Q\|Q^\star)
=\operatorname{KL}(Q\|\Pi)
-E_Qf+\log\int e^f\,\mathrm{d}\Pi
\ge0.
\]
Rearrange, with equality at \(Q=Q^\star\).
\end{proof}

Restricting the supremum to \(\mathcal Q\) creates the variational approximation. The identity also underlies PAC-Bayes bounds and entropic mirror descent.

### Alpha divergences

\begin{definition}\label{definition-alpha-divergences}
For \(0<\alpha<1\), one alpha divergence is
\[
D_\alpha(P\|Q)
=\frac1{\alpha(1-\alpha)}
\left[
1-\int p^\alpha q^{1-\alpha}
\right].
\]
Its limits recover KL directions:
\[
\alpha\downarrow0:
D_\alpha(P\|Q)\to\operatorname{KL}(Q\|P),
\]
\[
\alpha\uparrow1:
D_\alpha(P\|Q)\to\operatorname{KL}(P\|Q).
\]
\end{definition}

\begin{proof}\label{proof-4}
Expand
\[
p^\alpha q^{1-\alpha}
=q\exp\{\alpha\log(p/q)\}
\]
near \(\alpha=0\), and analogously expand around \(\alpha=1\). The first derivative yields the corresponding expected log ratio.
\end{proof}

Changing divergence changes which support mismatch is expensive. It also changes stochastic objectives and does not automatically improve calibrated uncertainty.

### Amortized inference

\begin{definition}\label{definition-amortized-inference}
An inference network
\[
q_\phi(z\mid x)
\]
shares parameters \(\phi\) across observations. The amortization gap for datum \(x\) is
\[
\inf_\phi
\operatorname{KL}\{q_\phi(\cdot\mid x)\|\pi(\cdot\mid x)\}
-\inf_{q\in\mathcal Q_x}
\operatorname{KL}\{q\|\pi(\cdot\mid x)\},
\]
where \(\mathcal Q_x\) allows separately optimized local parameters.
\end{definition}

Total error now includes family restriction, amortization, finite-training optimization, and statistical error. A powerful decoder can also produce posterior collapse, where
\[
q_\phi(z\mid x)\approx\pi(z)
\]
because the likelihood ignores latent variables.

### Importance-weighted objectives

\begin{theorem}\label{theorem-importance-weighted-objectives}
For iid
\(z_1,\ldots,z_K\sim q(z\mid x)\), define weights
\[
w_k=\frac{p(x,z_k)}{q(z_k\mid x)}
\]
and
\[
\mathcal L_K
=E\log\left(\frac1K\sum_{k=1}^Kw_k\right).
\]
Then
\[
\mathcal L_1\le\mathcal L_K\le\log p(x),
\]
and \(\mathcal L_K\uparrow\log p(x)\) for positive integrable weights covering the target support, \(0<p(x)<\infty\), and uniformly integrable log sample means as \(K\to\infty\).
\end{theorem}

\begin{proof}\label{proof-5}
With \(K+1\) draws, delete one index uniformly. The conditional average of the remaining means equals the full mean, so Jensen for the logarithm gives \(\mathcal L_{K+1}\ge\mathcal L_K\) after expectation. Applying Jensen directly and using \(Ew=p(x)\) gives the upper bound. The strong law and continuity give almost sure convergence of the log means to \(\log p(x)\). Uniform integrability allows expectations to converge. In particular, positive lower and finite upper bounds on weights suffice.
\end{proof}

A tighter evidence bound need not make the finite-\(K\) inference network gradient better; normalized weights can degenerate and reduce effective signal for \(\phi\).

### Linear-response covariance

\begin{definition}\label{definition-linear-response-covariance}
Perturb the target by
\[
\pi_t(\theta)
\propto e^{t^\top g(\theta)}\pi(\theta),
\]
and let \(m(t)=E_{q_t}g(\theta)\) under the optimized variational approximation. Linear-response variational Bayes estimates covariance by
\[
\widehat{\operatorname{Cov}}_{\mathrm{LR}}
=\left.\frac{\partial m(t)}{\partial t^\top}
\right|_{t=0}.
\]
\end{definition}

\begin{proposition}\label{proposition-linear-response-covariance}
For the exact posterior,
\[
\left.
\frac{\partial}{\partial t}
E_{\pi_t}g(\theta)
\right|_{t=0}
=\operatorname{Cov}_\pi\{g(\theta)\}.
\]
\end{proposition}

\begin{proof}\label{proof-6}
Differentiate the exponentially tilted expectation; the quotient rule gives covariance, as in prior sensitivity.
\end{proof}

LRVB differentiates through the variational optimum and can restore some missing dependence. It remains a local correction around that optimum and cannot recover omitted modes.

### Variational BvM

\begin{theorem}[regular mean-field limit]\label{theorem-regular-mean-field-limit}
Suppose the exact local posterior for
\[
h=\sqrt n(\theta-\theta_0)
\]
converges to
\[
N(I^{-1}\Delta,I^{-1}),
\]
and the rescaled variational family converges to a closed family
\(\mathcal Q_\infty\). For a fixed realization with epi-convergence of the extended KL objectives in the weak topology (infinite outside the family), relative compactness of minimizers and a unique finite limiting optimum,
\[
q_n^\star(h)
\Longrightarrow
\arg\min_{q\in\mathcal Q_\infty}
\operatorname{KL}\{q\|
N(I^{-1}\Delta,I^{-1})\}.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-regular-mean-field-limit}
For any convergent subsequence of optimizers the lower-bound part of epi-convergence puts the limiting objective at its limit point below or equal to the liminf of the optimal values. A recovery sequence for the unique limiting minimizer bounds their limsup by the limiting minimum, since every optimizer does at least as well as that sequence. The limit point is therefore the minimizer. Relative compactness ensures every subsequence has such a further subsequence, proving convergence.
\end{proof}

For diagonal Gaussian \(\mathcal Q_\infty\), the limit mean is efficient but covariance uses inverse diagonal precision, not the full inverse information. Variational normality is therefore not the same as exact BvM.

### Decision-focused approximation

If the final action minimizes posterior expected loss, an approximation should control regret
\[
\rho_\Pi(a_Q)-\inf_a\rho_\Pi(a),
\]
not necessarily a global divergence between distributions. For Lipschitz losses, Wasserstein error can be more relevant; for bounded losses, total variation suffices; for tail-risk decisions, neither a small mean error nor ELBO gap may suffice. Approximation quality is target-dependent.

### A worked application {#worked-application}

A comparison of objective values requires a common target and the same normalization. Comparing different likelihoods can conflate changes in fit with changes in approximation error.

\begin{workedexample}\label{worked-application-case}
Suppose the log evidence is 0, the best family ELBO is \(-2\), the fitted local ELBO is \(-2.3\) and the amortized output achieves \(-3\). The family gap is 2 and the amortized output loses 1 beyond that optimum.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does the observed difference 0.7 measure the full amortization gap relative to the family optimum?

\begin{hint}
Compare both outputs with the optimum.
\end{hint}

\begin{solution}
The difference omits the local optimization loss \(-2-(-2.3)=0.3\). Adding 0.3 to 0.7 recovers 1. Without a certified optimum the difference need not identify that gap.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Blei, Kucukelbir and McAuliffe (2017), *Variational Inference: A Review for Statisticians*, §§2–3 on the objective and its optimization.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
