---
layout: note-detail
breadcrumb_child_label_en: "10. Structure theorem over a PID"
breadcrumb_child_label_fr: "10. Théorème de structure sur un PID"
breadcrumb_child_label_zh: "10. PID 上的结构定理"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/modules-and-exact-sequences/"
note_next_url: "/notes/abstract-algebra/field-extensions/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Read invariant factors from minors.
{: .note-learning-goal}

The structure theorem over a PID is the algebraic reason finitely generated abelian groups and many canonical forms can be classified. It is a module theorem before it is a classification theorem.

### Finitely generated modules over a PID

\begin{theorem}\label{theorem-finitely-generated-modules-over-a-pid}
If \(R\) is a PID and \(M\) is a finitely generated \(R\)-module, then
\[
M\cong R^r\oplus R/(d_1)\oplus\cdots\oplus R/(d_t),
\]
where \(d_i\ne0\), \(d_i\) is not a unit, and \(d_1\mid d_2\mid\cdots\mid d_t\). The integer \(r\) and the ideals \((d_i)\) are uniquely determined.
\end{theorem}

\begin{proof}\label{proof-of-theorem-finitely-generated-modules-over-a-pid}
Choose generators to get \(R^m\to M\) onto. A PID is Noetherian, so the kernel is finitely generated and is the image of a finite matrix. The Smith reduction proved below changes bases but preserves its cokernel. Each nonzero diagonal entry contributes \(R/(d_i)\), a unit gives zero and unused rows give free summands. For uniqueness tensor with the fraction field to recover the free rank. For each prime \(p\) take the intrinsic torsion submodule \(T\) and its \(p\)-primary part \(T_p\).

The dimension of \(p^{k-1}T_p/p^kT_p\) over \(R/(p)\) counts the exponents of \(p\) at least \(k\), by splitting each cyclic quotient using the Chinese remainder theorem. Recover the ordered exponents for every prime this way. The largest number of positive exponents for one prime gives the number of nonunit factors because a prime dividing the first divides them all. Pad the other lists with initial zeros and multiply prime powers at each position. This determines the ideals uniquely.
\end{proof}

\begin{definition}\label{definition-finitely-generated-modules-over-a-pid}
The elements \(d_1,\ldots,d_t\) are invariant factors. The summand \(R^r\) is the free part, and the quotient summands form the torsion part.
\end{definition}

### Smith normal form

\begin{theorem}\label{theorem-smith-normal-form}
If \(A\) is a matrix over a PID, then elementary row and column operations transform \(A\) into a diagonal matrix
\[
\operatorname{diag}(d_1,\ldots,d_t,0,
\ldots,0),
\qquad d_1\mid d_2\mid\cdots\mid d_t.
\]
This is the Smith normal form.
\end{theorem}

\begin{proof}\label{proof-1}
The Smith form algorithm repeatedly chooses a nonzero entry of minimal divisibility, uses row and column operations to make it divide all entries in its row and column, clears those entries, and then continues on the remaining submatrix. The PID hypothesis is what makes the gcd and divisibility steps possible. The diagonal form gives generators with relations \(d_ie_i=0\).
\end{proof}

\begin{remark}\label{remark-smith-normal-form}
Smith normal form classifies cokernels of maps \(R^m\to R^n\). The structure theorem follows by presenting a finitely generated module as generators modulo relations.
\end{remark}

### Finitely generated abelian groups

\begin{corollary}\label{corollary-finitely-generated-abelian-groups}
Every finitely generated abelian group is isomorphic to
\[
\mathbb Z^r\oplus\mathbb Z/d_1\mathbb Z\oplus\cdots\oplus\mathbb Z/d_t\mathbb Z,
\qquad d_1\mid d_2\mid\cdots\mid d_t.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-finitely-generated-abelian-groups}
A finitely generated abelian group is a finitely generated module over the PID \(\mathbb Z\) with integer action by repeated addition. Apply the structure theorem and take positive associates of the nonunit factors. The resulting ideals and the free rank are unique, so these positive generators are unique.
\end{proof}

\begin{example}\label{example-finitely-generated-abelian-groups}
The abelian group \(\mathbb Z/12\mathbb Z\oplus\mathbb Z/18\mathbb Z\) can also be expressed through primary components:
\[
\mathbb Z/4\mathbb Z\oplus\mathbb Z/3\mathbb Z\oplus
\mathbb Z/2\mathbb Z\oplus\mathbb Z/9\mathbb Z.
\]
Combining coprime factors recovers invariant factors.
\end{example}

### Elementary divisors

\begin{theorem}\label{theorem-elementary-divisors}
The torsion part can also be decomposed as a direct sum of \(R/(p_i^{a_i})\), where the \(p_i\) are prime elements. These cyclic prime-power summands are the elementary divisors.
\end{theorem}

\begin{proof}\label{proof-of-theorem-elementary-divisors}
Factor each invariant factor into prime powers. Distinct prime powers in one factor are pairwise comaximal by Bézout. The map to their residue classes has kernel the product ideal and is surjective by the Chinese remainder theorem. Thus each cyclic summand splits into the displayed prime-power components and the finite direct sum gives the decomposition.
\end{proof}

\begin{remark}\label{remark-elementary-divisors}
Invariant factors emphasize divisibility chains. Elementary divisors emphasize prime-power primary decomposition. The two forms carry the same information.
\end{remark}

### Linear operators as modules over F[x]

\begin{definition}\label{definition-linear-operators-as-modules-over-f-x}
If \(T:V\to V\) is a linear operator over \(F\), then \(V\) becomes an \(F[x]\)-module by \(f(x)\cdot v=f(T)v\). The structure theorem over \(F[x]\) classifies \(T\) up to change of basis.
\end{definition}

\begin{corollary}\label{corollary-linear-operators-as-modules-over-f-x}
Rational canonical form and Jordan form are module decompositions in disguise. The invariant factors correspond to companion blocks; over an algebraically closed field, elementary divisors correspond to Jordan blocks.
\end{corollary}

\begin{proof}\label{proof-of-corollary-linear-operators-as-modules-over-f-x}
Give \(V\) its \(F[t]\)-action via \(tv=Tv\). Cayley–Hamilton kills the whole module, so it is torsion. In \(F[t]/(d)\) the basis of powers below \(\deg d\) makes multiplication by \(t\) the companion matrix by reduction of the highest power. If \(d\) is split, decompose into powers of distinct linear factors. In \(F[t]/((t-\lambda)^r)\) the reversed powers of \(t-\lambda\) make multiplication by \(t\) a Jordan block.
\end{proof}

### A concrete Smith calculation

\begin{calculation}\label{calculation-a-concrete-smith-calculation}
For
\[
A=\begin{pmatrix}2&0\\0&6\end{pmatrix}
\]
over \(\mathbb Z\), the cokernel is \(\mathbb Z/2\mathbb Z\oplus\mathbb Z/6\mathbb Z\). The divisibility \(2\mid6\) already puts the diagonal in invariant factor form.
\end{calculation}

<!-- quality-consolidation -->

### Diagonal reduction by elementary operations {#smith-normal-form-1}

\begin{theorem}\label{theorem-smith-normal-form-2}
For a matrix \(A\) over a
PID \(R\), there are invertible matrices \(P,Q\) such that
\[
PAQ=\operatorname{diag}(d_1,\ldots,d_r,0,\ldots,0),
\qquad d_1\mid d_2\mid\cdots\mid d_r.
\]
The nonzero \(d_i\) are unique up to units.
\end{theorem}

\begin{proof}\label{proof-2}
If all entries vanish stop. Move a nonzero entry \(a\) to the first position. For an entry \(b\) below it write \(d=ua+vb\) for a generator \(d\) of \((a,b)\). Apply the two-row matrix with rows \((u,v)\) and \((-b/d,a/d)\). It has determinant one and takes \((a,b)^\top\) to \((d,0)^\top\). Use the transpose operation on columns as needed. When \(a\) already divides the entry use subtraction of a multiple to clear it without changing the pivot. Each genuine replacement strictly enlarges the pivot ideal. Ascending chains of ideals stabilize in a PID because their union is principal and its generator lies in a finite stage.

Once the pivot row and column are clear, if an entry of the remaining block is not divisible by the pivot, add its row to the first row. The offending entry is now available for another strict enlargement. Hence eventually the pivot divides the entire remaining block. Repeat in that block. Its entries remain multiples of the first pivot under all these operations, giving the divisibility chain inductively.

For uniqueness the ideal of \(k\)-minors is unchanged by invertible row and column operations. Cauchy–Binet expresses each new minor as a linear combination of old minors, and applying the inverse gives the reverse inclusion. For the diagonal form the ideal is generated by \(d_1\cdots d_k\) up to the rank and zero afterwards. Consecutive products recover each factor up to a unit by cancellation.
\end{proof}

### Classification of finitely generated modules

A presentation \(R^m\xrightarrow{A}R^n\to M\to0\) and Smith form give
\[
M\cong R^{n-r}\oplus
R/(d_1)\oplus\cdots\oplus R/(d_r).
\]
Factoring each \(d_i\) into prime powers yields the elementary-divisor form.
For \(R=\mathbb Z\), this classifies finitely generated abelian groups; for
\(R=F[t]\), applying it to the module where \(t\) acts as \(T\) yields
rational canonical form and, after splitting, Jordan form.

\begin{example}\label{example-classification-of-finitely-generated-modules}
If a presentation matrix has
Smith form \(\operatorname{diag}(2,12,0)\), then
\[
M\cong\mathbb Z/2\mathbb Z\oplus
\mathbb Z/12\mathbb Z\oplus\mathbb Z.
\]
The free rank and torsion invariants are intrinsic, not artifacts of the
chosen generators and relations.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(\operatorname{diag}(2,3)\) over \(\mathbb Z\), the entry gcd is one and determinant six. Smith factors are 1 and 6.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the factors for \(\operatorname{diag}(4,6)\).

\begin{hint}
Use the gcd and product.
\end{hint}

\begin{solution}
The first factor is 2 and their product is 24. The second is 12, divisible by the first.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 10 and 12 on modules and canonical forms.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
