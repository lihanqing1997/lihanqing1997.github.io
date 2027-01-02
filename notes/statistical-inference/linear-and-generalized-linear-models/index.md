---
layout: note-detail
breadcrumb_child_label_en: "13. Linear and generalized linear models"
breadcrumb_child_label_fr: "13. Modèles linéaires et modèles linéaires généralisés"
breadcrumb_child_label_zh: "13. 线性模型与广义线性模型"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/finite-sample-optimality/"
note_next_url: "/notes/statistical-inference/misspecification-robust-covariance/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Identify estimable contrasts in a rank-deficient design.
{: .note-learning-goal}

The Gaussian linear model is the finite-dimensional projection prototype for regression. Generalized linear models retain a linear predictor while replacing Gaussian constant variance by an exponential-family mean-variance relation and a link function.

### Linear projection and least squares

\begin{definition}\label{definition-linear-projection-and-least-squares}
For a fixed \(n\times p\) design matrix \(X\) of rank \(p\), the linear model is
\[
Y=X\beta+\varepsilon,\qquad
\mathbb E(\varepsilon\mid X)=0,\qquad
\operatorname{Cov}(\varepsilon\mid X)=\sigma^2I_n.
\]
The ordinary least-squares estimator minimizes
\[
\|Y-Xb\|_2^2
\]
over \(b\in\mathbb R^p\).
\end{definition}

\begin{theorem}[Normal equations and orthogonal projection]\label{theorem-normal-equations-and-orthogonal-projection}
The unique minimizer is
\[
\hat\beta=(X^\top X)^{-1}X^\top Y.
\]
The fitted vector and residual are
\[
\hat Y=H Y,\qquad e=(I-H)Y,\qquad
H=X(X^\top X)^{-1}X^\top,
\]
where \(H\) is the orthogonal projector onto \(\operatorname{col}(X)\). Consequently,
\[
X^\top e=0,\qquad
\|Y\|^2=\|\hat Y\|^2+\|e\|^2.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Differentiating the least-squares criterion gives
\[
-2X^\top(Y-Xb)=0.
\]
Rank \(p\) makes \(X^\top X\) invertible and yields \(\hat\beta\). Direct calculation gives \(H^\top=H\) and \(H^2=H\), so \(H\) is an orthogonal projection. Since \(X^\top(I-H)=0\), residuals are orthogonal to the fitted subspace, and Pythagoras gives the norm decomposition.
\end{proof}

\begin{proposition}[Conditional moments]\label{proposition-conditional-moments}
\[
\mathbb E(\hat\beta\mid X)=\beta,\qquad
\operatorname{Cov}(\hat\beta\mid X)
=\sigma^2(X^\top X)^{-1}.
\]
\end{proposition}

\begin{proof}\label{proof-2}
The exact error identity
\[
\hat\beta-\beta
=(X^\top X)^{-1}X^\top\varepsilon
\]
gives both statements by conditional expectation and covariance.
\end{proof}

### Gauss-Markov optimality

\begin{theorem}[Gauss-Markov theorem]\label{theorem-gauss-markov-theorem}
Among all linear unbiased estimators \(AY\) of \(\beta\), OLS has minimum covariance:
\[
\operatorname{Cov}(AY\mid X)
-\operatorname{Cov}(\hat\beta\mid X)
\succeq0.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Unbiasedness requires \(AX=I_p\). Write
\[
A=(X^\top X)^{-1}X^\top+D,
\qquad DX=0.
\]
The cross terms vanish because \(DX=0\), and
\[
AA^\top
=(X^\top X)^{-1}+DD^\top.
\]
Multiplication by \(\sigma^2\) gives the covariance decomposition.
\end{proof}

### Exact Gaussian inference

\begin{theorem}[Normal linear model distributions]\label{theorem-normal-linear-model-distributions}
If
\[
\varepsilon\mid X\sim N(0,\sigma^2I_n),
\]
then
\[
\hat\beta\mid X\sim
N\{\beta,\sigma^2(X^\top X)^{-1}\},
\]
\[
\frac{\operatorname{RSS}}{\sigma^2}
=\frac{\|e\|^2}{\sigma^2}
\sim\chi_{n-p}^2,
\]
and \(\hat\beta\) is independent of \(\operatorname{RSS}\).
\end{theorem}

\begin{proof}\label{proof-4}
Both \(\hat\beta-\beta\) and \(e\) are linear transformations of a Gaussian vector. Their conditional covariance is
\[
\sigma^2(X^\top X)^{-1}X^\top(I-H)=0,
\]
so they are independent. The residual projector \(I-H\) is symmetric idempotent of rank \(n-p\); diagonalizing it orthogonally shows that \(\varepsilon^\top(I-H)\varepsilon/\sigma^2\) is the sum of \(n-p\) independent squared standard normals.
\end{proof}

\begin{corollary}[Student inference for a contrast]\label{corollary-student-inference-for-a-contrast}
Let
\[
\hat\sigma^2=\frac{\operatorname{RSS}}{n-p}.
\]
In the preceding Gaussian model with \(n>p\), for nonzero \(c\in\mathbb R^p\),
\[
\frac{c^\top\hat\beta-c^\top\beta}
{\hat\sigma\{c^\top(X^\top X)^{-1}c\}^{1/2}}
\sim t_{n-p}.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-student-inference-for-a-contrast}
Conditional on the full-rank design the contrast error divided by \(\sigma\sqrt{c^\top(X^\top X)^{-1}c}\) is standard normal. The preceding projection theorem gives an independent \(\operatorname{RSS}/\sigma^2\sim\chi^2_{n-p}\). Divide the normal by the square root of this chi-square divided by \(n-p\). This is the defining Student ratio and simplifies to the display.
\end{proof}

### Generalized least squares

If \(\operatorname{Cov}(\varepsilon\mid X)=\Sigma\) is known and positive definite, whitening gives
\[
\hat\beta_{\mathrm{GLS}}
=(X^\top\Sigma^{-1}X)^{-1}
X^\top\Sigma^{-1}Y.
\]
It is the projection of \(Y\) onto \(\operatorname{col}(X)\) in the inner product
\[
\langle u,v\rangle_{\Sigma^{-1}}
=u^\top\Sigma^{-1}v.
\]
If \(\Sigma\) is unknown, feasible GLS must account for its estimation; misspecified GLS covariance is again a sandwich.

### Exponential-family responses

\begin{definition}\label{definition-exponential-family-responses}
A one-parameter exponential-dispersion family has density
\[
p(y;\vartheta,\phi)
=\exp\left\{
\frac{y\vartheta-b(\vartheta)}
{a(\phi)}+c(y,\phi)
\right\}.
\]
Its mean and variance are
\[
\mu=b'(\vartheta),\qquad
\operatorname{Var}(Y)=a(\phi)b''(\vartheta).
\]
\end{definition}

\begin{proof}\label{proof-5}
Normalization implies
\[
\mathbb E\left[
\frac{Y-b'(\vartheta)}{a(\phi)}
\right]=0,
\]
giving the mean. Differentiating this score identity once more gives the variance relation.
\end{proof}

\begin{definition}[GLM]\label{definition-glm}
A generalized linear model specifies independent responses with
\[
\mathbb E(Y_i\mid x_i)=\mu_i,\qquad
\operatorname{Var}(Y_i\mid x_i)
=a(\phi)V(\mu_i),
\]
and a link
\[
g(\mu_i)=\eta_i=x_i^\top\beta.
\]
The link is canonical when \(\eta_i=\vartheta_i\).
\end{definition}

### Score and information

\begin{theorem}[GLM score and Fisher information]\label{theorem-glm-score-and-fisher-information}
Let
\[
d_i=\frac{\mathrm{d}\mu_i}{\mathrm{d}\eta_i},
\qquad
w_i=\frac{d_i^2}{a(\phi)V(\mu_i)}.
\]
Then
\[
U(\beta)
=X^\top D V^{-1}(Y-\mu)/a(\phi)
=X^\top W D^{-1}(Y-\mu),
\]
with the first expression interpreted componentwise, and
\[
I(\beta)=X^\top W X.
\]
For a canonical link,
\[
U(\beta)=\frac1{a(\phi)}X^\top(Y-\mu),
\qquad
W_{ii}=\frac{V(\mu_i)}{a(\phi)}.
\]
\end{theorem}

\begin{proof}\label{proof-6}
For one response,
\[
\frac{\partial\ell_i}{\partial\beta}
=\frac{Y_i-\mu_i}{a(\phi)}
\frac{\mathrm{d}\vartheta_i}{\mathrm{d}\mu_i}
\frac{\mathrm{d}\mu_i}{\mathrm{d}\eta_i}x_i.
\]
Since \(\mathrm{d}\mu/\mathrm{d}\vartheta=b''(\vartheta)=V(\mu)\), this becomes
\[
\frac{Y_i-\mu_i}{a(\phi)V(\mu_i)}d_ix_i.
\]
Summing gives the score. Its covariance uses
\(\operatorname{Var}(Y_i)=a(\phi)V(\mu_i)\), producing \(X^\top W X\).
\end{proof}

### Fisher scoring and IRLS

\begin{theorem}[Iteratively reweighted least squares]\label{theorem-iteratively-reweighted-least-squares}
At a current value \(\beta^{(k)}\), define
\[
z_i^{(k)}
=\eta_i^{(k)}
+(Y_i-\mu_i^{(k)})
\left.\frac{\mathrm{d}\eta_i}
{\mathrm{d}\mu_i}\right|_{\mu_i^{(k)}}.
\]
The Fisher-scoring update is
\[
\beta^{(k+1)}
=\{X^\top W^{(k)}X\}^{-1}
X^\top W^{(k)}z^{(k)}.
\]
\end{theorem}

\begin{proof}\label{proof-7}
Fisher scoring solves
\[
I(\beta^{(k)})
(\beta^{(k+1)}-\beta^{(k)})
=U(\beta^{(k)}).
\]
From the score formula,
\[
U=X^\top W(z-X\beta^{(k)}).
\]
Substitute and rearrange to obtain the weighted least-squares update.
\end{proof}

### Canonical examples

\begin{example}[Examples]\label{example-examples}
- Gaussian identity: \(b(\eta)=\eta^2/2\), \(\mu=\eta\), and constant weights.
- Bernoulli logistic: \(b(\eta)=\log(1+e^\eta)\), \(\mu=e^\eta/(1+e^\eta)\), and \(w=\mu(1-\mu)\).
- Poisson log-linear: \(b(\eta)=e^\eta\), \(\mu=e^\eta\), and \(w=\mu\).

Probit regression uses \(g(\mu)=\Phi^{-1}(\mu)\) and is noncanonical.
\end{example}

### Fixed-dimensional asymptotic normality

\begin{theorem}[GLM MLE limit]\label{theorem-glm-mle-limit}
Suppose \(p\) is fixed, the true means remain in a regular interior region,
\[
\frac1nX^\top W(\beta_0)X\to I_0
\]
with \(I_0\) positive definite, a Lindeberg condition holds for score contributions, and the MLE is consistent. Then
\[
\sqrt n(\hat\beta-\beta_0)
\rightsquigarrow N(0,I_0^{-1}).
\]
\end{theorem}

\begin{proof}\label{proof-8}
The score is a sum of independent centered vectors and satisfies
\[
n^{-1/2}U(\beta_0)\rightsquigarrow N(0,I_0).
\]
Taylor expansion gives
\[
0=U(\hat\beta)
=U(\beta_0)-I_n(\tilde\beta)
(\hat\beta-\beta_0),
\]
where \(n^{-1}I_n(\tilde\beta)\to_pI_0\). Solve and apply Slutsky.
\end{proof}

### Separation, dispersion, and model failure

In logistic regression, complete separation gives a direction \(v\) along which fitted probabilities approach the observed labels and the likelihood supremum occurs at \(\|\beta\|=\infty\). Existence must therefore be checked before reporting a Hessian-based standard error. Penalized or bias-reduced estimators change the target and finite-sample procedure.

For Poisson regression, conditional variance exceeding the mean produces overdispersion. A quasi-likelihood can retain the mean model while estimating a dispersion factor, or a negative-binomial model can specify an explicit variance function. If only the conditional mean is trusted, sandwich covariance provides inference for the estimating-equation target. High-dimensional GLMs additionally require sparsity, restricted curvature, score concentration, and debiasing; fixed-\(p\) likelihood theory does not survive simply by replacing \(p\) with \(p_n\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With two identical nonzero columns \(x\), fitted means depend on \(\beta_1+\beta_2\). Moving by \((t,-t)\) leaves the fit unchanged while changing the difference by \(2t\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Assume independent errors with variance \(\sigma^2\) and mean zero. Estimate the sum and derive its variance.

\begin{hint}
Regress on one column without an intercept.
\end{hint}

\begin{solution}
Writing \(s=\beta_1+\beta_2\) gives \(x^\top Y/(x^\top x)=s+x^\top\epsilon/(x^\top x)\). Independence gives numerator error variance \(\sigma^2 x^\top x\), hence variance \(\sigma^2/(x^\top x)\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- McCullagh and Nelder (1989), *Generalized Linear Models*, 2nd ed., Chapter 2 on the common model and estimation equations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
