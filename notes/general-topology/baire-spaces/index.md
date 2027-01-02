---
layout: note-detail
breadcrumb_child_label_en: "18. Baire spaces"
breadcrumb_child_label_fr: "18. Espaces de Baire"
breadcrumb_child_label_zh: "18. 贝尔空间"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/compact-open-topology/"
note_next_url: "/notes/general-topology/stone-cech-compactification/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Recognize failure of the Baire property.
{: .note-learning-goal}

Baire category turns topology into a largeness principle: in complete or locally compact settings, countable intersections of dense open sets remain dense.

### Nowhere dense and meagre sets

Category distinguishes topologically small sets from large residual sets.

\begin{definition}\label{definition-nowhere-dense-and-meagre-sets}
A subset \(A\subseteq X\) is nowhere dense if \((\overline A)^\circ=\varnothing\). It is meagre, or of first category, if it is a countable union of nowhere dense sets. A residual set is the complement of a meagre set.
\end{definition}

\begin{definition}\label{definition-nowhere-dense-and-meagre-sets-2}
A Baire space is a space in which every countable intersection of dense open sets is dense.
\end{definition}

\begin{proposition}\label{proposition-nowhere-dense-and-meagre-sets}
A space is Baire if and only if no nonempty open set is meagre in itself.
\end{proposition}

\begin{proof}
If \(\bigcap_nU_n\) is not dense for dense open \(U_n\), then some nonempty open \(W\) is contained in \(\bigcup_n(X\setminus U_n)\), a countable union of nowhere dense closed sets relative to \(W\). Conversely, if a nonempty open \(W\) is meagre, write \(W=\bigcup_nA_n\) with \(A_n\) nowhere dense in \(X\) after taking relative closures; then the dense open sets \(X\setminus\overline{A_n}\) have intersection missing \(W\).
\end{proof}

### Complete metric theorem

Completeness prevents dense open requirements from collapsing under countable intersection.

\begin{theorem}\label{theorem-complete-metric-theorem}
Every complete metric space is a Baire space.
\end{theorem}

\begin{proof}
Let \(U_n\) be dense open sets and let \(O\) be a nonempty open set. Choose a closed ball \(\overline B_1\subseteq O\cap U_1\) of radius at most \(1\). Inductively choose closed balls \(\overline B_{n+1}\subseteq B_n\cap U_{n+1}\) with radius at most \(2^{-n}\). The centers form a Cauchy sequence, hence converge to some \(x\). Nested closed balls force \(x\in\overline B_n\subseteq U_n\) for every \(n\), and \(x\in O\). Thus \(O\) meets \(\bigcap_nU_n\).
\end{proof}

### Locally compact Hausdorff theorem

Local compactness is the nonmetric route to Baire category.

\begin{theorem}\label{theorem-locally-compact-hausdorff-theorem}
Every locally compact Hausdorff space is a Baire space.
\end{theorem}

\begin{proof}
Given dense open \(U_n\) and nonempty open \(O\), choose a nonempty open \(V_1\) with compact closure inside \(O\cap U_1\). Inductively choose nonempty open \(V_{n+1}\) with compact closure inside \(V_n\cap U_{n+1}\). The compact closed sets \(\overline{V_n}\) have the finite intersection property, so their intersection is nonempty. Any point in the intersection lies in \(O\cap\bigcap_nU_n\).
\end{proof}

### Consequences in analysis

Baire arguments often prove existence by showing the bad set is meagre.

\begin{corollary}\label{corollary-consequences-in-analysis}
A complete metric space cannot be written as a countable union of closed sets with empty interior.
\end{corollary}

\begin{proof}
Closed sets with empty interior are nowhere dense. A complete metric space is Baire, so the whole space, if nonempty, is not meagre in itself.
\end{proof}

\begin{example}\label{example-consequences-in-analysis}
The uniform boundedness principle and open mapping theorem in functional analysis are Baire category theorems disguised as linear analysis.
\end{example}

\begin{remark}\label{remark-consequences-in-analysis}
Topological largeness by category differs from measure-theoretic largeness: a set can be dense \(G_\delta\) and have measure zero.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The rationals form a countable union of relatively closed singletons with empty interior in \(\mathbb Q\). Hence they are meagre in themselves.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Construct open dense subsets with empty intersection.

\begin{hint}
Enumerate the rationals.
\end{hint}

\begin{solution}
Remove the \(k\)th rational in the \(k\)th set. Each complement is relatively open dense, while every point is eventually excluded from the intersection.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapter 8 on Baire spaces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
