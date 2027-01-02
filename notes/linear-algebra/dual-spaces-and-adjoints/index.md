---
layout: note-detail
breadcrumb_child_label_en: "17. Dual spaces and adjoints"
breadcrumb_child_label_fr: "17. Espaces duaux et adjoints"
breadcrumb_child_label_zh: "17. 对偶空间与伴随"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/matrix-norms-and-condition-numbers/"
note_next_url: "/notes/linear-algebra/tensor-products-and-multilinear-maps/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Compute a weighted adjoint.
{: .note-learning-goal}

The dual space records all linear measurements of vectors. Adjoints move linear maps from vectors to measurements, or from one side of an inner product to the other.

### Linear functionals and dual bases

\begin{definition}\label{definition-linear-functionals-and-dual-bases}
The dual space of \(V\) is
\[
V^*=\{\varphi:V\to F:\varphi\text{ linear}\}.
\]
If \(B=(v_1,
\ldots,v_n)\) is a basis of \(V\), the dual basis \((v^1,
\ldots,v^n)\) is defined by \(v^i(v_j)=\delta_{ij}\).
\end{definition}

\begin{proposition}\label{proposition-linear-functionals-and-dual-bases}
If \(V\) is finite-dimensional, then \(\dim V^*=\dim V\), and every \(\varphi\in V^*\) has the unique expansion
\[
\varphi=\sum_{i=1}^n\varphi(v_i)v^i.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-linear-functionals-and-dual-bases}
Evaluate the proposed expansion on each \(v_j\). Only \(v^j\) survives, giving \(\varphi(v_j)\). Two linear maps agreeing on a basis agree everywhere. The same evaluations recover every coefficient uniquely, so these \(n\) functionals form a basis.
\end{proof}

### Annihilators

\begin{definition}\label{definition-annihilators}
If \(U\subset V\), its annihilator is
\[
U^\circ=\{\varphi\in V^*: \varphi(u)=0\text{ for all }u\in U\}.
\]
It is a subspace of \(V^*\).
\end{definition}

\begin{proposition}\label{proposition-annihilators}
If \(V\) is finite-dimensional and \(U\subset V\) is a subspace, then
\[
\dim U^\circ=\dim V-
\dim U.
\]
Moreover, \((V/U)^*\cong U^\circ\).
\end{proposition}

\begin{proof}\label{proof-1}
Extend a basis \((u_1,
\ldots,u_k)\) of \(U\) to a basis \((u_1,
\ldots,u_k,v_{k+1},
\ldots,v_n)\) of \(V\). A functional vanishes on \(U\) exactly when its first \(k\) dual coordinates are zero, giving dimension \(n-k\). A functional on \(V/U\) pulls back along \(V\to V/U\) to a functional on \(V\) that vanishes on \(U\), and this gives the isomorphism.
\end{proof}

### Transpose maps

\begin{definition}\label{definition-transpose-maps}
For a linear map \(T:V\to W\), the dual or transpose map is
\[
T':W^*
\to V^*,
\qquad T'(\psi)=\psi\circ T.
\]
It reverses arrows.
\end{definition}

\begin{proposition}\label{proposition-transpose-maps}
In dual bases, the matrix of \(T':W^*\to V^*\) is the transpose of the matrix of \(T:V\to W\). Also,
\[
\ker T'=(\operatorname{im}T)^\circ,
\qquad \operatorname{im}T'=(\ker T)^\circ
\]
in finite dimension.
\end{proposition}

\begin{proof}\label{proof-of-proposition-transpose-maps}
If \(Tv_j=\sum_i a_{ij}w_i\), then \((T'w^i)(v_j)=a_{ij}\), giving the transpose. The composition \(\psi T\) is zero exactly when \(\psi\) vanishes on the image. Its image functionals all vanish on \(\ker T\). Conversely a functional vanishing there defines \(\psi(Tv)=\varphi(v)\) independently of the preimage. Extend this functional from the image to the codomain by completing a basis. This proves the image identity and rank equality by dimension.
\end{proof}

### Adjoints under an inner product

\begin{definition}\label{definition-adjoints-under-an-inner-product}
If \(V,W\) are inner product spaces, the Hilbert adjoint \(T^*:W\to V\) is the unique map satisfying
\[
\langle Tv,w\rangle_W=\langle v,T^*w\rangle_V.
\]
In orthonormal bases, its matrix is the conjugate transpose.
\end{definition}

### Double dual

\begin{theorem}\label{theorem-double-dual}
The evaluation map
\[
\eta:V\to V^{**},
\qquad \eta(v)(\varphi)=\varphi(v),
\]
is always injective. If \(V\) is finite-dimensional, it is an isomorphism.
\end{theorem}

\begin{proof}\label{proof-2}
If \(v\ne0\), extend \(v\) to a basis and take the dual coordinate functional that sends \(v\) to \(1\); hence \(\eta(v)\ne0\). In finite dimension, \(\dim V=\dim V^*=\dim V^{**}\), so an injective map \(V\to V^{**}\) is bijective.
\end{proof}

### Hyperplanes and linear equations

\begin{proposition}\label{proposition-hyperplanes-and-linear-equations}
A proper subspace \(H\subset V\) has codimension one if and only if \(H=\ker\varphi\) for some nonzero functional \(\varphi\in V^*\). Thus nonzero linear functionals are exactly homogeneous linear equations whose solution sets are hyperplanes.
\end{proposition}

\begin{proof}\label{proof-of-proposition-hyperplanes-and-linear-equations}
A nonzero scalar-valued functional has rank one, so its quotient by the kernel is one-dimensional. Conversely if \(V/H\) is one-dimensional choose an isomorphism from it to the scalar field and compose with the quotient map. The resulting nonzero functional has exactly kernel \(H\).
\end{proof}

\begin{remark}\label{remark-hyperplanes-and-linear-equations}
The algebraic dual \(V^*\) and the inner-product identification \(V\cong V^*\) should not be confused. An inner product turns covectors into vectors, but the construction depends on the chosen inner product.
\end{remark}

### The coordinate dual basis

\begin{example}\label{example-the-coordinate-dual-basis}
If \(B=(v_1,\ldots,v_n)\) is a basis of \(V\), the dual basis \(B^*=(\varepsilon^1,\ldots,\varepsilon^n)\) is defined by \(\varepsilon^i(v_j)=\delta_{ij}\). For \(v=\sum_j a_jv_j\), one has \(\varepsilon^i(v)=a_i\). Thus dual vectors are coordinate-reading functions once a basis is chosen.
\end{example}

\begin{calculation}\label{calculation-the-coordinate-dual-basis}
If \(T:V\to W\) has matrix \(A\) in bases \(B,C\), then \(T':W^*\to V^*\) has matrix \(A^\top\) in the dual bases. Indeed, the coefficient of \(\varepsilon^i\) in \(T'\eta^j\) is \(\eta^j(Tv_i)\), the \((j,i)\)-entry of \(A\).
\end{calculation}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With inner product \(x^\top Wy\), \(W=\operatorname{diag}(2,1)\), the swap map has adjoint \(W^{-1}A^\top W\) sending \((u,v)\) to \((v/2,2u)\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Check the adjoint identity directly.

\begin{hint}
Pair both maps with arbitrary vectors.
\end{hint}

\begin{solution}
The left pairing is \(2yu+xv\). The right is \(2x(v/2)+y(2u)\), the same expression.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 3 and 7 on dual and adjoint maps.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
