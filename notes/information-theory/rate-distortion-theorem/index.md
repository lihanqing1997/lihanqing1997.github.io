---
layout: note-detail
breadcrumb_child_label_en: "24. Rate-distortion theorem"
breadcrumb_child_label_fr: "24. Théorème taux-distorsion"
breadcrumb_child_label_zh: "24. 率失真定理"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/rate-distortion-function/"
note_next_url: "/notes/information-theory/variational-characterization-rate-distortion/"
note_kind: chapter
note_chapter: 24
---
{% capture lesson %}

**Learning goal.** Read the distortion budget from a block.
{: .note-learning-goal}

The rate-distortion theorem gives the operational meaning of (R(D)): it is the sharp asymptotic compression rate under average distortion constraint.

### Lossy block code

\begin{definition}\label{definition-lossy-block-code}
An \((n,M,D)\) lossy code maps \(X^n\) to one of \(M\) codewords in \(\widehat{\mathcal X}^n\) such that
\[
\frac1n\mathbb E\sum_{i=1}^n d(X_i,\widehat X_i)\le D.
\]
\end{definition}

### Rate-distortion theorem

\begin{theorem}\label{theorem-rate-distortion-theorem}
For an iid finite-alphabet source with bounded distortion on a finite reproduction alphabet and a feasible mean distortion target, rates \(R>R(D)\) are achievable at distortion \(D\), and rates \(R<R(D)\) are not achievable.
\end{theorem}

<span id="achievability-by-covering"></span>

\begin{proof}\label{proof-1}
Take finite alphabets, bounded distortion and an iid test pair with mean distortion at most \(D\) and information \(I<R\). Fix \(a>0\) with \(I+2a<R\). By the law of large numbers the event that average distortion is at most \(D+a\) and information density at most \(n(I+a)\) has joint probability tending to one. Except on a set of source probability tending to zero, its conditional probability given the source word is at least one half by Markov applied to the failure probability.

For each such word the independent reproduction marginal assigns its acceptable set mass at least \(e^{-n(I+a)}/2\) by the density-ratio bound. Drawing \(\lceil e^{nR}\rceil\) words independently misses it with probability at most \(\exp(-e^{n(R-I-a)}/2)\). On failure pay at most the distortion bound. Some deterministic code attains at most the ensemble mean. Let \(a\downarrow0\). For the reverse inequality use the counting and chain-rule argument immediately below.
\end{proof}

### Converse by single-letterization

\begin{proof}\label{proof-2}
For any code, let \(J\) be the message. Then \(\log M\ge I(X^n;J)\ge I(X^n;\widehat X^n)\). Independence gives \(H(X^n)=\sum_i H(X_i)\), while conditioning reduces each term of \(H(X^n\mid\widehat X^n)\) to at most \(H(X_i\mid\widehat X_i)\). Thus \(I(X^n;\widehat X^n)\ge\sum_i I(X_i;\widehat X_i)\ge\sum_i R(D_i)\ge nR(\sum_i D_i/n)\) by convexity, where \(D_i\) is the mean distortion at coordinate \(i\). Compactness of the finite channel simplex and continuity of information imply lower semicontinuity at the target by taking a convergent subsequence of optimizers. The rate is therefore at least \(R(D)\).
\end{proof}

<!-- rigorous-expansion-2026 -->

### Lossy block codes

\begin{definition}\label{definition-lossy-block-codes}
An \((n,M,D)\) lossy source code has encoder
\(f_n(X^n)\in\{1,\ldots,M\}\), decoder reconstruction
\(\widehat X^n\), and average per-letter distortion
\[
d_n(X^n,\widehat X^n)=
\frac1n\sum_{i=1}^nd(X_i,\widehat X_i).
\]
\end{definition}

### Achievability by random covering

\begin{theorem}\label{theorem-achievability-by-random-covering}
For an iid finite-alphabet source, every
\(R>R(D)\) is achievable with excess-distortion probability
\[
P\{d_n(X^n,\widehat X^n)>D+\varepsilon\}\to0.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Choose a test channel
\(P_{\widehat X\mid X}\) with distortion below \(D+\varepsilon/2\) and information \(I(X;\widehat X)<R\). Generate
\(M=e^{nR}\) reconstruction codewords independently from
\(P_{\widehat X}^n\). For a typical source sequence, each random reconstruction is jointly typical with probability approximately
\(e^{-nI(X;\widehat X)}\). The probability that none is jointly typical is bounded by
\[
\{1-e^{-n(I+\delta)}\}^{e^{nR}}
\le\exp\{-e^{n(R-I-\delta)}\}\to0.
\]
Joint typicality makes empirical distortion close to its expectation. Average over codebooks and select a deterministic one.
\end{proof}

### From block distortion to a rate lower bound {#converse-by-single-letterization-1}

\begin{theorem}\label{theorem-converse-by-single-letterization}
Every code with expected distortion at most \(D\) satisfies
\[
\frac1n\log M\ge R(D).
\]
\end{theorem}

\begin{proof}\label{proof-4}
\[
\log M\ge H(f_n(X^n))\ge I(X^n;\widehat X^n).
\]
Because the source is iid,
\[
I(X^n;\widehat X^n)
=H(X^n)-H(X^n\mid\widehat X^n)
\ge\sum_{i=1}^n\{H(X_i)-H(X_i\mid\widehat X_i)\}
=\sum_iI(X_i;\widehat X_i).
\]
Each term is at least \(R(D_i)\), where
\(D_i=\mathbb Ed(X_i,\widehat X_i)\). Convexity and Jensen give
\[
\frac1n\sum_iR(D_i)\ge
R\left(\frac1n\sum_iD_i\right)\ge R(D).
\]
\end{proof}

### Excess-distortion converse

If rate is below \(R(D)\), excess-distortion probability tends to one under regular finite-alphabet conditions: this is the strong converse. A type-covering proof shows that each reconstruction \(y^n\) covers only an exponentially small fraction of source sequences within distortion \(D\), and \(e^{nR}\) codewords cannot cover the typical source set when \(R<R(D)\).

### Type-covering lemma

\begin{theorem}\label{theorem-type-covering-lemma}
For fixed finite alphabets, finite distortion table and a feasible target for a source type \(Q_X\), there exists a codebook covering every sequence in \(T_{Q_X}\) within distortion \(D\) with size
\[
\exp\{nR(Q_X,D)+O(\log n)\},
\]
where
\[
R(Q_X,D)=
\min_{V_{\widehat X\mid X}:Q_XVd\le D}
I_{Q_XV}(X;\widehat X).
\]
\end{theorem}

\begin{proof}\label{proof-5}
Take an optimal test channel. In each input row round all expected counts down and assign the remaining letters to a least-distortion reproduction in that row. The resulting conditional type has no greater distortion and joint probabilities differ by \(O(1/n)\) in total. The finite entropy formula changes by \(O(\log n/n)\) since \(-u\log u\) has this modulus at scale \(1/n\).

For a fixed source word a random reproduction drawn uniformly from the induced marginal type has probability at least \(e^{-nI}/(n+1)^c\) of that joint type, by dividing the conditional type lower bound by the marginal type upper bound. Write this lower bound as \(p\). With \(\lceil(n\log|\mathcal X|+1)/p\rceil\) independent choices each word is missed with probability at most \(e^{-1}|\mathcal X|^{-n}\). The union bound leaves positive probability of covering every word. Taking logs gives the claimed overhead.
\end{proof}

### d-tilted information

\begin{definition}\label{definition-d-tilted-information}
If \(\lambda^*=-R'(D)>0\) and
\(P_{\widehat X}^*\) is optimal, the d-tilted information is
\[
\jmath_X(x,D)=
-\log\mathbb E_{\widehat X^*}
\exp\{\lambda^*(D-d(x,\widehat X^*))\}.
\]
It satisfies \(\mathbb E\jmath_X(X,D)=R(D)\).
\end{definition}

### Second-order rate-distortion

\begin{theorem}\label{theorem-second-order-rate-distortion}
For a finite iid source, bounded separable distortion on finite alphabets, unique achieving test channel, interior differentiable target strictly below the best constant-reproduction distortion and fixed \(0<\epsilon<1\), the minimum code size with excess-distortion probability at most \(\epsilon\) obeys
\[
\log M_n^*(D,\epsilon)
=
nR(D)+\sqrt{nV(D)}\,
\Phi^{-1}(1-\epsilon)+O(\log n),
\]
where
\[
V(D)=\operatorname{Var}\{\jmath_X(X,D)\}.
\]
\end{theorem}

\begin{proof}[Application of the external compression theorem.]\label{proof-of-theorem-second-order-rate-distortion}
The external estimate is [Kostina and Verdú, Theorem 12 and Section IV-B](https://arxiv.org/pdf/1102.3944). The iid law and averaged single-letter distortion meet its memoryless and separability assumptions. Finite bounded distortion gives the ninth moment under the product with the optimal reproduction law. The interior target and unique optimizer specify the tilted information and its variance. The theorem controls the per-letter rate with remainder \(O(\log n/n)\). Multiply by \(n\) and substitute \(Q^{-1}(\epsilon)=\Phi^{-1}(1-\epsilon)\) for the inverse normal upper tail.
\end{proof}

Rate-distortion dispersion is the lossy analogue of varentropy and channel dispersion.

### Average versus excess distortion

An expected-distortion constraint permits rare catastrophic reconstructions if compensated elsewhere. An excess-distortion criterion controls a quantile. They share the same first-order \(R(D)\) for regular memoryless sources but differ at finite blocklength and for heavy-tailed or nonergodic sources.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Three errors in twelve binary positions give normalized Hamming distortion \(1/4\). A four-word reproduction code has rate \(2/12=1/6\) bit per position.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does one successful block establish expected distortion at most \(1/4\)?

\begin{hint}
Construct another possible block.
\end{hint}

\begin{solution}
If two equally probable blocks incur errors 3 and 9, their expected fraction is \(6/12=1/2\). A single realization cannot bound the expectation.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 10 on rate distortion theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
