---
layout: note-detail
breadcrumb_child_label_en: "26. Source-channel separation"
breadcrumb_child_label_fr: "26. Séparation source-canal"
breadcrumb_child_label_zh: "26. 信源-信道分离"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/variational-characterization-rate-distortion/"
note_next_url: "/notes/information-theory/entropy-power-inequality/"
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

**Learning goal.** Check the source-channel rate inequality.
{: .note-learning-goal}

Separation theorems say that source representation and channel transmission can be optimized separately under the classical iid assumptions.

### Lossless separation

\begin{theorem}\label{theorem-lossless-separation}
For an iid source with entropy \(H(X)\) and a discrete memoryless channel of capacity \(C\), reliable transmission is possible if \(H(X)<C\) and impossible if \(H(X)>C\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-lossless-separation}
With one channel use per symbol, choose an intermediate rate between entropy and capacity. Source coding gives vanishing block error and channel coding gives vanishing maximal error after removing the worst half of a slightly higher rate code. A union bound suffices. Conversely Fano bounds residual source block entropy by \(\log2+P_e n\log|\mathcal S|=o(n)\) on a finite alphabet. Data processing bounds transmitted information by \(nC\). Divide \(nH(S)\le nC+o(n)\) by \(n\).
\end{proof}

### Lossy separation

\begin{theorem}\label{theorem-lossy-separation}
For distortion level \(D\), lossy communication is possible when \(R(D)<C\) and impossible when \(R(D)>C\), under the standard memoryless source and channel assumptions.
\end{theorem}

<span id="proof-by-concatenation-and-converse"></span>

\begin{proof}\label{proof-1}
Take \(k=n\) in the separation proof below. For bounded distortion a maximal channel error \(\epsilon_n\) adds at most \(d_{\max}\epsilon_n\) to the source coding distortion, and expurgation makes this vanish. Conversely data processing and the two single-letter bounds give \(nR(D_n)\le nC\) for achieved mean distortion \(D_n\). Lower semicontinuity gives \(R(D)\le C\) in the limit.
\end{proof}

### Scope of the theorem

\begin{remark}\label{remark-scope-of-the-theorem}
Separation is a theorem with assumptions, not a universal design law. Dependence, delay constraints, multi-terminal settings, or semantic constraints can break the clean source/channel split.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Separated architecture

A separated system first compresses the source to a bitstream near its rate-distortion limit, then protects those bits with a channel code near channel capacity. The theorem says that, for memoryless point-to-point asymptotics and compatible criteria, this modular architecture loses no first-order performance.

### Separation theorem

\begin{theorem}\label{theorem-separation-theorem}
Let a memoryless source produce \(k\) symbols and a DMC be used \(n\) times. Put
\(\rho=k/n\) source symbols per channel use. Distortion \(D\) is achievable if
\[
\rho R(D)<C.
\]
Conversely, every achievable \(D\) must satisfy
\[
\rho R(D)\le C.
\]
\end{theorem}

<span id="achievability"></span>

\begin{proof}\label{proof-2}
Choose rates
\[
R(D)<R_s<R_c/\rho<C/\rho.
\]
A rate-distortion code compresses \(k\) source symbols into about
\(e^{kR_s}\) indices with distortion at most \(D+\varepsilon\). This index set requires channel rate
\(kR_s/n=\rho R_s<C\), so a channel code transmits it with vanishing error. On successful channel decoding, source distortion is controlled by the source code; the rare channel error contributes negligibly for bounded distortion or under suitable moment control.

The source indices need not be equiprobable. Use a channel code at the intermediate rate \(R_c\) and discard the half with largest conditional errors. Markov bounds the remaining maximal error by twice the original average. The strict rate gap absorbs the lost factor two. For the converse in the next section take the actual achieved distortion first, then pass to the limit by lower semicontinuity.
\end{proof}

### Converse

\begin{proof}\label{proof-3}
Let \(\widehat S^k\) be the final reconstruction. Rate-distortion converse gives
\[
kR(D)\le I(S^k;\widehat S^k).
\]
The communication chain
\(S^k\to X^n\to Y^n\to\widehat S^k\) and data processing give
\[
I(S^k;\widehat S^k)\le I(X^n;Y^n)\le nC.
\]
Divide by \(n\) to obtain \(\rho R(D)\le C\).
\end{proof}

### Comparing source entropy with channel capacity {#lossless-separation-1}

\begin{corollary}\label{corollary-lossless-separation}
Under Hamming distortion \(R(0)=H(S)\). Reliable lossless transmission is possible for \(\rho H(S)<C\) and impossible for \(\rho H(S)>C\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-lossless-separation}
At zero Hamming distortion a reconstruction equals the source almost surely. Therefore its information equals source entropy and identity reproduction attains that value. Applying the block-error proof at ratio \(k/n\) multiplies source entropy by \(\rho\). For example a uniform bit through a noiseless binary channel at ratio one is transmitted exactly at equality. The strict first-order bounds alone do not settle the boundary.
\end{proof}

### Bandwidth mismatch

If there are \(\kappa\) channel uses per source symbol, then
\(\rho=1/\kappa\) and the condition becomes
\[
R(D)<\kappa C.
\]
For a Gaussian source and AWGN channel this yields
\[
D\ge\sigma_S^2
\left(1+\frac PN\right)^{-\kappa}.
\]

### Why interfaces matter

Separation permits independently designed source and channel modules because the compressed bits are asymptotically almost uniform and the channel code only needs their rate. The theorem does not say finite-blocklength latency, complexity, or error propagation are unaffected by modular design.

### Second-order mismatch

At finite blocklength, source dispersion and channel dispersion combine through error allocation. Separately optimizing each module at an arbitrary split of total error can be suboptimal relative to joint source-channel coding, even though first-order thresholds agree.

### When separation can fail

- multiuser networks with correlated sources and interference;
- strict delay or zero-delay constraints;
- channels with unknown states where source side information interacts with state;
- semantic or task losses not represented by a separable single-letter distortion;
- finite-blocklength systems where modular overhead is substantial;
- networks requiring coordination rather than point-to-point reproduction.

### Uncoded Gaussian transmission

\begin{example}\label{example-uncoded-gaussian-transmission}
With one channel use per sample, send
\(X_c=\sqrt{P/\sigma_S^2}\,S\) over AWGN and estimate linearly. The resulting distortion is
\[
D=\frac{\sigma_S^2}{1+P/N},
\]
exactly the separation limit for \(\kappa=1\). This exceptional equality reflects matching Gaussian and quadratic structures; uncoded transmission is not generally optimal.
\end{example}

### Joint source-channel error exponents

Below the separation threshold, the best end-to-end excess-distortion exponent need not equal the minimum of independently optimized source and channel exponents. Joint codes can balance atypical source blocks against channel noise more efficiently. First-order separation and exponent-level separation are different theorems.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A source of entropy 1.2 bits per symbol and channel capacity 0.8 bits per use require more than 1.5 uses per symbol for a strict separation margin.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Are three uses for two symbols sufficient by the strict inequality?

\begin{hint}
Compare total budgets.
\end{hint}

\begin{solution}
The two sides both equal 2.4 bits. Equality gives no strict slack, so this sufficient criterion alone cannot decide the boundary.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapters 7 and 10 on channel coding and rate distortion.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
