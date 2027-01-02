---
layout: note-detail
breadcrumb_child_label_en: "15. Metrization theorems"
breadcrumb_child_label_fr: "15. Théorèmes de métrisation"
breadcrumb_child_label_zh: "15. 度量化定理"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/tietze-extension-theorem/"
note_next_url: "/notes/general-topology/paracompactness-and-partitions-of-unity/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Disprove metrizability with a separation property.
{: .note-learning-goal}

Metrization theorems ask when an abstract topology comes from a metric. They identify which countability and separation assumptions make topology quantitatively measurable.

### Metrics and induced topology

Every metric gives a topology, but many topologies are not metric.

\begin{definition}\label{definition-metrics-and-induced-topology}
A metric \(d\) on \(X\) induces the topology whose basis is the family of open balls \(B_d(x,\varepsilon)=\{y:d(x,y)<\varepsilon\}\). A space is metrizable if its topology is induced by some metric.
\end{definition}

\begin{proposition}\label{proposition-metrics-and-induced-topology}
Every metrizable space is Hausdorff, regular, and first countable.
\end{proposition}

\begin{proof}
Distinct points have positive distance, and disjoint balls of radius less than half that distance separate them. If \(x\notin F\) with \(F\) closed, then \(d(x,F)>0\) need not hold globally, but because \(F\) is closed there is some ball around \(x\) disjoint from \(F\); smaller concentric balls separate \(x\) and \(F\). The balls \(B(x,1/n)\) form a countable local basis.
\end{proof}

### Urysohn metrization theorem

Second countability plus regularity produces enough continuous functions to embed into a metric cube.

\begin{theorem}\label{theorem-urysohn-metrization-theorem}
Every regular second-countable \(T_1\) space is metrizable.
\end{theorem}

\begin{proof}
Let \(\{B_n\}\) be a countable basis. For each pair \(B_i,\overline{B_i}\subseteq B_j\), Urysohn-type regularity in a regular second-countable space gives a continuous function \(f_{ij}:X\to[0,1]\) that is \(1\) on \(\overline{B_i}\) and \(0\) outside \(B_j\). The countable family of such functions separates points and closed sets. The map \(F:X\to[0,1]^{\mathbb N}\) collecting these functions is an embedding. Since the Hilbert cube is metrizable, the subspace \(F(X)\) is metrizable, and the pulled-back metric metrizes \(X\).
\end{proof}

\begin{remark}\label{remark-urysohn-metrization-theorem}
A common statement assumes normality; regular second-countable \(T_1\) spaces are normal, so the function construction is available.
\end{remark}

### Nagata-Smirnov theorem

Second countability can be replaced by a locally finite basis condition.

\begin{theorem}\label{theorem-nagata-smirnov-theorem}
A regular \(T_1\) space is metrizable if and only if it has a \(\sigma\)-locally finite basis.
\end{theorem}

\begin{proof}
One direction follows from metric spaces admitting \(\sigma\)-locally finite refinements by balls at dyadic scales. For the converse, a \(\sigma\)-locally finite basis gives countably many locally finite covers. Regularity lets one shrink these covers, and the associated distance-to-complement functions separate points from closed sets. Combining the countably many pseudometrics into \(d(x,y)=\sum_n2^{-n}\min(1,d_n(x,y))\) gives a metric inducing the original topology.
\end{proof}

\begin{remark}\label{remark-nagata-smirnov-theorem}
This theorem is the natural metrization result for spaces larger than second countable spaces.
\end{remark}

### Moore and paracompact variants

Metrization theory is a map of how local bases, refinements, and separation interact.

\begin{definition}\label{definition-moore-and-paracompact-variants}
A development on \(X\) is a sequence of open covers \(\mathcal U_n\) such that for every \(x\), the stars \(\operatorname{St}(x,\mathcal U_n)\) form a local basis at \(x\).
\end{definition}

\begin{theorem}\label{theorem-moore-and-paracompact-variants}
A regular space with a \(\sigma\)-locally finite development is metrizable.
\end{theorem}

\begin{proof}
The development gives controlled local neighborhoods, and \(\sigma\)-local finiteness permits the construction of continuous functions or pseudometrics subordinate to the covers. Summing the resulting pseudometrics gives a metric whose balls refine and are refined by the star neighborhoods, hence induces the original topology.
\end{proof}

\begin{example}\label{example-moore-and-paracompact-variants}
Many function spaces are not metrizable because they fail first countability or have no countable/local-finite basis compatible with the relevant topology.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
An infinite cofinite space cannot carry a compatible metric because every two nonempty open sets intersect.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Which property of metric balls contradicts this?

\begin{hint}
Take two distinct centers.
\end{hint}

\begin{solution}
Balls of radii one third of the center distance are disjoint by the triangle inequality, giving Hausdorff separation.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapter 6 on metrization and paracompactness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
