---
layout: note-detail
breadcrumb_child_label_en: "11. Orthogonal projections and least squares"
breadcrumb_child_label_fr: "11. Projections orthogonales et moindres carrés"
breadcrumb_child_label_zh: "11. 正交投影与最小二乘"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/inner-products-and-orthogonality/"
note_next_url: "/notes/linear-algebra/spectral-theorem-for-normal-operators/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Diagnose a least-squares fit by its residual.
{: .note-learning-goal}

Orthogonal projection turns geometry into an optimization principle: the best approximation is characterized by an error vector perpendicular to the approximating subspace.

### The projection theorem

\begin{theorem}\label{theorem-the-projection-theorem}
Let \(U\) be a finite-dimensional subspace of an inner product space \(V\). For every \(v\in V\), there is a unique decomposition
\[
v=u+r,
\qquad u\in U,
\qquad r\in U^\perp.
\]
The vector \(u\) is the unique element of \(U\) minimizing \(\|v-w\|\) over \(w\in U\).
\end{theorem}

\begin{proof}\label{proof-1}
Choose an orthonormal basis \(q_1,
\ldots,q_k\) of \(U\) and set \(u=\sum_j\langle v,q_j\rangle q_j\). Then \(v-u\) is orthogonal to each \(q_j\), hence to \(U\). If \(w\in U\), then \(v-w=(v-u)+(u-w)\) with orthogonal summands, so
\[
\|v-w\|^2=\|v-u\|^2+\|u-w\|^2,
\]
minimized uniquely at \(w=u\).
\end{proof}

### Projection matrices

\begin{proposition}\label{proposition-projection-matrices}
If the columns of \(Q\in F^{m\times k}\) are orthonormal, then the orthogonal projection onto \(\operatorname{col}Q\) is
\[
P=QQ^*.
\]
The matrix \(P\) satisfies \(P^2=P\) and \(P^*=P\). Conversely, any self-adjoint idempotent matrix is an orthogonal projection.
\end{proposition}

\begin{proof}\label{proof-of-proposition-projection-matrices}
Since \(Q^*Q=I\), \(QQ^*x\) lies in the column space and \(Q^*(x-QQ^*x)=0\). Orthogonal decomposition identifies it as the projection. Multiplying twice gives \(Q(Q^*Q)Q^*=QQ^*\) and taking the adjoint gives the same matrix.
\end{proof}

### Least squares and normal equations

\begin{theorem}\label{theorem-least-squares-and-normal-equations}
For \(A\in F^{m\times n}\) and \(b\in F^m\), a vector \(\hat x\) minimizes \(\|Ax-b\|\) if and only if
\[
A^*(A\hat x-b)=0,
\]
equivalently
\[
A^*A\hat x=A^*b.
\]
These are the normal equations.
\end{theorem}

\begin{proof}\label{proof-2}
The set \(\{Ax:x\in F^n\}\) is the column space of \(A\). The closest point \(A\hat x\) to \(b\) is the projection of \(b\) onto that column space. The residual \(b-A\hat x\) must therefore be orthogonal to every column of \(A\), which is exactly \(A^*(b-A\hat x)=0\).
\end{proof}

### Full column rank formula

\begin{corollary}\label{corollary-full-column-rank-formula}
If \(A\) has full column rank, then \(A^*A\) is invertible and the least-squares solution is unique:
\[
\hat x=(A^*A)^{-1}A^*b.
\]
The projection matrix onto \(\operatorname{col}A\) is \(P=A(A^*A)^{-1}A^*\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-full-column-rank-formula}
For \(x\ne0\) full rank implies \(x^*A^*Ax=\|Ax\|^2>0\). The normal equation \(A^*A\hat x=A^*b\) thus has exactly the asserted solution. Its residual is orthogonal to the columns, so the squared residual at any other vector increases by \(\|A(x-\hat x)\|^2\). Multiplying \(\hat x\) by \(A\) gives the stated projection applied to \(b\).
\end{proof}

### QR factorization

\begin{proposition}\label{proposition-qr-factorization}
If \(A\in F^{m\times n}\) has linearly independent columns, Gram-Schmidt gives \(A=QR\), where \(Q\) has orthonormal columns and \(R\) is upper triangular with nonzero diagonal entries. Then least squares reduces to
\[
R\hat x=Q^*b.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-qr-factorization}
For each column \(a_j\) the Gram–Schmidt construction gives \(a_j=\sum_{i\le j}q_ir_{ij}\) where \(r_{jj}\) is the strictly positive residual norm. Collecting coefficients gives the triangular factor. Since \(Q^*A=R\), the normal equations reduce to \(R^*Rx=R^*Q^*b\). Cancel invertible \(R^*\) and solve backwards.
\end{proof}

\begin{example}\label{example-qr-factorization}
Fitting a line \(y=\alpha+
\beta t\) to data points \((t_i,y_i)\) is the least-squares problem \(Ax\approx y\) with rows \((1,t_i)\). The residual vector is orthogonal to the columns \((1,
\ldots,1)^\top\) and \((t_1,
\ldots,t_m)^\top\), giving the classical normal equations for linear regression.
\end{example}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

<!-- quality-consolidation -->

### Projection theorem and normal equations

\begin{theorem}[Projection theorem]\label{theorem-projection-theorem}
For every
subspace \(S\) of a finite-dimensional inner-product space and every \(y\),
there is a unique decomposition
\[
y=s+r,\qquad s\in S,\quad r\in S^\perp.
\]
The vector \(s=P_Sy\) uniquely minimizes \(\|y-z\|\) over \(z\in S\).
\end{theorem}

\begin{proof}\label{proof-3}
Choose an orthonormal basis
\((q_i)\) of \(S\) and set
\[
s=\sum_i\langle y,q_i\rangle q_i.
\]
Then \(r=y-s\) is orthogonal to \(S\). For \(z\in S\),
\[
\|y-z\|^2=\|r\|^2+\|s-z\|^2,
\]
so the minimum is attained uniquely at \(z=s\).
\end{proof}

For a matrix \(X\), least squares minimizes \(\|y-X\beta\|_2^2\). The
residual must be orthogonal to \(\operatorname{range}X\), giving
\[
X^*(y-X\widehat\beta)=0,\qquad
X^*X\widehat\beta=X^*y.
\]
If \(X\) has full column rank,
\[
\widehat\beta=(X^*X)^{-1}X^*y,\qquad
P_X=X(X^*X)^{-1}X^*.
\]
For deficient rank, \(X^+y\) is the minimum-norm solution and
\(P_X=XX^+\).

### Why QR is preferable to normal equations

If \(X=QR\) has orthonormal columns in \(Q\), solve
\[
R\widehat\beta=Q^*y.
\]
Forming \(X^*X\) squares the spectral condition number:
\[
\kappa_2(X^*X)=\kappa_2(X)^2.
\]
The projection geometry is exact in either derivation, but QR or SVD better
preserves it numerically.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Fitting a constant to \(1,2,6\) gives mean 3. The residual \((-2,-1,3)\) sums to zero, hence is orthogonal to constants.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the increase in squared error at fitted value 5.

\begin{hint}
Expand around the mean.
\end{hint}

\begin{solution}
The cross term vanishes by the zero residual sum. The increase is \(3(5-3)^2=12\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 6–7 on orthogonality and operators on inner product spaces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
