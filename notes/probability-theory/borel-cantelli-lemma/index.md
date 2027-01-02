---
layout: note-detail
breadcrumb_child_label_en: "15. Borel-Cantelli lemmas and zero-one laws"
breadcrumb_child_label_fr: "15. Lemmes de Borel-Cantelli et lois zéro-un"
breadcrumb_child_label_zh: "15. 博雷尔-坎泰利引理与零一律"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/weak-law-of-large-numbers/"
note_next_url: "/notes/probability-theory/strong-law-of-large-numbers/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Identify which direction of Borel–Cantelli needs a dependence assumption.
{: .note-learning-goal}

The Borel-Cantelli lemmas turn estimates for individual events into pathwise statements about infinitely many events. They are the standard passage from probability bounds to eventual almost-sure behavior. Zero-one laws then explain why many asymptotic events cannot retain an intermediate probability.

### Limsup and liminf events

\begin{definition}\label{definition-limsup-and-liminf-events}
For events \(A_1,A_2,\ldots\),
\[
\limsup_{n\to\infty}A_n
=\bigcap_{m=1}^{\infty}\bigcup_{n\ge m}A_n
=\{A_n\ \text{occurs infinitely often}\},
\]
while
\[
\liminf_{n\to\infty}A_n
=\bigcup_{m=1}^{\infty}\bigcap_{n\ge m}A_n
=\{A_n\ \text{occurs eventually always}\}.
\]
Their complements satisfy
\[
(\limsup A_n)^c=\liminf A_n^c,\qquad
(\liminf A_n)^c=\limsup A_n^c.
\]
\end{definition}

If \(N=\sum_{n\ge1}1_{A_n}\) is the total number of occurrences, then \(\{N=\infty\}=\limsup A_n\). This identity makes the first lemma almost a statement about integrability of a nonnegative integer-valued random variable.

### The two Borel-Cantelli lemmas

\begin{theorem}[first Borel-Cantelli lemma]\label{theorem-first-borel-cantelli-lemma}
For arbitrary events \(A_n\), if
\[
\sum_{n=1}^{\infty}P(A_n)<\infty,
\]
then \(P(A_n\ \mathrm{i.o.})=0\). No independence assumption is required.
\end{theorem}

\begin{proof}
For every \(m\),
\[
P(\limsup A_n)
\le P\!\left(\bigcup_{n\ge m}A_n\right)
\le\sum_{n\ge m}P(A_n).
\]
The tail of a convergent nonnegative series tends to zero. Letting \(m\to\infty\) proves the assertion. Equivalently, Tonelli gives
\(\mathbb EN=\sum_nP(A_n)<\infty\), and a nonnegative random variable with finite expectation is finite almost surely.
\end{proof}

\begin{theorem}[second Borel-Cantelli lemma]\label{theorem-second-borel-cantelli-lemma}
If \(A_1,A_2,\ldots\) are independent and
\[
\sum_{n=1}^{\infty}P(A_n)=\infty,
\]
then \(P(A_n\ \mathrm{i.o.})=1\).
\end{theorem}

\begin{proof}
Fix \(m\). Independence and \(1-x\le e^{-x}\) imply
\[
P\!\left(\bigcap_{n=m}^{N}A_n^c\right)
=\prod_{n=m}^{N}(1-P(A_n))
\le \exp\!\left\{-\sum_{n=m}^{N}P(A_n)\right\}\longrightarrow0.
\]
By continuity from above,
\[
P\!\left(\bigcap_{n\ge m}A_n^c\right)=0.
\]
Taking the countable union over \(m\) shows that the event on which only finitely many \(A_n\) occur has probability zero.
\end{proof}

\begin{example}[why dependence matters]\label{example-why-dependence-matters}
Let \(A_n=A\) for every \(n\), where \(P(A)=1/2\). Then \(\sum_nP(A_n)=\infty\), but
\[
P(A_n\ \mathrm{i.o.})=P(A)=\frac12.
\]
Divergence of the probability sum alone gives no converse to the first lemma.
\end{example}

### Threshold tests for independent observations

\begin{proposition}\label{proposition-threshold-tests-for-independent-observations}
Let \(X_n\) be independent and let \(u_n\) be deterministic. Then
\[
P(X_n>u_n\ \mathrm{i.o.})=
\begin{cases}
0,&\sum_nP(X_n>u_n)<\infty,\\
1,&\sum_nP(X_n>u_n)=\infty.
\end{cases}
\]
\end{proposition}

\begin{proof}
Apply the two lemmas to \(A_n=\{X_n>u_n\}\). The events inherit independence from the random variables.
\end{proof}

\begin{example}[exponential upper envelope]\label{example-exponential-upper-envelope}
If \(X_n\) are i.i.d. exponential with mean one, then
\(P(X_n>c\log n)=n^{-c}\). Hence
\[
P(X_n>c\log n\ \mathrm{i.o.})=
\begin{cases}
0,&c>1,\\
1,&0<c\le1.
\end{cases}
\]
In particular, \(\limsup_n X_n/\log n=1\) almost surely: use rational \(c>1\) for the upper bound and rational \(c<1\) for the lower bound.
\end{example}

### Kolmogorov's zero-one law

\begin{definition}\label{definition-kolmogorov-s-zero-one-law}
For random variables \(X_1,X_2,\ldots\), the tail sigma-field is
\[
\mathcal T=\bigcap_{m=1}^{\infty}\sigma(X_m,X_{m+1},\ldots).
\]
A tail event is unchanged by modifying any finite initial segment of the sequence.
\end{definition}

\begin{theorem}[Kolmogorov zero-one law]\label{theorem-kolmogorov-zero-one-law}
If \(X_1,X_2,\ldots\) are independent, then every \(T\in\mathcal T\) satisfies \(P(T)\in\{0,1\}\).
\end{theorem}

\begin{proof}
Put \(\mathcal F_m=\sigma(X_1,\ldots,X_m)\) and \(\mathcal F_\infty=\sigma(\bigcup_m\mathcal F_m)\). Since \(T\in\sigma(X_{m+1},X_{m+2},\ldots)\), independence of the variables implies that \(T\) is independent of \(\mathcal F_m\) for every \(m\). Define
\[
\mathcal D=\{B\in\mathcal F_\infty:P(T\cap B)=P(T)P(B)\}.
\]
The class \(\mathcal D\) is a lambda-system and contains the pi-system
\(\bigcup_m\mathcal F_m\). Dynkin's pi-lambda theorem therefore gives
\(\mathcal D=\mathcal F_\infty\). But \(T\in\mathcal T\subset\mathcal F_\infty\), so \(T\) is independent of itself:
\[
P(T)=P(T\cap T)=P(T)^2.
\]
Thus \(P(T)=0\) or \(1\).
\end{proof}

Convergence of \(\sum_nX_n\), convergence of \(S_n/a_n\), and events of the form \(\{X_n>u_n\ \mathrm{i.o.}\}\) are tail events. The zero-one law does not tell which of zero or one occurs; moment estimates and Borel-Cantelli usually make that decision.

### Hewitt-Savage symmetry

\begin{theorem}[Hewitt-Savage zero-one law]\label{theorem-hewitt-savage-zero-one-law}
Let \(X_n\) be i.i.d. If an event \(A\in\sigma(X_1,X_2,\ldots)\) is invariant under every finite permutation of the coordinates, then \(P(A)\in\{0,1\}\).
\end{theorem}

\begin{proof}
On sequence space the finite-coordinate events form an algebra. Events approximable by this algebra in symmetric-difference probability form a sigma-field: complements preserve the error, and for a countable union first approximate by a finite union using continuity from below, then approximate its finitely many members with total error below the remaining tolerance. Thus choose a first-block event \(B\) with \(P(A\triangle B)<\epsilon\).

Swap the block with the next equally long block to obtain \(B'\). The i.i.d. law is invariant under this permutation (check cylinders and extend by uniqueness), and \(A\) is invariant, so \(P(A\triangle B')<\epsilon\). Independence gives \(P(B\cap B')=P(B)^2\). Since \(A\triangle(B\cap B')\) is contained in the union of the two error events,
\[
|P(A)-P(A)^2|\le 2\epsilon+2|P(A)-P(B)|\le4\epsilon.
\]
Send \(\epsilon\) to zero. The only solutions of \(p=p^2\) are zero and one.
\end{proof}

\begin{remark}\label{remark-hewitt-savage-symmetry}
Hewitt-Savage is stronger than Kolmogorov for i.i.d. sequences: permutation-invariant events need not visibly belong to the tail sigma-field. It is useful for statements about unordered samples, empirical distributions, and limsup functionals.
\end{remark}

\begin{workedexample}[Nested events]\label{application-15}
For uniform \(U\) on \((0,1)\), \(A_n=\{U<1/n\}\) has divergent probability sum. Yet every positive realization eventually leaves the nested events, so their limsup is empty.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-15}
For independent unit exponentials, when does \(X_n>c\log n\) occur infinitely often for \(c>0\)?

\begin{hint}
Compute the exceedance series.
\end{hint}

\begin{solution}
The probability is \(e^{-c\log n}=n^{-c}\). For \(c>1\) summability excludes infinitely many exceedances. For \(0<c\le1\) the series diverges and the independent events occur infinitely often almost surely, including the boundary \(c=1\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 2.
- Kallenberg, Foundations of Modern Probability, 2nd ed., Chapter 3, for independence and zero-one laws.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
