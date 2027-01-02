---
layout: note-detail
breadcrumb_child_label_en: "18. Tensor products and multilinear maps"
breadcrumb_child_label_fr: "18. Produits tensoriels et applications multilinéaires"
breadcrumb_child_label_zh: "18. 张量积与多线性映射"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/dual-spaces-and-adjoints/"
note_next_url: "/notes/linear-algebra/exterior-algebra-and-orientation/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Distinguish simple tensors from sums.
{: .note-learning-goal}

Tensor products turn bilinear and multilinear constructions into ordinary linear maps. They are the bookkeeping device behind matrices, bilinear forms, exterior powers, and many coordinate-free constructions.

### The universal property

\begin{definition}\label{definition-the-universal-property}
A tensor product of vector spaces \(V\) and \(W\) is a vector space \(V\otimes W\) together with a bilinear map \(\tau:V\times W\to V\otimes W\), \((v,w)\mapsto v\otimes w\), such that for every bilinear map \(B:V\times W\to X\), there is a unique linear map \(\widetilde B:V\otimes W\to X\) with
\[
B(v,w)=\widetilde B(v\otimes w).
\]
\end{definition}

\begin{theorem}\label{theorem-the-universal-property}
Tensor products exist and are unique up to unique isomorphism. If \((v_i)\) is a basis of \(V\) and \((w_j)\) is a basis of \(W\), then \((v_i\otimes w_j)_{i,j}\) is a basis of \(V\otimes W\). Hence
\[
\dim(V\otimes W)=\dim V\dim W.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Construct \(V\otimes W\) with basis symbols \(v_i\otimes w_j\). Define \(v\otimes w\) by expanding \(v\) and \(w\) in bases and distributing coefficients. Any bilinear map is then determined by its values on pairs \((v_i,w_j)\), so it extends uniquely to a linear map from the constructed space. The universal property gives uniqueness.
\end{proof}

### Pure tensors and tensor rank

\begin{definition}\label{definition-pure-tensors-and-tensor-rank}
Elements of the form \(v\otimes w\) are pure tensors. General tensors are finite sums \(\sum_k v_k\otimes w_k\). The tensor rank is the smallest number of pure tensors needed in such a sum.
\end{definition}

\begin{counterexample}\label{counterexample-pure-tensors-and-tensor-rank}
Not every tensor is pure. Under the identification \(F^m\otimes F^n\cong M_{m,n}(F)\), pure tensors correspond to rank-one matrices \(vw^\top\). A matrix of rank \(2\) is not a pure tensor.
\end{counterexample}

### Tensor products of maps

\begin{proposition}\label{proposition-tensor-products-of-maps}
If \(S:V\to V'\) and \(T:W\to W'\) are linear maps, there is a unique linear map
\[
S\otimes T:V\otimes W\to V'\otimes W'
\]
satisfying \((S\otimes T)(v\otimes w)=S(v)\otimes T(w)\). In bases, its matrix is the Kronecker product.
\end{proposition}

\begin{proof}\label{proof-of-proposition-tensor-products-of-maps}
The map \((v,w)\mapsto Sv\otimes Tw\) is linear separately in both variables. The defining universal property factors it uniquely through the tensor product. Uniqueness can also be checked on pure tensors, since they span the domain. In tensor bases the coefficient at row \((i,j)\) and column \((a,b)\) is \(S_{ia}T_{jb}\) by expanding both factors. This is the Kronecker product in lexicographic order.
\end{proof}

### Bilinear forms and tensors

\begin{proposition}\label{proposition-bilinear-forms-and-tensors}
There are natural isomorphisms
\[
\operatorname{Bilin}(V\times W,F)\cong (V\otimes W)^*
\cong V^*\otimes W^*
\]
in finite dimension. Thus a bilinear form is the same thing as a linear functional on a tensor product.
\end{proposition}

\begin{proof}\label{proof-of-proposition-bilinear-forms-and-tensors}
Each bilinear form corresponds to a unique functional by the universal property. Send \(\varphi\otimes\psi\) to the form \((v,w)\mapsto\varphi(v)\psi(w)\). In dual bases these products evaluate to one on exactly one basis pair and zero on the others. They therefore correspond to the dual basis of the tensor product in finite dimension. The defining formula uses no chosen basis.
\end{proof}

### Associativity and parentheses

\begin{theorem}\label{theorem-associativity-and-parentheses}
Tensor products are associative and distributive up to canonical isomorphism:
\[
(U\otimes V)\otimes W\cong U\otimes(V\otimes W),
\qquad U\otimes(V\oplus W)\cong (U\otimes V)\oplus(U\otimes W).
\]
These identifications are determined by the universal property.
\end{theorem}

\begin{proof}\label{proof-of-theorem-associativity-and-parentheses}
Both parenthesizations represent trilinear maps, so the rebracketing rule on pure tensors extends linearly with the reverse rule as inverse. For distribution send \(u\otimes(v,w)\) to \((u\otimes v,u\otimes w)\) by bilinearity. The reverse map adds the two tensor maps induced by the summand inclusions. Their composites fix the spanning pure tensors on both sides.
\end{proof}

\begin{remark}\label{remark-associativity-and-parentheses}
The safest way to reason about tensor products is not by coordinates but by the universal property: to define a linear map out of \(V\otimes W\), define a bilinear map out of \(V\times W\).
\end{remark}

### Pure tensors in coordinates

\begin{example}\label{example-pure-tensors-in-coordinates}
With standard bases of \(F^m\) and \(F^n\), the pure tensor \(x\otimes y\) may be represented by the rank-one matrix \(xy^\top\). A general tensor is a finite sum
\[
\sum_{r=1}^k x_r\otimes y_r,
\]
which corresponds to a sum of rank-one matrices. The tensor product is not the set of pure tensors only; sums of pure tensors are essential.
\end{example}

\begin{proposition}\label{proposition-pure-tensors-in-coordinates}
The bilinear map \((x,y)\mapsto xy^\top\) realizes \(F^m\otimes F^n\) as the vector space of \(m\times n\) matrices after bases have been chosen.
\end{proposition}

\begin{proof}\label{proof-2}
The matrices \(E_{ij}=e_i e_j^\top\) form a basis of the matrix space, and they are the images of \(e_i\otimes e_j\). Since the \(e_i\otimes e_j\) form a basis of \(F^m\otimes F^n\), the induced linear map is a bijection.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Under the matrix identification \(u\otimes v=uv^\top\), \((1,2)\otimes(3,4)\) has rows \((3,4),(6,8)\) and rank one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Is \(e_1\otimes e_1+e_2\otimes e_2\) simple in dimension two?

\begin{hint}
Check rank.
\end{hint}

\begin{solution}
The sum is the identity of rank two. A single outer product has column space of dimension at most one, so no.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Greub, *Multilinear Algebra*, treatments of tensor products and exterior powers. Compare universal properties with basis calculations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
