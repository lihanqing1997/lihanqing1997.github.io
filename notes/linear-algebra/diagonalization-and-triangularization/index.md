---
layout: note-detail
breadcrumb_child_label_en: "8. Diagonalization and triangularization"
breadcrumb_child_label_fr: "8. Diagonalisation et triangularisation"
breadcrumb_child_label_zh: "8. 对角化与三角化"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/eigenvalues-and-invariant-subspaces/"
note_next_url: "/notes/linear-algebra/jordan-form-and-minimal-polynomials/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Test diagonalizability at a repeated root.
{: .note-learning-goal}

Diagonalization is the ideal form of a linear operator: the operator acts independently on coordinate axes. Triangularization is weaker but far more common, and it is often enough for computing powers, determinants, traces, and characteristic polynomials.

### Diagonalization

\begin{definition}\label{definition-diagonalization}
An operator \(T:V\to V\) is diagonalizable over \(F\) if there exists a basis of \(V\) made of eigenvectors of \(T\). Equivalently, some matrix of \(T\) is diagonal. A matrix \(A\) is diagonalizable if \(A=PDP^{-1}\) for an invertible \(P\) and diagonal \(D\).
\end{definition}

\begin{theorem}\label{theorem-diagonalization}
A finite-dimensional operator \(T\) is diagonalizable if and only if
\[
V=\bigoplus_{\lambda}E_\lambda,
\]
the direct sum of its eigenspaces. Equivalently, the sum of the geometric multiplicities of all eigenvalues equals \(\dim V\).
\end{theorem}

\begin{proof}\label{proof-1}
A basis of eigenvectors is the same as choosing bases inside eigenspaces whose union is a basis of \(V\). Suppose \(\sum_\lambda v_\lambda=0\) with \(v_\lambda\in E_\lambda\). Fix \(\lambda_0\) and apply \(\prod_{\mu\ne\lambda_0}(T-\mu I)\), over the other eigenvalues. Every other summand vanishes, since the commuting polynomial factors include one that kills it. The remaining vector is \(\prod_{\mu\ne\lambda_0}(\lambda_0-\mu)v_{\lambda_0}\). Its scalar is nonzero, so \(v_{\lambda_0}=0\). Repeating this for each eigenvalue proves directness. The dimension condition says exactly that the direct sum fills \(V\).
\end{proof}

### Two practical criteria

\begin{proposition}\label{proposition-two-practical-criteria}
If \(\chi_T\) splits into distinct linear factors, then \(T\) is diagonalizable. More generally, \(T\) is diagonalizable over \(F\) if and only if its minimal polynomial splits into distinct linear factors.
\end{proposition}

\begin{proof}\label{proof-2}
Distinct eigenvalues provide independent eigenspaces, and if there are \(n\) distinct roots in dimension \(n\), the corresponding eigenvectors already form a basis. For the minimal polynomial criterion, the squarefree polynomial splits into coprime factors \((t-
\lambda)\); Bezout identities for these factors produce projections onto the eigenspaces. Repeated factors are exactly the obstruction created by nontrivial nilpotent parts.
\end{proof}

### Triangularization

\begin{theorem}\label{theorem-triangularization}
If the characteristic polynomial of \(T\) splits over \(F\), then \(T\) has an upper triangular matrix in some basis. In particular, every complex matrix is triangularizable.
\end{theorem}

\begin{proof}\label{proof-3}
Since \(\chi_T\) splits, \(T\) has an eigenvector \(v_1\). Extend \(v_1\) to a basis; the first column has zeros below the first entry. The induced operator on \(V/\operatorname{span}(v_1)\) has characteristic polynomial \(\chi_T/(t-
\lambda_1)\), which also splits. Induct on dimension.
\end{proof}

### Information visible from triangular form

\begin{proposition}\label{proposition-information-visible-from-triangular-form}
If \(A\) is triangular with diagonal entries \(\lambda_1,
\ldots,
\lambda_n\), then
\[
\det A=\prod_i\lambda_i,
\qquad \operatorname{tr}A=\sum_i\lambda_i,
\qquad \chi_A(t)=\prod_i(t-
\lambda_i).
\]
Thus determinant and trace are sums and products of eigenvalues counted with algebraic multiplicity whenever \(\chi_A\) splits.
\end{proposition}

\begin{proof}\label{proof-of-proposition-information-visible-from-triangular-form}
In the determinant of an upper triangular matrix a nonvanishing term requires \(\pi(i)\ge i\) for every row, hence equality throughout since the two index sums agree. Lower triangular matrices reverse the inequalities. Apply the product formula to \(tI-A\) for the characteristic polynomial. The trace is the diagonal sum by definition.
\end{proof}

### Non-diagonalizable matrices

\begin{counterexample}\label{counterexample-non-diagonalizable-matrices}
The matrix
\[
A=\begin{pmatrix}1&1\\0&1\end{pmatrix}
\]
has only the eigenvalue \(1\). Its eigenspace is \(\ker(A-I)=\operatorname{span}(e_1)\), one-dimensional, so it cannot have an eigenbasis. It is triangular but not diagonalizable.
\end{counterexample}

### Commuting diagonalizable operators

\begin{proposition}\label{proposition-commuting-diagonalizable-operators}
If two diagonalizable operators \(S,T\) commute and their minimal polynomials split, then they can be simultaneously diagonalized. Each eigenspace of \(S\) is \(T\)-invariant, and diagonalizing \(T\) inside those eigenspaces gives a common eigenbasis.
\end{proposition}

\begin{proof}\label{proof-of-proposition-commuting-diagonalizable-operators}
If \(Sv=\lambda v\) then \(S(Tv)=T(Sv)=\lambda Tv\). On this invariant space the restricted \(T\) has minimal polynomial dividing that of \(T\), which splits without repetitions because \(T\) is diagonal in an eigenbasis. The coprime-kernel decomposition gives a basis of \(T\) eigenvectors on each such space. Taking their union over the direct eigenspace sum for \(S\) gives a common eigenbasis.
\end{proof}

### Repeated eigenvalues and missing eigenvectors

\begin{example}\label{example-repeated-eigenvalues-and-missing-eigenvectors}
The identity matrix \(I_2\) has characteristic polynomial \((t-1)^2\) and two independent eigenvectors. The Jordan block
\[
J=\begin{pmatrix}1&1\\0&1\end{pmatrix}
\]
has the same characteristic polynomial, but \(J-I\) has kernel \(\operatorname{span}\{e_1\}\), so there is only one independent eigenvector. Therefore \(I_2\) is diagonalizable and \(J\) is not.
\end{example}

\begin{counterexample}\label{counterexample-repeated-eigenvalues-and-missing-eigenvectors}
Having all eigenvalues in the field is not enough for diagonalization. The obstruction is not the characteristic polynomial alone; it is the size of the eigenspaces. One must compare algebraic multiplicity with geometric multiplicity.
\end{counterexample}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The shear \((x,y)\mapsto(x+y,y)\) has only eigenvalue one. Fixed points require \(y=0\), leaving just one eigendirection.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Is its square diagonalizable over the reals?

\begin{hint}
Compute two shear steps.
\end{hint}

\begin{solution}
The square sends \((x,y)\) to \((x+2y,y)\). It still has only eigenvalue one and the same one-dimensional eigenspace, so no.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 5 and 8 on invariant spaces and generalized eigenvectors.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
