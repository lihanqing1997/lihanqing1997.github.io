---
layout: note-detail
breadcrumb_child_label_en: "16. Iterative methods for linear systems"
breadcrumb_child_label_fr: "16. Méthodes itératives pour systèmes linéaires"
breadcrumb_child_label_zh: "16. 线性方程组的迭代方法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/eigenvalue-problems/"
note_next_url: "/notes/numerical-analysis/krylov-subspace-methods/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Distinguish asymptotic decay from transient growth.
{: .note-learning-goal}

Iterative methods replace exact factorization by a sequence of approximate solutions, which is essential for large sparse systems.

### Stationary iteration

\begin{definition}\label{definition-stationary-iteration}
A stationary linear iteration has the form \(x_{k+1}=Gx_k+c\). It converges for every initial point exactly when the spectral radius \(\rho(G)\lt1\).
\end{definition}

### Jacobi and Gauss-Seidel

\begin{proposition}\label{proposition-jacobi-and-gauss-seidel}
Splitting \(A=D-L-U\) gives Jacobi and Gauss-Seidel iterations by solving with different easy parts of \(A\). Strict row diagonal dominance suffices for both. Positive definiteness alone does not guarantee Jacobi convergence.
\end{proposition}

\begin{proof}\label{proof-of-proposition-jacobi-and-gauss-seidel}
Rearranging \(Ax=b\) gives Jacobi \(Dx^+=(L+U)x+b\) and Gauss–Seidel \((D-L)x^+=Ux+b\). With strict row dominance \(q=\max_i\sum_{j\ne i}|a_{ij}|/|a_{ii}|<1\). Jacobi reduces the max error by at least the factor \(q\). Gauss–Seidel uses already updated lower components, each bounded by the old maximum by induction on rows, giving the same upper bound. For positive definiteness alone take a three-by-three matrix with ones on the diagonal and \(3/4\) elsewhere. Its eigenvalues are \(5/2,1/4,1/4\) but Jacobi has eigenvalue \(-3/2\) on the constant vector.
\end{proof}

### Residual correction

\begin{definition}\label{definition-residual-correction}
Most iterative methods can be read as repeatedly correcting the residual \(r_k=b-Ax_k\). A good correction approximately solves \(Ae_k=r_k\) without solving the full system exactly.
\end{definition}

### Conjugate gradient

\begin{theorem}\label{theorem-conjugate-gradient}
For symmetric positive definite \(A\), conjugate gradient minimizes the \(A\)-norm of the error over \(x_0+\mathcal K_k(A,r_0)\). Its convergence depends on the distribution of eigenvalues, especially the effective condition number.
\end{theorem}

\begin{proof}\label{proof-of-theorem-conjugate-gradient}
Orthogonalize the Krylov directions in the \(A\) inner product, as in conjugate gradients in exact arithmetic. Each line minimization eliminates the corresponding error component without affecting earlier ones. Thus \(x^*-x_k\) is \(A\)-orthogonal to the Krylov space. For any competing displacement \(w\) in that space, \(\|x^*-x_k-w\|_A^2=\|x^*-x_k\|_A^2+\|w\|_A^2\). The possible errors are \(p(A)(x^*-x_0)\) with \(p(0)=1\) and degree at most \(k\), since \(r_0=A(x^*-x_0)\). Diagonalization bounds their relative energy norm by \(\max_i|p(\lambda_i)|\), displaying the spectral dependence.
\end{proof}

### Stopping rules

\begin{remark}\label{remark-stopping-rules}
A small residual is not the same as a small error unless conditioning is controlled. Practical stopping rules combine relative residuals, preconditioned residuals, iteration budgets, and the accuracy required by the outer problem.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Stationary iterations

Split \(A=M-N\) with easily invertible \(M\). The iteration
\[
x_{k+1}=M^{-1}Nx_k+M^{-1}b
\]
has error
\[
e_{k+1}=Ge_k,\qquad G=M^{-1}N.
\]

\begin{theorem}\label{theorem-stationary-iterations}
A stationary iteration
converges for every initial vector if and only if
\[
\rho(G)<1.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Convergence for every initial
error is equivalent to \(G^k\to0\). If \(G^k\to0\), every eigenvalue satisfies
\(\lambda^k\to0\), so \(\rho(G)<1\). Conversely, put \(G\) in Jordan form.
Every block contributes a polynomial in \(k\) times \(|\lambda|^k\), which
tends to zero when all \(|\lambda|<1\).
\end{proof}

### Jacobi and Gauss--Seidel

With \(A=D-L-U\), Jacobi uses \(M=D\), while Gauss--Seidel uses
\(M=D-L\). Strict row diagonal dominance guarantees convergence of both.
For symmetric positive definite \(A\), Gauss--Seidel converges; Jacobi needs
additional spectral conditions.

\begin{proposition}[diagonal dominance]\label{proposition-diagonal-dominance}
If
\[
|a_{ii}|>\sum_{j\ne i}|a_{ij}|
\quad\text{for every }i,
\]
then the Jacobi iteration matrix has
\(\|G_J\|_\infty<1\).
\end{proposition}

\begin{proof}\label{proof-2}
Row \(i\) of \(G_J\) has
off-diagonal entries \(-a_{ij}/a_{ii}\), so its absolute row sum is strictly
below one.
\end{proof}

### Richardson iteration

For symmetric positive definite \(A\),
\[
x_{k+1}=x_k+\omega(b-Ax_k)
\]
converges when \(0<\omega<2/\lambda_{\max}\). The optimal fixed step is
\[
\omega_*=\frac{2}{\lambda_{\min}+\lambda_{\max}},
\]
with contraction factor
\[
\frac{\kappa_2(A)-1}{\kappa_2(A)+1}.
\]
This is gradient descent on
\(\tfrac12x^\top Ax-b^\top x\); poor conditioning makes contours elongated and
slows convergence.

### Residuals and stopping

The residual satisfies \(r_k=Ae_k\), so
\[
\frac{\|e_k\|}{\|x\|}
\le\kappa(A)\frac{\|r_k\|}{\|b\|}.
\]
A residual tolerance should therefore account for conditioning and data error.
Iteration beyond the noise floor can waste work or amplify model error. For
preconditioned systems, monitor a norm tied to the original residual, not only
the transformed recurrence.

### Asynchronous iterations

For contractions in a monotone norm, coordinates may be updated with bounded
delays and fair scheduling while retaining convergence. This supports parallel
relaxation. Without contraction or with unbounded stale data, asynchronous
updates can diverge even if synchronous iteration converges.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
An iteration matrix with rows \((0,10),(0,0)\) sends \(e_2\) to \(10e_1\) and then zero. Its square vanishes.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can the Euclidean operator norm exceed one despite convergence?

\begin{hint}
Use the first step.
\end{hint}

\begin{solution}
The image of a unit vector has norm ten, yet every error vanishes after two steps. A norm below one is sufficient only.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Trefethen and Bau, *Numerical Linear Algebra*, Part VI on iterative methods and Krylov spaces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
