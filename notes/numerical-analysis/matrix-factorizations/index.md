---
layout: note-detail
breadcrumb_child_label_en: "13. Matrix factorizations"
breadcrumb_child_label_fr: "13. Factorisations matricielles"
breadcrumb_child_label_zh: "13. 矩阵分解"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/direct-methods-linear-systems/"
note_next_url: "/notes/numerical-analysis/least-squares-problems/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Recover a Cholesky factor.
{: .note-learning-goal}

Matrix factorizations expose geometry: triangular factors encode elimination, orthogonal factors preserve lengths, and singular values reveal rank and conditioning.

### QR factorization

\begin{definition}\label{definition-qr-factorization}
A QR factorization writes \(A=QR\), where \(Q\) has orthonormal columns and \(R\) is upper triangular. Householder reflections and Givens rotations compute QR while preserving Euclidean norms.
\end{definition}

### Cholesky factorization

\begin{proposition}\label{proposition-cholesky-factorization}
If \(A\) is symmetric positive definite, then \(A=LL^\top\) with \(L\) lower triangular and positive diagonal. Cholesky is efficient and stable for positive definite systems, but it is not a remedy for indefiniteness.
\end{proposition}

\begin{proof}\label{proof-of-proposition-cholesky-factorization}
Apply the [Schur complement proof](/notes/linear-algebra/positive-definite-matrices/#theorem-cholesky-factorization) over the reals. Positive definiteness gives a positive pivot at each stage and a positive definite smaller Schur complement. Updating only the stored triangle halves the leading elimination work.

For a completed floating-point factorization the dot products, divisions and square roots each contribute rounding factors to the identities \(a_{ij}=\sum_{k\le j}l_{ik}l_{jk}\) for \(i\ge j\). The product bound of Chapter 12 gives a componentwise residual at most \(\gamma_{cn}|\widehat L||\widehat L|^\top\), counting a rounded square root twice after squaring. A zero or negative computed pivot prevents this argument from guaranteeing completion.
\end{proof}

### Singular value decomposition

\begin{theorem}\label{theorem-singular-value-decomposition}
Every real matrix has an SVD \(A=U\Sigma V^\top\), with orthogonal \(U,V\) and nonnegative singular values on the diagonal of \(\Sigma\). Singular values determine operator norm, rank, numerical rank, and least-squares sensitivity.
\end{theorem}

\begin{proof}\label{proof-of-theorem-singular-value-decomposition}
Apply the [SVD construction](/notes/linear-algebra/singular-value-decomposition/#theorem-the-singular-value-decomposition) over the reals. Each positive singular direction is scaled by its singular value and a zero direction is killed, so rank counts the positive entries and norm takes their maximum. A chosen numerical cutoff counts retained entries. Least squares divides data components by retained values, so a small retained value can amplify noise.
\end{proof}

### Rank-revealing factorizations

\begin{definition}\label{definition-rank-revealing-factorizations}
A rank-revealing factorization separates numerically large directions from small ones. The goal is not exact algebraic rank, which is unstable under perturbation, but a scale-dependent effective rank.
\end{definition}

### Orthogonality as stability

\begin{remark}\label{remark-orthogonality-as-stability}
Algorithms built from orthogonal transformations are favored because they do not magnify Euclidean errors. This is why QR and SVD are preferred over normal equations in ill-conditioned least-squares problems.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Reduced factors for tall matrices {#qr-factorization-1}

For \(A\in\mathbb R^{m\times n}\), \(m\ge n\), a reduced QR factorization is
\[
A=QR,\qquad Q^\top Q=I_n,
\]
with \(R\) upper triangular. Householder reflectors
\[
H=I-2vv^\top/(v^\top v)
\]
zero a column tail while preserving Euclidean norms.

\begin{proposition}\label{proposition-qr-factorization}
If \(A\) has full column
rank, the reduced QR factorization with positive diagonal entries of \(R\) is
unique.
\end{proposition}

\begin{proof}\label{proof-1}
If
\(Q_1R_1=Q_2R_2\), then
\[
Q_2^\top Q_1=R_2R_1^{-1}.
\]
The left side is orthogonal and the right side upper triangular. An upper
triangular orthogonal matrix is diagonal with entries \(\pm1\); positivity of
both \(R\) diagonals forces the identity.
\end{proof}

Householder QR is backward stable. Modified Gram--Schmidt is usually
acceptable but loses orthogonality proportional to \(\kappa(A)u\);
classical Gram--Schmidt can lose it proportional to \(\kappa(A)^2u\) unless
reorthogonalized.

### Orthogonal factors and singular directions {#singular-value-decomposition-1}

\begin{theorem}[SVD]\label{theorem-svd}
Every
\(A\in\mathbb R^{m\times n}\) has
\[
A=U\Sigma V^\top,
\]
where \(U,V\) are orthogonal and
\(\sigma_1\ge\cdots\ge\sigma_r>0\) are the positive singular values. For rank \(r>0\),
\[
\|A\|_2=\sigma_1,\qquad
\|A^\dagger\|_2=\sigma_r^{-1}.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-svd}
Diagonalize the real symmetric positive semidefinite \(A^\top A\) with orthonormal eigenvectors \(v_i\) and eigenvalues \(\sigma_i^2\). For \(\sigma_i>0\) put \(u_i=Av_i/\sigma_i\). Their inner products are \(v_i^\top A^\top Av_j/(\sigma_i\sigma_j)=\delta_{ij}\). For zero eigenvalues \(Av_i=0\) by its squared norm. Complete the left list to an orthonormal basis. This gives the claimed product. Orthogonal factors preserve norm, while the largest absolute diagonal entry gives the norm of the rectangular diagonal matrix. The pseudoinverse reverses the factors and reciprocates just positive entries, giving \(1/\sigma_r\). At rank zero both norms are zero.
\end{proof}

The SVD exposes rank, null spaces, conditioning, and least-squares geometry.
It is more expensive than QR but is the reliable choice near rank deficiency.

### Optimal low-rank approximation

\begin{theorem}[Eckart--Young--Mirsky]\label{theorem-eckart-young-mirsky}
Let
\[
A_k=\sum_{j=1}^k\sigma_ju_jv_j^\top.
\]
Then among matrices of rank at most \(k\),
\[
\min_{\operatorname{rank}B\le k}\|A-B\|_2=\sigma_{k+1},
\]
\[
\min_{\operatorname{rank}B\le k}\|A-B\|_{\mathrm F}
=\left(\sum_{j>k}\sigma_j^2\right)^{1/2}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
\(A_k\) attains the displayed
errors by orthogonality. For any rank-\(k\) \(B\), its null space intersects
\(\operatorname{span}(v_1,\ldots,v_{k+1})\) nontrivially; for a unit vector
\(x\) in that intersection,
\[
\|(A-B)x\|=\|Ax\|\ge\sigma_{k+1}.
\]
The Frobenius claim follows from unitary invariance and the corresponding
singular-value inequality.
\end{proof}

### Pivoting and numerical rank {#rank-revealing-factorizations-1}

Column-pivoted QR,
\[
AP=QR,
\]
orders columns to expose numerical rank. Strong rank-revealing QR controls
blocks of \(R\) relative to singular values. Randomized range finding computes
\(Y=A\Omega\), orthonormalizes it, and factors \(Q^\top A\); oversampling and
power iterations improve accuracy when singular values decay slowly.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For symmetric diagonal entries 4 and 5 with off-diagonal 2, the lower factor has rows \((2,0),(1,2)\) since \(5-1=4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Change the last diagonal to one. What happens?

\begin{hint}
Recompute the last pivot.
\end{hint}

\begin{solution}
The pivot becomes zero. The matrix is singular and has no Cholesky factor with strictly positive diagonal.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Trefethen and Bau, *Numerical Linear Algebra*, Parts I and II on factorizations and least squares.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
