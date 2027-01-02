---
layout: note-detail
breadcrumb_child_label_en: "14. Misspecification and robust covariance"
breadcrumb_child_label_fr: "14. Mauvaise spécification et covariance robuste"
breadcrumb_child_label_zh: "14. 模型误设与稳健协方差"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/linear-and-generalized-linear-models/"
note_next_url: "/notes/statistical-inference/robust-inference/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Compute the effect of heteroscedasticity on a slope.
{: .note-learning-goal}

A working model can be useful without being literally true. Misspecification theory identifies the population functional estimated by a likelihood or estimating equation and derives uncertainty for that functional under the actual law. A robust covariance estimator repairs variance calibration; it does not make a scientifically inappropriate target meaningful.

### Kullback-Leibler projection

\begin{definition}\label{definition-kullback-leibler-projection}
Let \(P_0\) be the true law and \(\{P_\theta:\theta\in\Theta\}\) a dominated working model. A pseudo-true parameter is
\[
\theta^\star\in\arg\max_{\theta\in\Theta}
P_0\ell_\theta
=\arg\min_{\theta\in\Theta}
\operatorname{KL}(P_0\|P_\theta),
\]
whenever these quantities are finite.
\end{definition}

\begin{proposition}[Population score equation]\label{proposition-population-score-equation}
If \(\theta^\star\) is an interior differentiability point and differentiation can pass through \(P_0\), then
\[
P_0s_{\theta^\star}=0.
\]
This centering is with respect to \(P_0\), although \(s_{\theta^\star}\) was constructed from the working model.
\end{proposition}

\begin{proof}
The differentiable map \(\theta\mapsto P_0\ell_\theta\) has an interior maximum at \(\theta^\star\), so its gradient vanishes:
\[
0=\nabla_\theta P_0\ell_\theta|_{\theta^\star}
=P_0s_{\theta^\star}.
\]
\end{proof}

### Misspecified likelihood limit

\begin{theorem}[Quasi-MLE theorem]\label{theorem-quasi-mle-theorem}
Suppose \(\hat\theta_n\to_p\theta^\star\), the empirical score admits a uniform first-order expansion, and
\[
A=-P_0\nabla_\theta s_{\theta^\star}
\quad\text{is nonsingular},\qquad
B=P_0(s_{\theta^\star}s_{\theta^\star}^\top)\lt\infty.
\]
Then
\[
\sqrt n(\hat\theta_n-\theta^\star)
=A^{-1}\frac1{\sqrt n}\sum_{i=1}^n
s_{\theta^\star}(X_i)+o_p(1)
\rightsquigarrow
N(0,A^{-1}BA^{-\top}).
\]
\end{theorem}

\begin{proof}
Taylor-expand the empirical score:
\[
0=P_ns_{\hat\theta_n}
=P_ns_{\theta^\star}
+P_0\nabla s_{\theta^\star}
(\hat\theta_n-\theta^\star)
+o_p(n^{-1/2}).
\]
The population score is zero, so
\[
\sqrt nP_ns_{\theta^\star}
=\frac1{\sqrt n}\sum_{i=1}^ns_{\theta^\star}(X_i)
\rightsquigarrow N(0,B).
\]
Solving the expansion and applying Slutsky gives the result.
\end{proof}

Under correct specification, the information identity gives \(A=B=I(\theta_0)\), and the covariance reduces to \(I^{-1}\). Under misspecification, curvature \(A\) and score variability \(B\) answer different questions and must remain separate.

### Estimating the sandwich

\begin{proposition}[Plug-in sandwich covariance]\label{proposition-plug-in-sandwich-covariance}
Define
\[
\hat A=-P_n\nabla_\theta s_{\hat\theta_n},
\qquad
\hat B=P_n(s_{\hat\theta_n}s_{\hat\theta_n}^\top).
\]
If \(\hat A\to_pA\) and \(\hat B\to_pB\), then
\[
\widehat{\operatorname{Var}}(\hat\theta_n)
=\frac1n\hat A^{-1}\hat B\hat A^{-\top}
\]
is consistent for the asymptotic covariance divided by \(n\).
\end{proposition}

\begin{proof}
Matrix inversion and multiplication are continuous at nonsingular \(A\). The continuous mapping theorem gives
\[
\hat A^{-1}\hat B\hat A^{-\top}
\to_pA^{-1}BA^{-\top}.
\]
\end{proof}

### Heteroskedastic linear regression

Let \(Y_i=X_i^\top\beta^\star+\varepsilon_i\), where \(X_i\in\mathbb R^p\) and
\[
\mathbb E(X_i\varepsilon_i)=0,
\]
but \(\mathbb E(\varepsilon_i^2\mid X_i)\) need not be constant. The OLS normal equation is
\[
P_n\{X(Y-X^\top\hat\beta)\}=0.
\]
Thus
\[
A=\mathbb E(XX^\top),\qquad
B=\mathbb E(XX^\top\varepsilon^2),
\]
and
\[
\sqrt n(\hat\beta-\beta^\star)
\rightsquigarrow
N(0,A^{-1}BA^{-1}).
\]

\begin{proof}[Derivation.]
The exact identity
\[
\hat\beta-\beta^\star
=\left(\frac1n\sum_iX_iX_i^\top\right)^{-1}
\frac1n\sum_iX_i\varepsilon_i
\]
reduces the result to a law of large numbers for the Gram matrix and a multivariate central limit theorem for \(X_i\varepsilon_i\).
\end{proof}

Writing \(X\) for the design matrix and \(\hat e_i=Y_i-X_i^\top\hat\beta\), the HC0 covariance estimator is
\[
(X^\top X)^{-1}
\left(\sum_{i=1}^n\hat e_i^2X_iX_i^\top\right)
(X^\top X)^{-1}.
\]
HC1 multiplies the middle term by \(n/(n-p)\). HC2 and HC3 inflate residuals using leverage \(h_{ii}\), replacing \(\hat e_i^2\) by \(\hat e_i^2/(1-h_{ii})\) or \(\hat e_i^2/(1-h_{ii})^2\), respectively. These corrections target finite-sample leverage bias; they share the same fixed-\(p\) limit under standard conditions.

### Clustered observations

Suppose clusters \(c=1,\ldots,G\) are independent but observations within a cluster may be arbitrarily dependent. If the estimating contribution is \(\psi_{ci}(\theta)\), define the cluster score
\[
\Psi_c(\theta)=\sum_{i\in c}\psi_{ci}(\theta).
\]
The variance meat is estimated by
\[
\hat B_{\mathrm{cl}}
=\frac1G\sum_{c=1}^G
\Psi_c(\hat\theta)\Psi_c(\hat\theta)^\top,
\]
with normalization matched to the chosen \(A\). The asymptotic sample size is the number of independent clusters \(G\), not the number of rows. Few-cluster inference needs degrees-of-freedom or randomization methods beyond the large-\(G\) sandwich.

### Serial dependence and long-run variance

For a stationary dependent score sequence \(\psi_t\), the central limit variance is the long-run covariance
\[
B_{\mathrm{LR}}
=\sum_{k=-\infty}^{\infty}
\operatorname{Cov}(\psi_0,\psi_k).
\]
Heteroskedasticity-and-autocorrelation-consistent estimators replace this series by a kernel-weighted sample sum
\[
\hat B_{\mathrm{HAC}}
=\hat\Gamma_0+
\sum_{k=1}^{L}w(k/L)
(\hat\Gamma_k+\hat\Gamma_k^\top).
\]
Bandwidth \(L\) must increase slowly enough to control variance while capturing dependence. An i.i.d. sandwich is not robust to serial correlation.

### Targets and robust tests

Under a misspecified conditional mean model, OLS targets the best linear projection
\[
\beta^\star
=\arg\min_\beta\mathbb E(Y-X^\top\beta)^2,
\]
not necessarily a structural slope or a conditional derivative. Sandwich standard errors give valid inference for this projection under the moment assumptions; they do not validate causal interpretation.

A sandwich-Wald statistic for \(H_0:r(\theta^\star)=0\) is
\[
n\,r(\hat\theta)^\top
\{R(\hat\theta)\hat V R(\hat\theta)^\top\}^{-1}
r(\hat\theta),
\qquad
\hat V=\hat A^{-1}\hat B\hat A^{-\top},
\]
and converges to \(\chi_q^2\) under regularity. A naive model-based Wald test generally has the wrong null scale when \(A\ne B\).

### A worked application {#worked-application}

A robust standard error cannot remove bias from a misspecified conditional mean. The variance calculation below assumes that the mean is linear through zero.

\begin{workedexample}\label{worked-application-case}
For independent errors with variances 1 and 4 at \(x=(1,2)\), the through-origin least squares slope has variance \((1+16)/25=17/25\). Treating both variances as one would give \(1/5\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute the variance with inverse-variance weights.

\begin{hint}
Use weights \(1,1/4\).
\end{hint}

\begin{solution}
Weighted information is \(1+4/4=2\). The weighted slope is \((Y_1+Y_2/2)/2\), whose variance is \((1+4/4)/4=1/2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- White (1982), *Maximum Likelihood Estimation of Misspecified Models*, Theorems 2.2 and 3.2. Compare the limiting target with the covariance formula.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
