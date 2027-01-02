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
For integers \(0\le k\le n\), among binary strings of length \(n\) at most \(2^{n-k}-1\) strings satisfy \(K(x)<n-k\). Hence most strings are incompressible up to any fixed deficit.
\end{proposition}

<span id="proof-by-counting-programs"></span>

\begin{proof}\label{proof-1}
For integer \(0\le k\le n\) the sum of possible program counts is \(\sum_{j=0}^{n-k-1}2^j=2^{n-k}-1\). Each halting program prints at most one string, even though a string may have many descriptions. Divide by \(2^n\) for the fraction under uniform sampling.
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

\begin{proof}\label{proof-2}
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

\begin{proof}\label{proof-3}
There are fewer than
\(2^{n-c}\) binary programs shorter than \(n-c\). Each halting program outputs at most one string, so fewer than that many strings have complexity below \(n-c\).
\end{proof}

### Uncomputability

\begin{theorem}\label{theorem-uncomputability}
\(K(x)\) is not computable.
\end{theorem}

\begin{proof}\label{proof-4}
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

\begin{proof}\label{proof-5}
Use prefix complexity, a computable pairing and the coding construction immediately below. Concatenate a shortest prefix program for \(x\) with one for \(y\) conditional on \(x,K(x)\). After parsing the first program its length is known, so this gives the upper bound with a fixed decoder cost.

For the reverse bound let \(m(x,y)\) be the joint universal program mass. Its marginal \(\sum_y m(x,y)\) is lower semicomputable with total mass at most one. The coding construction below bounds that marginal by \(C2^{-K(x)}\) for a fixed integer \(C\). For each condition \((x,k)\) enumerate the masses \(2^k m(x,y)/C\), truncating increments at total mass one so that the construction works even for incorrect guesses \(k\). When \(k=K(x)\) no truncation is necessary. The same code construction conditional on \((x,k)\) gives
\[
K(y\mid x,K(x))\le-\log_2m(x,y)-K(x)+O(1)\le K(x,y)-K(x)+O(1).
\]
Swapping the coordinates changes complexity by a constant because the swap and its inverse are computable.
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

\begin{proof}\label{proof-6}
The shortest program contributes \(2^{-K(x)}\), giving one direction. For the other take any lower semicomputable mass function \(a\) of total at most one. For every integer \(j\ge0\) issue a request for a word of length \(j+1\) the first time the increasing approximation to \(a(x)\) exceeds \(2^{-j}\). The sum of requested weights for \(x\) is at most \(a(x)\) by a geometric series.

Here is an effective allocation in request order. Keep a list of free prefix subtrees, initially the root, with at most one at each depth. For a depth-\(l\) request take the deepest free root of depth at most \(l\). If none existed, finitely many deeper roots would have total weight strictly less than \(2^{-l}\), contradicting the remaining capacity. Split along one path to depth \(l\), returning unused siblings to the free list.

The choice of root ensures their depths are unoccupied. Assign the terminal word to \(x\). This gives a prefix machine by enumerating assignments. For \(a(x)>0\) a request occurs by \(j=\lfloor-\log_2 a(x)\rfloor+1\). Universality adds fixed overhead. Apply to \(m\), which is enumerated by dovetailing halting programs and satisfies Kraft. The procedure works uniformly with an auxiliary input.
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

\begin{proof}\label{proof-7}
Use a computable law on a finite alphabet. The shortest prefix programs satisfy Kraft, giving the lower bound \(E K(X^n)\ge H_2(P^n)=nH_2(P)\). Assign each length \(n\ge1\) mass \(1/[n(n+1)]\) and within this length use \(P^n\). This computable semimeasure sums to one. The preceding construction yields \(K(x^n)\le-\log_2P^n(x^n)+\log_2(n(n+1))+O(1)\) on its support. Take expectations. The fixed overhead includes the algorithm for \(P\).
\end{proof}

### Martin-Löf randomness

\begin{theorem}\label{theorem-martin-lof-randomness}
An infinite binary sequence \(\omega\) is Martin-Löf random for the fair-coin law if and only if there is \(c\) such that
\[
K(\omega_1^n)\ge n-c
\quad\text{for every }n.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-martin-lof-randomness}
For each \(c\) enumerate cylinders of strings \(x\) for which a program shorter than \(|x|-c\) appears. Their union is effectively open and has fair-coin measure at most \(\sum_x2^{-K(x)-c}\le2^{-c}\), summing over the enumerated strings. These unions form a Martin-Löf test, so a random sequence avoids one of them.

Conversely let a sequence fail a uniformly effectively open test \(U_j\) of masses at most \(2^{-j}\). For each \(k\ge1\) enumerate \(U_{2k}\) as disjoint cylinders by subtracting previously enumerated cylinders from each new one. At a finite stage each difference is a finite union of cylinders obtained by splitting to a common depth.

Request a program of length \(|x|-k\) for each resulting cylinder \([x]\). Its length is nonnegative since each cylinder has mass at most \(2^{-2k}\). Total requested weight is at most \(\sum_{k\ge1}2^k2^{-2k}=1\). The allocation above gives one prefix machine for all requests. At every \(k\) the failing sequence has a prefix with \(K(x)\le |x|-k+O(1)\), contradicting bounded deficiency.
\end{proof}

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
