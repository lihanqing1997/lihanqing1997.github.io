---
layout: note-detail
breadcrumb_child_label_en: "25. Optional stopping and optional sampling"
breadcrumb_child_label_fr: "25. Arrêt optionnel et échantillonnage optionnel"
breadcrumb_child_label_zh: "25. 可选停止与可选抽样"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/doob-inequalities-martingale-convergence/"
note_next_url: "/notes/probability-theory/uniform-integrability-martingale-convergence/"
note_kind: chapter
note_chapter: 25
---
{% capture lesson %}

**Learning goal.** Justify the limiting passage from bounded stopping to an unbounded exit time.
{: .note-learning-goal}

Optional sampling compares a martingale at random observation times. Stopping preserves the local martingale property automatically, but preserving expectations at an unbounded terminal time requires a genuine limiting condition. Most apparent “gambling paradoxes” are failures of uniform integrability or integrable stopping time assumptions.

### Stopped processes

\begin{definition}\label{definition-stopped-processes}
For a process \(X_n\) and a stopping time \(\tau\), the stopped process is
\[
X_n^\tau=X_{n\wedge\tau}.
\]
\end{definition}

\begin{proposition}\label{proposition-stopped-processes}
If \(M_n\) is a martingale and \(\tau\) is a stopping time, then
\(M_n^\tau\) is a martingale.
\end{proposition}

\begin{proof}
Its increment is
\[
M_{n+1}^\tau-M_n^\tau
=1_{\{\tau>n\}}(M_{n+1}-M_n).
\]
The event \(\{\tau>n\}\) belongs to \(\mathcal F_n\), so
\[
\mathbb E[M_{n+1}^\tau-M_n^\tau\mid\mathcal F_n]
=
1_{\{\tau>n\}}
\mathbb E[M_{n+1}-M_n\mid\mathcal F_n]=0.
\]
Integrability follows because
\(M_n^\tau=\sum_{k=0}^{n-1}M_k1_{\{\tau=k\}}+M_n1_{\{\tau\ge n\}}\).
\end{proof}

### Bounded optional sampling

\begin{theorem}[optional sampling]\label{theorem-optional-sampling}
Let
\(M\) be a martingale and let \(\sigma\le\tau\) be bounded stopping times. Then
\[
\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma
\quad\text{almost surely},
\qquad
\mathbb EM_\tau=\mathbb EM_\sigma=\mathbb EM_0.
\]
For a submartingale, the conditional equality is replaced by \(\ge\).
\end{theorem}

\begin{proof}
Choose \(N\) with
\(\tau\le N\). For \(A\in\mathcal F_\sigma\), the definition of
\(\mathcal F_\sigma\) implies
\(A\cap\{\sigma=k\}\in\mathcal F_k\). Decompose
\[
M_\tau-M_\sigma
=\sum_{j=1}^N1_{\{\sigma<j\le\tau\}}\Delta M_j.
\]
The indicator \(1_A1_{\{\sigma<j\le\tau\}}\) is
\(\mathcal F_{j-1}\)-measurable: by time \(j-1\) one knows whether
\(\sigma<j\) and \(\tau\ge j\). Hence
\[
\mathbb E[
1_A1_{\{\sigma<j\le\tau\}}\Delta M_j]=0.
\]
Summation gives
\(\mathbb E[1_AM_\tau]=\mathbb E[1_AM_\sigma]\), the defining identity for the conditional expectation. For a submartingale, each conditional increment has nonnegative expectation.
\end{proof}

### Unbounded stopping times

\begin{theorem}[uniformly integrable stopping]\label{theorem-uniformly-integrable-stopping}
Let \(M\) be a martingale and let the stopping time \(\tau<\infty\) almost surely. If
\[
\{M_{n\wedge\tau}:n\ge0\}
\quad\text{is uniformly integrable},
\]
then \(M_\tau\in L^1\) and
\[
\mathbb EM_\tau=\mathbb EM_0.
\]
More generally, if \(\sigma\le\tau\) and the stopped family is uniformly integrable, then
\(\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma\).
\end{theorem}

\begin{proof}
Since \(\tau<\infty\),
\(M_{n\wedge\tau}\to M_\tau\) almost surely. Uniform integrability and Vitali's theorem upgrade this to \(L^1\)-convergence. Bounded optional stopping gives
\(\mathbb EM_{n\wedge\tau}=\mathbb EM_0\); pass to the limit. For the conditional assertion let \(A\in\mathcal F_\sigma\) and \(A_m=A\cap\{\sigma\le m\}\). For \(n\ge m\), \(A_m\in\mathcal F_{\sigma\wedge n}\): below \(n\) intersect with \(\{\sigma\le k\}\) and use the stopped-field definition, while at or after \(n\) use \(A_m\in\mathcal F_m\). Bounded optional sampling gives
\[
E[1_{A_m} M_{\tau\wedge n}]=E[1_{A_m} M_\sigma].
\]
Send \(n\to\infty\) using the proved mean convergence. Taking the sign of \(M_\sigma\) on \(\{\sigma\le m\}\) as a test by subtracting positive and negative events bounds \(E[1_{\{\sigma\le m\}}|M_\sigma|]\le E|M_\tau|\). Monotone convergence gives integrability. Now send \(m\to\infty\) by dominated convergence. This works without assuming \(A\) itself measurable at the truncated stopping time.
\end{proof}

\begin{proposition}[bounded increments and integrable time]\label{proposition-bounded-increments-and-integrable-time}
Suppose
\(|M_n-M_{n-1}|\le C\) almost surely and
\(\mathbb E\tau<\infty\). Then
\(\{M_{n\wedge\tau}\}\) is uniformly integrable and
\(\mathbb EM_\tau=\mathbb EM_0\).
\end{proposition}

\begin{proof}
Pathwise,
\[
|M_{n\wedge\tau}|
\le |M_0|+C(n\wedge\tau)
\le |M_0|+C\tau.
\]
The right side is integrable and independent of \(n\), so the stopped family is dominated by one \(L^1\) variable and is uniformly integrable.
\end{proof}

### Gambler's ruin

\begin{example}\label{example-gambler-s-ruin}
Let
\(S_n=i+\sum_{k=1}^n\xi_k\), where
independent increments satisfying \(P(\xi_k=\pm1)=1/2\), and stop at
\[
\tau=\inf\{n:S_n\in\{0,N\}\},
\qquad0<i<N.
\]
Each independent block of \(N\) upward moves forces exit if still inside, so \(P(\tau>kN)\le(1-2^{-N})^k\to0\). Because \(S_{n\wedge\tau}\in[0,N]\), the stopped martingale is uniformly integrable. Therefore
\[
i=\mathbb ES_\tau
=N\,P(S_\tau=N),
\]
so
\[
P_i(S_\tau=N)=\frac{i}{N}.
\]
\end{example}

\begin{proposition}[expected ruin time]\label{proposition-expected-ruin-time}
In the same model,
\[
\mathbb E_i\tau=i(N-i).
\]
\end{proposition}

\begin{proof}
Since the next independent sign has conditional mean zero and conditional second moment one, expanding the square gives \(E[S_{n+1}^2\mid\mathcal F_n]=S_n^2+1\). Thus the process
\(S_n^2-n\) is a martingale. Apply bounded optional stopping to
\(\tau\wedge m\):
\[
\mathbb E S_{\tau\wedge m}^2-\mathbb E(\tau\wedge m)=i^2.
\]
The stopped positions are bounded by \(N\), and
\(\tau\wedge m\uparrow\tau\). Dominated convergence on the first term and monotone convergence on the second give
\[
\mathbb E\tau=\mathbb ES_\tau^2-i^2
=N^2P(S_\tau=N)-i^2
=Ni-i^2.
\]
\end{proof}

### Why hypotheses cannot be dropped

\begin{example}[failure at an unbounded time]\label{example-failure-at-an-unbounded-time}
Let \(S_n\) be a simple symmetric random walk starting at zero and
\[
\tau=\inf\{n\ge0:S_n=1\}.
\]
Recurrence gives \(\tau<\infty\) almost surely, yet
\(S_\tau=1\), so
\[
\mathbb ES_\tau=1\ne0=\mathbb ES_0.
\]
There is no contradiction: \(S_{n\wedge\tau}\to1\) almost surely but the stopped family is not uniformly integrable. Rare paths with a large negative position carry the missing expectation.
\end{example}

A reliable optional-stopping argument therefore has two separate parts: first apply the theorem to bounded truncations \(\tau\wedge n\); then justify passage to \(\tau\) by domination, uniform integrability, or another explicit convergence theorem.

\begin{workedexample}[Ruin between zero and ten]\label{application-25}
Starting a symmetric walk at three gives upper exit probability \(3/10\) and mean duration \(3(10-3)=21\). The first calculation uses bounded stopped positions. The second uses monotone convergence of the elapsed time.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-25}
Give a direct geometric tail bound on the exit time from \((0,N)\).

\begin{hint}
Use blocks of \(N\) steps.
\end{hint}

\begin{solution}
From any surviving position a block of \(N\) positive steps guarantees exit. Its conditional probability given the past is \(2^{-N}\). Iterating conditional survival bounds gives \(P(\tau>kN)\le(1-2^{-N})^k\). Summing over blocks yields \(E\tau\le N2^N\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 4.
- Williams, Probability with Martingales, Chapter 10, for stopping hypotheses.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
