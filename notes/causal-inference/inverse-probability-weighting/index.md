---
layout: note-detail
breadcrumb_child_label_en: "11. Inverse probability weighting"
breadcrumb_child_label_fr: "11. Pondération par probabilité inverse"
breadcrumb_child_label_zh: "11. 逆概率加权"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/front-door-adjustment/"
note_next_url: "/notes/causal-inference/outcome-regression-and-g-formula/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Compute the cost of small propensities.
{: .note-learning-goal}

Inverse-probability weighting reconstructs a target population in which treatment is independent of measured baseline covariates. Its identification is elementary; its practical quality depends on overlap, propensity estimation, normalization, and the treatment of extreme weights.

### Horvitz-Thompson representation

\begin{theorem}\label{theorem-horvitz-thompson-representation}
Under consistency, conditional exchangeability given \(X\), positivity \(0<e(X)<1\) almost surely and integrability of both potential outcomes,
\[
\tau=
\mathbb E\left[
\frac{AY}{e(X)}-
\frac{(1-A)Y}{1-e(X)}
\right].
\]
\end{theorem}

\begin{proof}
Conditional on \(X\),
\[
\mathbb E\left(\frac{AY}{e(X)}\middle|X\right)
=\mathbb E(Y\mid A=1,X)=m_1(X),
\]
and
\[
E\left[\frac{(1-A)Y}{1-e(X)}\middle|X\right]
=\frac{P(A=0\mid X)E(Y\mid A=0,X)}{1-e(X)}=m_0(X).
\]
Applying the two computations to absolute outcomes gives finite expectations by the potential-outcome assumptions. These do not imply finite variance when propensities approach the boundary. Exchangeability and consistency identify
\(\mathbb E\{m_1(X)-m_0(X)\}\) with the ATE.
\end{proof}

\begin{definition}\label{definition-horvitz-thompson-representation}
The empirical Horvitz-Thompson estimator is
\[
\widehat\tau_{\mathrm{HT}}
=\frac1n\sum_{i=1}^n
\left\{\frac{A_iY_i}{\widehat e(X_i)}
-\frac{(1-A_i)Y_i}{1-\widehat e(X_i)}\right\}.
\]
\end{definition}

### Hájek normalization

\begin{definition}\label{definition-hajek-normalization}
The normalized estimator is
\[
\widehat\tau_{\mathrm H}
=
\frac{\sum_iA_iY_i/\widehat e_i}{\sum_iA_i/\widehat e_i}
-
\frac{\sum_i(1-A_i)Y_i/(1-\widehat e_i)}
{\sum_i(1-A_i)/(1-\widehat e_i)}.
\]
\end{definition}

With known probabilities, Horvitz-Thompson is exactly unbiased while Hájek is a ratio estimator with small bias. Hájek normalization often has lower variance and is invariant to multiplicative weight errors within an arm. The distinction should be stated rather than hidden under the generic label IPW.

### The influence function with known propensity

\begin{proposition}\label{proposition-the-influence-function-with-known-propensity}
If \(e(X)\) is known, the influence function of the IPW functional is
\[
\phi_{\mathrm{IPW}}(O)=
\frac{AY}{e(X)}-\frac{(1-A)Y}{1-e(X)}-\tau.
\]
Therefore
\[
\sqrt n(\widehat\tau_{\mathrm{HT}}-\tau)
\rightsquigarrow N\{0,\mathbb E\phi_{\mathrm{IPW}}^2\}
\]
when the second moment is finite.
\end{proposition}

\begin{proof}
The estimator is the sample mean of an iid variable whose expectation is \(\tau\). The ordinary central limit theorem applies.
\end{proof}

### Variance inflation from weak overlap

\begin{proposition}\label{proposition-variance-inflation-from-weak-overlap}
Let
\(\sigma_a^2(x)=\operatorname{Var}(Y\mid A=a,X=x)\). Conditional variance of the weighted outcome contrast contains
\[
\frac{\sigma_1^2(X)}{e(X)}
+\frac{\sigma_0^2(X)}{1-e(X)}
+\text{between-covariate terms}.
\]
Thus variance diverges when outcomes remain noisy where propensity approaches zero or one.
\end{proposition}

\begin{proof}
Conditional on \(X\), only one arm contributes. For the treated term,
\[
\mathbb E\left[
\left\{\frac{A(Y-m_1)}{e}\right\}^2\middle|X\right]
=\frac{\sigma_1^2(X)}{e(X)}.
\]
The control calculation gives the second term. Applying total variance adds variation of conditional means.
\end{proof}

### Stabilized weights

\begin{definition}\label{definition-stabilized-weights}
Stabilized ATE weights are
\[
W_{\mathrm{stab}}=
\frac{AP(A=1)}{e(X)}
+\frac{(1-A)P(A=0)}{1-e(X)}.
\]
In longitudinal settings, numerator probabilities condition on a restricted treatment history while denominators condition on the full measured history.
\end{definition}

Stabilization preserves the target after appropriate normalization and can reduce weight dispersion. It cannot repair genuine nonpositivity.

### Weight truncation and its bias

\begin{proposition}\label{proposition-weight-truncation-and-its-bias}
If treated weights are clipped at
\(c\), the bias in the treated potential-outcome mean is
\[
\mathbb E\left[
\{1-c e(X)\}_+m_1(X)
\right]
\]
up to sign and any subsequent normalization convention.
\end{proposition}

\begin{proof}
Conditional on \(X\),
\[
\mathbb E[A\min\{1/e(X),c\}Y\mid X]
=e(X)\min\{1/e(X),c\}m_1(X)
=\min\{1,ce(X)\}m_1(X).
\]
Subtract \(m_1(X)\) and integrate.
\end{proof}

### Estimated propensities can improve efficiency

Even in a randomized experiment with known treatment probability, estimating a correctly specified propensity model containing prognostically useful covariates can reduce asymptotic variance by projecting the naive influence function onto the propensity-score tangent space. This is not because the estimated assignment probability is more truthful; it is a calibration effect. In finite samples, misspecification and extreme fitted scores can reverse the gain.

### Moment balance

\begin{proposition}\label{proposition-moment-balance}
If weights solve
\[
\sum_i\frac{A_i}{\widehat e_i}g(X_i)
=
\sum_i\frac{1-A_i}{1-\widehat e_i}g(X_i)
\]
for a vector of balance functions \(g\), then weighted treated and control empirical means of every linear combination of \(g\) agree.
\end{proposition}

\begin{proof}
Multiply the vector equality by an arbitrary coefficient vector. This motivates covariate-balancing propensity scores and entropy balancing, which target balance equations directly.
\end{proof}

### Uncertainty with fitted nuisance functions

A standard error that treats \(\widehat e\) as fixed can be conservative or anticonservative depending on the estimator and model. Parametric M-estimation uses the joint sandwich matrix for outcome and propensity equations. Flexible learning is better handled by orthogonal estimators and cross-fitting; plain IPW is not Neyman-orthogonal and generally requires the propensity estimator to converge faster than is available in unrestricted high dimensions.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For treatment probability 0.1 the inverse-treated weight is ten on treatment and zero otherwise. Its mean is one and second moment ten.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the variance of the corresponding inverse-control weight.

\begin{hint}
Use probability 0.9 for the control group.
\end{hint}

\begin{solution}
The second moment is \(1/0.9\) and the mean one. The variance is \(1/9\), much smaller than nine for treatment.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hernán and Robins, *Causal Inference: What If*, Chapters 12–13 on weighted estimation and standardization.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
