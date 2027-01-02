---
layout: note-detail
breadcrumb_child_label_en: "19. Spectral theory for compact self-adjoint operators"
breadcrumb_child_label_fr: "19. Théorie spectrale des opérateurs compacts auto-adjoints"
breadcrumb_child_label_zh: "19. 紧自伴算子的谱理论"
note_back_url: "/notes/functional-analysis/"
note_prev_url: "/notes/functional-analysis/compact-operators/"
note_next_url: "/notes/functional-analysis/bounded-spectral-theorem-and-functional-calculus/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Distinguish an eigenvalue from a spectral limit.
{: .note-learning-goal}

Compact self-adjoint operators are the closest infinite-dimensional analogue of real symmetric matrices. Compactness produces eigenvectors, and self-adjointness makes the eigenspaces orthogonal.

### Quadratic form of a self-adjoint operator

For self-adjoint operators, the quadratic form \(\langle Tx,x\rangle\) contains spectral information. Maximizing it is the infinite-dimensional analogue of Rayleigh quotient arguments.

\begin{lemma}\label{lemma-quadratic-form-of-a-self-adjoint-operator}
If \(T=T^*\in\mathcal L(H)\), then \(\|T\|=\sup_{\|x\|=1}|\langle Tx,x\rangle|\).
\end{lemma}

\begin{proof}
The inequality \(\sup|\langle Tx,x\rangle|\le\|T\|\) is Cauchy-Schwarz. For the reverse inequality, use the polarization identity to express \(\langle Tx,y\rangle\) in terms of the quadratic form \(q(z)=\langle Tz,z\rangle\). Bounds on \(q\) over the unit sphere imply bounds on all matrix coefficients \(\langle Tx,y\rangle\), and taking the supremum over unit \(x,y\) gives \(\|T\|\le\sup_{\|z\|=1}|q(z)|\).
\end{proof}

### Existence of an eigenvalue

Compactness turns a maximizing sequence into a convergent subsequence. That compactness is what produces an eigenvector.

\begin{theorem}\label{theorem-existence-of-an-eigenvalue}
If \(T\ne0\) is compact and self-adjoint on a Hilbert space \(H\), then either \(\|T\|\) or \(-\|T\|\) is an eigenvalue.
\end{theorem}

\begin{proof}
Choose unit vectors \(x_n\) such that \(|\langle Tx_n,x_n\rangle|\to\|T\|\). Passing to \(-T\) if necessary, assume \(\langle Tx_n,x_n\rangle\to\|T\|\). Compactness gives a subsequence, still denoted \(x_n\), such that \(Tx_n\to y\).

Compute \(\|(T-\|T\|I)x_n\|^2=\|Tx_n\|^2-2\|T\|\langle Tx_n,x_n\rangle+\|T\|^2\). Since \(\|Tx_n\|\le\|T\|\) and the middle term tends to \(2\|T\|^2\), this norm tends to \(0\). Thus \(\|T x_n-\|T\|x_n\|\to0\). Because \(Tx_n\to y\) and \(\|T\|>0\), \(x_n\to y/\|T\|\). Letting \(n\to\infty\) gives \(T(y/\|T\|)=\|T\|(y/\|T\|)\), and the limit vector has norm \(1\).
\end{proof}

### Orthogonal eigenspaces

Self-adjointness makes eigenspaces for different eigenvalues orthogonal. This gives the decomposition its Hilbert-space geometry.

\begin{proposition}\label{proposition-orthogonal-eigenspaces}
If \(T=T^*\) and \(Tx=\lambda x\), \(Ty=\mu y\) with \(\lambda\ne\mu\), then \(x\perp y\). Nonzero eigenspaces of a compact operator are finite-dimensional.
\end{proposition}

\begin{proof}
\(\lambda\langle x,y\rangle=\langle Tx,y\rangle=\langle x,Ty\rangle=\overline{\mu}\langle x,y\rangle\), and the eigenvalues of a self-adjoint operator are real, so \((\lambda-\mu)\langle x,y\rangle=0\). If a nonzero eigenspace for \(\lambda\ne0\) were infinite-dimensional, its unit ball would contain a sequence without convergent subsequence; applying \(T=\lambda I\) on that eigenspace would contradict compactness.
\end{proof}

### Compact self-adjoint spectral theorem

The spectral theorem for compact self-adjoint operators is the precise diagonalization result that survives from finite-dimensional symmetric matrices.

\begin{theorem}\label{theorem-compact-self-adjoint-spectral-theorem}
Let \(T=T^*\) be compact on \(H\). There is an orthonormal set of eigenvectors \((e_j)\) for the nonzero eigenvalues \((\lambda_j)\) such that \(\lambda_j\to0\) if infinitely many occur, and \(H=\ker T\oplus\overline{\operatorname{span}}\{e_j\}\). Moreover \(Tx=\sum_j\lambda_j\langle x,e_j\rangle e_j\).
\end{theorem}

\begin{proof}
Use the eigenvalue-existence theorem on \(T\) to obtain an eigenvector for an eigenvalue of maximal absolute value. The orthogonal complement of its eigenspace is invariant under \(T\), because self-adjointness gives \(\langle Tx,e\rangle=\langle x,Te\rangle=0\). Repeat on the invariant complement. Nonzero eigenspaces are finite-dimensional, so choose orthonormal bases inside each.

If the process leaves a reducing subspace \(K\) on which \(T\) has no nonzero eigenvalue, then the restriction of \(T\) to \(K\) must be zero, otherwise the existence theorem would produce one. Nonzero eigenvalues can accumulate only at \(0\); if \(|\lambda_j|\ge\varepsilon>0\) for infinitely many orthonormal eigenvectors, compactness of \(T\) would make \((\lambda_je_j)\) have a convergent subsequence, impossible because these vectors stay separated. The expansion follows from the orthogonal decomposition and continuity of \(T\).
\end{proof}

### Positive compact operators

Positivity orders the spectrum and makes quadratic-form estimates especially transparent.

\begin{corollary}\label{corollary-positive-compact-operators}
If \(T\) is compact, self-adjoint, and positive, then all nonzero eigenvalues are positive and \(T\) has a positive square root \(T^{1/2}\) given by \(T^{1/2}x=\sum_j\lambda_j^{1/2}\langle x,e_j\rangle e_j\).
\end{corollary}

\begin{proof}
For an eigenvector \(e\), \(\lambda\|e\|^2=\langle Te,e\rangle\ge0\), so \(\lambda\ge0\). The displayed series defines a bounded operator because \(\sup_j\lambda_j^{1/2}<\infty\). Squaring it on the orthogonal decomposition gives \(T\), and positivity is immediate from the coefficients.
\end{proof}

### Mercer-type intuition

Kernel operators provide a concrete image: compact self-adjoint operators behave like infinite matrices with eigenfunction expansions.

\begin{example}\label{example-mercer-type-intuition}
Symmetric compact integral operators are infinite-dimensional analogues of symmetric matrices. The eigenfunction expansion diagonalizes the kernel in \(L^2\), and truncating the expansion gives finite-rank approximations.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Multiplication by \(1/k\) on \(\ell^2\) has trivial kernel, yet zero lies in the spectrum because the images of unit vectors have norms tending to zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the eigenspace at \(1/3\).

\begin{hint}
Inspect each coordinate.
\end{hint}

\begin{solution}
The equation \((1/k-1/3)x_k=0\) forces every coordinate except the third to vanish. The eigenspace is spanned by \(e_3\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Brezis, *Functional Analysis, Sobolev Spaces and Partial Differential Equations*, Chapter 6 on compact operators and spectral theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
