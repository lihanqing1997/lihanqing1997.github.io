---
layout: note-detail
breadcrumb_child_label_en: "14. Least squares problems"
breadcrumb_child_label_fr: "14. Problèmes de moindres carrés"
breadcrumb_child_label_zh: "14. 最小二乘问题"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/matrix-factorizations/"
note_next_url: "/notes/numerical-analysis/eigenvalue-problems/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Measure the cost of normal equations.
{: .note-learning-goal}

Least squares is both a geometric projection problem and a basic numerical subroutine for data fitting, inverse problems, and discretized equations.

### Linear least squares

\begin{definition}\label{definition-linear-least-squares}
The linear least-squares problem seeks \(x\) minimizing \(\|Ax-b\|_2\). If \(A\) has full column rank, the solution is unique and satisfies the normal equations \(A^\top A x=A^\top b\).
\end{definition}

### Orthogonal projection

\begin{proposition}\label{proposition-orthogonal-projection}
The residual \(r=b-A\widehat x\) of a least-squares solution is orthogonal to the column space of \(A\). Thus least squares computes the orthogonal projection of \(b\) onto \(\operatorname{col}(A)\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-orthogonal-projection}
For a minimizer vary \(\widehat x\) in direction \(v\). The derivative of squared residual at zero is \(-2v^\top A^\top r\). Vanishing for all directions gives \(A^\top r=0\). Conversely for any perturbation the squared residual becomes \(\|r\|^2+\|Av\|^2\) by orthogonality. Thus the fitted vector is exactly the projection.
\end{proof}

### Normal equations warning

\begin{theorem}\label{theorem-normal-equations-warning}
Solving least squares through \(A^\top A\) squares the condition number: \(\kappa(A^\top A)=\kappa(A)^2\). QR or SVD methods are therefore preferred when numerical accuracy matters.
\end{theorem}

\begin{proof}\label{proof-of-theorem-normal-equations-warning}
For full column rank, the eigenvalues of \(A^\top A\) are the squared singular values of \(A\). The spectral condition number is the largest divided by the smallest, hence \((\sigma_1/\sigma_n)^2\). For rank deficiency the Gram matrix is singular. QR avoids explicitly replacing the singular values by their squares since \(\|Rx\|=\|Ax\|\) for an orthonormal reduced factor.
\end{proof}

### Rank deficiency

\begin{definition}\label{definition-rank-deficiency}
When \(A\) is rank deficient or nearly rank deficient, the minimum-norm least-squares solution is expressed by the pseudoinverse \(A^+b\). Truncated SVD gives a regularized version by discarding small singular directions.
\end{definition}

### Weighted and generalized least squares

\begin{remark}\label{remark-weighted-and-generalized-least-squares}
Weighted least squares changes the geometry of the residual norm. In statistical problems this geometry is often determined by the covariance of the noise, but the numerical question remains how to solve the resulting system stably.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Projection and normal equations

For full-column-rank \(A\in\mathbb R^{m\times n}\),
\[
\widehat x=\arg\min_x\|Ax-b\|_2
\]
is characterized by
\[
A^\top(A\widehat x-b)=0.
\]
Thus \(A\widehat x\) is the orthogonal projection of \(b\) onto
\(\operatorname{col}(A)\).

\begin{theorem}\label{theorem-projection-and-normal-equations}
If \(A=QR\) is reduced QR,
\[
\widehat x=R^{-1}Q^\top b,\qquad
r=b-A\widehat x=(I-QQ^\top)b.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Orthogonal invariance gives
\[
\|Ax-b\|_2^2
=\|Rx-Q^\top b\|_2^2+\|(I-QQ^\top)b\|_2^2.
\]
The first term is uniquely minimized at \(Rx=Q^\top b\).
\end{proof}

### Why normal equations can lose accuracy

Forming \(A^\top A\) squares the spectral condition number:
\[
\kappa_2(A^\top A)=\kappa_2(A)^2.
\]
Cholesky on the normal equations can therefore lose roughly twice as many
digits as QR. QR is the standard stable method; SVD is preferable when rank is
uncertain.

### Rank deficiency and minimum norm

With SVD \(A=U\Sigma V^\top\),
\[
A^\dagger=V\Sigma^\dagger U^\top,
\qquad
x^\dagger=A^\dagger b
\]
is the unique least-squares solution of minimum Euclidean norm. Components
along small singular values are amplified by \(1/\sigma_j\), exposing both
ill-conditioning and the need for regularization.

### Statistical covariance and leverage

In \(b=Ax+\varepsilon\), \(E\varepsilon=0\),
\(\operatorname{Cov}(\varepsilon)=\sigma^2I\),
\[
\operatorname{Cov}(\widehat x)=\sigma^2(A^\top A)^{-1}.
\]
The hat matrix \(H=A(A^\top A)^{-1}A^\top=QQ^\top\) has leverage scores
\(h_{ii}\). Large leverage marks observations that strongly affect the fitted
subspace. Computing \(H\) explicitly is unnecessary; row norms of \(Q\) give
its diagonal.

### Regularized least squares

Tikhonov regularization solves
\[
\min_x\|Ax-b\|_2^2+\lambda\|Lx\|_2^2,
\]
equivalently the augmented system
\[
\min_x
\left\|
\begin{pmatrix}A\\\sqrt\lambda L\end{pmatrix}x
-\begin{pmatrix}b\\0\end{pmatrix}
\right\|_2.
\]
Solving the augmented problem by QR avoids forming
\(A^\top A+\lambda L^\top L\) and retains a clean backward-error analysis.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A design with singular values 10 and 0.1 has condition number 100. Its Gram matrix has eigenvalues 100 and 0.01, giving condition number 10,000.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if the smaller singular value halves?

\begin{hint}
Square the new ratio.
\end{hint}

\begin{solution}
The design condition number becomes 200. The Gram condition number becomes 40,000, four times the original.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Trefethen and Bau, *Numerical Linear Algebra*, Parts I and II on factorizations and least squares.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
