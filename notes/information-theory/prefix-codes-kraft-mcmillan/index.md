---
layout: note-detail
breadcrumb_child_label_en: "12. Prefix codes and Kraft-McMillan inequality"
breadcrumb_child_label_fr: "12. Codes préfixes et inégalité de Kraft-McMillan"
breadcrumb_child_label_zh: "12. 前缀码与 Kraft-McMillan 不等式"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/information-spectrum/"
note_next_url: "/notes/information-theory/lossless-source-coding-theorem/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Test a prefix-code proposal.
{: .note-learning-goal}

Lossless coding begins with a purely combinatorial constraint: codeword lengths cannot be arbitrary if unique decoding is required.

### Prefix code

\begin{definition}\label{definition-prefix-code}
A binary code \(c:\mathcal X\to\{0,1\}^*\) is prefix-free if no codeword is a prefix of another. Its length function is \(\ell(x)=|c(x)|\).
\end{definition}

### Kraft-McMillan inequality

\begin{theorem}\label{theorem-kraft-mcmillan-inequality}
A set of integer lengths \(\{\ell(x):x\in\mathcal X\}\) is realized by a binary prefix code only if
\[
\sum_{x\in\mathcal X}2^{-\ell(x)}\le1.
\]
Conversely, every integer length sequence satisfying this inequality can be realized by a prefix code.
\end{theorem}

<span id="proof-by-binary-trees"></span>

\begin{proof}\label{proof-1}
A prefix code corresponds to leaves in the infinite binary tree. A leaf at depth \(\ell\) occupies fraction \(2^{-\ell}\) of the boundary. Prefix-freeness makes these boundary cylinders disjoint, giving the inequality. The converse constructs leaves greedily in lexicographic order whenever the remaining Kraft mass permits it.

More precisely sort by nondecreasing length. At depth \(m\) each previously chosen word of length \(\ell\) excludes exactly \(2^{m-\ell}\) children or descendants, with disjoint exclusions. Kraft including the current request leaves at least one node free. Choose it and repeat. Nondecreasing lengths prevent choosing an ancestor of any earlier word.
\end{proof}

### Expected length lower bound

\begin{corollary}\label{corollary-expected-length-lower-bound}
For any prefix code for \(X\),
\[
\mathbb E\ell(X)\ge H_2(X),
\]
where \(H_2\) is entropy in bits. The proof compares \(P(x)\) to the distribution proportional to \(2^{-\ell(x)}\) and uses nonnegativity of relative entropy.
\end{corollary}

\begin{proof}\label{proof-of-corollary-expected-length-lower-bound}
Put \(K=\sum_x2^{-\ell(x)}\le1\) and \(q(x)=2^{-\ell(x)}/K\). Expanding the divergence in bits gives \(E\ell=H_2(P)+D_2(P\|q)-\log_2 K\). Both correction terms are nonnegative, yielding the claimed lower bound.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Uniquely decodable and prefix codes

\begin{definition}\label{definition-uniquely-decodable-and-prefix-codes}
A \(D\)-ary code maps each source symbol \(x\) to a finite string over an alphabet of size \(D\). It is prefix-free if no codeword is a prefix of another. It is uniquely decodable if every concatenation of codewords has a unique parsing.
\end{definition}

Every prefix code is instantaneously decodable and hence uniquely decodable. The converse is false, but both classes obey the same length constraint.

### Kraft inequality

\begin{theorem}\label{theorem-kraft-inequality}
If codeword lengths
\(\ell_1,\ldots,\ell_m\) come from a \(D\)-ary prefix code, then
\[
\sum_{i=1}^mD^{-\ell_i}\le1.
\]
Conversely, every finite integer length sequence satisfying this inequality is realized by a prefix code.
\end{theorem}

\begin{proof}\label{proof-2}
Represent strings as nodes in a full
\(D\)-ary tree. A codeword at depth \(\ell_i\) owns a subtree containing
\(D^{L-\ell_i}\) leaves at common depth \(L\ge\max_i\ell_i\). Prefix-freeness makes these leaf sets disjoint, so
\(\sum_iD^{L-\ell_i}\le D^L\), proving necessity.
For sufficiency, order lengths increasingly and assign each codeword the lexicographically first available tree node at its depth. The Kraft sum guarantees that earlier subtrees never exhaust all nodes at the next required depth.
\end{proof}

### McMillan inequality

\begin{theorem}\label{theorem-mcmillan-inequality}
The same Kraft inequality holds for every uniquely decodable \(D\)-ary code.
\end{theorem}

\begin{proof}\label{proof-3}
Let
\(K=\sum_iD^{-\ell_i}\). For concatenations of \(n\) codewords,
\[
K^n=\sum_{i_1,\ldots,i_n}D^{-(\ell_{i_1}+\cdots+\ell_{i_n})}.
\]
Unique decodability implies that at any total length \(r\), at most \(D^r\) concatenations occur. Since total lengths range from \(n\ell_{\min}\) to \(n\ell_{\max}\),
\[
K^n\le n(\ell_{\max}-\ell_{\min})+1.
\]
Taking \(n\)th roots and letting \(n\to\infty\) yields \(K\le1\).
\end{proof}

### Shannon lengths

\begin{proposition}\label{proposition-shannon-lengths}
For source law \(P\), choose
\[
\ell(x)=\left\lceil-\log_D P(x)\right\rceil.
\]
These lengths satisfy Kraft and have expected length
\[
H_D(X)\le\mathbb E\ell(X)<H_D(X)+1,
\]
where \(H_D\) uses logarithm base \(D\).
\end{proposition}

\begin{proof}\label{proof-4}
\(D^{-\ell(x)}\le P(x)\), so Kraft holds. Also
\(-\log_DP(x)\le\ell(x)<-\log_DP(x)+1\); average.
\end{proof}

### Entropy lower bound on expected length

\begin{theorem}\label{theorem-entropy-lower-bound-on-expected-length}
Every uniquely decodable \(D\)-ary code satisfies
\[
\mathbb E\ell(X)\ge H_D(X).
\]
\end{theorem}

\begin{proof}\label{proof-5}
Let
\(K=\sum_xD^{-\ell(x)}\le1\) and define
\(q(x)=D^{-\ell(x)}/K\). Then
\[
D(P\|q)=
-H_D(P)+\mathbb E\ell(X)+\log_DK\ge0.
\]
Hence
\(\mathbb E\ell\ge H_D(P)-\log_DK\ge H_D(P)\).
\end{proof}

### Huffman coding

\begin{theorem}\label{theorem-huffman-coding}
Huffman's algorithm repeatedly merges the two least probable symbols and produces a binary prefix code with minimum expected length among all binary prefix codes.
\end{theorem}

\begin{proof}\label{proof-6}
For a finite alphabet take an optimal full binary tree. Contracting any unary node cannot increase the cost, so restricting to full trees loses nothing and there are finitely many shapes. A deepest leaf has a sibling leaf. Swapping a smaller probability at a shallower depth with a larger one deeper decreases cost by the probability difference times the depth difference.

Thus we can arrange the two least likely symbols as these deepest siblings without increasing cost. Merging them reduces expected length by exactly their total probability. If the reduced tree were suboptimal, expanding a better one would improve the original. Induct on alphabet size from a single empty word. Ties preserve the exchange inequality.
\end{proof}

### Dyadic distributions and exact equality

\begin{corollary}\label{corollary-dyadic-distributions-and-exact-equality}
Expected length equals entropy exactly when
\(P(x)=D^{-\ell(x)}\) for integer lengths satisfying Kraft with equality. Such distributions are \(D\)-adic.
\end{corollary}

\begin{proof}\label{proof-of-corollary-dyadic-distributions-and-exact-equality}
Replace two by the code alphabet size \(D\ge2\) in the redundancy identity above. Equality forces both \(-\log_D K=0\) and \(D_D(P\|q)=0\), hence \(K=1\) and \(P(x)=D^{-\ell(x)}\). Conversely these equations make both terms vanish.
\end{proof}

### Block coding reduces integer overhead

\begin{proposition}\label{proposition-block-coding-reduces-integer-overhead}
Applying Shannon coding to iid blocks \(X^n\) gives
\[
H_D(X)\le\frac1n\mathbb E\ell(X^n)
<H_D(X)+\frac1n.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-block-coding-reduces-integer-overhead}
On the positive support take \(\ell(x^n)=\lceil-\log_D P^n(x^n)\rceil\). Kraft holds since \(D^{-\ell(x^n)}\le P^n(x^n)\). The ceiling adds less than one to each ideal length, whose expectation is \(nH_D(X)\) by independence. Apply the prefix lower bound and divide by \(n\).
\end{proof}

Integer code lengths impose less than one symbol of overhead per block, so their per-source-symbol cost vanishes as block length grows.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Lengths \(1,2,2\) have Kraft sum one. The words 0, 10 and 11 realize them.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can a fourth binary word of length four be added without changing the lengths?

\begin{hint}
Update the Kraft sum.
\end{hint}

\begin{solution}
It becomes \(1+1/16>1\), violating the necessary inequality even for a redesigned prefix code.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 5 on data compression and the Kraft inequality.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
