---
layout: note-detail
breadcrumb_child_label_en: "17. Regression discontinuity designs"
breadcrumb_child_label_fr: "17. Plans de régression avec discontinuité"
breadcrumb_child_label_zh: "17. 断点回归设计"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/difference-in-differences/"
note_next_url: "/notes/causal-inference/longitudinal-treatment-regimes/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Read a fuzzy discontinuity estimand.
{: .note-learning-goal}

Regression discontinuity identifies a local causal effect when treatment assignment changes discontinuously at a known threshold of a continuously distributed running variable. Identification comes from continuity of potential-outcome regressions at the cutoff, while estimation is a boundary nonparametric-regression problem.

### Sharp regression discontinuity

\begin{definition}\label{definition-sharp-regression-discontinuity}
Let running variable \(R\) have cutoff \(c\), with treatment
\[
A=\mathbf1(R\ge c).
\]
The sharp RD estimand is
\[
\tau_{\mathrm{RD}}=
\mathbb E\{Y(1)-Y(0)\mid R=c\}.
\]
\end{definition}

### Continuity identification

\begin{theorem}\label{theorem-continuity-identification}
If
\[
\mu_a(r)=\mathbb E\{Y(a)\mid R=r\}
\]
is continuous at \(c\) for \(a=0,1\), and consistency holds, then
\[
\tau_{\mathrm{RD}}
=
\lim_{r\downarrow c}\mathbb E(Y\mid R=r)
-
\lim_{r\uparrow c}\mathbb E(Y\mid R=r).
\]
\end{theorem}

\begin{proof}
Above the cutoff,
\(Y=Y(1)\), so the right limit equals
\(\lim_{r\downarrow c}\mu_1(r)=\mu_1(c)\).
Below the cutoff, the left limit equals \(\mu_0(c)\). Subtract.
\end{proof}

The continuity assumption permits all smooth relationships between \(R\) and potential outcomes. It excludes another cause of \(Y\) that jumps at exactly the same threshold.

### Fuzzy regression discontinuity

\begin{theorem}\label{theorem-fuzzy-regression-discontinuity}
Suppose treatment probability, rather than treatment itself, jumps at \(c\). Under continuity of potential outcomes and potential treatment decisions, exclusion, and monotonicity, the local complier effect is
\[
\tau_{\mathrm{FRD}}=
\frac{
\lim_{r\downarrow c}\mathbb E(Y\mid R=r)-
\lim_{r\uparrow c}\mathbb E(Y\mid R=r)}
{
\lim_{r\downarrow c}\mathbb E(A\mid R=r)-
\lim_{r\uparrow c}\mathbb E(A\mid R=r)}.
\]
\end{theorem}

\begin{proof}
Let \(Z=1\{R\ge c\}\), \(A(z)\) the potential treatments, and assume the conditional means of \(A(z)\) and \(Y(A(z))\) are continuous at \(c\) for each \(z\). By consistency, exclusion and these limits, the denominator jump is \(E[A(1)-A(0)\mid R=c]\) and the numerator is \(E[Y(A(1))-Y(A(0))\mid R=c]\). For binary treatment the inner difference equals \((A(1)-A(0))(Y(1)-Y(0))\). Monotonicity makes the first factor exactly the complier indicator. Its conditional mean is positive by the nonzero first stage, so dividing gives the conditional mean effect among compliers at the threshold.
\end{proof}

### Local polynomial estimation

\begin{definition}\label{definition-local-polynomial-estimation}
On each side of \(c\), local linear regression solves
\[
\min_{\alpha_\pm,\beta_\pm}
\sum_{i:R_i\gtrless c}
K\left(\frac{R_i-c}{h}\right)
\{Y_i-\alpha_\pm-\beta_\pm(R_i-c)\}^2.
\]
The RD estimate is \(\widehat\alpha_+-\widehat\alpha_-\).
\end{definition}

Local linear fitting is preferred to high-order global polynomials because it targets the boundary limit, adapts to local curvature, and avoids unstable oscillations far from the cutoff.

### Bias and variance orders

\begin{proposition}\label{proposition-bias-and-variance-orders}
Condition on the running variables. Suppose errors are conditionally independent with bounded variances, each side's conditional mean has bounded second derivative up to the cutoff, and \(K\) is bounded, nonnegative and supported on \([-1,1]\). Let \(h\to0\), \(nh\to\infty\). On each side assume \(O(nh)\) observations in the window and the smallest eigenvalue of the scaled design sum below is at least \(c_0nh\) for fixed \(c_0>0\). Then the conditional bias for the jump is \(O(h^2)\) and conditional variance is \(O((nh)^{-1})\).
\end{proposition}

\begin{proof}
On one side put \(u_i=(R_i-c)/h\), \(v_i=(1,u_i)^\top\), \(S=\sum_i K(u_i)v_iv_i^\top\). The normal equations give intercept weights \(w_i=e_1^\top S^{-1}K(u_i)v_i\). Multiplication gives \(\sum_i w_i v_i^\top=e_1^\top S^{-1}S=e_1^\top\). Thus constants are reproduced and the linear term cancels. The eigenvalue bound and \(\|v_i\|\le\sqrt2\) in the window imply \(\max_i|w_i|=O(1/(nh))\), so \(\sum_i|w_i|=O(1)\) and \(\sum_iw_i^2=O(1/(nh))\).

Taylor expansion about the one-sided limit leaves a remainder bounded by half the second derivative bound times \(h^2\). Summing against absolute weights gives the bias order. Conditional independence makes variance a sum of squared weights times conditional variances. Differencing the two sides adds their variance bounds. Balancing the squared bias bound \(h^4\) with \(1/(nh)\) gives \(h\asymp n^{-1/5}\), provided the design conditions hold at this bandwidth.
\end{proof}

### Robust bias-corrected inference

When the leading bias and variance constants are nonzero, this bandwidth leaves bias of the same order as the standard error, so a naive Wald interval can undercover. Robust bias correction estimates the leading curvature bias using a higher-order fit and enlarges the variance to account for this correction.

### Manipulation of the running variable

\begin{remark}\label{remark-manipulation-of-the-running-variable}
If units can precisely manipulate \(R\) around \(c\), populations just below and above may not be comparable. A density discontinuity test can detect some sorting, but continuity of density is neither necessary nor sufficient for all identifying assumptions. Institutional knowledge and predetermined-covariate continuity remain essential.
\end{remark}

### Placebo and falsification analyses

- Check predetermined covariates for discontinuities at \(c\).
- Estimate effects at placebo cutoffs where treatment does not change.
- Examine sensitivity to bandwidth and polynomial order.
- Plot binned means for communication but fit the estimator to raw data.
- Report the treatment first-stage jump in fuzzy designs.

### Discrete running variables

When \(R\) has few support points, continuity limits are not empirically approached arbitrarily closely. Identification then relies on functional-form restrictions, local randomization over a chosen window, or partial identification. Conventional continuous-RD standard errors can be misleading.

### Local randomization interpretation

An alternative framework assumes that within a prespecified narrow window around \(c\), assignment is as-if randomized. It supports randomization inference but targets the window population and requires a defensible window-selection procedure. It is conceptually distinct from continuity-based local-polynomial identification.

### External validity

RD identifies an effect at the cutoff for compliers or threshold units. Extrapolating away from \(c\) requires assumptions about treatment-effect heterogeneity. A precise local effect can still be scientifically valuable, but it should not be relabeled as a population ATE.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A right-minus-left outcome jump of 1.5 and treatment jump of 0.5 give a local ratio of three under the fuzzy design assumptions.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if treatment does not jump?

\begin{hint}
Check identification before dividing.
\end{hint}

\begin{solution}
With zero first-stage jump the ratio is undefined. An outcome jump alone does not identify the treatment effect through this design.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hahn, Todd and van der Klaauw (2001), *Identification and Estimation of Treatment Effects with a Regression-Discontinuity Design*. Check continuity and the treatment jump.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
