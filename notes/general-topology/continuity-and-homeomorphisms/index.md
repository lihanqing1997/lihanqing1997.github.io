---
layout: note-detail
breadcrumb_child_label_en: "3. Continuity and homeomorphisms"
breadcrumb_child_label_fr: "3. Continuité et homéomorphismes"
breadcrumb_child_label_zh: "3. 连续性与同胚"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/bases-and-subbases/"
note_next_url: "/notes/general-topology/subspaces-and-quotient-spaces/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Test whether a bijection is a homeomorphism.
{: .note-learning-goal}

Continuity is the structure-preserving notion for topological spaces. A homeomorphism is an isomorphism of topological spaces, so all purely topological properties are invariant under it.

### Equivalent forms of continuity

Continuity can be read from open sets, closed sets, closures, or neighborhoods.

\begin{definition}\label{definition-equivalent-forms-of-continuity}
A map \(f:X\to Y\) is continuous if \(f^{-1}(V)\) is open in \(X\) for every open set \(V\subseteq Y\).
\end{definition}

\begin{proposition}\label{proposition-equivalent-forms-of-continuity}
For \(f:X\to Y\), the following are equivalent: \(f\) is continuous; inverse images of closed sets are closed; \(f(\overline A)\subseteq\overline{f(A)}\) for every \(A\subseteq X\); and for every \(x\in X\), every neighborhood of \(f(x)\) pulls back to a neighborhood of \(x\).
\end{proposition}

\begin{proof}
The closed-set version follows by complementing inverse images. If \(f\) is continuous and \(x\in\overline A\), then every neighborhood of \(f(x)\) has inverse image a neighborhood of \(x\), hence meets \(A\); its image meets \(f(A)\), so \(f(x)\in\overline{f(A)}\). The closure condition applied to \(A=f^{-1}(F)\) with \(F\) closed gives \(f(\overline A)\subseteq F\), hence \(\overline A=A\), so \(A\) is closed. The neighborhood form is just the definition localized at a point.
\end{proof}

### Composition and categorical behavior

Continuous maps compose, which is why topological spaces form a category.

\begin{proposition}\label{proposition-composition-and-categorical-behavior}
If \(f:X\to Y\) and \(g:Y\to Z\) are continuous, then \(g\circ f:X\to Z\) is continuous. The identity map on every topological space is continuous.
\end{proposition}

\begin{proof}
For an open set \(W\subseteq Z\), \((g\circ f)^{-1}(W)=f^{-1}(g^{-1}(W))\). Since \(g^{-1}(W)\) is open in \(Y\) and \(f\) is continuous, this inverse image is open in \(X\). The identity case is immediate because inverse images under the identity do nothing.
\end{proof}

\begin{remark}\label{remark-composition-and-categorical-behavior}
This observation is modest but decisive: topological constructions are designed by universal properties involving continuous maps.
\end{remark}

### Homeomorphisms and invariants

Homeomorphic spaces may look different externally, but their open-set structures are identical.

\begin{definition}\label{definition-homeomorphisms-and-invariants}
A homeomorphism \(f:X\to Y\) is a bijection such that both \(f\) and \(f^{-1}\) are continuous. Spaces \(X\) and \(Y\) are homeomorphic if such a map exists.
\end{definition}

\begin{proposition}\label{proposition-homeomorphisms-and-invariants}
A bijection \(f:X\to Y\) is a homeomorphism if and only if \(U\subseteq X\) is open exactly when \(f(U)\subseteq Y\) is open.
\end{proposition}

\begin{proof}
If \(f\) is a homeomorphism, open sets in \(X\) have open images because \(f(U)=(f^{-1})^{-1}(U)\), and open sets in \(Y\) have open inverse images by continuity of \(f\). Conversely, if the open-set equivalence holds, then inverse images under \(f\) and under \(f^{-1}\) preserve open sets, so both maps are continuous.
\end{proof}

\begin{example}\label{example-homeomorphisms-and-invariants}
The interval \((0,1)\) is homeomorphic to \(\mathbb R\) via \(x\mapsto \tan(\pi(x-\frac12))\). Boundedness and length are not topological properties; openness, connectedness, and compactness behavior are.
\end{example}

### Open and closed maps

A continuous bijection need not be a homeomorphism unless one controls images of open or closed sets.

\begin{definition}\label{definition-open-and-closed-maps}
A map \(f:X\to Y\) is open if it sends open subsets of \(X\) to open subsets of \(Y\), and closed if it sends closed subsets to closed subsets.
\end{definition}

\begin{proposition}\label{proposition-open-and-closed-maps}
A continuous bijection that is open or closed is a homeomorphism.
\end{proposition}

\begin{proof}
Let \(f:X\to Y\) be a continuous bijection. To show \(f^{-1}\) is continuous, it is enough to show inverse images of open sets under \(f^{-1}\) are open; these inverse images are exactly sets of the form \(f(U)\) with \(U\) open in \(X\). Thus openness of this continuous bijection makes its inverse continuous and gives a homeomorphism. If \(f\) is closed, apply the same argument to closed sets.
\end{proof}

\begin{remark}\label{remark-open-and-closed-maps}
The compact-Hausdorff theorem is a major instance: a continuous bijection from a compact space to a Hausdorff space is closed, hence a homeomorphism.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The identity from the discrete line to the usual line is continuous because all subsets of the domain are open.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Is the inverse of the identity map from the discrete line to the usual line continuous?

\begin{hint}
Test a singleton.
\end{hint}

\begin{solution}
The inverse image of an open discrete singleton is a singleton in the usual line, which is not open.
\end{solution}
\end{exercise}
\begin{exercise}\label{exercise-open-bijection}
Assume only that \(f:X\to Y\) is an open bijection. Which of \(f\) and \(f^{-1}\) must be continuous? Give a counterexample for the other direction.

\begin{hint}
Test \(f^{-1}\) on an open set in \(X\), then reverse the roles of the two topologies in the preceding problem.
\end{hint}

\begin{solution}
For each open \(U\subset X\), its inverse image under \(f^{-1}\) is \(f(U)\), open in \(Y\). Thus \(f^{-1}\) is continuous. Take \(f\) to be the identity from the usual real line to the discrete real line. It is open because every subset of the target is open. Yet the inverse image under \(f\) of the open singleton \(\{0\}\) is a singleton, which is not open in the usual topology.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapter 2 on topologies, maps and constructions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
