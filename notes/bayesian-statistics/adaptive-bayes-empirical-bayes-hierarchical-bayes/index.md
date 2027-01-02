---
layout: note-detail
breadcrumb_child_label_en: "31. Adaptive Bayes, empirical Bayes, and hierarchical Bayes"
breadcrumb_child_label_fr: "31. Bayes adaptatif, Bayes empirique et Bayes hiérarchique"
breadcrumb_child_label_zh: "31. 自适应贝叶斯、经验贝叶斯与层级贝叶斯"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/contraction-rates-density-regression-white-noise/"
note_next_url: "/notes/bayesian-statistics/semiparametric-nonparametric-bvm/"
note_kind: chapter
note_chapter: 31
---
{% capture lesson %}

**Learning goal.** Evaluate the extra cost of adaptation.
{: .note-learning-goal}

Adaptive Bayes tries to learn unknown regularity or sparsity while still quantifying uncertainty. Empirical Bayes and hierarchical Bayes differ in whether the hyperparameter is estimated or integrated out.

### Hierarchical adaptation

A hyperprior can spread mass over models with different effective complexity.

\begin{definition}\label{definition-hierarchical-adaptation}
Let \(\lambda\) be a regularity, scale, bandwidth, or sparsity hyperparameter. A hierarchical prior has
\[
\lambda\sim H,\qquad \theta\mid\lambda\sim\Pi_\lambda.
\]
\end{definition}

\begin{proposition}\label{proposition-hierarchical-adaptation}
If \(H\) assigns at least \(\exp(-C n\varepsilon_{n,\lambda}^2)\) mass near a near-optimal \(\lambda\), then the hierarchical prior can inherit the contraction rate associated with that \(\lambda\).
\end{proposition}

\begin{proof}
The prior mass condition in the general contraction theorem can be satisfied by integrating over a hyperparameter neighborhood. The likelihood tests are unchanged; the hyperprior contributes only to the denominator mass budget.
\end{proof}

### Empirical Bayes

Empirical Bayes estimates hyperparameters from data and then plugs them into the prior.

\begin{definition}\label{definition-empirical-bayes}
An empirical Bayes posterior has the form
\[
\Pi_{\hat\lambda(X)}(\cdot\mid X),
\]
where \(\hat\lambda(X)\) is often chosen by marginal likelihood or a moment estimate.
\end{definition}

\begin{remark}\label{remark-empirical-bayes}
Because \(\hat\lambda\) is data-dependent, frequentist analysis must control the posterior uniformly over the likely range of \(\hat\lambda\).
\end{remark}

### Marginal likelihood selection

Marginal likelihood balances fit and prior complexity.

\begin{proposition}\label{proposition-marginal-likelihood-selection}
In many Gaussian sequence problems, marginal likelihood selects a scale or truncation level by trading off fit to observed coefficients with the prior penalty for model size.
\end{proposition}

\begin{proof}
The marginal likelihood factors over coefficients. Terms for included coefficients reward explaining signal; terms for excessive complexity pay a normalizing penalty. The maximizer balances these contributions.
\end{proof}

### Adaptive credible sets

Adaptive contraction does not automatically give adaptive honest coverage.

\begin{remark}\label{remark-adaptive-credible-sets}
Credible sets may need inflation or self-similarity restrictions. Otherwise, functions with deceptive coefficient patterns can make the posterior radius too small for honest frequentist coverage.
\end{remark}

### Oracle hyperparameters

\begin{definition}\label{definition-oracle-hyperparameters}
Let
\(\{\Pi_\lambda:\lambda\in\Lambda\}\) be a family of priors. An oracle hyperparameter \(\lambda_n^\star\) minimizes a concentration criterion such as
\[
\varepsilon_n(\lambda)
=\inf\left\{
\varepsilon:
-\log\Pi_\lambda
\big(B_{\mathrm{KL}}(f_0,\varepsilon)\big)
\le n\varepsilon^2
\right\}.
\]
Adaptation asks whether a data-driven or hierarchical posterior contracts near
\(\inf_\lambda\varepsilon_n(\lambda)\) without knowing the truth's regularity.
\end{definition}

### Hierarchical Bayes mixture

\begin{definition}\label{definition-hierarchical-bayes-mixture}
Put a hyperprior
\(\widetilde\pi(\mathrm{d}\lambda)\) and define
\[
\Pi(\mathrm{d}f)
=\int\Pi_\lambda(\mathrm{d}f)
\widetilde\pi(\mathrm{d}\lambda).
\]
The hyperposterior is
\[
\widetilde\pi(\mathrm{d}\lambda\mid X)
\propto m_\lambda(X)
\widetilde\pi(\mathrm{d}\lambda),
\]
where
\[
m_\lambda(X)=\int p_f(X)\Pi_\lambda(\mathrm{d}f).
\]
\end{definition}

\begin{theorem}[hierarchical adaptation template]\label{theorem-hierarchical-adaptation-template}
Write \(r=n\varepsilon_{n,\star}^2\to\infty\). Suppose a hyperparameter set has mass at least \(e^{-Ar}\) and every conditional prior there gives the Chapter 28 KL and variance neighborhood mass at least \(e^{-Br}\) at the target rate. Assume a joint sieve of prior tail at most \(e^{-(A+B+3)r}\) and a test of \(d>M\varepsilon_{n,\star}\) there with vanishing null error and maximal miss probability at most that same bound. Then the hierarchical posterior contracts at the target rate.
\end{theorem}

\begin{proof}
Integrate the conditional prior bound over the good hyperparameters. The resulting marginal KL mass is at least \(e^{-(A+B)r}\). The denominator lemma with \(C=A+B+2\) applies to this mixture. The assumed tests cover the whole union, so no extra union factor is needed. On the denominator event, split the posterior probability into the test and the remaining numerator multiplied by \(e^{Cr}\).

Taking expectations under truth, the latter is bounded by \(e^{Cr}\int_A E_\theta(1-\phi)\,\mathrm{d}\Pi(\theta)\) for the alternative \(A\), by Tonelli and change of law. Bound by the miss probability on the sieve and by one off it. This gives \(2e^{-r}\). The expected test and the probability of denominator failure vanish. Markov gives the claim.
\end{proof}

### Empirical Bayes marginal likelihood

\begin{definition}\label{definition-empirical-bayes-marginal-likelihood}
Type-II maximum likelihood chooses
\[
\widehat\lambda_n
\in\arg\max_{\lambda\in\Lambda}
m_\lambda(X^{(n)})
\]
and reports
\[
\Pi_{\widehat\lambda_n}(\cdot\mid X^{(n)}).
\]
\end{definition}

\begin{proposition}\label{proposition-empirical-bayes-marginal-likelihood}
If, with high probability,
\(\widehat\lambda_n\) lies in a set
\[
\Lambda_n^{\mathrm{good}}
\]
on which prior concentration, sieve entropy, testing, and remainder bounds hold uniformly at rate \(\varepsilon_n\), then the empirical Bayes posterior contracts at \(\varepsilon_n\).
\end{proposition}

\begin{proof}
The contraction proof for fixed \(\lambda\) can be made uniform over the good set. On the event
\(\widehat\lambda_n\in\Lambda_n^{\mathrm{good}}\), substitute the random hyperparameter into that bound. The complementary event has vanishing probability.
\end{proof}

The substantive work is proving that marginal likelihood avoids bad scales and establishing uniformity. Treating \(\widehat\lambda_n\) as fixed without this step understates uncertainty and can invalidate rate claims.

### Gaussian sequence empirical Bayes

\begin{example}\label{example-gaussian-sequence-empirical-bayes}
Let
\[
Y_j=\theta_{0j}+n^{-1/2}\varepsilon_j,
\qquad
\theta_j\mid\alpha
\sim N(0,j^{-1-2\alpha}).
\]
The marginal law is
\[
Y_j\mid\alpha
\sim N\left(
0,\,
j^{-1-2\alpha}+n^{-1}
\right),
\]
so
\[
\ell_n(\alpha)
=-\frac12\sum_j
\left[
\log(j^{-1-2\alpha}+n^{-1})
+\frac{Y_j^2}
{j^{-1-2\alpha}+n^{-1}}
\right]+C.
\]
Maximizing this criterion estimates a regularity index. Its behavior depends on how signal energy is distributed across frequencies, not merely membership in a Sobolev ball.
\end{example}

### Self-similarity and polished tails

\begin{definition}\label{definition-self-similarity-and-polished-tails}
A schematic self-similarity condition requires constants \(c,C>0\) and \(\beta>0\) such that for all large \(J\),
\[
cJ^{-2\beta}
\le\sum_{j=J}^{2J}\theta_{0j}^2
\le CJ^{-2\beta}.
\]
A polished-tail condition instead controls the entire tail by a nearby block:
\[
\sum_{j>N}\theta_{0j}^2
\le L\sum_{j=N}^{\rho N}\theta_{0j}^2.
\]
\end{definition}

These conditions prevent long stretches of nearly zero coefficients followed by hidden high-frequency energy. Such deceptive signals can make a hyperparameter selector infer excessive smoothness, producing a posterior radius smaller than regularization bias.

### Adaptive credible balls

\begin{theorem}[schematic coverage result]\label{theorem-schematic-coverage-result}
In a Gaussian sequence problem let \(r_n=r_n(f_0)\) denote the target rate on a given class. Suppose uniformly over that class the center error is at most \(B r_n\) with probability tending to one and the posterior \(1-\alpha\) radius satisfies \(b r_n\le r_{n,\alpha}\le B' r_n\) with probability tending to one, where \(b>0\). For \(L>B/b\) the inflated ball about this center has uniform coverage tending to one and radius of order \(r_n\). Self-similarity can help establish such bounds, but the constants must be verified for the fitted hyperparameter rule.
\end{theorem}

\begin{proof}
On the intersection of the two high-probability events the error is at most \(B r_n\le (B/b)r_{n,\alpha}\), while the inflated radius lies between \(Lb r_n\) and \(LB' r_n\). The supremum of the failure probability is bounded by the sum of the two uniform error probabilities. Both tend to zero. This separates the need for a lower radius bound from rate adaptation. For instance, a center with deterministic bias \(2r_n\) and radius \(r_n\) would miss for every inflation below two.
\end{proof}

### Empirical versus hierarchical uncertainty

Hierarchical Bayes averages over hyperparameter uncertainty; empirical Bayes plugs in one estimate. In large regular problems their first-order behavior may agree, but near weak identification or multimodal hyperposteriors the difference can be substantial. A hyperposterior credible interval is not automatically calibrated merely because it is wider; the same bias and topology issues remain.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A uniform prior on \(n^2\) candidate smoothness levels costs \(2\log n\) in negative log mass at one good level. This is negligible relative to \(n^{1/3}\) but comparable to \(\log n\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if there are \(\exp(\sqrt n)\) candidates and only one useful level?

\begin{hint}
Compare the negative log mass with \(n^{1/3}\).
\end{hint}

\begin{solution}
The cost is of order \(\sqrt n\), larger by \(n^{1/6}\). A single good conditional prior no longer supplies the desired mixture mass through this bound.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ghosal, Ghosh and van der Vaart (2000), *Convergence rates of posterior distributions*, Theorem 2.1. Compare the entropy, prior concentration and sieve-tail budgets.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
