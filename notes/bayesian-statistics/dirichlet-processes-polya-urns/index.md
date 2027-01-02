---
layout: note-detail
breadcrumb_child_label_en: "24. Dirichlet processes and Pólya urn schemes"
breadcrumb_child_label_fr: "24. Processus de Dirichlet et schémas d'urne de Pólya"
breadcrumb_child_label_zh: "24. 狄利克雷过程与波利亚瓮"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/priors-on-probability-measures/"
note_next_url: "/notes/bayesian-statistics/polya-trees-histograms-tail-free-priors/"
note_kind: chapter
note_chapter: 24
---
{% capture lesson %}

**Learning goal.** Update predictive mass under a Dirichlet process.
{: .note-learning-goal}

The Dirichlet process is the basic conjugate prior on probability measures. Its finite-dimensional Dirichlet distributions and Pólya urn prediction rule are two faces of the same object.

### Finite-dimensional definition

A Dirichlet process is characterized by its masses on finite partitions.

\begin{definition}\label{definition-finite-dimensional-definition}
A random probability measure \(P\) has distribution \(\operatorname{DP}(\alpha G_0)\) if for every finite measurable partition \(A_1,\ldots,A_k\),
\[
(P(A_1),\ldots,P(A_k))\sim\operatorname{Dirichlet}(\alpha G_0(A_1),\ldots,\alpha G_0(A_k)).
\]
\end{definition}

\begin{proposition}\label{proposition-finite-dimensional-definition}
\(\mathbb E P(A)=G_0(A)\) and \(\operatorname{Var}(P(A))=G_0(A)(1-G_0(A))/(\alpha+1)\).
\end{proposition}

\begin{proof}\label{proof-1}
Use the mean and variance formulas for a beta random variable, since \(P(A)\sim\operatorname{Beta}(\alpha G_0(A),\alpha(1-G_0(A)))\).
\end{proof}

### Conjugacy

Observations update the base measure by adding point masses.

\begin{theorem}\label{theorem-conjugacy}
If \(P\sim\operatorname{DP}(\alpha G_0)\) and \(X_1,\ldots,X_n\mid P\stackrel{\mathrm{iid}}{\sim}P\), then
\[
P\mid X_{1:n}\sim\operatorname{DP}\left(\alpha G_0+\sum_{i=1}^n\delta_{X_i}\right).
\]
\end{theorem}

\begin{proof}\label{proof-2}
For any finite partition, the likelihood contributes multinomial counts to the cell probabilities. Dirichlet-multinomial conjugacy updates each partition parameter by its count. Since this holds for all finite partitions, the posterior process is the displayed Dirichlet process.
\end{proof}

### Pólya urn prediction

The predictive law is a mixture of the base distribution and the empirical distribution.

\begin{corollary}\label{corollary-polya-urn-prediction}
The posterior predictive distribution is
\[
X_{n+1}\mid X_{1:n}\sim
\frac{\alpha}{\alpha+n}G_0+\frac1{\alpha+n}\sum_{i=1}^n\delta_{X_i}.
\]
\end{corollary}

\begin{proof}\label{proof-3}
The predictive probability of \(A\) is \(\mathbb E\{P(A)\mid X_{1:n}\}\). Apply the posterior mean formula for the updated Dirichlet process.
\end{proof}

### Clustering interpretation

Repeated values occur with positive probability because the predictive distribution puts mass on previous observations.

\begin{remark}\label{remark-clustering-interpretation}
This clustering property is the basis of Chinese restaurant process representations and Dirichlet process mixture models.
\end{remark}

### Finite-dimensional construction

\begin{definition}\label{definition-finite-dimensional-construction}
A random probability measure
\[
P\sim\operatorname{DP}(\alpha G_0)
\]
if, for every measurable partition
\((A_1,\ldots,A_k)\),
\[
\{P(A_1),\ldots,P(A_k)\}
\sim\operatorname{Dirichlet}
\{\alpha G_0(A_1),\ldots,\alpha G_0(A_k)\}.
\]
Here \(G_0\) is the mean distribution and \(\alpha>0\) is the concentration parameter.
\end{definition}

\begin{proposition}\label{proposition-finite-dimensional-construction}
For measurable \(A,B\),
\[
E\{P(A)\}=G_0(A),
\]
\[
\operatorname{Var}\{P(A)\}
=\frac{G_0(A)\{1-G_0(A)\}}{\alpha+1},
\]
\[
\operatorname{Cov}\{P(A),P(B)\}
=\frac{G_0(A\cap B)-G_0(A)G_0(B)}
{\alpha+1}.
\]
\end{proposition}

\begin{proof}\label{proof-4}
Refine \(A,B\) to the partition
\[
A\cap B,\quad A\setminus B,\quad
B\setminus A,\quad(A\cup B)^c
\]
and apply the standard Dirichlet moment formulas. Add the appropriate cells.
\end{proof}

### Conjugate posterior process

\begin{theorem}\label{theorem-conjugate-posterior-process}
If
\[
P\sim\operatorname{DP}(\alpha G_0),
\qquad
X_1,\ldots,X_n\mid P\stackrel{\mathrm{iid}}{\sim}P,
\]
then
\[
P\mid X_{1:n}
\sim
\operatorname{DP}\left(
\alpha G_0+\sum_{i=1}^n\delta_{X_i}
\right).
\]
\end{theorem}

\begin{proof}\label{proof-5}
For any finite partition, observed cell counts have a multinomial likelihood. Dirichlet-multinomial conjugacy adds each count to the corresponding Dirichlet parameter. Since this holds consistently for every partition, the posterior random measure is the stated Dirichlet process.
\end{proof}

\begin{corollary}\label{corollary-conjugate-posterior-process}
The posterior mean is
\[
E(P\mid X_{1:n})
=\frac{\alpha}{\alpha+n}G_0
+\frac{n}{\alpha+n}\mathbb P_n.
\]
Thus \(\alpha\) acts as a prior precision relative to the empirical measure.
\end{corollary}

\begin{proof}\label{proof-of-corollary-conjugate-posterior-process}
For a measurable set \(A\) the two cells \(A,A^c\) have posterior beta parameters \(\alpha G_0(A)+n\mathbb P_n(A)\) and its complement to \(\alpha+n\). Divide the first by the total to obtain the mean, with zero-mass cells deterministic. Equality on every \(A\) proves the measure identity.
\end{proof}

### Blackwell-MacQueen prediction

\begin{theorem}\label{theorem-blackwell-macqueen-prediction}
Integrating out \(P\),
\[
X_{n+1}\mid X_{1:n}
\sim
\frac{\alpha}{\alpha+n}G_0
+\frac1{\alpha+n}\sum_{i=1}^n\delta_{X_i}.
\]
\end{theorem}

\begin{proof}\label{proof-6}
\[
P(X_{n+1}\in A\mid X_{1:n})
=E\{P(A)\mid X_{1:n}\}.
\]
Insert the posterior mean from the corollary.
\end{proof}

If the distinct observed values are
\(\theta_1^\star,\ldots,\theta_{K_n}^\star\) with multiplicities
\(n_1,\ldots,n_{K_n}\), this becomes
\[
\frac{\alpha}{\alpha+n}G_0
+\sum_{k=1}^{K_n}\frac{n_k}{\alpha+n}
\delta_{\theta_k^\star}.
\]
Existing clusters attract proportionally to size, while a new cluster is drawn from \(G_0\).

### Expected number of clusters

\begin{proposition}\label{proposition-expected-number-of-clusters}
If \(G_0\) is nonatomic and \(K_n\) is the number of distinct values among \(X_1,\ldots,X_n\), then
\[
E(K_n)
=\sum_{i=1}^n\frac{\alpha}{\alpha+i-1}
=\alpha\log n+O(1).
\]
\end{proposition}

\begin{proof}\label{proof-7}
Let \(I_i\) indicate that observation \(i\) starts a new cluster. The predictive rule gives
\[
P(I_i=1)=\frac{\alpha}{\alpha+i-1}.
\]
Since \(K_n=\sum_iI_i\), linearity gives the sum. Comparison with the harmonic series gives the asymptotic expression.
\end{proof}

### Stick-breaking representation

\begin{theorem}[Sethuraman]\label{theorem-sethuraman}
Let
\[
V_h\stackrel{\mathrm{iid}}{\sim}
\operatorname{Beta}(1,\alpha),
\qquad
\theta_h\stackrel{\mathrm{iid}}{\sim}G_0,
\]
independently, and define
\[
w_1=V_1,\qquad
w_h=V_h\prod_{\ell<h}(1-V_\ell).
\]
Then
\[
P=\sum_{h=1}^\infty w_h\delta_{\theta_h}
\sim\operatorname{DP}(\alpha G_0).
\]
\end{theorem}

\begin{proof}\label{proof-8}
The residual stick after \(m\) breaks decreases to zero almost surely because its expectation is \((\alpha/(1+\alpha))^m\). For a fixed partition with base masses \(p_j\), the vector of masses consequently satisfies \(X\overset d=Ve_J+(1-V)X'\), where \(P(J=j)=p_j\), \(X'\) is an independent copy, and the break and index are independent. This recursion determines a unique law: coupling any two starting vectors through the same \(m\) breaks bounds their expected \(\ell^1\) distance by twice the expected residual.

To verify the Dirichlet fixed point, drop zero cells and normalize independent gamma variables of shapes \(\alpha p_j\) with common unit rate. Their sum is independent of the proportions by the gamma change of variables. Add an independent unit-rate exponential to cell \(J\). Its fraction of the new total is \(\mathrm{Beta}(1,\alpha)\), independent of the old proportions.

Given \(J=j\), the new proportions thus have Dirichlet law with parameter \(\alpha p+e_j\). Its density relative to the original is \(x_j/p_j\) by the gamma recurrence. Mixing with weights \(p_j\) gives density ratio \(\sum_j x_j=1\). For one nonempty cell the vector is constant. This proves the recursion and hence the process law on every partition.
\end{proof}

### Dirichlet process mixtures

\begin{definition}\label{definition-dirichlet-process-mixtures}
A DP mixture is
\[
Y_i\mid\theta_i\sim K(\cdot\mid\theta_i),
\qquad
\theta_i\mid P\sim P,
\qquad
P\sim\operatorname{DP}(\alpha G_0).
\]
After integrating \(P\), latent parameters follow the Pólya-urn rule, producing a random mixture
\[
f_P(y)=\sum_hw_hK(y\mid\theta_h).
\]
\end{definition}

\begin{remark}[Clusters are not automatically components of truth]\label{remark-clusters-are-not-automatically-components-of-truth}
A DP mixture can estimate a smooth density consistently while the posterior number of occupied clusters fails to consistently estimate a finite true number of mixture components. Clustering is a prior-induced latent representation; interpreting each occupied cluster as a scientifically real subpopulation requires additional model and identifiability arguments.
\end{remark}

### Concentration-parameter learning

A gamma hyperprior on \(\alpha\) allows data-informed clustering. Its posterior is not conjugate in one step because the partition probability contains
\[
\frac{\alpha^{K_n}\Gamma(\alpha)}
{\Gamma(\alpha+n)}
\prod_{k=1}^{K_n}\Gamma(n_k).
\]
Auxiliary-variable updates or numerical sampling are used. Large \(\alpha\) favors more, smaller clusters and makes \(P\) concentrate near \(G_0\); small \(\alpha\) favors fewer, larger clusters and greater random discreteness.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With diffuse base and concentration 2, observations \(a,a,b\) give probability \(2/5\) of repeating \(a\), \(1/5\) of repeating \(b\) and \(2/5\) of a new value.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
If the next observation is new, what is the probability of another new value after it?

\begin{hint}
Track the denominator.
\end{hint}

\begin{solution}
The diffuse base puts no mass on the four observed values. Its weight becomes \(2/(2+4)=1/3\) since the concentration stays fixed.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ferguson (1973), *A Bayesian Analysis of Some Nonparametric Problems*, definition of the Dirichlet process and posterior updating theorem. Start with a partition into two sets.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
