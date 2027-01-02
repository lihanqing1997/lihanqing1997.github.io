---
layout: note-detail
breadcrumb_child_label_en: "7. Series, absolute convergence, and rearrangements"
breadcrumb_child_label_fr: "7. Séries, convergence absolue et réarrangements"
breadcrumb_child_label_zh: "7. 级数、绝对收敛与重排"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/sequences-and-subsequences/"
note_next_url: "/notes/real-analysis/metric-spaces-and-compactness/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Test absolute convergence separately.
{: .note-learning-goal}

Infinite series are limits of partial sums. Their convergence is governed by Cauchy estimates, comparison, cancellation, and the distinction between absolute and conditional convergence.

### Partial sums and the Cauchy criterion

A series converges precisely when its tails become small.

\begin{definition}\label{definition-partial-sums-and-the-cauchy-criterion}
The series \(\sum_{n=1}^{\infty}a_n\) converges to \(s\) if the partial sums \(s_N=\sum_{n=1}^N a_n\) converge to \(s\).
\end{definition}

\begin{theorem}\label{theorem-partial-sums-and-the-cauchy-criterion}
\(\sum a_n\) converges if and only if for every \(\varepsilon>0\) there is \(N\) such that \(m>n\ge N\Rightarrow |\sum_{k=n+1}^m a_k|\lt \varepsilon\).
\end{theorem}

\begin{proof}
This is exactly the Cauchy criterion for the sequence of partial sums, since \(s_m-s_n=\sum_{k=n+1}^m a_k\).
\end{proof}

\begin{corollary}\label{corollary-partial-sums-and-the-cauchy-criterion}
Convergence of \(\sum a_n\) implies \(a_n\to0\), but the converse fails.
\end{corollary}

\begin{proof}
If \(s_n\to s\), then \(a_n=s_n-s_{n-1}\to0\). For the converse, \(1/n\to0\), while
\[
\sum_{n=1}^{2^m}\frac1n
\ge 1+\sum_{j=0}^{m-1}2^j\frac1{2^{j+1}}
=1+\frac m2\longrightarrow\infty.
\]
\end{proof}

### Absolute convergence and comparison

Absolute convergence removes dependence on cancellation.

\begin{theorem}\label{theorem-absolute-convergence-and-comparison}
If \(\sum |a_n|\lt \infty\), then \(\sum a_n\) converges. If \(|a_n|\le b_n\) eventually and \(\sum b_n\lt \infty\), then \(\sum a_n\) converges absolutely.
\end{theorem}

\begin{proof}
For tails, \(|\sum_{k=n+1}^m a_k|\le\sum_{k=n+1}^m |a_k|\). The right side tends to zero by convergence of the nonnegative series. The comparison statement follows by applying this to \(\sum |a_n|\).
\end{proof}

### Condensation, integral comparison, root, and ratio tests

Exponential rates decide many series.

\begin{theorem}[Cauchy condensation]\label{theorem-cauchy-condensation}
If \(a_n\ge0\) is decreasing, then
\[
\sum_{n=1}^{\infty}a_n<\infty
\quad\Longleftrightarrow\quad
\sum_{k=0}^{\infty}2^k a_{2^k}<\infty.
\]
\end{theorem}

\begin{proof}
On the block \(2^k\le n<2^{k+1}\), monotonicity gives
\[
2^k a_{2^{k+1}}
\le \sum_{n=2^k}^{2^{k+1}-1}a_n
\le 2^k a_{2^k}.
\]
Summing the block inequalities proves both implications; the lower condensed series differs from the upper one only by an index shift and a factor \(1/2\).
\end{proof}

\begin{example}[\(p\)-series and logarithmic refinement]\label{example-p-series-and-logarithmic-refinement}
Condensation gives
\[
\sum_{n\ge1}\frac1{n^p}<\infty\iff p>1,
\qquad
\sum_{n\ge2}\frac1{n(\log n)^q}<\infty\iff q>1.
\]
Indeed, their condensed terms are respectively \(2^{k(1-p)}\) and comparable to \(k^{-q}\).
\end{example}

\begin{proposition}\label{proposition-condensation-integral-comparison-root-and-ratio-tests}
If \(\limsup |a_n|^{1/n}\lt 1\), then \(\sum a_n\) converges absolutely. If \(\liminf |a_n|^{1/n}>1\), then \(a_n\not\to0\) and the series diverges.
\end{proposition}

\begin{proof}
In the first case choose \(r\lt 1\) such that \(|a_n|^{1/n}\le r\) eventually. Then \(|a_n|\le r^n\), and comparison with a geometric series applies. In the second case \(|a_n|\) is eventually bounded below by \(r^n\) for some \(r>1\), so the terms cannot tend to zero.
\end{proof}

\begin{corollary}[ratio test]\label{corollary-ratio-test}
If \(a_n\ne0\) eventually and
\[
\limsup_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|<1,
\]
then \(\sum a_n\) converges absolutely. If the corresponding liminf is \(>1\), the terms fail to converge to zero.
\end{corollary}

\begin{proof}
In the first case choose \(r<1\) such that \(|a_{n+1}|\le r|a_n|\) eventually. Iteration gives \(|a_{N+k}|\le |a_N|r^k\). The divergent case follows from eventual geometric growth.
\end{proof}

### Alternating and Dirichlet tests

Controlled oscillation can replace absolute summability.

\begin{theorem}\label{theorem-alternating-and-dirichlet-tests}
If \(b_n\downarrow0\), then \(\sum (-1)^n b_n\) converges. More generally, if partial sums of \(a_n\) are bounded and \(b_n\downarrow0\), then \(\sum a_nb_n\) converges.
\end{theorem}

\begin{proof}
For the alternating series, \(s_{2m}\) and \(s_{2m+1}\) are monotone in opposite directions and
\[
|s_{2m+1}-s_{2m}|=b_{2m+1}\longrightarrow0,
\]
so they converge to the same limit. More precisely, the remainder after \(N\) terms has the sign of the first omitted term and absolute value at most \(b_{N+1}\). For Dirichlet, put \(A_k=\sum_{j=m}^k a_j\). Summation by parts gives
\[
\sum_{k=m}^n a_kb_k
=A_nb_n+\sum_{k=m}^{n-1}A_k(b_k-b_{k+1}).
\]
If \(|A_k|\le M\), the right side has absolute value at most \(Mb_n+M(b_m-b_n)\le 2Mb_m\), which tends to zero with \(m\). The Cauchy criterion completes the proof.
\end{proof}

### Rearrangements

Conditional convergence is fragile because positive and negative masses are separately infinite.

\begin{theorem}\label{theorem-rearrangements}
An absolutely convergent series has the same sum under every rearrangement.
\end{theorem}

\begin{proof}
Given \(\varepsilon>0\), choose \(N\) so that \(\sum_{n>N}|a_n|\lt \varepsilon\). Any rearranged partial sum containing all terms \(a_1,\ldots,a_N\) differs from the original sum only by a subseries of the absolute tail, hence by at most \(\varepsilon\).
\end{proof}

\begin{theorem}[Riemann rearrangement]\label{theorem-riemann-rearrangement}
If a real series converges conditionally, then for every \(L\in\mathbb R\) there is a permutation \(\pi\) of \(\mathbb N\) such that
\[
\sum_{n=1}^{\infty}a_{\pi(n)}=L.
\]
There are also rearrangements diverging to \(+\infty\), to \(-\infty\), or oscillating without a limit.
\end{theorem}

\begin{proof}
Write \(a_n^+=\max(a_n,0)\) and \(a_n^-=\max(-a_n,0)\). Conditional convergence forces
\[
\sum a_n^+=\sum a_n^-=\infty;
\]
otherwise both would be finite and \(\sum|a_n|=\sum a_n^++\sum a_n^-\) would converge. List the positive terms as \(p_j\) and the absolute values of negative terms as \(q_j\). Add unused \(p_j\)'s until the running sum first exceeds \(L\), then unused \(-q_j\)'s until it first falls below \(L\), and repeat. Every term is eventually used, because either list left unused forever would force the construction to remain permanently on one side of \(L\). Since \(p_j,q_j\to0\), the successive overshoots and undershoots tend to zero, so the rearranged partial sums converge to \(L\). Modifying the lengths of the positive and negative blocks gives the three divergent behaviors.
\end{proof}

\begin{proposition}[Cauchy product]\label{proposition-cauchy-product}
If \(\sum a_n\) and \(\sum b_n\) converge absolutely, then
\[
\left(\sum_{n=0}^{\infty}a_n\right)\left(\sum_{n=0}^{\infty}b_n\right)
=\sum_{n=0}^{\infty}\sum_{k=0}^{n}a_kb_{n-k},
\]
and the series on the right converges absolutely.
\end{proposition}

\begin{proof}
The double series is absolutely summable because
\[
\sum_{j,k\ge0}|a_jb_k|
=\left(\sum_j|a_j|\right)\left(\sum_k|b_k|\right)<\infty.
\]
Hence its terms may be grouped by diagonals \(j+k=n\). Rectangular partial sums factor as products of partial sums, and their limit is the product of the two original sums.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The alternating harmonic series converges by decreasing terms tending to zero, while the absolute sum diverges by harmonic comparison.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What changes with denominator \(n^2\)?

\begin{hint}
Compare the absolute tail with an integral.
\end{hint}

\begin{solution}
The tail after \(N\) is bounded by \(\int_N^\infty x^{-2}\mathrm dx=1/N\). Convergence is absolute.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rudin, *Principles of Mathematical Analysis*, 3rd ed., Chapters 1 and 3 on the real number system and convergence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
