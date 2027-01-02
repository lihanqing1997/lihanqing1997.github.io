---
layout: note-detail
breadcrumb_child_label_en: "22. Function-space priors and random series"
breadcrumb_child_label_fr: "22. A priori sur espaces de fonctions et séries aléatoires"
breadcrumb_child_label_zh: "22. 函数空间先验与随机级数"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/bayesian-testing-model-selection-asymptotics/"
note_next_url: "/notes/bayesian-statistics/priors-on-probability-measures/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Balance truncation and estimation error.
{: .note-learning-goal}

Nonparametric Bayes places priors on functions or measures. Random series priors make this concrete by randomizing coefficients in a basis or frame.

### Random series priors

A function-space prior is a probability law on an infinite-dimensional space.

\begin{definition}\label{definition-random-series-priors}
Let \(\{\phi_j\}\) be basis functions and let \(\xi_j\) be random coefficients. A random series prior has the form
\[
f=\sum_{j=1}^{\infty} a_j\xi_j\phi_j
\]
whenever the series converges in the chosen function norm.
\end{definition}

\begin{proposition}\label{proposition-random-series-priors}
If \(\sum_j |a_j|\|\phi_j\|<\infty\) almost surely after weighting by \(|\xi_j|\), then the series converges absolutely in the Banach space.
\end{proposition}

\begin{proof}
The Weierstrass criterion in a Banach space says that absolute summability of the norms implies convergence of the series, because the partial sums are Cauchy.
\end{proof}

### Support through approximation

Support is determined by which deterministic functions can be approximated by likely coefficient sequences.

\begin{proposition}\label{proposition-support-through-approximation}
If every coefficient neighborhood around a target sequence has positive prior probability and the basis expansion of \(f_0\) is approximable by finite truncations, then \(f_0\) lies in the support of the prior.
\end{proposition}

\begin{proof}
Choose a finite truncation close to \(f_0\). Positive prior mass in a small neighborhood of the first finitely many coefficients and sufficiently small tail gives positive probability of a ball around \(f_0\).
\end{proof}

### Regularity and coefficient decay

Smoothness is encoded through coefficient decay.

\begin{remark}\label{remark-regularity-and-coefficient-decay}
Gaussian, Laplace, and spike-and-slab coefficient priors induce different regularity and sparsity behavior. The prior scale \(a_j\) controls how much mass is placed on smooth or rough functions.
\end{remark}

### Posterior contraction

Random series priors contract by balancing approximation error and stochastic estimation error.

\begin{proposition}\label{proposition-posterior-contraction}
For a truncation level \(J\), a typical rate calculation balances bias from \(\sum_{j>J}a_j\xi_j\phi_j\) with variance of estimating \(J\) effective coefficients.
\end{proposition}

\begin{proof}
The posterior cannot contract faster than the prior can approximate the truth, and the likelihood cannot estimate more than the effective finite-dimensional complexity allowed by the sample size. Equating the two terms gives the usual bias-variance rate heuristic.
\end{proof}

### Sequence representations of smoothness

\begin{definition}\label{definition-sequence-representations-of-smoothness}
Let
\((\phi_j)_{j\ge1}\) be an orthonormal basis of \(L^2[0,1]\), and write
\[
f=\sum_{j\ge1}\theta_j\phi_j.
\]
A Sobolev ellipsoid of regularity \(\beta>0\) and radius \(R\) is
\[
\mathcal H^\beta(R)
=\left\{
f:\sum_{j\ge1}j^{2\beta}\theta_j^2\le R^2
\right\}.
\]
The tail satisfies
\[
\sum_{j>J}\theta_j^2
\le J^{-2\beta}R^2.
\]
\end{definition}

\begin{proof}
For \(j>J\),
\(j^{-2\beta}\le J^{-2\beta}\), so
\[
\sum_{j>J}\theta_j^2
=\sum_{j>J}j^{-2\beta}
(j^{2\beta}\theta_j^2)
\le J^{-2\beta}R^2.
\]
\end{proof}

### Gaussian series priors and sample regularity

\begin{definition}\label{definition-gaussian-series-priors-and-sample-regularity}
A Gaussian series prior is
\[
f=\sum_{j\ge1}\tau_jZ_j\phi_j,
\qquad Z_j\stackrel{\mathrm{iid}}{\sim}N(0,1).
\]
A common polynomial scale is
\[
\tau_j^2\asymp j^{-1-2\alpha}.
\]
\end{definition}

\begin{proposition}\label{proposition-gaussian-series-priors-and-sample-regularity}
If
\(\tau_j^2\asymp j^{-1-2\alpha}\), then
\[
f\in H^s
\quad\text{almost surely for every }s<\alpha,
\]
while
\[
P(f\in H^\alpha)=0.
\]
\end{proposition}

\begin{proof}
\[
E\|f\|_{H^s}^2
=\sum_jj^{2s}\tau_j^2
\asymp\sum_jj^{2s-1-2\alpha},
\]
which is finite exactly when \(s<\alpha\); finite expectation implies almost-sure finiteness. At \(s=\alpha\), the norm is comparable to
\(\sum_jj^{-1}Z_j^2\), which diverges almost surely by independence and the strong law on dyadic blocks.
\end{proof}

The prior's reproducing kernel Hilbert space is smoother than a typical draw: it consists of coefficient sequences \(h_j\) satisfying
\[
\sum_j\frac{h_j^2}{\tau_j^2}<\infty.
\]
Prior support, approximation, and sample regularity are therefore three distinct notions.

### Truncated random-series prior

\begin{definition}\label{definition-truncated-random-series-prior}
Let
\[
J\sim\pi_J,\qquad
f=\sum_{j=1}^J\theta_j\phi_j,
\qquad
\theta_j\mid J\sim g_j.
\]
The prior adapts through the random effective dimension \(J\).
\end{definition}

\begin{theorem}[Gaussian sequence contraction]\label{theorem-gaussian-sequence-contraction}
Observe \(Y_j=\theta_{0j}+n^{-1/2}\varepsilon_j\) with independent standard Gaussian errors and \(\sum j^{2\beta}\theta_{0j}^2\le R^2\), \(\beta>0\). Set \(J_n\asymp(n/\log n)^{1/(2\beta+1)}\). Given truncation dimension \(K\), take independent standard Gaussian coefficients through \(K\) and zeros beyond. If the posterior puts asymptotically all mass on \(J_n/2\le K\le 2J_n\) in sampling probability, the posterior contracts in \(\ell^2\) at rate \(J_n^{-\beta}\). This includes deterministic \(K=J_n\). Prior mass near the desired dimension alone does not establish posterior localization.
\end{theorem}

\begin{proof}
Let \(J=J_n\). Under a fixed truncation with independent standard normal coefficients through \(J\) and zeros afterward the posterior is a product with means \(nY_j/(n+1)\) and variances \(1/(n+1)\) on the retained coordinates. Under the true sampling law its expected posterior squared error is at most
\[
2J/n+\|\theta_0\|_2^2/(n+1)^2+R^2 J^{-2\beta}.
\]
Indeed the retained error splits into posterior variance, sampling variance of the mean and squared shrinkage bias. Beyond \(J\), use \(j^{2\beta}\ge J^{2\beta}\). The first term is smaller than \(J^{-2\beta}\) by order \(1/\log n\). Thus the retained squared error divided by \(J^{-2\beta}\) vanishes in mean, and Markov controls the posterior probability of exceeding any radius \(M J^{-\beta}\) with \(M>R\). For a random dimension restricted in posterior probability to \([J/2,2J]\), the same calculation bounds the retained error by using all coordinates through \(2J\) and the tail from \(J/2\). Add the outside posterior mass and take \(M>2^\beta R\).
\end{proof}

### Conjugate white-noise posterior

\begin{theorem}\label{theorem-conjugate-white-noise-posterior}
In the Gaussian sequence model, assign independent
\[
\theta_j\sim N(0,\tau_j^2).
\]
Then independently over \(j\),
\[
\theta_j\mid Y_j
\sim
N\left(
\frac{n\tau_j^2}{1+n\tau_j^2}Y_j,\,
\frac{\tau_j^2}{1+n\tau_j^2}
\right).
\]
\end{theorem}

\begin{proof}
Combine prior precision
\(\tau_j^{-2}\) with likelihood precision \(n\). The posterior precision is
\(n+\tau_j^{-2}\), and the precision-weighted mean is
\[
\frac{nY_j}{n+\tau_j^{-2}}
=\frac{n\tau_j^2}{1+n\tau_j^2}Y_j.
\]
\end{proof}

The shrinkage factor is near one when
\(n\tau_j^2\gg1\) and near zero when
\(n\tau_j^2\ll1\). The transition index acts as an effective dimension. Posterior variance describes stochastic uncertainty around the shrunk center; frequentist coverage additionally depends on the omitted high-frequency bias.

### Prior support through coefficient support

\begin{proposition}\label{proposition-prior-support-through-coefficient-support}
Suppose finite linear combinations of \((\phi_j)\) are dense in a Banach space \(\mathbb B\), every finite-dimensional coefficient prior has positive density everywhere, and the series converges in \(\mathbb B\) almost surely. Then the prior has full support in the closure of all convergent coefficient sequences:
\[
\Pi(\|f-f_0\|_{\mathbb B}<\varepsilon)>0
\]
for every supported \(f_0\) and \(\varepsilon>0\).
\end{proposition}

\begin{proof}
Approximate \(f_0\) by a finite expansion within \(\varepsilon/3\). Positive finite-dimensional density gives positive probability that the first \(J\) coefficients approximate its coefficients closely enough for another \(\varepsilon/3\). Almost-sure tail convergence implies that, for some deterministic tail bound with positive probability, the remaining series contributes less than \(\varepsilon/3\). Intersect the events.
\end{proof}

Full support is qualitative. Contraction rates depend on how much, not merely whether, prior mass enters a shrinking neighborhood.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For tail squared error \(J^{-2}\) and noise cost \(J/n\), equalizing them gives \(J=n^{1/3}\) and risk \(2n^{-2/3}\) at that choice.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Optimize the constant when \(J\) is treated as continuous.

\begin{hint}
Differentiate the sum.
\end{hint}

\begin{solution}
The derivative is \(-2J^{-3}+1/n\), giving \(J=(2n)^{1/3}\) with positive second derivative. Integer rounding preserves the rate.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ghosal and van der Vaart (2017), *Fundamentals of Nonparametric Bayesian Inference*, discussion of random series priors. Track the coefficient tail.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
