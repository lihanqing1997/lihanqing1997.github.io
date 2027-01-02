---
layout: note-detail
breadcrumb_child_label_en: "7. Compactness"
breadcrumb_child_label_fr: "7. Compacité"
breadcrumb_child_label_zh: "7. 紧性"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/separation-axioms/"
note_next_url: "/notes/general-topology/connectedness-and-path-connectedness/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Extract a finite subcover or prove none exists.
{: .note-learning-goal}

Compactness is the topological form of finite extraction. It lets infinitely many local pieces be controlled by finitely many of them.

### Open covers and finite extraction

The definition is global, but it is used by pulling covers back, pushing them forward, and passing to closed subsets.

\begin{definition}\label{definition-open-covers-and-finite-extraction}
A space \(X\) is compact if every open cover \(\{U_\alpha\}_{\alpha\in A}\) of \(X\) has a finite subcover. A subset \(K\subseteq X\) is compact if it is compact in the subspace topology.
\end{definition}

\begin{proposition}\label{proposition-open-covers-and-finite-extraction}
A closed subset of a compact space is compact.
\end{proposition}

\begin{proof}
Let \(F\subseteq X\) be closed and let \(\{U_\alpha\}\) be an open cover of \(F\) in the subspace topology. Write \(U_\alpha=F\cap V_\alpha\) with \(V_\alpha\) open in \(X\). Then \(\{V_\alpha\}\cup\{X\setminus F\}\) covers \(X\). Compactness gives finitely many \(V_{\alpha_k}\) together with possibly \(X\setminus F\); intersecting with \(F\) gives a finite cover of \(F\).
\end{proof}

\begin{proposition}\label{proposition-open-covers-and-finite-extraction-2}
The continuous image of a compact space is compact.
\end{proposition}

\begin{proof}
If \(f:X\to Y\) is continuous and \(\{V_\alpha\}\) covers \(f(X)\), then \(\{f^{-1}(V_\alpha)\}\) is an open cover of \(X\). Choose finitely many inverse images covering \(X\); the corresponding \(V_\alpha\) cover \(f(X)\).
\end{proof}

### Finite intersection property

Closed-set language turns compactness into an intersection theorem.

\begin{theorem}\label{theorem-finite-intersection-property}
A space \(X\) is compact if and only if every family of closed sets with the finite intersection property has nonempty total intersection.
\end{theorem}

\begin{proof}
A family \(\{F_\alpha\}\) has the finite intersection property exactly when no finite subfamily of the open complements \(X\setminus F_\alpha\) covers \(X\). If \(\bigcap_\alpha F_\alpha=\varnothing\), then the complements form an open cover. Compactness gives a finite subcover, equivalent to a finite subfamily of the \(F_\alpha\) having empty intersection. The converse is the same argument in reverse.
\end{proof}

\begin{corollary}\label{corollary-finite-intersection-property}
In a compact space, a decreasing sequence \(F_1\supseteq F_2\supseteq\cdots\) of nonempty closed sets has nonempty intersection.
\end{corollary}

\begin{proof}
Every finite subfamily has intersection equal to the smallest-indexed set among finitely many chosen tail sets, hence nonempty. Apply the finite intersection property criterion.
\end{proof}

### Compact subsets in Hausdorff spaces

Hausdorff separation makes compact sets behave like closed and bounded sets in metric analysis.

\begin{theorem}\label{theorem-compact-subsets-in-hausdorff-spaces}
If \(K\) is compact and \(Y\) is Hausdorff, then the graph of every continuous map \(f:K\to Y\) is closed in \(K\times Y\). In particular, compact subsets of Hausdorff spaces are closed.
\end{theorem}

\begin{proof}
For the graph, if \((x,y)\) is not on the graph, then \(y\ne f(x)\). Choose disjoint neighborhoods \(V\ni y\) and \(W\ni f(x)\). By continuity, some neighborhood \(U\ni x\) satisfies \(f(U)\subseteq W\), so \(U\times V\) avoids the graph. Thus the complement is open. The closedness of compact subsets follows by applying the point-versus-compact separation argument or by taking \(f\) to be the inclusion of a compact subset.
\end{proof}

### Metric compactness

In metric spaces, compactness admits sequential and total-bounded formulations, but these are not valid in arbitrary spaces.

\begin{theorem}\label{theorem-metric-compactness}
For a metric space, compactness is equivalent to sequential compactness, and also to completeness plus total boundedness.
\end{theorem}

\begin{proof}
Compactness gives sequential compactness by covering the space with finitely many balls of radius \(1\), then one ball of radius \(1/2\), and so on; a diagonal nested-ball argument extracts a Cauchy subsequence, whose cluster point exists by compactness. Sequential compactness implies total boundedness, otherwise one constructs a sequence with pairwise distances bounded below. It also implies completeness by applying sequential compactness to Cauchy sequences. Finally, complete and totally bounded spaces are compact because every sequence has a Cauchy subsequence with a limit, and sequential compactness in metric spaces implies the open-cover definition via the Lebesgue-number argument.
\end{proof}

\begin{remark}\label{remark-metric-compactness}
Outside metric spaces, sequences may miss compactness; nets and filters repair this defect.
\end{remark}

<!-- quality-consolidation -->

### Compactness beyond sequences

\begin{theorem}\label{theorem-compactness-beyond-sequences}
For an arbitrary topological
space \(X\), the following are equivalent:
\(X\) is compact; every net has a convergent subnet; and every ultrafilter on
\(X\) converges.
\end{theorem}

\begin{proof}
**Nets.** In a compact space the closures of all tails of a net \(x_i\) have a common point \(p\), since directedness gives the finite intersection property. Index a subnet by pairs \((U,i)\) with \(U\) a neighborhood of \(p\) and \(x_i\in U\), ordered by shrinking \(U\) and increasing \(i\). For two pairs, intersect the neighborhoods and take an upper bound of the indices. The corresponding tail meets this intersection by choice of \(p\), giving a later pair. Projection to \(i\) is increasing and cofinal since \((X,i)\) is allowed. The subnet converges to \(p\) since all subsequent terms after a pair lie in its neighborhood.

Conversely, for an open cover with no finite subcover order the finite subcollections by inclusion. Pick a point outside each finite union. A convergent subnet would eventually be inside a cover member containing its limit, yet cofinality and monotonicity eventually exclude that member.

**Ultrafilters.** In a compact space the closures of ultrafilter members have the finite intersection property, hence a common point \(p\). If an open neighborhood of \(p\) were absent, its closed complement would be in the ultrafilter, contradicting the choice of \(p\). Thus the ultrafilter converges. Conversely take a closed family with the finite intersection property. Its finite intersections generate a proper filter by taking supersets. By Zorn's lemma this extends to a maximal proper filter, since the union along any chain remains a proper filter. Its assumed limit lies in every original closed member, otherwise the complementary neighborhood would also belong to the filter. The closed-set criterion now gives compactness.
\end{proof}

\begin{counterexample}\label{counterexample-compactness-beyond-sequences}
The ordinal interval
\([0,\omega_1)\) is countably compact but not compact. Every sequence is
bounded below some countable ordinal and has a convergent subsequence, yet the
open cover
\[
\{[0,\alpha):\alpha<\omega_1\}
\]
has no finite subcover. Sequential criteria characterize compactness in
metric and first-countable settings, not in all spaces.
\end{counterexample}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The intervals \((1/n,1)\) cover \((0,1)\) but any finite subfamily misses points below the smallest left endpoint.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Restrict the cover to \([1/5,1/2]\).

\begin{hint}
Choose one large index.
\end{hint}

\begin{solution}
Already \((1/6,1)\) contains the entire compact interval, so one set suffices.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapter 3 on connectedness, compactness and local compactness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
