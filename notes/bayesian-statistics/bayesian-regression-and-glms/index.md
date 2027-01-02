---
layout: note-detail
breadcrumb_child_label_en: "7. Bayesian regression and generalized linear models"
breadcrumb_child_label_fr: "7. Régression bayésienne et modèles linéaires généralisés"
breadcrumb_child_label_zh: "7. 贝叶斯回归与广义线性模型"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/hierarchical-models-exchangeability/"
note_next_url: "/notes/bayesian-statistics/robust-models-missing-data-data-collection/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Identify what the likelihood learns with collinear predictors.
{: .note-learning-goal}

Regression models combine likelihood geometry with prior regularization. In linear Gaussian models everything is explicit; in generalized linear models the same ideas appear through curvature and approximation.

### Gaussian linear regression

Conjugate Gaussian regression is the algebraic model behind ridge-like Bayesian regularization.

\begin{definition}\label{definition-gaussian-linear-regression}
Let \(Y\mid\beta,\sigma^2\sim N(X\beta,\sigma^2 I_n)\) and \(\beta\sim N(b_0,V_0)\), with \(\sigma^2\) known. The posterior precision and mean are
\[
V_n^{-1}=V_0^{-1}+\sigma^{-2}X^\top X,\qquad
b_n=V_n(V_0^{-1}b_0+\sigma^{-2}X^\top Y).
\]
\end{definition}

\begin{proof}\label{proof-1}
The log posterior is the sum of two quadratic forms:
\[
-\frac{1}{2}(\beta-b_0)^\top V_0^{-1}(\beta-b_0)
-\frac{1}{2\sigma^2}\|Y-X\beta\|^2.
\]
Collecting the quadratic and linear terms in \(\beta\) gives the displayed normal posterior.
\end{proof}

### Ridge interpretation

The posterior mode solves a penalized least-squares problem.

\begin{proposition}\label{proposition-ridge-interpretation}
If \(b_0=0\) and \(V_0=\tau^2 I\), then the posterior mode minimizes
\[
\|Y-X\beta\|^2+\frac{\sigma^2}{\tau^2}\|\beta\|^2.
\]
\end{proposition}

\begin{proof}\label{proof-2}
Multiplying the negative log posterior by \(2\sigma^2\) removes constants and yields the squared-error term plus the quadratic prior penalty.
\end{proof}

### Generalized linear models

For GLMs, the likelihood is no longer quadratic, but local curvature still drives posterior concentration.

\begin{definition}\label{definition-generalized-linear-models}
In a canonical GLM,
\[
p_\beta(y_i)=\exp\{y_i x_i^\top\beta-b(x_i^\top\beta)+c(y_i)\}.
\]
The log posterior is \(\ell_n(\beta)+\log\pi(\beta)\).
\end{definition}

\begin{remark}\label{remark-generalized-linear-models}
Laplace approximation uses the Hessian of \(-\ell_n(\beta)-\log\pi(\beta)\) at the posterior mode. This connects Bayesian GLMs to iteratively reweighted least squares and asymptotic normality.
\end{remark}

### Separation and prior regularization

In logistic regression, separation can destroy the maximum likelihood estimator but a proper prior can still yield a proper posterior.

\begin{proposition}\label{proposition-separation-and-prior-regularization}
A proper prior with sufficiently light tails can regularize separated logistic regression by making the posterior normalizing integral finite.
\end{proposition}

\begin{proof}\label{proof-3}
The likelihood is bounded above by \(1\). Posterior propriety therefore follows if the prior is proper. The prior tail then determines whether posterior moments are finite.
\end{proof}

### Gaussian linear model in matrix form

\begin{theorem}\label{theorem-gaussian-linear-model-in-matrix-form}
Let
\[
y\mid\beta,\sigma^2\sim N_n(X\beta,\sigma^2I_n),
\qquad
\beta\mid\sigma^2\sim
N_p(b_0,\sigma^2V_0).
\]
Conditional on \(\sigma^2\),
\[
\beta\mid y,\sigma^2
\sim N_p(b_n,\sigma^2V_n),
\]
where
\[
V_n=(X^\top X+V_0^{-1})^{-1},
\qquad
b_n=V_n(X^\top y+V_0^{-1}b_0).
\]
\end{theorem}

\begin{proof}\label{proof-4}
The negative log posterior kernel is
\[
\frac1{2\sigma^2}
\left[
(y-X\beta)^\top(y-X\beta)
+(\beta-b_0)^\top V_0^{-1}(\beta-b_0)
\right].
\]
Collecting quadratic and linear terms in \(\beta\) gives precision \((X^\top X+V_0^{-1})/\sigma^2\) and mean satisfying the stated normal equations.
\end{proof}

\begin{corollary}[ridge posterior mean]\label{corollary-ridge-posterior-mean}
If
\(b_0=0\) and \(V_0=\lambda^{-1}I_p\), then
\[
E(\beta\mid y,\sigma^2)
=(X^\top X+\lambda I_p)^{-1}X^\top y,
\]
the ridge estimator. The Bayesian model additionally supplies a posterior covariance and predictive distribution; the equality of point estimates does not make cross-validated ridge and a fixed-prior Bayesian analysis identical.
\end{corollary}

\begin{proof}\label{proof-of-corollary-ridge-posterior-mean}
Here \(V_0^{-1}=\lambda I_p\) and \(V_0^{-1}b_0=0\). Substitute both into the preceding posterior mean. Differentiating \(\|y-Xb\|^2+\lambda\|b\|^2\) gives the identical normal equations. For \(\lambda>0\) the positive definite Hessian makes the optimizer unique.
\end{proof}

### Posterior prediction in linear regression

\begin{proposition}\label{proposition-posterior-prediction-in-linear-regression}
With known \(\sigma^2\), for a future response at design vector \(x_\star\),
\[
y_\star\mid y
\sim N\left(
x_\star^\top b_n,\,
\sigma^2\{1+x_\star^\top V_nx_\star\}
\right).
\]
\end{proposition}

\begin{proof}\label{proof-5}
Conditional on \(\beta\),
\(y_\star=x_\star^\top\beta+\varepsilon_\star\), where
\(\varepsilon_\star\sim N(0,\sigma^2)\) is independent of the posterior \(\beta\). Means add, and independent variances give
\[
\sigma^2x_\star^\top V_nx_\star+\sigma^2.
\]
\end{proof}

### Generalized linear model posterior

\begin{definition}\label{definition-generalized-linear-model-posterior}
For a canonical exponential-family GLM,
\[
p(y_i\mid\eta_i,\phi)
=\exp\left[
\frac{y_i\eta_i-b(\eta_i)}{a(\phi)}
+c(y_i,\phi)
\right],
\qquad
\eta_i=x_i^\top\beta.
\]
With prior density \(\pi(\beta)\), the log posterior is
\[
\log\pi(\beta\mid y)
=\sum_i\frac{y_ix_i^\top\beta-b(x_i^\top\beta)}
{a(\phi)}
+\log\pi(\beta)+C.
\]
\end{definition}

\begin{proposition}\label{proposition-generalized-linear-model-posterior}
If \(b\) is convex and \(-\log\pi(\beta)\) is convex, then the negative log posterior is convex. If either likelihood curvature on the design span or prior curvature is strictly positive in every direction, the posterior mode is unique.
\end{proposition}

\begin{proof}\label{proof-6}
The likelihood Hessian is
\[
\frac1{a(\phi)}
\sum_i b''(x_i^\top\beta)x_ix_i^\top
\succeq0.
\]
Add the positive semidefinite Hessian of \(-\log\pi\). Strict positive definiteness gives strict convexity and uniqueness.
\end{proof}

### Pólya-Gamma augmentation for logistic regression {#plya-gamma-augmentation-for-logistic-regression}

\begin{theorem}[augmentation identity]\label{theorem-augmentation-identity}
For
\(\psi\in\mathbb R\), \(a\in\mathbb R\), and \(b>0\),
\[
\frac{e^{a\psi}}{(1+e^\psi)^b}
=2^{-b}e^{(a-b/2)\psi}
\int_0^\infty
e^{-\omega\psi^2/2}
p_{\mathrm{PG}}(\omega\mid b,0)
\,\mathrm{d}\omega.
\]
Thus, after introducing
\(\omega_i\mid\beta\sim\mathrm{PG}(1,x_i^\top\beta)\), a Gaussian prior yields a Gaussian full conditional for \(\beta\).
\end{theorem}

\begin{proof}\label{proof-7}
Use the defining Laplace transform \(E e^{-t\omega}=\cosh^{-b}(\sqrt{t/2})\) of \(\mathrm{PG}(b,0)\) for \(t\ge0\). At \(t=\psi^2/2\), evenness removes the absolute value. Substitute \(1+e^\psi=2e^{\psi/2}\cosh(\psi/2)\) to obtain the identity. Exponential tilting by \(e^{-\omega\psi^2/2}\) gives the conditional Pólya–Gamma law.

For binary data let \(\kappa_i=y_i-1/2\), \(\Omega=\operatorname{diag}(\omega_i)\) and use prior \(N(b,V)\), \(V\succ0\). The augmented kernel has log
\[
-\tfrac12\beta^\top (X^\top\Omega X+V^{-1})\beta+\beta^\top(X^\top\kappa+V^{-1}b)+\mathrm{const}.
\]
The quadratic coefficient matrix \(H=X^\top\Omega X+V^{-1}\) is positive definite. Completing the square gives covariance \(H^{-1}\) and mean \(H^{-1}(X^\top\kappa+V^{-1}b)\). See Polson, Scott and Windle (2013), Theorem 1, for the augmentation law.
\end{proof}

### Separation and tail behavior

\begin{proposition}\label{proposition-separation-and-tail-behavior}
If logistic data are completely separated by a vector \(v\), then along \(\beta=cv\) the likelihood increases to a positive finite limit as \(c\to\infty\). Under a proper Gaussian prior the posterior is proper and has all moments; under a proper Cauchy prior it is proper, but some posterior means can fail to exist when a predictor is a solitary separator.
\end{proposition}

\begin{proof}\label{proof-8}
Separation makes every fitted probability approach its observed binary outcome, so the likelihood approaches its supremum without finite maximizer. Multiplication by any proper prior remains integrable because the likelihood is bounded. Gaussian tails make every polynomial moment integrable. Cauchy tails decay only quadratically, and in a separation direction the likelihood supplies no exponential tail decay, so first moments may diverge in configurations where that direction enters a coefficient without cancellation.
\end{proof}

Prior scale should therefore be chosen after standardizing continuous predictors and considering plausible changes on the response scale. Posterior regularization is a modeling claim about effect sizes, not merely a numerical fix for optimization.

### A worked application {#worked-application}

Likelihood identification requires distinct fitted predictors for distinct coefficient values. A proper prior can stabilize computation while leaving allocation between duplicate columns prior-sensitive.

\begin{workedexample}\label{worked-application-case}
For duplicate columns \(x\), the likelihood depends on \(b_1+b_2\). Independent \(N(0,1)\) priors make the sum and difference jointly normal with covariance zero, so the contrast retains its \(N(0,2)\) prior.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does this remain true with independent prior variances 1 and 4?

\begin{hint}
Regress the difference on the sum.
\end{hint}

\begin{solution}
Their covariance is \(1-4=-3\) and the sum has variance 5. The conditional mean of the contrast is \(-3(b_1+b_2)/5\). Updating the sum can therefore move the contrast through prior dependence.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapters 14 and 16 on regression and generalized linear models.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
