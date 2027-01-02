---
layout: note-detail
breadcrumb_child_label_en: "18. Preconditioning"
breadcrumb_child_label_fr: "18. Préconditionnement"
breadcrumb_child_label_zh: "18. 预条件"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/krylov-subspace-methods/"
note_next_url: "/notes/numerical-analysis/fixed-point-iteration-bisection/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Evaluate a preconditioner.
{: .note-learning-goal}

Preconditioning changes the geometry of a linear system so that an iterative method sees a better conditioned problem.

### Preconditioned system

\begin{definition}\label{definition-preconditioned-system}
A preconditioner \(M\) approximates \(A\) but is easier to invert. One may solve \(M^{-1}Ax=M^{-1}b\), \(AM^{-1}y=b\), or a symmetrically preconditioned equivalent system.
\end{definition}

### Spectral clustering

\begin{proposition}\label{proposition-spectral-clustering}
For symmetric positive definite systems, a preconditioner spectrally equivalent to the matrix bounds the condition number of the symmetrically preconditioned operator. The preconditioner should also be cheap enough that each iteration remains affordable.
\end{proposition}

\begin{proof}\label{proof-of-proposition-spectral-clustering}
Suppose \(cM\preceq A\preceq CM\) with \(M\) positive definite and \(c>0\). Substitute \(x=M^{-1/2}v\) in the inequalities for the two quadratic forms. The Rayleigh quotient of \(M^{-1/2}AM^{-1/2}\) lies in \([c,C]\), hence its condition number is at most \(C/c\). This is useful when that ratio is small and applying the inverse preconditioner costs less than the work saved.
\end{proof}

### Incomplete factorization

\begin{definition}\label{definition-incomplete-factorization}
Incomplete LU or Cholesky factorization drops selected fill-in entries while approximating a direct factorization. The dropping rule balances memory, stability, and quality of approximation.
\end{definition}

### Multigrid principle

\begin{theorem}\label{theorem-multigrid-principle}
In a spectral two-grid model for the uniform one-dimensional Dirichlet Laplacian, one weighted Jacobi sweep and exact correction of the low sine modes contract the energy norm by at most \(1/3\), independent of the mesh size.
\end{theorem}

\begin{proof}\label{proof-of-theorem-multigrid-principle}
Consider the one-dimensional uniform Dirichlet Laplacian. On a sine mode of angle \(\theta\) its diagonal-scaled eigenvalue is \(1-\cos\theta\). Weighted Jacobi with weight \(2/3\) multiplies the error by \(1/3+(2/3)\cos\theta\), at most \(1/3\) in magnitude for \(\pi/2\le\theta\le\pi\). In an ideal spectral two-grid method choose the coarse space as all lower modes. Exact Galerkin correction removes their coefficients since the modes are energy-orthogonal, leaving a contraction at most \(1/3\) independently of mesh size. For geometric coarse grids an approximation estimate is needed to replace this exact spectral separation.
\end{proof}

### Problem dependence

\begin{remark}\label{remark-problem-dependence}
There is no universal preconditioner. Effective preconditioning uses structure: ellipticity, graph geometry, block variables, low-rank components, or statistical covariance models.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Equivalent systems and transformed geometry

Left, right, and split preconditioning solve
\[
M^{-1}Ax=M^{-1}b,\qquad
AM^{-1}y=b,\ x=M^{-1}y,
\]
or
\[
M_L^{-1}AM_R^{-1}y=M_L^{-1}b.
\]
The goal is not to approximate \(A^{-1}\) entrywise, but to make the transformed
operator easy for the chosen iteration while keeping applications of
\(M^{-1}\) cheap.

### Spectral equivalence for conjugate gradients

\begin{theorem}\label{theorem-spectral-equivalence-for-conjugate-gradients}
Let \(A,M\) be symmetric
positive definite and suppose
\[
c\,x^\top Mx
\le x^\top Ax
\le C\,x^\top Mx
\quad\text{for all }x.
\]
Then eigenvalues of \(M^{-1}A\) lie in \([c,C]\), so preconditioned CG obeys
\[
\frac{\|e_k\|_A}{\|e_0\|_A}
\le2\left(
\frac{\sqrt{C/c}-1}{\sqrt{C/c}+1}
\right)^k.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Generalized eigenvalues satisfy
\[
\lambda=\frac{x^\top Ax}{x^\top Mx},
\]
so the Rayleigh quotient lies in \([c,C]\). Apply the CG bound to the symmetric
matrix \(M^{-1/2}AM^{-1/2}\).
\end{proof}

### Classical preconditioners

- Jacobi scaling uses \(M=\operatorname{diag}(A)\) and corrects units.
- Incomplete LU or Cholesky drops fill during factorization; drop tolerance balances cost and quality.
- Multigrid smooths high-frequency error and corrects low-frequency error on coarse grids, ideally yielding mesh-independent iteration counts.
- Domain decomposition solves local subproblems and coordinates them through overlap or a coarse space.
- Deflation and low-rank corrections remove isolated troublesome spectral directions.

### Preconditioning normal and saddle-point systems

For least squares, preconditioning \(A\) before forming normal equations is
preferable to preconditioning \(A^\top A\) blindly. Saddle-point matrices
\[
\begin{pmatrix}A&B^\top\\B&0\end{pmatrix}
\]
need block preconditioners approximating \(A\) and the Schur complement
\(BA^{-1}B^\top\). Preserving symmetry and definiteness determines whether CG,
MINRES, or GMRES is applicable.

### Cost model

A stronger preconditioner is not automatically faster. Total work is
\[
\text{setup cost}
+(\text{iterations})\times
(\text{matrix, preconditioner, and communication cost}).
\]
In parallel computation, synchronization and data movement can dominate
floating-point operations. Reuse across related systems often justifies
expensive setup.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(A=\operatorname{diag}(1,100)\) and \(M=\operatorname{diag}(1,50)\), \(M^{-1}A\) has diagonal 1 and 2. The condition number falls to two.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Would a scalar multiple of the identity have the same effect?

\begin{hint}
Track the ratio.
\end{hint}

\begin{solution}
Both entries would scale equally. Their ratio stays 100, so no.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Trefethen and Bau, *Numerical Linear Algebra*, Part VI on iterative methods and Krylov spaces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
