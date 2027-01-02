---
layout: note-detail
breadcrumb_child_label_en: "20. Model misspecification and pseudo-true parameters"
breadcrumb_child_label_fr: "20. Mauvaise spécification et paramètres pseudo-vrais"
breadcrumb_child_label_zh: "20. 模型误指定与伪真参数"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/credible-sets-frequentist-coverage/"
note_next_url: "/notes/bayesian-statistics/bayesian-testing-model-selection-asymptotics/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Compare curvature with sandwich covariance.
{: .note-learning-goal}

Under misspecification, the posterior often concentrates around the KL projection of the truth rather than a true parameter. The limiting covariance then differs from ordinary Fisher information.

### Pseudo-true parameters

When the model is wrong, the target becomes the best approximation inside the model.

\begin{definition}\label{definition-pseudo-true-parameters}
Let \(P_0\) be the data-generating law and \(P_\theta\) the model. A pseudo-true parameter is
\[
\theta^*=\arg\min_{\theta}K(P_0,P_\theta)
=\arg\max_\theta P_0\log p_\theta,
\]
when the minimizer exists.
\end{definition}

\begin{proposition}\label{proposition-pseudo-true-parameters}
The expected score at an interior pseudo-true parameter is zero: \(P_0\dot\ell_{\theta^*}=0\).
\end{proposition}

\begin{proof}
Differentiate the criterion \(\theta\mapsto P_0\log p_\theta\) at its interior maximum and use the regularity that permits interchange of differentiation and integration.
\end{proof}

### Sandwich covariance

The curvature and score variance no longer agree under misspecification.

\begin{definition}\label{definition-sandwich-covariance}
Let
\[
J=-P_0\ddot\ell_{\theta^*},\qquad V=P_0(\dot\ell_{\theta^*}\dot\ell_{\theta^*}^\top).
\]
The frequentist covariance of the maximum likelihood estimator is \(J^{-1}VJ^{-1}\), while the local posterior covariance is often \(J^{-1}\).
\end{definition}

\begin{remark}\label{remark-sandwich-covariance}
This mismatch is why credible sets can have incorrect frequentist coverage under misspecification even when the posterior is asymptotically normal.
\end{remark}

### Misspecified BvM

The posterior can still be asymptotically Gaussian, but it is centered at the pseudo-true parameter.

\begin{theorem}\label{theorem-misspecified-bvm}
Under smoothness, prior positivity at \(\theta^*\), posterior localization, and nonsingular \(J\), the posterior of \(\sqrt n(\theta-\hat\theta_n)\) is asymptotically \(N(0,J^{-1})\).
\end{theorem}

\begin{proof}
Expand the empirical log likelihood around \(\hat\theta_n\). The first derivative vanishes at the empirical maximizer, and the Hessian converges to \(-J\). Prior continuity makes the prior locally constant. Laplace approximation then gives the Gaussian posterior covariance \(J^{-1}\).
\end{proof}

### Robust adjustment

If frequentist calibration is desired under misspecification, posterior covariance may need sandwich correction.

\begin{remark}\label{remark-robust-adjustment}
Bayesian coherence and frequentist calibration are different targets. A sandwich-adjusted posterior is no longer the exact posterior but can be useful as a calibrated uncertainty approximation.
\end{remark}

### Kullback-Leibler projection

\begin{definition}\label{definition-kullback-leibler-projection}
If the true density \(p_0\) need not belong to
\(\{p_\theta:\theta\in\Theta\}\), a pseudo-true parameter is
\[
\theta^\star
\in\arg\min_{\theta\in\Theta}
K(p_0,p_\theta)
=\arg\max_{\theta\in\Theta}
P_0\log p_\theta.
\]
\end{definition}

\begin{proposition}\label{proposition-kullback-leibler-projection}
If \(\theta^\star\) is an interior differentiability point, then
\[
P_0\dot\ell_{\theta^\star}=0.
\]
\end{proposition}

\begin{proof}
Differentiate the population objective
\(P_0\log p_\theta\) at its interior maximizer, interchanging derivative and expectation under the regularity assumption.
\end{proof}

### Two information matrices

\begin{definition}\label{definition-two-information-matrices}
At \(\theta^\star\), define
\[
I=-P_0\ddot\ell_{\theta^\star},
\qquad
J=P_0\dot\ell_{\theta^\star}
\dot\ell_{\theta^\star}^\top.
\]
Under correct specification, the information identity gives \(I=J\). Under misspecification, they generally differ.
\end{definition}

\begin{theorem}[M-estimator sandwich limit]\label{theorem-m-estimator-sandwich-limit}
If
\(\widehat\theta\) maximizes empirical log likelihood and standard M-estimation conditions hold, then
\[
\sqrt n(\widehat\theta-\theta^\star)
\Rightarrow
N(0,I^{-1}JI^{-\top}).
\]
\end{theorem}

\begin{proof}
Taylor-expand the empirical score:
\[
0=\mathbb P_n\dot\ell_{\widehat\theta}
=\mathbb P_n\dot\ell_{\theta^\star}
+\mathbb P_n\ddot\ell_{\widetilde\theta}
(\widehat\theta-\theta^\star).
\]
The Hessian converges to \(-I\), while the CLT gives
\[
\sqrt n\mathbb P_n\dot\ell_{\theta^\star}
\Rightarrow N(0,J).
\]
Solve and apply Slutsky's theorem.
\end{proof}

### Misspecified local asymptotic normality

\begin{theorem}[misspecified BvM]\label{theorem-misspecified-bvm-2}
Assume a consistent center with \(\sqrt n(\widehat\theta-\theta^\star)=I^{-1}\Delta_n+o_P(1)\), \(\Delta_n\Rightarrow N(0,J)\), and \(I\succ0\). In \(h=\sqrt n(\theta-\widehat\theta)\) assume posterior tightness in probability, a log likelihood ratio relative to the center of \(-h^\top I h/2+o_P(1)\) uniformly on each fixed ball and a positive continuous prior density at the target. Then
\[
\Pi\left(
\sqrt n(\theta-\widehat\theta)
\in\cdot\mid X^{(n)}
\right)
\approx N(0,I^{-1})
\]
in total variation. With uniform integrability in probability of posterior squared local norms, posterior covariance is \(I^{-1}/n+o_P(n^{-1})\). The limiting sampling covariance of the scaled center is \(I^{-1}JI^{-\top}\).
\end{theorem}

\begin{proof}
The log prior ratio is uniformly negligible on fixed local balls. On each ball completion of the square and normalization bound the total variation error by \(e^{2\eta_n}-1\), with \(\eta_n\) the maximum absolute error in the combined log kernel relative to the quadratic. The two outside probabilities can be made small by tightness.

This proves the approximation on increasing the radius after the sample-size limit. Uniform integrability of the squared local norm extends bounded-test convergence to first and second moments by truncation. The sampling covariance in the limiting normal law follows by applying \(I^{-1}\) to the score limit, independently of this posterior calculation.
\end{proof}

### Coverage mismatch

\begin{proposition}\label{proposition-coverage-mismatch}
A nominal posterior ellipsoid based on \(I^{-1}\) generally lacks nominal frequentist coverage for \(\theta^\star\) unless \(I=J\) or the target direction happens to satisfy the corresponding covariance equality.
\end{proposition}

\begin{proof}
Posterior quantiles use the quadratic form induced by \(I\), whereas
\(\sqrt n(\widehat\theta-\theta^\star)\) has sandwich covariance. The resulting quadratic form is not \(\chi_d^2\) unless the covariance matches \(I^{-1}\).
\end{proof}

### Open-faced sandwich transformation

\begin{definition}\label{definition-open-faced-sandwich-transformation}
Suppose posterior draws have local covariance \(I^{-1}/n\). Let \(C\) satisfy
\[
C I^{-1}C^\top
=I^{-1}JI^{-\top}.
\]
Transform centered draws by
\[
\theta^{(s)}_{\mathrm{adj}}
=\widehat\theta
+C\{\theta^{(s)}-\widehat\theta\}.
\]
\end{definition}

\begin{proposition}\label{proposition-open-faced-sandwich-transformation}
The adjusted draws have asymptotic covariance
\[
\frac1nI^{-1}JI^{-\top}.
\]
\end{proposition}

\begin{proof}
Covariance transforms by
\[
C(I^{-1}/n)C^\top.
\]
Use the defining equation for \(C\).
\end{proof}

One possible matrix choice uses symmetric square roots:
\[
C=(I^{-1}JI^{-\top})^{1/2}
(I^{-1})^{-1/2}.
\]
The adjustment targets frequentist covariance around the pseudo-true parameter; it is not an exact posterior under the original model and need not repair biased prediction.

### Generalized Bayes and learning rates

\begin{definition}\label{definition-generalized-bayes-and-learning-rates}
A tempered or generalized posterior is
\[
\Pi_\eta(\mathrm{d}\theta\mid X^{(n)})
\propto
\exp\{-\eta n\mathbb P_n\ell_\theta\}
\Pi(\mathrm{d}\theta),
\qquad \eta>0.
\]
Changing \(\eta\) rescales local posterior covariance but does not generally reproduce a full sandwich matrix when \(d>1\).
\end{definition}

A scalar temperature can calibrate one average direction or predictive criterion, while matrix-valued misspecification requires more structure. Robust likelihoods, explicit discrepancy models, nonparametric model expansion, and targeted estimating-equation posteriors address different failure modes. The inferential target should be named before choosing a correction.

### Misspecified prediction

The pseudo-true parameter minimizes expected log loss within the model, so
\[
p_{\theta^\star}
\]
is the best model member under KL divergence. Posterior predictive uncertainty around it shrinks with \(n\), but it does not include structural discrepancy
\[
p_0-p_{\theta^\star}.
\]
Posterior predictive checks and out-of-sample scoring remain necessary even when misspecified BvM holds perfectly.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Fit a unit-variance Gaussian location model to independent observations with true variance 9. The negative expected Hessian is 1, while the score variance is 9. The sample mean varies three times as much in standard deviation as the model predicts.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the scalar likelihood power matching the dispersion under a flat prior.

\begin{hint}
Power multiplies the quadratic coefficient.
\end{hint}

\begin{solution}
A power \(w\) gives variance \(1/(nw)\). Set it to \(9/n\) to get \(w=1/9\). In several dimensions a single power can only rescale the entire covariance matrix.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Kleijn and van der Vaart (2012), *The Bernstein–von-Mises theorem under misspecification*, Theorem 2.1. Track the random centering separately from the conditional spread.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
