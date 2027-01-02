---
layout: note-detail
breadcrumb_child_label_en: "12. Spectral theorem for normal operators"
breadcrumb_child_label_fr: "12. Théorème spectral pour opérateurs normaux"
breadcrumb_child_label_zh: "12. 正规算子的谱定理"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/orthogonal-projections-and-least-squares/"
note_next_url: "/notes/linear-algebra/singular-value-decomposition/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Construct a spectral projector.
{: .note-learning-goal}

The spectral theorem is the strongest bridge between algebra and orthogonal geometry: normal operators are exactly those that admit an orthonormal eigenbasis.

### Adjoints and normality

\begin{definition}\label{definition-adjoints-and-normality}
On a finite-dimensional inner product space, the adjoint \(T^*\) is defined by
\[
\langle Tv,w\rangle=\langle v,T^*w\rangle.
\]
An operator is self-adjoint if \(T=T^*\), unitary if \(T^*T=I\), and normal if \(T^*T=TT^*\).
\end{definition}

\begin{example}\label{example-adjoints-and-normality}
Real symmetric matrices, complex Hermitian matrices, unitary matrices, and skew-Hermitian matrices are normal. The matrix \(\begin{pmatrix}1&1\\0&1\end{pmatrix}\) is not normal; its failure to be normal is tied to its failure to have an orthonormal eigenbasis.
\end{example}

### The complex spectral theorem

\begin{theorem}\label{theorem-the-complex-spectral-theorem}
If \(V\) is a finite-dimensional complex inner product space, then \(T\) is normal if and only if \(V\) has an orthonormal basis of eigenvectors of \(T\). Equivalently, a matrix \(A\) is normal if and only if
\[
A=U\Lambda U^*
\]
for a unitary \(U\) and diagonal \(\Lambda\).
\end{theorem}

\begin{proof}\label{proof-1}
Since \(\mathbb C\) is algebraically closed, \(T\) has an eigenvector. If \(Tv=\lambda v\) and \(T\) is normal, then \(T^*v=\overline{\lambda}v\); this follows from \(\|(T-
\lambda I)v\|=\|(T-
\lambda I)^*v\|\). The orthogonal complement of \(v\) is invariant under both \(T\) and \(T^*\), so induction gives an orthonormal eigenbasis. The converse is immediate for diagonal matrices in an orthonormal basis.
\end{proof}

### Self-adjoint operators

\begin{corollary}\label{corollary-self-adjoint-operators}
If \(T=T^*\), then all eigenvalues of \(T\) are real and eigenspaces belonging to distinct eigenvalues are orthogonal. Thus a real symmetric matrix has an orthonormal basis of real eigenvectors.
\end{corollary}

\begin{proof}\label{proof-2}
If \(Tv=\lambda v\), then \(\lambda\langle v,v\rangle=\langle Tv,v\rangle=\langle v,Tv\rangle=\overline{\lambda}\langle v,v\rangle\), so \(\lambda\) is real. If \(Tu=\lambda u\) and \(Tv=\mu v\), then \(\lambda\langle u,v\rangle=\langle Tu,v\rangle=\langle u,Tv\rangle=\mu\langle u,v\rangle\), so \(\langle u,v\rangle=0\) when \(\lambda\ne\mu\).
\end{proof}

### Quadratic forms and extrema

\begin{proposition}\label{proposition-quadratic-forms-and-extrema}
If \(A=A^*\) has eigenvalues \(\lambda_1\le\cdots\le\lambda_n\), then for \(\|x\|=1\),
\[
\lambda_1\le x^*Ax\le \lambda_n.
\]
The minimum and maximum are attained at eigenvectors for \(\lambda_1\) and \(\lambda_n\).
\end{proposition}

\begin{proof}\label{proof-3}
Write \(x=\sum_i c_iq_i\) in an orthonormal eigenbasis. Then
\[
x^*Ax=\sum_i\lambda_i|c_i|^2,
\qquad \sum_i|c_i|^2=1.
\]
This is a weighted average of the eigenvalues.
\end{proof}

### Functional calculus

\begin{proposition}\label{proposition-functional-calculus}
If \(A=U\Lambda U^*\) is normal and \(f\) is a polynomial or a function defined on the spectrum, then
\[
f(A)=Uf(\Lambda)U^*,
\]
where \(f(\Lambda)\) is diagonal with entries \(f(\lambda_i)\). This defines square roots, exponentials, and spectral projections for normal matrices.
\end{proposition}

\begin{proof}\label{proof-of-proposition-functional-calculus}
Multiplication cancels every intervening \(U^*U\), giving \(A^j=U\Lambda^jU^*\) including \(j=0\). Linearity gives the polynomial case. For a function on the finite spectrum use its Lagrange interpolation polynomial at the distinct eigenvalues. Any two interpolants give the same diagonal entries. Within each eigenspace the resulting action is scalar and independent of the chosen orthonormal basis.
\end{proof}

\begin{remark}\label{remark-functional-calculus}
Spectral theorems are diagonalization theorems plus orthogonality. Ordinary diagonalization changes coordinates; unitary diagonalization changes coordinates without distorting lengths or angles.
\end{remark}

<!-- quality-consolidation -->

### Inductive proof of unitary diagonalization

\begin{theorem}[Spectral theorem]\label{theorem-spectral-theorem}
A complex operator
\(T\) is normal, \(T^*T=TT^*\), if and only if there is an orthonormal basis
of eigenvectors.
\end{theorem}

\begin{proof}\label{proof-4}
The characteristic polynomial
has a root \(\lambda\), so choose a unit eigenvector \(v\). Normality implies
\[
\|(T^*-\overline\lambda I)v\|^2
=\|(T-\lambda I)v\|^2=0,
\]
hence \(T^*v=\overline\lambda v\). Therefore \(v^\perp\) is \(T\)-invariant:
for \(x\perp v\),
\[
\langle Tx,v\rangle=\langle x,T^*v\rangle=0.
\]
The restriction to \(v^\perp\) remains normal. Induction produces an
orthonormal eigenbasis. Conversely, a unitarily diagonal matrix commutes with
its adjoint.
\end{proof}

### Functional calculus and spectral projectors

If the distinct eigenvalues are \(\lambda_1,\ldots,\lambda_r\), then
\[
T=\sum_{j=1}^r\lambda_jP_j,\qquad
P_iP_j=\delta_{ij}P_j,\qquad
\sum_jP_j=I,
\]
where \(P_j\) is orthogonal projection onto the \(\lambda_j\)-eigenspace.
For any function \(f\) on the finite spectrum,
\[
f(T)=\sum_jf(\lambda_j)P_j.
\]
This simultaneously defines powers, exponentials, square roots of positive
operators, and spectral thresholding.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For symmetric \(A\) with eigenvalues 1 and 4, \((A-I)/3\) acts by zero on the first eigenspace and one on the second. Orthogonality makes this a projection onto the latter.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Express \(A^{-1}\) using this projector \(P\).

\begin{hint}
Use reciprocal eigenvalues.
\end{hint}

\begin{solution}
The inverse acts by one on \(I-P\) and by \(1/4\) on \(P\). Thus \(A^{-1}=I-3P/4\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 6–7 on orthogonality and operators on inner product spaces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
