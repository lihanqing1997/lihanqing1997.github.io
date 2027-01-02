---
layout: note-detail
breadcrumb_child_label_en: "16. High-dimensional Cox regression"
breadcrumb_child_label_fr: "16. Régression de Cox en grande dimension"
breadcrumb_child_label_zh: "16. 高维 Cox 回归"
note_back_url: "/notes/survival-analysis/"
note_prev_url: "/notes/survival-analysis/semiparametric-efficiency-cox/"
note_next_url: "/notes/survival-analysis/bayesian-cox-bvm/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Check whether penalization uniquely identifies selected covariates.
{: .note-learning-goal}

When \(p\) is comparable to or larger than the number of observed events, the partial likelihood is no longer stabilized by classical information inversion. Sparsity and restricted risk-set geometry replace ordinary fixed-dimensional identifiability.

### Penalized partial likelihood

\begin{definition}\label{definition-penalized-partial-likelihood}
Let
\[
\mathcal L_n(\beta)=-\frac1n\ell_p(\beta).
\]
The Cox lasso is
\[
\widehat\beta
\in\arg\min_{\beta\in\mathbb R^p}
\left\{\mathcal L_n(\beta)+\lambda\|\beta\|_1\right\}.
\]
An elastic-net version adds \(\gamma\|\beta\|_2^2/2\); group penalties replace \(\|\beta\|_1\) when variables enter in structured blocks.
\end{definition}

\begin{proposition}[KKT conditions]\label{proposition-kkt-conditions}
A vector \(\widehat\beta\) solves the Cox lasso if and only if
\[
\nabla\mathcal L_n(\widehat\beta)+\lambda\widehat z=0,
\]
where
\[
\widehat z_j=
\begin{cases}
\operatorname{sign}(\widehat\beta_j),&\widehat\beta_j\ne0,\\
\text{an element of }[-1,1],&\widehat\beta_j=0.
\end{cases}
\]
Hence every excluded coordinate satisfies
\(|\nabla_j\mathcal L_n(\widehat\beta)|\le\lambda\).
\end{proposition}

\begin{proof}\label{proof-1}
The objective is convex. Fermat's rule gives
\(0\in\nabla\mathcal L_n(\widehat\beta)+\lambda\partial\|\widehat\beta\|_1\). The coordinatewise subdifferential of the absolute value gives the displayed conditions.
\end{proof}

### Score concentration

\begin{theorem}\label{theorem-score-concentration}
Assume at most one failure per subject, no tied failures, predictable covariates bounded coordinatewise by \(K>0\), and conditional failure probabilities proportional to the true Cox risk scores on every nonempty event risk set. For \(0<\delta<1\),
\[
P(\|\nabla\mathcal L_n(\beta_0)\|_\infty>K\sqrt{2\log(2p/\delta)/n})\le\delta.
\]
Twice this threshold suffices for the score event below.
\end{theorem}

\begin{proof}\label{proof-2}
Index failures by order, padding up to \(n\) with zeros. Reveal the next event time and its risk set before revealing the failing subject. Under the conditional Cox probabilities the event covariate minus its risk-set weighted mean has conditional mean zero. For each coordinate its conditional range has length at most \(2K\).

By Hoeffding's lemma its conditional exponential moment at \(t\) is at most \(\exp(t^2 K^2/2)\), also for a padded zero. Iterate conditional expectations. Exponential Markov with \(t=x/K^2\) bounds each upper tail for the average by \(e^{-nx^2/(2K^2)}\). Apply the same bound to the negative coordinate and union over all \(p\). Substitute the claimed threshold.
\end{proof}

### Restricted curvature

\begin{definition}\label{definition-restricted-curvature}
Let
\(S=\operatorname{supp}(\beta_0)\), \(|S|=s\), and
\[
\mathcal C(S,3)
=\{\delta:\|\delta_{S^c}\|_1\le3\|\delta_S\|_1\}.
\]
A compatibility constant \(\kappa>0\) satisfies
\[
\delta^\top\nabla^2\mathcal L_n(\widetilde\beta)\delta
\ge\frac{\kappa^2}{s}\|\delta_S\|_1^2
\]
for \(\delta\in\mathcal C(S,3)\) and \(\widetilde\beta\) on a neighborhood of \(\beta_0\).
\end{definition}

The Hessian is an event-weighted risk-set covariance. Compatibility therefore means that sparse linear combinations of covariates retain variation among subjects who are compared at event times. Ordinary covariance of baseline covariates is not the relevant geometry.

### Oracle inequalities

\begin{theorem}\label{theorem-oracle-inequalities}
On the event
\[
\|\nabla\mathcal L_n(\beta_0)\|_\infty\le\lambda/2,
\]
and under the compatibility condition along the entire segment from truth to the fitted coefficient, for some intermediate \(\widetilde\beta\),
\[
\|\widehat\beta-\beta_0\|_1
\le C\frac{s\lambda}{\kappa^2},
\qquad
(\widehat\beta-\beta_0)^\top
\nabla^2\mathcal L_n(\widetilde\beta)
(\widehat\beta-\beta_0)
\le C\frac{s\lambda^2}{\kappa^2}
\]
for a universal constant \(C\). Under a restricted eigenvalue condition,
\[
\|\widehat\beta-\beta_0\|_2
\lesssim\frac{\sqrt s\,\lambda}{\kappa^2}.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Put
\(\delta=\widehat\beta-\beta_0\). Optimality gives the basic inequality
\[
\mathcal L_n(\beta_0+\delta)-\mathcal L_n(\beta_0)
+\lambda\|\beta_0+\delta\|_1
\le\lambda\|\beta_0\|_1.
\]
Convexity and the score event imply
\[
\text{curvature}
+\frac{\lambda}{2}\|\delta_{S^c}\|_1
\le\frac{3\lambda}{2}\|\delta_S\|_1,
\]
so \(\delta\in\mathcal C(S,3)\). Taylor's theorem along the segment makes the curvature term half the displayed quadratic form. For \(u=\|\delta_S\|_1\), compatibility gives \(\kappa^2u^2/s\le3\lambda u\). Hence \(u\le3s\lambda/\kappa^2\), also at zero. The cone gives \(\|\delta\|_1\le4u\) and the quadratic form is at most \(3\lambda u\). If the form is at least \(\kappa^2\|\delta\|_2^2\), taking square roots yields the last assertion.
\end{proof}

\begin{corollary}\label{corollary-oracle-inequalities}
If the score and compatibility conditions hold with probability tending to one, \(\kappa\) is bounded away from zero, \(\lambda\asymp\sqrt{\log p/n}\) and
\(s\log p/n\to0\), then the prediction curvature tends to zero and
\[
\|\widehat\beta-\beta_0\|_1
=O_P\left(s\sqrt{\frac{\log p}{n}}\right).
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-oracle-inequalities}
The preceding inequalities hold on events with probability tending to one. Substitute \(\lambda\le C\sqrt{\log p/n}\) to bound the curvature by a constant times \(s\log p/n\), which vanishes. The first inequality bounds the coefficient error by a constant times \(s\sqrt{\log p/n}\). This last rate need not vanish without the stronger condition \(s^2\log p/n\to0\).
\end{proof}

### Support recovery

Estimation consistency does not imply exact variable selection. Sign recovery additionally requires:

- a beta-min condition \[ \min_{j\in S}|\beta_{0j}|\gg\lambda; \]
- an irrepresentability condition controlling how inactive covariates are represented by active ones in the risk-set information matrix;
- accurate model specification and stable censoring support.

These conditions can fail in highly correlated scientific designs even when prediction remains accurate. Selected-variable \(p\)-values computed as though the selected model were fixed are then invalid.

### Debiased Cox inference

\begin{definition}\label{definition-debiased-cox-inference}
Let
\[
\widehat\Sigma=\nabla^2\mathcal L_n(\widehat\beta)
\]
and let \(\widehat\Theta_j\) estimate the \(j\)-th row of
\(\Sigma^{-1}\), for example by nodewise lasso or the Dantzig constraint
\[
\|\widehat\Sigma\theta-e_j\|_\infty\le\mu.
\]
The debiased coordinate estimator is
\[
\widetilde\beta_j
=\widehat\beta_j
-\widehat\Theta_j^\top
\nabla\mathcal L_n(\widehat\beta).
\]
\end{definition}

\begin{theorem}\label{theorem-debiased-cox-inference}
Suppose the target row of the inverse information is sparse, lasso and inverse-information estimation errors satisfy the required product-rate conditions, and typically
\[
s\frac{\log p}{\sqrt n}\to0.
\]
Then
\[
\sqrt n(\widetilde\beta_j-\beta_{0j})
=-\widehat\Theta_j^\top
\sqrt n\,\nabla\mathcal L_n(\beta_0)+o_P(1)
\Rightarrow N(0,\sigma_j^2).
\]
Under correct specification,
\(\sigma_j^2=\Theta_j^\top\Sigma\Theta_j\).
\end{theorem}

\begin{proof}\label{proof-4}
Taylor expansion gives
\[
\nabla\mathcal L_n(\widehat\beta)
=\nabla\mathcal L_n(\beta_0)
+\widehat\Sigma^\star(\widehat\beta-\beta_0).
\]
Substitute this into \(\widetilde\beta_j\). The leading estimation bias is
\[
\{e_j^\top-\widehat\Theta_j^\top\widehat\Sigma^\star\}
(\widehat\beta-\beta_0),
\]
bounded by an inverse-information approximation error times the lasso
\(\ell_1\)-error; the product-rate conditions make it \(o_P(n^{-1/2})\).
The remaining score term is a martingale integral, so its standardized version is asymptotically Gaussian.
\end{proof}

### High-dimensional baseline prediction

For
\[
\widehat\Lambda_0(t)
=\int_0^t
\frac{\mathrm{d}N(u)}
{\sum_iY_i(u)e^{\widehat\beta^\top Z_i(u)}},
\]
the plug-in error contains
\[
B(t)^\top(\widehat\beta-\beta_0).
\]
An \(\ell_1\)-consistent lasso may be adequate for risk prediction but not for root-\(n\) inference on absolute survival. Orthogonalized or debiased functionals are needed, often with sample splitting when flexible nuisance learners are used. The key requirement is that first-order sensitivity to nuisance-estimation error be removed before applying a central limit theorem.

### Tuning and validation under censoring

Cross-validation loss must respect risk sets; splitting rows from one subject across folds leaks information. Possible criteria include held-out partial deviance, inverse-censoring-weighted Brier score, and time-dependent log score. The concordance index measures ranking and cannot by itself tune calibrated absolute-risk predictions. Clustered or recurrent-event data should be split by subject or cluster.

The underlying oracle-inequality, compatibility, and debiasing tools are developed more generally in <a href="{{ '/notes/statistical-learning/' | relative_url }}">statistical learning</a>.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Two identical columns give a Cox partial likelihood depending only on the sum \(s\). For fixed \(s>0\), every split \((u,s-u)\) with \(0\le u\le s\) has the same absolute penalty \(s\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does a positive squared penalty distinguish these splits?

\begin{hint}
Complete the square at fixed sum.
\end{hint}

\begin{solution}
The sum of squares is \(2(u-s/2)^2+s^2/2\), uniquely minimized at \(u=s/2\). Equal allocation resolves a numerical ambiguity but cannot establish which predictor drives the effect.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Tibshirani (1997), *The lasso method for variable selection in the Cox model*. Compare the penalty with the score for a null coordinate.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
