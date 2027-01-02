---
layout: note-detail
breadcrumb_child_label_en: "11. Confidence sets and pivots"
breadcrumb_child_label_fr: "11. Régions de confiance et pivots"
breadcrumb_child_label_zh: "11. 置信集与枢轴量"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/likelihood-based-tests/"
note_next_url: "/notes/statistical-inference/finite-sample-optimality/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Invert a pivot with parameter-dependent support.
{: .note-learning-goal}

A confidence set is a random subset of the parameter space whose sampling coverage is controlled before the data are observed. After observation, the set is fixed and the frequentist parameter is not random. Exact, asymptotic, pointwise, and uniform coverage are distinct claims and should be labeled accordingly.

### Coverage and honesty

\begin{definition}\label{definition-coverage-and-honesty}
A confidence set \(C_n(X)\subseteq\Psi\) has finite-sample confidence level \(1-\alpha\) over \(\Theta_0\) if
\[
\inf_{\theta\in\Theta_0}
P_\theta\{\psi(\theta)\in C_n(X)\}\ge1-\alpha.
\]
It is pointwise asymptotically valid if, for every fixed \(\theta\),
\[
\liminf_{n\to\infty}
P_\theta\{\psi(\theta)\in C_n\}\ge1-\alpha,
\]
and uniformly asymptotically honest over \(\Theta_0\) if
\[
\liminf_{n\to\infty}\inf_{\theta\in\Theta_0}
P_\theta\{\psi(\theta)\in C_n\}\ge1-\alpha.
\]
\end{definition}

Pointwise validity can conceal poor coverage along sequences \(\theta_n\) approaching a boundary, a singularity, or weak identification. Uniform honesty prevents this sequencewise failure but may force wider sets.

### Pivotal quantities

\begin{definition}\label{definition-pivotal-quantities}
A pivot \(R(X,\theta)\) has a distribution under \(P_\theta\) that is independent of \(\theta\). An asymptotic pivot has a parameter-free limiting distribution, with whatever pointwise or uniform mode is explicitly proved.
\end{definition}

\begin{proposition}[Pivot inversion]\label{proposition-pivot-inversion}
If
\[
P_\theta\{a\le R(X,\theta)\le b\}=1-\alpha
\]
for every \(\theta\), then
\[
C(X)=\{\theta:a\le R(X,\theta)\le b\}
\]
has exact coverage \(1-\alpha\).
\end{proposition}

\begin{proof}
For each true \(\theta\),
\[
\{\theta\in C(X)\}
=\{a\le R(X,\theta)\le b\}.
\]
Taking \(P_\theta\)-probabilities gives the asserted coverage.
\end{proof}

\begin{example}[normal mean, known variance]\label{example-normal-mean-known-variance}
If \(X_i\sim N(\mu,\sigma^2)\), then
\[
Z=\frac{\sqrt n(\bar X-\mu)}{\sigma}\sim N(0,1).
\]
Inverting \(|Z|\le z_{1-\alpha/2}\) yields
\[
\bar X\pm z_{1-\alpha/2}\frac{\sigma}{\sqrt n}.
\]
\end{example}

\begin{example}[Student pivot]\label{example-student-pivot}
If \(\sigma^2\) is unknown and
\[
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2,
\]
then
\[
\frac{\sqrt n(\bar X-\mu)}{S}\sim t_{n-1},
\]
because \(\sqrt n(\bar X-\mu)/\sigma\sim N(0,1)\), \((n-1)S^2/\sigma^2\sim\chi_{n-1}^2\), and the two variables are independent. The exact interval is
\[
\bar X\pm t_{n-1,1-\alpha/2}\frac{S}{\sqrt n}.
\]
\end{example}

### Inverting tests

\begin{theorem}[Test-confidence duality]\label{theorem-test-confidence-duality}
For every \(\psi_0\in\Psi\), let \(\phi_{\psi_0}\) be a level-\(\alpha\) test of
\[
H_0:\psi(\theta)=\psi_0.
\]
Then
\[
C(X)=\{\psi_0:\phi_{\psi_0}(X)=0\}
\]
is a \(1-\alpha\) confidence set. Conversely, any confidence set defines tests by \(\phi_{\psi_0}=1_{\{\psi_0\notin C(X)\}}\).
\end{theorem}

\begin{proof}
If the true target is \(\psi(\theta)\), then
\[
P_\theta\{\psi(\theta)\notin C(X)\}
=P_\theta\{\phi_{\psi(\theta)}=1\}\le\alpha.
\]
The converse follows by reading the same equivalence backward.
\end{proof}

One-sided tests invert to one-sided bounds. Nested tests often yield intervals; nonnested rejection regions can invert to disconnected sets. The shape of a confidence set is therefore inherited from the test family, not guaranteed by the scalar nature of the parameter.

### Wald, score, and likelihood-ratio regions

If
\[
\frac{\hat\psi-\psi}{\widehat{\operatorname{se}}(\hat\psi)}
\rightsquigarrow N(0,1),
\]
the Wald interval is
\[
\hat\psi\pm z_{1-\alpha/2}
\widehat{\operatorname{se}}(\hat\psi).
\]
For a \(q\)-dimensional target, a Wald ellipsoid uses
\[
n\{\hat\psi-\psi\}^\top\hat V^{-1}
\{\hat\psi-\psi\}\le\chi^2_{q,1-\alpha}.
\]

A likelihood-ratio region is
\[
\left\{\psi:
2\left[\ell_n(\hat\theta)
-\sup_{\theta:\psi(\theta)=\psi}\ell_n(\theta)\right]
\le\chi^2_{q,1-\alpha}
\right\}.
\]
Unlike a Wald region, it is invariant to one-to-one reparametrization and naturally reflects asymmetric likelihood shape. A score region inverts null-fitted score tests and can avoid fitting the unrestricted model at every candidate value.

\begin{example}[positive parameter]\label{example-positive-parameter}
A Wald interval for \(\sigma^2\) can include negative values. Applying the delta method to \(\log\sigma^2\) and transforming back enforces positivity, but gives a different finite-sample interval. A likelihood-ratio interval is invariant between the \(\sigma^2\) and \(\log\sigma^2\) coordinates.
\end{example}

### Confidence distributions versus posterior probability

It is generally incorrect to interpret a realized \(95\%\) confidence interval as having conditional probability \(0.95\) of containing a fixed parameter. A Bayesian credible set makes a posterior-probability statement after specifying a prior; its frequentist coverage is a separate property. The two sets may agree asymptotically in regular models through Bernstein-von Mises theory, but they arise from different probability spaces.

### Precision and expected size

Coverage alone does not rank procedures. For scalar intervals one may compare expected length
\[
\mathbb E_\theta\{\operatorname{length}(C_n)\},
\]
subject to the same coverage constraint. In several dimensions one may use volume, diameter, or a loss adapted to the target. Any such comparison must retain uniform coverage; a very short set obtained by undercoverage is not more efficient.

### A worked application {#worked-application}

The power law for the maximum requires independent draws. Under exact replication of one draw the pivot is uniform for every nominal sample size.

\begin{workedexample}\label{worked-application-case}
For \(n\) independent \(U(0,\theta)\) observations the maximum \(M\) has \(P(M/\theta\le u)=u^n\) on \([0,1]\). Thus \([M,M/\alpha^{1/n}]\) covers with probability \(1-\alpha\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Obtain an equal-tail interval.

\begin{hint}
Put probability \(\alpha/2\) in each tail of the pivot.
\end{hint}

\begin{solution}
The quantiles are \(a=(\alpha/2)^{1/n}\) and \(b=(1-\alpha/2)^{1/n}\). Solving \(a\le M/\theta\le b\) gives \([M/b,M/a]\). Division reverses the order of endpoints.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Casella and Berger (2002), *Statistical Inference*, 2nd ed., Chapter 9 on interval estimation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
