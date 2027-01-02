---
layout: note-detail
breadcrumb_child_label_en: "22. Monte Carlo for inference"
breadcrumb_child_label_fr: "22. Monte Carlo pour l’inférence"
breadcrumb_child_label_zh: "22. 推断中的蒙特卡罗"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/higher-order-asymptotics/"
note_next_url: "/notes/statistical-inference/missing-data-em/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Quantify simulation uncertainty in a reported tail area.
{: .note-learning-goal}

Monte Carlo computation introduces a second source of randomness beyond the data. Its error is controlled by the simulation size \(B\), dependence between draws, and variance of the chosen estimator. Numerical output should separate Monte Carlo uncertainty from sampling uncertainty in the statistical problem.

### Independent Monte Carlo averages

\begin{theorem}[Monte Carlo central limit theorem]\label{theorem-monte-carlo-central-limit-theorem}
If \(Y_1,\ldots,Y_B\) are i.i.d. with mean \(m\) and variance \(0\lt\tau^2\lt\infty\), then
\[
\sqrt B(\bar Y_B-m)\rightsquigarrow N(0,\tau^2),
\qquad
\bar Y_B=\frac1B\sum_{b=1}^BY_b.
\]
With
\[
s_B^2=\frac1{B-1}\sum_{b=1}^B(Y_b-\bar Y_B)^2,
\]
the estimated Monte Carlo standard error is \(s_B/\sqrt B\).
\end{theorem}

\begin{proof}\label{proof-1}
The ordinary central limit theorem gives the first convergence. The law of large numbers gives \(s_B^2\to_p\tau^2\), so studentization follows by Slutsky.
\end{proof}

To halve Monte Carlo standard error while leaving the algorithm unchanged requires four times as many independent replicates. Reporting more printed digits does not change this rate.

### Estimated rejection probabilities and coverage

\begin{proposition}[Binomial simulation error]\label{proposition-binomial-simulation-error}
If \(Y_b=1_{\{\text{procedure rejects in replicate }b\}}\), then
\[
B\hat p\sim\operatorname{Binomial}(B,p),
\qquad
\operatorname{se}_{\mathrm{MC}}(\hat p)
=\sqrt{\frac{p(1-p)}B}.
\]
The plug-in standard error is
\[
\sqrt{\frac{\hat p(1-\hat p)}B}.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-binomial-simulation-error}
Each independent replication contributes a Bernoulli variable of mean \(p\) and variance \(p(1-p)\). The sum counts successes in \(B\) independent trials and has variance \(Bp(1-p)\). Divide by \(B^2\) and take square roots. Substitution estimates the unknown \(p\), but observing no rejections does not prove that the true probability vanishes.
\end{proof}

\begin{example}\label{example-estimated-rejection-probabilities-and-coverage}
To estimate a nominal size near \(0.05\) with Monte Carlo standard error at most \(0.001\), one needs approximately
\[
B\ge\frac{0.05(0.95)}{0.001^2}=47{,}500
\]
independent replicates. With \(B=1{,}000\), the standard error is about \(0.0069\), too large to distinguish size \(0.05\) from \(0.06\) reliably.
\end{example}

For very small probabilities, normal intervals can be poor or degenerate. Exact binomial or Wilson intervals quantify Monte Carlo uncertainty more reliably.

### Comparing two procedures

\begin{proposition}[Common-random-number comparison]\label{proposition-common-random-number-comparison}
Suppose procedures \(A\) and \(B\) are evaluated on the same simulated datasets, producing losses \(L_b^A,L_b^B\). Estimate the risk difference by
\[
\bar D_B=\frac1B\sum_{b=1}^B(L_b^A-L_b^B).
\]
Its variance is
\[
\frac1B\left\{
\operatorname{Var}(L^A)+\operatorname{Var}(L^B)
-2\operatorname{Cov}(L^A,L^B)
\right\}.
\]
Positive covariance can make paired simulation substantially more precise than two independent studies.
\end{proposition}

\begin{proof}\label{proof-2}
Apply the variance identity to \(D=L^A-L^B\), then divide by \(B\) for an average of independent replicate differences.
\end{proof}

### Control variates

\begin{theorem}[Optimal linear control variate]\label{theorem-optimal-linear-control-variate}
Suppose \(\mathbb EY=m\), \(\mathbb EC=\mu_C\) is known, and \(0\lt\operatorname{Var}(C)\lt\infty\). For
\[
Y^{(a)}=Y-a(C-\mu_C),
\]
the variance-minimizing coefficient is
\[
a^\star=\frac{\operatorname{Cov}(Y,C)}
{\operatorname{Var}(C)},
\]
and
\[
\operatorname{Var}(Y^{(a^\star)})
=\operatorname{Var}(Y)(1-\rho_{YC}^2).
\]
\end{theorem}

\begin{proof}\label{proof-3}
Expand
\[
\operatorname{Var}(Y^{(a)})
=\operatorname{Var}(Y)-2a\operatorname{Cov}(Y,C)
+a^2\operatorname{Var}(C).
\]
This convex quadratic is minimized at \(a^\star\). Substitution gives the correlation formula.
\end{proof}

### Importance sampling

To estimate \(m=\int h(x)p(x)\,\mathrm{d}x\), draw \(X_b\sim q\), where \(q>0\) wherever \(hp\ne0\), and use
\[
\hat m_{\mathrm{IS}}
=\frac1B\sum_{b=1}^B
h(X_b)\frac{p(X_b)}{q(X_b)}.
\]
It is unbiased, with variance
\[
\frac1B\left[
\int h(x)^2\frac{p(x)^2}{q(x)}\,\mathrm{d}x-m^2
\right].
\]

\begin{proposition}[Zero-variance ideal]\label{proposition-zero-variance-ideal}
If \(h\ge0\) and \(m>0\), the formal choice
\[
q^\star(x)=\frac{h(x)p(x)}m
\]
makes every weighted observation equal to \(m\), giving zero variance.
\end{proposition}

\begin{proof}\label{proof-4}
Under \(q^\star\),
\[
h(X)\frac{p(X)}{q^\star(X)}=m
\]
wherever \(h(X)>0\). The ideal is unusable because it contains the unknown \(m\), but it shows that a good proposal mimics \(|h|p\).
\end{proof}

Rare-event importance sampling fails catastrophically when a few weights dominate. Weight diagnostics and repeated independent runs are more informative than the heuristic effective sample size alone.

### Markov chain Monte Carlo error

For a stationary Markov chain \(Y_b\) with invariant law \(\pi\), a Markov chain CLT has
\[
\sqrt B(\bar Y_B-\pi Y)
\rightsquigarrow N(0,\tau_{\mathrm{LR}}^2),
\]
where
\[
\tau_{\mathrm{LR}}^2
=\gamma_0+2\sum_{k=1}^{\infty}\gamma_k,
\qquad
\gamma_k=\operatorname{Cov}_\pi(Y_0,Y_k).
\]
The standard error is not \(s/\sqrt B\) unless autocorrelations vanish. Batch means or spectral variance estimators estimate \(\tau_{\mathrm{LR}}^2\). Effective sample size
\[
B_{\mathrm{eff}}
=B\gamma_0/\tau_{\mathrm{LR}}^2
\]
summarizes mean-estimation efficiency but does not diagnose nonconvergence or poor exploration.

### Sequential stopping for simulation

A principled simulation can continue until a confidence interval for the Monte Carlo target has half-width below a predeclared tolerance. Optional stopping is harmless only when the interval or bound is valid under that stopping rule; repeatedly inspecting an ordinary fixed-\(B\) interval can distort coverage. Confidence sequences or conservative staged designs provide valid alternatives.

### Reproducibility and numerical design

A simulation report should specify the data-generating law, estimand, procedure, number of independent replicates, random-number generator and seed policy, failure handling, and Monte Carlo standard errors. In parallel computation, independent streams or reproducible substreams are needed; reusing the same seed in every worker silently duplicates draws.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With 25 exceedances in 1,000 independent replicates the estimated tail area is 0.025. Its plug-in standard error is \(\sqrt{0.025(0.975)/1000}\approx0.00494\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
With zero exceedances, find a one-sided exact 95 percent upper bound.

\begin{hint}
Invert the probability of no hits.
\end{hint}

\begin{solution}
Solve \((1-p)^{1000}=0.05\) to obtain \(1-0.05^{1/1000}\approx0.00299\). The zero plug-in error would hide this uncertainty.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapter 10 on independent simulation and Monte Carlo precision.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
