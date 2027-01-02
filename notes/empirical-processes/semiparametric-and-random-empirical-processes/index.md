---
layout: note-detail
breadcrumb_child_label_en: "28. Semiparametric and random empirical processes"
breadcrumb_child_label_fr: "28. Processus semiparamétriques et aléatoires"
breadcrumb_child_label_zh: "28. 半参数与随机经验过程"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/sieve-and-penalized-estimators/"
note_kind: chapter
note_chapter: 28
---
{% capture lesson %}

**Learning goal.** Quantify what cross-fitting leaves to control.
{: .note-learning-goal}

Semiparametric estimators combine a low-dimensional target with one or more infinite-dimensional nuisance functions. Plugging estimated nuisances into a score creates a random empirical-process index. Classical Donsker arguments control that index on the same sample; sample splitting converts it into a conditionally fixed function. Orthogonality controls the separate population bias.

### An asymptotically linear target

\begin{definition}\label{definition-an-asymptotically-linear-target}
An estimator of a scalar functional \(\theta(P)\) is asymptotically linear with influence function \(\varphi_P\in L_2^0(P)\) if
\[
\hat\theta-\theta(P)
=
P_n\varphi_P+o_p(n^{-1/2}),
\qquad
P\varphi_P=0.
\]
Then
\[
\sqrt n\{\hat\theta-\theta(P)\}
\rightsquigarrow N(0,P\varphi_P^2).
\]
\end{definition}

In practice \(\varphi_P=\varphi(\cdot;\eta_0)\) depends on nuisance functions \(\eta_0\), and the estimator uses \(\hat\eta\). The fundamental decomposition is
\[
\begin{aligned}
(P_n-P)\varphi_{\hat\eta}+P\varphi_{\hat\eta}
&=(P_n-P)\varphi_{\eta_0}\\
&\quad +(P_n-P)(\varphi_{\hat\eta}-\varphi_{\eta_0})
+P(\varphi_{\hat\eta}-\varphi_{\eta_0}).
\end{aligned}
\]
The first term produces the limit. The second is a random-index empirical process. The third is plug-in bias.

### The same-sample Donsker route

\begin{theorem}\label{theorem-the-same-sample-donsker-route}
Suppose, with probability tending to one,
\(\varphi_{\hat\eta}\in\mathcal F\), where \(\mathcal F\) is \(P\)-Donsker, and
\[
\|\varphi_{\hat\eta}-\varphi_{\eta_0}\|_{P,2}\to_p0.
\]
Then
\[
\mathbb G_n(\varphi_{\hat\eta}-\varphi_{\eta_0})
=o_p(1).
\]
\end{theorem}

\begin{proof}\label{proof-1}
A Donsker process is asymptotically equicontinuous in its canonical semimetric, which is bounded by \(L_2(P)\)-distance. Apply the random-index lemma to
\(\varphi_{\hat\eta}\) and \(\varphi_{\eta_0}\). \(\square\)
\end{proof}

The fixed-class condition is substantive. A flexible learner can have excellent \(L_2\)-risk while ranging over a class too large to be Donsker. The data-interpolation counterexample on page 9 shows that same-sample \(L_2\)-consistency by itself is insufficient.

### Neyman orthogonality

\begin{definition}\label{definition-neyman-orthogonality}
Let
\[
\Psi(\theta,\eta)=P\psi(W;\theta,\eta),
\qquad
\Psi(\theta_0,\eta_0)=0.
\]
The score is Neyman orthogonal at \((\theta_0,\eta_0)\) if, for every admissible nuisance direction \(h\),
\[
\partial_\eta\Psi(\theta_0,\eta_0)[h]
=
\left.\frac{\mathrm{d}}{\mathrm{d}t}
\Psi(\theta_0,\eta_0+th)\right|_{t=0}
=0.
\]
\end{definition}

\begin{proposition}\label{proposition-neyman-orthogonality}
If \(\Psi\) is twice differentiable in \(\eta\), orthogonality and a bounded second derivative imply
\[
|\Psi(\theta_0,\hat\eta)-\Psi(\theta_0,\eta_0)|
\lesssim\|\hat\eta-\eta_0\|^2.
\]
With several nuisance components, the remainder is often a product of their errors rather than the square of one norm.
\end{proposition}

\begin{proof}\label{proof-2}
Taylor's formula along the segment
\(\eta_t=\eta_0+t(\hat\eta-\eta_0)\) gives
\[
\Psi(\theta_0,\hat\eta)-\Psi(\theta_0,\eta_0)
=
\partial_\eta\Psi(\theta_0,\eta_0)[\hat\eta-\eta_0]
+\int_0^1(1-t)
\partial_{\eta\eta}^2\Psi(\theta_0,\eta_t)
[\hat\eta-\eta_0]^{\otimes2}\,\mathrm{d}t.
\]
The first term vanishes by orthogonality; boundedness of the bilinear second derivative controls the integral. \(\square\)
\end{proof}

Orthogonality controls the population term \(P(\varphi_{\hat\eta}-\varphi_{\eta_0})\). It does not, by itself, control the empirical-process term. These are logically different remainders.

### Cross-fitting

Partition the observations into folds \(I_1,\ldots,I_K\). For fold \(k\), estimate \(\hat\eta_{-k}\) using observations outside \(I_k\), then evaluate the score on \(I_k\). Conditional on the training data, \(\varphi_{\hat\eta_{-k}}\) is fixed relative to the held-out observations.

\begin{lemma}[cross-fitted empirical remainder]\label{lemma-cross-fitted-empirical-remainder}
Let \(I\) be a validation sample of size \(m\), independent of a training estimate \(\hat\eta\). If
\[
\|\varphi_{\hat\eta}-\varphi_{\eta_0}\|_{P,2}=o_p(1),
\]
then
\[
\frac1{\sqrt m}\sum_{i\in I}
\left[
\{\varphi_{\hat\eta}-\varphi_{\eta_0}\}(W_i)
-P(\varphi_{\hat\eta}-\varphi_{\eta_0})
\right]
=o_p(1).
\]
\end{lemma}

\begin{proof}\label{proof-3}
Conditional on the training sample, the summands are i.i.d. and centered. Their conditional variance is at most
\[
P(\varphi_{\hat\eta}-\varphi_{\eta_0})^2=o_p(1).
\]
Conditional Chebyshev inequality proves convergence to zero; integrating over the training data gives the unconditional conclusion. \(\square\)
\end{proof}

Cross-fitting replaces a global Donsker requirement by independence plus \(L_2\)-consistency. It does not eliminate moment conditions, the orthogonal bias remainder, or the need for fold sizes proportional to \(n\).

### A doubly robust example

\begin{example}[average treatment effect]\label{example-average-treatment-effect}
Observe \(W=(Y,A,X)\), \(A\in\{0,1\}\). Let
\[
\mu_a(x)=E(Y\mid A=a,X=x),
\qquad
e(x)=P(A=1\mid X=x),
\]
and
\[
\theta_0=P\{\mu_1(X)-\mu_0(X)\}.
\]
An influence function is
\[
\begin{aligned}
\varphi(W;\eta,\theta)
={}&\mu_1(X)-\mu_0(X)-\theta\\
&+\frac{A}{e(X)}\{Y-\mu_1(X)\}
-\frac{1-A}{1-e(X)}\{Y-\mu_0(X)\}.
\end{aligned}
\]
Assume true and fitted propensities stay in \([c,1-c]\) for some \(c>0\). Conditional on training, average over a fresh outcome and treatment given \(X\). The two regression errors \(d_a=\hat\mu_a-\mu_a\) then enter as
\[
d_1-d_0-e d_1/\hat e+(1-e)d_0/(1-\hat e)
=(\hat e-e)\{d_1/\hat e+d_0/(1-\hat e)\}.
\]
Taking expectations, bounding the inverse weights by \(1/c\) and using Cauchy–Schwarz gives
\[
|P\varphi(W;\hat\eta,\theta_0)|
\lesssim
\|\hat e-e\|_{P,2}
\left(
\|\hat\mu_1-\mu_1\|_{P,2}
+\|\hat\mu_0-\mu_0\|_{P,2}
\right).
\]
\end{example}

Thus root-\(n\) inference is possible if the product of propensity and outcome-regression errors is \(o_p(n^{-1/2})\). Two \(O_p(n^{-1/4})\) bounds alone give only \(O_p(n^{-1/2})\) for the product. One little-oh improvement suffices at this boundary. The identity also shows that the population drift is exactly zero when either the propensity or both outcome regressions are exact.

### A general orthogonal-score theorem

\begin{theorem}\label{theorem-a-general-orthogonal-score-theorem}
Let \(\hat\theta\) solve a cross-fitted empirical equation based on
\(\psi(W;\theta,\hat\eta)\) with a fixed number of independent-data validation folds, each of asymptotically positive sample fraction. Fit nuisances outside the corresponding validation fold. Assume \(P\psi(W;\theta_0,\eta_0)=0\) and impose the nuisance conditions fold by fold. Suppose the following hold.

1. \(\hat\theta\to_p\theta_0\);
2. \(A=\partial_\theta P\psi(W;\theta_0,\eta_0)\) is nonsingular;
3. \(P\|\psi(W;\theta_0,\eta_0)\|^2<\infty\);
4. the cross-fitted \(L_2\) difference of scores is \(o_p(1)\);
5. \[     \sqrt n\,     P\{\psi(W;\theta_0,\hat\eta)-\psi(W;\theta_0,\eta_0)\}     =o_p(1);     \]
6. the estimating-equation and \(\theta\)-linearization remainders are \(o_p(n^{-1/2})\).

Then
\[
\sqrt n(\hat\theta-\theta_0)
=
-A^{-1}\mathbb G_n\psi(W;\theta_0,\eta_0)+o_p(1),
\]
and the covariance of the limiting normal law is
\[
A^{-1}P(\psi_0\psi_0^\top)A^{-\top}.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-a-general-orthogonal-score-theorem}
Let \(I_k\) be a validation fold of size \(n_k\) and \(D_k\) the difference between fitted and true scores at \(\theta_0\) on that fold. Conditionally on its training data the scaled centered sum \(n_k^{-1/2}\sum_{i\in I_k}(D_k(W_i)-PD_k)\) has second moment at most \(P\|D_k\|^2=o_p(1)\). Bound the conditional exceedance probability by the smaller of one and this moment divided by the squared tolerance. Taking expectations gives convergence to zero. Multiplying by \(\sqrt{n_k/n}\) and summing finitely many terms preserves this order even though training samples overlap. The drift sum \(\sum_k(n_k/n)\sqrt n PD_k\) also vanishes by assumption 5.

The equation and linearization now give \(0=\mathbb G_n\psi_0+A\sqrt n(\hat\theta-\theta_0)+o_p(1)\). Multiply by \(-A^{-1}\) and rearrange. The i.i.d. multivariate CLT applies to the centered square-integrable true scores. Transforming their limiting covariance on both sides by the inverse gives the displayed matrix.
\end{proof}

The theorem separates four jobs that should never be compressed into the phrase “by orthogonality”: identify the score derivative in \(\theta\), control nuisance bias, control the random empirical index, and verify the central limit theorem for the true score.

### Efficiency and the larger theory

When \(\psi_0\) is the efficient influence function, its variance is the semiparametric efficiency bound. Tangent spaces, projections, pathwise differentiability, and convolution lower bounds are developed in <a href="{{ '/notes/statistical-inference/semiparametric-inference-interface/' | relative_url }}">Statistical inference, §27</a> and the corresponding chapters of <a href="{{ '/notes/statistical-decision-theory/' | relative_url }}">Statistical decision theory</a>. The empirical-process contribution is now explicit: it is the uniform or cross-fitted control that turns an influence-function identity into a valid sample expansion.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For estimation errors \(n^{-0.2}\) and \(n^{-0.4}\), a product remainder multiplied by \(\sqrt n\) is bounded at order \(n^{-0.1}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can a quarter-power bound for each nuisance guarantee negligible drift?

\begin{hint}
Try equality in the product bound.
\end{hint}

\begin{solution}
At errors exactly \(n^{-1/4}\) a remainder equal to their product leaves scaled drift one. Independent fitting cannot remove this population term.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 25 on nuisance parameters and efficient estimation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
