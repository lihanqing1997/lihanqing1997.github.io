---
layout: note-detail
breadcrumb_child_label_en: "16. Paracompactness and partitions of unity"
breadcrumb_child_label_fr: "16. Paracompacité et partitions de l’unité"
breadcrumb_child_label_zh: "16. 仿紧性与单位分解"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/metrization-theorems/"
note_next_url: "/notes/general-topology/compact-open-topology/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Normalize a partition of unity.
{: .note-learning-goal}

Paracompactness is the topological condition that lets local constructions be patched globally. Partitions of unity are its analytic expression.

### Locally finite refinements

Local finiteness prevents infinitely many sets from interacting near a point.

\begin{definition}\label{definition-locally-finite-refinements}
A family \(\mathcal V\) of subsets of \(X\) is locally finite if every point has a neighborhood meeting only finitely many members of \(\mathcal V\). A space is paracompact if every open cover has a locally finite open refinement.
\end{definition}

\begin{proposition}\label{proposition-locally-finite-refinements}
In a locally finite family \(\{A_i\}\), \(\overline{\bigcup_iA_i}=\bigcup_i\overline{A_i}\).
\end{proposition}

\begin{proof}\label{proof-1}
The inclusion from right to left is always true. For the reverse inclusion, if \(x\notin\bigcup_i\overline{A_i}\), choose a neighborhood \(U\) of \(x\) meeting only finitely many \(A_i\). Shrink \(U\) further to avoid the finitely many relevant closures. The resulting neighborhood misses every \(A_i\), so \(x\notin\overline{\bigcup_iA_i}\).
\end{proof}

### Paracompact Hausdorff spaces

Paracompactness plus Hausdorff separation implies strong normality properties.

\begin{theorem}\label{theorem-paracompact-hausdorff-spaces}
Every paracompact Hausdorff space is normal.
\end{theorem}

\begin{proof}\label{proof-2}
Let \(A,B\) be disjoint closed sets. For each \(a\in A\), Hausdorff regularity in a paracompact Hausdorff space gives an open neighborhood \(U_a\) whose closure misses \(B\). Refine the cover \(\{U_a:a\in A\}\cup\{X\setminus A\}\) by a locally finite open cover. The union of refinement elements meeting \(A\) is an open neighborhood of \(A\); local finiteness ensures its closure is contained in the union of the corresponding closures and still misses \(B\). Symmetrically obtain an open neighborhood of \(B\) disjoint from the first.
\end{proof}

\begin{remark}\label{remark-paracompact-hausdorff-spaces}
The proof shows why local finiteness is the right finiteness condition: it allows closures to commute with unions.
\end{remark}

### Partitions of unity

A partition of unity turns an open cover into continuous weights.

\begin{definition}\label{definition-partitions-of-unity}
A partition of unity subordinate to an open cover \(\mathcal U\) is a family of continuous functions \(\{\varphi_i:X\to[0,1]\}\) such that the supports \(\operatorname{supp}\varphi_i=\overline{\{x:\varphi_i(x)\ne0\}}\) are locally finite, each support lies in some member of \(\mathcal U\), and \(\sum_i\varphi_i(x)=1\) for all \(x\).
\end{definition}

\begin{theorem}\label{theorem-partitions-of-unity}
Every open cover of a paracompact Hausdorff space admits a subordinate partition of unity.
\end{theorem}

\begin{proof}\label{proof-3}
First take a locally finite open refinement and then shrink it so that closures remain inside chosen cover elements, using normality. Urysohn functions produce bump functions that are positive on the smaller sets and supported in the larger sets. Local finiteness makes the pointwise sum finite and continuous. Dividing each bump function by the total sum gives a partition of unity.
\end{proof}

### Metric spaces

Metric spaces are paracompact, which explains why partitions of unity are so common in analysis and geometry.

\begin{theorem}\label{theorem-metric-spaces}
Every metric space is paracompact.
\end{theorem}

\begin{proof}\label{proof-4}
Given an open cover, assign to each point a radius small enough that its ball lies in some cover element. For each scale \(n\), choose a maximal separated set among points with radius at least \(2^{-n}\), and take appropriately sized balls around those chosen points. The separatedness gives local finiteness at each scale, and the scale construction yields a \(\sigma\)-locally finite open refinement. A standard collection-by-first-scale argument converts this into a locally finite refinement.
\end{proof}

\begin{remark}\label{remark-metric-spaces}
This theorem is deep enough that many notes use it as a black box. The key geometric idea is that metric balls can be chosen with controlled overlap.
\end{remark}

<!-- quality-consolidation -->

### From refinements to global constructions

\begin{theorem}\label{theorem-from-refinements-to-global-constructions}
Every paracompact Hausdorff
space is normal. Every open cover of a paracompact Hausdorff space admits a
locally finite partition of unity subordinate to it when the space is a
smooth manifold, and a continuous partition under standard complete
regularity hypotheses.
\end{theorem}

\begin{proof}\label{proof-of-theorem-from-refinements-to-global-constructions}
For regularity separate a point \(x\) from a closed \(F\). For each \(y\in F\) choose an open neighborhood with closure missing \(x\) by Hausdorffness. Add \(X\setminus F\) and take a locally finite open refinement. The union of closures of members meeting \(F\) is closed by local finiteness, misses \(x\), and contains an open neighborhood of \(F\). This proves regularity. Repeat with a closed set in place of \(x\), now using regularity to choose the neighborhoods. This proves normality. For any open cover choose a locally finite open refinement \(V_i\) whose closures lie inside original members by first shrinking point neighborhoods using regularity.

Repeat to get a locally finite refinement with closures inside the \(V_i\). Group its closures by containing \(V_i\) to obtain closed \(F_i\subset V_i\) covering \(X\). Urysohn gives functions in \([0,1]\) equal to one on \(F_i\) and zero outside \(V_i\). The locally finite sum is positive. Divide by it to obtain a continuous subordinate partition.

On a smooth manifold use a locally finite cover by relatively compact coordinate balls with closures inside original members for \(V_i\). Each compact \(F_i\) is covered by finitely many smaller coordinate balls with smooth bumps positive there and supported in \(V_i\). Sum these bumps for each \(i\) and normalize as before.
\end{proof}

Local finiteness is the crucial condition: at each point only finitely many
summands are nonzero, so
\[
\sum_i\rho_i=1
\]
is continuous or smooth without any convergence problem. If local data
\(T_i\) live in a convex space, then
\[
T=\sum_i\rho_iT_i
\]
patches them globally while retaining the desired local property.

\begin{example}[Riemannian metrics]\label{example-riemannian-metrics}
Pull the
Euclidean metric back through each manifold chart to obtain \(g_i\). A
subordinate smooth partition gives
\[
g=\sum_i\rho_i g_i.
\]
Every \(g_i\) is positive definite and the coefficients are nonnegative with
sum one, so \(g\) is a global Riemannian metric. The same method constructs
connections, bundle metrics, and globally defined test functions.
\end{example}

\begin{counterexample}\label{counterexample-from-refinements-to-global-constructions}
The long line is
locally Euclidean and Hausdorff but not paracompact. Thus local manifold-like
behavior alone does not guarantee partitions of unity; second countability
in the standard manifold definition supplies paracompactness.
\end{counterexample}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \([0,1]\) take \(a=(2/3-x)_+\) and \(b=(x-1/3)_+\). Their sum is positive, so dividing each by that sum gives continuous functions adding to one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the normalized weights at \(1/2\).

\begin{hint}
Evaluate each numerator.
\end{hint}

\begin{solution}
Both equal \(1/6\), with total \(1/3\). Each weight is therefore \(1/2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapter 6 on metrization and paracompactness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
