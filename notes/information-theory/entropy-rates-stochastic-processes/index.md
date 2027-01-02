---
layout: note-detail
breadcrumb_child_label_en: "8. Entropy rates of stochastic processes"
breadcrumb_child_label_fr: "8. Taux d'entropie des processus stochastiques"
breadcrumb_child_label_zh: "8. 随机过程的熵率"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/asymptotic-equipartition-property/"
note_next_url: "/notes/information-theory/method-of-types/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Separate entropy rate from marginal entropy.
{: .note-learning-goal}

For dependent sequences, the central object is entropy per symbol. Stationarity restores enough structure for limits to exist.

### Entropy rate

\begin{definition}\label{definition-entropy-rate}
For a discrete stochastic process \(X_1,X_2,\ldots\), define
\[
\overline H_n=\frac1n H(X_1,\ldots,X_n),\qquad h_n=H(X_n\mid X_1,
\ldots,X_{n-1}).
\]
When the limit exists, the entropy rate is \(\overline H=\lim_n \overline H_n\).
\end{definition}

### Stationary limit theorem

\begin{theorem}\label{theorem-stationary-limit-theorem}
If the process is stationary, then \(h_n\) decreases to a limit and
\[
\lim_{n\to\infty}\frac1nH(X_1^n)=\lim_{n\to\infty}H(X_n\mid X_1^{n-1}).
\]
\end{theorem}

<span id="proof-by-monotonicity"></span>

\begin{proof}\label{proof-1}
Conditioning reduces entropy, so \(H(X_n\mid X_1^{n-1})\) is monotone after rewriting by stationarity. The block entropy satisfies
\[
H(X_1^n)=\sum_{i=1}^n H(X_i\mid X_1^{i-1}),
\]
so \(n^{-1}H(X_1^n)\) is the Cesàro average of the conditional entropies and has the same limit.

The precise comparison is \(H(X_{n+1}\mid X_1^n)\le H(X_{n+1}\mid X_2^n)=h_n\). Nonnegativity supplies a lower bound for the decreasing sequence.
\end{proof}

### Markov chains

\begin{corollary}\label{corollary-markov-chains}
If \((X_n)\) is a stationary Markov chain with transition matrix \(P(y\mid x)\) and stationary law \(\pi\), then
\[
\overline H=\sum_x\pi(x)H(P(\cdot\mid x)).
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-markov-chains}
For every \(n\ge2\) the Markov property reduces the conditional entropy to \(H(X_n\mid X_{n-1})\). Stationarity gives \(P(X_{n-1}=x)=\pi(x)\) and the conditional law is the transition row. Average the row entropies and take the constant tail limit.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Block entropy and entropy rate

\begin{definition}\label{definition-block-entropy-and-entropy-rate}
For a discrete process
\((X_t)\), let
\[
H_n=H(X_1,\ldots,X_n).
\]
The entropy rate, when it exists, is
\[
\overline H(X)=\lim_{n\to\infty}\frac{H_n}{n}.
\]
\end{definition}

### Existence under stationarity

\begin{theorem}\label{theorem-existence-under-stationarity}
For a stationary finite-alphabet process,
\[
\overline H(X)=\inf_{n\ge1}\frac{H_n}{n}
=\lim_{n\to\infty}H(X_n\mid X_1,\ldots,X_{n-1}).
\]
\end{theorem}

\begin{proof}\label{proof-2}
Stationarity and subadditivity give
\(H_{m+n}\le H_m+H_n\). Fekete's lemma yields
\(\lim H_n/n=\inf H_n/n\).
Let \(a_n=H(X_n\mid X_1^{n-1})\). By stationarity,
\[
a_{n+1}=H(X_{n+1}\mid X_1^n)
\le H(X_{n+1}\mid X_2^n)=a_n,
\]
so \(a_n\downarrow a\). The chain rule gives
\(H_n/n=n^{-1}\sum_{i=1}^na_i\to a\) by Cesàro convergence.
\end{proof}

### Conditioning on the infinite past

\begin{corollary}\label{corollary-conditioning-on-the-infinite-past}
For a two-sided stationary process,
\[
\overline H(X)=
H(X_0\mid X_{-1},X_{-2},\ldots),
\]
where conditional entropy is the limit along increasing finite pasts.
\end{corollary}

\begin{proof}\label{proof-of-corollary-conditioning-on-the-infinite-past}
For each letter, conditional probabilities given the last \(m\) symbols are bounded martingales as \(m\) grows. They converge to the infinite-past conditional probabilities. Entropy is continuous and bounded by the log alphabet size, so dominated convergence passes to expectations. Stationarity identifies the finite-past expectations with \(h_{m+1}\).
\end{proof}

### Markov-chain entropy rate

\begin{theorem}\label{theorem-markov-chain-entropy-rate}
If \(X_t\) is a stationary Markov chain with invariant law \(\pi\) and transition matrix \(P\), then
\[
\overline H(X)=H(X_1\mid X_0)
=-\sum_i\pi_i\sum_jP_{ij}\log P_{ij}.
\]
\end{theorem}

\begin{proof}\label{proof-3}
The Markov property gives
\[
H(X_n\mid X_1^{n-1})=H(X_n\mid X_{n-1}).
\]
Stationarity makes this quantity independent of \(n\). Expand conditional entropy under the stationary joint law \(\pi_iP_{ij}\).
\end{proof}

\begin{example}\label{example-markov-chain-entropy-rate}
For a binary symmetric Markov chain with flip probability \(q\) and stationary law \((1/2,1/2)\),
\[
\overline H=h_2(q).
\]
Marginal entropy is \(\log2\), but predictable persistence reduces new information per symbol.
\end{example}

### Deterministic processes

\begin{example}\label{example-deterministic-processes}
Let \(X_t=X_0\) for all \(t\), with
\(X_0\) a fair bit. Then \(H_n=\log2\) for every \(n\), so
\(\overline H=0\), despite \(H(X_t)=\log2\). Entropy rate measures new uncertainty per time step, not marginal randomness.
\end{example}

### Mutual-information rate

\begin{definition}\label{definition-mutual-information-rate}
For jointly stationary processes,
\[
\overline I(X;Y)=
\lim_{n\to\infty}\frac1nI(X_1^n;Y_1^n)
\]
when the limit exists. Since
\[
I(X_1^n;Y_1^n)=H(X_1^n)+H(Y_1^n)-H(X_1^n,Y_1^n),
\]
existence follows whenever the three entropy rates exist.
\end{definition}

### Directed information for feedback

\begin{definition}\label{definition-directed-information-for-feedback}
Directed information from \(X^n\) to \(Y^n\) is
\[
I(X^n\to Y^n)
=\sum_{t=1}^nI(X^t;Y_t\mid Y^{t-1}).
\]
\end{definition}

Ordinary mutual information is symmetric and cannot distinguish direction under feedback. Directed information measures the information flowing causally from past and present inputs to the current output and appears in feedback-channel capacity.

### Excess entropy

\begin{definition}\label{definition-excess-entropy}
When finite,
\[
\mathcal E=
\lim_{n\to\infty}\{H_n-n\overline H\}
=I(X_{-\infty}^0;X_1^\infty)
\]
is the excess entropy, measuring predictable structure shared between past and future.
\end{definition}

### Shannon-McMillan-Breiman theorem

\begin{theorem}\label{theorem-shannon-mcmillan-breiman-theorem}
For a stationary ergodic finite-alphabet process,
\[
-\frac1n\log P(X_1^n)\to\overline H(X)
\quad\text{almost surely and in }L^1.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Use a two-sided stationary version and let \(p_m(a)\) be the conditional probability of letter \(a\) given the preceding \(m\) letters. These bounded martingales converge to \(p_\infty(a)\). The observed letter has positive limiting conditional probability almost surely, since \(P(X_0=a,p_\infty(a)=0)=E[p_\infty(a)1\{p_\infty(a)=0\}]=0\). Thus \(f_m=-\log p_m(X_0)\) converges to \(f_\infty\).

For each letter stop at the first \(m\) with \(p_m(a)<e^{-u}\). Summing the probabilities of \(X_0=a\) on the disjoint first-crossing events gives at most \(e^{-u}\), by conditioning on each finite past. A union bound gives \(P(\sup_m f_m>u)\le|\mathcal X|e^{-u}\). This integrable envelope implies \(E g_k\to0\) for \(g_k=\sup_{m\ge k}|f_m-f_\infty|\).

By the chain rule the normalized surprise averages \(f_{i-1}\) shifted to time \(i\). Replacing them by shifted \(f_\infty\) costs a finite initial sum divided by \(n\) plus an average of shifted \(g_k\). Birkhoff bounds the limiting absolute error by \(Eg_k\) almost surely and stationarity gives the same bound in mean. Let \(k\to\infty\). The averages of \(f_\infty\) converge to its expectation by ergodicity, also in mean by truncation. This expectation is the infinite-past conditional entropy proved above.
\end{proof}

### Spectral formula for Gaussian processes

\begin{theorem}\label{theorem-spectral-formula-for-gaussian-processes}
A zero-mean stationary Gaussian process with spectral density \(f(\omega)>0\) has differential entropy rate
\[
\overline h=
\frac1{4\pi}\int_{-\pi}^{\pi}
\log\{2\pi e\,f(\omega)\}\,\mathrm{d}\omega
\]
with \(\operatorname{Cov}(X_0,X_k)=(2\pi)^{-1}\int e^{ik\omega}f(\omega)\,\mathrm d\omega\) and \(\log f\) integrable.
\end{theorem}

\begin{proof}[Application of the external determinant theorem.]\label{proof-of-theorem-spectral-formula-for-gaussian-processes}
The external input is the first Szegő limit theorem for Toeplitz determinants (Grenander and Szegő, *Toeplitz Forms and Their Applications*, Chapter 5). For nonnegative integrable symbol \(f\) with integrable logarithm it gives \(n^{-1}\log\det T_n(f)\to (2\pi)^{-1}\int\log f\).

Here spectral mass equals the finite marginal variance, the log condition is assumed and the covariance entries are precisely the Toeplitz coefficients. Positive density makes each covariance positive definite by integrating the squared trigonometric polynomial of any nonzero vector against \(f\). Divide the Gaussian entropy \([n\log(2\pi e)+\log\det T_n(f)]/2\) by \(n\) and insert the limit.
\end{proof}

This follows from Toeplitz determinant asymptotics applied to
\(h(X_1^n)=\tfrac12\log\{(2\pi e)^n\det\Sigma_n\}\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A fair initial bit repeated forever has one bit per marginal but only one bit in every nonempty block. Its entropy rate is zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Alternate the initial bit and its complement deterministically. Find the rate.

\begin{hint}
Count possible paths.
\end{hint}

\begin{solution}
Each block still has two equally likely possibilities determined by the first bit. Dividing one bit by block length gives limit zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 4 on entropy rates.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
