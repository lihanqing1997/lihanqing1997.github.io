---
layout: note-detail
breadcrumb_child_label_en: "5. Quadratic residues and reciprocity"
breadcrumb_child_label_fr: "5. Résidus quadratiques et réciprocité"
breadcrumb_child_label_zh: "5. 二次剩余与互反律"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/chinese-remainder-theorem/"
note_next_url: "/notes/number-theory/arithmetic-functions-and-convolution/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** List quadratic residues by pairing signs.
{: .note-learning-goal}

Quadratic reciprocity decides whether one odd prime is a square modulo
another. It is the first deep reciprocity law: local solvability at two primes
is related by a remarkably simple sign.

### Legendre symbol and Euler's criterion

\begin{definition}\label{definition-legendre-symbol-and-euler-s-criterion}
For an odd prime \(p\),
\[
\left(\frac ap\right)=
\begin{cases}
0,&p\mid a,\\
1,&a\not\equiv0\pmod p\text{ is a square},\\
-1,&\text{otherwise}.
\end{cases}
\]
\end{definition}

\begin{theorem}[Euler's criterion]\label{theorem-euler-s-criterion}
\[
\left(\frac ap\right)\equiv a^{(p-1)/2}\pmod p.
\]
\end{theorem}

\begin{proof}
If \(p\mid a\), the symbol and the power are both zero modulo \(p\) since \((p-1)/2>0\). Otherwise \(a\) is a unit. In the cyclic group \(\mathbb F_p^\times=\langle g\rangle\), write \(a=g^k\). It is a square
exactly when \(k\) is even. The element \(g^{(p-1)/2}\) squares to one and cannot be one because \(g\) has order \(p-1\). Factoring \(x^2-1\) leaves only \(-1\). Hence
\[
a^{(p-1)/2}=(-1)^k,
\]
which gives the symbol. Multiplicativity follows immediately.
\end{proof}

### Gauss's lemma

\begin{lemma}[Gauss's lemma]\label{lemma-gauss-s-lemma}
Let \(p\nmid a\), and
let \(m\) be the number of least absolute residues of
\[
a,2a,\ldots,\frac{p-1}{2}a
\]
that are negative. Then
\[
\left(\frac ap\right)=(-1)^m.
\]
\end{lemma}

\begin{proof}
The absolute values of these
residues are a permutation of \(1,\ldots,(p-1)/2\). Multiplying them gives
\[
a^{(p-1)/2}\left(\frac{p-1}{2}\right)!
\equiv(-1)^m\left(\frac{p-1}{2}\right)!\pmod p.
\]
Cancel the nonzero factorial and apply Euler's criterion.
\end{proof}

### Quadratic reciprocity

\begin{theorem}[quadratic reciprocity]\label{theorem-quadratic-reciprocity}
For
distinct odd primes \(p,q\),
\[
\left(\frac pq\right)\left(\frac qp\right)
=(-1)^{(p-1)(q-1)/4}.
\]
Moreover,
\[
\left(\frac{-1}{p}\right)=(-1)^{(p-1)/2},\qquad
\left(\frac2p\right)=(-1)^{(p^2-1)/8}.
\]
\end{theorem}

\begin{proof}
Gauss's lemma identifies
\((q/p)\) with \((-1)^N\), where \(N\) counts lattice points
\((i,j)\) satisfying
\[
1\le i\le\frac{p-1}{2},\quad
1\le j\le\frac{q-1}{2},\quad qi>pj.
\]
The complementary count gives \((p/q)=(-1)^{N'}\). No lattice point lies on
\(qi=pj\), and
\[
N+N'=\frac{p-1}{2}\frac{q-1}{2},
\]
proving reciprocity. The supplementary laws follow directly from Gauss's
lemma by counting negative residues.
\end{proof}

\begin{example}\label{example-quadratic-reciprocity}
To decide whether \(29\) is
a square modulo \(53\), reciprocity gives
\[
\left(\frac{29}{53}\right)
=\left(\frac{53}{29}\right)
=\left(\frac{-5}{29}\right)
=\left(\frac{-1}{29}\right)
\left(\frac5{29}\right)
=\left(\frac{29}{5}\right)
=\left(\frac45\right)=1.
\]
Thus \(x^2\equiv29\pmod{53}\) has two solutions.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Modulo seven, the nonzero squares of 1, 2 and 3 are 1, 4 and 2. Negating the inputs gives the same list.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Is \(-1\) a square modulo seven?

\begin{hint}
Reduce it to the standard range.
\end{hint}

\begin{solution}
It equals six modulo seven, absent from the complete nonzero square list.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Apostol, *Introduction to Analytic Number Theory*, Chapter 9 on quadratic residues.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
