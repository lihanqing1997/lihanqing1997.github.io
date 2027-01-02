---
layout: note-detail
breadcrumb_child_label_en: "1. Potential outcomes"
breadcrumb_child_label_fr: "1. Résultats potentiels"
breadcrumb_child_label_zh: "1. 潜在结果"
note_back_url: "/notes/causal-inference/"
note_next_url: "/notes/causal-inference/consistency-exchangeability-and-positivity/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Separate observed and potential outcomes.
{: .note-learning-goal}

Causal inference begins by defining outcomes under interventions before asking whether they can be learned from observed data. Potential outcomes separate the scientific contrast, the assumptions that identify it, and the statistical procedure used to estimate it.

### Units, treatments, and counterfactual outcomes

\begin{definition}\label{definition-units-treatments-and-counterfactual-outcomes}
For a binary treatment
\(A\in\{0,1\}\), the potential outcome \(Y(a)\) is the outcome that would be observed for the same unit under intervention \(A=a\). The individual treatment effect is
\[
\tau=Y(1)-Y(0).
\]
The observed data for one unit are \(O=(X,A,Y)\), where \(X\) is measured before treatment.
\end{definition}

Potential outcomes are random variables on a superpopulation probability space. In a finite-population analysis, the \(Y_i(a)\) may instead be treated as fixed attributes of the sampled units and randomness comes solely from treatment assignment.

### Consistency and the observation equation

\begin{definition}\label{definition-consistency-and-the-observation-equation}
Consistency asserts
\[
A=a\quad\Longrightarrow\quad Y=Y(a).
\]
For binary treatment this is equivalent to
\[
Y=AY(1)+(1-A)Y(0).
\]
\end{definition}

\begin{remark}\label{remark-consistency-and-the-observation-equation}
Consistency contains two substantive requirements: the intervention \(a\) must be sufficiently well defined, and one unit's treatment must not alter another unit's outcome. The latter is often separated as the no-interference part of SUTVA. Versions, spillovers, and network effects require potential outcomes indexed by a richer exposure vector.
\end{remark}

### Causal estimands

\begin{definition}\label{definition-causal-estimands}
Important contrasts include
\[
\begin{aligned}
\operatorname{ATE}&=\mathbb E\{Y(1)-Y(0)\},\\
\operatorname{ATT}&=\mathbb E\{Y(1)-Y(0)\mid A=1\},\\
\operatorname{CATE}(x)&=\mathbb E\{Y(1)-Y(0)\mid X=x\},\\
\operatorname{QTE}_\tau&=
F_{Y(1)}^{-1}(\tau)-F_{Y(0)}^{-1}(\tau).
\end{aligned}
\]
The probability of benefit is
\(P\{Y(1)>Y(0)\}\), a functional of the joint law of the two potential outcomes.
\end{definition}

The marginal laws of \(Y(1)\) and \(Y(0)\) identify the ATE and marginal quantile effect. They do not identify the distribution of the individual effect, because that depends on the unobserved coupling between \(Y(1)\) and \(Y(0)\).

\begin{proposition}\label{proposition-causal-estimands}
Knowing both marginal distributions
\(F_1,F_0\) does not generally identify
\(P\{Y(1)>Y(0)\}\) or
\(\operatorname{Var}\{Y(1)-Y(0)\}\).
\end{proposition}

\begin{proof}
Let both marginals be
\(\operatorname{Bernoulli}(1/2)\). Under the comonotone coupling
\(Y(1)=Y(0)\), the probability of benefit and effect variance are zero. Under the countermonotone coupling \(Y(1)=1-Y(0)\), the probability of benefit is \(1/2\) and the effect variance is one. The observed marginals agree in the two constructions.
\end{proof}

### The fundamental missing-data structure

\begin{proposition}\label{proposition-the-fundamental-missing-data-structure}
Consistency alone does not identify
\(\mathbb EY(1)\) from the observed law of \((A,Y)\).
\end{proposition}

\begin{proof}
Take \(P(A=1)=1/2\) and \(Y(0)=0\) always. Under the first law let \(Y(1)=0\) always. Under the second let \(Y(1)=1-A\). Both laws satisfy consistency with observed \(Y=AY(1)+(1-A)Y(0)=0\). Thus the observed pair has exactly the same distribution under both laws, while \(\mathbb E Y(1)\) is zero under the first and \(1/2\) under the second. This suffices to disprove identification in the model with consistency alone.
\end{proof}

### Randomization identifies marginal means

\begin{theorem}\label{theorem-randomization-identifies-marginal-means}
If
\(A\perp\!\!\!\perp\{Y(0),Y(1)\}\), consistency holds, and
\(0<P(A=1)<1\), then
\[
\mathbb EY(a)=\mathbb E(Y\mid A=a),\qquad a=0,1,
\]
and therefore
\[
\operatorname{ATE}=
\mathbb E(Y\mid A=1)-\mathbb E(Y\mid A=0).
\]
\end{theorem}

\begin{proof}
Independence gives
\(\mathbb EY(a)=\mathbb E\{Y(a)\mid A=a\}\). Consistency replaces
\(Y(a)\) by \(Y\) on the event \(A=a\). Subtract the two identified means.
\end{proof}

### Finite-population randomization

\begin{theorem}\label{theorem-finite-population-randomization}
For \(N\) fixed units, assign exactly
\(n_1\) to treatment uniformly among all such assignments and let
\(n_0=N-n_1\). The difference in sample means
\[
\widehat\tau=\overline Y_1^{\mathrm{obs}}-
\overline Y_0^{\mathrm{obs}}
\]
is unbiased for
\(\tau_N=N^{-1}\sum_i\{Y_i(1)-Y_i(0)\}\), with variance
\[
\operatorname{Var}(\widehat\tau)
=\frac{S_1^2}{n_1}+\frac{S_0^2}{n_0}
-\frac{S_\tau^2}{N},
\]
where \(S_a^2\) and \(S_\tau^2\) are finite-population variances.
\end{theorem}

\begin{proof}
Assume both arms are nonempty. Let \(A_i\) indicate treatment and \(p=n_1/N\). Under complete randomization, \(E A_i=p\) and \(E(A_iA_j)=n_1(n_1-1)/(N(N-1))\) for distinct \(i,j\), by drawing two labels without replacement. Thus \(\operatorname{Var}(A_i)=p(1-p)\) and \(\operatorname{Cov}(A_i,A_j)=-p(1-p)/(N-1)\). Using \(E(1-A_i)=1-p\) as well proves unbiasedness for both arm means.

Put \(u_i=Y_i(1)-\overline Y(1)\), \(v_i=Y_i(0)-\overline Y(0)\) using population means. The centered estimator is \(\sum_i A_i b_i\) with \(b_i=u_i/n_1+v_i/n_0\), since \(\sum_i v_i=0\). Also \(\sum_i b_i=0\), so \(\sum_{i\ne j}b_i b_j=-\sum_i b_i^2\). Substituting the covariances gives
\[
\operatorname{Var}(\widehat\tau)
=\frac{n_1 n_0}{N(N-1)}\sum_i b_i^2
=\frac{n_0 S_1^2}{N n_1}+\frac{n_1 S_0^2}{N n_0}+\frac{2S_{10}}{N},
\]
where \(S_{10}=\sum_i u_i v_i/(N-1)\) and the variances use the same denominator. Using \(n_1+n_0=N\) and \(S_\tau^2=S_1^2+S_0^2-2S_{10}\) gives the formula.
\end{proof}

The unobservable \(S_\tau^2\) prevents exact variance estimation without assumptions on effect heterogeneity. Dropping the subtracted term gives an upper bound. When both arms contain at least two units, substituting their unbiased sample variances gives the Neyman estimator, conservative in expectation.

### Multiple treatments and dose-response curves

\begin{definition}\label{definition-multiple-treatments-and-dose-response-curves}
For treatment
\(A\in\mathcal A\), define the dose-response function
\[
\mu(a)=\mathbb EY(a).
\]
For continuous \(A\), point interventions can be statistically delicate because \(P(A=a)=0\); identification uses conditional densities and positivity in neighborhoods, while stable estimands may average \(\mu(a)\) over a stochastic intervention.
\end{definition}

### Interference and exposure mappings

\begin{definition}\label{definition-interference-and-exposure-mappings}
With \(N\) interacting units, the unrestricted outcome is \(Y_i(\mathbf a)\), indexed by the full assignment vector. An exposure mapping \(g_i(\mathbf a)\) posits
\[
Y_i(\mathbf a)=Y_i\{a_i,g_i(\mathbf a)\}.
\]
Direct and spillover effects compare potential outcomes while changing different components of this exposure.
\end{definition}

This is not a minor notation change: ordinary consistency and propensity-score arguments fail if one suppresses interference that is present. The estimand must be indexed by the intervention actually contemplated.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \((Y(0),Y(1))=(2,5)\) a treated unit reveals five under consistency. Its causal effect is three, which the observed outcome alone cannot identify.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Construct a different effect giving the same observation.

\begin{hint}
Keep \(Y(1)\) fixed.
\end{hint}

\begin{solution}
Take \((6,5)\). The observed treated outcome remains five but the effect becomes \(-1\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hernán and Robins, *Causal Inference: What If*, Chapters 1–3 on counterfactuals, randomized experiments and observational studies.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
