---
layout: note-detail
breadcrumb_child_label_en: "16. Difference-in-differences"
breadcrumb_child_label_fr: "16. Différences de différences"
breadcrumb_child_label_zh: "16. 双重差分"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/instrumental-variables/"
note_next_url: "/notes/causal-inference/regression-discontinuity-designs/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Construct the untreated trend counterfactual.
{: .note-learning-goal}

Difference-in-differences identifies treatment effects from changes over time, using untreated units to estimate the counterfactual trend of treated units. Its key assumption concerns trends in untreated potential outcomes, not equality of outcome levels.

### Two groups and two periods

\begin{definition}\label{definition-two-groups-and-two-periods}
Let \(G\in\{0,1\}\) indicate the treated group and \(t\in\{0,1\}\) the period. Treatment occurs only when \(G=t=1\). Write \(Y_t(1)\) and \(Y_t(0)\) for period-\(t\) potential outcomes. The target is
\[
\operatorname{ATT}
=\mathbb E\{Y_1(1)-Y_1(0)\mid G=1\}.
\]
\end{definition}

### Parallel trends

\begin{definition}\label{definition-parallel-trends}
Unconditional parallel trends is
\[
\mathbb E\{Y_1(0)-Y_0(0)\mid G=1\}
=
\mathbb E\{Y_1(0)-Y_0(0)\mid G=0\}.
\]
\end{definition}

\begin{theorem}\label{theorem-parallel-trends}
Under consistency, no anticipation, and parallel trends,
\[
\operatorname{ATT}
=
[\mathbb E(Y_1\mid G=1)-\mathbb E(Y_0\mid G=1)]
-
[\mathbb E(Y_1\mid G=0)-\mathbb E(Y_0\mid G=0)].
\]
\end{theorem}

\begin{proof}
No anticipation and consistency identify treated-group baseline outcomes with \(Y_0(0)\), control outcomes with \(Y_t(0)\), and treated post outcomes with \(Y_1(1)\). Subtract the control trend from the treated change and replace the treated group's missing untreated trend by the parallel control trend. The remaining contrast is \(\mathbb E\{Y_1(1)-Y_1(0)\mid G=1\}\).
\end{proof}

### Regression representation

\begin{proposition}\label{proposition-regression-representation}
In the saturated two-by-two regression
\[
Y_{it}=\alpha+\gamma G_i+\lambda\,\mathbf1(t=1)
+\tau G_i\mathbf1(t=1)+\varepsilon_{it},
\]
the OLS coefficient \(\widehat\tau\) equals the sample difference-in-differences contrast.
\end{proposition}

\begin{proof}
A saturated model reproduces the four cell means. Solving for the interaction coefficient gives
\(\overline Y_{11}-\overline Y_{10}-
\overline Y_{01}+\overline Y_{00}\).
\end{proof}

### Conditional parallel trends

\begin{definition}\label{definition-conditional-parallel-trends}
Conditional parallel trends requires
\[
\mathbb E\{Y_1(0)-Y_0(0)\mid G=1,X\}
=
\mathbb E\{Y_1(0)-Y_0(0)\mid G=0,X\}.
\]
\end{definition}

\begin{theorem}\label{theorem-conditional-parallel-trends}
Under conditional parallel trends and group overlap,
\[
\operatorname{ATT}
=
\mathbb E\left[
\Delta Y-
\mathbb E(\Delta Y\mid G=0,X)
\,\middle|\,G=1\right],
\quad \Delta Y=Y_1-Y_0.
\]
\end{theorem}

\begin{proof}
Conditional on \(X\), subtract the control group's observed untreated trend from the treated group's observed change. Conditional parallel trends replaces the missing treated untreated trend. Average over the treated covariate distribution.
\end{proof}

### Event studies

With multiple periods and a common treatment date, an event-study regression estimates coefficients at leads and lags relative to treatment. Pretreatment lead estimates diagnose certain deviations from parallel trends, but failure to reject zero leads does not prove the assumption: tests may have low power, and violations can occur only after treatment.

### Staggered adoption and heterogeneous effects

\begin{definition}\label{definition-staggered-adoption-and-heterogeneous-effects}
Let \(G_i=g\) denote first treatment time. The cohort-time effect is
\[
\operatorname{ATT}(g,t)
=\mathbb E\{Y_t(1)-Y_t(0)\mid G=g\},
\qquad t\ge g.
\]
\end{definition}

Two-way fixed-effects regressions with staggered adoption can compare already-treated units with newly treated units. With heterogeneous or dynamic effects, the coefficient is a nontransparent weighted average that may include negative weights.

\begin{proposition}\label{proposition-staggered-adoption-and-heterogeneous-effects}
Under homogeneous treatment effects and a correctly specified additive untreated outcome model, the two-way fixed-effects coefficient recovers the common effect. Under heterogeneous \(\operatorname{ATT}(g,t)\), it generally does not equal a convex average of them.
\end{proposition}

\begin{proof}
In a balanced panel let \(D\) be the treatment indicator and \(\widetilde D\) its residual after projecting onto unit and time effects. Assume the untreated conditional mean is additive in those effects, untreated errors are orthogonal to \(\widetilde D\) in expectation, and \(\sum\widetilde D^2>0\). Frisch–Waugh–Lovell and \(\sum\widetilde D D=\sum\widetilde D^2\) give the population coefficient conditional on the design as
\[
\frac{\sum_{i,t:D_{it}=1}\widetilde D_{it}\tau_{it}}{\sum_{i,t}\widetilde D_{it}^2}.
\]
The weights sum to one, giving the common effect under homogeneity. For equal-size cohorts with treatment histories \((0,1,1)\) and \((0,0,1)\), subtract row and column means and add the grand mean \(1/2\). The first cohort's last residual is \(1-2/3-1+1/2=-1/6\). If only that cell has a positive effect and all others have zero effect, the coefficient is negative. It lies outside the range of the effects.
\end{proof}

### Group-time estimators

Modern staggered-adoption methods identify each \(\operatorname{ATT}(g,t)\) using not-yet-treated or never-treated controls under a cohort-specific parallel-trends assumption, then aggregate with explicit nonnegative population weights. This preserves the estimand under effect heterogeneity.

### Anticipation and treatment reversals

If units change behavior before recorded treatment, leads are themselves affected and cannot serve as untreated baselines. One must define an anticipation window or redefine treatment timing. Reversible or intermittent treatment requires methods for treatment histories rather than irreversible-adoption DiD.

### Serial correlation and clustering

Outcomes and treatment are correlated within units and often within assignment clusters. Standard errors should reflect the level at which treatment shocks vary. With few clusters, ordinary cluster-robust asymptotics can be poor; randomization inference, wild cluster bootstrap, or small-sample corrections may be needed.

### Sensitivity to differential trends

\begin{proposition}\label{proposition-sensitivity-to-differential-trends}
If the treated group's untreated trend differs from the control trend by \(\delta\), then the DiD estimand equals
\[
\operatorname{ATT}+\delta.
\]
\end{proposition}

\begin{proof}
Repeat the identification algebra without imposing equality of trends. The unmatched trend difference remains additively in the contrast.
\end{proof}

This direct bias formula motivates sensitivity analyses that bound post-treatment trend deviations using pretreatment curvature or domain-specific limits rather than treating parallel trends as binary.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Treated means rise from 4 to 10 and controls from 3 to 5. Under parallel untreated trends the treated counterfactual is six, giving effect four.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Suppose the untreated treated-group trend would exceed the control trend by one. Recompute.

\begin{hint}
Add the trend violation to the counterfactual.
\end{hint}

\begin{solution}
The counterfactual becomes seven, reducing the effect to three. The original estimate overstates it by one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Callaway and Sant’Anna (2021), *Difference-in-Differences with Multiple Time Periods*. Compare the two-period contrast with group-specific comparisons.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
