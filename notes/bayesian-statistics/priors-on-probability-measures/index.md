---
layout: note-detail
breadcrumb_child_label_en: "23. Priors on probability measures"
breadcrumb_child_label_fr: "23. A priori sur mesures de probabilité"
breadcrumb_child_label_zh: "23. 概率测度上的先验"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/function-space-priors-random-series/"
note_next_url: "/notes/bayesian-statistics/dirichlet-processes-polya-urns/"
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

**Learning goal.** Distinguish random measures by joint evaluations.
{: .note-learning-goal}

A prior on probability measures treats the sampling distribution itself as unknown. The central questions are support, conjugacy, and weak convergence.

### Random probability measures

The parameter is now a probability measure \(P\), not a finite-dimensional vector.

\begin{definition}\label{definition-random-probability-measures}
A random probability measure is a measurable map \(P:\Omega\to\mathcal P(\mathcal X)\). A prior on \(\mathcal P(\mathcal X)\) induces a law for iid observations \(X_i\mid P\sim P\).
\end{definition}

\begin{definition}\label{definition-random-probability-measures-2}
Weak neighborhoods of \(P_0\) are determined by finitely many bounded continuous test functions:
\[
\left|\int f_j\,\mathrm{d}P-\int f_j\,\mathrm{d}P_0\right|<\varepsilon,\quad j=1,\ldots,k.
\]
\end{definition}

### Weak support

A prior is useful only if it gives positive mass near plausible sampling laws.

\begin{proposition}\label{proposition-weak-support}
If every weak neighborhood of \(P_0\) has positive prior probability, then \(P_0\) belongs to the weak support of the prior.
\end{proposition}

\begin{proof}
This is the definition of support for a probability measure on a topological space: a point is in the support if all open neighborhoods of it have positive probability.
\end{proof}

### Posterior on measures

Bayes formula applies in the space of probability measures just as in parametric models.

\begin{proposition}\label{proposition-posterior-on-measures}
For iid observations and prior \(\Pi\) on \(\mathcal P(\mathcal X)\), the posterior is
\[
\Pi(B\mid X_1,\ldots,X_n)
=\frac{\int_B \prod_{i=1}^n p(X_i)\,\Pi(\mathrm{d}P)}
{\int \prod_{i=1}^n p(X_i)\,\Pi(\mathrm{d}P)}
\]
when the measures have densities \(p\) relative to a common dominating measure.
\end{proposition}

\begin{proof}
This is ordinary Bayes formula with parameter \(P\). The likelihood is the product density of the iid sample under \(P\).
\end{proof}

### Discrete and continuous random measures

Some priors, such as the Dirichlet process, generate discrete probability measures almost surely even when the base measure is continuous.

\begin{remark}\label{remark-discrete-and-continuous-random-measures}
Discreteness of the random measure does not prevent it from being useful for mixture modeling, because mixtures can smooth the induced sampling density.
\end{remark}

### Topologies on probability measures

\begin{definition}\label{definition-topologies-on-probability-measures}
On a Polish space \(\mathcal X\), weak convergence
\[
P_n\Rightarrow P
\]
means
\[
\int f\,\mathrm{d}P_n\to\int f\,\mathrm{d}P
\quad\text{for every }f\in C_b(\mathcal X).
\]
The bounded-Lipschitz metric
\[
d_{\mathrm{BL}}(P,Q)
=\sup_{\|f\|_\infty+\operatorname{Lip}(f)\le1}
\left|\int f\,\mathrm{d}(P-Q)\right|
\]
metrizes weak convergence.
\end{definition}

Weak support is appropriate for distributional functionals continuous under weak convergence, but density estimation often needs stronger Hellinger, \(L^1\), or KL support after a smoothing kernel is applied.

### Random probability measures as measurable maps

\begin{definition}\label{definition-random-probability-measures-as-measurable-maps}
A random probability measure is a measurable map
\[
P:\Omega\to\mathcal P(\mathcal X),
\]
where \(\mathcal P(\mathcal X)\) carries its Borel \(\sigma\)-field under weak topology. Equivalently, \(P(A)\) is measurable for every set in a countable convergence-determining class.
\end{definition}

\begin{proposition}\label{proposition-random-probability-measures-as-measurable-maps}
On a Polish space the law of a random probability measure is determined by the joint laws of
\[
\{P(A_1),\ldots,P(A_k)\}
\]
over finite measurable partitions \((A_1,\ldots,A_k)\) from a generating algebra, provided these finite-dimensional laws are projectively consistent.
\end{proposition}

\begin{proof}
For a Polish space with a countable generating algebra, any finite collection of algebra sets can be refined to one finite partition. Its masses determine the requested evaluations by summation. Thus both candidate laws agree on cylinders of algebra evaluations. These cylinders form a generating intersection-stable class: the sets whose evaluations are measurable with respect to these coordinates contain the algebra and are closed under monotone limits by countable additivity. By the monotone class theorem they contain every Borel set.

Bounded continuous integrals are then measurable by simple approximation, so this sigma-field contains the weak Borel field by second countability of the weak topology. Conversely evaluations on open sets are lower semicontinuous by the open-set characterization of weak convergence, and a monotone class argument extends measurability to all Borel sets. Uniqueness on cylinders finishes the proof. This argument assumes actual random probability measures. Consistent partitions alone would only give finite additivity without a continuity condition.
\end{proof}

### Completely random measures and normalization

\begin{definition}\label{definition-completely-random-measures-and-normalization}
A completely random measure \(\mu\) has independent masses on disjoint measurable sets. If
\[
0<\mu(\mathcal X)<\infty
\quad\text{almost surely},
\]
then
\[
P=\frac{\mu}{\mu(\mathcal X)}
\]
is a normalized random measure with dependent increments.
\end{definition}

\begin{example}\label{example-completely-random-measures-and-normalization}
A gamma process with base measure
\(\alpha\) satisfies
\[
\mu(A)\sim\operatorname{Gamma}(\alpha(A),1)
\]
independently over disjoint \(A\). Normalization gives a Dirichlet process
\[
P\sim\operatorname{DP}(\alpha).
\]
The total mass \(\mu(\mathcal X)\) cancels from relative cell masses but controls neither the mean base distribution nor the resulting concentration parameter separately once \(\alpha\) is specified.
\end{example}

### Moments of random measures

\begin{definition}\label{definition-moments-of-random-measures}
The mean measure of a random probability measure \(P\) is
\[
\bar P(A)=E\{P(A)\}.
\]
For bounded \(f,g\), covariance is described by
\[
\operatorname{Cov}\left(
\int f\,\mathrm{d}P,\int g\,\mathrm{d}P
\right).
\]
\end{definition}

\begin{proposition}\label{proposition-moments-of-random-measures}
If \(X_1,X_2\mid P\stackrel{\mathrm{iid}}{\sim}P\), then
\[
\operatorname{Cov}\{f(X_1),g(X_2)\}
=\operatorname{Cov}\left(
\int f\,\mathrm{d}P,\int g\,\mathrm{d}P
\right).
\]
\end{proposition}

\begin{proof}
Conditional independence gives
\[
E\{f(X_1)g(X_2)\mid P\}
=\left(\int f\,\mathrm{d}P\right)
\left(\int g\,\mathrm{d}P\right).
\]
Take expectations and subtract the product of marginal means.
\end{proof}

Randomness of \(P\) therefore induces positive or negative dependence among observations according to covariance of random integrals, even though observations are conditionally iid.

### Weak support criterion

\begin{proposition}\label{proposition-weak-support-criterion}
Suppose a prior on \(\mathcal P(\mathcal X)\) can assign positive probability to every neighborhood of the true cell probability vector over every finite measurable partition whose boundaries have \(P_0\)-mass zero. Then \(P_0\) belongs to its weak support.
\end{proposition}

\begin{proof}
A basic weak neighborhood constrains finitely many bounded continuous integrals within some tolerance \(\delta>0\). Partition each function's bounded range into intervals of length below \(\delta/4\), choosing endpoints outside the at most countable atoms of its distribution under \(P_0\). Use the common refinement of their inverse images. The boundaries are \(P_0\)-null by continuity.

Approximating each function by a constant per cell costs less than \(\delta/4\) for either law. The difference of the approximating integrals is at most the largest absolute coefficient times the sum of absolute cell-mass errors. Make that sum small enough for the remaining half tolerance. The assumed positive probability of this neighborhood of the cell vector gives positive prior mass to the original weak neighborhood.
\end{proof}

### Discrete draws and smooth observations

If
\[
P=\sum_{h\ge1}w_h\delta_{\theta_h}
\]
is discrete and observations are drawn directly from \(P\), ties occur with positive probability. In a mixture model
\[
Y_i\mid\theta_i\sim K(\cdot\mid\theta_i),
\qquad
\theta_i\mid P\sim P,
\]
the induced sampling density
\[
f_P(y)=\int K(y\mid\theta)P(\mathrm{d}\theta)
=\sum_hw_hK(y\mid\theta_h)
\]
can be smooth. The random measure clusters latent parameters; the kernel determines observation smoothness.

### Identifiability of random mixing laws

\begin{remark}\label{remark-identifiability-of-random-mixing-laws}
Posterior learning of \(P\) depends on identifiability of the mixture map
\[
P\mapsto f_P.
\]
If two mixing measures generate the same sampling density, the data can identify only their equivalence class even when the prior lives on a rich space. Density contraction can be much faster and more stable than recovery of the mixing distribution itself.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If \(P\) is a random point mass at a uniform location, then \(E P(A)\) equals the length of \(A\) on the unit interval. For a half interval the variance is \(1/4\), unlike the fixed uniform measure.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the covariance of masses on disjoint sets of lengths \(a,b\).

\begin{hint}
A single point cannot lie in both.
\end{hint}

\begin{solution}
The product of the masses vanishes, whereas the product of their expectations is \(ab\). The covariance is \(-ab\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ferguson (1973), *A Bayesian Analysis of Some Nonparametric Problems*, definition of the Dirichlet process and posterior updating theorem. Start with a partition into two sets.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
