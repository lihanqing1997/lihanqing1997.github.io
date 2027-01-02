---
layout: note-detail
breadcrumb_child_label_en: "5. Matching and stratification"
breadcrumb_child_label_fr: "5. Appariement et stratification"
breadcrumb_child_label_zh: "5. 匹配与分层"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/propensity-scores/"
note_next_url: "/notes/causal-inference/directed-acyclic-graphs/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Compute a matched contrast with reuse.
{: .note-learning-goal}

Matching and stratification use the design stage to construct treated and control groups with comparable measured covariates. Their causal validity comes from exchangeability and overlap; their statistical behavior also depends on the geometry of the matching variables and on how uncertainty from reuse and imperfect matches is handled.

### Exact matching and subclassification

\begin{definition}\label{definition-exact-matching-and-subclassification}
Exact matching compares treated and control units only within identical covariate strata. If \(S(X)\) indexes strata, a standardized stratified estimator is
\[
\widehat\tau=
\sum_s\widehat P(S=s)
\{\overline Y_{1s}-\overline Y_{0s}\}.
\]
\end{definition}

\begin{theorem}\label{theorem-exact-matching-and-subclassification}
If treatment is exchangeable within \(S\), consistency holds, and both treatment arms occur in every target stratum, then the population analogue
\[
\sum_sP(S=s)
\{\mathbb E(Y\mid A=1,S=s)-
\mathbb E(Y\mid A=0,S=s)\}
\]
equals the ATE.
\end{theorem}

\begin{proof}
Conditional exchangeability and consistency identify each stratum's potential-outcome means. Average the stratum-specific effect over the target stratum distribution.
\end{proof}

### Nearest-neighbor matching

\begin{definition}\label{definition-nearest-neighbor-matching}
Given a distance \(d\), one-to-one nearest-neighbor matching assigns to treated unit \(i\)
\[
j(i)\in\operatorname*{argmin}_{j:A_j=0}d(X_i,X_j).
\]
The matching estimator for the ATT is
\[
\widehat\tau_{\mathrm{M}}=
\frac1{n_1}\sum_{i:A_i=1}\{Y_i-Y_{j(i)}\}.
\]
\end{definition}

Matching with replacement can reuse a close control and reduce bias, but creates dependence and concentrates weight. Matching without replacement spreads weight but can force poor late matches; greedy order then matters.

### The dimensionality of matching bias

\begin{proposition}\label{proposition-the-dimensionality-of-matching-bias}
Suppose the control covariate distribution on \([0,1]^d\) has a density bounded above and bounded away from zero throughout the cube. Fix an independent query point there. The distance from a point to its nearest neighbor among \(m\) independent controls is typically of order \(m^{-1/d}\). If \(m_0(x)=\mathbb E(Y(0)\mid X=x)\) is Lipschitz, the expected absolute discrepancy in this regression is \(O(m^{-1/d})\). Under conditional exchangeability and consistency this also bounds the magnitude of the corresponding matching bias.
\end{proposition}

\begin{proof}
Fix \(x\) and write \(q_r\) for the control probability of its radius-\(r\) ball and \(D_m\) for the nearest distance. For \(0<r\le1/2\) at least one orthant of the ball lies inside the cube by choosing each coordinate direction toward the longer side. The density bounds thus give \(cr^d\le q_r\le Cr^d\) uniformly, even at corners. Independence gives
\[
P(D_m>r\mid x)=(1-q_r)^m\le e^{-cmr^d},
\quad P(D_m\le r\mid x)\le Cmr^d.
\]
At \(r=a m^{-1/d}\) a small constant \(a\) makes the second probability at most a half. Integrating the first tail up to \(1/2\) with substitution \(u=m^{1/d}r\) gives an upper bound \(m^{-1/d}\int_0^\infty e^{-cu^d}\,\mathrm du\). The remaining tail contributes at most \(\sqrt d\,e^{-cm/2^d}\) by bounded diameter. These estimates bound the mean distance above and below at the stated scale. A Lipschitz constant \(L\) bounds the absolute regression difference by \(LD_m\). This is only an upper bound on bias, since a constant regression has no bias at all.
\end{proof}

This curse of dimensionality motivates matching on a scalar balancing score or low-dimensional prognostic representation. Such compression reduces geometric bias only if its balancing assumptions are credible.

### Calipers and common support

\begin{definition}\label{definition-calipers-and-common-support}
A caliper \(\delta\) permits a match only if
\(d(X_i,X_j)\le\delta\). Units without admissible matches are discarded.
\end{definition}

A caliper bounds local extrapolation but changes the target population when units are discarded. The report should describe who was excluded and define whether the resulting effect targets matched treated units, an overlap population, or a trimmed ATE.

### Mahalanobis and propensity distances

\begin{definition}\label{definition-mahalanobis-and-propensity-distances}
Mahalanobis distance is
\[
d_M(x,x')=
\{(x-x')^\top\widehat\Sigma^{-1}(x-x')\}^{1/2}.
\]
Propensity-score matching often uses
\(|\operatorname{logit}\widehat e(x)-
\operatorname{logit}\widehat e(x')|\).
\end{definition}

Mahalanobis matching balances the specified covariate geometry, while propensity matching targets treatment-assignment balance. A common hybrid imposes a propensity caliper and minimizes Mahalanobis distance within it.

### Bias correction after matching

\begin{proposition}\label{proposition-bias-correction-after-matching}
For ATT matching, let
\(\widehat m_0(x)\) estimate the control outcome regression. The bias-corrected contrast
\[
\widehat\tau_{\mathrm{BC}}=
\frac1{n_1}\sum_{i:A_i=1}
\left[
Y_i-Y_{j(i)}-
\{\widehat m_0(X_i)-\widehat m_0(X_{j(i)})\}
\right]
\]
removes the first-order mismatch bias when \(\widehat m_0\) is sufficiently accurate.
\end{proposition}

\begin{proof}
Conditional on covariates, the expected untreated-outcome difference between a treated unit and its matched control is
\(m_0(X_i)-m_0(X_{j(i)})\). Subtracting a consistent estimate of this term centers the matched control contrast at the desired counterfactual mean.
\end{proof}

### Full matching as weighting

Full matching partitions observations into matched sets containing at least one unit from each arm. A treated unit in a set with \(n_{1s}\) treated and \(n_{0s}\) controls receives a different analysis weight from a control. In this way, matching induces balancing weights; it is useful to inspect those weights, their effective sample size, and the covariate balance they achieve rather than treating the matching algorithm as a black box.

### Balance diagnostics

\begin{definition}\label{definition-balance-diagnostics}
The standardized mean difference for covariate \(X_j\) is
\[
\operatorname{SMD}_j=
\frac{\overline X_{1j}-\overline X_{0j}}
{\{(s_{1j}^2+s_{0j}^2)/2\}^{1/2}},
\]
computed with the analysis weights after matching.
\end{definition}

Balance assessment should include nonlinear terms and interactions that matter for treatment or outcome, not only raw means. A nonsignificant two-sample test is not evidence of balance: its \(p\)-value depends strongly on sample size, whereas standardized imbalance measures the design discrepancy directly.

### Why ordinary bootstrap can fail for nearest-neighbor matching

\begin{remark}\label{remark-why-ordinary-bootstrap-can-fail-for-nearest-neighbor}
Fixed-neighbor matching is a nonsmooth functional of the empirical distribution: tiny perturbations can change match identities discretely. The ordinary nonparametric bootstrap can therefore fail to reproduce its first-order law. Analytic variance formulas, subsampling, or smooth matching/weighting estimators may be preferable, depending on the precise design.
\end{remark}

### Design before outcomes

Matching specifications should be chosen without using post-treatment outcomes whenever possible. This mirrors randomized-experiment design and prevents outcome-guided choices from silently selecting a favorable estimate. Outcome modeling can then improve precision within the fixed matched design.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Treated outcomes 8 and 6 both matched to the same control outcome 4 give average paired difference \((4+2)/2=3\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How does increasing that control outcome by one change the estimate?

\begin{hint}
Track both pairs.
\end{hint}

\begin{solution}
Each contrast falls by one, so the mean falls to two. Reuse makes both differences depend on the same control noise.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rosenbaum and Rubin (1983), *The Central Role of the Propensity Score in Observational Studies for Causal Effects*, §2 on balancing and assignment.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
