---
layout: note-detail
breadcrumb_child_label_en: "16. Kolmogorov complexity and algorithmic information"
breadcrumb_child_label_fr: "16. Complexité de Kolmogorov et information algorithmique"
breadcrumb_child_label_zh: "16. 柯尔莫哥洛夫复杂度与算法信息"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/universal-source-coding-minimax-redundancy/"
note_next_url: "/notes/information-theory/channels-stochastic-kernels-capacity/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Distinguish a counting bound from a computable complexity estimate.
{: .note-learning-goal}

Entropy describes average description length under a distribution. Kolmogorov complexity asks for the shortest effective description of an individual string.

### Prefix complexity

\begin{definition}\label{definition-prefix-complexity}
Fix a universal prefix Turing machine \(U\). The prefix Kolmogorov complexity of a binary string \(x\) is
\[
K(x)=\min\{|p|:U(p)=x\}.
\]
Changing the universal machine changes \(K\) by at most an additive constant.
\end{definition}

### Incompressibility counting

\begin{proposition}\label{proposition-incompressibility-counting}
Among binary strings of length \(n\), at most \(2^{n-k}-1\) strings satisfy \(K(x)<n-k\). Hence most strings are incompressible up to any fixed deficit.
\end{proposition}

### Proof by counting programs

\begin{proof}
There are fewer than \(2^{n-k}\) binary programs of length less than \(n-k\). Each such program outputs at most one string, so fewer than \(2^{n-k}\) strings can have a description that short.
\end{proof}

### Relation to entropy

\begin{remark}\label{remark-relation-to-entropy}
For computable sources, expected prefix complexity is bounded above by entropy plus a source-dependent constant. Entropy is therefore the distributional version of shortest description, while \(K(x)\) is an individual-sequence version.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Prefix Kolmogorov complexity

\begin{definition}\label{definition-prefix-kolmogorov-complexity}
Fix a universal prefix Turing machine \(U\). The prefix complexity of a finite binary string \(x\) is
\[
K_U(x)=\min\{|p|:U(p)=x\}.
\]
Prefix-free programs satisfy Kraft, so \(2^{-K_U(x)}\) behaves like a subprobability mass.
\end{definition}

### Invariance theorem

\begin{theorem}\label{theorem-invariance-theorem}
For every prefix machine \(M\), there is a constant \(c_M\) such that
\[
K_U(x)\le K_M(x)+c_M
\quad\text{for every }x.
\]
\end{theorem}

\begin{proof}
Universality lets \(U\) simulate \(M\) from a fixed self-delimiting description of \(M\) followed by an \(M\)-program. The interpreter description has constant length independent of \(x\).
\end{proof}

### Incompressible strings

\begin{theorem}\label{theorem-incompressible-strings}
Among binary strings of length \(n\), at least
\(2^n-2^{n-c}\) satisfy
\[
K(x)\ge n-c.
\]
\end{theorem}

\begin{proof}
There are fewer than
\(2^{n-c}\) binary programs shorter than \(n-c\). Each halting program outputs at most one string, so fewer than that many strings have complexity below \(n-c\).
\end{proof}

### Uncomputability

\begin{theorem}\label{theorem-uncomputability}
\(K(x)\) is not computable.
\end{theorem}

\begin{proof}
If \(K\) were computable, a program given \(n\) could search lexicographically for the first string \(x_n\) with \(K(x_n)>n\). The description “run this fixed search with input \(n\)” has length \(O(\log n)\), so
\(K(x_n)\le O(\log n)\), contradicting \(K(x_n)>n\) for large \(n\).
\end{proof}

### Conditional complexity and algorithmic mutual information

\begin{definition}\label{definition-conditional-complexity-and-algorithmic-mutual-information}
\(K(x\mid y)\) is the shortest program outputting \(x\) with \(y\) as auxiliary input. Algorithmic mutual information is
\[
I_K(x:y)=K(x)+K(y)-K(x,y),
\]
up to logarithmic or constant convention terms.
\end{definition}

\begin{theorem}\label{theorem-conditional-complexity-and-algorithmic-mutual-information}
The symmetry-of-information identity is
\[
K(x,y)=K(x)+K(y\mid x,K(x))+O(1),
\]
and symmetrically with \(x,y\) exchanged.
\end{theorem}

\begin{proof}[Proof outline.]
Enumerate pairs having bounded joint complexity and group them by the number sharing a given first component. A self-delimiting index within the group, together with \(x,K(x)\), describes \(y\). Kraft counting bounds exceptional group sizes and gives both directions up to constants.
\end{proof}

### Universal semimeasure and coding theorem

\begin{definition}\label{definition-universal-semimeasure-and-coding-theorem}
The universal a priori semimeasure is
\[
m(x)=\sum_{p:U(p)=x}2^{-|p|}.
\]
\end{definition}

\begin{theorem}[Coding theorem]\label{theorem-coding-theorem}
\[
K(x)=-\log_2m(x)+O(1).
\]
\end{theorem}

\begin{proof}[Proof outline.]
The shortest program contributes
\(2^{-K(x)}\), so \(m(x)\ge2^{-K(x)}\). Conversely, \(m\) is a lower-semicomputable semimeasure. A Shannon-Fano code for any such semimeasure can be simulated by the universal machine, giving
\(K(x)\le-\log_2m(x)+O(1)\).
\end{proof}

### Expected complexity of random samples

\begin{theorem}\label{theorem-expected-complexity-of-random-samples}
If \(P\) is computable and
\(X^n\sim P^n\), then
\[
\mathbb EK(X^n)=nH_2(P)+O(\log n),
\]
with convention-dependent lower-order terms.
\end{theorem}

\begin{proof}[Proof outline.]
A program can encode \(n\) self-delimitingly and then use an effective Shannon code for \(P^n\), giving the upper bound. For the lower bound, prefix complexity lengths satisfy Kraft, so the source-coding lower bound gives
\(\mathbb EK(X^n)\ge H_2(X^n)=nH_2(P)\).
\end{proof}

### Martin-Löf randomness

\begin{theorem}\label{theorem-martin-lof-randomness}
An infinite binary sequence \(\omega\) is Martin-Löf random for the fair-coin law if and only if there is \(c\) such that
\[
K(\omega_1^n)\ge n-c
\quad\text{for every }n.
\]
\end{theorem}

This turns effective randomness tests into incompressibility of every prefix. It is stronger than merely having limiting frequency one half.

### What algorithmic complexity does not do

\(K(x)\) depends on a universal machine only through an additive constant, which is negligible asymptotically but can dominate short strings. It is uncomputable, so practical compressors provide upper bounds rather than exact values. Shannon entropy describes an ensemble average under a probability law; Kolmogorov complexity describes one finite object. Their asymptotic agreement for computable sources does not erase this distinction.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Binary programs shorter than four bits number \(1+2+4+8=15\). At least one of the 16 four-bit strings lacks such a description on any fixed machine.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Bound the fraction of eight-bit strings describable in fewer than six bits.

\begin{hint}
Count available programs.
\end{hint}

\begin{solution}
There are at most \(2^6-1=63\) programs and 256 strings, so the fraction is at most \(63/256\). This does not identify individual strings.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 14 on Kolmogorov complexity.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
