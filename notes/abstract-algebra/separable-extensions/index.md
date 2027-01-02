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

\begin{proof}\label{proof-1}
A repeated root is a common root of \(f\) and \(f'\), so the gcd is nontrivial. If \(f\) is irreducible, any common divisor is either \(1\) or an associate of \(f\), hence inseparability forces \(f\mid f'\). Since \(\deg f'<\deg f\) unless \(f'=0\), this is equivalent to \(f'=0\).
\end{proof}

### Perfect fields

\begin{definition}\label{definition-perfect-fields}
A field \(K\) is perfect if every algebraic extension of \(K\) is separable.
\end{definition}

\begin{theorem}\label{theorem-perfect-fields}
Every field of characteristic \(0\) is perfect. A field of characteristic \(p>0\) is perfect iff the Frobenius map \(x\mapsto x^p\) is surjective.
\end{theorem}

\begin{proof}\label{proof-of-theorem-perfect-fields}
In characteristic zero a nonconstant irreducible polynomial has nonzero derivative of smaller degree, hence is coprime to it. In characteristic \(p\) inseparability of an irreducible polynomial forces derivative zero, so every exponent is a multiple of \(p\). If Frobenius is onto, take \(p\)th roots of the coefficients. The polynomial would be a \(p\)th power, contradicting irreducibility. Conversely if \(a\) lacks a \(p\)th root, \(x^p-a\) has one repeated root in the algebraic closure. Its minimal polynomial has degree greater than one and only one distinct root. Hence it is inseparable.
\end{proof}

\begin{corollary}\label{corollary-perfect-fields}
Every finite field is perfect.
\end{corollary}

\begin{proof}\label{proof-of-corollary-perfect-fields}
In positive characteristic the Frobenius map on a field is injective, since \(x^p-y^p=(x-y)^p\) vanishes only for \(x=y\). On a finite set injectivity implies surjectivity. Apply the previous criterion.
\end{proof}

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

\begin{proof}\label{proof-of-proposition-separable-degree}
In a finite generating tower each embedding of the previous field extends in as many ways as there are distinct roots of the next minimal polynomial. This count is at most its degree, with equality when separable. For a separable extension each successive polynomial divides a separable one, giving equality throughout by multiplication. Conversely if one element is inseparable, start the tower with it. The strict inequality at that stage cannot be recovered at later stages.
\end{proof}

### Separable plus normal equals Galois

\begin{theorem}\label{theorem-separable-plus-normal-equals-galois}
A finite extension \(L/K\) is Galois iff it is normal and separable. In that case \(|\operatorname{Gal}(L/K)|=[L:K]\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-separable-plus-normal-equals-galois}
A finite extension has at most its degree many embeddings and only embeddings with image \(L\) are automorphisms. Separability makes the count equal the degree by the previous criterion. Normality makes every image equal \(L\). Conversely having that many automorphisms forces both properties, since every embedding is already counted and all conjugates are obtained by extending embeddings of simple subfields.
\end{proof}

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

\begin{proof}\label{proof-2}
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

\begin{proof}\label{proof-of-theorem-trace-pairing}
In a separable extension choose a primitive element \(\alpha\). On its power basis the trace pairing matrix is \(V^\top V\) with \(V_{ij}=\sigma_i(\alpha)^{j-1}\), since the trace is the sum of the embeddings. The Vandermonde determinant is nonzero because the conjugates are distinct. In an inseparable extension choose an inseparable \(\alpha\).

Its minimal polynomial has each distinct root repeated with multiplicity divisible by the characteristic. The trace of every polynomial in \(\alpha\) from \(K(\alpha)\) to \(K\) is the sum over roots counted with these multiplicities, hence zero. Transitivity of trace now makes every trace from \(L\) zero. This pairing is degenerate.
\end{proof}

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
