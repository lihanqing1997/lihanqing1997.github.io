---
layout: note-detail
breadcrumb_child_label_en: "6. Directed acyclic graphs"
breadcrumb_child_label_fr: "6. Graphes orientés acycliques"
breadcrumb_child_label_zh: "6. 有向无环图"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/matching-and-stratification/"
note_next_url: "/notes/causal-inference/d-separation/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Derive a graph factorization.
{: .note-learning-goal}

Directed acyclic graphs encode qualitative causal structure through arrows, conditional independences, and intervention semantics. Their value is not decorative: they make identification assumptions explicit and support algorithms for deciding which variables should and should not be adjusted for.

### Graphs and ancestral relations

\begin{definition}\label{definition-graphs-and-ancestral-relations}
A directed graph
\(G=(V,E)\) is acyclic if it has no directed cycle. If \(u\to v\), then
\(u\) is a parent of \(v\). Ancestors and descendants are defined by directed paths. A topological ordering lists vertices so that every parent precedes its children.
\end{definition}

\begin{proposition}\label{proposition-graphs-and-ancestral-relations}
Every finite DAG has a topological ordering.
\end{proposition}

\begin{proof}
A finite DAG has a vertex with no incoming edge; otherwise following parents indefinitely would repeat a vertex and create a directed cycle. Remove such a source, topologically order the remaining DAG by induction, and place the source first.
\end{proof}

### Markov factorization

\begin{definition}\label{definition-markov-factorization}
A distribution \(P\) is Markov relative to a DAG \(G\) if
\[
p(v_1,\ldots,v_d)=
\prod_{j=1}^d p\{v_j\mid \operatorname{pa}_G(v_j)\}
\]
for a topological ordering, with densities or probability kernels interpreted relative to suitable dominating measures.
\end{definition}

\begin{theorem}\label{theorem-markov-factorization}
The factorization implies the local Markov property:
every node is conditionally independent of its nondescendants other than parents, given its parents.
\end{theorem}

\begin{proof}
Fix a vertex \(v\). Its nondescendants together with \(v\) form an ancestral set. Integrate out all descendants in reverse topological order. At each step the current vertex has no remaining child, so only its own conditional kernel involves it and that kernel integrates to one. In the remaining product the only factor containing \(v\) is its own conditional law given the parents. Conditioning on the nondescendants cancels the other factors wherever the marginal density is positive. The conditional law therefore depends on the nondescendants only through the parents, exactly the local Markov property.
\end{proof}

### Structural causal models

\begin{definition}\label{definition-structural-causal-models}
A recursive structural causal model assigns
\[
V_j=f_j\{\operatorname{pa}_G(V_j),U_j\},
\]
where the exogenous variables \(U_j\) are jointly independent in a Markovian model. Acyclicity makes the equations solvable in topological order.
\end{definition}

\begin{proposition}\label{proposition-structural-causal-models}
A Markovian recursive structural model induces a distribution that factorizes over its DAG.
\end{proposition}

\begin{proof}
Conditional on its parents, \(V_j\) is a measurable transform of the independent noise \(U_j\). The conditional law of \(V_j\) therefore depends only on its parents. Multiplying these conditional kernels in topological order gives the joint law.
\end{proof}

### Interventions and truncated factorization

\begin{definition}\label{definition-interventions-and-truncated-factorization}
The intervention
\(\operatorname{do}(A=a)\) replaces the structural equation for \(A\) by the constant \(a\), leaving all other equations unchanged. Graphically, incoming arrows to \(A\) are deleted.
\end{definition}

\begin{theorem}\label{theorem-interventions-and-truncated-factorization}
In a Markovian causal DAG,
\[
p(v\setminus a\mid\operatorname{do}(a))
=
\prod_{V_j\ne A}
p\{v_j\mid \operatorname{pa}_G(v_j)\}\big|_{A=a}.
\]
\end{theorem}

\begin{proof}
Intervention removes the conditional kernel generating \(A\) and fixes its value. Every other structural equation and exogenous-noise law is unchanged, so their observational conditional kernels multiply as before with \(A=a\).
\end{proof}

### Forks, chains, and colliders

\begin{definition}\label{definition-forks-chains-and-colliders}
Along a path:
\[
X\leftarrow Z\to Y\quad\text{is a fork},\qquad
X\to Z\to Y\quad\text{is a chain},\qquad
X\to Z\leftarrow Y\quad\text{is a collider}.
\]
\end{definition}

Conditioning on the middle node blocks a fork or chain but opens a collider path. Conditioning on a descendant of a collider can also open it because the descendant carries information about the collider.

\begin{example}\label{example-forks-chains-and-colliders}
Let \(X,Y\) be independent
\(N(0,1)\) and \(Z=X+Y\). Marginally \(X\perp Y\), but
\[
\operatorname{Cov}(X,Y\mid Z)=-\frac12.
\]
Observing their common effect makes a large value of one variable evidence for a smaller value of the other.
\end{example}

### Latent common causes

If an unobserved \(U\) causes both \(A\) and \(Y\), the latent projection onto observed variables contains a bidirected edge \(A\leftrightarrow Y\). A pure observed-variable DAG cannot represent this as an ordinary directed arrow without changing causal meaning. Acyclic directed mixed graphs and nested Markov models generalize the graphical language to latent confounding.

### Markov equivalence

\begin{theorem}\label{theorem-markov-equivalence}
Two DAGs entail the same set of
d-separation relations if and only if they have the same undirected skeleton and the same unshielded colliders.
\end{theorem}

\begin{proof}[Necessity and an external equivalence criterion.]
For necessity, adjacent vertices admit no separating set disjoint from the endpoints, because their edge stays active. For two nonadjacent vertices, take the parents of a vertex for which the other is a nondescendant. Every path entering through a parent is blocked there.

A path starting outward must meet a collider before reaching a nondescendant, and that collider is a descendant of the starting vertex, so neither it nor its descendants can be in the parent set. Thus the separations determine the skeleton. In an unshielded triple each separating set for the endpoints must contain the middle vertex if it is a noncollider and must exclude it if it is a collider. This recovers the unshielded colliders.

For sufficiency use the graph-theoretic equivalence criterion of Verma and Pearl, as stated in [Chickering (1995), Theorem 1](https://maxchickering.com/publications/uai95.pdf). This external direction applies to finite directed acyclic graphs on the same labeled vertex set. Equality of skeletons supplies the same adjacencies and equality of unshielded colliders supplies exactly the same v-structures. Its conclusion is equality of the conditional independence models. No faithfulness assumption about a sampled distribution is needed for this comparison of graphs.
\end{proof}

Observational conditional independences therefore identify at best a Markov-equivalence class without extra assumptions, interventions, temporal order, or functional restrictions.

### Faithfulness and causal discovery

\begin{definition}\label{definition-faithfulness-and-causal-discovery}
A distribution is faithful to \(G\) if every conditional independence in the distribution is implied by d-separation in \(G\).
\end{definition}

The Markov condition says graphical separation implies probabilistic independence; faithfulness gives the converse. It excludes exact algebraic cancellations. Constraint-based causal-discovery algorithms require some form of faithfulness, often strengthened to quantitative conditions for uniform consistency.

### Graphs as assumption ledgers

An arrow is not merely an association. A causal DAG should be read as a set of intervention and exclusion assumptions. Missing arrows can be more consequential than present arrows, because they assert absence of direct effects. Every analysis should explain the temporal and substantive basis for the graph and examine plausible alternatives rather than presenting one diagram as observed fact.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(X\to M\to Y\) the joint law factors as \(p(x)p(m\mid x)p(y\mid m)\), giving \(Y\perp X\mid M\) on the support.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Add a direct arrow from \(X\) to \(Y\). What changes?

\begin{hint}
List the new parents of \(Y\).
\end{hint}

\begin{solution}
The final factor becomes \(p(y\mid x,m)\). Conditional independence is no longer guaranteed by the graph.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Pearl, *Causality*, 2nd ed., Chapter 3 on intervention, graphical criteria and identification.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
