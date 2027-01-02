---
layout: note-detail
breadcrumb_child_label_en: "6. Determinants and volume"
breadcrumb_child_label_fr: "6. Déterminants et volume"
breadcrumb_child_label_zh: "6. 行列式与体积"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/rank-nullity-and-quotient-spaces/"
note_next_url: "/notes/linear-algebra/eigenvalues-and-invariant-subspaces/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Track volume and orientation.
{: .note-learning-goal}

The determinant packages several ideas into one scalar: invertibility, signed volume, orientation, and the effect of a linear map on top-dimensional area.

### Alternating multilinear characterization

\begin{theorem}\label{theorem-alternating-multilinear-characterization}
There is a unique function \(\det:M_n(F)\to F\) such that, as a function of the columns, it is multilinear, alternating, and normalized by \(\det I=1\). It is given by
\[
\det A=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)a_{\sigma(1),1}\cdots a_{\sigma(n),n}.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Multilinearity expands each column \(A_j=\sum_i a_{ij}e_i\). Alternation kills every term in which two selected basis vectors are equal. The surviving terms select a permutation \(\sigma\), and alternation assigns the sign \(\operatorname{sgn}(\sigma)\). This proves uniqueness and gives the formula; the formula itself is visibly multilinear, alternating, and normalized.
\end{proof}

### Row operations and invertibility

\begin{proposition}\label{proposition-row-operations-and-invertibility}
Swapping two rows changes the sign of the determinant, multiplying a row by \(c\) multiplies the determinant by \(c\), and adding a multiple of one row to another leaves the determinant unchanged. A square matrix is invertible if and only if its determinant is nonzero.
\end{proposition}

\begin{proof}\label{proof-2}
The row operation rules follow from the same alternating multilinear properties applied to rows, or from \(\det A=\det A^\top\). Row reduction changes any matrix into an echelon matrix. If a zero row appears, the determinant is zero; otherwise the matrix reduces to the identity using operations whose determinant factors are nonzero, so the original determinant is nonzero.
\end{proof}

### Multiplicativity

\begin{theorem}\label{theorem-multiplicativity}
For square matrices \(A,B\in M_n(F)\),
\[
\det(AB)=\det(A)\det(B).
\]
\end{theorem}

\begin{proof}\label{proof-3}
Fix \(A\) and view \(B\mapsto\det(AB)\) as a function of the columns of \(B\). It is alternating and multilinear, because multiplication by \(A\) is linear on columns. By uniqueness of the determinant, it must be \(c\det B\). Evaluating at \(B=I\) gives \(c=
\det A\).
\end{proof}

### Volume and orientation

\begin{proposition}\label{proposition-volume-and-orientation}
Over \(\mathbb R\), if the columns of \(A\) are \(v_1,
\ldots,v_n\), then \(|\det A|\) is the \(n\)-dimensional volume of the parallelepiped spanned by those vectors. The sign records whether the ordered basis \((v_1,
\ldots,v_n)\) has the same orientation as the standard basis.
\end{proposition}

\begin{proof}\label{proof-of-proposition-volume-and-orientation}
For dependent columns the parallelepiped lies in a proper linear subspace of volume zero and the determinant vanishes. For independent columns reduce to the identity by elementary column operations. Swaps preserve volume, rescaling a column multiplies volume by its absolute scale, and adding a multiple of another column translates slices parallel to that other column without changing their lengths. Integration of slice lengths preserves volume. Absolute determinant obeys the same three rules by multilinearity and alternation. Both quantities are one at the identity, so reversing the operations proves equality.
\end{proof}

### A two-dimensional calculation

\begin{calculation}\label{calculation-a-two-dimensional-calculation}
For
\[
A=\begin{pmatrix}2&1\\1&3\end{pmatrix},
\]
the columns span a parallelogram with signed area \(\det A=2\cdot 3-1\cdot 1=5\). Reversing the two columns gives determinant \(-5\), so the magnitude records area while the sign records orientation.
\end{calculation}

\begin{example}\label{example-a-two-dimensional-calculation}
A shear
\[
S=\begin{pmatrix}1&c\\0&1\end{pmatrix}
\]
has determinant \(1\). It changes angles and side lengths, but it preserves every parallelogram area. This is why adding a multiple of one row or column to another leaves the determinant unchanged.
\end{example}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### Cofactors and Cramer's rule

\begin{proposition}\label{proposition-cofactors-and-cramer-s-rule}
Expansion along row \(i\) gives
\[
\det A=\sum_{j=1}^n(-1)^{i+j}a_{ij}\det A_{ij},
\]
where \(A_{ij}\) deletes row \(i\) and column \(j\). If \(A\) is invertible and \(Ax=b\), then
\[
x_j=\frac{\det A_j(b)}{\det A},
\]
where \(A_j(b)\) replaces column \(j\) by \(b\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-cofactors-and-cramer-s-rule}
In the permutation expansion group terms according to the column chosen in row \(i\). Move row \(i\) and that column \(j\) to the first positions by \(i-1+j-1\) adjacent swaps. The remaining signed sum is the corresponding minor, giving the cofactor formula. Now write \(b=\sum_\ell x_\ell A_{\cdot\ell}\) and expand the determinant in the replaced column. Each term except \(\ell=j\) has a repeated column, leaving \(x_j\det A\). Divide by the nonzero determinant.
\end{proof}

\begin{remark}\label{remark-cofactors-and-cramer-s-rule}
Cramer's rule is conceptually important but usually computationally inefficient. Gaussian elimination is better for solving systems; determinants are better for structural statements about invertibility, volume, and characteristic polynomials.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The columns \((2,1),(1,3)\) span a parallelogram of area \(|6-1|=5\) with positive orientation.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the first column by its sum with twice the second, then swap.

\begin{hint}
Use alternating multilinearity.
\end{hint}

\begin{solution}
The added determinant with repeated columns vanishes. Swapping multiplies the remaining determinant by \(-1\), so area is still five and orientation reverses.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapter 10 on determinants.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
