---
layout: note-detail
breadcrumb_child_label_en: "8. Robust models, missing data, and data collection"
breadcrumb_child_label_fr: "8. Modèles robustes, données manquantes et collecte"
breadcrumb_child_label_zh: "8. 稳健模型、缺失数据与数据收集"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/bayesian-regression-and-glms/"
note_next_url: "/notes/bayesian-statistics/posterior-predictive-checks-model-criticism/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Measure sensitivity to a missing-data assumption.
{: .note-learning-goal}

Robust Bayesian modeling changes the likelihood or prior so that inference is less brittle under outliers, missingness, or data-collection mechanisms.

### Heavy-tailed observation models

A common robust move is to replace Gaussian errors with heavier-tailed errors.

\begin{definition}\label{definition-heavy-tailed-observation-models}
The Student \(t_\nu\) error model can be represented as
\[
Y_i\mid\theta,\lambda_i\sim N(\theta,\sigma^2/\lambda_i),\qquad
\lambda_i\sim\operatorname{Gamma}(\nu/2,\nu/2).
\]
\end{definition}

\begin{proposition}\label{proposition-heavy-tailed-observation-models}
Integrating out \(\lambda_i\) gives the Student \(t_\nu\) density for \(Y_i-\theta\).
\end{proposition}

\begin{proof}
The normal density contributes \(\lambda_i^{1/2}\exp\{-\lambda_i(y_i-\theta)^2/(2\sigma^2)\}\). Multiplication by the gamma density gives a gamma kernel in \(\lambda_i\). Integrating the gamma kernel yields a power term of the form \((1+(y_i-\theta)^2/(\nu\sigma^2))^{-(\nu+1)/2}\).
\end{proof}

### Missing data mechanisms

Bayesian missing-data analysis models the unobserved data jointly with the observed data.

\begin{definition}\label{definition-missing-data-mechanisms}
Let \(Y=(Y_{\mathrm{obs}},Y_{\mathrm{mis}})\) and let \(R\) be the missingness pattern. The mechanism is missing at random if
\[
P(R\mid Y_{\mathrm{obs}},Y_{\mathrm{mis}},\psi)=P(R\mid Y_{\mathrm{obs}},\psi).
\]
\end{definition}

\begin{proposition}\label{proposition-missing-data-mechanisms}
Under missing at random and parameter distinctness between \(\theta\) and \(\psi\), likelihood-based inference for \(\theta\) may ignore the missingness mechanism.
\end{proposition}

\begin{proof}
The observed likelihood factors into a term involving \(\theta\) through \(\int p_\theta(y_{\mathrm{obs}},y_{\mathrm{mis}})\,\mathrm{d}y_{\mathrm{mis}}\) and a term involving \(\psi\) through the missingness model. If the parameter spaces are distinct and the prior factorizes, the posterior for \(\theta\) is proportional to the first factor times its prior.
\end{proof}

### Contamination neighborhoods

Robustness can be formalized by asking how posterior summaries change under local perturbations of the model.

\begin{remark}\label{remark-contamination-neighborhoods}
Mixture contamination, scale mixtures, and bounded-influence likelihoods all reduce sensitivity to observations that would dominate a thin-tailed Gaussian likelihood.
\end{remark}

### Data-collection design

The sampling design can be included in the joint law rather than treated as an afterthought.

\begin{proposition}\label{proposition-data-collection-design}
If the design is ignorable given observed covariates, then conditioning on the design variables can be sufficient for posterior inference about the response model.
\end{proposition}

\begin{proof}
This is the same factorization logic as missing-data ignorability: once the design likelihood involves no unknown parameter shared with the response model, it contributes only a multiplicative factor independent of the target parameter.
\end{proof}

### Student models as scale mixtures

\begin{theorem}\label{theorem-student-models-as-scale-mixtures}
If
\[
Y\mid\mu,\sigma^2,\lambda
\sim N(\mu,\sigma^2/\lambda),
\qquad
\lambda\sim\operatorname{Gamma}(\nu/2,\nu/2),
\]
then
\[
\frac{Y-\mu}{\sigma}\sim t_\nu.
\]
\end{theorem}

\begin{proof}
Integrating \(\lambda\) gives a density proportional to
\[
\int_0^\infty
\lambda^{1/2}
e^{-\lambda(y-\mu)^2/(2\sigma^2)}
\lambda^{\nu/2-1}e^{-\nu\lambda/2}
\,\mathrm{d}\lambda.
\]
The gamma integral equals a constant times
\[
\left\{1+\frac{(y-\mu)^2}{\nu\sigma^2}\right\}^{-(\nu+1)/2},
\]
the Student density.
\end{proof}

The latent precision \(\lambda_i\) becomes small for an outlying residual, reducing that observation's conditional influence. Robustness is achieved by modeling heavy tails, not by declaring inconvenient observations irrelevant.

### Contamination mixtures

\begin{definition}\label{definition-contamination-mixtures}
A two-component contamination model is
\[
Y_i\mid z_i,\theta
\sim(1-\epsilon)p_\theta(y_i)
+\epsilon q_\psi(y_i),
\qquad
z_i\sim\operatorname{Bernoulli}(\epsilon),
\]
where \(z_i=1\) marks the broad contamination component.
\end{definition}

\begin{proposition}\label{proposition-contamination-mixtures}
Conditional on parameters,
\[
P(z_i=1\mid y_i)
=\frac{\epsilon q_\psi(y_i)}
{(1-\epsilon)p_\theta(y_i)+\epsilon q_\psi(y_i)}.
\]
\end{proposition}

\begin{proof}
Apply Bayes' formula to the two mixture components.
\end{proof}

Posterior outlier probabilities depend on the specified alternative \(q_\psi\), the contamination rate prior, and separation between components. They are model-based classifications, not objective labels.

### Observed-data factorization

\begin{definition}\label{definition-observed-data-factorization}
Write complete data as
\(Y=(Y_{\mathrm{obs}},Y_{\mathrm{mis}})\) and missingness pattern \(R\). A selection model factors
\[
p(Y,R\mid\theta,\psi)
=p(Y\mid\theta)p(R\mid Y,\psi).
\]
Missingness is:

- MCAR if \(p(R\mid Y,\psi)=p(R\mid\psi)\);
- MAR if \(p(R\mid Y,\psi)=p(R\mid Y_{\mathrm{obs}},\psi)\);
- MNAR when dependence on \(Y_{\mathrm{mis}}\) remains.
\end{definition}

\begin{theorem}[Bayesian ignorability]\label{theorem-bayesian-ignorability}
Suppose missingness is MAR, the parameters \(\theta\) and \(\psi\) are distinct, and the prior factors as
\(\pi(\theta,\psi)=\pi(\theta)\pi(\psi)\). Then
\[
\pi(\theta\mid Y_{\mathrm{obs}},R)
\propto
\pi(\theta)
\int p(Y_{\mathrm{obs}},Y_{\mathrm{mis}}\mid\theta)
\,\mathrm{d}Y_{\mathrm{mis}},
\]
so the missingness model is ignorable for posterior inference on \(\theta\).
\end{theorem}

\begin{proof}
The observed likelihood is
\[
\int
p(Y\mid\theta)
p(R\mid Y_{\mathrm{obs}},\psi)
\pi(\theta)\pi(\psi)
\,\mathrm{d}Y_{\mathrm{mis}}\,\mathrm{d}\psi.
\]
The missingness factor does not depend on \(Y_{\mathrm{mis}}\) or \(\theta\), so the integral factors into a \(\theta\)-free term times the displayed observed-data likelihood.
\end{proof}

### Data augmentation

\begin{proposition}\label{proposition-data-augmentation}
Alternating draws
\[
Y_{\mathrm{mis}}^{(s+1)}
\sim p(Y_{\mathrm{mis}}\mid
Y_{\mathrm{obs}},R,\theta^{(s)}),
\]
\[
\theta^{(s+1)}
\sim p(\theta\mid
Y_{\mathrm{obs}},Y_{\mathrm{mis}}^{(s+1)})
\]
define a Gibbs chain with invariant distribution
\[
p(\theta,Y_{\mathrm{mis}}
\mid Y_{\mathrm{obs}},R).
\]
\end{proposition}

\begin{proof}
The two updates are the full conditionals of the augmented posterior. Invariance follows from the Gibbs-kernel argument.
\end{proof}

### Nonidentifiability under MNAR

\begin{proposition}\label{proposition-nonidentifiability-under-mnar}
Without restrictions, the observed law of \((Y_{\mathrm{obs}},R)\) does not identify both the full-data distribution and an MNAR selection mechanism.
\end{proposition}

\begin{proof}
In the simplest binary case, observed data identify
\[
P(R=1,Y=1),\quad P(R=1,Y=0),\quad P(R=0).
\]
They do not identify the split
\[
P(R=0,Y=1)+P(R=0,Y=0)=P(R=0).
\]
Any split can be paired with a corresponding outcome distribution and response mechanism to produce the same observed law.
\end{proof}

MNAR analysis therefore requires sensitivity parameters, exclusion restrictions, validation data, or a scientifically justified joint model. Posterior concentration around one extrapolation does not create identification.

### Bayesian design and stopping

A full Bayesian design averages utilities over the prior predictive:
\[
U(d)
=E_{Y\sim m_d}
\left[
\max_a E\{u(\theta,a,d)\mid Y,d\}
\right]
-c(d).
\]
Adaptive designs update after interim data and choose the next design action. If the stopping rule depends only on observed data and has no parameter-dependent factor beyond the likelihood, posterior inference conditional on the realized data obeys the likelihood principle. Operating characteristics such as type-I error, power, and sample-size distribution still depend on the stopping rule and remain essential for regulatory or repeated-use evaluation.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If 80% respond and 60% of respondents report success, the population proportion is \(0.48+0.2q\) where \(q\) is success among nonrespondents. Data alone allow \([0.48,0.68]\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Which missing-group proportions reverse a conclusion of majority success?

\begin{hint}
Solve against one half.
\end{hint}

\begin{solution}
A majority requires \(0.48+0.2q>0.5\), hence \(q>0.1\). The boundary gives a tie. A posterior concentrating solely from observed responses cannot establish this inequality without restrictions on \(q\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapters 8 and 18 on data collection and missing values.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
