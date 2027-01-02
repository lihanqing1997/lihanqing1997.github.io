---
layout: note-detail
breadcrumb_child_label_en: "18. Bernstein-von Mises theorem"
breadcrumb_child_label_fr: "18. Théorème de Bernstein-von Mises"
breadcrumb_child_label_zh: "18. 伯恩斯坦-冯·米塞斯定理"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/local-asymptotic-normality-laplace-approximation/"
note_next_url: "/notes/bayesian-statistics/credible-sets-frequentist-coverage/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Identify the centering required by posterior normality.
{: .note-learning-goal}

The Bernstein-von Mises theorem says that, in regular finite-dimensional models, the posterior is asymptotically Gaussian and prior effects disappear at first order.

### Total variation formulation

The strongest common formulation compares the whole posterior law, not only means and variances.

\begin{definition}\label{definition-total-variation-formulation}
Let \(\hat\theta_n\) be an efficient estimator. A Bernstein-von Mises theorem states
\[
\left\|\Pi\left(\sqrt n(\theta-\hat\theta_n)\in\cdot\mid X^{(n)}\right)
-N(0,I_{\theta_0}^{-1})\right\|_{\mathrm{TV}}\to0
\]
in \(P_{\theta_0}\)-probability.
\end{definition}

\begin{remark}\label{remark-total-variation-formulation}
Centering at \(\hat\theta_n\) removes the random first-order shift. Centering at \(\theta_0\) gives a Gaussian with random mean \(I_{\theta_0}^{-1}\Delta_n\).
\end{remark}

### Proof mechanism

The proof has three conceptual parts: localization, LAN, and prior flatness.

\begin{theorem}\label{theorem-proof-mechanism}
Assume posterior localization at \(n^{-1/2}\)-scale, LAN at \(\theta_0\), nonsingular Fisher information, and a prior density continuous and positive at \(\theta_0\). Then the finite-dimensional BvM conclusion holds.
\end{theorem}

\begin{proof}
Write the posterior in local coordinates \(h=\sqrt n(\theta-\theta_0)\). Outside large compact sets, localization makes the posterior mass negligible. On compact sets, LAN and prior continuity make the posterior density uniformly close to a Gaussian kernel. Normalizing constants converge by dominated convergence on compact sets plus the tail bound, yielding total variation convergence.
\end{proof}

### Credible ellipsoids

BvM connects Bayesian credible regions with frequentist confidence regions.

\begin{corollary}\label{corollary-credible-ellipsoids}
Let \(C_n=\{\theta:n(\theta-\hat\theta_n)^\top I_{\theta_0}(\theta-\hat\theta_n)\le\chi^2_{d,1-\alpha}\}\). Under BvM and efficient centering, \(C_n\) has asymptotic posterior probability \(1-\alpha\) and frequentist coverage \(1-\alpha\).
\end{corollary}

\begin{proof}
Posterior credibility follows from convergence of the local posterior to the standard chi-square radius. Frequentist coverage follows because \(\sqrt n(\hat\theta_n-\theta_0)\Rightarrow N(0,I_{\theta_0}^{-1})\).
\end{proof}

### Where BvM fails

BvM is not automatic in nonregular or infinite-dimensional problems.

\begin{remark}\label{remark-where-bvm-fails}
Boundary parameters, weak identifiability, growing dimension, nonparametric models, and irregular functionals can preserve prior influence or produce non-Gaussian limits.
\end{remark}

### Regular finite-dimensional theorem

\begin{theorem}[Bernstein-von Mises]\label{theorem-bernstein-von-mises}
Let
\(\theta\in\Theta\subset\mathbb R^d\), with true interior point
\(\theta_0\). Suppose:

1. the model is identifiable and differentiable in quadratic mean at \(\theta_0\);
2. \(I_{\theta_0}\) is nonsingular;
3. the prior has a density continuous and positive at \(\theta_0\);
4. the posterior is consistent and localizes at \(n^{-1/2}\) rate;
5. the LAN remainder is uniform on every fixed ball in local coordinates.

Then
\[
\left\|
\Pi\left(
\sqrt n(\theta-\widehat\theta_n)\in\cdot
\mid X^{(n)}
\right)
-N_d(0,I_{\theta_0}^{-1})
\right\|_{\mathrm{TV}}
\xrightarrow{P_{\theta_0}}0,
\]
for any efficient estimator satisfying
\[
\sqrt n(\widehat\theta_n-\theta_0)
=I_{\theta_0}^{-1}\Delta_n+o_P(1).
\]
\end{theorem}

\begin{proof}
Use \(h=\sqrt n(\theta-\theta_0)\). On any fixed ball the log prior ratio tends uniformly to zero by continuity and positivity. The uniform likelihood expansion and completion of the square give a density proportional to \(e^{r_n(h)}\) times the \(N(I^{-1}\Delta_n,I^{-1})\) density, with supremum error \(\eta_n=\sup|r_n|=o_P(1)\). Conditional on the ball both the weight and its Gaussian average lie in \([e^{-\eta_n},e^{\eta_n}]\), bounding conditional total variation by \(e^{2\eta_n}-1\).

Given a tolerance, make both outside probabilities small with arbitrarily high probability by first choosing a large radius. This uses posterior tightness in local coordinates and tightness of the Gaussian center. Restricting a law costs at most its outside mass. Now increase \(n\) at that fixed radius. Finally translate by the estimated center. Its difference from \(I^{-1}\Delta_n\) is \(o_P(1)\), and Gaussian densities are continuous under translation in \(L^1\).
\end{proof}

### Consequences for posterior moments

\begin{proposition}\label{proposition-consequences-for-posterior-moments}
Total-variation BvM guarantees convergence of posterior expectations only for uniformly bounded functions. To conclude
\[
E(\theta\mid X^{(n)})
=\widehat\theta_n+o_P(n^{-1/2})
\]
and
\[
n\operatorname{Var}(\theta\mid X^{(n)})
\xrightarrow{P}I_{\theta_0}^{-1},
\]
one additionally needs uniform integrability of the local posterior first and second moments.
\end{proposition}

\begin{proof}
Total variation controls bounded truncations of \(h\) and \(hh^\top\). Uniform integrability makes the truncated-tail expectations vanish uniformly, permitting removal of the truncation. Transform back from \(h=\sqrt n(\theta-\widehat\theta_n)\).
\end{proof}

### Smooth functional delta method

\begin{theorem}\label{theorem-smooth-functional-delta-method}
Let
\(\psi:\mathbb R^d\to\mathbb R^k\) be differentiable at \(\theta_0\), with derivative matrix \(\dot\psi_{\theta_0}\). Under BvM,
\[
\sqrt n\{\psi(\theta)-\psi(\widehat\theta_n)\}
\mid X^{(n)}
\]
converges in total variation, under suitable localization, to
\[
N_k\left(
0,\,
\dot\psi_{\theta_0}
I_{\theta_0}^{-1}
\dot\psi_{\theta_0}^\top
\right).
\]
\end{theorem}

\begin{proof}
Uniformly on bounded local \(h\),
\[
\sqrt n\{
\psi(\theta_0+h/\sqrt n)-\psi(\theta_0)
\}
=\dot\psi_{\theta_0}h+o(1).
\]
Push the local Gaussian posterior through this asymptotically linear map and use posterior localization.
\end{proof}

### Prior disappearance is first order

BvM says that any fixed prior density positive and continuous at truth disappears from the first-order local shape. It does not say priors are irrelevant:

- they determine support and can exclude truth;
- they affect \(O(n^{-1})\) bias and finite-sample tails;
- they influence marginal likelihood at \(O(1)\);
- they can dominate weakly identified or nonregular directions;
- they remain central in prediction outside observed support.

### Explicit normal-location example

\begin{example}\label{example-explicit-normal-location-example}
If
\[
X_i\sim N(\theta,\sigma^2),
\qquad
\theta\sim N(m_0,\tau_0^2),
\]
then
\[
\theta\mid X
\sim N(m_n,v_n),
\]
\[
v_n=\left(\frac n{\sigma^2}+\frac1{\tau_0^2}\right)^{-1},
\qquad
m_n=v_n\left(\frac{n\bar X}{\sigma^2}
+\frac{m_0}{\tau_0^2}\right).
\]
As \(n\to\infty\),
\[
nv_n\to\sigma^2,\qquad
\sqrt n(m_n-\bar X)\to0.
\]
Thus the posterior centered at the MLE \(\bar X\) has exact asymptotic variance \(\sigma^2/n\), independent of the fixed prior.
\end{example}

### Concrete failure mechanisms

\begin{example}[uniform endpoint]\label{example-uniform-endpoint}
If
\[
X_i\sim\operatorname{Uniform}(0,\theta),
\]
the MLE is \(X_{(n)}\), and
\[
n\frac{\theta_0-X_{(n)}}{\theta_0}
\Rightarrow\operatorname{Exp}(1).
\]
The local rate is \(n^{-1}\), not \(n^{-1/2}\), and the likelihood has a moving support boundary. The posterior local limit is one-sided exponential-like rather than Gaussian.
\end{example}

\begin{example}[weak mixture identification]\label{example-weak-mixture-identification}
In an overfitted finite mixture, component labels are nonidentified and extra component weights may converge at nonstandard rates. The posterior can remain multimodal or concentrate on singular strata, so nonsingular Fisher information and ordinary LAN fail.
\end{example}

In high-dimensional and nonparametric problems, BvM must be restated for a specified low-dimensional functional and topology. A global Gaussian approximation to the whole posterior is usually false.

### A worked application {#worked-application}

The usual fixed-prior argument requires local stability on the likelihood scale. A sequence of increasingly precise priors can change the limiting center without changing the leading curvature.

\begin{workedexample}\label{worked-application-case}
With \(n\) unit-variance normal observations and \(N(0,1)\) prior the posterior mean is \(n\bar X/(n+1)\). Its scaled difference from \(\bar X\) is \(-\sqrt n\,\bar X/(n+1)=o_P(1)\) at fixed truth.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace prior precision by \(\sqrt n\). Does the centering error vanish?

\begin{hint}
Compare precision to sample size after scaling.
\end{hint}

\begin{solution}
The scaled difference becomes \(-n\bar X/(n+\sqrt n)\to_P-\theta_0\). Unless the truth is zero this produces a nonvanishing shift even though scaled posterior variance tends to one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapters 7 and 10. Compare the local likelihood expansion with the extra concentration step in posterior convergence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
