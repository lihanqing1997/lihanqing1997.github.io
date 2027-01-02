---
layout: note-detail
breadcrumb_child_label_en: "4. Subspaces and quotient spaces"
breadcrumb_child_label_fr: "4. Sous-espaces et espaces quotients"
breadcrumb_child_label_zh: "4. 子空间与商空间"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/continuity-and-homeomorphisms/"
note_next_url: "/notes/general-topology/product-topology/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Track open sets through identification.
{: .note-learning-goal}

Subspaces and quotient spaces are the two basic ways to form new topological spaces from old ones: restrict the open sets, or identify points and push the topology forward.

### Subspace topology

A subspace inherits exactly the open information visible from the ambient space.

\begin{definition}\label{definition-subspace-topology}
If \(A\subseteq X\), the subspace topology on \(A\) is \(\mathcal T_A=\{A\cap U:U\text{ open in }X\}\).
\end{definition}

\begin{proposition}\label{proposition-subspace-topology}
A map \(f:Y\to A\) is continuous into the subspace \(A\) if and only if the composite \(Y\to A\hookrightarrow X\) is continuous.
\end{proposition}

\begin{proof}\label{proof-1}
If \(f:Y\to A\) is continuous, composing with the inclusion is continuous. Conversely, if the composite \(i\circ f:Y\to X\) is continuous and \(A\cap U\) is open in \(A\), then \(f^{-1}(A\cap U)=(i\circ f)^{-1}(U)\), open in \(Y\).
\end{proof}

\begin{proposition}\label{proposition-subspace-topology-2}
For \(B\subseteq A\subseteq X\), the closure of \(B\) in \(A\) is \(A\cap\overline B^X\).
\end{proposition}

\begin{proof}\label{proof-2}
The set \(A\cap\overline B^X\) is closed in \(A\) and contains \(B\). If \(C\) is closed in \(A\) and contains \(B\), then \(C=A\cap F\) for some closed \(F\subseteq X\) with \(B\subseteq F\), so \(\overline B^X\subseteq F\) and \(A\cap\overline B^X\subseteq C\).
\end{proof}

### Quotient topology

A quotient topology is the finest topology on the set of identified points that makes the projection continuous.

\begin{definition}\label{definition-quotient-topology}
Let \(q:X\to Y\) be a surjective map. The quotient topology on \(Y\) is defined by declaring \(V\subseteq Y\) open if and only if \(q^{-1}(V)\) is open in \(X\). A map with this topology is a quotient map.
\end{definition}

\begin{proposition}\label{proposition-quotient-topology}
The quotient topology is a topology, and \(q:X\to Y\) is continuous by construction.
\end{proposition}

\begin{proof}\label{proof-3}
The empty set and \(Y\) pull back to \(\varnothing\) and \(X\). Inverse images preserve arbitrary unions and finite intersections, so the declared open sets are closed under the topology operations. Since an open set \(V\subseteq Y\) is defined by \(q^{-1}(V)\) being open, \(q\) is continuous.
\end{proof}

### Universal property of quotients

The quotient topology is best understood by how maps out of the quotient are tested.

\begin{theorem}\label{theorem-universal-property-of-quotients}
Let \(q:X\to Y\) be a quotient map and \(Z\) a topological space. A map \(g:Y\to Z\) is continuous if and only if \(g\circ q:X\to Z\) is continuous.
\end{theorem}

\begin{proof}\label{proof-4}
If \(g\) is continuous, then \(g\circ q\) is continuous. Conversely, suppose \(g\circ q\) is continuous. For an open set \(W\subseteq Z\), \((g\circ q)^{-1}(W)=q^{-1}(g^{-1}(W))\) is open in \(X\). By the definition of quotient topology, \(g^{-1}(W)\) is open in \(Y\), so \(g\) is continuous.
\end{proof}

\begin{corollary}\label{corollary-universal-property-of-quotients}
To define a continuous map on a quotient \(X/{\sim}\), it is enough to define a continuous map on \(X\) that is constant on equivalence classes.
\end{corollary}

\begin{proof}\label{proof-5}
Such a map factors uniquely through the quotient set. The universal property then gives continuity of the induced map.
\end{proof}

### Saturated sets and common pitfalls

A quotient can destroy separation properties if equivalence classes are not well behaved.

\begin{definition}\label{definition-saturated-sets-and-common-pitfalls}
A subset \(A\subseteq X\) is saturated with respect to \(q:X\to Y\) if \(A=q^{-1}(q(A))\), equivalently if it is a union of fibers of \(q\).
\end{definition}

\begin{proposition}\label{proposition-saturated-sets-and-common-pitfalls}
For a quotient map \(q:X\to Y\), open subsets of \(Y\) correspond exactly to open saturated subsets of \(X\).
\end{proposition}

\begin{proof}\label{proof-6}
If \(V\subseteq Y\) is open, then \(q^{-1}(V)\) is open and saturated. Conversely, if \(A\subseteq X\) is open and saturated, then \(A=q^{-1}(q(A))\); by the quotient definition, \(q(A)\) is open in \(Y\).
\end{proof}

\begin{example}\label{example-saturated-sets-and-common-pitfalls}
Identifying the endpoints of \([0,1]\) gives a circle. Identifying a nonclosed dense subset to a point may produce a quotient that is not Hausdorff.
\end{example}

<!-- quality-consolidation -->

### Quotients can destroy separation

\begin{counterexample}\label{counterexample-quotients-can-destroy-separation}
Let
\(\mathbb Q\subset\mathbb R\) be collapsed to one point. In the quotient
\(\mathbb R/\mathbb Q\), every neighborhood of the collapsed point has dense
preimage and meets every saturated neighborhood of every irrational class.
The quotient is not Hausdorff. Thus a quotient of a Hausdorff space need not
be Hausdorff.
\end{counterexample}

\begin{proposition}\label{proposition-quotients-can-destroy-separation}
If \(X\) is compact
Hausdorff and an equivalence relation
\[
R=\{(x,y):x\sim y\}\subset X\times X
\]
is closed, then \(X/{\sim}\) is compact Hausdorff.
\end{proposition}

\begin{proof}\label{proof-of-proposition-quotients-can-destroy-separation}
Write \(q\) for the quotient map. Each equivalence class is closed by taking a slice of \(R\), hence compact. For closed \(F\) the saturation \(q^{-1}q(F)\) is the projection of \(R\cap(X\times F)\), a compact subset of the Hausdorff space \(X\) after projection and hence closed. Thus \(q\) is closed. Distinct classes have disjoint open neighborhoods by normality of compact Hausdorff spaces. Replace each neighborhood \(U\) by the saturated open set \(X\setminus q^{-1}q(X\setminus U)\), still containing its class. Their images separate the two quotient points. Compactness follows from continuity and surjectivity of \(q\).
\end{proof}

Closedness of \(R\) separates inequivalent classes by saturated
neighborhoods; compactness makes the saturation argument finite. This
criterion explains why gluing closed faces of a compact polygon produces
well-behaved surfaces, while arbitrary identifications can produce
non-Hausdorff spaces.

### Universal property of a quotient

If \(q:X\to X/{\sim}\), a map
\(\overline f:X/{\sim}\to Y\) is continuous exactly when
\(\overline f\circ q\) is continuous. Therefore a continuous
\(f:X\to Y\) descends uniquely precisely when it is constant on equivalence
classes. This is the reliable method for defining maps out of glued spaces.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Gluing 0 to 1 in \([0,1]\) makes the image of \([0,1/4)\) nonopen since its full preimage also contains the isolated point 1 in that preimage.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find an open neighborhood of the glued point.

\begin{hint}
Include a piece at both ends.
\end{hint}

\begin{solution}
The union \([0,1/4)\cup(3/4,1]\) is relatively open and saturated. Its image is open by the quotient definition.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapter 2 on topologies, maps and constructions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
