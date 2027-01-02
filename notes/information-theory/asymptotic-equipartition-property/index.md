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

### Proof by the law of large numbers

\begin{proof}
Since \(-\log P^n(X^n)=\sum_{i=1}^n -\log P(X_i)\), the normalized information density is an empirical average with mean \(H(P)\). The law of large numbers gives convergence. The cardinality bounds follow because every typical sequence has probability between \(\exp(-n(H+\varepsilon))\) and \(\exp(-n(H-\varepsilon))\).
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
If
\((X^n,Y^n)\) are iid from \(P_{XY}\), they are jointly typical with probability tending to one. If instead \(X^n\sim P_X^n\) and \(Y^n\sim P_Y^n\) independently, then
\[
P\{(X^n,Y^n)\text{ jointly typical}\}
\doteq e^{-nI(X;Y)},
\]
where \(\doteq\) denotes equality at exponential rate.
\end{proposition}

\begin{proof}[Proof outline.]
The first claim is a law of large numbers for joint empirical frequencies. A jointly typical pair has
\(P_{XY}^n(x^n,y^n)\approx e^{-nH(X,Y)}\), while under independent sampling its probability is
\(P_X^n(x^n)P_Y^n(y^n)\approx e^{-n\{H(X)+H(Y)\}}\). Summing over about
\(e^{nH(X,Y)}\) jointly typical pairs gives exponent
\(-I(X;Y)\).
\end{proof}

### Conditional typicality

\begin{theorem}\label{theorem-conditional-typicality}
If \(x^n\) is typical and
\(Y_i\) are generated independently through a memoryless channel
\(P_{Y\mid X}(\cdot\mid x_i)\), then \((x^n,Y^n)\) is jointly typical with probability tending to one.
\end{theorem}

\begin{proof}[Proof outline.]
Within positions carrying each input symbol \(x\), channel outputs are iid with law \(P_{Y\mid X=x}\). Conditional laws of large numbers make each joint frequency close to
\(\widehat P_{x^n}(x)P(y\mid x)\), which is close to \(P(x,y)\).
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

{% endcapture %}
{% include note-markdown.html %}
