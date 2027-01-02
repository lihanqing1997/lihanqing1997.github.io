---
layout: note-detail
breadcrumb_child_label_en: "37. Bayesian GLMs and high-dimensional likelihoods"
breadcrumb_child_label_fr: "37. GLM bayésiens et vraisemblances en grande dimension"
breadcrumb_child_label_zh: "37. 贝叶斯 GLM 与高维似然"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/sparse-bvm-literature-map/"
note_next_url: "/notes/bayesian-statistics/advanced-variational-inference/"
note_kind: chapter
note_chapter: 37
---
{% capture lesson %}

**Learning goal.** Bound curvature changes in a sparse GLM.
{: .note-learning-goal}

### Exponential-family form

Bayesian GLMs combine prior regularization with likelihoods whose curvature depends on the link and variance function. In high dimension, the local likelihood geometry must be controlled on sparse cones.

\begin{definition}\label{definition-exponential-family-form}
A one-parameter exponential-family GLM has density
\[
p_\beta(y_i\mid x_i)=\exp\left\{ {y_i\theta_i-b(\theta_i)\over a(\phi)}+c(y_i,\phi)\right\},
\]
with mean \(\mu_i=b'(\theta_i)\), variance \(a(\phi)b''(\theta_i)\), and link \(g(\mu_i)=x_i^\top\beta\). The canonical link is \(g=(b')^{-1}\), so \(\theta_i=x_i^\top\beta\).
\end{definition}

\begin{proposition}\label{proposition-exponential-family-form}
For canonical links, the score and Hessian are
\[
\dot\ell_n(\beta)=\sum_i x_i\{y_i-b'(x_i^\top\beta)\}/a(\phi),\quad
-\ddot\ell_n(\beta)=\sum_i x_ix_i^\top b''(x_i^\top\beta)/a(\phi).
\]
\end{proposition}

\begin{proof}\label{proof-1}
Differentiate the log likelihood with respect to \(x_i^\top\beta\), then multiply by \(x_i\). Differentiating once more gives the weighted Gram matrix with weights \(b''(x_i^\top\beta)/a(\phi)\).
\end{proof}

### High-dimensional curvature

\begin{definition}\label{definition-high-dimensional-curvature}
A sparse GLM restricted curvature condition requires
\[
\Delta^\top\{-n^{-1}\ddot\ell_n(\beta)\}\Delta\ge\kappa\|\Delta_S\|_2^2
\]
for \(\Delta\) in a cone \(\|\Delta_{S^c}\|_1\le c\|\Delta_S\|_1\) and for \(\beta\) in a sparse local neighborhood.
\end{definition}

\begin{remark}\label{remark-high-dimensional-curvature}
Logistic regression can lose curvature under separation; Poisson regression can have exploding curvature if \(x_i^\top\beta\) is uncontrolled. Sparse BvM arguments must therefore combine design conditions with parameter localization.
\end{remark}

### Logistic and Poisson local curvature

\begin{proposition}\label{proposition-logistic-and-poisson-local-curvature}
In logistic regression the weight is \(w_i(\beta)=p_i(\beta)\{1-p_i(\beta)\}\le1/4\). In Poisson regression the weight is \(w_i(\beta)=\exp(x_i^\top\beta)\). Hence logistic curvature can vanish under separation, while Poisson curvature can explode without localization.
\end{proposition}

\begin{proof}\label{proof-2}
The Hessian of a canonical GLM is \(X^\top W X\), with \(W_{ii}=b''(x_i^\top\beta)\). Substitute \(b(\eta)=\log(1+e^\eta)\) and \(b(\eta)=e^\eta\) for logistic and Poisson regression.
\end{proof}

### Posterior concentration before normality

\begin{remark}\label{remark-posterior-concentration-before-normality}
A BvM theorem is a second-order statement. It normally requires a first-order contraction theorem first, because the posterior must lie in the region where sparse curvature and Taylor expansion are valid.
\end{remark}

### Canonical GLM likelihood geometry

\begin{definition}\label{definition-canonical-glm-likelihood-geometry}
For fixed design rows \(x_i^\top\),
\[
\ell_n(\beta)
=\sum_{i=1}^n
\{y_ix_i^\top\beta-b(x_i^\top\beta)\}
\]
up to dispersion and parameter-free terms. The score and negative Hessian are
\[
U_n(\beta)
=X^\top\{y-\mu(\beta)\},
\]
\[
H_n(\beta)
=X^\top W(\beta)X,
\qquad
W_{ii}(\beta)=b''(x_i^\top\beta).
\]
\end{definition}

\begin{proposition}[local quadratic bounds]\label{proposition-local-quadratic-bounds}
If on a neighborhood \(\mathcal B\),
\[
0<m\le b''(x_i^\top\beta)\le M<\infty
\]
for all \(i,\beta\in\mathcal B\), then
\[
\frac m2\|X(\beta-\beta_0)\|_2^2
\le
-\ell_n(\beta)+\ell_n(\beta_0)
+U_n(\beta_0)^\top(\beta-\beta_0)
\le
\frac M2\|X(\beta-\beta_0)\|_2^2.
\]
\end{proposition}

\begin{proof}\label{proof-3}
Apply Taylor's theorem along the segment between \(\beta_0\) and \(\beta\):
\[
-\ell_n(\beta)+\ell_n(\beta_0)
+U_n(\beta_0)^\top(\beta-\beta_0)
=\frac12(\beta-\beta_0)^\top
X^\top W(\widetilde\beta)X
(\beta-\beta_0).
\]
Bound the diagonal weights.
\end{proof}

### Logistic curvature loss

\begin{proposition}\label{proposition-logistic-curvature-loss}
For logistic regression,
\[
b''(\eta)
=\frac{e^\eta}{(1+e^\eta)^2}
\le\frac14,
\]
and \(b''(\eta)\to0\) as \(|\eta|\to\infty\). Thus global strong convexity is impossible without restricting linear predictors.
\end{proposition}

\begin{proof}\label{proof-4}
Differentiate
\(b(\eta)=\log(1+e^\eta)\). The Bernoulli variance
\(p(1-p)\) is at most \(1/4\) and tends to zero as \(p\to0\) or \(1\).
\end{proof}

Posterior contraction must first confine \(\beta\) to a region where enough fitted probabilities remain away from zero and one on informative design directions. Sparse restricted curvature is therefore both local and truth-dependent.

### Poisson curvature and tails

\begin{proposition}\label{proposition-poisson-curvature-and-tails}
For Poisson regression,
\[
b''(\eta)=e^\eta.
\]
Curvature can vanish for very negative predictors and explode for very positive predictors. A sufficient way to obtain uniform Taylor control is to bound
\[
\max_i|x_i^\top(\beta-\beta_0)|
\]
and the true intensity range.
\end{proposition}

\begin{proof}\label{proof-of-proposition-poisson-curvature-and-tails}
The log mass is \(y\eta-e^\eta-\log(y!)\). Differentiate \(b=e^\eta\) twice. Along the segment from \(\eta_0\) to \(\eta_0+u\) the third derivative is at most \(e^{\eta_0+|u|}\), giving Taylor error at most \(e^{\eta_0+|u|}|u|^3/6\). The two stated controls make this coefficient uniform.
\end{proof}

### Sparse GLM contraction

\begin{theorem}[schematic]\label{theorem-schematic}
Suppose \(\beta_0\) is \(s_0\)-sparse, the design satisfies a weighted restricted eigenvalue condition at truth, covariates are controlled, and a spike-and-slab prior satisfies the following conditions for the displayed prediction alternative. Put \(r=s_0\log p\to\infty\). Require a likelihood-ratio denominator at least \(e^{-Cr}\) with high probability, prior sieve tail at most \(e^{-(C+1)r}\), and a test on the sieve with vanishing null error and maximal miss probability at most \(e^{-(C+1)r}\). If
\[
s_0\log p=o(n),
\]
then
\[
\Pi\left(
\frac{\|X(\beta-\beta_0)\|_2}{\sqrt n}
>M\sqrt{\frac{s_0\log p}{n}}
\middle|Y
\right)\to0.
\]
If on the sieve \(\|Xv\|/\sqrt n\ge c\|v\|_2\) for all relevant differences \(v\), coefficient errors exceeding the prediction radius divided by \(c>0\) imply prediction failure. The discarded sieve mass also vanishes by the denominator bound.
\end{theorem}

\begin{proof}\label{proof-5}
On the denominator event, split the posterior probability into the test and the remaining numerator multiplied by \(e^{Cr}\). Taking expectations under truth, the latter is bounded by \(e^{Cr}\int_A E_\theta(1-\phi)\,\mathrm{d}\Pi(\theta)\) for the alternative \(A\), by Tonelli and change of law. Bound by the miss probability on the sieve and by one off it. This gives \(2e^{-r}\). The expected test and the probability of denominator failure vanish. Markov gives the claim.
\end{proof}

### Self-concordant likelihood control

\begin{proposition}\label{proposition-self-concordant-likelihood-control}
For logistic loss along direction \(u\), the third derivative satisfies
\[
|\nabla^3\ell_n(\beta)[u,u,u]|
\le
\max_i|x_i^\top u|\,
u^\top H_n(\beta)u.
\]
\end{proposition}

\begin{proof}\label{proof-6}
The third derivative is
\[
-\sum_i b'''(x_i^\top\beta)(x_i^\top u)^3.
\]
For logistic \(b\),
\[
|b'''(\eta)|\le b''(\eta).
\]
Factor one \(\max_i|x_i^\top u|\) and recognize the Hessian quadratic form.
\end{proof}

This generalized self-concordance controls Hessian change by local predictor displacement and can yield sharper LAN remainders than a global third-derivative bound.

### High-dimensional BvM scale

On a support of size \(s\), posterior local radius is typically
\[
\|\beta_S-\beta_{0,S}\|_2
=O_P(\sqrt{s/n}),
\]
conditional on support, or
\[
O_P(\sqrt{s\log p/n})
\]
uniformly across supports. A cubic remainder then suggests restrictions between
\(s\), \(\log p\), maximum row norm, and \(n\). The exact BvM condition differs between logistic, Poisson, and Gaussian models because their curvature derivatives differ.

### Separation and sparse priors

A proper sparse prior makes a logistic posterior proper under separation, but selection probabilities and moments can still be sensitive to slab tails. A thin slab may force finite estimates yet over-shrink true large coefficients; a very diffuse slab may create a large model-evidence penalty. Separation is therefore a regime in which prior choice remains first order rather than disappearing under BvM.

### Unknown dispersion and nuisance parameters

For noncanonical or overdispersed GLMs, dispersion and nuisance functions alter score covariance and information. A sparse BvM theorem for \(\beta\) must either estimate them fast enough, prove orthogonality, or include them in the local Gaussian block. Plugging in a dispersion estimate without accounting for its uncertainty is a separate approximation.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In Poisson regression shifting each linear predictor by at most \(\log 2\) puts the new weights between half and twice their original values. Summing weighted squared projections gives the same comparison for information quadratic forms.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does this create positive curvature along a design null vector?

\begin{hint}
Evaluate each squared projection.
\end{hint}

\begin{solution}
For \(Xv=0\) every \(x_i^\top v=0\), so the quadratic form remains zero regardless of the weights. Curvature stability cannot replace a design condition.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Castillo, Schmidt-Hieber and van der Vaart (2015), *Bayesian linear regression with sparse priors*, §2. Check the design and signal conditions for each target before adapting the Gaussian argument.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
