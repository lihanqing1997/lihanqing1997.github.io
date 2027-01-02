---
layout: note-detail
breadcrumb_child_label_en: "12. Markov chain Monte Carlo"
breadcrumb_child_label_fr: "12. Monte Carlo par chaînes de Markov"
breadcrumb_child_label_zh: "12. 马尔可夫链蒙特卡罗"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/monte-carlo-integration-simulation-error/"
note_next_url: "/notes/bayesian-statistics/hamiltonian-monte-carlo-diagnostics/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Convert autocorrelation into integration error.
{: .note-learning-goal}

Markov chain Monte Carlo replaces independent posterior draws by a Markov chain whose invariant law is the posterior. Correctness is about invariance and ergodic averages, not about visual randomness of the path.

### Invariant distributions

The chain must preserve the posterior distribution.

\begin{definition}\label{definition-invariant-distributions}
A Markov kernel \(K\) has invariant distribution \(\Pi\) if
\[
\int \Pi(\mathrm{d}\theta)K(\theta,A)=\Pi(A)
\]
for all measurable \(A\).
\end{definition}

\begin{proposition}\label{proposition-invariant-distributions}
If \(K\) satisfies detailed balance,
\[
\Pi(\mathrm{d}\theta)K(\theta,\mathrm{d}\vartheta)
=\Pi(\mathrm{d}\vartheta)K(\vartheta,\mathrm{d}\theta),
\]
then \(\Pi\) is invariant.
\end{proposition}

\begin{proof}\label{proof-1}
Integrate both sides of detailed balance over \(\theta\) and over \(\vartheta\in A\). The right side becomes \(\Pi(A)\), proving invariance.
\end{proof}

### Metropolis-Hastings

Metropolis-Hastings builds a reversible kernel from a proposal and an accept-reject step.

\begin{definition}\label{definition-metropolis-hastings}
Given proposal density \(q(\theta,\vartheta)\), accept the proposed \(\vartheta\) with probability
\[
\alpha(\theta,\vartheta)=1\wedge
\frac{\pi(\vartheta\mid X)q(\vartheta,\theta)}
{\pi(\theta\mid X)q(\theta,\vartheta)}.
\]
\end{definition}

\begin{proof}\label{proof-2}
For \(\theta\ne\vartheta\), the transition density is \(q(\theta,\vartheta)\alpha(\theta,\vartheta)\). Multiplying by \(\pi(\theta\mid X)\) gives the minimum of \(\pi(\theta)q(\theta,\vartheta)\) and \(\pi(\vartheta)q(\vartheta,\theta)\), which is symmetric in \(\theta,\vartheta\). The holding probability handles the diagonal.
\end{proof}

### Ergodic averages

After invariance, the question becomes whether time averages converge to posterior expectations.

\begin{theorem}\label{theorem-ergodic-averages}
For a Harris ergodic Markov chain with invariant law \(\Pi\), and integrable \(g\),
\[
\frac1N\sum_{s=1}^N g(\theta_s)\to\int g\,\mathrm{d}\Pi
\]
almost surely.
\end{theorem}

\begin{proof}\label{proof-3}
Harris ergodicity gives convergence of the transition probabilities to \(\Pi\) and recurrence strong enough for the Markov-chain ergodic theorem. Applying that theorem to the integrable function \(g\) yields almost-sure convergence of time averages to the invariant expectation. In the stationary case this is the pointwise ergodic theorem; the general Harris case follows by regeneration or small-set approximation.
\end{proof}

\begin{remark}\label{remark-ergodic-averages}
Autocorrelation changes Monte Carlo variance but not the invariant target. Poor mixing is an efficiency problem unless the chain has not reached the relevant region in practical time.
\end{remark}

### Trace plots and autocorrelation

MCMC diagnostics should be interpreted as diagnostics of computation, not diagnostics of the statistical model.

\begin{remark}\label{remark-trace-plots-and-autocorrelation}
Multiple chains, rank plots, effective sample size, and autocorrelation estimates all try to detect whether the simulated averages are reliable approximations to posterior integrals.
\end{remark}

### Detailed balance and invariance

\begin{definition}\label{definition-detailed-balance-and-invariance}
A Markov kernel \(K\) is reversible with respect to \(\pi\) if
\[
\pi(\mathrm{d}x)K(x,\mathrm{d}y)
=\pi(\mathrm{d}y)K(y,\mathrm{d}x)
\]
as measures on the product space.
\end{definition}

\begin{proposition}\label{proposition-detailed-balance-and-invariance}
Detailed balance implies invariance:
\[
\int\pi(\mathrm{d}x)K(x,A)=\pi(A).
\]
\end{proposition}

\begin{proof}\label{proof-4}
Integrate the detailed-balance identity over
\(x\in\mathsf X\) and \(y\in A\):
\[
\int_{\mathsf X}\pi(\mathrm{d}x)K(x,A)
=\int_A\pi(\mathrm{d}y)K(y,\mathsf X)
=\pi(A).
\]
\end{proof}

### Metropolis-Hastings kernel

\begin{theorem}\label{theorem-metropolis-hastings-kernel}
Let \(q(y\mid x)\) be a proposal and define
\[
\alpha(x,y)
=1\wedge
\frac{\pi(y)q(x\mid y)}
{\pi(x)q(y\mid x)}.
\]
The transition that proposes \(Y\sim q(\cdot\mid x)\), accepts with probability \(\alpha(x,Y)\), and otherwise remains at \(x\), is reversible with respect to \(\pi\).
\end{theorem}

\begin{proof}\label{proof-5}
For \(x\ne y\), the accepted transition flow is
\[
\pi(x)q(y\mid x)\alpha(x,y)
=\min\{\pi(x)q(y\mid x),
\pi(y)q(x\mid y)\},
\]
which is symmetric in \(x,y\). The rejection mass lies on the diagonal and is automatically symmetric. Hence detailed balance holds.
\end{proof}

### Ergodicity and laws of large numbers

\begin{theorem}[Harris ergodic theorem]\label{theorem-harris-ergodic-theorem}
If a Markov chain is positive Harris recurrent and aperiodic with invariant probability \(\pi\), then for every
\(g\in L^1(\pi)\),
\[
\frac1N\sum_{s=1}^Ng(\Theta_s)
\longrightarrow\int g\,\mathrm{d}\pi
\quad\text{almost surely}
\]
from every initial state outside a \(\pi\)-null exceptional set.
\end{theorem}

\begin{proof}\label{proof-6}
Start at stationarity. For an invariant path event \(A\) write \(f(x)=P_x(A)\). By invariance and the Markov property, \(f(\Theta_n)=E[1_A\mid\Theta_0,\ldots,\Theta_n]\). Bounded martingale convergence gives almost sure limit \(1_A\). This martingale has constant second moment by stationarity, so the expected square of each increment is zero. Thus \(f(\Theta_0)=1_A\) almost surely. If both level sets of \(f\) at zero and one had positive stationary mass, Harris recurrence would force visits to both from almost every start, contradicting constancy. The stationary shift is ergodic.

Apply Birkhoff's ergodic theorem to the integrable first-coordinate function under the stationary shift. Its invariant conditional mean equals \(\pi g\). Integrating the failure probability \(P_x(\text{failure})\) against \(\pi\) now gives zero, so the conclusion holds for almost every start. Aperiodicity is unnecessary for this average.
\end{proof}

Invariance alone is insufficient: a kernel that never moves preserves every distribution. Irreducibility, recurrence, and adequate mixing are the properties that turn invariance into useful integration.

### Markov-chain central limit theorem

\begin{theorem}\label{theorem-markov-chain-central-limit-theorem}
For a stationary geometrically ergodic Harris chain with \(\pi |g|^{2+\delta}<\infty\) for some \(\delta>0\), assume also absolute summability of the autocovariances and uniform integrability of \(N(\bar g_N-\pi g)^2\) for the variance identification. Then
\[
\sqrt N(\bar g_N-\pi g)
\Rightarrow N(0,\sigma_{\mathrm{MCMC}}^2),
\]
where
\[
\sigma_{\mathrm{MCMC}}^2
=\gamma_0+2\sum_{k=1}^\infty\gamma_k,
\qquad
\gamma_k=\operatorname{Cov}_\pi\{g(\Theta_0),g(\Theta_k)\}.
\]
\end{theorem}
{: data-result-status="external"}

\begin{proof}[CLT input and variance calculation.]\label{proof-7}
The distributional limit is an external input from Roberts and Rosenthal, *General state space Markov chains and MCMC algorithms*, Theorem 24. The stationary geometrically ergodic chain and the moment strictly above two are its required setting. To identify the long-run variance, count the \(N-k\) pairs at lag \(k\) in each direction:
\[
N\operatorname{Var}(\bar g_N)=\gamma_0+2\sum_{k=1}^{N-1}(1-k/N)\gamma_k.
\]
Absolute summability permits dominated convergence over lags. Uniform integrability of the squared normalized errors permits convergence of their expectations to the second moment of the CLT limit. These two calculations give the stated equality.
\end{proof}

\begin{definition}\label{definition-markov-chain-central-limit-theorem}
The integrated autocorrelation time and effective sample size are
\[
\tau_g
=1+2\sum_{k\ge1}\rho_k,
\qquad
N_{\mathrm{eff},g}=\frac{N}{\tau_g},
\]
where \(\rho_k=\gamma_k/\gamma_0\). They depend on \(g\): one chain has no single effective sample size for every posterior feature.
\end{definition}

### Batch-means variance estimation

\begin{proposition}\label{proposition-batch-means-variance-estimation}
Divide \(N=ab\) draws into \(a\) consecutive batches of length \(b\), with batch means
\(\bar g_j\). Under the preceding stationary variance conditions with \(a,b\to\infty\), suppose the scaled batches \(Z_j=\sqrt b(\bar g_j-\pi g)\) have fourth moments and \(a^{-2}\sum_{j,k}|\operatorname{Cov}(Z_j^2,Z_k^2)|\to0\). Then
\[
\widehat\sigma_{\mathrm{BM}}^2
=\frac{b}{a-1}
\sum_{j=1}^a(\bar g_j-\bar g_N)^2
\xrightarrow{P}\sigma_{\mathrm{MCMC}}^2.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-batch-means-variance-estimation}
Put \(Z_j=\sqrt b(\bar g_j-\pi g)\). By stationarity and the variance calculation above, \(E Z_1^2\to\sigma_{\mathrm{MCMC}}^2\). The stated covariance bound gives \(\operatorname{Var}(a^{-1}\sum_j Z_j^2)=o(1)\). Meanwhile \(E\bar Z^2=b\operatorname{Var}(\bar g_N)=O(1/a)\). The estimate equals \(a\{a^{-1}\sum Z_j^2-\bar Z^2\}/(a-1)\), proving convergence. A CLT alone would not justify the triangular array average of squared batches.
\end{proof}

The Monte Carlo standard error is
\(\widehat\sigma_{\mathrm{BM}}/\sqrt N\). Reporting posterior standard deviation without MCSE says nothing about numerical precision.

### Gibbs sampling and blocking

\begin{example}[correlated Gaussian target]\label{example-correlated-gaussian-target}
Let
\[
(\theta_1,\theta_2)\sim
N\left(0,
\begin{bmatrix}1&\rho\\\rho&1\end{bmatrix}
\right).
\]
The Gibbs conditionals are
\[
\theta_1\mid\theta_2\sim
N(\rho\theta_2,1-\rho^2),
\qquad
\theta_2\mid\theta_1\sim
N(\rho\theta_1,1-\rho^2).
\]
One full sweep induces an autoregressive coefficient \(\rho^2\) for either coordinate, so mixing becomes arbitrarily slow as \(|\rho|\to1\). Drawing both coordinates jointly would be independent across iterations.
\end{example}

### Rank-normalized split \(\widehat R\)

With multiple chains, split each chain in half, rank-normalize pooled draws, and compare between- and within-chain variances:
\[
\widehat R
=\sqrt{\frac{\widehat V}{W}}.
\]
Values appreciably above one indicate that chains have not mixed to a common distribution. Rank normalization makes the statistic more stable for heavy-tailed targets; folded ranks help detect scale disagreement. A value near one is necessary but not sufficient: all chains can be trapped in the same region.

### Failure modes that diagnostics must target

- multimodality and mode isolation;
- funnels and strong posterior curvature;
- heavy tails with slow return;
- discrete bottlenecks and label switching;
- poor parameterization or proposal scale;
- high autocorrelation in the actual decision functional.

Convergence cannot be certified from finite output alone. Reliable practice combines multiple dispersed initializations, geometry-aware algorithms, function-specific ESS and MCSE, rank plots, and problem-specific invariants or simulated-data calibration.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For unit variance and autocorrelation \(\rho^k\), the asymptotic variance is \(1+2\rho/(1-\rho)\). At \(\rho=0.8\) this equals 9, so 900 draws have the asymptotic mean precision of 100 independent draws.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can effective sample size exceed the draw count?

\begin{hint}
Try negative correlation.
\end{hint}

\begin{solution}
For \(\rho=-1/2\) the factor is \(1/3\). Effective size for the mean is about \(3N\). Alternating errors cancel, though this need not hold for other functionals.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapter 11 on Markov chain simulation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
