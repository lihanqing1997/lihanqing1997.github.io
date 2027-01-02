---
layout: note-detail
breadcrumb_child_label_en: "15. Eigenvalue problems"
breadcrumb_child_label_fr: "15. Problèmes aux valeurs propres"
breadcrumb_child_label_zh: "15. 特征值问题"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/least-squares-problems/"
note_next_url: "/notes/numerical-analysis/iterative-methods-linear-systems/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Estimate power iteration speed.
{: .note-learning-goal}

Eigenvalue algorithms approximate invariant directions and spectra. The symmetric case is far better behaved than the general non-normal case.

### Eigenvalue problem

\begin{definition}\label{definition-eigenvalue-problem}
The eigenvalue problem asks for \((\lambda,v)\) with \(Av=\lambda v\) and \(v\ne0\). The numerical problem may seek one eigenpair, a few extreme eigenpairs, or a Schur form containing all eigenvalues.
\end{definition}

### Power method

\begin{proposition}\label{proposition-power-method}
If \(A\) has a simple nonzero dominant eigenvalue strictly separated in modulus and \(x\) has nonzero spectral projection onto it, normalized powers approach its eigenline. Their sign or complex phase may still change.
\end{proposition}

\begin{proof}\label{proof-of-proposition-power-method}
Decompose \(x=cv+w\) into the dominant right eigenvector and the invariant sum of the other generalized eigenspaces. Here \(c\ne0\). In Jordan coordinates terms of \(\lambda_1^{-k}A^kw\) are bounded by constants times a fixed polynomial in \(k\) times \((|\lambda_i|/|\lambda_1|)^k\) for nonzero subdominant eigenvalues. Nilpotent blocks vanish eventually. Each remaining ratio is below one, so the scaled vector tends to \(cv\). Dividing by its length preserves the line, while a negative dominant eigenvalue can alternate signs.
\end{proof}

### QR algorithm

\begin{theorem}\label{theorem-qr-algorithm}
The QR algorithm repeatedly factors \(A_k=Q_kR_k\) and sets \(A_{k+1}=R_kQ_k\). With shifts and preliminary Hessenberg reduction, it is the standard stable method for dense eigenvalue computation.
\end{theorem}

\begin{proof}\label{proof-of-theorem-qr-algorithm}
Orthogonality gives \(Q_k^*A_kQ_k=R_kQ_k\), so the iteration preserves the characteristic polynomial by similarity. If \(A_k-\sigma I=Q_kR_k\), adding \(\sigma I\) after reversal gives the same similarity identity. Hessenberg reduction is another orthogonal similarity. Products of these changes of basis have norm one, explaining their role in avoiding amplification from the basis changes themselves. Convergence rates still depend on shifts and spectral separation.
\end{proof}

### Symmetric perturbation

\begin{proposition}\label{proposition-symmetric-perturbation}
For symmetric matrices, eigenvalues are Lipschitz in operator norm: \(\max_j |\widehat\lambda_j-\lambda_j|\le \|E\|_2\) after suitable ordering. Eigenvectors require eigenvalue gaps for stability.
\end{proposition}

\begin{proof}\label{proof-of-proposition-symmetric-perturbation}
For a unit vector \(x\), \(|x^\top E x|\le\|E\|_2\). Thus on each subspace the extreme Rayleigh quotients change by at most that amount. The min–max formula over subspaces gives the ordered eigenvalue bound in both directions. To see the role of gaps compare \(\operatorname{diag}(0,\epsilon)\) with \(\operatorname{diag}(\epsilon,0)\). The perturbation norm is \(\epsilon\) while the leading eigenlines are orthogonal.
\end{proof}

### Pseudospectra

\begin{remark}\label{remark-pseudospectra}
For non-normal matrices, eigenvalues can be much more sensitive than the norm of the perturbation suggests. Pseudospectra visualize where eigenvalues of nearby matrices may lie and are often more informative than the spectrum alone.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Power and inverse iteration

If \(A\) is diagonalizable with
\(|\lambda_1|>|\lambda_2|\ge\cdots\) and the starting vector has a nonzero
component in \(v_1\), normalized power iteration converges in direction at rate
\[
O\!\left(\left|\frac{\lambda_2}{\lambda_1}\right|^k\right).
\]
Inverse iteration on \(A-\mu I\) targets the eigenvalue nearest the shift
\(\mu\). Factoring once and solving repeatedly is more stable than explicitly
forming the inverse.

### Rayleigh quotients

\begin{proposition}\label{proposition-rayleigh-quotients}
For symmetric \(A\), the
Rayleigh quotient
\[
\rho(x)=\frac{x^\top Ax}{x^\top x}
\]
satisfies
\[
\lambda_{\min}\le\rho(x)\le\lambda_{\max},
\]
and its stationary points on the unit sphere are eigenvectors.
\end{proposition}

\begin{proof}\label{proof-1}
Expand
\(x=\sum_ic_iv_i\) in an orthonormal eigenbasis:
\[
\rho(x)=\frac{\sum_i\lambda_i|c_i|^2}{\sum_i|c_i|^2},
\]
a convex combination of eigenvalues. Lagrange stationarity of
\(x^\top Ax\) under \(x^\top x=1\) gives \(Ax=\lambda x\).
\end{proof}

### QR iteration

Unshifted QR factors
\[
A_k=Q_kR_k,\qquad A_{k+1}=R_kQ_k=Q_k^\top A_kQ_k.
\]
Thus every iterate is orthogonally similar to \(A\). For symmetric matrices,
preliminary Householder reduction to tridiagonal form costs \(O(n^3)\), while
each implicit shifted QR step costs \(O(n)\). Wilkinson shifts accelerate
deflation and usually give cubic convergence near a simple eigenvalue.

### An eigenvalue displacement bound {#symmetric-perturbation-1}

\begin{theorem}[Weyl]\label{theorem-weyl}
For symmetric
\(A,E\), ordered eigenvalues satisfy
\[
|\lambda_i(A+E)-\lambda_i(A)|\le\|E\|_2.
\]
\end{theorem}

\begin{proof}\label{proof-2}
The Courant--Fischer min--max
formula and
\(|x^\top Ex|\le\|E\|_2\|x\|^2\) give upper and lower inequalities for each
ordered eigenvalue.
\end{proof}

### Invariant subspaces

Individual eigenvectors are unstable when eigenvalues are clustered, but
the invariant subspace for an isolated cluster can be stable. Davis--Kahan
gives, schematically,
\[
\|\sin\Theta(\widehat U,U)\|_2
\le\frac{\|E\|_2}{\operatorname{gap}},
\]
where the denominator separates the target cluster from the rest of the
spectrum. Statistical PCA error bounds are instances of this theorem.

### Nonnormal matrices

Schur factorization \(A=QTQ^*\) is always available and stable, whereas an
eigenvector matrix may be ill conditioned. For nonnormal problems, pseudospectra
and Schur vectors are often more meaningful than raw eigenvectors. A small
backward error in \(A\) can still produce a large eigenvalue forward error.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(\operatorname{diag}(4,2)\) starting from \((1,1)\), the smaller-to-larger component ratio after \(k\) steps is \(2^{-k}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How many steps make it below 0.01?

\begin{hint}
Compare consecutive powers of two.
\end{hint}

\begin{solution}
Six steps give \(1/64>0.01\). Seven give \(1/128<0.01\), the first successful step.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Trefethen and Bau, *Numerical Linear Algebra*, Part V on eigenvalues.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
