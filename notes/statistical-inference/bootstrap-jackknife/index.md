---
layout: note-detail
breadcrumb_child_label_en: "20. Bootstrap and jackknife"
breadcrumb_child_label_fr: "20. Bootstrap et jackknife"
breadcrumb_child_label_zh: "20. 自助法与刀切法"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/goodness-of-fit-chi-square/"
note_next_url: "/notes/statistical-inference/higher-order-asymptotics/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Distinguish resampling variation from population tail uncertainty.
{: .note-learning-goal}

Resampling replaces an unknown sampling law by a data-dependent law and recomputes the statistic. The central mathematical question is conditional consistency: does the resampled distribution approximate the original distribution in probability? Repeating a procedure many times does not by itself answer that question.

### Nonparametric bootstrap law

\begin{definition}\label{definition-nonparametric-bootstrap-law}
Given \(X_1,\ldots,X_n\), let
\[
P_n=\frac1n\sum_{i=1}^n\delta_{X_i}.
\]
Conditionally on the data, draw \(X_1^\star,\ldots,X_n^\star\) i.i.d. from \(P_n\), and define
\[
P_n^\star=\frac1n\sum_{i=1}^n\delta_{X_i^\star}.
\]
Conditional probability and expectation are denoted \(P^\star(\cdot)=P(\cdot\mid X_1,\ldots,X_n)\) and \(\mathbb E^\star\).
\end{definition}

\begin{definition}[bootstrap consistency]\label{definition-bootstrap-consistency}
For a statistic \(T_n\) centered at \(\theta(P)\) with scale \(r_n\), the bootstrap is consistent if, for a metric \(d\) that metrizes weak convergence,
\[
d\!\left(
\mathcal L^\star\{r_n(T_n^\star-T_n)\},
\mathcal L_P\{r_n(T_n-\theta(P))\}
\right)\to_p0.
\]
\end{definition}

### Bootstrap central limit theorem for the mean

\begin{theorem}\label{theorem-bootstrap-central-limit-theorem-for-the-mean}
If \(PX^2\lt\infty\) and \(\sigma^2=\operatorname{Var}_P(X)>0\), then
\[
\sup_t\left|
P^\star\!\left\{
\frac{\sqrt n(\bar X^\star-\bar X)}{S_n}\le t
\right\}-\Phi(t)\right|\to_p0,
\]
where \(S_n^2=P_n(X-\bar X)^2\).
\end{theorem}

\begin{proof}\label{proof-1}
Conditionally on the data, \(X_i^\star-\bar X\) are i.i.d. with mean zero and variance \(S_n^2\). The conditional Lindeberg condition is
\[
\frac1{nS_n^2}\sum_{i=1}^n
(X_i-\bar X)^2
1_{\{|X_i-\bar X|>\varepsilon\sqrt nS_n\}}
\to_p0.
\]
Since \(S_n^2\to_p\sigma^2\), truncation plus \(PX^2\lt\infty\) proves this condition. The conditional Lindeberg-Feller theorem gives asymptotic normality in probability. Continuity of \(\Phi\) upgrades pointwise convergence to the displayed uniform convergence.
\end{proof}

### Functional bootstrap delta method

\begin{theorem}[Bootstrap delta theorem]\label{theorem-bootstrap-delta-theorem}
Suppose
\[
\sqrt n(P_n-P)\rightsquigarrow\mathbb G_P
\]
in a separable Banach space with measurable random elements and, conditionally in probability,
\[
\sqrt n(P_n^\star-P_n)\rightsquigarrow_P\mathbb G_P.
\]
If \(T\) is Hadamard differentiable at \(P\), with a continuous linear derivative defined on the ambient space, tangentially to a closed linear subspace carrying \(\mathbb G_P\), then
\[
\sqrt n\{T(P_n^\star)-T(P_n)\}
\rightsquigarrow_P T_P'\mathbb G_P,
\]
the same limit as \(\sqrt n\{T(P_n)-T(P)\}\).
\end{theorem}

\begin{proof}\label{proof-2}
Write \(H_n=\sqrt n(P_n-P)\), \(K_n=\sqrt n(P_n^\star-P_n)\). Conditional weak convergence implies unconditional tightness of \(K_n\) by averaging bounded Lipschitz tests. The pair is tight and every joint limit is supported on the product of the closed linear tangent spaces. Apply the ordinary functional delta argument to the map \((u,v)\mapsto T(u+v)-T(u)\) at \((P,0)\). Its derivative is \(T'_P(h+k)-T'_P(h)=T'_P k\).

More explicitly, on any convergent subsequence represent the pair on one probability space with almost sure convergence. Hadamard differentiability along both paths gives a difference from \(T'_P K_n\) tending to zero there. Thus the remainder is unconditionally \(o_P(1)\). Its conditional probability of exceeding any tolerance has expectation tending to zero and hence vanishes in probability. Conditional continuous mapping for the bounded linear derivative and conditional Slutsky finish the proof.
\end{proof}

### Bootstrap confidence intervals

Let \(\hat\theta=T_n\), and let \(q_\gamma^\star\) denote the conditional \(\gamma\)-quantile of \(\hat\theta^\star-\hat\theta\). The basic interval is
\[
\left[
\hat\theta-q_{1-\alpha/2}^\star,\,
\hat\theta-q_{\alpha/2}^\star
\right].
\]
If \(a_\gamma^\star\) is the conditional quantile of \(\hat\theta^\star\) itself, the percentile interval is
\[
[a_{\alpha/2}^\star,a_{1-\alpha/2}^\star].
\]
They coincide only under special symmetry or transformation structures.

For a studentized statistic
\[
Z_n=\frac{\hat\theta-\theta}{\hat s},
\qquad
Z_n^\star=\frac{\hat\theta^\star-\hat\theta}{\hat s^\star},
\]
the bootstrap-\(t\) interval is
\[
\left[
\hat\theta-q_{1-\alpha/2}^{Z,\star}\hat s,\,
\hat\theta-q_{\alpha/2}^{Z,\star}\hat s
\right].
\]
Studentization can make the limiting law pivotal and often improves coverage order. Bias-corrected and accelerated intervals alter percentile levels using a median-bias constant and a jackknife acceleration estimate; they require smoothness assumptions beyond first-order bootstrap consistency.

### Parametric and model-based bootstraps

In a parametric bootstrap, draw \(X_i^\star\sim P_{\hat\theta}\) and refit the procedure. This can be more accurate under a correct parametric model, but inherits its misspecification. In regression, a residual bootstrap presumes an appropriate residual invariance structure; a wild bootstrap multiplies residuals by mean-zero unit-variance weights and is designed to preserve heteroskedastic conditional variance. Cluster and block bootstraps resample independent clusters or contiguous blocks rather than individual rows.

### Jackknife pseudovalues

\begin{definition}\label{definition-jackknife-pseudovalues}
Let \(\hat\theta=T_n(X_1,\ldots,X_n)\) and \(\hat\theta_{(-i)}\) be the estimate after deleting observation \(i\). Put
\[
\bar\theta_{(-\cdot)}=\frac1n\sum_{i=1}^n\hat\theta_{(-i)},
\qquad
J_i=n\hat\theta-(n-1)\hat\theta_{(-i)}.
\]
The \(J_i\) are jackknife pseudovalues.
\end{definition}

\begin{proposition}[Jackknife bias and variance estimates]\label{proposition-jackknife-bias-and-variance-estimates}
Define
\[
\widehat{\operatorname{bias}}_{\mathrm{jack}}
=(n-1)(\bar\theta_{(-\cdot)}-\hat\theta)
\]
and
\[
\widehat{\operatorname{Var}}_{\mathrm{jack}}(\hat\theta)
=\frac{n-1}{n}\sum_{i=1}^n
(\hat\theta_{(-i)}-\bar\theta_{(-\cdot)})^2
=\frac1{n(n-1)}\sum_{i=1}^n(J_i-\bar J)^2.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-jackknife-bias-and-variance-estimates}
By definition \(J_i=n\hat\theta-(n-1)\hat\theta_{(-i)}\). Subtract the average to get \(J_i-\bar J=-(n-1)(\hat\theta_{(-i)}-\bar\theta_{(-\cdot)})\). Squaring and summing proves the identity. Also \(\hat\theta-\bar J=(n-1)(\bar\theta_{(-\cdot)}-\hat\theta)\), explaining the bias correction. Accuracy of that correction is a separate smoothness question.
\end{proof}

\begin{theorem}[Jackknife consistency for asymptotically linear estimators]\label{theorem-jackknife-consistency-for-asymptotically-linear-estimators}
If
\[
\hat\theta-\theta
=\frac1n\sum_{i=1}^n\phi(X_i)+r_n,
\qquad
r_n=o_p(n^{-1/2}),
\]
and the expansion remains uniformly valid after one deletion, then
\[
J_i=\theta+\phi(X_i)+o_p(1)
\]
in average squared error, and
\[
n\,\widehat{\operatorname{Var}}_{\mathrm{jack}}(\hat\theta)
\to_pP\phi^2.
\]
\end{theorem}

\begin{proof}\label{proof-3}
The leave-one-out expansion is
\[
\hat\theta_{(-i)}-\theta
=\frac1{n-1}\sum_{j\ne i}\phi(X_j)+r_{n,-i}.
\]
Substitution into \(J_i=n\hat\theta-(n-1)\hat\theta_{(-i)}\) cancels every \(\phi(X_j)\) except \(\phi(X_i)\), leaving \(\theta+\phi(X_i)\) plus the uniform remainder. The sample variance of the pseudovalues therefore converges to \(P\phi^2\).
\end{proof}

### When the ordinary bootstrap fails

\begin{example}[sample maximum]\label{example-sample-maximum}
If \(X_i\sim U[0,1]\), then
\[
n(1-X_{n:n})\rightsquigarrow\operatorname{Exp}(1).
\]
Conditionally, every bootstrap observation is at most \(X_{n:n}\), and
\[
P^\star(X_{n:n}^\star=X_{n:n})
=1-(1-1/n)^n\to1-e^{-1}.
\]
Thus the bootstrap distribution has an asymptotic atom at zero for
\(n(X_{n:n}-X_{n:n}^\star)\), unlike the target exponential law. The ordinary \(n\)-out-of-\(n\) bootstrap is inconsistent.
\end{example}

Other failures occur for some boundary parameters, cube-root estimators, post-model-selection laws, infinite-variance means, and degenerate U-statistics under an alternative centering. Remedies are problem-specific: \(m\)-out-of-\(n\) bootstrap, subsampling, multiplier or wild bootstrap, null-imposed resampling, block bootstrap, or analytic nonregular limits. The resampling scheme must reproduce the mechanism that generates the leading stochastic term.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For a sample with a unique largest value the ordinary bootstrap maximum repeats it with probability \(1-(1-1/n)^n\to1-e^{-1}\). For uniform data the scaled population gap has a continuous exponential limit. The bootstrap atom signals failure.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Show the population limit directly for \(U(0,1)\) data.

\begin{hint}
Compute the probability that every draw is below \(1-t/n\).
\end{hint}

\begin{solution}
For fixed \(t\ge0\) and \(n>t\), \(P(n(1-M)>t)=(1-t/n)^n\to e^{-t}\). There is no limiting mass at zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 23 on bootstrap consistency.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
