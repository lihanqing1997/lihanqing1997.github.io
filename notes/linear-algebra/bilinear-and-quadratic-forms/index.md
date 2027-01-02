---
layout: note-detail
breadcrumb_child_label_en: "14. Bilinear and quadratic forms"
breadcrumb_child_label_fr: "14. Formes bilinéaires et quadratiques"
breadcrumb_child_label_zh: "14. 双线性型与二次型"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/singular-value-decomposition/"
note_next_url: "/notes/linear-algebra/positive-definite-matrices/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Read the signature by completing squares.
{: .note-learning-goal}

Bilinear forms pair two vectors to produce a scalar. Quadratic forms measure a vector against itself. Together they describe geometry that may not come from a fixed Euclidean inner product.

### Bilinear and sesquilinear forms

\begin{definition}\label{definition-bilinear-and-sesquilinear-forms}
A bilinear form on a vector space \(V\) over \(F\) is a function \(B:V\times V\to F\) that is linear in each variable. Over \(\mathbb C\), one often uses sesquilinear forms, linear in one variable and conjugate-linear in the other. A bilinear form is symmetric if \(B(u,v)=B(v,u)\) and alternating if \(B(v,v)=0\) for all \(v\).
\end{definition}

### Matrix representation and congruence

\begin{proposition}\label{proposition-matrix-representation-and-congruence}
If \(B=(e_1,
\ldots,e_n)\) is a basis of \(V\), a bilinear form \(\beta\) has Gram matrix \(G=(\beta(e_i,e_j))\), and
\[
\beta(x,y)=[x]_B^\top G [y]_B.
\]
If \(P
\) is a change-of-basis matrix, the Gram matrix changes by congruence:
\[
G\mapsto P^\top GP.
\]
\end{proposition}

\begin{proof}
Expand \(x=\sum_i x_ie_i\) and \(y=\sum_j y_je_j\). Bilinearity gives \(\beta(x,y)=\sum_{i,j}x_iy_j\beta(e_i,e_j)\). If the new basis vectors are columns of \(P\) in the old coordinates, substituting their coordinate vectors into the formula gives \(P^\top GP\).
\end{proof}

### Quadratic forms and polarization

\begin{definition}\label{definition-quadratic-forms-and-polarization}
A quadratic form associated with a symmetric bilinear form is \(q(v)=\beta(v,v)\). If the field has characteristic not equal to \(2\), the symmetric bilinear form is recovered by polarization:
\[
\beta(u,v)=\frac{1}{2}\big(q(u+v)-q(u)-q(v)\big).
\]
\end{definition}

### Diagonalization by congruence

\begin{theorem}\label{theorem-diagonalization-by-congruence}
Over a field of characteristic not equal to \(2\), every symmetric bilinear form on a finite-dimensional space has a basis in which its matrix is diagonal. Equivalently, every quadratic form can be written as
\[
q(x)=a_1x_1^2+
\cdots+a_rx_r^2
\]
in suitable coordinates.
\end{theorem}

\begin{proof}
If some \(v\) has \(q(v)\ne0\), split \(V=Fv\oplus (Fv)^\perp\) and proceed by induction on the orthogonal complement. If \(q(v)=0\) for all \(v\), then polarization gives the zero form. This recursive orthogonalization diagonalizes the form.
\end{proof}

### Sylvester law of inertia

\begin{theorem}\label{theorem-sylvester-law-of-inertia}
Over \(\mathbb R\), every symmetric matrix is congruent to a diagonal matrix with entries \(1\), \(-1\), and \(0\). The numbers of positive, negative, and zero entries are invariants of the quadratic form. They are called the inertia.
\end{theorem}

\begin{proof}
Diagonalize the form by congruence and rescale nonzero diagonal entries to \(\pm1\). The number of positive directions is the largest dimension of a subspace on which \(q\) is positive definite; the number of negative directions is analogous. These characterizations are coordinate-free, so the counts are invariant.
\end{proof}

### Symplectic forms

\begin{example}\label{example-symplectic-forms}
The standard alternating form on \(F^{2n}\) has matrix
\[
J=\begin{pmatrix}0&I\\-I&0\end{pmatrix}.
\]
It is nondegenerate but not symmetric. Its geometry is different from inner-product geometry: every vector satisfies \(\beta(v,v)=0\), so length is not the relevant concept.
\end{example}

\begin{remark}\label{remark-symplectic-forms}
Similarity \(P^{-1}AP\) changes the matrix of an operator. Congruence \(P^\top GP\) changes the matrix of a form. Confusing the two is one of the most common mistakes in this topic.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The form \(x^2+4xy+3y^2=(x+2y)^2-y^2\) has one positive and one negative direction.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace 3 by \(a\). When is the form semidefinite but singular?

\begin{hint}
Inspect the remaining square.
\end{hint}

\begin{solution}
The residual is \((a-4)y^2\). Only \(a=4\) makes it zero, leaving the null line \(x=-2y\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Horn and Johnson, *Matrix Analysis*, 2nd ed., Chapters 5 and 7 on matrix norms and positive definiteness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
