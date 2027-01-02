---
layout: note-detail
breadcrumb_child_label_en: "11. Information spectrum"
breadcrumb_child_label_fr: "11. Spectre d'information"
breadcrumb_child_label_zh: "11. 信息谱"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/sanov-theorem-information-projections/"
note_next_url: "/notes/information-theory/prefix-codes-kraft-mcmillan/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Compute an information spectrum for a mixture.
{: .note-learning-goal}

Information spectrum methods keep the random information density instead of replacing it immediately by its expectation. This gives limit theorems beyond iid models.

### Information density

\begin{definition}\label{definition-information-density}
For a pair \((X,Y)\) with joint law \(P_{XY}\), the information density is
\[
i(X;Y)=\log\frac{P_{Y\mid X}(Y\mid X)}{P_Y(Y)}.
\]
For a sequence of pairs, the normalized information density is \(n^{-1}i(X^n;Y^n)\).
\end{definition}

### Spectral limits

\begin{definition}\label{definition-spectral-limits}
The spectral inf-mutual information rate is the largest \(a\) such that
\[
P\left\{\frac1n i(X^n;Y^n)<a\right\}\to0.
\]
The spectral sup version reverses the inequality. Similar definitions apply to entropy through \(-\log P_{X^n}(X^n)\).
\end{definition}

### Memoryless specialization

\begin{proposition}\label{proposition-memoryless-specialization}
For iid pairs \((X_i,Y_i)\), both spectral mutual information rates equal \(I(X;Y)\). For iid sources, both spectral entropy rates equal \(H(X)\).
\end{proposition}

<span id="proof-by-concentration"></span>

\begin{proof}
Assume finite absolute first moments of both log densities. The normalized mutual information density is the average of iid \(\log[p(X_i,Y_i)/(p_X(X_i)p_Y(Y_i))]\) and the normalized surprise averages \(-\log p_X(X_i)\). The strong law gives convergence to the respective expectations. For a sequence converging in probability to \(a\), the probabilities below \(a-\epsilon\) and above \(a+\epsilon\) both vanish for every \(\epsilon>0\), forcing both spectral limits to equal \(a\).
\end{proof}

<!-- rigorous-expansion-2026 -->

### Normalized information density

\begin{definition}\label{definition-normalized-information-density}
For arbitrary source laws
\(P_{X^n}\), define
\[
\imath_{X^n}(X^n)=-\log P_{X^n}(X^n).
\]
The spectral sup- and inf-entropy rates are
\[
\overline H(\mathbf X)=
p\text{-}\limsup_{n\to\infty}
\frac1n\imath_{X^n}(X^n),
\qquad
\underline H(\mathbf X)=
p\text{-}\liminf_{n\to\infty}
\frac1n\imath_{X^n}(X^n).
\]
\end{definition}

\begin{definition}\label{definition-normalized-information-density-2}
For random variables \(Z_n\),
\[
p\text{-}\limsup Z_n=
\inf\{\alpha:P(Z_n>\alpha)\to0\},
\]
and
\[
p\text{-}\liminf Z_n=
\sup\{\alpha:P(Z_n<\alpha)\to0\}.
\]
\end{definition}

For iid or stationary ergodic sources, the two rates coincide with Shannon entropy rate. Their separation measures failure of information stability.

### General fixed-length source coding

\begin{theorem}\label{theorem-general-fixed-length-source-coding}
For an arbitrary source sequence
\(\mathbf X=\{X^n\}\), the smallest asymptotically achievable fixed-length coding rate with vanishing error is
\[
R^*=\overline H(\mathbf X).
\]
\end{theorem}

\begin{proof}
For achievability, at rate
\(R>\overline H\), encode the set
\[
A_n=\{x^n:P_{X^n}(x^n)\ge e^{-nR}\}.
\]
It has at most \(e^{nR}\) elements and probability tending to one.
For the converse, any codebook \(C_n\) of size \(e^{nR}\) satisfies, for \(\gamma>0\),
\[
P(X^n\in C_n)
\le P\{\imath_{X^n}(X^n)\le n(R+\gamma)\}
+e^{-n\gamma},
\]
because strings outside the low-information set each have probability below \(e^{-n(R+\gamma)}\). If \(R<\overline H\), success cannot tend to one.
\end{proof}

### Spectral mutual-information rates

\begin{definition}\label{definition-spectral-mutual-information-rates}
For input-output pairs,
\[
\imath_{X^n;Y^n}=
\log\frac{\mathrm{d}P_{Y^n\mid X^n}}
{\mathrm{d}P_{Y^n}}(Y^n\mid X^n),
\]
and
\[
\underline I(\mathbf X;\mathbf Y)=
p\text{-}\liminf\frac1n\imath_{X^n;Y^n}.
\]
\end{definition}

### Verdú-Han channel formula

\begin{theorem}\label{theorem-verdu-han-channel-formula}
For a general channel sequence
\(W^n\), capacity under vanishing average error is
\[
C=\sup_{\mathbf X}\underline I(\mathbf X;\mathbf Y),
\]
where the supremum ranges over input-process sequences supported on the permitted input sets. Expected-cost constraints require separate care.
\end{theorem}

\begin{proof}
For any admissible input sequence and rate \(R\) strictly below the lower spectral rate, choose \(a>0\) with \(R+2a\) still below it. Draw \(M=\lceil e^{nR}\rceil\) independent codewords and accept a unique one whose information density exceeds \(n(R+a)\). The true pair fails this test with probability tending to zero. A false pair has product law, under which the exponential of information density has mean at most one. Thus its acceptance probability is at most \(e^{-n(R+a)}\). Summing over competitors gives a vanishing average and some deterministic code realizes at most that average.

Conversely choose the input law induced by a uniform message. On the set where \(\imath\le\log M-na\), its conditional output law is at most \(Me^{-na}\) times the marginal output law. Integrate over the correct decoding regions, sum over messages and divide by \(M\). Disjointness makes this contribution to success at most \(e^{-na}\). Hence the lower tail probability is at most \(P_e+e^{-na}\). For any rate below the limiting lower code rate choose \(a\) smaller than the gap. The tail vanishes, giving the spectral upper bound. These steps allow a prescribed admissible input set at each block length, with every sampled word in that set.
\end{proof}

### A nonergodic mixture source

\begin{example}\label{example-a-nonergodic-mixture-source}
First draw
\(J\in\{1,2\}\), then generate the entire sequence iid from \(P_J\). Conditional AEP gives
\[
-\frac1n\log P(X^n)\to H(P_J)
\]
in probability within each component. If \(H(P_1)<H(P_2)\), then
\[
\underline H=H(P_1),\qquad
\overline H=H(P_2).
\]
No single typical-set exponent carries nearly all probability for both components.
\end{example}

### Second-order information spectrum

\begin{definition}\label{definition-second-order-information-spectrum}
At first-order rate \(R\), second-order analysis studies quantiles of
\[
\frac{\imath_{X^n}(X^n)-nR}{\sqrt n}
\quad\text{or}\quad
\frac{\imath_{X^n;Y^n}-nR}{\sqrt n}.
\]
For iid models these often converge normally, producing dispersion terms; information-spectrum definitions remain valid when no central limit theorem holds.
\end{definition}

### Smooth entropies

One-shot source coding is governed by quantiles rather than expectations. Smooth max-entropy measures the logarithmic size of a high-probability set after discarding error mass; hypothesis-testing entropy and smooth min-entropy govern related compression, randomness extraction, and cryptographic tasks. Their iid limits recover Shannon quantities through the asymptotic equipartition property.

### Why expectation can be insufficient

Mutual information \(n^{-1}I(X^n;Y^n)\) is an average of information density. A small-probability region with enormous density can inflate the mean without supporting reliable communication for most messages. Operational coding theorems for arbitrary sources and channels therefore use probabilistic liminf and limsup rather than expected information alone.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A fair choice between the all-zero and all-one length-\(n\) strings gives self-information one bit on either outcome. Per-letter information tends to zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Use uniform choice among \(2^{\lfloor n/2\rfloor}\) strings instead.

\begin{hint}
Take the negative logarithm of one mass.
\end{hint}

\begin{solution}
Each mass is \(2^{-\lfloor n/2\rfloor}\). The normalized information converges deterministically to half a bit.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Han, *Information-Spectrum Methods in Information Theory*, opening chapter on general sources and fixed-length coding.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
