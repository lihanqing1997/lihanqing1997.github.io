---
layout: note-detail
breadcrumb_child_label_en: "4. Propensity scores"
breadcrumb_child_label_fr: "4. Scores de propension"
breadcrumb_child_label_zh: "4. 倾向得分"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/average-treatment-effects/"
note_next_url: "/notes/causal-inference/matching-and-stratification/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Compute balance at a fixed propensity.
{: .note-learning-goal}

The propensity score compresses a potentially high-dimensional treatment mechanism into a scalar balancing score. Its role is identification and design; it is not itself a causal effect model.

### Balancing scores

\begin{definition}\label{definition-balancing-scores}
A function \(b(X)\) is a
balancing score if
\[
A\perp\!\!\!\perp X\mid b(X).
\]
The propensity score is
\[
e(X)=P(A=1\mid X).
\]
\end{definition}

\begin{theorem}\label{theorem-balancing-scores}
The propensity score is a balancing score:
\[
A\perp\!\!\!\perp X\mid e(X).
\]
\end{theorem}

\begin{proof}
For any \(x\) with
\(e(x)=t\),
\[
P(A=1\mid X=x,e(X)=t)=e(x)=t.
\]
On the other hand, iterated expectation gives
\(P(A=1\mid e(X)=t)=\mathbb E\{e(X)\mid e(X)=t\}=t\).
Thus the conditional treatment law does not depend on \(X\) once \(e(X)\) is fixed.
\end{proof}

### Coarsest balancing score

\begin{proposition}\label{proposition-coarsest-balancing-score}
If \(b(X)\) is any balancing score, then
\(e(X)\) is measurable with respect to \(b(X)\):
\[
e(X)=P(A=1\mid b(X)).
\]
\end{proposition}

\begin{proof}
Balancing gives
\(P(A=1\mid X,b(X))=P(A=1\mid b(X))\). Because \(b(X)\) is a function of \(X\), the left side is \(P(A=1\mid X)=e(X)\).
\end{proof}

### Exchangeability given the score

\begin{theorem}\label{theorem-exchangeability-given-the-score}
If
\(\{Y(0),Y(1)\}\perp\!\!\!\perp A\mid X\), then
\[
\{Y(0),Y(1)\}\perp\!\!\!\perp A\mid e(X).
\]
\end{theorem}

\begin{proof}
This is the balancing-score theorem. Integrate the conditional potential-outcome law over
\(X\mid A,e(X)\). Exchangeability removes \(A\) from the potential-outcome factor, and balancing removes it from the distribution of \(X\).
\end{proof}

### Propensity-score weighting creates a pseudo-population

\begin{proposition}\label{proposition-propensity-score-weighting-creates-a-pseudo-population}
Define the ATE weight
\[
W=\frac{A}{e(X)}+\frac{1-A}{1-e(X)}.
\]
Under the weighted law,
\[
P_W(X\in B\mid A=1)=P_W(X\in B\mid A=0)=P_X(B).
\]
\end{proposition}

\begin{proof}
For treatment,
\[
\mathbb E\left[\frac{A}{e(X)}\mathbf1(X\in B)\right]
=P_X(B),
\qquad
\mathbb E\left[\frac{A}{e(X)}\right]=1.
\]
Normalize to obtain the treated weighted distribution. The control calculation is identical.
\end{proof}

### Targets encoded by different weights

\begin{definition}\label{definition-targets-encoded-by-different-weights}
For a nonnegative target function
\(h(X)\), balancing weights take
\[
W_h(A,X)=h(X)
\left\{\frac{A}{e(X)}+
\frac{1-A}{1-e(X)}\right\}.
\]
They target the covariate density proportional to \(h(x)p_X(x)\).
\end{definition}

\begin{example}[Examples]\label{example-examples}
\(h(x)=1\) targets the ATE population.
\(h(x)=e(x)\) targets the treated population.
\(h(x)=e(x)\{1-e(x)\}\) gives overlap weights:
treated units receive \(1-e(X)\), controls receive \(e(X)\), and the target emphasizes equipoise.
\end{example}

### Estimation of the score

Logistic regression estimates \(e(x)\) by modeling treatment assignment. Flexible machine learning can reduce model misspecification, but predictive accuracy alone is not the target. A propensity model should support covariate balance, overlap, and stable weights in the population relevant to the estimand.

\begin{proposition}\label{proposition-estimation-of-the-score}
If a fitted score
\(\widehat e(X)\) equals the true propensity score, then for every integrable function \(g(X)\),
\[
\mathbb E\left[\frac{A}{\widehat e(X)}g(X)\right]
=
\mathbb Eg(X)
=
\mathbb E\left[\frac{1-A}{1-\widehat e(X)}g(X)\right].
\]
\end{proposition}

\begin{proof}
Condition on \(X\) and use
\(\mathbb E(A\mid X)=e(X)=\widehat e(X)\).
\end{proof}

Empirical imbalance after weighting estimates violations of these moment equations. Balance on measured functions is necessary for a fitted weighting design to mimic its target, but it cannot reveal unmeasured confounding.

### Extreme weights and effective sample size

\begin{definition}\label{definition-extreme-weights-and-effective-sample-size}
For nonnegative weights \(w_i\), the Kish effective sample size is
\[
n_{\mathrm{eff}}=
\frac{(\sum_iw_i)^2}{\sum_iw_i^2}.
\]
\end{definition}

\begin{proposition}\label{proposition-extreme-weights-and-effective-sample-size}
\(1\le n_{\mathrm{eff}}\le n\), with equality \(n_{\mathrm{eff}}=n\) exactly when all nonzero weights are equal.
\end{proposition}

\begin{proof}
Cauchy-Schwarz gives
\((\sum_iw_i)^2\le n\sum_iw_i^2\). The lower bound follows from
\((\sum_iw_i)^2\ge\sum_iw_i^2\). Equality conditions are standard.
\end{proof}

### Trimming changes the estimand

Restricting analysis to \(\{\alpha\le\widehat e(X)\le1-\alpha\}\) can stabilize estimation, but it targets an overlap subpopulation rather than the original ATE population. This is scientifically legitimate when stated explicitly. Silently trimming and retaining the label “ATE” confuses design with estimand.

### Propensity score versus prognostic score

\begin{definition}\label{definition-propensity-score-versus-prognostic-score}
A prognostic score
\(q(X)\) satisfies \(Y(0)\perp\!\!\!\perp X\mid q(X)\); for example,
\(q(X)=\mathbb E\{Y(0)\mid X\}\) under suitable conditions. The propensity score balances treatment assignment; a prognostic score balances outcome risk. Combining both can improve precision and robustness, but they solve different reductions.
\end{definition}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Two equally common strata have treatment probabilities 0.2 and 0.8. Among treated people the second stratum has mass \(0.4/(0.1+0.4)=0.8\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find its share among controls.

\begin{hint}
Use the complement propensities.
\end{hint}

\begin{solution}
The two control masses are 0.4 and 0.1. The second stratum accounts for \(0.1/0.5=0.2\), showing strong imbalance.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rosenbaum and Rubin (1983), *The Central Role of the Propensity Score in Observational Studies for Causal Effects*, §2 on balancing and assignment.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
