---
layout: note-detail
breadcrumb_child_label_en: "14. Efficient influence functions"
breadcrumb_child_label_fr: "14. Fonctions d’influence efficaces"
breadcrumb_child_label_zh: "14. 有效影响函数"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/doubly-robust-estimation/"
note_next_url: "/notes/causal-inference/instrumental-variables/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Evaluate an influence-function contribution.
{: .note-learning-goal}

Efficient influence functions connect causal identification to semiparametric estimation. They provide the first-order derivative of a target functional, the efficiency bound, an estimating equation, and the correction used by one-step and targeted estimators.

### Regular parametric submodels

\begin{definition}\label{definition-regular-parametric-submodels}
A regular parametric submodel
\(\{P_\varepsilon:|\varepsilon|<\delta\}\) through \(P=P_0\) has score
\[
s(O)=
\left.\frac{\partial}{\partial\varepsilon}
\log p_\varepsilon(O)\right|_{\varepsilon=0},
\qquad Ps=0,\quad Ps^2<\infty.
\]
\end{definition}

\begin{definition}\label{definition-regular-parametric-submodels-2}
A functional \(\Psi(P)\) is pathwise differentiable at \(P\) if there exists
\(\phi_P\in L_0^2(P)\) such that for every regular submodel,
\[
\left.\frac{\mathrm{d}}{\mathrm{d}\varepsilon}
\Psi(P_\varepsilon)\right|_0
=P(\phi_Ps).
\]
Any such \(\phi_P\) in the tangent space is an influence function; the canonical gradient is the one in the closure of the tangent space with minimum variance.
\end{definition}

### Efficient influence function for a treatment-specific mean

\begin{theorem}\label{theorem-efficient-influence-function-for-a-treatment-specific-mean}
In the nonparametric observed-data model,
\[
\Psi_a(P)=\mathbb E\{m_a(X)\}
\]
has efficient influence function
\[
\phi_a(O)=
\frac{\mathbf1(A=a)}{p_a(X)}
\{Y-m_a(X)\}+m_a(X)-\Psi_a(P),
\]
where \(p_1=e\) and \(p_0=1-e\).
\end{theorem}

\begin{proof}\label{proof-1}
Factor
\(p(o)=p(y\mid a,x)p(a\mid x)p(x)\), so every score decomposes orthogonally as
\(s=s_Y+s_A+s_X\). Perturbing \(p(y\mid a,x)\) differentiates \(m_a(x)\):
\[
\dot m_a(x)=
\mathbb E[\{Y-m_a(x)\}s_Y\mid A=a,X=x].
\]
Weighting by \(\mathbf1(A=a)/p_a(X)\) reproduces its integral against \(P_X\). Perturbing \(P_X\) contributes
\(P[\{m_a(X)-\Psi_a\}s_X]\). The functional does not depend on the treatment mechanism, and the candidate is orthogonal to \(s_A\). Summing gives
\(P(\phi_as)\) for every score.
\end{proof}

\begin{corollary}\label{corollary-efficient-influence-function-for-a-treatment-specific-mean}
The ATE efficient influence function is
\[
\phi_\tau(O)=
\frac{A\{Y-m_1(X)\}}{e(X)}
-\frac{(1-A)\{Y-m_0(X)\}}{1-e(X)}
+m_1(X)-m_0(X)-\tau.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-efficient-influence-function-for-a-treatment-specific-mean}
Since \(\tau=\Psi_1-\Psi_0\), for each admissible score the derivative equals \(P[(\phi_1-\phi_0)s]\) by linearity. Both gradients belong to the closed tangent space, so their difference does too. Substitute \(p_1=e\), \(p_0=1-e\) and \(1\{A=0\}=1-A\). The subtraction gives the negative control residual and the centering term \(-\tau\). This requires square integrability of the weighted residuals for a finite efficiency bound.
\end{proof}

### The efficiency bound

\begin{theorem}\label{theorem-the-efficiency-bound}
Every regular asymptotically linear estimator of \(\tau\) in the nonparametric model has asymptotic variance at least
\[
V_{\mathrm{eff}}=P\phi_\tau^2.
\]
An estimator with expansion
\[
\widehat\tau-\tau=P_n\phi_\tau+o_P(n^{-1/2})
\]
attains the bound.
\end{theorem}

\begin{proof}\label{proof-2}
Suppose \(\phi_\tau\in L_2(P)\) and let \(g\) be the centered square-integrable influence function of a regular estimator. On any differentiable parametric submodel with score \(s\), joint asymptotic normality of the sums of \(g\) and \(s\) gives covariance \(P(gs)\). Under a local shift \(h\) the third lemma shifts the first sum's limiting mean by \(hP(gs)\).

Regularity requires this shift to equal the first-order change of the target, \(hP(\phi_\tau s)\). Thus \(g-\phi_\tau\) is orthogonal to every score, hence to the closed tangent space. The canonical gradient belongs to that space, so \(Pg^2=P\phi_\tau^2+P(g-\phi_\tau)^2\). The nonnegative second term gives the bound. With the displayed expansion the CLT for the centered gradient gives variance \(P\phi_\tau^2\) directly.
\end{proof}

### Variance decomposition

\begin{proposition}\label{proposition-variance-decomposition}
\[
V_{\mathrm{eff}}=
\mathbb E\left[
\frac{\sigma_1^2(X)}{e(X)}
+\frac{\sigma_0^2(X)}{1-e(X)}
+\{\tau(X)-\tau\}^2
\right].
\]
\end{proposition}

\begin{proof}\label{proof-3}
Conditional on \(X\), the two residual terms are mutually exclusive, centered, and have variances
\(\sigma_1^2/e\) and \(\sigma_0^2/(1-e)\). The remaining conditional mean is \(\tau(X)-\tau\). Apply total variance.
\end{proof}

### One-step construction

\begin{definition}\label{definition-one-step-construction}
Given an initial plug-in
\(\Psi(\widehat P)\), the one-step estimator is
\[
\widehat\Psi_{\mathrm{1step}}
=\Psi(\widehat P)+P_n\phi_{\widehat P}.
\]
\end{definition}

For the ATE this simplifies algebraically to AIPW. The correction estimates the first-order plug-in bias. Its residual bias is the second-order remainder controlled by products of nuisance errors.

### Von Mises expansion

\begin{theorem}\label{theorem-von-mises-expansion}
For a pathwise differentiable functional,
\[
\Psi(\widehat P)-\Psi(P)
=-P\phi_{\widehat P}+\operatorname{Rem}_2(\widehat P,P)
\]
under the convention \(\widehat P\phi_{\widehat P}=0\). Therefore
\[
\widehat\Psi_{\mathrm{1step}}-\Psi(P)
=(P_n-P)\phi_P+
(P_n-P)(\phi_{\widehat P}-\phi_P)
+\operatorname{Rem}_2.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Define the remainder by \(\operatorname{Rem}_2=\Psi(\widehat P)-\Psi(P)+P\phi_{\widehat P}\) whenever these expectations exist. The first equality is then exact. Adding \(P_n\phi_{\widehat P}\) gives the empirical difference applied to \(\phi_{\widehat P}\). Insert and subtract \(\phi_P\) inside this difference to obtain the second display. Pathwise differentiability by itself supplies no quadratic rate for this remainder.

For the ATE, condition on the fitted functions and integrate over a fresh observation with law \(P\). Write \(d_a=\widehat m_a-m_a\). The fitted mean contrast contributes \(d_1-d_0\) after subtracting the true contrast. The two residual corrections contribute \(-e d_1/\widehat e\) and \((1-e)d_0/(1-\widehat e)\). The fitted centering constant cancels \(\Psi(\widehat P)\). Collecting terms yields exactly
\[
P\left[(\widehat e-e)\left\{\frac{d_1}{\widehat e}+\frac{d_0}{1-\widehat e}\right\}\right].
\]
If fitted probabilities stay in \([c,1-c]\), Cauchy–Schwarz bounds its magnitude by \(\|\widehat e-e\|_2(\|d_1\|_2+\|d_0\|_2)/c\).
\end{proof}

### Nonregular targets

\begin{example}\label{example-nonregular-targets}
The optimal treatment value
\[
\Psi(P)=\mathbb E\max\{m_1(X),m_0(X)\}
\]
can fail to be pathwise differentiable when regular submodels can perturb the two conditional means separately on a set of positive probability where
\(m_1(X)=m_0(X)\). The maximizing treatment changes discontinuously under local perturbations. Ordinary influence-function normal inference can fail without a margin condition or a smoothed target.
\end{example}

### Influence curves as diagnostics

Estimated influence values reveal which observations dominate uncertainty, especially under weak overlap. A few enormous values indicate that nominal asymptotic normality may be fragile. Their empirical variance estimates asymptotic variance, but this estimate is reliable only if nuisance remainder and tail conditions are controlled.

For the general tangent-space and convolution theory behind efficiency bounds, see <a href="{{ '/notes/statistical-inference/semiparametric-inference-interface/' | relative_url }}">the semiparametric inference interface</a>.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For treatment probability 0.25, treated outcome 8, treated regression 6, control regression 3 and ATE 2, the ATE influence value is \(3-2+(8-6)/0.25=9\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Evaluate a control with outcome 6 at the same covariate.

\begin{hint}
Use the negative control residual.
\end{hint}

\begin{solution}
The value is \(3-2-(6-3)/0.75=-3\). The smaller treated probability amplifies treated residuals more.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bang and Robins (2005), *Doubly Robust Estimation in Missing Data and Causal Inference Models*. Identify the regression correction and the observation weights.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
