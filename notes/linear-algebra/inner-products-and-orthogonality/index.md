---
layout: note-detail
breadcrumb_child_label_en: "10. Inner products and orthogonality"
breadcrumb_child_label_fr: "10. Produits scalaires et orthogonalité"
breadcrumb_child_label_zh: "10. 内积与正交性"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/jordan-form-and-minimal-polynomials/"
note_next_url: "/notes/linear-algebra/orthogonal-projections-and-least-squares/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Apply orthogonalization to a concrete pair.
{: .note-learning-goal}

An inner product adds metric geometry to vector spaces: lengths, angles, orthogonality, best approximation, and adjoints. Many later decompositions are algebraic consequences of orthogonality.

### Inner products and norms

\begin{definition}\label{definition-inner-products-and-norms}
An inner product on a real vector space is a map \(\langle\cdot,
\cdot\rangle:V\times V\to\mathbb R\) that is bilinear, symmetric, and positive definite. On a complex vector space we use the convention that it is linear in the first variable, conjugate-linear in the second, Hermitian symmetric, and positive definite. The associated norm is
\[
\|v\|=\sqrt{\langle v,v\rangle}.
\]
\end{definition}

\begin{example}\label{example-inner-products-and-norms}
With this convention, the standard inner product on \(F^n\) is \(\langle x,y\rangle=y^*x\). On \(C[a,b]\), one uses \(\langle f,g\rangle=\int_a^b f(t)\overline{g(t)}\,\mathrm{d}t\). On \(M_{m,n}(F)\), the Frobenius inner product is \(\langle A,B\rangle=\operatorname{tr}(B^*A)\).
\end{example}

### Cauchy-Schwarz and triangle inequality

\begin{theorem}\label{theorem-cauchy-schwarz-and-triangle-inequality}
For any vectors \(u,v\),
\[
|\langle u,v\rangle|\le \|u\|\|v\|.
\]
Consequently, \(\|u+v\|\le \|u\|+
\|v\|\).
\end{theorem}

\begin{proof}\label{proof-1}
If \(v=0\) the result is clear. Otherwise choose \(a=\langle u,v\rangle/\langle v,v\rangle\). Positivity of \(\|u-av\|^2\) gives
\[
0\le \|u\|^2-\frac{|\langle u,v\rangle|^2}{\|v\|^2},
\]
which is Cauchy-Schwarz. The triangle inequality follows by expanding \(\|u+v\|^2\) and bounding the cross term by Cauchy-Schwarz.
\end{proof}

### Orthogonal complements

\begin{definition}\label{definition-orthogonal-complements}
For \(S\subset V\), the orthogonal complement is
\[
S^\perp=\{v\in V:\langle v,s\rangle=0\text{ for all }s\in S\}.
\]
It is always a subspace, even when \(S\) is not.
\end{definition}

\begin{theorem}\label{theorem-orthogonal-complements}
If \(U\) is a finite-dimensional subspace of an inner product space \(V\), then
\[
V=U\oplus U^\perp
\]
whenever \(V\) is finite-dimensional. More generally, every \(v\in V\) has a unique best approximation from \(U\), namely its orthogonal projection.
\end{theorem}

\begin{proof}\label{proof-of-theorem-orthogonal-complements}
Take an orthonormal basis of \(U\) by the next construction. With inner product linear in the first slot let \(u=\sum_i\langle v,q_i\rangle q_i\) (conjugate the coefficient convention if necessary). Testing \(v-u\) against each basis vector gives zero. The intersection is zero since a vector orthogonal to itself has zero norm. For \(w\in U\), Pythagoras gives \(\|v-w\|^2=\|v-u\|^2+\|u-w\|^2\). Thus \(u\) is the unique best approximation even in an infinite-dimensional ambient space.
\end{proof}

### Gram-Schmidt orthogonalization

\begin{theorem}\label{theorem-gram-schmidt-orthogonalization}
Every linearly independent list \((v_1,
\ldots,v_n)\) in an inner product space can be converted into an orthonormal list \((q_1,
\ldots,q_n)\) with the same nested spans:
\[
\operatorname{span}(q_1,
\ldots,q_k)=\operatorname{span}(v_1,
\ldots,v_k).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-gram-schmidt-orthogonalization}
At stage \(j\) subtract from \(v_j\) its components in the already orthonormal directions. Testing against each earlier vector gives zero by orthonormality. The residual cannot vanish because the earlier span equals that of the first \(j-1\) original vectors. Normalize by its positive norm. Since \(v_j\) is recovered by adding back the subtracted combination, the first \(j\) spans coincide. Start at \(v_1/\|v_1\|\) and proceed by induction.
\end{proof}

\begin{calculation}\label{calculation-gram-schmidt-orthogonalization}
With the linear-in-the-first convention, the projection of \(v_k\) onto the unit vector \(q_j\) is
\[
\operatorname{proj}_{q_j}(v_k)=\langle v_k,q_j\rangle q_j.
\]
Gram-Schmidt removes all previous orthonormal components and then normalizes:
\[
w_k=v_k-\sum_{j=1}^{k-1}\langle v_k,q_j\rangle q_j,
\qquad
q_k=\frac{w_k}{\|w_k\|}.
\]
Independence ensures \(w_k\ne0\). If one uses the opposite convention, with the inner product linear in the second variable, the coefficient becomes \(\langle q_j,v_k\rangle\).

For instance, in \(\mathbb R^2\), take \(v_1=(1,1)\) and \(v_2=(1,0)\). Then
\[
\begin{aligned}
q_1&=\frac{1}{\sqrt{2}}(1,1),\\
\langle v_2,q_1\rangle&=\frac{1}{\sqrt{2}},\\
w_2
&=v_2-\langle v_2,q_1\rangle q_1\\
&=(1,0)-\frac{1}{2}(1,1)\\
&=\frac{1}{2}(1,-1),\\
q_2&=\frac{w_2}{\|w_2\|}
=\frac{1}{\sqrt{2}}(1,-1).
\end{aligned}
\]
This gives an orthonormal list \((q_1,q_2)\) with the same nested spans as \((v_1,v_2)\).
\end{calculation}

### Orthogonal matrices and unitary matrices

\begin{proposition}\label{proposition-orthogonal-matrices-and-unitary-matrices}
A square real matrix \(Q\) is orthogonal, or a complex matrix is unitary, if \(Q^*Q=I\). Its columns form an orthonormal basis, \(Q^{-1}=Q^*\), and \(\|Qx\|=\|x\|\) for every \(x\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-orthogonal-matrices-and-unitary-matrices}
The entries of \(Q^*Q\) are the column inner products. Thus the columns are orthonormal and, since there are as many as the dimension, form a basis. A left inverse of a square invertible matrix equals its inverse, giving \(Q^{-1}=Q^*\). Finally \(\|Qx\|^2=x^*Q^*Qx=x^*x\).
\end{proof}

\begin{remark}\label{remark-orthogonal-matrices-and-unitary-matrices}
Orthogonality is the algebraic form of no interference. When subspaces are orthogonal, dimensions add cleanly, projections are stable, and computations avoid the amplification that appears in nearly dependent coordinate systems.
\end{remark}

<!-- quality-consolidation -->

### Gram-Schmidt as triangular factorization

\begin{theorem}\label{theorem-gram-schmidt-as-triangular-factorization}
For linearly independent
\(v_1,\ldots,v_n\), define recursively
\[
u_k=v_k-\sum_{j<k}\langle v_k,q_j\rangle q_j,\qquad
q_k=\frac{u_k}{\|u_k\|}.
\]
Then \((q_1,\ldots,q_n)\) is orthonormal and
\[
\operatorname{span}(q_1,\ldots,q_k)
=\operatorname{span}(v_1,\ldots,v_k)
\]
for every \(k\).
\end{theorem}

\begin{proof}\label{proof-2}
Induct on \(k\). For \(i<k\),
\[
\langle u_k,q_i\rangle
=\langle v_k,q_i\rangle
-\sum_{j<k}\langle v_k,q_j\rangle\langle q_j,q_i\rangle=0.
\]
If \(u_k=0\), then \(v_k\) lies in the span of its predecessors, contradicting
independence. The recursive formula expresses \(q_k\) in the old span and
\(v_k\) in the new span, proving equality of the flags.
\end{proof}

If \(V=[v_1\ \cdots\ v_n]\) and \(Q=[q_1\ \cdots\ q_n]\), the coefficients
\(r_{jk}=\langle q_j,v_k\rangle\) form an upper triangular matrix with
positive diagonal and
\[
V=QR.
\]
Thus Gram-Schmidt is the geometric content of QR factorization. Modified
Gram-Schmidt computes the same exact factorization but is more stable in
floating-point arithmetic because it updates the residual after each
projection.

### Bessel and Parseval identities

\begin{proposition}\label{proposition-bessel-and-parseval-identities}
For an orthonormal family
\((e_j)_{j=1}^m\),
\[
\sum_{j=1}^m|\langle x,e_j\rangle|^2\le\|x\|^2.
\]
Equality holds exactly when \(x\) lies in their span.
\end{proposition}

\begin{proof}\label{proof-3}
The residual
\(r=x-\sum_j\langle x,e_j\rangle e_j\) is orthogonal to every \(e_j\).
Pythagoras gives
\[
\|x\|^2=\|r\|^2+\sum_j|\langle x,e_j\rangle|^2.
\]
The squared residual is nonnegative, proving the bound. Equality holds precisely when \(r=0\), which expresses \(x\) as a linear combination of the family. Conversely, for \(x=\sum c_je_j\), orthonormality gives \(\langle x,e_j\rangle=c_j\) under the linear-first convention, so the residual vanishes.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Project \((1,0)\) onto \((1,1)\) to obtain \((1/2,1/2)\). The residual \((1/2,-1/2)\) has zero dot product with the line.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repeat with weighted inner product \(2xu+yv\) for vectors \((x,y),(u,v)\).

\begin{hint}
Divide by the new squared norm.
\end{hint}

\begin{solution}
The coefficient is \(2/3\). The residual \((1/3,-2/3)\) is orthogonal since \(2/3-2/3=0\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 6–7 on orthogonality and operators on inner product spaces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
