---
layout: note-detail
breadcrumb_child_label_en: "16. Matrix norms and condition numbers"
breadcrumb_child_label_fr: "16. Normes matricielles et conditionnement"
breadcrumb_child_label_zh: "16. 矩阵范数与条件数"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/positive-definite-matrices/"
note_next_url: "/notes/linear-algebra/dual-spaces-and-adjoints/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Relate conditioning to a sensitive direction.
{: .note-learning-goal}

Norms measure size. Condition numbers measure how much a problem can amplify errors before any algorithmic mistakes are made.

### Vector norms and matrix norms

\begin{definition}\label{definition-vector-norms-and-matrix-norms}
A norm on a vector space is a function \(\|\cdot\|\) satisfying positivity, homogeneity, and the triangle inequality. A matrix norm is a norm on a matrix space. A matrix norm is subordinate to vector norms if
\[
\|A\|=\max_{x\ne0}\frac{\|Ax\|}{\|x\|}.
\]
\end{definition}

\begin{example}\label{example-vector-norms-and-matrix-norms}
Common vector norms are \(\|x\|_1=\sum_i|x_i|\), \(\|x\|_2=(\sum_i|x_i|^2)^{1/2}\), and \(\|x\|_\infty=\max_i|x_i|\). Their subordinate matrix norms include the maximum column-sum norm, the spectral norm, and the maximum row-sum norm.
\end{example}

### Spectral and Frobenius norms

\begin{proposition}\label{proposition-spectral-and-frobenius-norms}
If \(A\) has singular values \(\sigma_1\ge\cdots\), then
\[
\|A\|_2=\sigma_1,
\qquad
\|A\|_F=\left(\sum_i\sigma_i^2\right)^{1/2}=\big(\operatorname{tr}(A^*A)\big)^{1/2}.
\]
The spectral norm is subordinate to the Euclidean vector norm; the Frobenius norm comes from an inner product on matrices.
\end{proposition}

\begin{proof}
Use the SVD \(A=U\Sigma V^*\). Unitary factors preserve Euclidean norm, so \(\|Ax\|=\|\Sigma V^*x\|\le\sigma_1\|x\|\), with equality at the first right singular vector. The Frobenius formula follows from \(\operatorname{tr}(A^*A)=\operatorname{tr}(V\Sigma^*\Sigma V^*)=\sum_i\sigma_i^2\).
\end{proof}

### Equivalence of norms

\begin{theorem}\label{theorem-equivalence-of-norms}
On a finite-dimensional vector space, any two norms are equivalent: for norms \(\|\cdot\|_a\) and \(\|\cdot\|_b\), there exist constants \(c,C\gt0\) such that
\[
c\|x\|_a\le\|x\|_b\le C\|x\|_a
\]
for all \(x\).
\end{theorem}

\begin{proof}
Identify the space with \(F^n\). The unit sphere for \(\|\cdot\|_a\) is compact in Euclidean coordinates, and \(\|x\|_b\) is continuous. It therefore attains a positive minimum and finite maximum on that sphere. Homogeneity extends the inequalities to all nonzero vectors.
\end{proof}

### Condition number of a linear system

\begin{definition}\label{definition-condition-number-of-a-linear-system}
For an invertible matrix \(A\), the condition number in a subordinate norm is
\[
\kappa(A)=\|A\|\|A^{-1}\|.
\]
In the Euclidean norm, \(\kappa_2(A)=\sigma_{\max}(A)/\sigma_{\min}(A)\).
\end{definition}

\begin{theorem}\label{theorem-condition-number-of-a-linear-system}
If \(Ax=b\), \(A(x+\delta x)=b+
\delta b\), and \(A\) is invertible, then
\[
\frac{\|\delta x\|}{\|x\|}\le \kappa(A)\frac{\|\delta b\|}{\|b\|}.
\]
Thus \(\kappa(A)\) bounds the relative amplification of data error.
\end{theorem}

\begin{proof}
Since \(\delta x=A^{-1}\delta b\), \(\|\delta x\|\le\|A^{-1}\|\|\delta b\|\). Also \(\|b\|=\|Ax\|\le\|A\|\|x\|\), so \(1/\|x\|\le\|A\|/\|b\|\). Multiplying gives the bound.
\end{proof}

### Near singularity

\begin{remark}\label{remark-near-singularity}
A large condition number means the matrix is close to singular relative to its scale. In the spectral norm, the distance from \(A\) to the set of singular matrices is \(\sigma_{\min}(A)\). Thus ill conditioning is not an algorithmic defect; it is geometric instability in the problem itself.
\end{remark}

<!-- quality-consolidation -->

### Forward error, backward error, and conditioning

For \(Ax=b\) with \(A\) invertible, perturb
\((A+\Delta A)(x+\Delta x)=b+\Delta b\). If
\(\|A^{-1}\Delta A\|<1\), then
\[
\frac{\|\Delta x\|}{\|x\|}
\le
\frac{\kappa(A)}
{1-\kappa(A)\|\Delta A\|/\|A\|}
\left(
\frac{\|\Delta A\|}{\|A\|}
+\frac{\|\Delta b\|}{\|b\|}
\right),
\]
where \(\kappa(A)=\|A\|\|A^{-1}\|\).

\begin{proof}
Rearrangement gives
\[
(I+A^{-1}\Delta A)\Delta x
=A^{-1}(\Delta b-\Delta A\,x).
\]
The Neumann-series estimate
\[
\|(I+E)^{-1}\|\le(1-\|E\|)^{-1}
\]
and \(\|b\|\le\|A\|\|x\|\) yield the bound.
\end{proof}

Conditioning belongs to the mathematical problem; backward stability
belongs to the algorithm. A backward-stable solver returns the exact solution
to nearby data. Its forward error is small only when the underlying problem
is also well conditioned.

\begin{proposition}\label{proposition-forward-error-backward-error-and-conditioning}
In the spectral norm,
\[
\kappa_2(A)=\frac{\sigma_{\max}(A)}{\sigma_{\min}(A)}
\]
and
\[
\operatorname{dist}_2(A,\{\text{singular matrices}\})
=\sigma_{\min}(A).
\]
\end{proposition}

\begin{proof}
The SVD gives
\(\|A\|_2=\sigma_{\max}\) and
\(\|A^{-1}\|_2=\sigma_{\min}^{-1}\). Subtracting
\(\sigma_{\min}u_nv_n^*\) makes \(A\) singular. Conversely, if
\(A+E\) is singular, choose unit \(x\) with \((A+E)x=0\); then
\(\|E\|_2\ge\|Ax\|\ge\sigma_{\min}\).
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(A=\operatorname{diag}(1,0.01)\) the Euclidean condition number is 100. A right-side error \((0,0.001)\) creates solution error \((0,0.1)\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What happens after multiplying the matrix by 10?

\begin{hint}
Track both matrix norms.
\end{hint}

\begin{solution}
The largest singular value becomes 10 and the smallest 0.1. The ratio stays 100 while absolute inverse amplification falls by ten.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Horn and Johnson, *Matrix Analysis*, 2nd ed., Chapters 5 and 7 on matrix norms and positive definiteness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
