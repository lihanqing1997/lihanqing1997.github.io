---
layout: note-detail
breadcrumb_child_label_en: "27. Semiparametric inference interface"
breadcrumb_child_label_fr: "27. Interface avec l’inférence semiparamétrique"
breadcrumb_child_label_zh: "27. 半参数推断接口"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/efficiency-theory/"
note_next_url: "/notes/statistical-inference/nonparametric-inference-interface/"
note_kind: chapter
note_chapter: 27
---
{% capture lesson %}

**Learning goal.** Check a product-rate requirement for a nuisance remainder.
{: .note-learning-goal}

Semiparametric models contain a finite-dimensional target and an infinite-dimensional nuisance law. Their first-order geometry lives in the Hilbert space \(L_0^2(P)\). Scores generate tangent directions, pathwise derivatives identify influence functions, and orthogonal projection produces the unique influence function with minimum variance.

### Regular parametric submodels

\begin{definition}\label{definition-regular-parametric-submodels}
Let \(\mathcal P\) be a model containing \(P\). A one-dimensional regular parametric submodel through \(P\) is a path \(\{P_t:|t|\lt\varepsilon\}\subseteq\mathcal P\), \(P_0=P\), that is quadratic-mean differentiable at zero:
\[
\int\left[
\sqrt{\mathrm{d}P_t}
-\sqrt{\mathrm{d}P}
-\frac t2s\sqrt{\mathrm{d}P}
\right]^2=o(t^2)
\]
for a score \(s\in L_0^2(P)\).
\end{definition}

\begin{definition}[tangent space]\label{definition-tangent-space}
The tangent set is the collection of scores of regular submodels through \(P\). Its closed linear span in \(L_0^2(P)\) is the tangent space \(\mathcal T_P\).
\end{definition}

The closure matters because information bounds are Hilbert-space projection problems. In a fully nonparametric dominated model, \(\mathcal T_P\) is often all of \(L_0^2(P)\); restrictions such as known propensity scores, moment conditions, or conditional independence reduce it.

### Pathwise differentiability

\begin{definition}\label{definition-pathwise-differentiability}
A scalar functional \(\Psi:\mathcal P\to\mathbb R\) is pathwise differentiable at \(P\) if there exists \(\phi\in L_0^2(P)\) such that, along every regular submodel with score \(s\),
\[
\left.\frac{\mathrm{d}}{\mathrm{d}t}
\Psi(P_t)\right|_{t=0}
=P(\phi s).
\]
Any such \(\phi\) is an influence function for \(\Psi\) relative to the model.
\end{definition}

The derivative is a continuous linear functional on the tangent space. By the Riesz representation theorem, it has a unique representative in \(\mathcal T_P\). That representative is the canonical gradient or efficient influence function.

\begin{theorem}[Canonical-gradient projection]\label{theorem-canonical-gradient-projection}
If \(\phi\) is any influence function, then
\[
\phi_{\mathrm{eff}}=\Pi_{\mathcal T_P}\phi
\]
is also an influence function, is unique in \(\mathcal T_P\), and satisfies
\[
P\phi_{\mathrm{eff}}^2
\le P\tilde\phi^2
\]
for every influence function \(\tilde\phi\).
\end{theorem}

\begin{proof}
For each score \(s\in\mathcal T_P\),
\[
P\{(\phi-\Pi_{\mathcal T_P}\phi)s\}=0,
\]
so the projection represents the same pathwise derivative. If \(\tilde\phi\) is another influence function, then \(P\{(\tilde\phi-\phi_{\mathrm{eff}})s\}=0\) for every \(s\in\mathcal T_P\). Since \(\phi_{\mathrm{eff}}\in\mathcal T_P\), the difference is orthogonal to \(\phi_{\mathrm{eff}}\), and Pythagoras gives
\[
P\tilde\phi^2
=P\phi_{\mathrm{eff}}^2
+P(\tilde\phi-\phi_{\mathrm{eff}})^2.
\]
\end{proof}

### Efficiency bound

\begin{theorem}[Semiparametric information bound]\label{theorem-semiparametric-information-bound}
Every regular asymptotically linear estimator of \(\Psi(P)\) has an influence function \(\phi\) satisfying the pathwise derivative equation. Therefore its asymptotic variance is at least
\[
P\phi_{\mathrm{eff}}^2.
\]
An estimator with expansion
\[
\hat\Psi-\Psi(P)
=P_n\phi_{\mathrm{eff}}+o_p(n^{-1/2})
\]
is semiparametrically efficient.
\end{theorem}

\begin{proof}
Restrict the estimator to every regular parametric submodel. Le Cam's third lemma and regularity give the covariance identity \(P(\phi s)=\dot\Psi_P(s)\), so \(\phi\) is an influence function. The projection theorem then yields \(P\phi^2\ge P\phi_{\mathrm{eff}}^2\).
\end{proof}

### Elementary functionals

\begin{example}[mean]\label{example-mean}
In the nonparametric model,
\[
\Psi(P)=PY.
\]
Along a submodel with score \(s\),
\[
\left.\frac{\mathrm{d}}{\mathrm{d}t}P_tY\right|_0
=P(Ys)=P\{(Y-PY)s\}.
\]
Hence
\[
\phi_{\mathrm{eff}}(Y)=Y-PY.
\]
\end{example}

\begin{example}[variance]\label{example-variance}
For
\[
\Psi(P)=P(Y-\mu)^2,\qquad \mu=PY,
\]
differentiation gives
\[
\phi_{\mathrm{eff}}(Y)
=(Y-\mu)^2-\Psi(P).
\]
The derivative of \(\mu\) disappears because \(P(Y-\mu)=0\).
\end{example}

### Average treatment effect

Let \(O=(X,A,Y)\), \(A\in\{0,1\}\), and under consistency, conditional exchangeability, and positivity define
\[
\Psi(P)
=P\{m_1(X)-m_0(X)\},
\]
where
\[
m_a(x)=\mathbb E(Y\mid A=a,X=x),
\qquad
e(x)=P(A=1\mid X=x).
\]

\begin{theorem}[Efficient influence function for the ATE]\label{theorem-efficient-influence-function-for-the-ate}
In the nonparametric observed-data model with \(E Y^2<\infty\) and propensities bounded away from zero and one,
\[
\begin{aligned}
\phi_{\mathrm{ATE}}(O)
&=
\frac{A}{e(X)}\{Y-m_1(X)\}
-\frac{1-A}{1-e(X)}\{Y-m_0(X)\}\\
&\quad{}
+m_1(X)-m_0(X)-\Psi(P).
\end{aligned}
\]
\end{theorem}

\begin{proof}
Use a bounded mean-zero score \(s\) and tilt the law by \(1+ts\) for small \(t\). The conditional mean is a quotient. Differentiating its numerator and denominator gives \(\dot m_a(x)=E[(Y-m_a(x))s\mid A=a,X=x]\). The marginal covariate derivative contributes \(E[(m_1-m_0-\Psi)s]\). To average \(\dot m_a\), multiply by \(1_{\{A=a\}}/P(A=a\mid X)\) and take expectation conditional on \(X\). The probability cancels, producing \(E[\dot m_a(X)]\).

Subtract the control derivative from the treatment derivative and add the covariate term. The result is \(E[\phi_{\rm ATE}s]\). The residuals have zero conditional means, so this representative is centered. Uniform overlap and finite second moment make it square integrable. Bounded centered scores are dense by truncation and recentering in the full nonparametric tangent space. Hence the representative is unique there and efficient.
\end{proof}

### One-step estimation and remainder structure

Given nuisance estimates \(\hat\eta\), a one-step estimator is
\[
\hat\Psi_{\mathrm{1step}}
=\Psi(\hat P)+P_n\phi_{\hat\eta}.
\]
A useful expansion is
\[
\hat\Psi_{\mathrm{1step}}-\Psi(P)
=(P_n-P)\phi_{\eta_0}
+(P_n-P)(\phi_{\hat\eta}-\phi_{\eta_0})
+R_2(\hat\eta,\eta_0).
\]
The first term is asymptotically Gaussian. The second is an empirical-process term, and \(R_2\) is a deterministic second-order bias.

\begin{proposition}[Product-rate remainder for the ATE]\label{proposition-product-rate-remainder-for-the-ate}
For the augmented inverse-probability estimator, the leading bias is proportional to
\[
P\left[
\frac{\hat e-e}{\hat e}
(\hat m_1-m_1)
\right]
+
P\left[
\frac{\hat e-e}{1-\hat e}
(\hat m_0-m_0)
\right].
\]
Under positivity, it is \(o_p(n^{-1/2})\) if the relevant \(L^2(P)\) nuisance-error products are \(o_p(n^{-1/2})\).
\end{proposition}

\begin{proof}
Take conditional expectations of the augmented score given \(X\), substitute the true regression functions and propensity, and cancel the first-order terms. Cauchy-Schwarz bounds each remaining expectation by the product of the two nuisance \(L^2\) errors times a positivity constant.
\end{proof}

### Orthogonality and cross-fitting

\begin{definition}[Neyman orthogonality]\label{definition-neyman-orthogonality}
A score \(\psi(O;\theta,\eta)\) is orthogonal at \((\theta_0,\eta_0)\) if
\[
\left.\frac{\mathrm{d}}{\mathrm{d}t}
P\psi(O;\theta_0,\eta_0+t h)
\right|_{t=0}=0
\]
for every nuisance direction \(h\).
\end{definition}

Orthogonality makes nuisance error enter at second order. Cross-fitting estimates \(\eta\) on folds excluding the observation on which \(\psi\) is evaluated. Conditional on the training folds, the evaluation terms behave like independent observations with fixed nuisance estimates, reducing Donsker-class requirements. Cross-fitting does not remove the product-rate remainder, positivity, or moment conditions.

### Irregular functionals

If the pathwise derivative is not continuous in the \(L^2(P)\) tangent norm, no square-integrable influence function exists and regular root-\(n\) estimation is impossible. Point evaluation of an unrestricted density is the standard example: increasingly concentrated score perturbations can change \(f(x_0)\) without bounded \(L^2\) derivative. Smoothing or stronger model restrictions then determine a slower rate.

Empirical-process conditions used to control estimated influence functions are developed in <a href="{{ '/notes/empirical-processes/' | relative_url }}">empirical processes</a>; the Hilbert-space projection foundations are in <a href="{{ '/notes/functional-analysis/' | relative_url }}">functional analysis</a>.

### A worked application {#worked-application}

Cross-fitting helps control the fluctuation of the fitted score. It cannot eliminate a nonvanishing mean remainder, even if that score is evaluated on independent data.

\begin{workedexample}\label{worked-application-case}
If the absolute remainder is bounded by a product of errors of orders \(n^{-1/3}\) and \(n^{-1/4}\), then multiplying by \(\sqrt n\) leaves order \(n^{-1/12}\), which vanishes.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Do two errors of order \(O_P(n^{-1/4})\) suffice?

\begin{hint}
Inspect the boundary case with deterministic errors.
\end{hint}

\begin{solution}
Taking both exactly \(n^{-1/4}\) and the remainder equal to their product gives scaled error one. A little-oh improvement in either bound suffices if the other order holds.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 25 on nuisance tangent spaces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
