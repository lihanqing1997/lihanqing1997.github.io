---
layout: note-detail
breadcrumb_child_label_en: "11. Monte Carlo integration and simulation error"
breadcrumb_child_label_fr: "11. Intégration de Monte Carlo et erreur de simulation"
breadcrumb_child_label_zh: "11. 蒙特卡罗积分与模拟误差"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/model-comparison-cross-validation-bayes-factors/"
note_next_url: "/notes/bayesian-statistics/markov-chain-monte-carlo/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Budget draws for a rare posterior event.
{: .note-learning-goal}

Monte Carlo methods approximate posterior expectations by random averages. The target is mathematical integration; simulation error must therefore be quantified like any other approximation error.

### Posterior expectations as integrals

Most Bayesian summaries are expectations under the posterior.

\begin{definition}\label{definition-posterior-expectations-as-integrals}
For a posterior \(\Pi(\mathrm{d}\theta\mid X)\) and integrable function \(g\), the target is
\[
I=\int g(\theta)\Pi(\mathrm{d}\theta\mid X).
\]
Given draws \(\theta_1,\ldots,\theta_N\), the Monte Carlo estimator is \(\hat I_N=N^{-1}\sum_{s=1}^N g(\theta_s)\).
\end{definition}

\begin{theorem}\label{theorem-posterior-expectations-as-integrals}
If \(\theta_s\) are iid from the posterior and \(\mathbb E|g(\theta)|<\infty\), then \(\hat I_N\to I\) almost surely.
\end{theorem}

\begin{proof}\label{proof-1}
This is the strong law of large numbers applied to the iid sequence \(g(\theta_s)\).
\end{proof}

### Monte Carlo central limit theorem

Error bars require second moments, not just consistency.

\begin{proposition}\label{proposition-monte-carlo-central-limit-theorem}
If \(\operatorname{Var}\{g(\theta)\}<\infty\), then
\[
\sqrt N(\hat I_N-I)\Rightarrow N(0,\operatorname{Var}\{g(\theta)\}).
\]
\end{proposition}

\begin{proof}\label{proof-2}
Apply the classical central limit theorem to \(g(\theta_s)\). A consistent estimate of the variance gives standard Monte Carlo error estimates.
\end{proof}

### Importance sampling

Importance sampling changes the simulation law but corrects the integral with weights.

\begin{definition}\label{definition-importance-sampling}
If \(q\) dominates the posterior density \(\pi\), then
\[
I=\frac{\int g(\theta)w(\theta)q(\theta)\,\mathrm{d}\theta}{\int w(\theta)q(\theta)\,\mathrm{d}\theta},
\qquad w(\theta)=\frac{\pi(\theta\mid X)}{q(\theta)}.
\]
\end{definition}

\begin{remark}\label{remark-importance-sampling}
Importance sampling fails when the weight distribution has heavy tails. A proposal must cover the posterior tails at least as well as the target.
\end{remark}

### Effective sample size

Effective sample size is a diagnostic for weight or dependence degeneracy, not a new theorem about the posterior.

\begin{proposition}\label{proposition-effective-sample-size}
For normalized importance weights \(\bar w_s=w_s/\sum_r w_r\), the common diagnostic
\[
N_{\mathrm{eff}}=\frac{1}{\sum_s\bar w_s^2}
\]
equals \(N\) for equal weights and approaches \(1\) when one draw dominates.
\end{proposition}

\begin{proof}\label{proof-3}
The expression is the reciprocal of the squared \(\ell^2\)-norm of the normalized weight vector. It is maximized by the uniform vector and minimized by a point mass.
\end{proof}

### Independent Monte Carlo error

\begin{theorem}\label{theorem-independent-monte-carlo-error}
Let
\(\theta_1,\ldots,\theta_N\stackrel{\mathrm{iid}}{\sim}\Pi(\cdot\mid x)\) and
\[
\mu=E\{g(\theta)\mid x\},\qquad
\sigma_g^2=\operatorname{Var}\{g(\theta)\mid x\}<\infty.
\]
Then
\[
\widehat\mu_N=\frac1N\sum_{s=1}^Ng(\theta_s)
\]
is unbiased,
\[
\operatorname{Var}(\widehat\mu_N\mid x)
=\frac{\sigma_g^2}{N},
\]
and
\[
\sqrt N(\widehat\mu_N-\mu)
\Rightarrow N(0,\sigma_g^2).
\]
\end{theorem}

\begin{proof}\label{proof-4}
Linearity gives unbiasedness. Independence eliminates cross-covariances, giving the variance. The iid central limit theorem gives the Gaussian limit.
\end{proof}

\begin{corollary}\label{corollary-independent-monte-carlo-error}
With sample variance
\[
s_g^2=\frac1{N-1}\sum_s\{g(\theta_s)-\widehat\mu_N\}^2,
\]
a Monte Carlo standard error is
\[
\operatorname{MCSE}(\widehat\mu_N)=s_g/\sqrt N.
\]
This measures numerical integration uncertainty conditional on the observed data; it is distinct from posterior standard deviation \(\sigma_g\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-independent-monte-carlo-error}
Independence makes the variance of the sum \(N\sigma_g^2\). Division by \(N^2\) gives the variance of the mean. Since \(s_g^2=N(\overline{g^2}-\bar g^2)/(N-1)\), the two laws of large numbers under finite second moment give \(s_g^2\to\sigma_g^2\) almost surely. Substitute and take the square root.
\end{proof}

### Estimating tail probabilities and quantiles

\begin{proposition}\label{proposition-estimating-tail-probabilities-and-quantiles}
For posterior event \(A\), the Monte Carlo estimator
\[
\widehat p_N=\frac1N\sum_s1\{\theta_s\in A\}
\]
has standard error approximately
\[
\sqrt{\frac{p(1-p)}{N}}.
\]
To estimate a small probability \(p\) with relative standard error at most \(r\), one needs approximately
\[
N\ge\frac{1-p}{pr^2}
\]
independent draws.
\end{proposition}

\begin{proof}\label{proof-5}
The indicators are Bernoulli\((p)\), so
\(\operatorname{Var}(\widehat p_N)=p(1-p)/N\). Divide its standard deviation by \(p\) and solve the inequality.
\end{proof}

Tail accuracy can therefore require far more draws than posterior means. A statement about a \(0.001\) posterior tail based on a few thousand draws is numerically fragile even if the chain otherwise appears stable.

### Importance sampling identities

\begin{theorem}\label{theorem-importance-sampling-identities}
Let the posterior density be
\[
\pi(\theta\mid x)=\frac{\widetilde\pi(\theta)}{Z},
\qquad
Z=\int\widetilde\pi(\theta)\,\mathrm{d}\theta,
\]
and let proposal \(q\) dominate \(\widetilde\pi\). If
\(\theta_s\stackrel{\mathrm{iid}}{\sim}q\) and
\[
w(\theta)=\frac{\widetilde\pi(\theta)}{q(\theta)},
\]
then the self-normalized estimator
\[
\widehat\mu_{\mathrm{SN}}
=\frac{\sum_sw_sg(\theta_s)}{\sum_sw_s}
\]
converges almost surely to
\(E_\pi g\), provided \(E_q|wg|<\infty\) and \(E_qw<\infty\).
\end{theorem}

\begin{proof}\label{proof-6}
The strong law gives
\[
\frac1N\sum_sw_sg(\theta_s)
\to E_q(wg)=Z E_\pi g,
\]
\[
\frac1N\sum_sw_s\to E_qw=Z.
\]
Their ratio converges to \(E_\pi g\).
\end{proof}

\begin{theorem}[self-normalized IS CLT]\label{theorem-self-normalized-is-clt}
If
\[
E_q\left[
w(\theta)^2\{g(\theta)-\mu\}^2
\right]<\infty,
\]
then
\[
\sqrt N(\widehat\mu_{\mathrm{SN}}-\mu)
\Rightarrow
N\left(
0,\
\frac{
E_q[w^2(g-\mu)^2]}
{(E_qw)^2}
\right).
\]
\end{theorem}

\begin{proof}\label{proof-7}
Apply the bivariate CLT to sample means of \((wg,w)\), then the delta method to the ratio map \(a/b\). The gradient at
\((ZE_\pi g,Z)\) is \((1/Z,-\mu/Z)\), producing the displayed variance.
\end{proof}

### Weight-tail diagnostics

The heuristic
\[
N_{\mathrm{eff}}
=\frac{(\sum_sw_s)^2}{\sum_sw_s^2}
\]
summarizes weight concentration but is not a universal variance formula. Two integrands can have very different errors under the same weights. More fundamentally, if
\[
E_qw^2=\infty,
\]
the ordinary importance-sampling CLT can fail. A proposal must have tails at least as heavy as the target in every important direction.

\begin{example}\label{example-weight-tail-diagnostics}
Target \(N(0,1)\) with proposal \(N(0,\sigma^2)\). The second weight moment is finite only when
\[
\sigma^2>\frac12.
\]
Indeed,
\[
E_qw^2
\propto\int
\exp\left\{-\theta^2+
\frac{\theta^2}{2\sigma^2}\right\}
\mathrm{d}\theta,
\]
which is integrable exactly when
\(1-1/(2\sigma^2)>0\). An overly narrow proposal can therefore have infinite variance despite covering the target mode.
\end{example}

### Bridge sampling for normalizing constants

\begin{proposition}[bridge identity]\label{proposition-bridge-identity}
Let
\(\widetilde\pi_1,\widetilde\pi_0\) have normalizing constants \(Z_1,Z_0\), and let \(h>0\). Then
\[
\frac{Z_1}{Z_0}
=\frac{
E_{\pi_0}\{h(\theta)\widetilde\pi_1(\theta)\}
}{
E_{\pi_1}\{h(\theta)\widetilde\pi_0(\theta)\}
}.
\]
\end{proposition}

\begin{proof}\label{proof-8}
Both numerator and denominator integrate the common quantity
\(h(\theta)\widetilde\pi_0(\theta)\widetilde\pi_1(\theta)\); the first is divided by \(Z_0\) and the second by \(Z_1\). Taking their ratio gives \(Z_1/Z_0\).
\end{proof}

Bridge sampling can estimate marginal likelihoods when posterior and reference samples overlap well. Harmonic-mean estimators correspond to a poor bridge and often have infinite variance; they should not be used merely because they require no additional simulation.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For an event of mass \(p\) estimated by \(N\) independent indicators, relative standard error is \(\sqrt{(1-p)/(Np)}\). At \(p=0.01\) and \(N=10^4\) it is about 0.10.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How many draws give relative standard error at most 5% if \(p=0.001\)?

\begin{hint}
Square the relative error bound.
\end{hint}

\begin{solution}
Require \(N\ge0.999/(0.001\cdot0.05^2)=399600\). This is a precision calculation under independence, not a guarantee for dependent simulation.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapter 10 on simulation error.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
