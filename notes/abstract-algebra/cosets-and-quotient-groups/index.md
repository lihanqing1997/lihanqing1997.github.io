---
layout: note-detail
breadcrumb_child_label_en: "2. Cosets and quotient groups"
breadcrumb_child_label_fr: "2. Classes latérales et groupes quotients"
breadcrumb_child_label_zh: "2. 陪集与商群"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/groups-subgroups-and-homomorphisms/"
note_next_url: "/notes/abstract-algebra/isomorphism-theorems/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Check whether a quotient operation is defined.
{: .note-learning-goal}

Cosets measure how a subgroup sits inside a group. Quotient groups exist only when the subgroup is normal, and this is the first place where noncommutativity changes the rules.

### Left and right cosets

\begin{definition}\label{definition-left-and-right-cosets}
For \(H\le G\) and \(g\in G\), the left and right cosets are
\[
gH=\{gh:h\in H\},\qquad Hg=\{hg:h\in H\}.
\]
Cosets are subsets of \(G\), not usually subgroups.
\end{definition}

\begin{proposition}\label{proposition-left-and-right-cosets}
The left cosets of \(H\) partition \(G\). Moreover \(gH=kH\) iff \(k^{-1}g\in H\).
\end{proposition}

\begin{proof}
Every element lies in its own coset. If \(gH\cap kH\ne\varnothing\), write \(gh_1=kh_2\). Then \(k^{-1}g=h_2h_1^{-1}\in H\), so \(g=kh\) for some \(h\in H\), and hence \(gH=kH\).
\end{proof}

### Lagrange theorem

\begin{theorem}\label{theorem-lagrange-theorem}
If \(G\) is finite and \(H\le G\), then \(|H|\) divides \(|G|\). The number of left cosets is the index \([G:H]=|G|/|H|\).
\end{theorem}

\begin{proof}
Each left coset has exactly \(|H|\) elements, since \(h\mapsto gh\) is a bijection \(H\to gH\). The cosets partition \(G\), so \(|G|=[G:H]|H|\).
\end{proof}

\begin{counterexample}\label{counterexample-lagrange-theorem}
The converse of Lagrange theorem is false. The alternating group \(A_4\) has order \(12\), but it has no subgroup of order \(6\). Such a subgroup would have index \(2\), hence be normal, forcing a quotient of order \(2\), which is incompatible with the normal subgroup structure of \(A_4\).
\end{counterexample}

### Normal subgroups

\begin{definition}\label{definition-normal-subgroups}
A subgroup \(N\le G\) is normal, written \(N\trianglelefteq G\), if \(gNg^{-1}=N\) for all \(g\in G\). Equivalently, left and right cosets agree: \(gN=Ng\) for all \(g\).
\end{definition}

\begin{example}\label{example-normal-subgroups}
Every subgroup of an abelian group is normal. The subgroup \(A_n\trianglelefteq S_n\) is normal because it is the kernel of the sign homomorphism \(\operatorname{sgn}:S_n\to\{\pm1\}\).
\end{example}

\begin{counterexample}\label{counterexample-normal-subgroups}
In \(S_3\), the subgroup \(H=\{e,(12)\}\) is not normal. For instance \((123)(12)(123)^{-1}=(23)\notin H\).
\end{counterexample}

### Constructing quotient groups

\begin{theorem}\label{theorem-constructing-quotient-groups}
If \(N\trianglelefteq G\), the set \(G/N\) of cosets becomes a group under
\[
(gN)(hN)=(gh)N.
\]
The projection \(\pi:G\to G/N\), \(\pi(g)=gN\), is a surjective homomorphism with kernel \(N\).
\end{theorem}

\begin{proof}
The only delicate point is well-definedness. If \(g'=gn_1\) and \(h'=hn_2\), then \(g'h'=g h(h^{-1}n_1h)n_2\), and the middle factor lies in \(N\) by normality. Thus \(g'h'N=ghN\). The group axioms then descend from \(G\).
\end{proof}

### A quotient calculation

\begin{calculation}\label{calculation-a-quotient-calculation}
In \(\mathbb Z\), the subgroup \(n\mathbb Z\) is normal and
\[
\mathbb Z/n\mathbb Z=\{0+n\mathbb Z,1+n\mathbb Z,\ldots,(n-1)+n\mathbb Z\}.
\]
Addition of cosets is exactly addition modulo \(n\). This example is the model for quotienting by a congruence relation.
\end{calculation}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In \(S_3\), conjugating \((12)\) by \((123)\) gives \((23)\), outside \(\langle(12)\rangle\). This subgroup is not normal.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can the even permutations be used instead?

\begin{hint}
Use a homomorphism.
\end{hint}

\begin{solution}
They are the kernel of sign, hence normal. The quotient has two cosets and is isomorphic to the sign group.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 1–4 on subgroups, quotient maps and actions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
