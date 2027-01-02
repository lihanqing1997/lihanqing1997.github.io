---
layout: note-detail
breadcrumb_child_label_en: "9. Modules and exact sequences"
breadcrumb_child_label_fr: "9. Modules et suites exactes"
breadcrumb_child_label_zh: "9. 模与正合列"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/euclidean-domains-pids-and-ufds/"
note_next_url: "/notes/abstract-algebra/structure-theorem-over-a-pid/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Test splitting of a short exact sequence.
{: .note-learning-goal}

Modules are linear algebra over rings. They keep the language of vectors and linear maps, but bases and dimension may fail, so exact sequences become essential bookkeeping.

### Modules and module homomorphisms

\begin{definition}\label{definition-modules-and-module-homomorphisms}
Let \(R\) be a ring. A left \(R\)-module \(M\) is an abelian group with scalar multiplication \(R\times M\to M\) satisfying the usual associativity, distributivity, and identity axioms. An \(R\)-linear map \(f:M\to N\) preserves addition and scalar multiplication.
\end{definition}

\begin{example}\label{example-modules-and-module-homomorphisms}
Vector spaces are modules over fields. Abelian groups are exactly \(\mathbb Z\)-modules. Ideals of a ring \(R\) are \(R\)-submodules of \(R\).
\end{example}

### Submodules and quotient modules

\begin{definition}\label{definition-submodules-and-quotient-modules}
A submodule \(N\subset M\) is an additive subgroup closed under scalar multiplication. The quotient abelian group \(M/N\) becomes an \(R\)-module by \(r(m+N)=rm+N\).
\end{definition}

\begin{proposition}\label{proposition-submodules-and-quotient-modules}
Kernels and images of module homomorphisms are submodules, and \(M/\ker f\cong\operatorname{im}f\).
\end{proposition}

\begin{proof}\label{proof-1}
The subgroup and scalar-closure checks are direct from linearity. The isomorphism theorem is proved exactly as for groups: send \(m+\ker f\) to \(f(m)\).
\end{proof}

### Exact sequences

\begin{definition}\label{definition-exact-sequences}
A sequence of modules and linear maps
\[
\cdots\to M_{i-1}\xrightarrow{f_{i-1}}M_i\xrightarrow{f_i}M_{i+1}\to\cdots
\]
is exact at \(M_i\) if \(\operatorname{im}f_{i-1}=\ker f_i\). It is exact if it is exact at every term.
\end{definition}

\begin{example}\label{example-exact-sequences}
For a submodule \(N\subset M\), the sequence
\[
0\to N\to M\to M/N\to0
\]
is exact. It says that \(N\) is embedded in \(M\), and quotienting by its image gives \(M/N\).
\end{example}

### Short exact sequences and splitting

\begin{definition}\label{definition-short-exact-sequences-and-splitting}
A short exact sequence is an exact sequence \(0\to A\xrightarrow{i}B\xrightarrow{p}C\to0\). It splits if there exists \(s:C\to B\) with \(p\circ s=\operatorname{id}_C\), or equivalently \(r:B\to A\) with \(r\circ i=\operatorname{id}_A\).
\end{definition}

\begin{theorem}\label{theorem-short-exact-sequences-and-splitting}
A short exact sequence \(0\to A\to B\to C\to0\) splits iff \(B\cong A\oplus C\) in a way compatible with the maps.
\end{theorem}

\begin{proof}\label{proof-of-theorem-short-exact-sequences-and-splitting}
Write \(i:A\to B\) and \(p:B\to C\). Given a section \(s\) with \(ps=1\), map \((a,c)\) to \(i(a)+s(c)\). For \(b\in B\) choose \(c=p(b)\) and solve \(i(a)=b-s(c)\) uniquely by exactness and injectivity. Thus the map is an isomorphism respecting both structure maps. Conversely the inclusion of the second summand followed by any such isomorphism gives a section. A retraction onto \(A\) equivalently gives the section by inverting \(p\) on its kernel.
\end{proof}

\begin{counterexample}\label{counterexample-short-exact-sequences-and-splitting}
The sequence
\[
0\to\mathbb Z\xrightarrow{\times 2}\mathbb Z\to\mathbb Z/2\mathbb Z\to0
\]
is exact as a sequence of \(\mathbb Z\)-modules but does not split, because \(\mathbb Z\) has no element of order \(2\).
\end{counterexample}

### Free, torsion, and finitely generated modules

\begin{definition}\label{definition-free-torsion-and-finitely-generated-modules}
An \(R\)-module is free if it has a basis, finitely generated if finitely many elements span it, and torsion over a domain if every element is killed by some nonzero scalar.
\end{definition}

\begin{remark}\label{remark-free-torsion-and-finitely-generated-modules}
Over a field, every module is free. Over a general ring this is false: \(\mathbb Z/2\mathbb Z\) is a finitely generated \(\mathbb Z\)-module, but it is not free.
\end{remark}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

<!-- quality-consolidation -->

### Exactness as kernels and images

A sequence
\[
0\to A\xrightarrow{f}B\xrightarrow{g}C\to0
\]
is short exact precisely when \(f\) identifies \(A\) with \(\ker g\) and
\(g\) identifies \(C\) with \(B/f(A)\). It splits if there is
\(s:C\to B\) with \(g\circ s=\operatorname{id}_C\), equivalently a
retraction \(r:B\to A\) with \(r\circ f=\operatorname{id}_A\).

\begin{theorem}[Splitting lemma]\label{theorem-splitting-lemma}
For a short exact
sequence, the following are equivalent: it has a section; it has a
retraction; and
\[
B\cong A\oplus C
\]
through an isomorphism compatible with the sequence.
\end{theorem}

\begin{proof}\label{proof-2}
Given a section \(s\), every
\(b\in B\) decomposes as
\[
b=\bigl(b-sg(b)\bigr)+sg(b),
\]
where the first term lies in \(\ker g=\operatorname{im}f\). The intersection
of \(\operatorname{im}f\) and \(\operatorname{im}s\) is zero, giving the
direct sum. Projection onto the first summand gives a retraction. Conversely,
a retraction makes \(\ker r\) map isomorphically to \(C\), whose inverse
gives a section.
\end{proof}

### Projective and injective modules

A module \(P\) is projective exactly when every short exact sequence
ending in \(P\) splits, and exactly when \(P\) is a direct summand of a free
module. Dually, an injective module makes every short exact sequence beginning
with it split. These lifting and extension properties are the structural
reason homological algebra studies resolutions.

\begin{example}\label{example-projective-and-injective-modules}
The sequence
\[
0\to\mathbb Z\xrightarrow{\times n}\mathbb Z
\to\mathbb Z/n\mathbb Z\to0
\]
does not split for \(n>1\): a section would embed a nonzero finite subgroup in
\(\mathbb Z\). Thus exactness does not by itself mean direct-sum
decomposition.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Reduction modulo two from \(\mathbb Z\) has kernel \(2\mathbb Z\). A section would map the nonzero residue to an element of order two, impossible in \(\mathbb Z\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does reduction from \(\mathbb Z/6\) split over \(\mathbb Z/2\)?

\begin{hint}
Seek an odd element of order two.
\end{hint}

\begin{solution}
The residue 3 doubles to zero and maps to one. Sending one to 3 defines a homomorphic section.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 10 and 12 on modules and canonical forms.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
