---
layout: note-detail
breadcrumb_child_label_en: "5. Maximum likelihood estimation"
breadcrumb_child_label_fr: "5. Estimation par maximum de vraisemblance"
breadcrumb_child_label_zh: "5. 最大似然估计"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/point-estimation-principles/"
note_next_url: "/notes/statistical-inference/asymptotic-tools/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Separate a likelihood supremum from an attained maximum.
{: .note-learning-goal}

Maximum likelihood turns the sample log-likelihood into a random optimization problem. Its familiar Gaussian limit is not a consequence of maximization alone: it combines identification of the population criterion, uniform stochastic convergence, local differentiability, a score central limit theorem, and nonsingular information.

### Exact and approximate maximizers

\begin{definition}\label{definition-exact-and-approximate-maximizers}
An exact maximum-likelihood estimator satisfies
\[
\ell_n(\hat\theta_n)=\sup_{\theta\in\Theta}\ell_n(\theta).
\]
For consistency it is enough that
\[
\ell_n(\hat\theta_n)\ge\sup_{\theta\in\Theta}\ell_n(\theta)-o_p(n),
\]
while root-\(n\) distribution theory commonly requires an optimization error \(o_p(1)\) on the log-likelihood scale.
\end{definition}

An exact maximizer need not exist on a noncompact or open parameter space. A measurable approximate maximizer is therefore the natural asymptotic object. In mixture models the likelihood may even be unbounded, so constraints or penalties are part of the model specification rather than mere numerical conveniences.

\begin{proposition}[Invariance of the MLE]\label{proposition-invariance-of-the-mle}
If \(\hat\theta\) maximizes \(L(\theta;x)\) and \(\psi=g(\theta)\), then the profile MLE
\[
\hat\psi\in\arg\max_{\psi}\sup_{\theta:g(\theta)=\psi}L(\theta;x)
\]
contains \(g(\hat\theta)\). If \(g\) is one-to-one, \(\hat\psi=g(\hat\theta)\).
\end{proposition}

\begin{proof}\label{proof-1}
The fiber containing \(\hat\theta\) has profile likelihood at least \(L(\hat\theta;x)\), while no fiber can have a larger value than the global supremum. Hence \(g(\hat\theta)\) is a profile maximizer.
\end{proof}

### Consistency by separation of the population criterion

\begin{theorem}[Argmax consistency theorem]\label{theorem-argmax-consistency-theorem}
Let \(M_n:\Theta\to\mathbb R\) be random criteria and \(M:\Theta\to\mathbb R\). Suppose, for every \(\varepsilon>0\),
\[
\sup_{\theta\in\Theta}|M_n(\theta)-M(\theta)|\to_p0,
\]
\[
M(\theta_0)>
\sup_{\{\theta:d(\theta,\theta_0)\ge\varepsilon\}}M(\theta),
\]
and
\[
M_n(\hat\theta_n)\ge\sup_{\theta\in\Theta}M_n(\theta)-o_p(1).
\]
Then \(\hat\theta_n\to_p\theta_0\).
\end{theorem}

\begin{proof}\label{proof-2}
Fix \(\varepsilon>0\) and let
\[
3\delta=M(\theta_0)-
\sup_{d(\theta,\theta_0)\ge\varepsilon}M(\theta)>0.
\]
On the event \(\sup_\theta|M_n-M|\lt\delta\) and with optimization error below \(\delta\),
\[
M_n(\hat\theta_n)\ge M_n(\theta_0)-\delta
>M(\theta_0)-2\delta,
\]
whereas every \(\theta\) outside the \(\varepsilon\)-ball satisfies
\[
M_n(\theta)\le M(\theta)+\delta
\le M(\theta_0)-2\delta.
\]
Hence \(\hat\theta_n\) lies inside the ball. The event has probability tending to one.
\end{proof}

For i.i.d. likelihood, take \(M_n(\theta)=P_n\log p_\theta\) and \(M(\theta)=P_0\log p_\theta\). Under correct specification, the Kullback-Leibler identity makes \(\theta_0\) the unique maximizer when the model is identifiable. A uniform law of large numbers supplies the first condition; compactness plus continuity is a convenient sufficient route, not an indispensable assumption.

\begin{example}[Bernoulli likelihood]\label{example-bernoulli-likelihood}
If \(S_n=\sum_iX_i\), then
\[
\ell_n(p)=S_n\log p+(n-S_n)\log(1-p).
\]
For \(0\lt S_n\lt n\), the score vanishes at \(\hat p=S_n/n\), and
\[
\ell_n''(p)=-\frac{S_n}{p^2}-\frac{n-S_n}{(1-p)^2}\lt0.
\]
At \(S_n=0\) or \(n\), the maximizer lies on the boundary. The law of large numbers still gives \(\hat p\to p_0\).
\end{example}

### Root-\(n\) expansion

\begin{theorem}[Asymptotic normality of a regular MLE]\label{theorem-asymptotic-normality-of-a-regular-mle}
Let \(\theta_0\) be an interior point. Assume \(\hat\theta_n\to_p\theta_0\), \(S_n(\hat\theta_n)=o_p(\sqrt n)\), and, uniformly for \(\theta\) in a shrinking neighborhood of \(\theta_0\),
\[
-\frac1n\nabla_\theta^2\ell_n(\theta)\to_p I(\theta_0),
\]
where \(I(\theta_0)\) is nonsingular. If
\[
\frac1{\sqrt n}S_n(\theta_0)\rightsquigarrow
N\{0,I(\theta_0)\},
\]
then
\[
\sqrt n(\hat\theta_n-\theta_0)
=I(\theta_0)^{-1}\frac1{\sqrt n}S_n(\theta_0)+o_p(1)
\rightsquigarrow N\{0,I(\theta_0)^{-1}\}.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Taylor's theorem in integral form gives
\[
S_n(\hat\theta_n)
=S_n(\theta_0)
+\left\{\int_0^1\nabla^2\ell_n(
\theta_0+t(\hat\theta_n-\theta_0))\,\mathrm{d}t\right\}
(\hat\theta_n-\theta_0).
\]
Divide by \(\sqrt n\), move the Hessian term to the other side, and use consistency plus the uniform Hessian convergence. The inverse converges to \(I(\theta_0)^{-1}\); the approximate score equation and Slutsky's theorem yield the expansion and limit.
\end{proof}

\begin{corollary}[estimated covariance]\label{corollary-estimated-covariance}
If
\[
\hat I_n=-n^{-1}\nabla^2\ell_n(\hat\theta_n)\to_pI(\theta_0),
\]
then
\[
\hat I_n^{1/2}\sqrt n(\hat\theta_n-\theta_0)
\rightsquigarrow N(0,I_d).
\]
The inverse observed information \(J_n(\hat\theta_n)^{-1}\) estimates the first-order asymptotic covariance of \(\hat\theta_n\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-estimated-covariance}
Under the preceding MLE limit with positive definite information, continuity of the symmetric square root yields \(\hat I_n^{1/2}\to_P I^{1/2}\). Slutsky gives covariance \(I^{1/2}I^{-1}I^{1/2}=I_d\) for the limit. Also \(nJ_n^{-1}=\hat I_n^{-1}\to_P I^{-1}\) by continuity of inversion. This estimates the asymptotic covariance at the stated scale. Convergence of actual second moments requires separate tail control.
\end{proof}

### Local quadratic likelihood

For bounded \(h\), regularity gives the expansion
\[
\ell_n(\theta_0+h/\sqrt n)-\ell_n(\theta_0)
=h^\top\Delta_n-\frac12h^\top I(\theta_0)h+o_p(1),
\qquad
\Delta_n=\frac1{\sqrt n}S_n(\theta_0).
\]
Maximizing the quadratic approximation gives \(h=I^{-1}\Delta_n\), exactly the influence expansion above. This local likelihood geometry becomes the local asymptotic normality property on page 25.

### Nuisance parameters and profile likelihood

Write \(\theta=(\psi^\top,\lambda^\top)^\top\). For fixed \(\psi\), let
\[
\hat\lambda_\psi\in\arg\max_\lambda\ell_n(\psi,\lambda),
\qquad
\ell_n^{\mathrm{prof}}(\psi)=\ell_n(\psi,\hat\lambda_\psi).
\]
The profile score has first-order information equal to the Schur complement
\[
I_{\psi\cdot\lambda}
=I_{\psi\psi}
-I_{\psi\lambda}I_{\lambda\lambda}^{-1}I_{\lambda\psi}.
\]
This is smaller than \(I_{\psi\psi}\): estimating nuisance parameters consumes information.

\begin{proposition}[Profile-score identity]\label{proposition-profile-score-identity}
At points where \(\hat\lambda_\psi\) is differentiable and solves \(\partial_\lambda\ell_n(\psi,\hat\lambda_\psi)=0\),
\[
\frac{\mathrm{d}}{\mathrm{d}\psi}\ell_n^{\mathrm{prof}}(\psi)
=\partial_\psi\ell_n(\psi,\hat\lambda_\psi).
\]
\end{proposition}

\begin{proof}\label{proof-4}
The chain rule gives
\[
\frac{\mathrm{d}}{\mathrm{d}\psi}\ell_n(\psi,\hat\lambda_\psi)
=\partial_\psi\ell_n+
\partial_\lambda\ell_n\,D\hat\lambda_\psi.
\]
The second term vanishes by the constrained score equation.
\end{proof}

### Boundary and singular likelihoods

If \(\theta_0\) lies on a boundary, the local parameter set is a cone rather than all of \(\mathbb R^d\); likelihood-ratio limits may be mixtures of chi-square laws. If information is singular, the quadratic approximation cannot identify all directions and rates can differ from \(\sqrt n\). In finite mixtures, change-points, support-boundary models, and weakly identified models, the regular MLE theorem must not be invoked by analogy. The local geometry of the particular experiment determines the rate and limit.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(n\) successes the Bernoulli likelihood \(p^n\) increases up to one. On \((0,1)\) it has no maximizer. On \([0,1]\) the maximum lies at one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
For \(0<p<1\), how often does the open-model MLE fail to exist?

\begin{hint}
Identify both extreme samples.
\end{hint}

\begin{solution}
Only all successes and all failures lack an interior solution, since otherwise the strictly concave log likelihood has its zero score at the sample proportion. Their total probability is \(p^n+(1-p)^n\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Casella and Berger (2002), *Statistical Inference*, 2nd ed., Chapter 7 on point estimation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
