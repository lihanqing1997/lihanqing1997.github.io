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

\begin{proof}[Proof outline.]
Posterior concentration discards the region \(\|h\|>M_n\). On every fixed ball, uniform LAN and prior continuity replace the unnormalized posterior density by
\[
\pi(\theta_0)
\exp\{h^\top\Delta_n-\tfrac12h^\top Ih\}.
\]
Completing the square identifies the Gaussian center
\(I^{-1}\Delta_n\). Dominated tail bounds show convergence of normalizing constants and \(L_1\)-convergence of densities. Let the fixed ball grow slowly to obtain total variation convergence. \(\square\)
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
It is therefore regular and locally asymptotically minimax.
\end{corollary}

Total-variation convergence alone controls bounded posterior functionals. Posterior means involve an unbounded function and require uniform integrability of posterior local moments.

### Credible ellipsoids and frequentist coverage

\begin{corollary}\label{corollary-credible-ellipsoids-and-frequentist-coverage}
A posterior ellipsoid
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

The first claim uses the centered posterior Gaussian approximation; the second uses the sampling limit of the efficient center. Their agreement is a theorem, not a generic property of credible sets.

### Posterior decisions under general loss

\begin{proposition}\label{proposition-posterior-decisions-under-general-loss}
Let the local loss converge:
\[
L_n(\theta,a)
=
\ell\{\sqrt n(a-\theta)\}.
\]
If posterior distributions and the relevant loss integrals converge to the Gaussian shift posterior decision problem, then local Bayes actions converge to minimizers of
\[
a\mapsto
E\ell(a-H),
\qquad
H\sim N(I^{-1}\Delta,I^{-1}).
\]
\end{proposition}

For nonquadratic loss, the limit action need not be the Gaussian mean. Decision convergence requires uniqueness or stability of the argmin and moment control appropriate to \(\ell\).

### Failure regimes

Bernstein–von Mises can fail at boundaries, under nonidentifiability, in growing dimension, for nonparametric functionals with semiparametric bias, under model misspecification, or when the prior suppresses neighborhoods of the truth. In misspecified regular models, posterior covariance can involve inverse expected Hessian while the estimator's sampling covariance has a sandwich form, so unadjusted credible sets need not have nominal coverage.

The dedicated <a href="{{ '/notes/bayesian-statistics/' | relative_url }}">Bayesian statistics</a> note develops posterior consistency, contraction, nonparametric Bernstein–von Mises phenomena, misspecification, computation, and prior design. Here the emphasis is the decision-theoretic relation between posterior experiments and frequentist local risks.

{% endcapture %}
{% include note-markdown.html %}
