---
layout: note-detail
breadcrumb_child_label_en: "13. Separable extensions"
breadcrumb_child_label_fr: "13. Extensions séparables"
breadcrumb_child_label_zh: "13. 可分扩张"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/splitting-fields-and-normality/"
note_next_url: "/notes/abstract-algebra/galois-groups-and-the-fundamental-theorem/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Test repeated roots using a derivative.
{: .note-learning-goal}

Separability controls multiplicity of roots. It is invisible over characteristic zero and finite fields because all algebraic extensions there are separable, but it becomes essential in characteristic \(p\).

### Separable elements and extensions

\begin{definition}\label{definition-separable-elements-and-extensions}
An algebraic element \(\alpha\) over \(K\) is separable if its minimal polynomial over \(K\) has no repeated root in an algebraic closure. An algebraic extension \(L/K\) is separable if every element of \(L\) is separable over \(K\).
\end{definition}

\begin{example}\label{example-separable-elements-and-extensions}
Every algebraic extension of a field of characteristic \(0\) is separable. In characteristic zero, irreducible polynomials have nonzero derivative, so they cannot have repeated roots.
\end{example}

### Derivative criterion

\begin{theorem}\label{theorem-derivative-criterion}
A polynomial \(f\in K[x]\) has a repeated root in an algebraic closure iff \(\gcd(f,f')\ne1\). An irreducible polynomial is inseparable iff \(f'=0\).
\end{theorem}

\begin{proof}
A repeated root is a common root of \(f\) and \(f'\), so the gcd is nontrivial. If \(f\) is irreducible, any common divisor is either \(1\) or an associate of \(f\), hence inseparability forces \(f\mid f'\). Since \(\deg f'<\deg f\) unless \(f'=0\), this is equivalent to \(f'=0\).
\end{proof}

### Perfect fields

\begin{definition}\label{definition-perfect-fields}
A field \(K\) is perfect if every algebraic extension of \(K\) is separable.
\end{definition}

\begin{theorem}\label{theorem-perfect-fields}
Every field of characteristic \(0\) is perfect. A field of characteristic \(p>0\) is perfect iff the Frobenius map \(x\mapsto x^p\) is surjective.
\end{theorem}

\begin{corollary}\label{corollary-perfect-fields}
Every finite field is perfect.
\end{corollary}

### Purely inseparable examples

\begin{example}\label{example-purely-inseparable-examples}
Let \(K=\mathbb F_p(t)\), and let \(L=K(u)\) with \(u^p=t\). Then \(u\) has minimal polynomial \(x^p-t\), whose derivative is \(0\). Thus \(L/K\) is inseparable.
\end{example}

\begin{remark}\label{remark-purely-inseparable-examples}
In a purely inseparable extension, elements acquire powers in the base field. This behavior has no analogue over \(\mathbb Q\), \(\mathbb R\), or finite fields.
\end{remark}

### Separable degree

\begin{definition}\label{definition-separable-degree}
For finite \(L/K\), the separable degree \([L:K]_s\) is the number of \(K\)-embeddings \(L\hookrightarrow\overline K\). The inseparable degree is \([L:K]_i=[L:K]/[L:K]_s\).
\end{definition}

\begin{proposition}\label{proposition-separable-degree}
A finite extension \(L/K\) is separable iff \([L:K]_s=[L:K]\).
\end{proposition}

### Separable plus normal equals Galois

\begin{theorem}\label{theorem-separable-plus-normal-equals-galois}
A finite extension \(L/K\) is Galois iff it is normal and separable. In that case \(|\operatorname{Gal}(L/K)|=[L:K]\).
\end{theorem}

<!-- quality-consolidation -->

### Embeddings and the primitive element theorem

\begin{theorem}[Primitive element theorem]\label{theorem-primitive-element-theorem}
Every
finite separable extension \(L/K\) is simple:
\[
L=K(\theta)
\]
for some \(\theta\in L\).
\end{theorem}

\begin{proof}
It suffices to combine two
separable generators, \(L=K(\alpha,\beta)\). If \(K\) is finite, then
\(L^\times\) is cyclic and any generator of \(L^\times\) generates \(L\) as
a field. Suppose \(K\) is infinite. Let
\(\sigma_1,\ldots,\sigma_n\) be the distinct \(K\)-embeddings of \(L\) into
an algebraic closure. For all but finitely many \(c\in K\), the values
\[
\sigma_i(\alpha+c\beta)
\]
are pairwise distinct: equality for \(i\ne j\) excludes at most one value of
\(c\), unless both images already coincide. Choose such \(c\) and put
\(\theta=\alpha+c\beta\). Then \(\theta\) has at least
\([L:K]\) distinct conjugates, so
\([K(\theta):K]\ge[L:K]\), forcing equality.
\end{proof}

### Trace pairing

\begin{theorem}\label{theorem-trace-pairing}
A finite extension \(L/K\)
is separable if and only if the bilinear trace pairing
\[
(x,y)\longmapsto\operatorname{Tr}_{L/K}(xy)
\]
is nondegenerate.
\end{theorem}

For a separable simple extension, the embedding matrix has nonzero
Vandermonde determinant, making the trace Gram matrix nonsingular. Inseparable
extensions have fewer embeddings; in the purely inseparable case every trace
is zero. This criterion explains why discriminants detect separability.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Over characteristic three, \(x^3-1=(x-1)^3\) has derivative zero and a repeated root.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Is \(x^3-x\) separable there?

\begin{hint}
Compute its derivative.
\end{hint}

\begin{solution}
The derivative is \(-1\), coprime to the polynomial. Every root is simple.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 13–14 on field extensions and Galois theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
