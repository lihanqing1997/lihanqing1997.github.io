---
layout: note-detail
breadcrumb_child_label_en: "15. Instrumental variables"
breadcrumb_child_label_fr: "15. Variables instrumentales"
breadcrumb_child_label_zh: "15. 工具变量"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/efficient-influence-functions/"
note_next_url: "/notes/causal-inference/difference-in-differences/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Compute a Wald ratio and inspect relevance.
{: .note-learning-goal}

Instrumental variables identify causal effects when treatment is confounded but an observed variable shifts treatment through a restricted pathway. Different assumptions identify different objects: a structural coefficient, an average derivative, or a local average treatment effect.

### Core instrument conditions

\begin{definition}\label{definition-core-instrument-conditions}
For instrument \(Z\), treatment \(A\), and outcome \(Y\), the classical conditions are:

1. *relevance:* \(Z\) changes the distribution of \(A\);
2. *independence:* \(Z\) is independent of potential treatments and outcomes, possibly conditional on \(X\);
3. *exclusion:* \(Z\) affects \(Y\) only through \(A\).
\end{definition}

Relevance is partly testable. Independence and exclusion are causal restrictions and generally are not testable from the observed distribution alone.

### Linear structural identification

\begin{theorem}\label{theorem-linear-structural-identification}
Suppose
\[
Y=\beta A+U,\qquad \mathbb E(ZU)=0,
\qquad \operatorname{Cov}(Z,A)\ne0.
\]
Then
\[
\beta=\frac{\operatorname{Cov}(Z,Y)}
{\operatorname{Cov}(Z,A)}.
\]
\end{theorem}

\begin{proof}
Taking covariance with \(Z\) gives
\(\operatorname{Cov}(Z,Y)=
\beta\operatorname{Cov}(Z,A)+\operatorname{Cov}(Z,U)\).
Exogeneity removes the final term; divide by the nonzero first-stage covariance.
\end{proof}

### Two-stage least squares

\begin{definition}\label{definition-two-stage-least-squares}
With instrument matrix \(Z\) and endogenous regressor matrix \(X\), let
\(P_Z=Z(Z^\top Z)^{-1}Z^\top\). The 2SLS estimator is
\[
\widehat\beta_{\mathrm{2SLS}}
=(X^\top P_ZX)^{-1}X^\top P_ZY.
\]
\end{definition}

\begin{proposition}\label{proposition-two-stage-least-squares}
2SLS is the generalized method-of-moments estimator solving
\[
\frac1nZ^\top(Y-X\beta)\approx0
\]
with weighting matrix proportional to \((Z^\top Z/n)^{-1}\).
\end{proposition}

\begin{proof}
Minimize
\[
\{Z^\top(Y-X\beta)\}^\top(Z^\top Z)^{-1}
\{Z^\top(Y-X\beta)\}.
\]
Differentiation gives
\(X^\top P_ZX\beta=X^\top P_ZY\).
\end{proof}

### Binary instrument and the Wald estimand

\begin{definition}\label{definition-binary-instrument-and-the-wald-estimand}
Let
\(A(z)\) be treatment under instrument \(z\), and \(Y(a)\) the outcome under treatment \(a\). Observed treatment and outcome satisfy
\(A=A(Z)\) and, under exclusion, \(Y=Y\{A(Z)\}\).
\end{definition}

\begin{theorem}\label{theorem-binary-instrument-and-the-wald-estimand}
Suppose \(Z\in\{0,1\}\) is independent of
\(\{A(0),A(1),Y(0),Y(1)\}\), exclusion and consistency hold, and monotonicity
\[
A(1)\ge A(0)\quad\text{almost surely}
\]
excludes defiers. Then
\[
\frac{\mathbb E(Y\mid Z=1)-\mathbb E(Y\mid Z=0)}
{\mathbb E(A\mid Z=1)-\mathbb E(A\mid Z=0)}
=
\mathbb E\{Y(1)-Y(0)\mid A(1)>A(0)\}.
\]
\end{theorem}

\begin{proof}
By random assignment and exclusion,
\[
\mathbb E(Y\mid Z=1)-\mathbb E(Y\mid Z=0)
=\mathbb E\big[
\{Y(1)-Y(0)\}\{A(1)-A(0)\}
\big].
\]
Monotonicity makes \(A(1)-A(0)\) the indicator of being a complier. The first-stage difference is its expectation. Divide to obtain the complier average effect.
\end{proof}

### Principal strata

The pair \(\{A(0),A(1)\}\) defines never-takers, always-takers, compliers, and defiers. LATE concerns compliers, whose membership is latent for every unit. It need not equal the ATE or ATT when treatment effects are heterogeneous.

### Weak instruments

\begin{proposition}\label{proposition-weak-instruments}
In the just-identified scalar model, delta-method variance of the Wald ratio contains the inverse square of the first-stage effect. As
\(\Delta_A=\mathbb E(A\mid Z=1)-\mathbb E(A\mid Z=0)\to0\),
ordinary normal approximation becomes unstable.
\end{proposition}

\begin{proof}
For ratio \(g(u,v)=u/v\),
\(\nabla g=(1/v,-u/v^2)\). Both components diverge as \(v=\Delta_A\to0\), so the delta-method variance does as well.
\end{proof}

Weak-instrument-robust procedures such as Anderson-Rubin tests invert a test of the reduced-form moment without dividing by an imprecise first stage. First-stage \(F\)-statistics are diagnostics, not universal proofs of strong identification, especially with heteroskedasticity or many instruments.

### Overidentification and invalid instruments

With more instruments than endogenous regressors, overidentifying restrictions can be tested by whether sample moments agree at the fitted parameter. Rejection indicates that at least one maintained restriction fails. Nonrejection does not prove validity, and the test can have low power when instruments are weak or violations align.

### Conditional instruments and covariates

When instrument independence holds conditional on \(X\), one uses residualized moments
\[
\mathbb E[
\{Z-\mathbb E(Z\mid X)\}
\{Y-\beta A-g(X)\}
]=0
\]
or stratified Wald effects. Flexible nuisance estimates can be combined with orthogonal scores and cross-fitting.

### Exclusion sensitivity

\begin{example}[Sensitivity model]\label{example-sensitivity-model}
If
\(Y=\beta A+\delta Z+U\) with \(\mathbb E(ZU)=0\), the Wald estimand equals
\[
\beta+\delta\,
\frac{\operatorname{Var}(Z)}
{\operatorname{Cov}(Z,A)}.
\]
Even a small direct effect \(\delta\) is magnified by a weak first stage. This algebra explains why weak and slightly invalid instruments are a dangerous combination.
\end{example}

### Instrumental inequalities

For discrete variables, valid IV models imply observable inequality constraints. Violations can falsify the model, but satisfaction does not establish independence or exclusion. Partial-identification methods bound effects under weakened monotonicity, exclusion, or treatment-effect assumptions rather than forcing point identification.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
An outcome difference 0.6 and treatment probability difference 0.2 give ratio three. A complier interpretation also requires valid instrument assumptions.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if the treatment difference falls to 0.02 while the numerator stays fixed?

\begin{hint}
Compare denominator sensitivity.
\end{hint}

\begin{solution}
The ratio increases to 30. A numerator error of 0.01 now changes the ratio by 0.5, versus 0.05 originally.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Angrist, Imbens and Rubin (1996), *Identification of Causal Effects Using Instrumental Variables*. Distinguish assignment effects from complier effects.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
