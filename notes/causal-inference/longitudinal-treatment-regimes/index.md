---
layout: note-detail
breadcrumb_child_label_en: "18. Longitudinal treatment regimes"
breadcrumb_child_label_fr: "18. Régimes de traitement longitudinaux"
breadcrumb_child_label_zh: "18. 纵向处理策略"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/regression-discontinuity-designs/"
note_next_url: "/notes/causal-inference/sensitivity-analysis/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Multiply sequential treatment probabilities.
{: .note-learning-goal}

Longitudinal causal inference studies treatment sequences that respond to evolving covariates. Time-varying covariates can simultaneously predict future treatment, predict outcome, and be affected by prior treatment, creating treatment-confounder feedback.

### Histories and counterfactual regimes

\begin{definition}\label{definition-histories-and-counterfactual-regimes}
At time \(t\), let
\[
H_t=(\overline L_t,\overline A_{t-1})
\]
be observed history. A deterministic dynamic regime
\(d=(d_0,\ldots,d_K)\) sets
\(A_t=d_t(H_t)\). The counterfactual outcome under this regime is \(Y^d\), and its value is \(V(d)=\mathbb EY^d\).
\end{definition}

### Sequential exchangeability and positivity

\begin{definition}\label{definition-sequential-exchangeability-and-positivity}
Sequential exchangeability requires
\[
Y^d\perp\!\!\!\perp A_t\mid H_t
\]
for every compatible regime \(d\) and time \(t\). Sequential positivity requires
\[
P\{A_t=d_t(H_t)\mid H_t\}>0
\]
on histories that can occur under \(d\).
\end{definition}

Positivity is regime-specific. A deterministic regime may be unsupported even when a nearby stochastic intervention is well supported.

### Iterated conditional expectation

\begin{theorem}\label{theorem-iterated-conditional-expectation}
Define recursively
\[
Q_{K+1}=Y,\qquad
Q_t(h_t)=
\mathbb E\{Q_{t+1}(H_{t+1})\mid
H_t=h_t,A_t=d_t(h_t)\}.
\]
Under consistency, sequential exchangeability, and positivity,
\[
V(d)=\mathbb E\{Q_0(L_0)\}.
\]
\end{theorem}

\begin{proof}
At the final decision time, exchangeability and consistency identify the conditional mean of the future counterfactual under the prescribed action. Apply iterated expectation backward one time point at a time. Each recursion integrates over the covariate transition distribution generated under previous regime actions.
\end{proof}

### Inverse-probability weights for regimes

\begin{theorem}\label{theorem-inverse-probability-weights-for-regimes}
For a fixed regime \(\overline a\),
\[
\mathbb EY^{\overline a}
=
\mathbb E\left[
\frac{\mathbf1(\overline A_K=\overline a_K)Y}
{\prod_{t=0}^K
p(A_t=a_t\mid H_t)}
\right].
\]
\end{theorem}

\begin{proof}
Condition successively on
\(H_K,H_{K-1},\ldots,H_0\). At each step, the indicator divided by its conditional treatment probability integrates to one, while exchangeability and consistency identify the counterfactual continuation. The telescoping expectations yield \(\mathbb EY^{\overline a}\).
\end{proof}

### Marginal structural models

\begin{definition}\label{definition-marginal-structural-models}
A marginal structural model parameterizes
\[
\mathbb EY^{\overline a}=m(\overline a;\beta).
\]
It is fitted in a pseudo-population weighted by inverse probabilities of observed treatment histories, often stabilized by numerator probabilities with reduced conditioning sets.
\end{definition}

The model is marginal over time-varying confounders. Including those confounders as ordinary regression covariates would condition away part of prior treatment effects; weighting instead balances them across subsequent treatment choices.

### Structural nested mean models and g-estimation

A structural nested mean model parameterizes the causal contrast from “blipping down” one treatment at a time. G-estimation chooses the parameter that makes the blipped-down outcome conditionally independent of current treatment given history. This avoids modeling the full outcome distribution and is particularly useful when treatment effects are naturally expressed as sequential increments.

### Optimal dynamic regimes

\begin{theorem}\label{theorem-optimal-dynamic-regimes}
For finite horizon and binary actions, define
\[
Q_t(h,a)=
\mathbb E\{V_{t+1}(H_{t+1})\mid H_t=h,A_t=a\},
\qquad
V_t(h)=\max_aQ_t(h,a),
\]
with \(V_{K+1}=Y\). Then the optimal regime is
\[
d_t^*(h)\in\arg\max_aQ_t(h,a).
\]
\end{theorem}

\begin{proof}
Backward induction. At the final time, maximizing conditional expected outcome is optimal. Assuming \(V_{t+1}\) is the optimal continuation value, action \(a\) at time \(t\) yields conditional value \(Q_t(h,a)\); choosing its maximizer is therefore optimal from that history.
\end{proof}

This is the causal analogue of Bellman's principle. Identification requires sequential exchangeability; statistical reinforcement learning often instead relies on an environment interaction or Markov decision process assumption.

### Q-learning and nonregularity

Q-learning estimates the backward regressions and chooses the maximizing action. If two actions have equal value with positive probability, the max operator is nondifferentiable and treatment-rule parameters can be nonregular. Standard bootstrap or Wald inference may fail; margin conditions, smoothing, or value-focused inference are alternatives.

### Stochastic and incremental policies

\begin{definition}\label{definition-stochastic-and-incremental-policies}
An incremental propensity intervention with odds multiplier \(\delta>0\) sets
\[
q_\delta(1\mid h)=
\frac{\delta e(h)}
{\delta e(h)+1-e(h)}.
\]
It shifts observed treatment odds rather than assigning treatment where it was never observed.
\end{definition}

Such policies can be identified without requiring both treatment levels at every history in the same strong form as deterministic regimes, because the intervention remains absolutely continuous with respect to the observed mechanism.

### Censoring as a treatment process

Loss to follow-up can be represented by a censoring indicator at each time. Under conditional independent censoring, inverse probability of censoring weights multiply treatment weights. The product can be highly variable; separate diagnostics for treatment and censoring overlap are needed.

### Cross-fitting longitudinal scores

Longitudinal TMLE and sequentially doubly robust estimators combine backward outcome regressions with treatment/censoring mechanisms. Their remainders contain sums of products of nuisance errors at each time. Cross-fitting permits machine learning, but long horizons magnify both positivity problems and accumulated nuisance error.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A two-stage regime has conditional assignment probabilities 0.5 and 0.4 along a given compatible history. Its inverse probability factor is \(1/(0.5\cdot0.4)=5\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Add a third required action of probability 0.25.

\begin{hint}
Multiply conditional factors.
\end{hint}

\begin{solution}
The path probability factor becomes 0.05. Its inverse is 20, illustrating increasing variability along longer regimes.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hernán and Robins, *Causal Inference: What If*, Part III on time-varying treatment strategies.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
