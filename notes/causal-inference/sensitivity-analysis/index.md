---
layout: note-detail
breadcrumb_child_label_en: "19. Sensitivity analysis"
breadcrumb_child_label_fr: "19. Analyse de sensibilité"
breadcrumb_child_label_zh: "19. 敏感性分析"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/longitudinal-treatment-regimes/"
note_next_url: "/notes/causal-inference/transportability-and-external-validity/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Calculate a confounding bias threshold.
{: .note-learning-goal}

Sensitivity analysis quantifies how causal conclusions change when an identifying assumption is relaxed. It should parameterize a scientifically interpretable departure, derive its effect on the estimand, and report the range required to alter the conclusion.

### Bias from an omitted binary confounder

\begin{proposition}\label{proposition-bias-from-an-omitted-binary-confounder}
In a linear outcome model
\[
Y=\tau A+\gamma U+\varepsilon,
\]
the unadjusted mean difference equals
\[
\mathbb E(Y\mid A=1)-\mathbb E(Y\mid A=0)
=
\tau+\gamma\{
\mathbb E(U\mid A=1)-\mathbb E(U\mid A=0)\}.
\]
\end{proposition}

\begin{proof}
Take conditional expectations in each treatment group and subtract. The second term is the product of the confounder-outcome effect and treatment-group imbalance.
\end{proof}

This simple product decomposition motivates benchmark analyses: compare the strength an omitted confounder would need with the observed strength of important measured covariates.

### Rosenbaum's hidden-bias model

\begin{definition}\label{definition-rosenbaum-s-hidden-bias-model}
Within a matched set of units with identical observed covariates, treatment odds satisfy
\[
\frac1\Gamma\le
\frac{\pi_i(1-\pi_j)}{\pi_j(1-\pi_i)}
\le\Gamma.
\]
\(\Gamma=1\) is randomized assignment within sets; larger \(\Gamma\) permits an unmeasured factor to tilt treatment odds.
\end{definition}

For each \(\Gamma\), worst-case assignment probabilities yield upper and lower randomization-inference \(p\)-values or confidence bounds. The sensitivity value is the smallest \(\Gamma\) at which the conclusion changes.

### The E-value

\begin{definition}\label{definition-the-e-value}
For an observed risk ratio
\(RR\ge1\), the E-value is
\[
E=RR+\sqrt{RR(RR-1)}.
\]
It is the minimum strength, on the risk-ratio scale, that an unmeasured confounder would need with both treatment and outcome, conditional on measured covariates, to explain away the association under the bounding model.
\end{definition}

The E-value is a summary bound, not a universal measure of robustness. It depends on scale and assumptions and does not address selection bias, measurement error, or violations of consistency.

### Partial \(R^2\) sensitivity in linear regression

\begin{proposition}\label{proposition-partial-r-2-sensitivity-in-linear-regression}
Let
\(R^2_{A\sim U\mid X}\) measure residual association between treatment and omitted confounder, and
\(R^2_{Y\sim U\mid A,X}\) its residual outcome association. For one omitted scalar in a full-rank ordinary least squares regression, the absolute coefficient change relative to the conventional homoscedastic standard error in the reduced fit is determined by these two partial \(R^2\) values and the residual degrees of freedom.
\end{proposition}

\begin{proof}
Residualize \(A,U,Y\) against \(X\), including an intercept, to obtain \(a,u,y\). Write \(u_\perp,y_\perp\) for their residuals after additionally removing \(a\). Put \(r_A^2=(a^\top u)^2/(\|a\|^2\|u\|^2)\) and \(r_Y^2=(u_\perp^\top y_\perp)^2/(\|u_\perp\|^2\|y_\perp\|^2)\), assuming nonzero denominators. The full coefficient of \(U\) is \(b=u_\perp^\top y_\perp/\|u_\perp\|^2\). Projecting the full regression back onto \(a\) shows that the reduced minus full treatment coefficient is \(b(a^\top u)/\|a\|^2\).

The reduced squared standard error is \(\|y_\perp\|^2/(\nu\|a\|^2)\) with residual degrees of freedom \(\nu>0\). Divide the squared change by it, substitute the two partial correlations and use \(\|u_\perp\|^2=\|u\|^2(1-r_A^2)\). The result is \(\nu r_Y^2r_A^2/(1-r_A^2)\). Its square root gives the magnitude. The partial squares do not determine the sign or a robust standard error.
\end{proof}

### Negative controls

\begin{definition}\label{definition-negative-controls}
A negative-control outcome is known not to be caused by treatment but shares confounding pathways. A negative-control exposure does not cause the primary outcome but shares confounders with treatment.
\end{definition}

An association with a negative control can falsify the no-unmeasured-confounding model. Under stronger completeness and proxy assumptions, paired negative controls can identify confounding bridges and correct bias. Failure to detect an association does not prove absence of confounding.

### Selection-bias functions

\begin{definition}\label{definition-selection-bias-functions}
For each \(a\), a selection-bias function can be written
\[
\delta_a(x)=
\mathbb E\{Y(a)\mid A=1,X=x\}-
\mathbb E\{Y(a)\mid A=0,X=x\}.
\]
Exchangeability sets \(\delta_a(x)=0\). Specifying plausible nonzero functions yields adjusted causal means through the observed and counterfactual group decomposition.
\end{definition}

### Marginal sensitivity models

\begin{definition}\label{definition-marginal-sensitivity-models}
Let
\(e(X,U)=P(A=1\mid X,U)\). A marginal sensitivity model bounds
\[
\frac1\Lambda\le
\frac{e(X,U)/(1-e(X,U))}
{e(X)/(1-e(X))}
\le\Lambda.
\]
It limits how much an unmeasured confounder can shift treatment odds beyond the observed propensity.
\end{definition}

Optimization over admissible latent weights yields sharp or conservative bounds on treatment effects. The worst-case confounding allocation often upweights outcomes in an extremal order, turning the bound into a tractable linear or convex program.

### Violations of parallel trends

For difference-in-differences, let the treated untreated trend differ from the control trend by \(\delta_t\). The observed DiD equals the effect plus \(\delta_t\). Restrictions on post-treatment \(\delta_t\) based on the magnitude or smoothness of pretreatment deviations produce honest sensitivity intervals rather than a binary pretrend test.

### Instrument exclusion violations

If an instrument has direct effect \(\delta\) on outcome, the Wald estimand is biased by \(\delta/\Delta_A\) under a binary normalized instrument, where \(\Delta_A\) is the first-stage jump. This makes exclusion sensitivity especially important for weak instruments.

### Positivity sensitivity

Trimming and weight truncation are often described as robustness procedures, but they combine a variance intervention with either estimand change or bias. Report estimates across explicit overlap targets or truncation thresholds, together with effective sample size and covariate coverage.

### Tipping points and calibration

A useful sensitivity analysis reports not only a curve over abstract parameters but a tipping point: the smallest violation that changes a decision or interval conclusion. Calibrate this value against measured covariates, known institutional mechanisms, or external studies. Implausibility should be argued substantively, not inferred from a large numerical parameter alone.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Under an additive model a binary omitted factor with outcome effect four and prevalence imbalance 0.2 contributes bias 0.8. Subtracting it from estimate 1.5 leaves 0.7.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What imbalance would explain the full estimate?

\begin{hint}
Equate bias and observed contrast.
\end{hint}

\begin{solution}
Solve \(4d=1.5\) to obtain \(d=0.375\). This threshold depends on the specified additive model.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cinelli and Hazlett (2020), *Making Sense of Sensitivity: Extending Omitted Variable Bias*. Compare bias parameters with a simple additive model.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
