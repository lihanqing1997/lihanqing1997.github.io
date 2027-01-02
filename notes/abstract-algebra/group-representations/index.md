---
layout: note-detail
breadcrumb_child_label_en: "17. Group representations"
breadcrumb_child_label_fr: "17. Représentations de groupes"
breadcrumb_child_label_zh: "17. 群表示"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/solvable-groups-and-radicals/"
note_next_url: "/notes/abstract-algebra/characters-and-orthogonality/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Decompose a permutation representation.
{: .note-learning-goal}

A representation turns group elements into linear transformations. This allows group structure to be studied with eigenspaces, invariant subspaces, traces, and decompositions.

### Linear representations

\begin{definition}\label{definition-linear-representations}
A representation of a group \(G\) over a field \(F\) is a homomorphism
\[
\rho:G\to\operatorname{GL}(V),
\]
where \(V\) is an \(F\)-vector space. The dimension of the representation is \(\dim_F V\).
\end{definition}

\begin{example}\label{example-linear-representations}
The sign representation of \(S_n\) sends a permutation to multiplication by \(1\) or \(-1\). The permutation representation of \(S_n\) on \(F^n\) permutes the standard basis vectors.
\end{example}

### Invariant subspaces and irreducibility

\begin{definition}\label{definition-invariant-subspaces-and-irreducibility}
A subspace \(W\subset V\) is \(G\)-invariant if \(\rho(g)W\subset W\) for all \(g\in G\). A nonzero representation is irreducible if its only invariant subspaces are \(0\) and \(V\).
\end{definition}

\begin{example}\label{example-invariant-subspaces-and-irreducibility}
The permutation representation of \(S_n\) on \(F^n\) contains the invariant line spanned by \((1,\ldots,1)\). The quotient by this line, or the complementary hyperplane \(\sum x_i=0\) when allowed, gives the standard representation.
\end{example}

### Subrepresentations and quotient representations

\begin{proposition}\label{proposition-subrepresentations-and-quotient-representations}
If \(W\subset V\) is invariant, then \(W\) is a representation of \(G\), and \(V/W\) becomes a quotient representation by \(g\cdot(v+W)=gv+W\).
\end{proposition}

\begin{proof}\label{proof-1}
Invariance ensures that the action restricts to \(W\) and that changing \(v\) by an element of \(W\) changes \(gv\) by an element of \(W\). The group action axioms descend from those on \(V\).
\end{proof}

### Maschke theorem

\begin{theorem}\label{theorem-maschke-theorem}
If \(G\) is finite and \(\operatorname{char}F\nmid |G|\), then every finite-dimensional representation of \(G\) over \(F\) is completely reducible: it is a direct sum of irreducible representations.
\end{theorem}

\begin{proof}\label{proof-2}
Given an invariant subspace \(W\subset V\), choose any projection \(P:V\to W\). Average it over the group:
\[
P_G=\frac{1}{|G|}\sum_{g\in G}\rho(g)P\rho(g)^{-1}.
\]
Then \(P_G\) is \(G\)-equivariant and projects onto \(W\), so \(\ker P_G\) is an invariant complement.
\end{proof}

### Regular representation

\begin{definition}\label{definition-regular-representation}
The regular representation of a finite group \(G\) is the representation on the vector space \(F[G]\) with basis \(\{e_g:g\in G\}\), where \(h\cdot e_g=e_{hg}\).
\end{definition}

\begin{remark}\label{remark-regular-representation}
Over a suitable field, the regular representation contains every irreducible representation, with multiplicity equal to its dimension.
\end{remark}

### Representation as module over a group algebra

\begin{proposition}\label{proposition-representation-as-module-over-a-group-algebra}
Representations of \(G\) over \(F\) are the same as left modules over the group algebra \(F[G]\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-representation-as-module-over-a-group-algebra}
Extend a representation \(\rho\) by linearity to \((\sum a_g g)v=\sum a_g\rho(g)v\). Distributivity and \(\rho(gh)=\rho(g)\rho(h)\) give associativity, and the identity acts as the identity. Conversely restrict a unital group-algebra action to group elements. Their inverses act by inverse maps, yielding a representation. The constructions undo each other by linearity and preserve intertwining maps.
\end{proof}

<!-- quality-consolidation -->

### Maschke decomposition

\begin{theorem}[Maschke's theorem]\label{theorem-maschke-s-theorem}
If \(G\) is finite
and \(\operatorname{char}F\nmid|G|\), every finite-dimensional
\(F\)-representation of \(G\) is a direct sum of irreducible
representations.
\end{theorem}

\begin{proof}\label{proof-3}
Let \(W\subset V\) be invariant
and choose any projection \(P:V\to W\). Average it:
\[
\overline P=\frac1{|G|}\sum_{g\in G}\rho(g)P\rho(g)^{-1}.
\]
Then \(\overline P\) is \(G\)-equivariant and still restricts to the identity
on \(W\). Hence
\[
V=W\oplus\ker\overline P
\]
as representations. Induct on dimension.
\end{proof}

The characteristic assumption is sharp. For the cyclic group \(C_p\) over
\(\mathbb F_p\), the regular representation contains a nontrivial invariant
line without an invariant complement; averaging is impossible because
\(|G|=0\) in the field.

### The regular representation

\begin{theorem}\label{theorem-the-regular-representation}
Over \(\mathbb C\), the
regular representation decomposes as
\[
\mathbb C[G]\cong\bigoplus_{\pi\in\widehat G}
(\dim\pi)\,\pi.
\]
Consequently
\[
\sum_{\pi\in\widehat G}(\dim\pi)^2=|G|.
\]
\end{theorem}

\begin{proof}\label{proof-4}
The character of the regular
representation is \(|G|\) at the identity and zero elsewhere. Its inner
product with an irreducible character \(\chi_\pi\) is
\[
\frac1{|G|}\sum_g\chi_{\mathrm{reg}}(g)
\overline{\chi_\pi(g)}=\chi_\pi(e)=\dim\pi.
\]
Taking dimensions yields the final identity.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The swap on \(\mathbb R^2\) fixes \((1,1)\) and negates \((1,-1)\). These lines give a direct sum of the trivial and sign representations.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What breaks over characteristic two?

\begin{hint}
Compare these two vectors.
\end{hint}

\begin{solution}
They coincide. The fixed space has dimension one, and the only possible eigenvalue is one, so the representation cannot split into invariant lines.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Serre, *Linear Representations of Finite Groups*, Part I, §§1–2. Compare invariant subspaces with character inner products.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
