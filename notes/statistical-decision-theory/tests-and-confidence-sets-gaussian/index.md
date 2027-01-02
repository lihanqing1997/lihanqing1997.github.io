---
layout: note-detail
breadcrumb_child_label_en: "22. Tests and confidence sets from Gaussian approximation"
breadcrumb_child_label_fr: "22. Tests et ensembles de confiance issus de l'approximation gaussienne"
breadcrumb_child_label_zh: "22. 由高斯近似得到的检验与置信集"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/quadratic-likelihood-approximation/"
note_next_url: "/notes/statistical-decision-theory/posterior-distributions-and-bayes-procedures/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Test a contrast in a Gaussian shift.
{: .note-learning-goal}

In a Gaussian shift, tests and confidence sets are projections and ellipsoids in the information metric. The Wald, score, and likelihood-ratio constructions are three coordinate descriptions of the same local normal component.

### Smooth null hypotheses

Let \(\theta\in\mathbb R^p\) and consider
\[
H_0:g(\theta)=0,
\]
where \(g:\mathbb R^p\to\mathbb R^q\) has derivative
\[
G=\dot g_{\theta_0}
\]
of full row rank \(q\). The local null tangent space is
\[
T_0=\{h:Gh=0\}.
\]
Its information-orthogonal complement contains the \(q\) directions tested by the hypothesis.

### The Wald statistic

\begin{definition}\label{definition-the-wald-statistic}
If
\[
\sqrt n(\hat\theta_n-\theta_0)
\rightsquigarrow N_p(0,I^{-1}),
\]
the Wald statistic is
\[
W_n
=
n\,g(\hat\theta_n)^\top
\{G I^{-1}G^\top\}^{-1}
g(\hat\theta_n),
\]
with consistent plug-in estimates used in practice.
\end{definition}

\begin{proposition}\label{proposition-the-wald-statistic}
Under \(H_0\),
\[
W_n\rightsquigarrow\chi_q^2.
\]
\end{proposition}

\begin{proof}\label{proof-1}
The delta method gives
\[
\sqrt n\,g(\hat\theta_n)
=
G\sqrt n(\hat\theta_n-\theta_0)+o_p(1)
\rightsquigarrow
N_q(0,GI^{-1}G^\top).
\]
Standardizing this Gaussian vector and taking its squared norm yields
\(\chi_q^2\). \(\square\)
\end{proof}

### Score and likelihood-ratio statistics

\begin{theorem}\label{theorem-score-and-likelihood-ratio-statistics}
Let \(\hat\theta_{0,n}\) be the constrained MLE. Under uniform LAQ and regularity,
\[
LR_n
=
2\{\ell_n(\hat\theta_n)-\ell_n(\hat\theta_{0,n})\},
\]
the efficient score statistic \(S_n\), and the Wald statistic satisfy
\[
LR_n=S_n+o_p(1)=W_n+o_p(1)
\rightsquigarrow\chi_q^2.
\]
\end{theorem}

\begin{proof}\label{proof-2}
In local coordinates the unconstrained quadratic maximizer is
\(\hat h=I^{-1}\Delta\), and the null maximizer is its \(I\)-orthogonal projection onto \(T_0\). The likelihood-ratio statistic is the squared information distance of \(\hat h\) from \(T_0\). The efficient score removes the score component tangent to \(T_0\) and takes the same squared norm. The Wald statistic measures the corresponding normal displacement through \(G\). These are algebraically identical quadratic forms in the Gaussian central sequence, up to estimated-information and likelihood remainders. \(\square\)
\end{proof}

### Local alternatives and noncentrality

\begin{theorem}\label{theorem-local-alternatives-and-noncentrality}
Under
\[
\theta_n=\theta_0+h/\sqrt n,
\]
the three statistics converge to
\[
\chi_q^2(\lambda),
\qquad
\lambda
=
(Gh)^\top
(GI^{-1}G^\top)^{-1}
Gh.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-local-alternatives-and-noncentrality}
The local Gaussian score shift gives the unconstrained estimator limit \(N(h,I^{-1})\) on the null-centered scale. Taylor expansion of the restriction with derivative \(G\) at the null gives mean \(Gh\) and covariance \(V=GI^{-1}G^\top\) for its limit. Full row rank makes \(V\) positive definite. Multiplying by \(V^{-1/2}\) gives identity covariance and mean \(V^{-1/2}Gh\). The squared norm is noncentral chi-square with the displayed parameter. The preceding equivalences transfer by contiguity of the local alternatives, so all three statistics share it.
\end{proof}

The noncentrality is the squared information distance of the local alternative from the null tangent space. A level-\(\alpha\) test has limiting power
\[
P\{\chi_q^2(\lambda)>\chi_{q,1-\alpha}^2\}.
\]

### Confidence ellipsoids

\begin{definition}\label{definition-confidence-ellipsoids}
An asymptotic
\(1-\alpha\) confidence ellipsoid is
\[
C_n
=
\left\{
\theta:
n(\hat\theta_n-\theta)^\top
\hat I_n(\hat\theta_n-\theta)
\leq\chi_{p,1-\alpha}^2
\right\}.
\]
\end{definition}

\begin{proposition}\label{proposition-confidence-ellipsoids}
If the asymptotic normality and information consistency hold uniformly on compact parameter sets, then
\[
\inf_{\theta\in K}P_\theta(\theta\in C_n)\to1-\alpha.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-confidence-ellipsoids}
On a fixed compact set assume continuous positive definite information, so its eigenvalues are uniformly bounded above and away from zero. Along every sequence of true parameters the standardized error converges to the standard normal by uniformity. Substitution of the consistent information changes its squared norm by \(o_p(1)\), bounded by the matrix norm error times the tight squared scaled estimation error. The chi-square cutoff is a continuity point, so coverage tends to the nominal level along every sequence. Choosing a sequence within \(1/n\) of the worst coverage proves the infimum assertion.
\end{proof}

Pointwise normality gives only pointwise coverage. Uniform coverage requires uniform control of the estimator approximation and information estimate.

### Test–confidence duality

\begin{proposition}\label{proposition-testconfidence-duality}
For each candidate \(\theta\), let \(\varphi_{\theta,n}\) be a nonrandomized level-\(\alpha\) test of the point null that the true parameter equals that candidate. Then
\[
C_n(X)=\{\theta:\varphi_{\theta,n}(X)=0\}
\]
is a \(1-\alpha\) confidence set. Conversely, every confidence set defines tests by rejection when \(\theta\notin C_n\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-testconfidence-duality}
For the true \(\theta\), noncoverage is exactly the event \(\varphi_{\theta,n}=1\). Its probability is at most \(\alpha\). Conversely the indicator of \(\theta\notin C_n\) has expectation at most \(\alpha\) under that point null by the coverage assumption. A randomized version uses the realized rejection decision with the auxiliary randomness included in the probability space.
\end{proof}

### One-sided constraints

If the null lies on a boundary or is defined by inequalities, the local parameter set is a cone rather than a linear subspace. Projection of a Gaussian vector onto a cone yields a chi-bar-square distribution, a mixture of chi-square laws with different degrees of freedom. Wilks' ordinary \(\chi_q^2\) conclusion therefore fails at boundaries.

### Weak identification and growing dimension

Wald, score, and likelihood-ratio equivalence assumes nonsingular information and fixed dimension. Near-singular information, nuisance parameters unidentified under the null, or \(p=p_n\to\infty\) can produce different limits. The Gaussian experiment must be reidentified at the correct scale before using standard ellipsoids.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For independent unit-variance coordinates the contrast \(Y_1-Y_2\) has variance two. At mean \((2,0)\) its standardized square has noncentrality \(2^2/2=2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the noncentrality at mean \((2,2)\).

\begin{hint}
Project the shift onto the tested contrast.
\end{hint}

\begin{solution}
The mean difference is zero. Its squared standardized value is central even though the full vector shifted away from the origin.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapters 7 and 16 on quadratic likelihoods and tests.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
