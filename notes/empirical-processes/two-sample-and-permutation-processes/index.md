---
layout: note-detail
breadcrumb_child_label_en: "21. Two-sample and permutation processes"
breadcrumb_child_label_fr: "21. Processus à deux échantillons et permutations"
breadcrumb_child_label_zh: "21. 两样本与置换过程"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/sequential-empirical-processes/"
note_next_url: "/notes/empirical-processes/goodness-of-fit-statistics/"
note_kind: chapter
note_chapter: 21
---
{% capture lesson %}

**Learning goal.** Quantify the cost of unequal group sizes.
{: .note-learning-goal}

Two-sample problems compare independent empirical measures rather than centering one empirical measure at a fixed law. The balanced scaling makes both samples contribute at order one. Permutation inference replaces the sampling law by the conditional randomness of labels and is exact only under the appropriate exchangeability null.

### The two-sample empirical process

\begin{definition}\label{definition-the-two-sample-empirical-process}
Let
\(X_1,\ldots,X_m\overset{\mathrm{iid}}{\sim}P\) and
\(Y_1,\ldots,Y_n\overset{\mathrm{iid}}{\sim}Q\), independently. Write
\[
P_m=\frac1m\sum_{i=1}^m\delta_{X_i},
\qquad
Q_n=\frac1n\sum_{j=1}^n\delta_{Y_j},
\]
and define
\[
\mathbb T_{m,n}f
=
\sqrt{\frac{mn}{m+n}}(P_m-Q_n)f.
\]
\end{definition}

\begin{theorem}\label{theorem-the-two-sample-empirical-process}
Suppose
\(m/(m+n)\to\lambda\in(0,1)\), and \(\mathcal F\) is both \(P\)- and \(Q\)-Donsker. Then
\[
\mathbb T_{m,n}
-\sqrt{\frac{mn}{m+n}}(P-Q)
\rightsquigarrow
\sqrt{1-\lambda}\,\mathbb G_P
-\sqrt{\lambda}\,\mathbb G_Q
\]
in \(\ell^\infty(\mathcal F)\), where the two bridges are independent. The limiting covariance is
\[
(1-\lambda)\operatorname{Cov}_P(f,g)
+\lambda\operatorname{Cov}_Q(f,g).
\]
\end{theorem}

\begin{proof}\label{proof-1}
Algebra gives
\[
\begin{aligned}
\mathbb T_{m,n}f
&-\sqrt{\frac{mn}{m+n}}(P-Q)f\\
&=
\sqrt{\frac n{m+n}}\mathbb G_m^P f
-\sqrt{\frac m{m+n}}\mathbb G_n^Q f.
\end{aligned}
\]
Joint convergence follows from independence and the product-space Donsker theorem. The displayed covariance follows by independence of the two limits. \(\square\)
\end{proof}

\begin{corollary}[equality null]\label{corollary-equality-null}
Under \(H_0:P=Q=R\),
\[
\mathbb T_{m,n}\rightsquigarrow\mathbb G_R,
\]
because \((1-\lambda)+\lambda=1\). The balanced scaling therefore removes the limiting dependence on the sampling fraction.
\end{corollary}

\begin{proof}\label{proof-of-corollary-equality-null}
The drift vanishes under the null. The two bridges in the preceding theorem are independent with the same covariance \(K\). Their weighted difference is centered Gaussian with covariance \((1-\lambda)K+\lambda K=K\). The tight Gaussian law is determined by its finite-dimensional distributions, proving the result.
\end{proof}

### Permutation labels

Pool the observations as \(Z_1,\ldots,Z_N\), \(N=m+n\). Let
\((I_1^\pi,\ldots,I_N^\pi)\) be uniformly distributed over all binary vectors with exactly \(m\) ones, independently of the data. The permuted empirical measures assign observations with \(I_i^\pi=1\) to the first group and the rest to the second.

\begin{definition}\label{definition-permutation-labels}
The permutation process is
\[
\mathbb T_{m,n}^{\pi}f
=
\sqrt{\frac{mn}{N}}
\left[
\frac1m\sum_{i=1}^NI_i^\pi f(Z_i)
-
\frac1n\sum_{i=1}^N(1-I_i^\pi)f(Z_i)
\right].
\]
\end{definition}

\begin{proposition}\label{proposition-permutation-labels}
Conditional on the pooled data,
\[
E_\pi\mathbb T_{m,n}^{\pi}f=0
\]
and
\[
E_\pi(\mathbb T_{m,n}^{\pi}f\,
\mathbb T_{m,n}^{\pi}g)
=
\frac N{N-1}
P_N\{(f-P_Nf)(g-P_Ng)\},
\]
where \(P_N=N^{-1}\sum_{i=1}^N\delta_{Z_i}\).
\end{proposition}

\begin{proof}\label{proof-2}
Rewrite
\[
\mathbb T_{m,n}^{\pi}f
=
\sqrt{\frac N{mn}}
\sum_{i=1}^N
\left(I_i^\pi-\frac mN\right)f(Z_i).
\]
Sampling \(m\) labels without replacement gives
\[
E_\pi I_i^\pi=\frac mN,\quad
\operatorname{Var}_\pi(I_i^\pi)=\frac{mn}{N^2},\quad
\operatorname{Cov}_\pi(I_i^\pi,I_j^\pi)
=-\frac{mn}{N^2(N-1)}.
\]
Substitute and collect the diagonal and off-diagonal sums. \(\square\)
\end{proof}

### Conditional permutation convergence

\begin{theorem}\label{theorem-conditional-permutation-convergence}
Under \(H_0:P=Q=R\), if \(\mathcal F\) is \(R\)-Donsker and measurability is controlled, then conditionally on the pooled sample,
\[
\mathbb T_{m,n}^{\pi}\rightsquigarrow\mathbb G_R
\quad\text{in }\ell^\infty(\mathcal F),
\]
in probability.
\end{theorem}

\begin{proof}\label{proof-of-theorem-conditional-permutation-convergence}
Let \(N=m+n\), \(m/N\to\lambda\in(0,1)\) and put \(w_i=\sqrt{n/m}\) in the first permuted group and \(-\sqrt{m/n}\) in the second. The process is \(N^{-1/2}\sum_i w_i f(X_i)\). The weights sum to zero, their mean square equals one and their magnitudes are uniformly bounded for large \(N\).

Take two independent permutations of the same observations. For centered fixed coordinates, conditional on the permutations the two finite-dimensional vectors satisfy the triangular-array CLT. Indeed bounded weights times fixed square-integrable functions give Lindeberg by truncation at a constant times \(\sqrt N\). Their cross covariance is the ordinary covariance times \(N^{-1}\sum_iw_i w_i'\).

The latter has mean zero and variance \(1/(N-1)\) since the second permutation has diagonal second moment one and off-diagonal moment \(-1/(N-1)\) by its zero sum. Hence the cross term tends to zero in probability. Along every subsequence choose a further subsequence on which it vanishes almost surely. Conditional convergence there and bounded convergence of characteristic functions give the unconditional joint finite-dimensional limit of independent bridges.

Each permuted process has the unconditional law of the original two-sample process by exchangeability. Marginal tightness thus gives joint tightness by a union bound. For each bounded Lipschitz test \(h\), the conditional expectation over permutations has first moment tending to \(Eh(\mathbb G_R)\) and second moment tending to its square by the joint limit. This gives convergence in probability. To make it uniform, choose a compact set carrying all but \(\eta\) of the limiting law.

The expected conditional probability outside its open \(\eta\)-neighborhood has limsup at most \(\eta\) by Portmanteau. Markov bounds that conditional tail in probability. On the compact set take a finite uniform \(\eta\)-net of restricted unit bounded Lipschitz tests by Arzelà–Ascoli. Their approximation error grows to at most \(3\eta\) on the neighborhood. Use convergence for that finite list, bound the rest by twice the tail probability and then let \(\eta\) decrease to zero.
\end{proof}

Under the sharp equality null, the pooled observations are exchangeable, so the permutation test is finite-sample exact for any statistic whose randomization distribution includes all labelings with the observed group sizes. The process theorem additionally explains its Gaussian large-sample approximation.

### Weak nulls and studentization

\begin{example}[equal means, unequal variances]\label{example-equal-means-unequal-variances}
Suppose the null is only \(P X=QY\), while
\(\sigma_P^2\ne\sigma_Q^2\). The sampling variance of
\(\sqrt{mn/N}(\bar X-\bar Y)\) tends to
\[
(1-\lambda)\sigma_P^2+\lambda\sigma_Q^2.
\]
Permutation labels instead see the pooled mixture and generally produce a different variance. Thus the unstudentized permutation test need not have asymptotic level \(\alpha\). Dividing by a consistent two-sample standard error makes both sampling and permutation limits standard normal under regularity conditions.
\end{example}

This distinction is fundamental: exchangeability justifies exact permutation inference for \(P=Q\), but not automatically for weaker hypotheses about a mean, quantile, or treatment effect. Studentization can yield asymptotic validity because it removes the covariance mismatch.

### Two-sample distributional statistics

\begin{example}[two-sample Kolmogorov–Smirnov]\label{example-two-sample-kolmogorovsmirnov}
Under a continuous equality null,
\[
\sqrt{\frac{mn}{m+n}}\sup_x|F_m(x)-G_n(x)|
\rightsquigarrow
\sup_{0\leq u\leq1}|B(u)|.
\]
This follows by applying the supremum map to the class of half-line indicators. The permutation distribution is exact under equality and converges to the same bridge functional.
\end{example}

Rank statistics arise similarly after indexing the pooled sample by threshold or score functions. Their distribution-free null behavior is an expression of the same label exchangeability.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With sizes 25 and 75, reciprocal variance for a difference of unit-variance independent means is \((1/25+1/75)^{-1}=18.75\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Maximize this information for a total of 100.

\begin{hint}
Complete the square.
\end{hint}

\begin{solution}
It equals \(m(100-m)/100=25-(m-50)^2/100\). Equal allocation attains the maximum of 25.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §3.6 on exchangeable weighting. Compare centered permutation weights with multinomial weights.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
