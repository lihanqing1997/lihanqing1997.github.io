---
layout: note-detail
breadcrumb_child_label_en: "17. Bayesian Cox models and BvM questions"
breadcrumb_child_label_fr: "17. Modèles bayésiens de Cox et questions BvM"
breadcrumb_child_label_zh: "17. 贝叶斯 Cox 模型与 BvM 问题"
note_back_url: "/notes/survival-analysis/"
note_prev_url: "/notes/survival-analysis/high-dimensional-cox-regression/"
note_next_url: "/notes/survival-analysis/dependent-censoring-causal-survival/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Test whether a conditional posterior approximation survives model averaging.
{: .note-learning-goal}

A Bayesian Cox analysis must place a prior on both regression coefficients and the baseline cumulative hazard. A prior on \(\beta\) combined only with partial likelihood is a generalized Bayesian procedure; a full posterior requires an event-time likelihood and a baseline-hazard prior.

### Full semiparametric posterior

\begin{definition}\label{definition-full-semiparametric-posterior}
Let
\[
\Pi=\Pi_\beta\otimes\Pi_{\Lambda}
\]
be a prior on
\(\beta\in\mathbb R^p\) and nondecreasing cumulative hazards \(\Lambda\). Under independent censoring, the posterior is
\[
\Pi(\mathrm{d}\beta,\mathrm{d}\Lambda\mid O^{(n)})
\propto
\prod_{i=1}^n
\left[
\{e^{\beta^\top Z_i}\mathrm{d}\Lambda(X_i)\}^{\Delta_i}
e^{-e^{\beta^\top Z_i}\Lambda(X_i)}
\right]
\Pi_\beta(\mathrm{d}\beta)\Pi_\Lambda(\mathrm{d}\Lambda).
\]
\end{definition}

If censoring parameters are variation-independent and the prior factors, censoring-law terms cancel from this posterior. Dependent censoring requires a joint model or an identified weighted likelihood; it cannot be repaired by merely changing the prior on \(\Lambda\).

### Piecewise exponential conjugacy

\begin{example}\label{example-piecewise-exponential-conjugacy}
Partition time into intervals
\(I_k=(a_{k-1},a_k]\), let
\(\lambda_0(t)=\alpha_k\) on \(I_k\), and assign independent priors
\[
\alpha_k\sim\operatorname{Gamma}(a_k,b_k)
\]
in shape-rate form. Conditional on \(\beta\), define
\[
D_k=\sum_i\int_{I_k}\mathrm{d}N_i(t),\qquad
E_k(\beta)=\sum_i\int_{I_k}
Y_i(t)e^{\beta^\top Z_i(t)}\,\mathrm{d}t.
\]
Then
\[
\alpha_k\mid\beta,O^{(n)}
\sim\operatorname{Gamma}
\{a_k+D_k,\ b_k+E_k(\beta)\}.
\]
\end{example}

\begin{proof}\label{proof-1}
The likelihood kernel for \(\alpha_k\) is
\[
\alpha_k^{D_k}e^{-\alpha_kE_k(\beta)}.
\]
Multiplication by the gamma prior kernel
\(\alpha_k^{a_k-1}e^{-b_k\alpha_k}\) gives the stated posterior parameters.
\end{proof}

This representation supports Gibbs or Metropolis-within-Gibbs computation and makes prior regularization of sparse-event intervals visible. Letting the partition become too fine without scaling the gamma parameters can create a prior that changes with arbitrary discretization.

### Process priors for cumulative hazards

\begin{definition}\label{definition-process-priors-for-cumulative-hazards}
A gamma-process prior has independent increments satisfying
\[
\Lambda(B)\sim\operatorname{Gamma}\{\alpha(B),c\}
\]
for measurable time sets \(B\), where \(\alpha\) is a finite base measure on bounded intervals. More generally, a neutral-to-the-right prior makes multiplicative survival decrements over disjoint intervals independent.
\end{definition}

\begin{proposition}\label{proposition-process-priors-for-cumulative-hazards}
On a compact time interval with finite base measure \(\alpha\) and rate \(c>0\), a gamma random measure is almost surely purely atomic. Its cumulative hazard is nondecreasing and \(E\Lambda(B)=\alpha(B)/c\). If every nonempty open subinterval has positive base mass, every finite nonnegative measure is in the weak support.
\end{proposition}

\begin{proof}\label{proof-2}
Construct the measure from Poisson points \((t_i,z_i)\) with intensity \(\alpha(\mathrm dt)e^{-cz}\,\mathrm dz/z\) for \(z>0\). Set \(\Lambda=\sum_i z_i\delta_{t_i}\). The intensity integral of the jump sizes on \(B\) equals \(\alpha(B)\int_0^\infty e^{-cz}\,\mathrm dz=\alpha(B)/c\). The Poisson expectation formula therefore gives finite total mass almost surely. Disjoint sets give independent sums. For \(u\ge0\) the Poisson Laplace functional gives
\[
-\log E e^{-u\Lambda(B)}
=\alpha(B)\int_0^\infty(1-e^{-uz})e^{-cz}\frac{\mathrm dz}{z}
=\alpha(B)\int_0^u\frac{\mathrm dv}{c+v}.
\]
The last equality uses \((1-e^{-uz})/z=\int_0^u e^{-vz}\,\mathrm dv\) and Tonelli's theorem. The resulting transform \((c/(c+u))^{\alpha(B)}\) identifies the gamma law, including a point mass at zero if \(\alpha(B)=0\). The construction has no drift, so all its mass is in positive jumps.

For weak support, fix a target \(\mu\), finitely many continuous test functions bounded by \(M\) and a tolerance \(\epsilon>0\). Partition the interval into \(k\) cells of positive length so that each function oscillates by at most \(\eta\) on each cell. This is possible by uniform continuity. By independence and positivity of the gamma densities there is positive probability that every cell mass differs from its target by less than \(\delta/k\), even for target mass zero. On this event \(\Lambda\) has total mass at most \(\mu([0,\tau])+\delta\). Replacing a function by one value per cell in both integrals therefore gives the error bound
\[
\left|\int f\,\mathrm d(\Lambda-\mu)\right|
\le \eta(2\mu([0,\tau])+\delta)+M\delta.
\]
First choose \(\delta<1\) with \(M\delta<\epsilon/2\), then \(\eta\) small enough for the other term. This puts all the integrals inside their prescribed neighborhoods at once.
\end{proof}

### Posterior consistency and contraction

\begin{theorem}[contraction from observed-data tests]\label{theorem-testing-and-prior-mass-template}
Let \(L_\theta\) be the likelihood ratio for the observed sample relative to the truth in a dominated experiment with \(P_\theta\ll P_0\). Put \(r_n=n\varepsilon_n^2\to\infty\) with \(\varepsilon_n\downarrow0\). For a fixed \(M>0\) take \(A_n=\{\theta:d(\theta,\theta_0)>M\varepsilon_n\}\), where \(d\) measures an identifiable target through time \(\tau\). Suppose for some \(C>0\) and sieves \(F_n\),

1. \(P_0(\int L_\theta\,\mathrm{d}\Pi<e^{-Cr_n})\to0\),
2. \(\Pi(F_n^c)\le e^{-(C+1)r_n}\),
3. tests \(\phi_n\in[0,1]\) satisfy \(E_0\phi_n\to0\) and \(\sup_{\theta\in A_n\cap F_n}E_\theta(1-\phi_n)\le e^{-(C+1)r_n}\).

Then \(\Pi(A_n\mid O^{(n)})\to0\) in sampling probability.
\end{theorem}

\begin{proof}\label{proof-3}
Write \(D_n\) for the event that the denominator reaches the stated lower bound. Split posterior mass into a part multiplied by the test and the remainder. On the bad event use the bound one. On the good event divide the remaining numerator by the denominator bound. Taking expectations gives
\[
E_0\Pi(A_n\mid O^{(n)})\le P_0(D_n^c)+E_0\phi_n+
e^{Cr_n}\int_{A_n}E_\theta(1-\phi_n)\,\mathrm{d}\Pi(\theta).
\]
Tonelli applies to nonnegative integrands and the likelihood ratio changes the law. On the sieve use the test bound. Off it use one and the prior tail. The final term is at most \(2e^{-r_n}\). Markov's inequality proves the conclusion.
\end{proof}

To check the denominator, suppose a set of prior mass at least \(e^{-ar_n}\) has \(E_0\log L_\theta\ge -br_n\) and \(\operatorname{Var}_0(\log L_\theta)\le br_n\) uniformly. Average the log ratio under the normalized restricted prior. Jensen applied to centered squares bounds its variance by \(br_n\). Chebyshev puts the average above \(-(b+1)r_n\) except with probability at most \(b/r_n\). Jensen for the exponential now gives the first condition with \(C=a+b+1\).

**Identifiability check.** Under administrative censoring at \(\tau\), give two equally likely hazards the same value one up to \(\tau\) and distinct constant values afterward. The event densities through \(\tau\) and the censoring mass \(e^{-\tau}\) coincide. The posterior odds stay one. No test separates their tails, even though a two-point sieve has tiny entropy. To use a covering argument, first establish tests uniform on each covered set for the observed likelihood, then control the sum of type I errors.

### Fixed-dimensional Bernstein–von Mises limit {#fixed-dimensional-bernstein-von-mises-limit}

\begin{theorem}[integrated likelihood criterion]\label{theorem-semiparametric-bvm-for-beta-schematic}
Let \(h=\sqrt n(\beta-\beta_0)\), with fixed dimension and \(\widetilde I\succ0\). Write \(m_n(h)\) for the full observed likelihood integrated against the conditional baseline prior, multiplied by the coefficient prior density at the local parameter. Suppose on balls of deterministic radii \(M_n\to\infty\),
\[
\sup_{\|h\|\le M_n}\left|\log\frac{m_n(h)}{m_n(0)}
-h^\top\widetilde\Delta_n+\tfrac12 h^\top\widetilde I h\right|=o_{P_0}(1).
\]
Assume posterior mass outside these balls tends to zero in probability and \(\widetilde\Delta_n\Rightarrow N(0,\widetilde I)\). Put \(\widehat\beta=\beta_0+\widetilde I^{-1}\widetilde\Delta_n/\sqrt n\). Then the posterior of \(\sqrt n(\beta-\widehat\beta)\) converges in total variation in probability to \(N(0,\widetilde I^{-1})\).
\end{theorem}

\begin{proof}\label{proof-4}
The Gaussian with mean \(\widetilde I^{-1}\widetilde\Delta_n\) and covariance \(\widetilde I^{-1}\) has tight random center. Its conditional second moment is \(O_P(1)\), so Markov bounds the outside probability by \(O_P(1)/M_n^2\). On the ball, completing the square shows that the ratio of the restricted normalized densities lies between \(e^{-2\eta_n}\) and \(e^{2\eta_n}\) for the displayed supremum \(\eta_n\). One factor comes from the kernel and one from normalization. Integrating and adding both outside probabilities proves convergence. Subtract the Gaussian center to conclude.
\end{proof}

For coverage, a computable center must agree with this center up to \(o_P(n^{-1/2})\). Then the sampling squared information norm of its scaled error tends to \(\chi^2_p\) by the score limit. The posterior quantile of the corresponding squared radius tends to the same law's quantile by total variation and strict increase of the limiting distribution. Thus the associated ellipsoid has nominal asymptotic coverage for fixed credibility in \((0,1)\).

The integrated expansion is the model-specific step. A nuisance shift must preserve prior mass to first order, leave negligible integrated tails and control bias uniformly. For example, a bound \(C M_n\sqrt n\,\varepsilon_n^2\) for a quadratic nuisance error at rate \(\varepsilon_n\) requires that product to vanish for this argument. A partial-likelihood expansion does not establish these facts about the full posterior.
\begin{remark}[Why contraction alone is insufficient]\label{remark-why-contraction-alone-is-insufficient}
A nuisance posterior can be consistent and still induce first-order bias in \(\beta\). BvM requires the nuisance contraction rate and likelihood remainder to satisfy a no-bias condition, often resembling
\[
\sqrt n\,\varepsilon_n^2\to0,
\]
plus stability in a least-favorable direction. Credible-set validity is therefore stronger than posterior consistency.
\end{remark}

### Survival-function BvM

\begin{proposition}\label{proposition-survival-function-bvm}
If a joint BvM theorem holds for the efficient coordinates of
\((\beta,\Lambda_0)\), then for fixed \(z\) and \(t\),
\[
\sqrt n\{S(t\mid z)-\widehat S(t\mid z)\}
\mid O^{(n)}
\]
converges to a centered normal law with variance
\[
\operatorname{Var}_{P_0}
\left[
-S_0(t\mid z)e^{\beta_0^\top z}
\{\widetilde\phi_{\Lambda,t}
+\Lambda_0(t)z^\top\widetilde\phi_\beta\}
\right].
\]
\end{proposition}

\begin{proof}\label{proof-5}
The map
\[
(\beta,\Lambda)\mapsto
\exp\{-e^{\beta^\top z}\Lambda(t)\}
\]
is differentiable, with derivative represented by the influence expression in brackets. Apply the posterior delta method to the joint Gaussian limit.
\end{proof}

### Sparse high-dimensional Bayes

\begin{definition}\label{definition-sparse-high-dimensional-bayes}
A spike-and-slab prior may be written
\[
\pi(s)\,\frac{1}{\binom ps}
\sum_{|S|=s}
\left\{\prod_{j\in S}g(\beta_j)\right\}
\left\{\prod_{j\notin S}\delta_0(\mathrm{d}\beta_j)\right\},
\]
with a dimension prior satisfying approximately
\(\pi(s)\lesssim e^{-c s\log p}\). Continuous shrinkage alternatives include global-local priors, but exact support statements then require thresholding or decision rules.
\end{definition}

\begin{theorem}[sparse contraction template]\label{theorem-sparse-contraction-template}
Let \(\varepsilon_n=\sqrt{s_0\log p/n}\) with \(s_0\log p\to\infty\) and \(s_0\log p=o(n)\). Assume the observed-data contraction theorem above applies and, on its sieve, \(d(\theta,\theta_0)\ge c\|\beta-\beta_0\|_2\) for a fixed \(c>0\). Then posterior mass outside the coefficient ball of radius \(M\varepsilon_n/c\) tends to zero in probability.
\end{theorem}

\begin{proof}\label{proof-of-theorem-sparse-contraction-template}
On the sieve the target event implies \(d>M\varepsilon_n\). Off the sieve the same denominator calculation with no test bounds expected posterior mass by \(P_0(D_n^c)+e^{-r_n}\). Add the two bounds. A baseline rate needs a corresponding lower bound for the baseline distance.
\end{proof}
\begin{remark}[BvM boundary]\label{remark-bvm-boundary}
If the posterior concentrates on proper coordinate subspaces, its total variation distance from any nonsingular full-dimensional Gaussian tends to one. Their finite union has Gaussian mass zero for each \(n\). One may seek a BvM theorem for a fixed low-dimensional functional
\(a^\top\beta\), requiring posterior sparsity, an approximately sparse inverse-information direction, and a bias condition often stronger than contraction, such as
\[
s_0\log p=o(\sqrt n).
\]
Model-selection priors can also create nonuniform behavior near zero coefficients. The inferential claim must specify the functional and sparsity regime.
\end{remark}

### Computation and posterior checking

Useful algorithms include:

- Gibbs updates for piecewise exponential baseline hazards;
- Hamiltonian Monte Carlo for smooth finite-dimensional hazard bases;
- reversible-jump or birth-death methods for random partitions and sparse models;
- Laplace and variational approximations for large \(p\), followed by calibration checks because covariance is often underestimated.

Posterior predictive checking should compare event counts over time, risk-set residuals, survival calibration, and patterns of censoring. A good fit to partial likelihood alone does not validate the baseline hazard or absolute-risk predictions. The broader posterior, contraction, sparse-prior, and variational theory is developed in <a href="{{ '/notes/bayesian-statistics/' | relative_url }}">Bayesian statistics</a>.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Suppose the true support has posterior mass 0.94 and its conditional law for a contrast is within 0.03 of a Gaussian in total variation. Convexity gives overall distance at most \(0.94(0.03)+0.06=0.0882\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Give a lower bound if the other models all put the contrast exactly at zero and the Gaussian is nondegenerate.

\begin{hint}
Test the singleton at zero.
\end{hint}

\begin{solution}
The mixture assigns at least 0.06 to that singleton. The Gaussian gives it zero. Total variation is therefore at least 0.06 even if the conditional approximation is exact.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Kim (2006), *The Bernstein–von Mises theorem for the proportional hazard model*. Track the baseline prior and fixed regression dimension before considering sparse extensions.
- Kingman (1993), *Poisson Processes*, Chapter 3, for the sum over points and its Laplace transform.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
