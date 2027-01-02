---
layout: note-detail
breadcrumb_child_label_en: "13. Singular value decomposition"
breadcrumb_child_label_fr: "13. Décomposition en valeurs singulières"
breadcrumb_child_label_zh: "13. 奇异值分解"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/spectral-theorem-for-normal-operators/"
note_next_url: "/notes/linear-algebra/bilinear-and-quadratic-forms/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Quantify low-rank approximation error.
{: .note-learning-goal}

The singular value decomposition works for every matrix, square or rectangular, diagonalizable or not. It describes how a linear map stretches orthogonal input directions into orthogonal output directions.

### Singular values and singular vectors

\begin{definition}\label{definition-singular-values-and-singular-vectors}
For \(A:F^n\to F^m\), the singular values of \(A\) are the nonnegative square roots of the eigenvalues of \(A^*A\). A right singular vector \(v_i\) and left singular vector \(u_i\) satisfy
\[
Av_i=\sigma_i u_i,
\qquad A^*u_i=\sigma_i v_i.
\]
\end{definition}

### The singular value decomposition

\begin{theorem}\label{theorem-the-singular-value-decomposition}
Every \(m\times n\) matrix \(A\) over \(\mathbb R\) or \(\mathbb C\) has a decomposition
\[
A=U\Sigma V^*,
\]
where \(U\) and \(V\) are unitary or orthogonal, and \(\Sigma\) is diagonal rectangular with entries \(\sigma_1\ge\cdots\ge\sigma_r\gt0\) followed by zeros.
\end{theorem}

\begin{proof}\label{proof-1}
Apply the spectral theorem to \(A^*A\), obtaining an orthonormal eigenbasis \(v_i\) with eigenvalues \(\sigma_i^2\). For \(\sigma_i\gt0\), set \(u_i=Av_i/\sigma_i\). These \(u_i\)'s are orthonormal because \(\langle Av_i,Av_j\rangle=\langle v_i,A^*Av_j\rangle=\sigma_j^2\delta_{ij}\). Extend the \(u_i\)'s to an orthonormal basis of \(F^m\). The matrix of \(A\) in these bases is \(\Sigma\).
\end{proof}

### Geometric meaning

\begin{proposition}\label{proposition-geometric-meaning}
The map \(A\) sends the closed unit ball in \(F^n\) to a possibly degenerate solid ellipsoid in \(F^m\) whose semiaxis lengths are the singular values \(\sigma_i\), in the directions \(u_i\). The largest singular value is
\[
\|A\|_2=\max_{\|x\|=1}\|Ax\|=\sigma_1.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-geometric-meaning}
Write \(x=\sum_i c_iv_i\) in a full right singular basis. The constraint becomes \(\sum |c_i|^2\le1\) and the image is \(\sum_i\sigma_i c_i u_i\). Thus nonzero semiaxes have the claimed lengths. On the sphere the squared norm is at most \(\sigma_1^2\sum |c_i|^2=\sigma_1^2\), with equality at \(v_1\). If the kernel is nontrivial a kernel component can absorb unused length, so even sphere inputs may fill the solid image.
\end{proof}

### A rectangular SVD by inspection

\begin{example}\label{example-a-rectangular-svd-by-inspection}
Let
\[
A=\begin{pmatrix}3&0\\0&1\\0&0\end{pmatrix}:F^2\to F^3.
\]
The standard bases already give an SVD: the singular values are \(3\) and \(1\), the right singular vectors are \(e_1,e_2\), and the left singular vectors are \(e_1,e_2\) in \(F^3\), with \(e_3\) completing the left orthonormal basis. The map stretches one orthogonal direction by \(3\), another by \(1\), and embeds the result in a plane.
\end{example}

\begin{calculation}\label{calculation-a-rectangular-svd-by-inspection}
Here
\[
A^*A=\begin{pmatrix}9&0\\0&1\end{pmatrix},
\]
so the singular values are the square roots of the eigenvalues of \(A^*A\). This calculation is often the quickest way to find the right singular vectors first.
\end{calculation}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### Rank, kernel, and range

\begin{corollary}\label{corollary-rank-kernel-and-range}
The rank of \(A\) is the number of positive singular values. The kernel is spanned by right singular vectors with \(
\sigma_i=0\), and the range is spanned by left singular vectors with \(\sigma_i\gt0\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-rank-kernel-and-range}
Expand a vector in the complete right singular basis. Orthogonality of the left vectors implies its image is zero exactly when all coefficients corresponding to positive singular values vanish. Every such positive left direction lies in the range because \(Av_i/\sigma_i=u_i\). These vectors span the image and are independent, giving its dimension.
\end{proof}

### Pseudoinverse

\begin{definition}\label{definition-pseudoinverse}
If \(A=U\Sigma V^*\), the Moore-Penrose pseudoinverse is
\[
A^+=V\Sigma^+U^*,
\]
where \(\Sigma^+\) replaces each positive \(\sigma_i\) by \(1/\sigma_i\) and transposes the rectangular shape. The vector \(A^+b\) is the minimum-norm least-squares solution of \(Ax\approx b\).
\end{definition}

### Best low-rank approximation

\begin{theorem}\label{theorem-best-low-rank-approximation}
If \(A=\sum_i\sigma_i u_iv_i^*\) is an SVD with \(\sigma_1\ge\cdots\), then
\[
A_k=\sum_{i=1}^k\sigma_i u_iv_i^*
\]
is a best approximation of rank at most \(k\) to \(A\) in spectral norm and Frobenius norm. Moreover, \(\|A-A_k\|_2=\sigma_{k+1}\) and \(\|A-A_k\|_F^2=\sum_{i>k}\sigma_i^2\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-best-low-rank-approximation}
The residual has just the omitted singular values, giving both displayed errors. For any matrix \(B\) of rank at most \(k\), its kernel meets the span of the first \(k+1\) right vectors in a unit vector \(x\) by dimension counting. Thus \(\|(A-B)x\|=\|Ax\|\ge\sigma_{k+1}\). For the Frobenius bound project onto the range of \(B\) with \(P\).

Orthogonal decomposition gives \(\|A-B\|_F^2\ge\|(I-P)A\|_F^2=\sum_i\sigma_i^2(1-\|Pu_i\|^2)\). Each weight \(\|Pu_i\|^2\) lies in \([0,1]\) and their sum is at most \(k\) by the trace of \(P\). Moving weight to larger squared singular values can only increase captured energy, so at most the first \(k\) terms can be removed. When \(k\) reaches the rank the error is zero, with omitted singular values understood as zero.
\end{proof}

\begin{remark}\label{remark-best-low-rank-approximation}
The SVD is the most reliable coordinate system for a linear map because it uses orthonormal bases on both sides. It reveals rank, conditioning, least squares behavior, and low-dimensional structure at once.
\end{remark}

<!-- quality-consolidation -->

### Existence and geometry of the SVD

\begin{theorem}\label{theorem-existence-and-geometry-of-the-svd}
Every
\(A\in\mathbb C^{m\times n}\) has a factorization
\[
A=U\Sigma V^*,
\]
where \(U,V\) are unitary and \(\Sigma\) is rectangular diagonal with
\(\sigma_1\ge\cdots\ge\sigma_r>0\). The nonzero \(\sigma_i^2\) are the
eigenvalues of \(A^*A\).
\end{theorem}

\begin{proof}\label{proof-2}
The spectral theorem gives an
orthonormal eigenbasis \(v_i\) of the positive semidefinite matrix \(A^*A\),
with eigenvalues \(\sigma_i^2\). For \(\sigma_i>0\), set
\(u_i=Av_i/\sigma_i\). Then
\[
\langle u_i,u_j\rangle
=\frac{\langle v_i,A^*Av_j\rangle}{\sigma_i\sigma_j}
=\delta_{ij}.
\]
Complete the \(u_i\)'s and \(v_i\)'s to orthonormal bases. The identities
\(Av_i=\sigma_iu_i\) and \(Av_i=0\) on \(\ker A\) give the factorization.
\end{proof}

The unit sphere first rotates by \(V^*\), stretches independently by the
singular values, and rotates by \(U\). Hence its image is an ellipsoid with
principal semiaxes \(\sigma_i\).

### Pseudoinverse and least squares

Define
\[
A^+=V\Sigma^+U^*,
\]
where each nonzero \(\sigma_i\) is replaced by \(\sigma_i^{-1}\). Then
\(AA^+\) is the orthogonal projection onto \(\operatorname{range}A\), and
\(A^+A\) projects onto \((\ker A)^\perp\). Consequently \(A^+b\) is the
unique least-squares solution of minimum norm.

### Optimal low-rank approximation

\begin{theorem}[Eckart-Young-Mirsky]\label{theorem-eckart-young-mirsky}
If
\[
A_k=\sum_{i=1}^k\sigma_iu_iv_i^*,
\]
then among matrices \(B\) of rank at most \(k\),
\[
\|A-B\|_2\ge\sigma_{k+1},\qquad
\|A-B\|_F^2\ge\sum_{i>k}\sigma_i^2,
\]
with equality for \(B=A_k\).
\end{theorem}

\begin{proof}\label{proof-3}
Since
\(\dim\operatorname{span}(v_1,\ldots,v_{k+1})=k+1\), a rank-\(k\) map \(B\)
annihilates some unit vector \(x\) in this span. Therefore
\[
\|A-B\|_2\ge\|(A-B)x\|=\|Ax\|\ge\sigma_{k+1}.
\]
Unitary invariance and orthogonality of matrix entries give the Frobenius
bound by retaining at most \(k\) diagonal singular components.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For singular values \(5,3,1\), keeping one leaves spectral error 3 and Frobenius error \(\sqrt{10}\) by the discarded diagonal.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What rank retains at least 95 percent of squared Frobenius norm?

\begin{hint}
Compare cumulative squared singular values.
\end{hint}

\begin{solution}
The total is 35. Rank one captures \(25/35\), while rank two captures \(34/35>0.95\). Two is minimal by optimality of truncation.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 6–7 on orthogonality and operators on inner product spaces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
