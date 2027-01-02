---
layout: note-detail
breadcrumb_child_label_en: "13. Lossless source coding theorem"
breadcrumb_child_label_fr: "13. Théorème de codage de source sans perte"
breadcrumb_child_label_zh: "13. 无损信源编码定理"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/prefix-codes-kraft-mcmillan/"
note_next_url: "/notes/information-theory/redundancy-mismatched-coding/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Compare mean length with entropy.
{: .note-learning-goal}

The source coding theorem gives entropy its first operational identity: entropy is the sharp asymptotic rate for lossless representation.

### Fixed-length compression

\begin{definition}\label{definition-fixed-length-compression}
An \((n,M_n,\varepsilon_n)\) lossless source code maps \(X^n\) to one of \(M_n\) messages and decodes with error probability at most \(\varepsilon_n\). Its rate is \(R_n=n^{-1}\log M_n\).
\end{definition}

### Source coding theorem

\begin{theorem}\label{theorem-source-coding-theorem}
For an iid finite-alphabet source with entropy \(H(X)\), every rate \(R>H(X)\) is achievable with \(\varepsilon_n\to0\), and every rate \(R<H(X)\) has error probability bounded away from zero.
\end{theorem}

<span id="achievability-by-typical-sets"></span>

\begin{proof}\label{proof-1}
Encode typical strings injectively and send a special error symbol for atypical strings. The AEP gives a typical set of size at most \(\exp(n(H+\eta))\) and probability tending to one. Thus any \(R>H\) eventually leaves enough codewords.
\end{proof}

### Converse by counting

\begin{proof}\label{proof-2}
Any code with \(M_n\le\exp(nR)\) can decode correctly on at most \(M_n\) strings. For \(0<\eta<H-R\), the correctly decoded mass is at most the atypical probability plus \(e^{nR}e^{-n(H-\eta)}\). Both vanish, so error tends to one.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Fixed-length almost-lossless coding

\begin{definition}\label{definition-fixed-length-almost-lossless-coding}
An \((n,M_n)\) source code consists of encoder
\(f_n:\mathcal X^n\to\{1,\ldots,M_n\}\) and decoder
\(g_n\). Its error probability is
\[
\epsilon_n=P\{g_n(f_n(X^n))\ne X^n\},
\]
and its rate is \(n^{-1}\log M_n\).
\end{definition}

### Achievability

\begin{theorem}\label{theorem-achievability}
For an iid finite-alphabet source,
every rate \(R>H(X)\) is achievable with \(\epsilon_n\to0\).
\end{theorem}

\begin{proof}\label{proof-3}
Choose
\(\varepsilon>0\) with \(H+\varepsilon<R\). Assign distinct indices to sequences in the typical set
\(\mathcal T_\varepsilon^{(n)}\), whose cardinality is at most
\(e^{n(H+\varepsilon)}\le e^{nR}\). Encode all atypical sequences to one arbitrary index. Decoding is correct on the typical set, whose probability tends to one.
\end{proof}

### Converse

\begin{theorem}\label{theorem-converse}
If \(R<H(X)\), every sequence of codes with
\(\limsup n^{-1}\log M_n\le R\) has error probability bounded away from zero; in fact \(\epsilon_n\to1\) for the iid finite-alphabet source.
\end{theorem}

\begin{proof}\label{proof-4}
The decoder can reproduce correctly on at most \(M_n\) source strings. Fix
\(\varepsilon>0\) with \(R<H-\varepsilon\). AEP gives probability tending to one to strings each having probability at most
\(e^{-n(H-\varepsilon)}\). Hence correct-decoding probability on the typical set is at most
\[
M_ne^{-n(H-\varepsilon)}
\le e^{-n(H-\varepsilon-R+o(1))}\to0.
\]
Add the vanishing atypical probability.
\end{proof}

### Entropy proof of the weak converse

\begin{proposition}\label{proposition-entropy-proof-of-the-weak-converse}
If \(\epsilon_n\to0\), then
\[
\liminf_{n\to\infty}\frac1n\log M_n\ge H(X).
\]
\end{proposition}

\begin{proof}\label{proof-5}
Let \(\widehat X^n\) be the decoded sequence. Data processing gives
\[
\log M_n\ge H(f_n(X^n))\ge I(X^n;\widehat X^n)
=nH(X)-H(X^n\mid\widehat X^n).
\]
Fano bounds the final term by
\(h_2(\epsilon_n)+\epsilon_n n\log|\mathcal X|\). Divide by \(n\).
\end{proof}

### Variable-length lossless coding

\begin{theorem}\label{theorem-variable-length-lossless-coding}
The minimum expected length \(L^*\) of a binary prefix code satisfies
\[
H(X)\le L^*<H(X)+1
\]
in bits. For iid blocks,
\[
\frac1nL_n^*\to H(X).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-variable-length-lossless-coding}
By Chapter 12 every binary prefix length has mean at least \(H_2(X)\). Ceiling the ideal lengths yields a prefix code with mean strictly below \(H_2(X)+1\). Use the same bounds on a block of iid letters, replace its entropy by \(nH_2(X)\), and divide by \(n\). The two endpoints differ by \(1/n\).
\end{proof}

Fixed-length coding permits a small error and compresses nearly all mass into a typical set. Variable-length lossless coding has zero error and assigns shorter words to more probable strings. Both have the same asymptotic entropy rate.

### Second-order source coding

\begin{theorem}\label{theorem-second-order-source-coding}
Let
\(V=\operatorname{Var}\{-\log P(X)\}>0\). The minimum fixed-length code size with error at most \(\epsilon\in(0,1)\) obeys
\[
\log M_n^*(\epsilon)
=
nH(X)+\sqrt{nV}\,\Phi^{-1}(1-\epsilon)
-\frac12\log n+O(1)
\]
for a finite-alphabet iid source, with logarithms in nats.
\end{theorem}

\begin{proof}\label{proof-6}
Let \(S_n=-\log P^n(X^n)\) and \(a=nH+\sqrt{nV}\Phi^{-1}(1-\epsilon)\). Finite support gives a finite third absolute moment. Berry–Esseen gives uniform CDF error at most \(B/\sqrt n\). The normal density is positive at the fixed quantile, so choose a constant \(c\) large enough that eventually \(P(S_n\le a-c)\le1-\epsilon-1/\sqrt n\) and \(P(S_n\le a+c)\ge1-\epsilon\). Any successful set must contain mass at least \(1/\sqrt n\) above \(a-c\), where each string has probability below \(e^{-a+c}\).

It therefore has at least \(e^{a-c}/\sqrt n\) members. Conversely take all strings through \(a+c\). Each unit interval of \(S_n\) has probability at most \(C/\sqrt n\) by the same CDF bound and bounded normal density. The interval ending at \(a+c-j\) contains at most \(Ce^{a+c-j}/\sqrt n\) strings. Sum for integer \(j\ge0\) and take logarithms. This bounded-remainder conclusion needs no nonlattice assumption.
\end{proof}

### Sources with memory

For stationary ergodic sources, Shannon-McMillan-Breiman replaces the iid AEP and the threshold remains the entropy rate. For arbitrary sources, the operational threshold is the spectral sup-entropy rate from the information-spectrum page.

### Arithmetic coding

Arithmetic coding represents a sequence by a subinterval whose length equals its model probability. It achieves code length approximately
\(-\log P(x^n)\) plus a bounded implementation overhead, avoiding the one-bit-per-symbol rounding cost of separate Shannon codes. Under a mismatched model \(Q\), expected length increases by
\(D(P^n\|Q^n)\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Probabilities \(1/2,1/4,1/4\) with lengths \(1,2,2\) give average 1.5 bits, equal to the entropy.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Move the short codeword to a quarter-probability symbol.

\begin{hint}
Weight the new lengths.
\end{hint}

\begin{solution}
Average length becomes \(1/4+2(3/4)=1.75\) bits. The unnecessary cost is 0.25 bit.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 5 on data compression and the Kraft inequality.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
