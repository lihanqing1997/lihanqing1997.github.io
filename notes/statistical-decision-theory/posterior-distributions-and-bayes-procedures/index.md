---
layout: note-detail
breadcrumb_child_label_en: "23. Posterior distributions and Bayes procedures"
breadcrumb_child_label_fr: "23. Distributions postérieures et procédures bayésiennes"
breadcrumb_child_label_zh: "23. 后验分布与贝叶斯程序"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/tests-and-confidence-sets-gaussian/"
note_next_url: "/notes/statistical-decision-theory/sequential-experiments/"
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

**Learning goal.** Compare Bayes actions under different losses.
{: .note-learning-goal}

A posterior distribution is an input to a decision rule, not itself a decision. The loss determines which posterior functional is optimal. In regular finite-dimensional experiments, the Bernstein–von Mises theorem approximates the local posterior by the Gaussian shift posterior and thereby links Bayes procedures to frequentist efficiency.

### Posterior Bayes actions

\begin{theorem}\label{theorem-posterior-bayes-actions}
Under prior \(\Pi\), let
\(\Pi(\mathrm{d}\theta\mid X=x)\) be a posterior. If a measurable action
\(a^*(x)\) minimizes
\[
\rho(a\mid x)
=
\int L(\theta,a)\Pi(\mathrm{d}\theta\mid x)
\]
almost surely under the prior predictive law, then \(a^*\) is Bayes.
\end{theorem}

\begin{proof}\label{proof-of-theorem-posterior-bayes-actions}
For a nonnegative or integrable loss, disintegrate the joint prior and observation law. Given \(x\), the conditional risk of a randomized competitor is an average of \(\rho(a\mid x)\) under its action kernel. This average is at least \(\rho(a^*(x)\mid x)\) almost surely. Integrate against the predictive law. Measurability makes the minimizing choice an admissible decision rule for this comparison.
\end{proof}

Squared loss gives the posterior mean, absolute loss a posterior median, asymmetric linear loss a posterior quantile, and \(0\)-\(1\) loss on a finite parameter set a posterior mode. Credible sets require a set-valued loss or a posterior-content constraint plus a size criterion.

### Local posterior coordinates

At a true interior parameter \(\theta_0\), write
\[
h=\sqrt n(\theta-\theta_0).
\]
The posterior density of \(h\) is proportional to
\[
\exp\left\{
\ell_n(\theta_0+h/\sqrt n)-\ell_n(\theta_0)
\right\}
\pi(\theta_0+h/\sqrt n).
\]
LAN approximates the likelihood factor by
\[
\exp\{h^\top\Delta_n-\tfrac12h^\top Ih\},
\]
which is the kernel of
\[
N_p(I^{-1}\Delta_n,I^{-1}).
\]

### Bernstein–von Mises theorem

\begin{theorem}[regular parametric form]\label{theorem-regular-parametric-form}
Suppose:

1. the i.i.d. model is LAN at an interior \(\theta_0\) with nonsingular \(I_{\theta_0}\);
2. the prior has a density continuous and positive at \(\theta_0\);
3. the posterior concentrates in \(n^{-1/2}M_n\)-neighborhoods for every \(M_n\to\infty\);
4. the LAN remainder is uniform on bounded local sets and tails are controlled.

Then
\[
\left\|
\Pi\!\left(
\sqrt n(\theta-\theta_0)\in\cdot\mid X^{(n)}
\right)
-
N_p(I_{\theta_0}^{-1}\Delta_n,I_{\theta_0}^{-1})
\right\|_{\mathrm{TV}}
\xrightarrow{P_{\theta_0}}0.
\]
Equivalently, if
\(\hat\theta_n=\theta_0+n^{-1/2}I^{-1}\Delta_n+o_p(n^{-1/2})\),
\[
\Pi\!\left(
\sqrt n(\theta-\hat\theta_n)\in\cdot\mid X^{(n)}
\right)
\to
N_p(0,I^{-1})
\]
in total variation in probability.
\end{theorem}

\begin{proof}\label{proof-1}
In local coordinates compare the posterior with the normal law having mean \(I^{-1}\Delta_n\) and covariance \(I^{-1}\). Its density is proportional to \(\exp(h^\top\Delta_n-h^\top Ih/2)\) by completion of the square. On every fixed ball the ratio of the unnormalized posterior to this kernel times the prior density at the truth converges uniformly in probability to one by uniform LAN and prior continuity. If the ratio is between \(1-\eta\) and \(1+\eta\), the two normalizers on that ball satisfy the same bounds, so the normalized ratio differs from one by at most \(2\eta/(1-\eta)\) there.

The normal laws are tight in probability by tightness of the central sequence. The posterior concentration condition gives tightness on the same scale. Otherwise one could choose growing integer radii and a subsequence along which posterior tail mass exceeds a fixed tolerance with probability bounded away from zero. Extending those radii as a step sequence contradicts condition 3.

Choose the fixed radius large to make both outer masses small with high probability. Conditioning a law on a ball costs its outside mass in total variation. Add the two tail costs to the conditional comparison and let the tolerances vanish. Recentring changes the Gaussian mean by \(o_p(1)\), which changes its law by \(o_p(1)\) in total variation by continuity of translations of the normal density.
\end{proof}

### Bayes estimators and efficient risk

\begin{corollary}\label{corollary-bayes-estimators-and-efficient-risk}
Under squared loss and suitable posterior moment convergence, the posterior mean satisfies
\[
\sqrt n(\hat\theta_{\mathrm{Bayes}}-\theta_0)
=
I^{-1}\Delta_n+o_p(1)
\rightsquigarrow N_p(0,I^{-1}).
\]
For regularity assume the LAN expansion along convergent local directions and contiguity. For local quadratic minimaxity also assume uniform integrability of the squared scaled errors over bounded local shifts.
\end{corollary}

\begin{proof}\label{proof-of-corollary-bayes-estimators-and-efficient-risk}
Truncate each local coordinate to \([-M,M]\). Its two expectations differ by at most \(2M\) times the posterior approximation error in total variation. Posterior first-moment tail control and tight Gaussian centers allow removal of the truncation in probability. Thus the posterior mean has the stated expansion and the score CLT gives its limit.

Under each convergent local shift the remainder transfers by contiguity and the third lemma gives score mean shift \(Ih\). Subtracting the true shift cancels it. This is regularity. Under the additional uniform integrability, truncated quadratic risk convergence is uniform on compact shift sets by subsequence extraction. Chapter 16 gives attainment of the bound.
\end{proof}

Total-variation convergence alone controls bounded posterior functionals. Posterior means involve an unbounded function and require uniform integrability of posterior local moments.

### Credible ellipsoids and frequentist coverage

\begin{corollary}\label{corollary-credible-ellipsoids-and-frequentist-coverage}
With the efficient center of the preceding normal approximation and positive definite information, a posterior ellipsoid
\[
C_n=
\left\{
\theta:
n(\theta-\hat\theta_n)^\top I(\theta-\hat\theta_n)
\leq\chi_{p,1-\alpha}^2
\right\}
\]
has posterior probability \(1-\alpha+o_p(1)\) and frequentist coverage
\[
P_{\theta_0}(\theta_0\in C_n)\to1-\alpha.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-credible-ellipsoids-and-frequentist-coverage}
Under the centered approximating law the quadratic form is the squared norm of a standard normal vector. The posterior probability differs from its chi-square probability by at most the total variation distance. Under repeated sampling at the truth the standardized center has the same limiting normal law. Its squared norm converges to the same chi-square law, which has no mass at the cutoff.
\end{proof}

The first claim uses the centered posterior Gaussian approximation; the second uses the sampling limit of the efficient center. Their agreement is a theorem, not a generic property of credible sets.

### Posterior decisions under general loss

\begin{proposition}\label{proposition-posterior-decisions-under-general-loss}
Let the local loss converge:
\[
L_n(\theta,a)
=
\ell\{\sqrt n(a-\theta)\}.
\]
Assume the local posterior risks converge jointly with \(\Delta_n\) in distribution, uniformly on compact action sets, to the continuous Gaussian posterior risk below. If the minimizing local actions are tight and the limiting minimizer is almost surely unique, they converge in law to the minimizer of
\[
a\mapsto
E\ell(a-H),
\qquad
H\sim N(I^{-1}\Delta,I^{-1}).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-posterior-decisions-under-general-loss}
Take any subsequence and a further weakly convergent joint subsequence of the risk functions and their minimizing actions, using the assumed tightness in the locally uniform topology and in Euclidean action space. Evaluation is continuous on continuous functions with that topology and converging arguments. For each fixed rational vector the minimizing inequality therefore passes to the limit by the closed-set bound. Intersect these countably many probability-one events and use continuity to cover all actions. Uniqueness identifies the limiting action and every subsequence gives the same law.
\end{proof}

For nonquadratic loss, the limit action need not be the Gaussian mean. Decision convergence requires uniqueness or stability of the argmin and moment control appropriate to \(\ell\).

### Failure regimes

Bernstein–von Mises can fail at boundaries, under nonidentifiability, in growing dimension, for nonparametric functionals with semiparametric bias, under model misspecification, or when the prior suppresses neighborhoods of the truth. In misspecified regular models, posterior covariance can involve inverse expected Hessian while the estimator's sampling covariance has a sandwich form, so unadjusted credible sets need not have nominal coverage.

The dedicated <a href="{{ '/notes/bayesian-statistics/' | relative_url }}">Bayesian statistics</a> note develops posterior consistency, contraction, nonparametric Bernstein–von Mises phenomena, misspecification, computation, and prior design. Here the emphasis is the decision-theoretic relation between posterior experiments and frequentist local risks.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Masses 0.6 and 0.4 at 0 and 10 give mean 4 and median 0. Under absolute loss the risks at these actions are 4.8 and 4.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compare squared risks.

\begin{hint}
Weight each squared error by its mass.
\end{hint}

\begin{solution}
At 4 the risk is \(0.6(16)+0.4(36)=24\). At zero it is \(0.4(100)=40\). The difference is the squared displacement from the mean.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Berger (1985), *Statistical Decision Theory and Bayesian Analysis*, 2nd ed., Chapter 4 on Bayesian analysis.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
