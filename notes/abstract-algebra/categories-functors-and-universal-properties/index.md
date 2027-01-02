---
layout: note-detail
breadcrumb_child_label_en: "19. Categories, functors, and universal properties"
breadcrumb_child_label_fr: "19. Catégories, foncteurs et propriétés universelles"
breadcrumb_child_label_zh: "19. 范畴、函子与泛性质"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/characters-and-orthogonality/"
note_next_url: "/notes/abstract-algebra/noetherian-and-artinian-conditions/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Construct a mediating map for a product.
{: .note-learning-goal}

Category language records patterns common to groups, rings, modules, fields, and vector spaces. Universal properties identify objects by the maps into or out of them, not by a chosen construction.

### Categories

\begin{definition}\label{definition-categories}
A category \(\mathcal C\) consists of objects, morphism sets \(\operatorname{Hom}_{\mathcal C}(A,B)\), identity morphisms, and associative composition. Examples include \(\mathbf{Set}\), \(\mathbf{Grp}\), \(\mathbf{Ring}\), and \(R\)-\(\mathbf{Mod}\).
\end{definition}

\begin{example}\label{example-categories}
In \(\mathbf{Grp}\), objects are groups and morphisms are group homomorphisms. In \(R\)-\(\mathbf{Mod}\), objects are \(R\)-modules and morphisms are \(R\)-linear maps.
\end{example}

### Isomorphisms and uniqueness

\begin{definition}\label{definition-isomorphisms-and-uniqueness}
A morphism \(f:A\to B\) is an isomorphism if there exists \(g:B\to A\) with \(gf=\operatorname{id}_A\) and \(fg=\operatorname{id}_B\).
\end{definition}

\begin{proposition}\label{proposition-isomorphisms-and-uniqueness}
An object satisfying a universal property is unique up to unique isomorphism, whenever the universal property specifies a representing object for a given mapping problem.
\end{proposition}

\begin{proof}\label{proof-1}
Suppose \(A\) and \(B\) both satisfy the same universal property. Applying the property of \(A\) to \(B\) gives a unique map \(A\to B\), and applying the property of \(B\) to \(A\) gives a unique map \(B\to A\). The composites satisfy the same defining property as identity maps, so uniqueness forces both composites to be identities.
\end{proof}

### Functors

\begin{definition}\label{definition-functors}
A covariant functor \(F:\mathcal C\to\mathcal D\) assigns objects to objects and morphisms to morphisms, preserving identities and composition. A contravariant functor reverses arrows.
\end{definition}

\begin{example}\label{example-functors}
The forgetful functor \(\mathbf{Grp}\to\mathbf{Set}\) sends a group to its underlying set. The dual-space construction \(V\mapsto V^*\) is contravariant on finite-dimensional vector spaces.
\end{example}

### Products and coproducts

\begin{definition}\label{definition-products-and-coproducts}
A product of \(A\) and \(B\) is an object \(A\times B\) with projections to \(A\) and \(B\) such that every pair of maps \(X\to A\), \(X\to B\) factors uniquely through \(X\to A\times B\). Coproducts reverse the arrows.
\end{definition}

\begin{example}\label{example-products-and-coproducts}
The product in groups is the direct product. The coproduct in abelian groups is the direct sum, but the coproduct in groups is the free product.
\end{example}

### Free objects

\begin{definition}\label{definition-free-objects}
A free object on a set \(S\) is an object \(F(S)\) equipped with a map \(S\to U(F(S))\) such that every set map \(S\to U(A)\) uniquely extends to a morphism \(F(S)\to A\).
\end{definition}

\begin{example}\label{example-free-objects}
The free group on \(S\) consists of reduced words in letters from \(S\) and their formal inverses. The free \(R\)-module on \(S\) is the direct sum \(\bigoplus_{s\in S}R\).
\end{example}

### Universal quotients and tensor products

\begin{proposition}\label{proposition-universal-quotients-and-tensor-products}
Quotient groups, quotient rings, and quotient modules are universal among maps killing a specified normal subgroup, ideal, or submodule. Tensor products are universal among bilinear maps.
\end{proposition}

\begin{proof}\label{proof-of-proposition-universal-quotients-and-tensor-products}
For any map killing the defining subgroup, ideal or submodule, two representatives of a class have equal images since their quotient or difference is killed. Mapping a class to this common value respects the induced operations. Every class has a representative, forcing uniqueness. For a tensor product start from the free module on pairs and kill the additivity and scalar relations in each slot. A bilinear map extends linearly to the free module and kills exactly the required relations in the sense that their span lies in the kernel. It thus descends uniquely by the quotient argument.
\end{proof}

\begin{remark}\label{remark-universal-quotients-and-tensor-products}
Universal properties make constructions portable. Once an object is characterized by its mapping property, any two concrete models are canonically isomorphic.
\end{remark}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

<!-- quality-consolidation -->

### Representable functors and Yoneda

\begin{theorem}[Yoneda lemma]\label{theorem-yoneda-lemma}
For a locally small
category \(\mathcal C\), an object \(A\), and a functor
\(F:\mathcal C\to\mathbf{Set}\), there is a natural bijection
\[
\operatorname{Nat}(\operatorname{Hom}(A,-),F)
\cong F(A),
\qquad
\eta\longmapsto\eta_A(\operatorname{id}_A).
\]
\end{theorem}

\begin{proof}\label{proof-2}
Given \(x\in F(A)\), define
\[
\eta_X(f:A\to X)=F(f)(x).
\]
Functoriality makes \(\eta\) natural. Conversely, naturality for
\(f:A\to X\) gives
\[
\eta_X(f)=F(f)\bigl(\eta_A(\operatorname{id}_A)\bigr),
\]
so every natural transformation has this form, uniquely.
\end{proof}

The contravariant Yoneda embedding
\[
A\longmapsto\operatorname{Hom}(-,A)
\]
is fully faithful. An object is therefore determined, up to unique
isomorphism, by all morphisms into it. This formalizes the principle that
mathematical objects are characterized by their relations rather than by an
internal presentation.

### Adjunctions organize universal constructions

\begin{definition}\label{definition-adjunctions-organize-universal-constructions}
Functors
\(F:\mathcal C\rightleftarrows\mathcal D:G\) are adjoint,
\(F\dashv G\), if there are natural bijections
\[
\operatorname{Hom}_{\mathcal D}(F(C),D)
\cong\operatorname{Hom}_{\mathcal C}(C,G(D)).
\]
\end{definition}

Free groups are left adjoint to the forgetful functor from groups to sets;
tensor product is left adjoint to \(\operatorname{Hom}\):
\[
\operatorname{Hom}(M\otimes_RN,P)
\cong\operatorname{Hom}(M,\operatorname{Hom}(N,P)).
\]
Left adjoints preserve colimits and right adjoints preserve limits, allowing
many preservation theorems to be proved once at the categorical level.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Given \(f(t)=t^2\) and \(g(t)=1-t\), the unique map to \(\mathbb R^2\) with these projections is \(t\mapsto(t^2,1-t)\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Identify a product of a set \(X\) with a singleton.

\begin{hint}
Inspect the first projection.
\end{hint}

\begin{solution}
Every pair is \((x,*)\). Projecting to \(x\) has inverse \(x\mapsto(x,*)\), giving a canonical isomorphism with \(X\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Leinster, *Basic Category Theory*, Chapter 5 on limits and colimits.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
