---
layout: note-detail
breadcrumb_child_label_en: "16. Strong law of large numbers"
breadcrumb_child_label_fr: "16. Loi forte des grands nombres"
breadcrumb_child_label_zh: "16. 强大数定律"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/borel-cantelli-lemma/"
note_next_url: "/notes/probability-theory/triangular-arrays-truncation/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Use a variance series to prove almost sure convergence of averages with unequal variances.
{: .note-learning-goal}

The strong law of large numbers is a pathwise theorem: outside one null set, every sufficiently late sample average is close to its mean. The proof below isolates the three mechanisms that recur throughout almost-sure asymptotics: a maximal inequality, convergence of a random series, and truncation of rare large observations.

### Kolmogorov's maximal inequality

\begin{theorem}[Kolmogorov maximal inequality]\label{theorem-kolmogorov-maximal-inequality}
Let \(X_1,\ldots,X_n\) be independent, centered, square-integrable random variables, and write \(S_k=\sum_{j\le k}X_j\). Then for every \(\lambda>0\),
\[
P\!\left(\max_{1\le k\le n}|S_k|\ge\lambda\right)
\le\frac{\operatorname{Var}(S_n)}{\lambda^2}
=\frac{\sum_{j=1}^n\operatorname{Var}(X_j)}{\lambda^2}.
\]
\end{theorem}

\begin{proof}
Let
\[
A_k=\{|S_1|<\lambda,\ldots,|S_{k-1}|<\lambda,\ |S_k|\ge\lambda\}.
\]
The \(A_k\) are disjoint and their union is the event on the left. Since \(A_k\in\sigma(X_1,\ldots,X_k)\), the increment \(S_n-S_k\) is independent of \(1_{A_k}S_k\) and has mean zero. Hence
\[
\mathbb E[S_n^2 1_{A_k}]
=\mathbb E[(S_k+(S_n-S_k))^2 1_{A_k}]
\ge\mathbb E[S_k^2 1_{A_k}]
\ge\lambda^2P(A_k).
\]
Summing over \(k\) gives
\[
\operatorname{Var}(S_n)=\mathbb ES_n^2
\ge\lambda^2\sum_{k=1}^nP(A_k),
\]
which is the desired bound.
\end{proof}

### Convergence of independent series

\begin{proposition}[Kolmogorov convergence criterion]\label{proposition-kolmogorov-convergence-criterion}
If \(X_n\) are independent and centered with
\[
\sum_{n=1}^{\infty}\operatorname{Var}(X_n)<\infty,
\]
then \(\sum_nX_n\) converges almost surely and in \(L^2\).
\end{proposition}

\begin{proof}
For \(m<n\), independence gives
\[
\mathbb E|S_n-S_m|^2=\sum_{k=m+1}^n\operatorname{Var}(X_k)\to0,
\]
so \(S_n\) is Cauchy in \(L^2\) and converges in \(L^2\) to some \(S\). To obtain almost-sure convergence, choose integers \(n_j\uparrow\infty\) such that
\[
\sum_{k>n_j}\operatorname{Var}(X_k)\le 2^{-3j}.
\]
Kolmogorov's inequality gives
\[
P\!\left(\max_{n_j<r\le n_{j+1}}|S_r-S_{n_j}|>2^{-j}\right)
\le 2^{2j}\sum_{k=n_j+1}^{n_{j+1}}\operatorname{Var}(X_k)
\le2^{-j}.
\]
Borel-Cantelli shows that the displayed block oscillations tend to zero almost surely. Also
\[
P(|S_{n_j}-S|>2^{-j})\le
2^{2j}\mathbb E|S_{n_j}-S|^2\le2^{-j},
\]
so another application of Borel-Cantelli gives \(S_{n_j}\to S\) almost surely. Combining the subsequence convergence with the vanishing block oscillations proves \(S_n\to S\) almost surely.
\end{proof}

\begin{lemma}[Kronecker]\label{lemma-kronecker}
If \(b_n>0\), \(b_n\uparrow\infty\), and the numerical series \(\sum_nx_n/b_n\) converges, then
\[
\frac1{b_n}\sum_{k=1}^nx_k\longrightarrow0.
\]
\end{lemma}

\begin{proof}
Put \(s_n=\sum_{k=1}^nx_k/b_k\), so \(s_n\to s\). Summation by parts yields
\[
\sum_{k=1}^nx_k
=b_ns_n-\sum_{k=1}^{n-1}s_k(b_{k+1}-b_k).
\]
Divide by \(b_n\), insert \(s_k=s+(s_k-s)\), and note that the terms involving \(s\) cancel. Given \(\varepsilon>0\), choose \(N\) such that \(|s_k-s|<\varepsilon\) for \(k\ge N\). The finitely many terms \(k<N\), divided by \(b_n\), tend to zero, while the remaining weighted sum is bounded by \(\varepsilon(b_n-b_N)/b_n\le\varepsilon\).
\end{proof}

\begin{corollary}\label{corollary-convergence-of-independent-series}
If \(X_n\) are independent, centered, square-integrable, and
\[
\sum_{n=1}^{\infty}\frac{\operatorname{Var}(X_n)}{n^2}<\infty,
\]
then
\[
\frac1n\sum_{k=1}^nX_k\longrightarrow0\qquad\text{almost surely}.
\]
\end{corollary}

\begin{proof}
The scaled variables \(X_n/n\) remain independent and centered. Their variances sum to the finite series in the hypothesis, so the preceding series criterion gives almost sure convergence of \(\sum_n X_n/n\). On each path where this holds use Kronecker's lemma with \(b_n=n\). Its weighted average is precisely \(n^{-1}\sum_{k\le n}X_k\).
\end{proof}

### The i.i.d. strong law

\begin{theorem}[Kolmogorov strong law]\label{theorem-kolmogorov-strong-law}
If \(X_1,X_2,\ldots\) are i.i.d. and \(\mathbb E|X_1|<\infty\), then
\[
\frac1n\sum_{k=1}^nX_k\longrightarrow\mathbb EX_1
\qquad\text{almost surely}.
\]
\end{theorem}

\begin{proof}
Define the observation-dependent truncations
\[
Y_n=X_n1_{\{|X_n|\le n\}}.
\]
Since
\[
\sum_{n=1}^{\infty}P(X_n\ne Y_n)
=\sum_{n=1}^{\infty}P(|X_1|>n)
\le\mathbb E|X_1|<\infty,
\]
Borel-Cantelli implies \(X_n=Y_n\) for all sufficiently large \(n\), almost surely. Thus replacing \(X_n\) by \(Y_n\) changes partial sums by an eventually constant random quantity, whose quotient by \(n\) tends to zero.

It remains to control the centered variables \(Z_n=Y_n-\mathbb EY_n\). By Tonelli's theorem,
\[
\begin{aligned}
\sum_{n=1}^{\infty}\frac{\operatorname{Var}(Y_n)}{n^2}
&\le \sum_{n=1}^{\infty}\frac{\mathbb E[X_1^2 1_{\{|X_1|\le n\}}]}{n^2}\\
&=\mathbb E\!\left[X_1^2\sum_{n\ge |X_1|\vee1}\frac1{n^2}\right]
\le C\mathbb E|X_1|<\infty,
\end{aligned}
\]
because \(\sum_{n\ge m}n^{-2}\le C/m\). The corollary therefore gives
\[
\frac1n\sum_{k=1}^n(Y_k-\mathbb EY_k)\to0
\quad\text{almost surely}.
\]
Finally, dominated convergence gives \(\mathbb EY_n\to\mathbb EX_1\), and Cesàro averaging gives
\[
\frac1n\sum_{k=1}^n\mathbb EY_k\to\mathbb EX_1.
\]
Combining the centered term, the deterministic bias, and the finitely many discarded observations proves the theorem.
\end{proof}

### Sharpness of integrability

\begin{proposition}[converse]\label{proposition-converse}
If \(X_n\) are i.i.d. and \(S_n/n\) converges almost surely to a finite random variable, then \(\mathbb E|X_1|<\infty\). In that case the limit is the constant \(\mathbb EX_1\).
\end{proposition}

\begin{proof}
Convergence of \(S_n/n\) implies
\[
\frac{X_n}{n}=\frac{S_n}{n}-\frac{n-1}{n}\frac{S_{n-1}}{n-1}\longrightarrow0
\quad\text{almost surely}.
\]
Hence, for every \(\varepsilon>0\), the independent events
\(\{|X_n|>\varepsilon n\}\) occur only finitely often. The converse Borel-Cantelli lemma forces
\[
\sum_{n=1}^{\infty}P(|X_1|>\varepsilon n)<\infty.
\]
The tail-sum criterion then yields \(\mathbb E|X_1|<\infty\). The strong law already proved identifies the limit as \(\mathbb EX_1\).
\end{proof}

\begin{example}[Cauchy observations]\label{example-cauchy-observations}
If \(X_i\) are standard Cauchy, stability gives \(S_n/n\stackrel d=X_1\) for every \(n\). Therefore the averages cannot converge in probability, and hence cannot converge almost surely, to a constant. This is not a minor technical failure: the first moment required by the strong law does not exist.
\end{example}

For dependent sequences, strong laws are often consequences of ergodicity rather than independence; see the <a href="{{ '/notes/probability-theory/ergodic-theorems/' | relative_url }}">ergodic theorem</a>. For Banach-valued or function-indexed averages, geometry and uniform laws enter through functional analysis and empirical-process theory.

\begin{workedexample}[Slow variance growth]\label{application-16}
For independent centered \(X_k\) with variance \(\sqrt{k}\), the series for the averages is \(\sum k^{-3/2}<\infty\). The strong law therefore holds even though variances grow without bound.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-16}
For independent centered normals of variance \(k\), does the average converge to zero almost surely?

\begin{hint}
Compute its exact Gaussian law.
\end{hint}

\begin{solution}
The average is centered normal with variance \(n(n+1)/(2n^2)\to1/2\). Its limit in law is nondegenerate, excluding convergence in probability and hence almost sure convergence to zero. Divergence of the variance series alone would not prove this.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 2.
- Etemadi, An elementary proof of the strong law of large numbers (1981), for the pairwise independent case.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
