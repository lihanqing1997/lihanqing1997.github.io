---
layout: note-detail
breadcrumb_child_label_en: "29. Testing, entropy, and general contraction theorems"
breadcrumb_child_label_fr: "29. Tests, entropie et théorèmes généraux de contraction"
breadcrumb_child_label_zh: "29. 检验、熵与一般收缩定理"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/consistency-and-contraction/"
note_next_url: "/notes/bayesian-statistics/contraction-rates-density-regression-white-noise/"
note_kind: chapter
note_chapter: 29
---
{% capture lesson %}

**Learning goal.** Price a union of local tests.
{: .note-learning-goal}

General contraction theorems turn posterior rate proofs into three verifications: prior mass near the truth, entropy of a sieve, and tests outside the target ball.

### Prior mass condition

The posterior denominator is controlled by prior mass in KL-type neighborhoods.

\begin{definition}\label{definition-prior-mass-condition}
A KL-variance neighborhood is
\[
B_n(P_0,\varepsilon)=\{P:K(P_0,P)\le\varepsilon^2,\; V(P_0,P)\le\varepsilon^2\},
\]
where \(V(P_0,P)=P_0[\log(p_0/p)-K(P_0,P)]^2\).
\end{definition}

\begin{proposition}\label{proposition-prior-mass-condition}
If \(\Pi(B_n(P_0,\varepsilon_n))\ge \exp(-C n\varepsilon_n^2)\), then the posterior denominator is not smaller than \(\exp(-(C+c)n\varepsilon_n^2)\) with high \(P_0\)-probability.
\end{proposition}

\begin{proof}\label{proof-1}
Integrate the likelihood ratio over the KL-variance ball. The mean and variance bounds for log likelihood ratios imply, through exponential or Chebyshev-type control, that the integrated likelihood is not exponentially smaller than its prior mass on that ball.
\end{proof}

### Entropy of sieves

A sieve restricts attention to a high-prior-mass subset of manageable complexity.

\begin{definition}\label{definition-entropy-of-sieves}
The covering number \(N(\varepsilon,\mathcal F,d)\) is the smallest number of \(d\)-balls of radius \(\varepsilon\) needed to cover \(\mathcal F\). Its logarithm is metric entropy.
\end{definition}

\begin{proposition}\label{proposition-entropy-of-sieves}
Let \(r=n\varepsilon_n^2\) and cover the separated alternatives in the sieve by \(N\le e^{Ar}\) sets. Suppose each set has a test \(\phi_j\in[0,1]\) with null rejection probability at most \(e^{-Br}\) and miss probability uniformly at most \(e^{-Cr}\) on that set. If \(B>A\) and \(C>0\), a single test attains errors at most \(e^{-(B-A)r}\) and \(e^{-Cr}\) respectively.
\end{proposition}

\begin{proof}\label{proof-2}
Take \(\phi=\max_{j\le N}\phi_j\). Since all the tests are nonnegative,
\[
E_0\phi\le\sum_{j=1}^N E_0\phi_j\le Ne^{-Br}\le e^{-(B-A)r}.
\]
For a fixed alternative \(P\), choose any covering set \(j\) containing it. Then \(1-\phi\le1-\phi_j\), so \(E_P(1-\phi)\le e^{-Cr}\). Taking the supremum over \(P\) preserves this bound. Only the null error incurs the covering cost. Tests valid just at the centers of the balls would leave the second step unjustified.
\end{proof}

### General contraction theorem

The theorem combines the denominator, sieve, and testing bounds.

\begin{theorem}\label{theorem-general-contraction-theorem}
If the prior mass, sieve entropy, sieve complement mass, and testing conditions all hold at \(\varepsilon_n\), then the posterior contracts at rate \(\varepsilon_n\) up to a sufficiently large constant.
\end{theorem}

\begin{proof}\label{proof-3}
Decompose the posterior outside the target ball into the part inside the sieve and the sieve complement. Tests control the expected numerator on the sieve. The prior controls the sieve complement. The KL mass lower bound controls the denominator. Markov's inequality converts expected bounds into convergence in probability.
\end{proof}

### Choice of metric

The metric must match both testing and the scientific target.

\begin{remark}\label{remark-choice-of-metric}
Hellinger distance is natural for density testing; \(L^2\) is natural in Gaussian white noise; weaker metrics may yield faster rates but less inferential content.
\end{remark}

### Covering and packing numbers

\begin{definition}\label{definition-covering-and-packing-numbers}
The covering number
\[
N(\varepsilon,\mathcal F,d)
\]
is the smallest number of \(d\)-balls of radius \(\varepsilon\) covering \(\mathcal F\). The packing number
\[
D(\varepsilon,\mathcal F,d)
\]
is the largest cardinality of an \(\varepsilon\)-separated subset. They satisfy
\[
D(2\varepsilon,\mathcal F,d)
\le N(\varepsilon,\mathcal F,d)
\le D(\varepsilon,\mathcal F,d).
\]
\end{definition}

\begin{proof}\label{proof-4}
Any \(\varepsilon\)-cover can contain at most one point of a \(2\varepsilon\)-packing in each ball, giving the first inequality. A maximal \(\varepsilon\)-packing is an \(\varepsilon\)-cover, because any uncovered point could be added, giving the second.
\end{proof}

### Uniform tests from entropy

\begin{lemma}\label{lemma-uniform-tests-from-entropy}
Suppose for each fixed \(P_1\) with
\(d(P_1,P_0)\ge\varepsilon\), there is a test whose two errors are at most
\(e^{-cn\varepsilon^2}\) uniformly over a ball
\(B(P_1,\varepsilon/2)\). If
\[
\log N(\varepsilon/2,\{P\in\mathcal P:d(P,P_0)\ge\varepsilon\},d)
\le Cn\varepsilon^2
\]
with \(C<c\), then there is one test of \(P_0\) against
\[
\{P\in\mathcal P:d(P,P_0)\ge\varepsilon\}
\]
whose errors are exponentially small.
\end{lemma}

\begin{proof}\label{proof-5}
Use covering centers in the alternative, as required for the testing hypothesis. Cover the alternative by \(N\) local balls and let \(\phi\) be the maximum of their tests. Under \(P_0\), a union bound gives error at most
\[
Ne^{-cn\varepsilon^2}
\le e^{-(c-C)n\varepsilon^2}.
\]
Every alternative belongs to one ball, so its type-II error is bounded by that local test's error.
\end{proof}

### General posterior contraction theorem

\begin{theorem}\label{theorem-general-posterior-contraction-theorem}
Let \(X^{(n)}\sim P_0^{(n)}\), and let \(d_n\) be a testing metric. Suppose
\(\varepsilon_n\downarrow0\) and
\(n\varepsilon_n^2\to\infty\). Assume there are sieves \(\mathcal P_n\) and constants \(C_1,C_2,C_3>0\) such that:

1. *local prior mass:* \[ \Pi\{K(P_0,P)\le\varepsilon_n^2,\ V(P_0,P)\le\varepsilon_n^2\} \ge e^{-C_1n\varepsilon_n^2}; \]
2. *sieve entropy:* \[ \log N(\varepsilon_n,\mathcal P_n,d_n) \le C_2n\varepsilon_n^2; \]
3. *prior tail:* \[ \Pi(\mathcal P_n^c) \le e^{-(C_1+C_3)n\varepsilon_n^2}, \] with \(C_3\ge3\). Here \(K,V\) are mean and variance bounds per observation on the log likelihood ratio. Assume each alternative center at distance above \(M\varepsilon_n\) has a test with both errors at most \(e^{-cM^2n\varepsilon_n^2}\), uniformly within distance \(2\varepsilon_n\) of that center, for \(c>0\) and sufficiently large fixed \(M\).

Then for sufficiently large \(M\),
\[
\Pi\{P:d_n(P,P_0)>M\varepsilon_n
\mid X^{(n)}\}
\xrightarrow{P_0}0.
\]
\end{theorem}

\begin{proof}\label{proof-6}
Put \(r=n\varepsilon_n^2\) and \(C=C_1+2\). The denominator lemma in Chapter 28 gives a lower bound \(e^{-Cr}\) with probability tending to one. From each radius-\(\varepsilon_n\) covering ball meeting the sieve alternative pick one alternative center inside. Its doubled ball covers the intersection by the triangle inequality. The maximum of these tests has null error at most \(e^{(C_2-cM^2)r}\) by the union bound, and miss probability at most \(e^{-cM^2r}\) at every sieve alternative.

Choose \(cM^2>\max(C_2,C+1)\). On the denominator event, split the posterior probability into the test and the remaining numerator multiplied by \(e^{Cr}\). Taking expectations under truth, the latter is bounded by \(e^{Cr}\int_A E_\theta(1-\phi)\,\mathrm{d}\Pi(\theta)\) for the alternative \(A\), by Tonelli and change of law. Bound by the miss probability on the sieve and by one off it. This gives \(2e^{-r}\). The expected test and the probability of denominator failure vanish. Markov gives the claim.
\end{proof}

### Non-iid and experiment-specific forms

For independent nonidentically distributed data, replace KL divergence by
\[
K_n(P_0,P)
=\frac1n\sum_{i=1}^n
E_{0i}\log\frac{p_{0i}}{p_i},
\]
and use product-experiment tests. In Gaussian white noise, the likelihood metric is \(L^2\); in regression with random design, it is typically prediction norm
\[
\|f-f_0\|_{L^2(P_X)};
\]
in inverse problems, it is often the norm after the forward operator. Contraction in the parameter norm then requires an inverse-modulus argument.

### Prior-dependent and target rates

\begin{theorem}[two-rate version]\label{theorem-two-rate-version}
Assume the KL and variance neighborhood condition in Chapter 28 with rate \(\bar\varepsilon_n\) and mass exponent \(C_1\), \(r=n\bar\varepsilon_n^2\to\infty\). At the larger rate \(\varepsilon_n\ge\bar\varepsilon_n\) assume tests for \(d>M\varepsilon_n\) inside the sieve with vanishing null error and maximal miss probability at most \(e^{-(C_1+3)n\varepsilon_n^2}\). If the prior sieve tail is at most \(e^{-(C_1+3)r}\), the posterior contracts at the larger rate.
\end{theorem}

\begin{proof}\label{proof-of-theorem-two-rate-version}
Apply the denominator lemma in Chapter 28 with \(r=n\bar\varepsilon_n^2\) and constant \(C=C_1+2\). On the denominator event, split the posterior probability into the test and the remaining numerator multiplied by \(e^{Cr}\). Taking expectations under truth, the latter is bounded by \(e^{Cr}\int_A E_\theta(1-\phi)\,\mathrm{d}\Pi(\theta)\) for the alternative \(A\), by Tonelli and change of law. Bound by the miss probability on the sieve and by one off it. This gives \(2e^{-r}\). The expected test and the probability of denominator failure vanish. Markov gives the claim.
\end{proof}

This separates approximation/prior concentration from global complexity. The slower of the two controls the final rate.

### Metric strengthening by interpolation

\begin{proposition}\label{proposition-metric-strengthening-by-interpolation}
Suppose posterior mass lies in a Hölder ball
\(\|f\|_{C^\beta}\le R_n\), and contraction holds in \(L^2\) at rate
\(\varepsilon_n\). An interpolation inequality of the form
\[
\|f-f_0\|_\infty
\lesssim
\|f-f_0\|_{L^2}^{2\beta/(2\beta+1)}
\|f-f_0\|_{C^\beta}^{1/(2\beta+1)}
\]
implies supremum contraction at rate
\[
\varepsilon_n^{2\beta/(2\beta+1)}
R_n^{1/(2\beta+1)}.
\]
\end{proposition}

\begin{proof}\label{proof-7}
Apply the interpolation inequality on the high-posterior-probability sieve and substitute the two bounds. The posterior probability of leaving the sieve or the \(L^2\) ball vanishes.
\end{proof}

### Why entropy cannot be omitted

\begin{remark}\label{remark-why-entropy-cannot-be-omitted}
Large local prior mass alone can coexist with enormous mass spread over exponentially many alternatives. Tests must defeat the whole alternative, and entropy quantifies how many local tests are needed. Conversely, a tiny model with excellent entropy can contract slowly if the prior puts exponentially little mass near truth. Rate proofs need both local concentration and global complexity.
\end{remark}

The covering, testing, and empirical-process machinery behind these bounds is developed in <a href="{{ '/notes/empirical-processes/' | relative_url }}">empirical processes</a> and <a href="{{ '/notes/statistical-decision-theory/lower-bounds/' | relative_url }}">statistical decision theory</a>.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For at most \(e^{3r}\) tests each with null error \(e^{-5r}\), the maximum has null error at most \(e^{-2r}\). A covered alternative needs only its own test, giving no multiplicity cost for the miss bound.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
If the denominator costs \(e^{6r}\) on inversion, is miss probability \(e^{-5r}\) sufficient?

\begin{hint}
Track the two errors separately.
\end{hint}

\begin{solution}
No. The expected tested numerator bound becomes \(e^r\) after division. Reducing the covering number alone does not repair this. A larger separation can improve the local error exponent.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ghosal, Ghosh and van der Vaart (2000), *Convergence rates of posterior distributions*, Theorem 2.1. Compare the entropy, prior concentration and sieve-tail budgets.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
