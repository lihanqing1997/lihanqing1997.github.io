---
layout: note-detail
breadcrumb_child_label_en: "9. Jordan form and minimal polynomials"
breadcrumb_child_label_fr: "9. Forme de Jordan et polynômes minimaux"
breadcrumb_child_label_zh: "9. 若尔当标准型与极小多项式"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/diagonalization-and-triangularization/"
note_next_url: "/notes/linear-algebra/inner-products-and-orthogonality/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Recover block sizes from kernel dimensions.
{: .note-learning-goal}

Jordan form describes exactly how diagonalization can fail over an algebraically closed field. The failure is controlled by nilpotent chains attached to eigenvalues.

### Minimal polynomial

\begin{definition}\label{definition-minimal-polynomial}
The minimal polynomial \(m_T(t)\) of an operator \(T\) is the monic polynomial of least degree such that \(m_T(T)=0\). It divides every polynomial \(p\) with \(p(T)=0\), and it divides the characteristic polynomial.
\end{definition}

\begin{proposition}\label{proposition-minimal-polynomial}
The operator \(T\) is diagonalizable over \(F\) if and only if its minimal polynomial is a product of distinct linear factors over \(F\). The largest exponent of \((t-
\lambda)\) in \(m_T\) measures the largest Jordan block size for \(\lambda\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-minimal-polynomial}
On an eigenbasis a polynomial kills \(T\) exactly when it vanishes at every eigenvalue. Its monic generator is the product over distinct roots. Conversely a square-free split annihilator gives a direct sum of the linear-factor kernels by repeatedly applying the coprime decomposition. On a Jordan block of size \(r\) at \(\lambda\), the shift \(T-\lambda I\) has \(r\)th power zero and nonzero \((r-1)\)st power. A polynomial factor nonzero at \(\lambda\) is invertible on that block by triangularity. Thus annihilation requires exactly the largest such block exponent.
\end{proof}

### Generalized eigenspaces

\begin{definition}\label{definition-generalized-eigenspaces}
For an eigenvalue \(\lambda\), the generalized eigenspace is
\[
G_\lambda=\ker(T-
\lambda I)^N
\]
for \(N\) large enough, for example \(N=\dim V\). Vectors in \(G_\lambda\) eventually become genuine eigenvectors after repeatedly applying \(T-
\lambda I\).
\end{definition}

\begin{theorem}\label{theorem-generalized-eigenspaces}
If the characteristic polynomial of \(T\) splits as \(\prod_\lambda(t-
\lambda)^{a_\lambda}\), then
\[
V=\bigoplus_\lambda G_\lambda,
\qquad \dim G_\lambda=a_\lambda.
\]
\end{theorem}

\begin{proof}\label{proof-1}
The powers \((t-
\lambda)^{a_\lambda}\) are pairwise coprime. Bezout identities among these factors produce polynomial projection operators whose images are the generalized eigenspaces. The direct-sum decomposition follows from coprimeness, and dimensions agree with algebraic multiplicities by triangularizing \(T\).
\end{proof}

### Jordan chains

\begin{definition}\label{definition-jordan-chains}
A Jordan chain of length \(r\) for \(\lambda\) is a list \(v_1,
\ldots,v_r\) satisfying
\[
(T-
\lambda I)v_1=0,
\qquad (T-
\lambda I)v_j=v_{j-1}\quad (j\ge2).
\]
In this basis, the restriction of \(T\) has a Jordan block with \(\lambda\) on the diagonal and ones on the superdiagonal.
\end{definition}

\begin{theorem}\label{theorem-jordan-chains}
Over an algebraically closed field, every operator on a finite-dimensional space admits a basis formed by Jordan chains. In that basis, the matrix is block diagonal with Jordan blocks
\[
J_r(\lambda)=
\begin{pmatrix}
\lambda&1&0&\cdots&0\\
0&\lambda&1&\cdots&0\\
\vdots&\vdots&\ddots&\ddots&\vdots\\
0&0&\cdots&\lambda&1\\
0&0&\cdots&0&\lambda
\end{pmatrix}.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-jordan-chains}
Split the space by the coprime factors of the characteristic polynomial using Cayley–Hamilton. On the part for \(\lambda\) put \(N=T-\lambda I\), nilpotent. Define \(K_i=\ker N^i\) starting with \(K_0=0\) and ending with the whole part at \(K_r\). The map \(N:K_{i+1}/K_i\to K_i/K_{i-1}\) is injective since \(Nv\in K_{i-1}\) forces \(v\in K_i\). Choose representatives of a basis at the top quotient.

In the next quotient their images under \(N\) are independent, so extend those images to a basis and choose representatives for the added vectors. Descending in this way produces chains. The selected vectors form a basis since at every step they give a basis modulo the preceding kernel. Order each chain from its last nonzero image back to its starting vector. Then \(N\) sends each member to its predecessor and kills the first. Adding \(\lambda I\) gives exactly the stated blocks.
\end{proof}

### Reading a Jordan form

\begin{calculation}\label{calculation-reading-a-jordan-form}
The number of Jordan blocks for \(\lambda\) is \(\dim\ker(T-
\lambda I)\). The number of blocks of size at least \(k\) is
\[
\dim\ker(T-
\lambda I)^k-\dim\ker(T-
\lambda I)^{k-1}.
\]
These dimensions determine the block sizes.
\end{calculation}

### Powers and functions of Jordan blocks

\begin{proposition}\label{proposition-powers-and-functions-of-jordan-blocks}
If \(J=\lambda I+N\) with \(N^r=0\), then
\[
J^m=\sum_{k=0}^{\min(m,r-1)}\binom{m}{k}\lambda^{m-k}N^k.
\]
This formula explains polynomial factors in powers of non-diagonalizable matrices.
\end{proposition}

\begin{proof}\label{proof-of-proposition-powers-and-functions-of-jordan-blocks}
The binomial theorem applies because the scalar matrix commutes with \(N\). Terms with exponent at least \(r\) vanish. For nonnegative integer \(m\) only \(k\le m\) occurs, so the truncated formula never uses negative powers even if \(\lambda=0\). At \(m=0\) the zeroth matrix power is the identity.
\end{proof}

\begin{remark}\label{remark-powers-and-functions-of-jordan-blocks}
Jordan form is fragile numerically: small perturbations can split repeated eigenvalues. Conceptually, however, it is the cleanest finite-dimensional classification of one operator over an algebraically closed field.
\end{remark}

### A single Jordan block

\begin{example}\label{example-a-single-jordan-block}
For
\[
J=\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix},
\qquad N=J-\lambda I=\begin{pmatrix}0&1\\0&0\end{pmatrix},
\]
one has \(N^2=0\) but \(N\neq0\). Hence \((J-\lambda I)^2=0\) while \(J-\lambda I\neq0\), so the minimal polynomial is \((t-\lambda)^2\). The extra superdiagonal entry is exactly the data that prevents diagonalization.
\end{example}

\begin{calculation}\label{calculation-a-single-jordan-block}
The powers are
\[
J^k=(\lambda I+N)^k=\lambda^k I+k\lambda^{k-1}N
\]
when \(\lambda\neq0\), because all terms containing \(N^2\) vanish. This formula explains why Jordan blocks introduce polynomial factors in matrix powers and matrix exponentials.
\end{calculation}

<!-- quality-consolidation -->

### Construction of Jordan chains

\begin{theorem}[nilpotent Jordan decomposition]\label{theorem-nilpotent-jordan-decomposition}
If \(N^m=0\) on a finite-dimensional space, there is a basis consisting of
chains
\[
v,\ Nv,\ \ldots,\ N^{r-1}v
\]
written in reverse order so that \(N\) has nilpotent Jordan blocks.
\end{theorem}

\begin{proof}\label{proof-2}
Put
\(K_j=\ker N^j\). Choose a basis of \(K_1\), extend it to a basis of \(K_2\),
and continue through
\[
0\subset K_1\subset K_2\subset\cdots\subset K_m=V.
\]
For each new class in \(K_j/K_{j-1}\), choose a representative \(w\).
Its vectors \(N^{j-1}w,\ldots,Nw,w\) form a chain. They are independent:
in a linear relation, apply the highest useful power of \(N\) and use the
independence of the selected classes in successive quotients. Their total
number is
\[
\sum_{j\ge1}j\bigl(
\dim K_j-2\dim K_{j-1}+\dim K_{j-2}
\bigr)=\dim V,
\]
so the chains form a basis.
\end{proof}

Apply this theorem to
\(N=(T-\lambda I)|_{G_\lambda}\) on each generalized eigenspace. The primary
decomposition then combines the resulting chain bases and proves the full
Jordan theorem rather than merely asserting it.

### Recovering block multiplicities

Let \(d_k=\dim\ker(T-\lambda I)^k\), with \(d_0=0\). Then
\[
d_k-d_{k-1}
\]
is the number of blocks of size at least \(k\), while
\[
2d_k-d_{k-1}-d_{k+1}
\]
is the number of blocks of size exactly \(k\). These invariants are
basis-free, so two Jordan matrices are similar exactly when they have the
same block data for every eigenvalue.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For nilpotent \(N\) with kernel dimensions \(2,3,4,4\) for successive powers, increments \(2,1,1,0\) count blocks of size at least each index. The sizes are 3 and 1.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if the dimensions are \(2,4,4\)?

\begin{hint}
Take differences from zero.
\end{hint}

\begin{solution}
The counts are \(2,2,0\). Both blocks reach size two and neither reaches three, giving sizes 2 and 2.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 5 and 8 on invariant spaces and generalized eigenvectors.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
