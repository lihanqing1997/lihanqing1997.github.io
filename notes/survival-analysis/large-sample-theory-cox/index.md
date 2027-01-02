---
layout: note-detail
breadcrumb_child_label_en: "6. Large-sample theory for Cox estimators"
breadcrumb_child_label_fr: "6. Théorie asymptotique des estimateurs de Cox"
breadcrumb_child_label_zh: "6. Cox 估计量的大样本理论"
note_back_url: "/notes/survival-analysis/"
note_prev_url: "/notes/survival-analysis/partial-likelihood-score-information/"
note_next_url: "/notes/survival-analysis/baseline-hazard-survival-prediction/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Translate score convergence into coefficient uncertainty.
{: .note-learning-goal}

The asymptotic theory of the Cox estimator combines three ingredients: uniform laws of large numbers for random risk-set sums, a martingale central limit theorem for the score, and a local Taylor expansion of a concave criterion. Writing the assumptions explicitly reveals where censoring, support, and covariate regularity enter.

### Population risk-set moments

\begin{definition}\label{definition-population-risk-set-moments}
For \(k=0,1,2\), define normalized empirical moments
\[
\mathbb S_n^{(k)}(\beta,t)
=\frac1n\sum_{i=1}^n
Y_i(t)e^{\beta^\top Z_i(t)}Z_i(t)^{\otimes k}.
\]
Their population counterparts are
\[
s^{(k)}(\beta,t)
=E\{Y(t)e^{\beta^\top Z(t)}Z(t)^{\otimes k}\},
\]
with
\[
e(\beta,t)=\frac{s^{(1)}(\beta,t)}{s^{(0)}(\beta,t)},\qquad
v(\beta,t)=\frac{s^{(2)}(\beta,t)}{s^{(0)}(\beta,t)}
-e(\beta,t)e(\beta,t)^\top.
\]
\end{definition}

\begin{definition}[Regularity conditions]\label{definition-regularity-conditions}
Fix a compact parameter neighborhood \(B\) of the true \(\beta_0\) and a finite horizon \(\tau\). Assume:

1. the subjects are independent and identically distributed event histories;
2. \(Z(t)\) is predictable and uniformly bounded on \([0,\tau]\), or has an exponential envelope strong enough for all displayed risk-set moments;
3. \(\inf_{(\beta,t)\in B\times[0,\tau]}s^{(0)}(\beta,t)>0\);
4. \(\mathbb S_n^{(k)}\to s^{(k)}\) uniformly in probability for \(k=0,1,2\);
5. the baseline cumulative hazard satisfies \(\Lambda_0(\tau)<\infty\);
6. the information matrix \[ \Sigma =\int_0^\tau v(\beta_0,t) s^{(0)}(\beta_0,t)\,\mathrm{d}\Lambda_0(t) \] is positive definite.
\end{definition}

Bounded covariates are convenient rather than essential. Uniform convergence can instead be proved from Glivenko-Cantelli conditions for the indexed at-risk class; the relevant machinery is developed in <a href="{{ '/notes/empirical-processes/' | relative_url }}">empirical processes</a>.

### Deterministic limit of partial likelihood

\begin{proposition}\label{proposition-deterministic-limit-of-partial-likelihood}
Up to a term independent of \(\beta\),
\[
\frac1n\{\ell_p(\beta)-\ell_p(\beta_0)\}
\xrightarrow{P}Q(\beta)
\]
uniformly on \(B\), where
\[
Q(\beta)
=\int_0^\tau
\left[
(\beta-\beta_0)^\top s^{(1)}(\beta_0,t)
-s^{(0)}(\beta_0,t)
\log\frac{s^{(0)}(\beta,t)}{s^{(0)}(\beta_0,t)}
\right]\mathrm{d}\Lambda_0(t).
\]
Moreover, \(Q(\beta)\le Q(\beta_0)=0\), with equality only at \(\beta_0\) under identifiability.
\end{proposition}

\begin{proof}\label{proof-1}
Replace the average event measure by its compensator:
\[
\frac1n\sum_i\mathrm{d}N_i(t)
=\mathbb S_n^{(0)}(\beta_0,t)\,\mathrm{d}\Lambda_0(t)
+o_P(1)
\]
uniformly after integration against bounded predictable functions. The uniform convergence of risk-set sums then gives \(Q\). For each \(t\), introduce risk-set exponential-tilt weights under \(\beta_0\). Jensen's inequality gives
\[
\log E_{\beta_0,t}e^{(\beta-\beta_0)^\top Z}
\ge(\beta-\beta_0)^\top E_{\beta_0,t}Z,
\]
so the integrand in \(Q\) is nonpositive. Strictness follows if no nonzero direction is constant on almost every informative risk set.
\end{proof}

### Consistency

\begin{theorem}\label{theorem-consistency}
Under the regularity conditions, any maximizer \(\widehat\beta\) of \(\ell_p\) over a compact set containing \(\beta_0\) satisfies
\[
\widehat\beta\xrightarrow{P}\beta_0.
\]
\end{theorem}

\begin{proof}\label{proof-2}
For every neighborhood \(U\) of \(\beta_0\), compactness and the unique maximum of \(Q\) give
\[
\sup_{\beta\notin U}Q(\beta)<Q(\beta_0).
\]
Uniform convergence transfers this separation to \(n^{-1}\ell_p\) with probability tending to one. On that event no maximizer can lie outside \(U\). Since \(U\) is arbitrary, consistency follows.
\end{proof}

### Score central limit theorem

\begin{theorem}\label{theorem-score-central-limit-theorem}
Under the correctly specified Cox model,
\[
n^{-1/2}U_n(\beta_0)\Rightarrow N_p(0,\Sigma).
\]
\end{theorem}

\begin{proof}\label{proof-3}
The martingale representation is
\[
n^{-1/2}U_n(\beta_0)
=n^{-1/2}\sum_i\int_0^\tau
\{Z_i(t)-\bar Z_n(\beta_0,t)\}\,\mathrm{d}M_i(t).
\]
Its predictable bracket equals
\[
\int_0^\tau
V_n(\beta_0,t)\mathbb S_n^{(0)}(\beta_0,t)
\,\mathrm{d}\Lambda_0(t),
\]
which converges in probability to \(\Sigma\). Bounded covariates and positive risk sets make the maximal jump \(O_P(n^{-1/2})\), verifying Lindeberg's condition. The multivariate martingale CLT gives the result.
\end{proof}

### Asymptotic linearity and normality

\begin{theorem}\label{theorem-asymptotic-linearity-and-normality}
Under the regularity conditions,
\[
\sqrt n(\widehat\beta-\beta_0)
=\Sigma^{-1}\frac{1}{\sqrt n}U_n(\beta_0)+o_P(1)
\Rightarrow N_p(0,\Sigma^{-1}).
\]
Equivalently,
\[
\widehat\beta-\beta_0
=\frac1n\sum_{i=1}^n\phi_\beta(O_i)+o_P(n^{-1/2}),
\]
where one version of the influence function is
\[
\phi_\beta(O_i)
=\Sigma^{-1}\int_0^\tau
\{Z_i(t)-e(\beta_0,t)\}\,\mathrm{d}M_i(t).
\]
\end{theorem}

\begin{proof}\label{proof-4}
The score equation and the mean-value theorem give
\[
0=U_n(\widehat\beta)
=U_n(\beta_0)-\overline I_n(\widehat\beta-\beta_0)
\]
where \(\overline I_n=\int_0^1 I_n(\beta_0+t(\widehat\beta-\beta_0))\,\mathrm{d}t\). This integral avoids imposing the same intermediate point on different coordinates. Consistency and uniform convergence imply \(n^{-1}\overline I_n\xrightarrow{P}\Sigma\). Invert this matrix and combine with the score CLT. Replacing the empirical risk-set mean by its limit in the martingale sum costs \(o_P(1)\), yielding the influence representation.
\end{proof}

\begin{corollary}\label{corollary-asymptotic-linearity-and-normality}
The inverse observed information
\[
I_n(\widehat\beta)^{-1}
\]
estimates the first-order asymptotic covariance of \(\widehat\beta\). For any fixed nonzero \(a\),
\[
\frac{a^\top(\widehat\beta-\beta_0)}
{\{a^\top I_n(\widehat\beta)^{-1}a\}^{1/2}}
\Rightarrow N(0,1).
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-asymptotic-linearity-and-normality}
Uniform information convergence and consistency give \(I_n(\widehat\beta)/n\to_P\Sigma\succ0\). Inversion is continuous there, so \(na^\top I_n(\widehat\beta)^{-1}a\to_P a^\top\Sigma^{-1}a>0\) for \(a\ne0\). Multiply both numerator and denominator by \(\sqrt n\). The preceding normal limit for the contrast and Slutsky give the pivot.
\end{proof}

### Local alternatives

\begin{proposition}\label{proposition-local-alternatives}
Under local alternatives
\(\beta_n=\beta_0+h/\sqrt n\),
\[
n^{-1/2}U_n(\beta_0)\Rightarrow N_p(\Sigma h,\Sigma),
\qquad
\sqrt n(\widehat\beta-\beta_0)\Rightarrow N_p(h,\Sigma^{-1}).
\]
\end{proposition}

\begin{proof}\label{proof-5}
The partial log-likelihood is locally asymptotically quadratic:
\[
\ell_p(\beta_0+h/\sqrt n)-\ell_p(\beta_0)
=h^\top n^{-1/2}U_n(\beta_0)
-\frac12h^\top\Sigma h+o_P(1).
\]
Le Cam's third lemma shifts the score mean from zero to \(\Sigma h\). The estimator expansion then gives the second limit. LAN and contiguity are treated systematically in <a href="{{ '/notes/statistical-decision-theory/local-asymptotic-normality/' | relative_url }}">statistical decision theory</a>.
\end{proof}

### Misspecification and sandwich covariance

\begin{theorem}[pseudo-true Cox parameter]\label{theorem-pseudo-true-cox-parameter}
Suppose the true intensity need not be proportional hazards, but the empirical score converges uniformly to a deterministic map \(\Psi(\beta)\) with unique zero \(\beta^\star\). Under differentiability and nonsingularity of
\[
A=-\dot\Psi(\beta^\star),
\]
the partial-likelihood estimator satisfies
\[
\sqrt n(\widehat\beta-\beta^\star)
\Rightarrow N_p(0,A^{-1}BA^{-\top}),
\]
where \(B\) is the limiting covariance of \(n^{-1/2}U_n(\beta^\star)\).
\end{theorem}

\begin{proof}\label{proof-6}
Uniform convergence and identification imply
\(\widehat\beta\to\beta^\star\). Taylor expansion of the score gives
\[
\sqrt n(\widehat\beta-\beta^\star)
=A^{-1}n^{-1/2}U_n(\beta^\star)+o_P(1).
\]
A martingale or independent-cluster CLT supplies the covariance \(B\), and Slutsky's theorem completes the argument.
\end{proof}

The model-based information identity \(A=B\) holds under the correctly specified Cox intensity. Under misspecification or within-cluster dependence, a robust estimator uses empirical score-residual outer products for \(B\). This changes the variance, not the pseudo-true target \(\beta^\star\); scientific interpretation must therefore be reconsidered rather than rescued by robust standard errors alone.

### A worked application {#worked-application}

A derivative evaluated only at the truth cannot justify the substitution of a random root. Control throughout a neighborhood is one way to establish convergence of the integrated derivative.

\begin{workedexample}\label{worked-application-case}
If \(U_n(\beta_0)/\sqrt n\) converges to \(N(0,4)\) and average information along the segment to a consistent score root converges to 4, the scaled estimation error has variance limit in the normal approximation \(4/4^2=1/4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if the score limit has variance 9 with the same derivative limit?

\begin{hint}
Solve the integrated score equation before taking limits.
\end{hint}

\begin{solution}
The scaled root difference is the normalized score divided by average information. Slutsky's theorem gives \(N(0,9/16)\). Using inverse information alone would give \(1/4\), understating dispersion.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Andersen and Gill (1982), *Cox’s Regression Model for Counting Processes: A Large Sample Study*, §§2–3. Follow the predictable risk process into the partial likelihood and its limits.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
