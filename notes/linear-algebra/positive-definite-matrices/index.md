---
layout: note-detail
breadcrumb_child_label_en: "15. Positive definite matrices"
breadcrumb_child_label_fr: "15. Matrices définies positives"
breadcrumb_child_label_zh: "15. 正定矩阵"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/bilinear-and-quadratic-forms/"
note_next_url: "/notes/linear-algebra/matrix-norms-and-condition-numbers/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Test positivity by a Schur complement.
{: .note-learning-goal}

Positive definite matrices are the algebraic form of strictly positive curvature, squared length, covariance, and stable quadratic energy.

### Positive definiteness

\begin{definition}\label{definition-positive-definiteness}
A Hermitian matrix \(A=A^*\) is positive semidefinite if \(x^*Ax\ge0\) for every \(x\), written \(A\succeq0\). It is positive definite if \(x^*Ax\gt0\) for every nonzero \(x\), written \(A\succ0\).
\end{definition}

\begin{example}\label{example-positive-definiteness}
For any matrix \(B\), the matrix \(B^*B\) is positive semidefinite because \(x^*B^*Bx=\|Bx\|^2\). It is positive definite exactly when \(B\) has trivial kernel, i.e. full column rank.
\end{example}

### Equivalent criteria

\begin{theorem}\label{theorem-equivalent-criteria}
For a Hermitian matrix \(A\), the following are equivalent: \(A\succ0\); all eigenvalues of \(A\) are positive; there exists an invertible \(R\) with \(A=R^*R\); all leading principal minors are positive.
\end{theorem}

\begin{proof}\label{proof-1}
By the spectral theorem, \(x^*Ax\) is a weighted sum of eigenvalues in an orthonormal eigenbasis, so positivity of the quadratic form is equivalent to positivity of all eigenvalues. If eigenvalues are positive, let \(R=A^{1/2}\). Conversely \(R^*R\) is positive definite when \(R\) is invertible. The principal-minor criterion follows from Gaussian elimination without row exchanges, or equivalently from Cholesky factorization.
\end{proof}

### Cholesky factorization

\begin{theorem}\label{theorem-cholesky-factorization}
If \(A\succ0\), then there is a unique lower triangular matrix \(L\) with positive diagonal entries such that
\[
A=LL^*.
\]
This is the Cholesky factorization.
\end{theorem}

\begin{proof}\label{proof-of-theorem-cholesky-factorization}
For the first block write \(A\) with upper-left entry \(a>0\), lower-left column \(v\) and trailing block \(C\). The first column of \(L\) must be \((\sqrt a,v/\sqrt a)^\top\) in block notation by comparing the first columns of \(LL^*\) and \(A\). The remaining factor must factor \(C-vv^*/a\). This is positive definite because its quadratic form at \(z\ne0\) is the original one at \((-v^*z/a,z)\). Induct on dimension, starting with the unique positive scalar square root. Block multiplication verifies the constructed product.
\end{proof}

\begin{calculation}\label{calculation-cholesky-factorization}
The first pivot is \(a_{11}\gt0\). Write
\[
A=\begin{pmatrix}a&b^*\\b&C\end{pmatrix}.
\]
Eliminating the first column produces the Schur complement \(C-ba^{-1}b^*\), which remains positive definite. Repeating this step constructs \(L\).
\end{calculation}

### Schur complements

\begin{proposition}\label{proposition-schur-complements}
If
\[
A=\begin{pmatrix}B&C\\C^*&D\end{pmatrix}
\]
with \(B\succ0\), then \(A\succ0\) if and only if \(D-C^*B^{-1}C\succ0\). The matrix \(D-C^*B^{-1}C\) is the Schur complement of \(B\).
\end{proposition}

\begin{proof}\label{proof-2}
Complete the square:
\[
\begin{pmatrix}x\\y\end{pmatrix}^*A\begin{pmatrix}x\\y\end{pmatrix}
=(x+B^{-1}Cy)^*B(x+B^{-1}Cy)+y^*(D-C^*B^{-1}C)y.
\]
Positivity of both terms is exactly the stated condition.
\end{proof}

### Covariance matrices and ellipsoids

\begin{example}\label{example-covariance-matrices-and-ellipsoids}
A covariance matrix \(\Sigma=\mathbb E[(X-\mu)(X-\mu)^*]\) is positive semidefinite because \(a^*\Sigma a=\operatorname{Var}(a^*X)\ge0\). If \(\Sigma\succ0\), the level sets \(x^*\Sigma^{-1}x=c\) are ellipsoids whose axes are eigenvectors of \(\Sigma\).
\end{example}

\begin{counterexample}\label{counterexample-covariance-matrices-and-ellipsoids}
A matrix can have positive diagonal entries and still fail to be positive definite. For example,
\[
\begin{pmatrix}1&2\\2&1\end{pmatrix}
\]
has eigenvalues \(3\) and \(-1\), so the quadratic form takes negative values.
\end{counterexample}

<!-- quality-consolidation -->

### Sylvester's criterion and Cholesky recursion

\begin{theorem}[Sylvester]\label{theorem-sylvester}
A Hermitian
\(n\times n\) matrix \(A\) is positive definite if and only if every leading
principal minor
\[
\Delta_k=\det A_{1:k,1:k}
\]
is positive.
\end{theorem}

\begin{proof}\label{proof-3}
If \(A\succ0\), every leading
principal submatrix is positive definite and has positive eigenvalues, hence
positive determinant. Conversely, \(\Delta_1>0\). Inductively write
\[
A_k=\begin{pmatrix}A_{k-1}&b\\b^*&c\end{pmatrix}.
\]
By induction \(A_{k-1}\succ0\), and the determinant identity
\[
\Delta_k=\Delta_{k-1}(c-b^*A_{k-1}^{-1}b)
\]
makes the Schur complement positive. Completing the square then proves
\(A_k\succ0\).
\end{proof}

The same induction computes Cholesky entries:
\[
\ell_{jj}
=\sqrt{a_{jj}-\sum_{k<j}|\ell_{jk}|^2},\qquad
\ell_{ij}
=\frac{a_{ij}-\sum_{k<j}\ell_{ik}\overline{\ell_{jk}}}{\ell_{jj}}.
\]
Positive definiteness guarantees that every square root is real and
positive. This is both a proof of existence and a practical
\(O(n^3)\) algorithm.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The symmetric matrix with diagonal \(2,3\) and off-diagonal 2 has first pivot 2 and second pivot \(3-4/2=1\). Both are positive.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Which off-diagonal values \(b\) preserve positive definiteness?

\begin{hint}
Recompute the second pivot.
\end{hint}

\begin{solution}
Require \(3-b^2/2>0\), or \(|b|<\sqrt6\). Equality creates a zero pivot and a nontrivial kernel.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Horn and Johnson, *Matrix Analysis*, 2nd ed., Chapters 5 and 7 on matrix norms and positive definiteness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
