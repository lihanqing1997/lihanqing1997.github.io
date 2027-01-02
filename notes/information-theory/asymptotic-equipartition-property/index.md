---
layout: note-detail
breadcrumb_child_label_en: "7. Asymptotic equipartition property"
breadcrumb_child_label_fr: "7. Propriété asymptotique d'équipartition"
breadcrumb_child_label_zh: "7. 渐近等分性"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/variational-formulas-information/"
note_next_url: "/notes/information-theory/entropy-rates-stochastic-processes/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Read typical-set scales.
{: .note-learning-goal}

The asymptotic equipartition property is the bridge from single-letter entropy to high-dimensional geometry. It says that most long samples have nearly the same probability.

### Typical set

\begin{definition}\label{definition-typical-set}
For iid \(X_1,\ldots,X_n\sim P\), the \(\varepsilon\)-typical set is
\[
A_\varepsilon^{(n)}=\left\{x^n:\left|-\frac1n\log P^n(x^n)-H(P)\right|\le\varepsilon\right\}.
\]
\end{definition}

### AEP theorem

\begin{theorem}\label{theorem-aep-theorem}
If \(X_i\) are iid with finite entropy, then
\[
-\frac1n\log P^n(X^n)\to H(P)
\]
in probability and almost surely. Consequently, for large \(n\), \(P^n(A_\varepsilon^{(n)})\to1\) and
\[
\exp(n(H-\varepsilon))\lesssim |A_\varepsilon^{(n)}|\lesssim \exp(n(H+\varepsilon)).
\]
\end{theorem}

<span id="proof-by-the-law-of-large-numbers"></span>

\begin{proof}
Since \(-\log P^n(X^n)=\sum_{i=1}^n -\log P(X_i)\), the normalized information density is an empirical average with mean \(H(P)\). The law of large numbers gives convergence. The cardinality bounds follow because every typical sequence has probability between \(\exp(-n(H+\varepsilon))\) and \(\exp(-n(H-\varepsilon))\).

Indeed each member has mass at most \(e^{-n(H-\varepsilon)}\), so the size is at least \(P^n(A_\varepsilon^{(n)})e^{n(H-\varepsilon)}\), with prefactor eventually at least one half. Summing the lower mass bound over the same set gives the upper estimate.
\end{proof}

### Operational meaning

\begin{remark}\label{remark-operational-meaning}
The AEP explains why entropy is the compression rate: a high-probability set has exponential size \(\exp(nH)\), so about \(nH\) nats are necessary and sufficient to name its elements.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Information density of an iid sample

\begin{theorem}\label{theorem-information-density-of-an-iid-sample}
If
\(X_1,X_2,\ldots\) are iid on a finite alphabet with law \(P\), then
\[
-\frac1n\log P(X_1,\ldots,X_n)
\longrightarrow H(P)
\quad\text{almost surely}.
\]
\end{theorem}

\begin{proof}
Product structure gives
\[
-\frac1n\log P(X^n)
=\frac1n\sum_{i=1}^n-\log P(X_i).
\]
The summands are iid and integrable on a finite alphabet, with mean \(H(P)\). Apply the strong law of large numbers.
\end{proof}

### Weakly typical sets

\begin{definition}\label{definition-weakly-typical-sets}
\[
\mathcal T_\varepsilon^{(n)}
=\left\{x^n:
\left|-\frac1n\log P(x^n)-H(P)\right|
\le\varepsilon\right\}.
\]
\end{definition}

\begin{theorem}\label{theorem-weakly-typical-sets}
For every \(\varepsilon>0\),
\[
P\{X^n\in\mathcal T_\varepsilon^{(n)}\}\to1,
\]
and, for large \(n\),
\[
(1-o(1))e^{n(H-\varepsilon)}
\le|\mathcal T_\varepsilon^{(n)}|
\le e^{n(H+\varepsilon)}.
\]
\end{theorem}

\begin{proof}
The probability statement is the AEP. Each typical string has probability between
\(e^{-n(H+\varepsilon)}\) and
\(e^{-n(H-\varepsilon)}\). Since total probability is at most one, the lower probability bound per string gives the cardinality upper bound. Since typical-set probability tends to one, the upper probability bound per string gives the cardinality lower bound.
\end{proof}

### Strong typicality

\begin{definition}\label{definition-strong-typicality}
A sequence \(x^n\) is strongly
\(\varepsilon\)-typical if its empirical frequencies satisfy
\[
|\widehat P_{x^n}(a)-P(a)|\le\varepsilon
\]
for every symbol \(a\), with no occurrence of symbols having \(P(a)=0\).
\end{definition}

Strong typicality controls frequencies of every symbol and extends naturally to joint and conditional typicality. Weak typicality controls only the average log probability. They coincide at the exponential scale for finite iid alphabets but support different technical lemmas.

### Joint typicality lemma

\begin{proposition}\label{proposition-joint-typicality-lemma}
For finite alphabets put \(P=P_{XY}\), \(Q=P_X\otimes P_Y\), and let \(A_{n,\varepsilon}\) be the strong joint typical set for \(P\). For fixed \(\varepsilon>0\), \(P^n(A_{n,\varepsilon})\to1\). Under independent sampling, the limsup and liminf in \(n\) of \(-n^{-1}\log Q^n(A_{n,\varepsilon})\) both tend to \(I(X;Y)\) as \(\varepsilon\downarrow0\).
\end{proposition}

\begin{proof}
Apply the law of large numbers to each cell indicator under \(P\). There are finitely many, and zero-probability cells never occur. For a typical string pair the average log likelihood ratio is
\[
\sum_{P(x,y)>0}\widehat P(x,y)\log\frac{P(x,y)}{Q(x,y)}.
\]
Replacing the empirical frequencies by their true values gives \(I(X;Y)\) with error at most \(\varepsilon C\), where \(C\) is the sum of the absolute log ratios on the positive cells. This constant is finite because positive joint mass implies positive marginals. On the typical set the reciprocal product ratio is thus between \(e^{-n(I+\varepsilon C)}\) and \(e^{-n(I-\varepsilon C)}\). Multiply by the joint probabilities and sum over the set. Taking negative log probabilities divided by \(n\) adds a term \(-n^{-1}\log P^n(A_{n,\varepsilon})\to0\). Letting the tolerance decrease proves both limits.
\end{proof}

### Conditional typicality

\begin{theorem}\label{theorem-conditional-typicality}
Fix \(0<\delta<\varepsilon\) and a strongly \(\delta\)-typical input on a finite alphabet. Draw outputs independently from a finite memoryless channel \(W\). The pair is strongly \(\varepsilon\)-typical for \(P_X W\) with probability tending to one.
\end{theorem}

\begin{proof}
For each pair \((x,y)\) the empirical joint frequency is an average of \(n\) independent indicators, some identically zero, with mean \(\widehat P_X(x)W(y\mid x)\) and variance at most \(1/(4n)\). Its mean differs from the target by at most \(\delta\). Chebyshev and a union bound give failure probability at most \(|\mathcal X||\mathcal Y|/[4n(\varepsilon-\delta)^2]\). A zero target cell either has an absent input symbol or an impossible transition, so it cannot occur.
\end{proof}
### Second-order fluctuations

\begin{proposition}\label{proposition-second-order-fluctuations}
If
\[
V(P)=\operatorname{Var}\{-\log P(X)\}<\infty,
\]
then
\[
\sqrt n\left\{-\frac1n\log P(X^n)-H(P)\right\}
\rightsquigarrow N\{0,V(P)\}.
\]
\end{proposition}

\begin{proof}
This is the classical central limit theorem for the iid self-information variables.
\end{proof}

The varentropy \(V(P)\) governs finite-blocklength source coding: at error probability \(\epsilon\), the required log codebook size has correction approximately
\(\sqrt{nV(P)}\,\Phi^{-1}(1-\epsilon)\).

### Beyond iid sources

The Shannon-McMillan-Breiman theorem extends the AEP to stationary ergodic finite-alphabet processes:
\[
-\frac1n\log P(X_1,\ldots,X_n)\to\overline H
\quad\text{almost surely},
\]
where \(\overline H\) is the entropy rate. Without ergodicity, the limit can be a random component-specific entropy rate rather than a constant.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At entropy two bits per letter, a length-ten sequence with exactly typical information has probability \(2^{-20}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Bound probabilities within 0.1 bit per letter of that value.

\begin{hint}
Multiply the information tolerance by ten.
\end{hint}

\begin{solution}
Total information lies between 19 and 21 bits. Exponentiation reverses the endpoints, giving probabilities from \(2^{-21}\) to \(2^{-19}\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 3 on typical sets.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
