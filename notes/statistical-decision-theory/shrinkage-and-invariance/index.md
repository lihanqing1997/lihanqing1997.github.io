---
layout: note-detail
breadcrumb_child_label_en: "18. Invariance, equivariance, and shrinkage"
breadcrumb_child_label_fr: "18. Invariance, équivariance et rétrécissement"
breadcrumb_child_label_zh: "18. 不变性、等变性与收缩"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/convolution-and-asymptotic-admissibility/"
note_next_url: "/notes/statistical-decision-theory/poisson-and-infinitely-divisible-experiments/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Quantify the shrinkage threshold by dimension.
{: .note-learning-goal}

Symmetry identifies procedures whose behavior is stable under reexpression of the problem. Equivariance often yields constant risk and minimax rules, but it does not guarantee admissibility. The multivariate normal mean provides the decisive example: translation symmetry makes the sample vector minimax, while rotation-respecting shrinkage uniformly improves it in dimension at least three.

### Invariant decision problems

\begin{definition}\label{definition-invariant-decision-problems}
Let a group \(G\) act measurably on the observation space, parameter space, and action space. A decision problem is invariant if
\[
P_{g\theta}(gA)=P_\theta(A)
\]
and
\[
L(g\theta,ga)=L(\theta,a)
\]
for every \(g\in G\). A nonrandomized rule is equivariant if
\[
\delta(gx)=g\delta(x).
\]
\end{definition}

\begin{proposition}\label{proposition-invariant-decision-problems}
In an invariant problem, an equivariant rule satisfies
\[
R(g\theta,\delta)=R(\theta,\delta).
\]
Hence its risk is constant on parameter orbits.
\end{proposition}

\begin{proof}\label{proof-1}
If \(X\sim P_\theta\), then \(gX\sim P_{g\theta}\). Therefore
\[
\begin{aligned}
R(g\theta,\delta)
&=E_{g\theta}L\{g\theta,\delta(X)\}\\
&=E_\theta L\{g\theta,\delta(gX)\}\\
&=E_\theta L\{g\theta,g\delta(X)\}
=R(\theta,\delta).
\end{aligned}
\]
\(\square\)
\end{proof}

### Location equivariance

\begin{example}\label{example-location-equivariance}
For
\(X=\theta+\varepsilon\) on \(\mathbb R^p\), translations act by
\(g_cx=x+c\), \(g_c\theta=\theta+c\), and \(g_ca=a+c\). Under loss
\(\ell(a-\theta)\), every translation-equivariant rule has the form
\[
\delta(x)=x+b
\]
when there is only one vector observation. Its risk is
\(E\ell(\varepsilon+b)\), independent of \(\theta\). Under centered symmetric noise and squared loss, \(b=0\) is best equivariant.
\end{example}

### Invariant minimax reduction

\begin{theorem}[Hunt–Stein principle, informal general form]\label{theorem-huntstein-principle-informal-general-form}
Consider a group-invariant problem with randomized rules. Suppose probability averages of transforms exist and there are averaging measures asymptotically invariant in total variation under each fixed left translation. Assume the rule space is sequentially compact in a Hausdorff topology determined by bounded continuous linear tests on rules, the group action is continuous there and each parameter risk is lower semicontinuous. Assume linear tests commute with averaging. Then one can restrict minimax search to invariant rules.
\end{theorem}

\begin{proof}\label{proof-of-theorem-huntstein-principle-informal-general-form}
Let \(g\delta\) be the transformed rule acting at data \(x\) by transforming back a decision from \(\delta(g^{-1}x)\). Invariance gives \(R(\theta,g\delta)=R(g^{-1}\theta,\delta)\). Every finite convex combination therefore has maximum risk no larger than the original. Integrating gives the same conclusion for a measurable probability average. Let \(\delta_k\) be the average for measures \(\nu_k\) satisfying \(\|g\nu_k-\nu_k\|_{\rm TV}\to0\) for each fixed \(g\).

For bounded continuous tests of the rules the difference of the two averages tends to zero by this variation bound. A convergent subsequence in the stated topology has limit \(\delta^*\), and continuity of the action gives \(g\delta^*=\delta^*\) for each fixed \(g\). Lower semicontinuity at each parameter gives the risk bound after taking the supremum. Applying this construction to arbitrary near-minimizers proves equality of the two infima.
\end{proof}

For a compact group, averaging uses normalized Haar measure:
\[
\bar\delta(x,C)
=\int_G\delta(gx,gC)\,\nu(\mathrm{d}g).
\]
Convexity of randomized rules and invariance of loss control risk. Noncompact groups require Følner-type approximations or invariant means; the reduction can fail for nonamenable groups.

### Stein's identity

\begin{lemma}\label{lemma-stein-s-identity}
If
\(X\sim N_p(\theta,\sigma^2I_p)\) and \(g:\mathbb R^p\to\mathbb R^p\) is weakly differentiable with suitable integrability, then
\[
E_\theta\{(X-\theta)^\top g(X)\}
=
\sigma^2E_\theta\{\operatorname{div}g(X)\}.
\]
\end{lemma}

\begin{proof}\label{proof-2}
For each coordinate, integration by parts against the normal density gives
\[
E_\theta\{(X_j-\theta_j)g_j(X)\}
=
\sigma^2E_\theta\{\partial_jg_j(X)\}.
\]
Sum over \(j\). Boundary terms vanish under the integrability assumptions. \(\square\)
\end{proof}

\begin{corollary}[Stein unbiased risk identity]\label{corollary-stein-unbiased-risk-identity}
For
\(\delta_g(X)=X+g(X)\),
\[
R(\theta,\delta_g)
=
p\sigma^2+
E_\theta\left[
\|g(X)\|^2
+2\sigma^2\operatorname{div}g(X)
\right].
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-stein-unbiased-risk-identity}
Assume finite second moment of \(g(X)\) and the integrability and weak derivative hypotheses of Stein's identity for each component. Expanding \(\|X-\theta+g(X)\|^2\) gives mean \(p\sigma^2+E\|g(X)\|^2\) plus \(2\sum_iE[(X_i-\theta_i)g_i(X)]\). Conditional normal integration by parts in coordinate \(i\) gives \(\sigma^2E\partial_i g_i\) for each summand before the factor two. Summing the diagonal derivatives gives the divergence.
\end{proof}

### The James–Stein estimator

\begin{theorem}\label{theorem-the-jamesstein-estimator}
Let
\(X\sim N_p(\theta,\sigma^2I_p)\), \(p\geq3\), under squared-error loss. For
\[
\delta_a(X)
=
\left(1-\frac a{\|X\|^2}\right)X,
\]
\[
R(\theta,\delta_a)-R(\theta,X)
=
\{a^2-2a\sigma^2(p-2)\}
E_\theta\frac1{\|X\|^2}.
\]
Hence every \(0<a<2\sigma^2(p-2)\) dominates \(X\); the minimizing choice in this family is \(a=(p-2)\sigma^2\).
\end{theorem}

\begin{proof}\label{proof-3}
Set
\(g(x)=-ax/\|x\|^2\). Then
\[
\|g(x)\|^2=\frac{a^2}{\|x\|^2},
\]
and
\[
\operatorname{div}\!\left(\frac{x}{\|x\|^2}\right)
=
\frac{p-2}{\|x\|^2}.
\]
Insert these identities into Stein's risk formula. For \(p\geq3\),
\(E_\theta\|X\|^{-2}<\infty\), and the coefficient is negative in the stated range. \(\square\)
\end{proof}

The positive-part rule
\[
\delta_{\mathrm{JS}}^+(X)
=\left(1-\frac{(p-2)\sigma^2}{\|X\|^2}\right)_+X
\]
further dominates the ordinary James–Stein rule. It avoids reversing the direction of \(X\) when the estimated shrinkage exceeds one.

### Which symmetry is broken?

James–Stein shrinkage is rotation equivariant but not translation equivariant: it privileges the origin. This is why it can improve the best translation-equivariant rule. A different scientifically meaningful center \(m\) gives shrinkage toward \(m\). Hierarchical and empirical Bayes methods estimate such centers or scales from related coordinates.

### Minimaxity without admissibility

The estimator \(X\) has constant risk \(p\sigma^2\) and is minimax by diffuse-prior lower bounds. James–Stein has no larger risk and is therefore also minimax, but \(X\) is inadmissible. Invariance produces a powerful reduction and often a minimax rule; complete-class or shrinkage analysis is still needed for admissibility.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For unit noise the James–Stein risk improvement coefficient \((p-2)^2\) equals one at \(p=3\). At zero mean \(E(1/\|X\|^2)=1\) by integrating the chi-square density, giving risk two.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the zero-mean risk at \(p=5\).

\begin{hint}
Use the gamma density recurrence.
\end{hint}

\begin{solution}
Dividing the chi-square density by its argument gives the chi-square density with two fewer degrees of freedom divided by \(p-2\). The improvement is \(9/3=3\), so risk is \(5-3=2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Berger (1985), *Statistical Decision Theory and Bayesian Analysis*, 2nd ed., Chapter 6 on invariance.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
