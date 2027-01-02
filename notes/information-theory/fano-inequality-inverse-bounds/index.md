---
layout: note-detail
breadcrumb_child_label_en: "5. Fano inequality and inverse information bounds"
breadcrumb_child_label_fr: "5. Inégalité de Fano et bornes inverses d'information"
breadcrumb_child_label_zh: "5. Fano 不等式与反向信息界"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/data-processing-sufficiency/"
note_next_url: "/notes/information-theory/variational-formulas-information/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Invert a testing bound.
{: .note-learning-goal}

Fano inequality converts small information into unavoidable error. It is one of the main converse tools connecting information theory with statistical lower bounds.

### Decoding error

\begin{definition}\label{definition-decoding-error}
Let \(M\) be uniform on \(\{1,\ldots,N\}\), let \(Y\) be an observation, and let \(\widehat M=\widehat M(Y)\). The probability of error is \(P_e=P(\widehat M\ne M)\).
\end{definition}

### Fano inequality

\begin{theorem}\label{theorem-fano-inequality}
For every decoder,
\[
H(M\mid Y)\le h_2(P_e)+P_e\log(N-1),
\]
where \(h_2(u)=-u\log u-(1-u)\log(1-u)\). Consequently,
\[
P_e\ge 1-\frac{I(M;Y)+1}{\log N}
\]
when logarithms are base two. With natural logarithms, replace \(1\) by \(\log 2\).
\end{theorem}

<span id="proof-by-error-indicator"></span>

\begin{proof}\label{proof-1}
Let \(E=\mathbf 1\{M\ne\widehat M\}\). Since \(E\) is determined by \((M,Y)\),
\[
H(M\mid Y)=H(E,M\mid Y)-H(E\mid M,Y)\le H(E)+H(M\mid E,Y).
\]
On \(E=0\), \(M\) is determined by \(Y\). On \(E=1\), at most \(N-1\) values remain. This gives the displayed bound.

On failure the decoded value is excluded from the possible true labels, leaving at most \(N-1\) choices. For \(N\ge2\) insert \(H(M\mid Y)=\log N-I(M;Y)\), use \(h_2(P_e)\le\log2\) and \(\log(N-1)\le\log N\), and divide by \(\log N\).
\end{proof}

### Statistical lower bounds

\begin{remark}\label{remark-statistical-lower-bounds}
In minimax estimation one chooses a separated finite packing of parameters, places a uniform prior on it, and applies Fano to the induced testing problem. The resulting lower bound is controlled by mutual information or average KL divergence.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Fano's inequality

\begin{theorem}\label{theorem-fano-s-inequality}
Let \(V\) take values in an \(M\)-point set and let \(\widehat V=\widehat V(X)\). If
\(P_e=P(\widehat V\ne V)\), then
\[
H(V\mid X)\le h_2(P_e)+P_e\log(M-1).
\]
If \(V\) is uniform,
\[
P_e\ge1-\frac{I(V;X)+\log2}{\log M}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Let
\(E=\mathbf1\{\widehat V\ne V\}\). Because \(E\) is determined by
\((V,X)\),
\[
H(V\mid X)=H(E,V\mid X)-H(E\mid V,X)
=H(E\mid X)+H(V\mid E,X).
\]
The first term is at most \(h_2(P_e)\). If \(E=0\), \(V\) is known; if \(E=1\), at most \(M-1\) values remain, giving the first display. For uniform \(V\),
\(H(V\mid X)=\log M-I(V;X)\), use
\(h_2(P_e)\le\log2\) and
\(\log(M-1)\le\log M\), then rearrange.
\end{proof}

### Nonuniform Fano inequality

\begin{corollary}\label{corollary-nonuniform-fano-inequality}
For arbitrary \(V\),
\[
P_e\ge
\frac{H(V)-I(V;X)-\log2}{\log(M-1)}.
\]
The bound is useful only when the prior entropy is large; cardinality alone can be misleading for concentrated priors.
\end{corollary}

\begin{proof}\label{proof-of-corollary-nonuniform-fano-inequality}
For \(M>2\), condition on the error indicator. Its entropy is at most \(\log2\). On success \(V\) is determined and on error there are at most \(M-1\) choices. Thus \(H(V)-I(V;X)\le\log2+P_e\log(M-1)\), with no use of uniformity. Divide by the positive logarithm. For two labels retain the binary entropy term instead.
\end{proof}

### Metric estimation reduction

\begin{theorem}\label{theorem-metric-estimation-reduction}
Let
\(\theta_1,\ldots,\theta_M\) be \(2\delta\)-separated under metric \(d\), let \(V\) be uniform, and draw \(X\sim P_{\theta_V}\). Then every estimator satisfies
\[
\sup_jP_{\theta_j}\{d(\widehat\theta,\theta_j)\ge\delta\}
\ge1-\frac{I(V;X)+\log2}{\log M}.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Decode
\(\widehat V\) as the nearest packing point to \(\widehat\theta\). If
\(d(\widehat\theta,\theta_V)<\delta\), separation makes the nearest point uniquely \(V\). Thus decoding error is contained in the estimation-error event. Apply Fano and note that worst-case error dominates average error.
\end{proof}

### Bounding the information by pairwise KL

\begin{proposition}\label{proposition-bounding-the-information-by-pairwise-kl}
If
\(\overline P=M^{-1}\sum_jP_j\), then
\[
I(V;X)=\frac1M\sum_jD(P_j\|\overline P)
\le\frac1{M^2}\sum_{j,k}D(P_j\|P_k).
\]
\end{proposition}

\begin{proof}\label{proof-4}
The equality is the expected posterior-change representation. Convexity of \(D(P_j\|\cdot)\) in its second argument gives
\[
D(P_j\|\overline P)
\le\frac1M\sum_kD(P_j\|P_k).
\]
Average over \(j\).
\end{proof}

### A reference-distribution bound

\begin{proposition}\label{proposition-a-reference-distribution-bound}
For any reference law \(Q\),
\[
I(V;X)\le\frac1M\sum_jD(P_j\|Q).
\]
\end{proposition}

\begin{proof}\label{proof-5}
The mixture \(\overline P\) minimizes
\(\frac1M\sum_jD(P_j\|Q)\) over \(Q\), because
\[
\frac1M\sum_jD(P_j\|Q)
=
I(V;X)+D(\overline P\|Q).
\]
\end{proof}

### List decoding

\begin{theorem}\label{theorem-list-decoding}
If a decoder outputs a list
\(\mathcal L(X)\) of at most \(L\) candidates and
\(P_e=P\{V\notin\mathcal L(X)\}\), then
\[
H(V\mid X)
\le h_2(P_e)+(1-P_e)\log L+
P_e\log M.
\]
\end{theorem}

\begin{proof}\label{proof-6}
Let \(E\) indicate whether \(V\) is outside the list. Given \(E=0,X\), there are at most \(L\) possibilities; given \(E=1,X\), at most \(M\). Decompose conditional entropy through \(E\) as in the ordinary Fano proof.
\end{proof}

### When Fano is weak

Fano is effective for large finite packings whose pairwise distributions are hard to distinguish. It can be weak for two-point problems, very small error probabilities, or losses not naturally reduced to exact decoding. Le Cam's method, Assouad's lemma, hypothesis-testing divergences, or rate-distortion versions of Fano may then be sharper.

### Rate-distortion Fano principle

\begin{proposition}\label{proposition-rate-distortion-fano-principle}
Let \(V\sim\pi\) and let
\(\widehat V\) satisfy
\(\mathbb E d(V,\widehat V)\le D\). By the definition of the rate-distortion function,
\[
I(V;\widehat V)\ge R_\pi(D).
\]
Since \(V\to X\to\widehat V\),
\[
I(V;X)\ge R_\pi(D).
\]
Therefore any \(D\) with \(R_\pi(D)>I(V;X)\) is unattainable.
\end{proposition}

\begin{proof}\label{proof-of-proposition-rate-distortion-fano-principle}
The actual conditional law of the reconstruction given \(V\) is feasible in the infimum defining \(R_\pi(D)\), so its information is at least the infimum. The Markov condition gives \(I(V;X)=I(V;\widehat V)+I(V;X\mid\widehat V)\) by the chain rule, proving the second inequality.
\end{proof}

This form replaces a packing reduction by the exact information required to reproduce the parameter within average distortion \(D\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For 16 equiprobable labels and one bit of information, the crude Fano bound gives error at least \(1-(1+1)/4=1/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How many bits are necessary for error at most \(1/4\) under this bound?

\begin{hint}
Rearrange the inequality.
\end{hint}

\begin{solution}
The lower bound must be at most \(1/4\), so \(I+1\ge3\). At least two bits are necessary by this bound.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 2 on entropy, divergence, mutual information and testing bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
