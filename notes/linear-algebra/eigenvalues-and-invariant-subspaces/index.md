---
layout: note-detail
breadcrumb_child_label_en: "7. Eigenvalues and invariant subspaces"
breadcrumb_child_label_fr: "7. Valeurs propres et sous-espaces invariants"
breadcrumb_child_label_zh: "7. 特征值与不变子空间"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/determinants-and-volume/"
note_next_url: "/notes/linear-algebra/diagonalization-and-triangularization/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Identify invariant lines over a chosen field.
{: .note-learning-goal}

Eigenvectors are directions preserved by a linear operator. Invariant subspaces are the broader objects: regions of a vector space on which the operator can be studied independently.

### Invariant subspaces

\begin{definition}\label{definition-invariant-subspaces}
Let \(T:V\to V\) be linear. A subspace \(U\subset V\) is \(T\)-invariant if \(T(U)\subset U\). If \(U\) is invariant, the restriction \(T|_U:U\to U\) is a linear operator, so one can study part of \(T\) inside \(U\).
\end{definition}

\begin{example}\label{example-invariant-subspaces}
For any polynomial \(p\), the kernel \(\ker p(T)\) and image \(\operatorname{im}p(T)\) are \(T\)-invariant because \(T\) commutes with \(p(T)\). Eigenspaces, generalized eigenspaces, and kernels of powers \((T-\lambda I)^k\) are all invariant.
\end{example}

### Eigenvalues and eigenspaces

\begin{definition}\label{definition-eigenvalues-and-eigenspaces}
A scalar \(\lambda\in F\) is an eigenvalue of \(T\) if there exists \(v\ne0\) such that \(Tv=\lambda v\). Such a vector is an eigenvector. The eigenspace is
\[
E_\lambda=\ker(T-\lambda I).
\]
\end{definition}

\begin{proposition}\label{proposition-eigenvalues-and-eigenspaces}
Eigenvectors belonging to distinct eigenvalues are linearly independent.
\end{proposition}

\begin{proof}\label{proof-1}
Suppose \(v_1,
\ldots,v_r\) have distinct eigenvalues \(\lambda_1,
\ldots,
\lambda_r\), and choose a shortest nontrivial relation \(\sum_i a_iv_i=0\). Applying \(T-\lambda_r I\) removes the \(v_r\)-term and gives \(\sum_{i<r}a_i(\lambda_i-
\lambda_r)v_i=0\), a shorter nontrivial relation unless all \(a_i=0\) for \(i<r\). Then also \(a_r=0\), contradiction.
\end{proof}

### Characteristic polynomial and multiplicity

\begin{definition}\label{definition-characteristic-polynomial-and-multiplicity}
For a matrix \(A\in M_n(F)\), the characteristic polynomial is
\[
\chi_A(t)=\det(tI-A).
\]
The algebraic multiplicity of \(\lambda\) is its multiplicity as a root of \(\chi_A\). The geometric multiplicity is \(\dim E_\lambda\).
\end{definition}

\begin{theorem}\label{theorem-characteristic-polynomial-and-multiplicity}
A scalar \(\lambda\) is an eigenvalue of \(A\) if and only if \(\chi_A(\lambda)=0\). For each eigenvalue,
\[
1\le \dim E_\lambda\le \text{algebraic multiplicity of }\lambda.
\]
\end{theorem}

\begin{proof}\label{proof-2}
The equation \(Av=\lambda v\) with \(v\ne0\) is equivalent to \((\lambda I-A)v=0\) having a nonzero solution, which is equivalent to \(\lambda I-A\) being singular, hence determinant zero. The geometric multiplicity bound follows by choosing a basis adapted to \(E_\lambda\); the matrix of \(A\) begins with a \(\lambda I\) block, so \((t-
\lambda)^{\dim E_\lambda}\) divides \(\chi_A(t)\).
\end{proof}

### Real and complex fields

\begin{counterexample}\label{counterexample-real-and-complex-fields}
The real rotation matrix
\[
R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}
\]
has characteristic polynomial \(t^2+1\), so it has no real eigenvalue. Over \(\mathbb C\), it has eigenvalues \(i\) and \(-i\). Eigenvalue questions depend on the field.
\end{counterexample}

### Trace and determinant through eigenvalues

\begin{proposition}\label{proposition-trace-and-determinant-through-eigenvalues}
If the characteristic polynomial of \(A\) splits with eigenvalues \(\lambda_1,
\ldots,\lambda_n\) counted with algebraic multiplicity, then
\[
\operatorname{tr}A=\sum_{i=1}^n\lambda_i,
\qquad
\det A=\prod_{i=1}^n\lambda_i.
\]
These identities hold even when \(A\) is not diagonalizable.
\end{proposition}

\begin{proof}\label{proof-3}
Over a splitting field, triangularize \(A\). The diagonal entries of the triangular matrix are the eigenvalues counted with algebraic multiplicity. Trace and determinant are unchanged by similarity, and for a triangular matrix they are the sum and product of diagonal entries.
\end{proof}

### Invariant subspaces from polynomials

\begin{proposition}\label{proposition-invariant-subspaces-from-polynomials}
If \(p(T)q(T)=0\) and \(p,q\) are coprime, then \(V=\ker p(T)\oplus\ker q(T)\). This is the algebraic mechanism behind decomposing a space into spectral pieces when the characteristic polynomial factors.
\end{proposition}

\begin{proof}\label{proof-of-proposition-invariant-subspaces-from-polynomials}
Choose polynomials \(a,b\) with \(ap+bq=1\). Each vector is \(a(T)p(T)v+b(T)q(T)v\). The first summand is killed by \(q(T)\) and the second by \(p(T)\) since polynomials in \(T\) commute. For a vector in both kernels the same identity gives zero. Thus the sum is direct and exhaustive.
\end{proof}

\begin{remark}\label{remark-invariant-subspaces-from-polynomials}
Eigenvalues are not merely roots of a polynomial. They signal a decomposition problem: can the whole space be assembled from invariant one-dimensional or generalized invariant pieces?
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A quarter-turn squares to \(-I\), so any eigenvalue satisfies \(\lambda^2=-1\). No real line is invariant.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
For \((x,y)\mapsto(-y,x)\) find a complex eigenvector at \(i\).

\begin{hint}
Set \(x=1\).
\end{hint}

\begin{solution}
The first equation gives \(y=-i\). The second reads \(1=i(-i)\), so \((1,-i)\) works.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 5 and 8 on invariant spaces and generalized eigenvectors.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
