---
layout: note-detail
breadcrumb_child_label_en: "6. Hierarchical models and exchangeability"
breadcrumb_child_label_fr: "6. Modèles hiérarchiques et échangeabilité"
breadcrumb_child_label_zh: "6. 层级模型与可交换性"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/prior-construction-jeffreys-weak-information/"
note_next_url: "/notes/bayesian-statistics/bayesian-regression-and-glms/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Quantify partial pooling and marginal dependence.
{: .note-learning-goal}

Hierarchical Bayes introduces latent structure and shared hyperparameters. Exchangeability explains why such models are natural for repeated units that have no intrinsic ordering.

### Conditional independence and partial pooling

A hierarchical model separates unit-level variation from population-level variation.

\begin{definition}\label{definition-conditional-independence-and-partial-pooling}
A basic two-level model has
\[
Y_i\mid\theta_i\sim P_{\theta_i},\qquad
\theta_i\mid\eta\stackrel{\mathrm{iid}}{\sim}G_\eta,\qquad
\eta\sim H.
\]
Conditional on \(\eta\), the unit parameters are independent; marginally, they are dependent.
\end{definition}

\begin{proposition}\label{proposition-conditional-independence-and-partial-pooling}
The posterior distribution of \(\theta_i\) uses information from both \(Y_i\) and the other observations through the hyperparameter \(\eta\).
\end{proposition}

\begin{proof}
The posterior factorizes as
\[
\pi(\eta,\theta_{1:n}\mid y)\propto h(\eta)\prod_{i=1}^n g_\eta(\theta_i)p_{\theta_i}(y_i).
\]
Integrating out \(\eta\) couples the conditional posterior of each \(\theta_i\) to all data \(y_{1:n}\).
\end{proof}

### Normal means shrinkage

The normal hierarchical model gives the clearest formula for partial pooling.

\begin{example}\label{example-normal-means-shrinkage}
If \(Y_i\mid\theta_i\sim N(\theta_i,\sigma^2)\) and \(\theta_i\mid\mu,\tau^2\sim N(\mu,\tau^2)\), then for fixed \((\mu,\tau^2)\),
\[
\mathbb E(\theta_i\mid Y_i,\mu,\tau^2)
=\frac{\tau^2}{\tau^2+\sigma^2}Y_i+\frac{\sigma^2}{\tau^2+\sigma^2}\mu.
\]
The posterior mean shrinks \(Y_i\) toward the population mean \(\mu\).
\end{example}

### Exchangeability and de Finetti representation

Exchangeability turns symmetry into a mixture representation.

\begin{theorem}\label{theorem-exchangeability-and-de-finetti-representation}
For an infinite exchangeable sequence \(Y_1,Y_2,\ldots\) taking values in a standard Borel space, there exists a random probability measure \(P\) such that, conditionally on \(P\), the \(Y_i\) are iid with common law \(P\).
\end{theorem}

\begin{proof}
A full proof is a measure-theoretic theorem. The key idea is that empirical measures form a reverse martingale under the exchangeable sigma-field, and conditional distributions given that tail information become iid directing laws.
\end{proof}

### Hyperpriors and identifiability

Hyperpriors must be chosen with the same care as ordinary priors.

\begin{remark}\label{remark-hyperpriors-and-identifiability}
Weak data information about variance components can make posterior behavior sensitive to hyperprior tails near zero or infinity. In hierarchical models, prior predictive checking is especially important because hyperparameters control the scale of entire groups.
\end{remark}

### Normal-normal partial pooling

\begin{theorem}\label{theorem-normal-normal-partial-pooling}
Suppose
\[
Y_j\mid\theta_j\sim N(\theta_j,\sigma_j^2),
\qquad
\theta_j\mid\mu,\tau^2\sim N(\mu,\tau^2),
\]
with \(\mu,\tau\) fixed. Then
\[
\theta_j\mid Y_j,\mu,\tau
\sim N(m_j,v_j),
\]
where
\[
v_j=\left(\frac1{\sigma_j^2}+\frac1{\tau^2}\right)^{-1},
\qquad
m_j=B_j\mu+(1-B_j)Y_j,
\qquad
B_j=\frac{\sigma_j^2}{\sigma_j^2+\tau^2}.
\]
\end{theorem}

\begin{proof}
Completing the square in
\[
\frac{(Y_j-\theta_j)^2}{\sigma_j^2}
+\frac{(\theta_j-\mu)^2}{\tau^2}
\]
gives posterior precision
\(\sigma_j^{-2}+\tau^{-2}\) and precision-weighted mean. Algebra converts that mean into the displayed convex combination.
\end{proof}

Groups with noisy observations have larger \(B_j\) and shrink more toward \(\mu\). When \(\tau\to0\), complete pooling results; when \(\tau\to\infty\), the estimates approach no pooling.

\begin{example}\label{example-normal-normal-partial-pooling}
If \(\sigma_j=4\), \(\tau=2\), \(\mu=10\), and \(Y_j=20\), then
\[
B_j=\frac{16}{20}=0.8,\qquad
m_j=0.8(10)+0.2(20)=12.
\]
The extreme observation is heavily shrunk because its sampling variance is four times the between-group variance.
\end{example}

### Exchangeability and de Finetti mixtures

\begin{theorem}[de Finetti for Bernoulli sequences]\label{theorem-de-finetti-for-bernoulli-sequences}
An infinite Bernoulli sequence \((X_i)\) is exchangeable if and only if there is a probability measure \(\Pi\) on \([0,1]\) such that
\[
P(X_1=x_1,\ldots,X_n=x_n)
=\int_0^1
\prod_{i=1}^n
p^{x_i}(1-p)^{1-x_i}\,\Pi(\mathrm{d}p)
\]
for every \(n\).
\end{theorem}

\begin{proof}
Any mixture on the right is invariant under permutations because the integrand depends only on the number of ones. Conversely let \(S_N=\sum_{i=1}^N X_i\). The laws of \(S_N/N\) on the compact interval have a weakly convergent subsequence with limit \(\Pi\). Conditional on \(S_N=m\) every placement of the ones is equally likely by exchangeability. The first \(n\) entries therefore have the law of sampling without replacement from this population.

Instead sample \(n\) independent uniform indices. Conditional on no collision the two sampling schemes agree, and a union bound puts the collision probability at most \(n(n-1)/(2N)\). Consequently the probability of any fixed pattern with \(k\) ones differs from \(E[(S_N/N)^k(1-S_N/N)^{n-k}]\) by at most that bound. Let \(N\) tend to infinity along the same subsequence for every fixed pattern. Bounded continuity of the polynomial yields the formula.
\end{proof}

\begin{remark}[Finite exchangeability]\label{remark-finite-exchangeability}
A finitely exchangeable vector need not extend to an infinite exchangeable sequence and need not be an exact iid mixture. The hierarchical representation is therefore a substantive extendibility assumption, not merely a synonym for permutation symmetry in one finite dataset.
\end{remark}

### Learning the population distribution

With unknown \((\mu,\tau)\), each group informs both its own \(\theta_j\) and the population distribution. The marginal model
\[
Y_j\mid\mu,\tau
\sim N(\mu,\sigma_j^2+\tau^2)
\]
shows that \(\tau\) is learned from between-group dispersion after removing sampling variance. With very few groups, this separation is weak and the prior on \(\tau\) materially affects shrinkage.

\begin{proposition}\label{proposition-learning-the-population-distribution}
If all \(\sigma_j=\sigma\) and \(\mu\) is known, the marginal log-likelihood for \(v=\tau^2\) is
\[
\ell(v)
=-\frac J2\log(\sigma^2+v)
-\frac{\sum_j(Y_j-\mu)^2}{2(\sigma^2+v)}
+C.
\]
Its unconstrained maximizer satisfies
\[
\sigma^2+\widehat v
=\frac1J\sum_j(Y_j-\mu)^2,
\]
with \(\widehat v\) truncated at zero.
\end{proposition}

\begin{proof}
Differentiate:
\[
\ell'(v)
=-\frac{J}{2(\sigma^2+v)}
+\frac{\sum_j(Y_j-\mu)^2}{2(\sigma^2+v)^2}.
\]
Set this to zero and enforce \(v\ge0\).
\end{proof}

### Centered and noncentered parameterizations

\begin{definition}\label{definition-centered-and-noncentered-parameterizations}
The centered form samples
\[
\theta_j\sim N(\mu,\tau^2).
\]
The noncentered form introduces
\[
\eta_j\sim N(0,1),\qquad
\theta_j=\mu+\tau\eta_j.
\]
\end{definition}

They define the same probability law but different posterior geometry. When group data are weak, centered \(\theta_j\) and small \(\tau\) create a narrow funnel, whereas \(\eta_j\) remains order one; noncentering often improves Hamiltonian sampling. With highly informative group data, centering can be more efficient. Partial noncentering interpolates between the two.

### Posterior prediction for a new group

\begin{proposition}\label{proposition-posterior-prediction-for-a-new-group}
A new latent effect has posterior predictive law
\[
p(\theta_{\mathrm{new}}\mid y)
=\int
N(\theta_{\mathrm{new}}\mid\mu,\tau^2)
\Pi(\mathrm{d}\mu,\mathrm{d}\tau\mid y).
\]
Its variance decomposes as
\[
\operatorname{Var}(\theta_{\mathrm{new}}\mid y)
=E(\tau^2\mid y)
+\operatorname{Var}(\mu\mid y).
\]
\end{proposition}

\begin{proof}
Apply total variance conditional on \((\mu,\tau)\). Conditional mean is \(\mu\), and conditional variance is \(\tau^2\).
\end{proof}

Prediction for a new group is generally more uncertain than estimation of the population mean. Confusing these targets is a common source of intervals that are much too narrow.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(Y_i=\mu+e_i\) with independent centered errors of variance 3 independent of a common random mean of variance 1, distinct observations have covariance 1 and correlation \(1/4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does averaging 100 such observations remove all variation around the population mean?

\begin{hint}
Separate the shared and individual terms.
\end{hint}

\begin{solution}
The average equals \(\mu+\bar e\). Its variance is \(1+3/100\). Further replication within this group cannot remove the random variation of \(\mu\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapter 5 on partial pooling.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
