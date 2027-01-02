---
layout: note-detail
breadcrumb_child_label_en: "19. Channel coding theorem: converse"
breadcrumb_child_label_fr: "19. Théorème de codage de canal: réciproque"
breadcrumb_child_label_zh: "19. 信道编码定理：逆定理"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/channel-coding-achievability/"
note_next_url: "/notes/information-theory/strong-converses-error-exponents/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Apply a converse to a finite code.
{: .note-learning-goal}

The converse proves that capacity is not merely a random-coding artifact. No coding scheme can force reliable transmission above the single-letter capacity.

### Converse statement

\begin{theorem}\label{theorem-converse-statement}
For a discrete memoryless channel with capacity \(C\), any sequence of \((n,M_n)\) codes with average error \(P_e^{(n)}\to0\) must satisfy
\[
\limsup_{n\to\infty}\frac1n\log M_n\le C.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-converse-statement}
For uniform messages Fano gives \((1-P_e^{(n)})\log M_n\le I(M;Y^n)+\log2\). By the single-letter calculation in the next lemma the right side is at most \(nC+\log2\). Divide by \(n(1-P_e^{(n)})\), positive eventually, and take the upper limit.
\end{proof}

### Fano step

\begin{lemma}\label{lemma-fano-step}
If \(M\) is uniform on \(\{1,\ldots,M_n\}\), then reliable decoding implies
\[
\log M_n\le I(M;Y^n)+o(n).
\]
\end{lemma}

<span id="single-letterization"></span>

\begin{proof}\label{proof-1}
Fano gives \((1-P_e)\log M_n\le I(M;Y^n)+\log2\). Data processing and memorylessness give \(I(M;Y^n)\le H(Y^n)-H(Y^n\mid X^n)\le\sum_i [H(Y_i)-H(Y_i\mid X_i)]\le nC\). Thus \(\log M_n=O(n)\) since \(P_e\to0\). Inserting \(P_e\log M_n=o(n)\) back into Fano proves the lemma without assuming bounded rates.
\end{proof}

### Converse philosophy

\begin{remark}\label{remark-converse-philosophy}
Most impossibility proofs in information theory have this shape: reduce success to a lower bound on information, upper-bound that information by data processing and single-letter inequalities, and compare the two bounds.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Fano weak converse

\begin{theorem}\label{theorem-fano-weak-converse}
For any \((n,M)\) code on a DMC with average error \(P_e\),
\[
(1-P_e)\log M
\le I(M;Y^n)+\log2
\le nC+\log2.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Fano gives
\(H(M\mid Y^n)\le\log2+P_e\log M\). Since \(H(M)=\log M\),
\[
(1-P_e)\log M-\log2\le I(M;Y^n).
\]
Data processing gives
\(I(M;Y^n)\le I(X^n;Y^n)\). For a memoryless channel,
\[
I(X^n;Y^n)
\le\sum_{i=1}^nI(X_i;Y_i)\le nC,
\]
where the first inequality follows from the entropy chain rule and memorylessness.
\end{proof}

\begin{corollary}\label{corollary-fano-weak-converse}
If \(P_e^{(n)}\to0\), then
\[
\limsup\frac1n\log M_n\le C.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-fano-weak-converse}
The sum of the \(n\) single-use mutual informations is at most \(nC\) even when the inputs are dependent. Insert that bound into Fano, divide by \(n\), and use \(1-P_e^{(n)}\to1\). This bounds the upper limit of every reliable rate sequence.
\end{proof}

### Why this is only a weak converse

If rate \(R>C\), the Fano bound gives only
\[
\liminf P_e\ge1-C/R,
\]
not \(P_e\to1\). A strong converse needs a sharper argument controlling the entire information-density distribution rather than only its mean.

### Hypothesis-testing meta-converse

\begin{theorem}[Meta-converse]\label{theorem-meta-converse}
For any output reference law \(Q_{Y^n}\), every \((n,M,\epsilon)\) code satisfies
\[
M\le
\frac1{
\beta_{1-\epsilon}
(P_{X^nY^n},P_{X^n}Q_{Y^n})},
\]
where \(\beta_{1-\epsilon}(P,Q)\) is the minimum type-II error among tests with type-I acceptance probability at least \(1-\epsilon\), and \(P_{X^n}\) is the uniform distribution over codewords.
\end{theorem}

\begin{proof}\label{proof-3}
Use the decoder to test whether
\((X^n,Y^n)\) came from the true channel joint law or from independent codeword and reference output. Under the true joint law, correct decoding has probability at least \(1-\epsilon\). Under independence, for each output the decoder selects at most one of \(M\) equiprobable codewords, so test acceptance probability is at most \(1/M\). Neyman-Pearson optimality implies
\(\beta_{1-\epsilon}\le1/M\).
\end{proof}

### Verdú-Han information-spectrum converse

\begin{theorem}\label{theorem-verdu-han-information-spectrum-converse}
Every \((n,M,\epsilon)\) code satisfies, for every \(\gamma>0\),
\[
\epsilon\ge
P\{\imath_{X^n;Y^n}\le\log M-\gamma\}
-e^{-\gamma}.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Let \(D_m\) be the correct decoding region. On the indicated event the conditional output measure given the input is dominated by \(Me^{-\gamma}P_{Y^n}\). Integrate over \(D_m\) and any encoder randomization for that message, then average over messages. Since the regions are disjoint, success on this event is at most \(e^{-\gamma}\). The remaining mass of the event is error. For randomized decoding replace indicators by decoding probabilities summing to one.
\end{proof}

### Sphere-packing intuition

Each codeword induces a cloud of likely outputs. Reliable decoding requires these clouds to be nearly disjoint inside output space. Capacity compares the exponential output volume with the conditional noise volume:
\[
e^{nH(Y)}/e^{nH(Y\mid X)}=e^{nI(X;Y)}.
\]
The converse formalizes that no decoder can pack more reliable clouds than output space permits.

### Cost constraints

With per-codeword cost constraint
\(n^{-1}\sum_ic(x_i)\le\Gamma\), the converse single-letterizes to
\(nC(\Gamma)\) using concavity of cost-constrained capacity and the average of coordinate costs. An average-over-messages cost constraint can permit rare expensive codewords and requires matching conventions in the theorem.

### Feedback converse

\begin{theorem}\label{theorem-feedback-converse}
Causal noiseless feedback does not increase DMC capacity.
\end{theorem}

\begin{proof}\label{proof-5}
Even when \(X_i\) depends on
\(M,Y^{i-1}\),
\[
I(M;Y^n)
=\sum_iI(M;Y_i\mid Y^{i-1})
\le\sum_iI(X_i;Y_i\mid Y^{i-1})
\le\sum_iI(X_i;Y_i)\le nC.
\]
The first inequality uses the Markov relation
\(M,Y^{i-1}\to X_i\to Y_i\); conditioning and channel memorylessness yield the second. Apply Fano.
\end{proof}

### Converse as a model audit

A converse is only as relevant as its code and channel definitions. Average versus maximal error, deterministic versus stochastic encoders, feedback, shared randomness, input costs, and channel uncertainty can change the operational limit. These are theorem coordinates, not implementation details.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In eight uses of a channel of capacity one bit, at most eight bits of mutual information are available without feedback. For \(2^{12}\) messages Fano gives error at least \(1-9/12=1/4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Use \(2^{18}\) messages instead.

\begin{hint}
Keep the information budget fixed.
\end{hint}

\begin{solution}
The new bound is \(1-9/18=1/2\). Increasing the message set raises the lower bound.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 7 on channel capacity and coding.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
