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

\begin{proof}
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

\begin{proof}[Proof outline.]
Any regular estimator's influence function must represent the same pathwise derivative. Its projection onto the tangent space is the canonical gradient \(\phi_\tau\). Orthogonal projection gives
\(\|\phi\|_2^2=\|\phi_\tau\|_2^2+
\|\phi-\phi_\tau\|_2^2\ge\|\phi_\tau\|_2^2\).
The stated expansion and central limit theorem attain equality.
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

\begin{proof}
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

\begin{proof}[Proof outline.]
Integrate the pathwise derivative along a smooth path from \(P\) to \(\widehat P\) and isolate the derivative at one endpoint. Add the empirical influence correction, then add and subtract \((P_n-P)\phi_P\). For the ATE, direct conditional-expectation algebra yields the exact product remainder.
\end{proof}

### Nonregular targets

\begin{example}\label{example-nonregular-targets}
The optimal treatment value
\[
\Psi(P)=\mathbb E\max\{m_1(X),m_0(X)\}
\]
is not pathwise differentiable at laws assigning positive probability to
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
