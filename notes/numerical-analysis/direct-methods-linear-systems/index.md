---
layout: note-detail
breadcrumb_child_label_en: "12. Direct methods for linear systems"
breadcrumb_child_label_fr: "12. Méthodes directes pour systèmes linéaires"
breadcrumb_child_label_zh: "12. 线性方程组的直接方法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/adaptive-integration/"
note_next_url: "/notes/numerical-analysis/matrix-factorizations/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Choose a pivot.
{: .note-learning-goal}

Direct methods solve finite-dimensional linear systems by finite algebraic transformations. Their analysis is the model case for backward stability.

### Gaussian elimination

\begin{definition}\label{definition-gaussian-elimination}
Gaussian elimination factors a matrix into triangular factors by eliminating subdiagonal entries. In exact arithmetic, solving \(Ax=b\) reduces to forward and backward substitution.
\end{definition}

### LU factorization

\begin{proposition}\label{proposition-lu-factorization}
If the leading pivots are nonzero, \(A=LU\) with \(L\) unit lower triangular and \(U\) upper triangular. With row pivoting, one obtains \(PA=LU\), which greatly improves numerical reliability.
\end{proposition}

\begin{proof}
For a nonzero first pivot \(a\), subtract \(v_i/a\) times the first row from each lower row with first entry \(v_i\). The inverse of these operations is unit lower triangular with first subcolumn \(v/a\). Induct on the trailing Schur complement. The pivot assumptions allow every step, and the accumulated inverse elimination multipliers form \(L\). With row interchanges also exchange previously stored multipliers in those rows so all permutations collect into one \(P\). Choosing the largest available absolute pivot bounds each exact multiplier by one, although updated entries can still grow.
\end{proof}

### Backward stability with pivoting

\begin{theorem}\label{theorem-backward-stability-with-pivoting}
Gaussian elimination with partial pivoting computes the exact solution of \((A+\Delta A)\widehat x=b\), where \(\|\Delta A\|\) is small relative to \(\|A\|\) up to a growth factor. In most practical problems this gives stable solutions.
\end{theorem}

\begin{proof}
Use the factorization estimate below. The same scalar rounding argument in forward and backward substitution gives \((\widehat L+E_L)y=Pb\) and \((\widehat U+E_U)\widehat x=y\) with componentwise errors at most \(\gamma_{cn}\) times the respective absolute factors. Indeed each computed row is a sequence of rounded subtractions of products and a final division.

Dividing through by their rounding factors yields the exact row with each coefficient multiplied by a product of at most \(cn\) factors or reciprocals. Multiply the two triangular equations and subtract \(PA\). The total perturbation is bounded entrywise by \((3\gamma_{cn}+\gamma_{cn}^2)|\widehat L||\widehat U|\). Apply \(P^\top\) to return to the original order. Large factor growth can outweigh small roundoff.
\end{proof}

### Pivot growth

\begin{remark}\label{remark-pivot-growth}
Partial pivoting can have large worst-case growth, although such cases are rare. Complete pivoting, rook pivoting, scaling, or structure-aware methods may be used when the matrix is especially delicate.
\end{remark}

### Sparse systems

\begin{remark}\label{remark-sparse-systems}
For sparse matrices, the symbolic pattern of elimination matters as much as arithmetic. Fill-in control, ordering, and exploiting symmetry are numerical-analysis questions, not merely programming details.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Gaussian elimination and LU factorization

Elimination factors a matrix as
\[
PA=LU,
\]
where \(P\) records row pivoting, \(L\) is unit lower triangular, and \(U\) is
upper triangular. The factorization costs \(2n^3/3+O(n^2)\) flops; triangular
solution costs \(2n^2+O(n)\). Reusing \(LU\) makes multiple right-hand sides
cheap.

### Why pivoting is needed

Without pivoting, a tiny pivot causes large multipliers and magnifies
roundoff. Partial pivoting chooses the largest available magnitude in the
current column, ensuring \(|l_{ij}|\le1\). It is backward stable in practice,
though its worst-case growth factor can be \(2^{n-1}\).

\begin{theorem}[backward error, schematic]\label{theorem-backward-error-schematic}
Floating-point Gaussian elimination with partial pivoting computes factors
\(\widehat L,\widehat U\) satisfying
\[
PA+\Delta A=\widehat L\widehat U,
\qquad
|\Delta A|
\le\gamma_{cn}|\widehat L||\widehat U|.
\]
Consequently,
\[
\|\Delta A\|_\infty
\le\gamma_{cn}\|\widehat L\|_\infty\,\rho\,\|A\|_\infty,
\qquad
\rho=\frac{\|\widehat U\|_\infty}{\|A\|_\infty},
\]
for a fixed implementation constant \(c\) with \(cnu<1\), provided all elimination steps finish without breakdown, overflow or underflow. The multiplier norm must be retained in this consequence.
\end{theorem}

\begin{proof}
Follow one entry through the eventual pivot ordering. Each update is \(a_{k+1}=(a_k-\widehat l_{ik}\widehat u_{kj}(1+\delta_k))(1+\epsilon_k)\) with both errors bounded by \(u\). Solve backward for \(a_k\). Repeated substitution expresses the initial permuted entry as a sum of computed products times factors \((1+\delta_k)\prod_{s<k}(1+\epsilon_s)^{-1}\). The terminal entry is an upper entry or a multiplier times its pivot divided by one final rounding factor.

Each coefficient thus contains at most \(cn\) factors or reciprocals for a fixed implementation constant. For \(m u<1\) these products are between \((1-u)^m\) and \((1-u)^{-m}\), hence within \(\gamma_m=mu/(1-mu)\) of one by Bernoulli's inequality. Subtract the exact product of the computed factors and sum absolute values entrywise. Take maximum row sums, use submultiplicativity, then substitute the definition of \(\rho\). Even with bounded multipliers the row norm of the lower factor can grow with \(n\).
\end{proof}

The proof accumulates local dot-product errors in each Schur-complement
update and reinterprets them as perturbations to the original entries. Growth
\(\rho\), not only multiplier size, controls the final backward error.

### Forward error and iterative refinement

If the solve is backward stable,
\[
\frac{\|\widehat x-x\|}{\|x\|}
\lesssim\kappa(A)u
\]
when \(\kappa(A)u\ll1\). Iterative refinement computes a residual
\(r=b-A\widehat x\), solves \(Ad=r\) with the existing factors, and updates
\(\widehat x\leftarrow\widehat x+d\). Computing the residual in higher
precision can recover near-working-precision accuracy even when the factors are
lower precision, provided conditioning is not too severe.

### Special matrices

- Symmetric positive definite \(A\) admits Cholesky \(A=LL^\top\), at half the LU cost and without pivoting.
- Symmetric indefinite matrices need symmetric pivoting, such as \(P^\top AP=LDL^\top\) with \(1\times1\) and \(2\times2\) blocks.
- Banded matrices preserve bandwidth under suitable elimination and reduce cost to \(O(nb^2)\).
- Sparse elimination creates fill; graph orderings such as nested dissection control memory and work.

### Determinants and inverses

After factorization,
\[
\det A=\operatorname{sgn}(P)\prod_i u_{ii}.
\]
For magnitude stability, sum logarithms of pivots. One should almost never form
\(A^{-1}\) to solve a system: triangular solves are cheaper and have a direct
backward-error interpretation.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A system with first column \((0.001,1)\) gives elimination multiplier 1000 without pivoting. Swapping rows gives multiplier 0.001.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Which choice controls this elimination step?

\begin{hint}
Inspect amplification of the pivot row.
\end{hint}

\begin{solution}
The swapped row is multiplied by 0.001 instead of 1000, reducing amplification. Later steps still require their own checks.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Trefethen and Bau, *Numerical Linear Algebra*, Part IV on systems of equations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
