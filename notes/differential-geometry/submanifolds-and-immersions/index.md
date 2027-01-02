---
layout: note-detail
breadcrumb_child_label_en: "5. Submanifolds and immersions"
breadcrumb_child_label_fr: "5. Sous-variétés et immersions"
breadcrumb_child_label_zh: "5. 子流形与浸入"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/tensor-fields/"
note_next_url: "/notes/differential-geometry/differential-forms/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Find a level-set tangent space.
{: .note-learning-goal}

Submanifold theory determines when equations or parametrizations define
smooth spaces. The constant-rank theorem supplies the local normal forms from
which regular level sets, immersed images, and embeddings follow.

### Immersions, submersions, and embeddings

\begin{definition}\label{definition-immersions-submersions-and-embeddings}
A smooth map
\(F:M^m\to N^n\) is an immersion at \(p\) if
\(\mathrm{d}F_p\) is injective, and a submersion if it is surjective. It is an
embedding if it is an immersion and a homeomorphism onto its image with the
subspace topology.
\end{definition}

\begin{theorem}[constant rank]\label{theorem-constant-rank}
If
\(\operatorname{rank}\mathrm{d}F=r\) near \(p\), there are coordinates about
\(p\) and \(F(p)\) in which
\[
F(x^1,\ldots,x^m)=(x^1,\ldots,x^r,0,\ldots,0).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-constant-rank}
Choose charts and reorder coordinates so the first \(r\) output components have an invertible minor in the first \(r\) inputs. The map formed by those components followed by the remaining input coordinates is locally invertible by the inverse function theorem. In these new coordinates write \(F(u,v)=(u,H(u,v))\).

Its first \(r\) columns are independent, so constant rank forces every remaining column \((0,\partial_v H)\) to vanish. Shrink to a product box. Integration along the \(v\) segments gives \(H(u,v)=h(u)\). The target coordinate change \((a,b)\mapsto(a,b-h(a))\) has inverse given by addition and yields the required form. For rank zero the segment argument gives local constancy directly.
\end{proof}

The proof is the inverse function theorem applied after selecting a
nonzero \(r\times r\) Jacobian minor. It simultaneously generalizes the local
normal forms for immersions and submersions.

### Regular level sets

\begin{theorem}[regular value]\label{theorem-regular-value}
If
\(F:M^m\to N^n\) and \(q\in N\) is a regular value, meaning
\(\mathrm{d}F_p\) is surjective for every \(p\in F^{-1}(q)\), then
\(F^{-1}(q)\) is an embedded submanifold of dimension \(m-n\), with
\[
T_pF^{-1}(q)=\ker\mathrm{d}F_p.
\]
\end{theorem}

\begin{proof}\label{proof-1}
The submersion normal form
gives local coordinates in which \(F(x)=(x^1,\ldots,x^n)\). The level set is
then cut out by \(x^1=\cdots=x^n=\text{constant}\), so the remaining
\(m-n\) coordinates parametrize it. Differentiating the level-set identity
gives the tangent-space formula.
\end{proof}

\begin{example}[sphere and orthogonal group]\label{example-sphere-and-orthogonal-group}
For \(F(x)=|x|^2\), every \(r^2>0\) is regular and
\[
T_xS_r^{n-1}=\{v:x\cdot v=0\}.
\]
For \(G(A)=A^\top A\) on \(M_n(\mathbb R)\), the level \(G^{-1}(I)=O(n)\)
has tangent space at \(I\)
\[
T_IO(n)=\{X:X^\top+X=0\},
\]
the skew-symmetric matrices.
\end{example}

### Immersed versus embedded images

The map \(t\mapsto(\sin2t,\sin3t)\) can be immersive at a crossing, but
its image is not locally Euclidean there with the subspace topology. An
injective immersion need not be an embedding if its inverse onto the image is
not continuous. A proper injective immersion, however, is an embedding.

\begin{proposition}\label{proposition-immersed-versus-embedded-images}
If \(F:M\to N\) is a
proper injective immersion, then \(F\) is an embedding.
\end{proposition}

\begin{proof}\label{proof-2}
A proper map between locally
compact Hausdorff spaces is closed. Thus the continuous bijection
\(F:M\to F(M)\) is closed and has continuous inverse. Together with the
immersion property, this is exactly an embedding.
\end{proof}

### Transversality

Submanifolds \(A,B\subset M\) meet transversely at \(p\) if
\[
T_pA+T_pB=T_pM.
\]
Their intersection is then a submanifold of dimension
\(\dim A+\dim B-\dim M\). Transversality is stable under small perturbations
and makes the expected dimension count geometrically valid.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At \((1,0,0)\) the gradient of squared radius is \((2,0,0)\), so the sphere tangent vectors have first coordinate zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the tangent plane as a vector space at \((0,0,-1)\).

\begin{hint}
Use the differential kernel.
\end{hint}

\begin{solution}
The gradient is \((0,0,-2)\). Its orthogonal complement is the plane \(v_3=0\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Smooth Manifolds*, 2nd ed., Chapters 4–5 on constant rank and submanifolds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
