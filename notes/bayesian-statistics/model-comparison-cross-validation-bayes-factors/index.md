---
layout: note-detail
breadcrumb_child_label_en: "10. Model comparison, cross-validation, and Bayes factors"
breadcrumb_child_label_fr: "10. Comparaison de modèles, validation croisée et facteurs de Bayes"
breadcrumb_child_label_zh: "10. 模型比较、交叉验证与贝叶斯因子"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/posterior-predictive-checks-model-criticism/"
note_next_url: "/notes/bayesian-statistics/monte-carlo-integration-simulation-error/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Compare prior odds and predictive evidence.
{: .note-learning-goal}

Bayesian model comparison can be based on marginal likelihood, predictive performance, or decision loss. These criteria answer different questions and should not be conflated.

### Bayes factors and posterior model odds

Bayes factors compare models through their prior predictive densities.

\begin{definition}\label{definition-bayes-factors-and-posterior-model-odds}
For models \(M_1,M_2\), the Bayes factor in favor of \(M_1\) over \(M_2\) is
\[
B_{12}=\frac{m_1(X)}{m_2(X)}.
\]
Posterior odds satisfy
\[
\frac{\Pi(M_1\mid X)}{\Pi(M_2\mid X)}
=B_{12}\frac{\Pi(M_1)}{\Pi(M_2)}.
\]
\end{definition}

\begin{proof}
Apply Bayes formula on the discrete model index. The likelihood for model \(M_j\) after integrating its parameters is precisely \(m_j(X)\).
\end{proof}

### Laplace approximation and the Occam factor

Marginal likelihood automatically penalizes unused parameter volume.

\begin{proposition}\label{proposition-laplace-approximation-and-the-occam-factor}
If a \(d\)-dimensional regular model has posterior mode \(\hat\theta\), then formally
\[
m(X)\approx p_{\hat\theta}(X)\pi(\hat\theta)(2\pi)^{d/2}\det\{-\nabla^2\log[p_\theta(X)\pi(\theta)]_{\hat\theta}\}^{-1/2}.
\]
\end{proposition}

\begin{proof}
Second-order Taylor expansion of the log integrand at \(\hat\theta\) gives a Gaussian integral. The determinant term is the local posterior volume and produces the Occam factor.
\end{proof}

### Cross-validation and predictive scoring

Cross-validation evaluates predictive accuracy under a chosen scoring rule rather than prior predictive evidence.

\begin{definition}\label{definition-cross-validation-and-predictive-scoring}
Leave-one-out expected log predictive density estimates
\[
\sum_{i=1}^n \log p(y_i\mid y_{-i})
\]
where \(p(y_i\mid y_{-i})\) is the posterior predictive density fitted without observation \(i\).
\end{definition}

\begin{remark}\label{remark-cross-validation-and-predictive-scoring}
Bayes factors are sensitive to prior mass on parameters; cross-validation is usually less sensitive to diffuse prior volume but targets predictive performance rather than posterior model probability.
\end{remark}

### Stacking and model averaging

When no model is true, averaging for prediction can be preferable to selecting one model.

\begin{proposition}\label{proposition-stacking-and-model-averaging}
Stacking chooses weights to maximize a cross-validated predictive score over convex combinations of predictive distributions.
\end{proposition}

\begin{proof}
The criterion is a concave optimization problem in the weights for logarithmic score because the log of a positive affine combination is concave. The resulting weights target predictive performance rather than posterior model probabilities.
\end{proof}

### Bayes factors and prior sensitivity

\begin{definition}\label{definition-bayes-factors-and-prior-sensitivity}
For models \(M_0,M_1\),
\[
BF_{10}
=\frac{m_1(y)}{m_0(y)}
=\frac{\int p_1(y\mid\theta_1)
\pi_1(\mathrm{d}\theta_1)}
{\int p_0(y\mid\theta_0)
\pi_0(\mathrm{d}\theta_0)}.
\]
Posterior model odds satisfy
\[
\frac{P(M_1\mid y)}{P(M_0\mid y)}
=BF_{10}\frac{P(M_1)}{P(M_0)}.
\]
\end{definition}

\begin{theorem}[regular Bayes-factor expansion]\label{theorem-regular-bayes-factor-expansion}
If model \(M_k\) has regular dimension \(d_k\), then
\[
2\log BF_{10}
=2\{\ell_1(\widehat\theta_1)-\ell_0(\widehat\theta_0)\}
-(d_1-d_0)\log n
+O_P(1),
\]
where the \(O_P(1)\) term contains prior densities and information determinants.
\end{theorem}

\begin{proof}
Apply the Laplace expansion
\[
\log m_k(y)
=\ell_k(\widehat\theta_k)
-\frac{d_k}{2}\log n+O_P(1)
\]
to each model and subtract.
\end{proof}

The \(O_P(1)\) prior term can matter greatly in finite samples, especially for weakly identified parameters. Bayes-factor robustness must be assessed by varying scientifically plausible proper priors, not by quoting only a BIC approximation.

### Jeffreys-Lindley phenomenon

\begin{example}\label{example-jeffreys-lindley-phenomenon}
Let
\[
\bar X\mid\theta\sim N(\theta,1/n).
\]
Compare \(H_0:\theta=0\) with
\(H_1:\theta\sim N(0,\tau^2)\). Then
\[
BF_{01}
=\sqrt{1+n\tau^2}
\exp\left[
-\frac{n^2\tau^2\bar X^2}
{2(1+n\tau^2)}
\right].
\]
If \(z=\sqrt n\,\bar X\) is held fixed while \(n\to\infty\), then
\[
BF_{01}\sim\sqrt n\,\tau\,e^{-z^2/2}\to\infty.
\]
Thus a fixed frequentist \(z\)-value can coexist with increasing posterior support for the point null.
\end{example}

\begin{proof}[Derivation.]
Under \(H_0\),
\(\bar X\sim N(0,1/n)\); under \(H_1\), integrating \(\theta\) gives
\(\bar X\sim N(0,\tau^2+1/n)\). Taking the ratio of these two normal densities gives the formula.
\end{proof}

### Expected log predictive density

\begin{definition}\label{definition-expected-log-predictive-density}
Leave-one-out expected log predictive density is estimated by
\[
\widehat{\operatorname{elpd}}_{\mathrm{loo}}
=\sum_{i=1}^n
\log p(y_i\mid y_{-i}),
\]
where
\[
p(y_i\mid y_{-i})
=\int p(y_i\mid\theta)
\Pi(\mathrm{d}\theta\mid y_{-i}).
\]
\end{definition}

\begin{proposition}\label{proposition-expected-log-predictive-density}
Under exchangeable sampling, the expectation of one leave-one-out term equals the expected log score of a posterior predictive distribution trained on \(n-1\) fresh observations.
\end{proposition}

\begin{proof}
By exchangeability, for each \(i\), the pair
\((Y_i,Y_{-i})\) has the same law as a fresh test observation and an independent training sample of size \(n-1\), after relabeling. Taking expectations gives the claim.
\end{proof}

### Importance approximation and Pareto diagnostics

From full posterior draws \(\theta^{(s)}\sim\Pi(\cdot\mid y)\),
\[
p(y_i\mid y_{-i})
=\left[
E_{\Pi(\cdot\mid y)}
\left\{\frac1{p(y_i\mid\theta)}\right\}
\right]^{-1}.
\]
The raw importance ratios
\[
r_i^{(s)}=\frac1{p(y_i\mid\theta^{(s)})}
\]
can have heavy tails. Pareto-smoothed importance sampling regularizes their largest values and estimates a generalized-Pareto tail shape \(k\). Large \(k\) signals that deleting observation \(i\) moves the posterior too far for stable importance reweighting; exact refitting or \(K\)-fold cross-validation is then safer.

### WAIC and effective complexity

\begin{definition}\label{definition-waic-and-effective-complexity}
The widely applicable information criterion uses
\[
\operatorname{lppd}
=\sum_i\log E_{\Pi(\cdot\mid y)}
p(y_i\mid\theta),
\]
\[
p_{\mathrm{WAIC}}
=\sum_i\operatorname{Var}_{\Pi(\cdot\mid y)}
\{\log p(y_i\mid\theta)\},
\]
and
\[
\widehat{\operatorname{elpd}}_{\mathrm{WAIC}}
=\operatorname{lppd}-p_{\mathrm{WAIC}}.
\]
\end{definition}

WAIC is asymptotically related to leave-one-out prediction, including in some singular models, but its finite-sample variance expansion can fail with influential observations. Pointwise diagnostics and LOO are usually more informative than one aggregate criterion.

### Stacking predictive distributions

\begin{theorem}\label{theorem-stacking-predictive-distributions}
Given leave-one-out predictive densities \(p_{k,-i}(y_i)\), stacking solves
\[
\widehat w
\in\arg\max_{w\in\Delta_{K-1}}
\sum_{i=1}^n
\log\left\{
\sum_{k=1}^Kw_kp_{k,-i}(y_i)
\right\}.
\]
The objective is concave in \(w\); it is strictly concave when the predictive vectors distinguish every feasible direction.
\end{theorem}

\begin{proof}
Each summand is the logarithm of a positive affine function of \(w\), hence concave. Its Hessian is a negative semidefinite rank-one matrix. Summing gives strict negativity on directions not annihilated by all predictive vectors.
\end{proof}

Posterior model probabilities estimate belief in a model index under an \(M\)-closed assumption that one listed model generated the data. Stacking chooses a predictive mixture under an \(M\)-open view in which every listed model may be wrong. These are different inferential goals, so their weights need not agree.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Two models have prior weights 0.8 and 0.2. A Bayes factor of 3 favoring the second gives posterior odds \(3/4\) for it and posterior weight \(3/7\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
A model wins on held-out log score but loses on evidence. Is that contradictory?

\begin{hint}
Identify the conditioning set.
\end{hint}

\begin{solution}
Evidence integrates the full data density over the prior. A held-out score integrates the test density over a posterior trained on the complementary sample. A diffuse prior can depress the former while training yields accurate test forecasts.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapter 7 on predictive comparisons.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
