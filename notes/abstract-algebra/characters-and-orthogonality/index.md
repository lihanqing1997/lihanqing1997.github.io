---
layout: note-detail
breadcrumb_child_label_en: "18. Characters and orthogonality"
breadcrumb_child_label_fr: "18. Caractères et orthogonalité"
breadcrumb_child_label_zh: "18. 特征标与正交性"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/group-representations/"
note_next_url: "/notes/abstract-algebra/categories-functors-and-universal-properties/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Read multiplicity from a character.
{: .note-learning-goal}

Characters compress representations into trace functions. For finite groups over characteristic zero, they retain enough information to decompose representations and build character tables.

### Characters and class functions

\begin{definition}\label{definition-characters-and-class-functions}
If \(\rho:G\to\operatorname{GL}(V)\) is a finite-dimensional complex representation, its character is
\[
\chi_\rho(g)=\operatorname{tr}(\rho(g)).
\]
A class function is a function constant on conjugacy classes.
\end{definition}

\begin{proposition}\label{proposition-characters-and-class-functions}
Characters are class functions.
\end{proposition}

\begin{proof}\label{proof-1}
Since \(\rho(hgh^{-1})=\rho(h)\rho(g)\rho(h)^{-1}\), the matrices \(\rho(g)\) and \(\rho(hgh^{-1})\) are similar and have the same trace.
\end{proof}

### Inner product of class functions

\begin{definition}\label{definition-inner-product-of-class-functions}
For class functions \(\chi,\psi:G\to\mathbb C\), define
\[
\langle\chi,\psi\rangle=\frac{1}{|G|}\sum_{g\in G}\chi(g)\overline{\psi(g)}.
\]
\end{definition}

\begin{theorem}\label{theorem-inner-product-of-class-functions}
Irreducible characters form an orthonormal basis for the vector space of complex class functions on \(G\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-inner-product-of-class-functions}
For complex representations \(V,W\) average the maps \(T\mapsto\rho_W(g)T\rho_V(g)^{-1}\) on \(\operatorname{Hom}(V,W)\). This is a projection onto intertwiners by reindexing the group sum. Its trace equals the character inner product because the trace of \(T\mapsto ATB\) is \(\operatorname{tr}A\,\operatorname{tr}B\) on matrix units and finite-order eigenvalues have conjugate inverses. Schur's lemma gives orthonormality for irreducibles.

If a class function \(f\) is orthogonal to them all, the central group-algebra element \(\sum_g f(g)g^{-1}\) acts by a scalar on each irreducible. Its trace is \(|G|\langle f,\chi\rangle=0\), so all scalars vanish. Complete reducibility of the regular representation makes its action zero there. Acting on the identity basis vector gives the element itself, hence \(f=0\). This proves spanning.
\end{proof}

### Decomposing representations

\begin{proposition}\label{proposition-decomposing-representations}
If \(V\cong\bigoplus_i m_iV_i\) is a decomposition into irreducibles with characters \(\chi_i\), then
\[
\chi_V=\sum_i m_i\chi_i,
\qquad
m_i=\langle\chi_V,\chi_i\rangle.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-decomposing-representations}
The matrix on a direct sum is block diagonal and trace is additive, giving \(\chi_V=\sum m_i\chi_i\). Taking inner product with any \(\chi_j\) leaves just \(m_j\) by orthonormality.
\end{proof}

\begin{example}\label{example-decomposing-representations}
The permutation representation of \(S_3\) on \(\mathbb C^3\) has character values \(3,1,0\) on the conjugacy classes \(1\), transpositions, and \(3\)-cycles. It decomposes as the trivial representation plus the two-dimensional standard representation.
\end{example}

### Row and column orthogonality

\begin{theorem}\label{theorem-row-and-column-orthogonality}
Rows of the character table are orthonormal under the character inner product. Columns satisfy a dual orthogonality relation weighted by centralizer sizes.
\end{theorem}

\begin{proof}\label{proof-of-theorem-row-and-column-orthogonality}
Scale the column for class \(C\) by \(\sqrt{|C|/|G|}\). The rows are now orthonormal in the usual complex inner product. The matrix is square by the basis theorem since class indicators form another basis. A square matrix with orthonormal rows is unitary, so its columns are also orthonormal. Undoing the scaling gives zero cross-column inner products and column squared norms \(|G|/|C|=|C_G(g)|\).
\end{proof}

\begin{remark}\label{remark-row-and-column-orthogonality}
Row orthogonality distinguishes irreducible representations. Column orthogonality reveals constraints on conjugacy classes and centralizers.
\end{remark}

### Regular character

\begin{proposition}\label{proposition-regular-character}
The regular character \(\chi_{\mathrm{reg}}\) satisfies \(\chi_{\mathrm{reg}}(e)=|G|\) and \(\chi_{\mathrm{reg}}(g)=0\) for \(g\ne e\). If \(V_i\) are irreducible, then
\[
\chi_{\mathrm{reg}}=\sum_i (\dim V_i)\chi_i,
\qquad
|G|=\sum_i(\dim V_i)^2.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-regular-character}
Left translation permutes the basis indexed by group elements. A basis vector is fixed only for the identity, which fixes all of them. The character inner product with \(\chi_i\) therefore equals \(\overline{\chi_i(e)}=\dim V_i\). These are the multiplicities. Evaluating the resulting decomposition at the identity gives the sum of squares.
\end{proof}

### A small character table

\begin{example}\label{example-a-small-character-table}
For \(S_3\), the irreducible dimensions are \(1,1,2\). The conjugacy classes are \(1\), transpositions, and \(3\)-cycles. The characters are
\[
\begin{array}{c|ccc}
&1&(12)&(123)\\\hline
\mathbf 1&1&1&1\\
\operatorname{sgn}&1&-1&1\\
\operatorname{std}&2&0&-1
\end{array}
\]
and the squares of dimensions sum to \(1+1+4=6\).
\end{example}

<!-- quality-consolidation -->

### Schur orthogonality

\begin{theorem}\label{theorem-schur-orthogonality}
For irreducible unitary
representations \(\rho,\sigma\) of a finite group,
\[
\frac1{|G|}\sum_{g\in G}
\rho(g)_{ij}\overline{\sigma(g)_{k\ell}}
=\frac{\delta_{\rho\sigma}\delta_{ik}\delta_{j\ell}}{\dim\rho}.
\]
In particular, irreducible characters are orthonormal class functions.
\end{theorem}

\begin{proof}\label{proof-2}
For a linear map
\(A:V_\sigma\to V_\rho\), average
\[
\mathcal A(A)=\frac1{|G|}\sum_g\rho(g)A\sigma(g)^{-1}.
\]
This is an intertwiner. Schur's lemma makes it zero when
\(\rho\not\cong\sigma\), and a scalar multiple of the identity when they are
equivalent. Taking traces determines the scalar. Apply this to matrix units
to obtain coefficient orthogonality; summing diagonal coefficients gives
character orthogonality.
\end{proof}

### Character table consequences

The number of irreducible complex representations equals the number of
conjugacy classes. The column orthogonality relation is
\[
\sum_{\chi\in\widehat G}\chi(g)\overline{\chi(h)}
=
\begin{cases}
|C_G(g)|,&g,h\text{ conjugate},\\
0,&\text{otherwise}.
\end{cases}
\]
Characters detect equivalence because semisimple representations are
determined by their irreducible multiplicities
\[
m_\chi=\langle\chi_V,\chi\rangle.
\]

\begin{example}[\(S_3\)]\label{example-s-3}
The conjugacy
classes have sizes \(1,3,2\). The irreducible characters are
\[
\begin{array}{c|ccc}
&e&(12)&(123)\\\hline
\mathbf1&1&1&1\\
\operatorname{sgn}&1&-1&1\\
\mathrm{std}&2&0&-1
\end{array}
\]
and \(1^2+1^2+2^2=6=|S_3|\).
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The swap representation of the two-element group has character \((2,0)\). Its inner product with \((1,1)\) equals one, yielding one trivial copy.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the sign multiplicity in character \((5,1)\).

\begin{hint}
Use the sign character \((1,-1)\).
\end{hint}

\begin{solution}
The inner product is \((5-1)/2=2\). Two dimensions transform by sign.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Serre, *Linear Representations of Finite Groups*, Part I, §§1–2. Compare invariant subspaces with character inner products.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
