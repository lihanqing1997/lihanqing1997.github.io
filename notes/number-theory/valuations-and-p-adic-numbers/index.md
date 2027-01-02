---
layout: note-detail
breadcrumb_child_label_en: "16. Valuations and p-adic numbers"
breadcrumb_child_label_fr: "16. Valuations et nombres p-adiques"
breadcrumb_child_label_zh: "16. 赋值与 p-adic 数"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/units-and-dirichlet-unit-theorem/"
note_next_url: "/notes/number-theory/hensel-lemma/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Compare ordinary size with a valuation.
{: .note-learning-goal}

A \(p\)-adic metric declares two rational numbers close when their
difference is divisible by a high power of \(p\). Completing \(\mathbb Q\)
for this metric yields \(\mathbb Q_p\), where congruences at all powers of
\(p\) become one analytic object.

### Valuations and ultrametrics

\begin{definition}\label{definition-valuations-and-ultrametrics}
For \(x\in\mathbb Q^\times\),
write \(x=p^ku/v\) with \(p\nmid uv\). Set
\[
v_p(x)=k,\qquad |x|_p=p^{-v_p(x)},\qquad |0|_p=0.
\]
\end{definition}

\begin{proposition}\label{proposition-valuations-and-ultrametrics}
\[
|xy|_p=|x|_p|y|_p,\qquad
|x+y|_p\le\max(|x|_p,|y|_p).
\]
If \(|x|_p\ne|y|_p\), then equality holds in the second formula.
\end{proposition}

\begin{proof}\label{proof-1}
Additivity of \(v_p\) under
multiplication proves the first identity. For addition,
\[
v_p(x+y)\ge\min(v_p(x),v_p(y)),
\]
because the smaller common power of \(p\) factors out. If the two valuations
differ, the remaining sum is a unit modulo \(p\), giving equality.
\end{proof}

The strong triangle inequality makes every triangle isosceles with the two
long sides equal. Every point of a ball is a center, and intersecting balls
are nested.

### Completion and expansions

\begin{definition}\label{definition-completion-and-expansions}
The field
\(\mathbb Q_p\) is the completion of \(\mathbb Q\) under \(|\cdot|_p\).
Its ring of integers and maximal ideal are
\[
\mathbb Z_p=\{x:|x|_p\le1\},\qquad
p\mathbb Z_p=\{x:|x|_p<1\}.
\]
\end{definition}

\begin{theorem}\label{theorem-completion-and-expansions}
Every
\(x\in\mathbb Q_p^\times\) has a unique expansion
\[
x=\sum_{n=k}^{\infty}a_np^n,\qquad
a_n\in\{0,\ldots,p-1\},\quad a_k\ne0.
\]
It belongs to \(\mathbb Z_p\) exactly when \(k\ge0\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-completion-and-expansions}
Write \(x=p^ku\) with \(k=v_p(x)\) and \(u\) a unit. Reduce \(u\) modulo \(p\) to choose \(a_k\ne0\), then replace \(u\) by \((u-a_k)/p\) and repeat the residue choice, allowing zeros thereafter. After digit \(m\) the remainder lies in \(p^{m+1}\mathbb Z_p\) and tends to zero in the \(p\)-adic metric. The first differing digit of two expansions would give their difference finite valuation equal to that index, contradicting equality. Membership in \(\mathbb Z_p\) is exactly \(k\ge0\).
\end{proof}

Convergence means that the omitted tail is divisible by increasingly high
powers of \(p\). For example, in every \(\mathbb Q_p\),
\[
-1=(p-1)+(p-1)p+(p-1)p^2+\cdots.
\]

### Compactness and inverse limits

\begin{theorem}\label{theorem-compactness-and-inverse-limits}
\[
\mathbb Z_p\cong\varprojlim_n\mathbb Z/p^n\mathbb Z.
\]
Consequently \(\mathbb Z_p\) is compact, totally disconnected, and complete.
\end{theorem}

\begin{proof}\label{proof-2}
A \(p\)-adic integer determines
its compatible residues modulo every \(p^n\). Conversely, compatible residues
determine successive digits and hence a Cauchy sequence. The inverse limit is
a closed subset of the compact product
\(\prod_n\mathbb Z/p^n\mathbb Z\), proving compactness.
\end{proof}

### Series and local fields

\begin{proposition}\label{proposition-series-and-local-fields}
In a complete
non-Archimedean field,
\[
\sum_{n=0}^{\infty}a_n
\quad\text{converges if and only if}\quad a_n\to0.
\]
\end{proposition}

\begin{proof}\label{proof-3}
Necessity is universal. For
sufficiency, if \(m>n\),
\[
\left|\sum_{k=n+1}^ma_k\right|
\le\max_{n<k\le m}|a_k|\to0,
\]
so the partial sums are Cauchy.
\end{proof}

Finite extensions of \(\mathbb Q_p\) are local fields. Their valuation
rings are discrete valuation rings, and their ramification and residue degree
are the local counterparts of prime-ideal factorization in number fields.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(72=2^3 3^2\) the 3-adic absolute value is \(3^{-2}=1/9\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does \(3^n\) approach zero in this metric?

\begin{hint}
Compute its valuation.
\end{hint}

\begin{solution}
The valuation is \(n\), so the distance to zero is \(3^{-n}\to0\) despite ordinary growth.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gouvêa, *p-adic Numbers: An Introduction*, chapters on the p-adic metric, completion and Hensel’s lemma.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
