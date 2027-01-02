---
layout: note-detail
breadcrumb_child_label_en: "1. Topological spaces and open sets"
breadcrumb_child_label_fr: "1. Espaces topologiques et ouverts"
breadcrumb_child_label_zh: "1. 拓扑空间与开集"
note_back_url: "/notes/general-topology/"
note_next_url: "/notes/general-topology/bases-and-subbases/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Test the open-set axioms.
{: .note-learning-goal}

General topology begins by declaring which subsets are observable as open. From that single primitive one recovers convergence, closure, continuity, compactness, and separation.

### Topologies on a set

The axioms isolate exactly the set operations that open balls satisfy in metric spaces.

\begin{definition}\label{definition-topologies-on-a-set}
A topology on a set \(X\) is a family \(\mathcal T\subseteq\mathcal P(X)\) such that \(\varnothing,X\in\mathcal T\), arbitrary unions of members of \(\mathcal T\) lie in \(\mathcal T\), and finite intersections of members of \(\mathcal T\) lie in \(\mathcal T\). The pair \((X,\mathcal T)\) is a topological space; members of \(\mathcal T\) are open sets.
\end{definition}

\begin{example}\label{example-topologies-on-a-set}
For any set \(X\), the discrete topology \(\mathcal P(X)\) remembers every subset as open, while the indiscrete topology \(\{\varnothing,X\}\) remembers only the trivial open sets. On an infinite set, the cofinite topology consists of \(\varnothing\) and all subsets whose complements are finite.
\end{example}

\begin{proposition}\label{proposition-topologies-on-a-set}
The intersection of any collection of topologies on \(X\) is again a topology on \(X\).
\end{proposition}

\begin{proof}
The sets \(\varnothing\) and \(X\) belong to every topology in the collection, hence to their intersection. If a family of sets belongs to the intersection, then it belongs to each topology in the collection; each topology therefore contains its union. The same argument applies to finite intersections.
\end{proof}

### Closed sets and closure

Closed sets are not extra structure; they are the dual language obtained by complements.

\begin{definition}\label{definition-closed-sets-and-closure}
A subset \(F\subseteq X\) is closed if \(X\setminus F\) is open. For \(A\subseteq X\), the closure \(\overline A\) is the intersection of all closed sets containing \(A\), and the interior \(A^\circ\) is the union of all open sets contained in \(A\).
\end{definition}

\begin{proposition}\label{proposition-closed-sets-and-closure}
A point \(x\in X\) belongs to \(\overline A\) if and only if every open neighborhood \(U\) of \(x\) meets \(A\).
\end{proposition}

\begin{proof}
If some open neighborhood \(U\ni x\) is disjoint from \(A\), then \(X\setminus U\) is closed, contains \(A\), and does not contain \(x\); hence \(x\notin\overline A\). Conversely, if \(x\notin\overline A\), then \(X\setminus\overline A\) is an open neighborhood of \(x\) disjoint from \(A\).
\end{proof}

\begin{corollary}\label{corollary-closed-sets-and-closure}
A subset \(A\) is closed exactly when \(A=\overline A\), and it is dense exactly when every nonempty open set meets \(A\).
\end{corollary}

\begin{proof}
The first assertion follows from the definition of \(\overline A\) as the smallest closed set containing \(A\). The second is the preceding neighborhood criterion applied to \(\overline A=X\).
\end{proof}

### Neighborhoods and local reasoning

Most topological arguments are local: one proves facts by shrinking open neighborhoods.

\begin{definition}\label{definition-neighborhoods-and-local-reasoning}
A neighborhood of \(x\) is a set \(N\subseteq X\) containing an open set \(U\) with \(x\in U\subseteq N\). A set is open if and only if it is a neighborhood of each of its points.
\end{definition}

\begin{proposition}\label{proposition-neighborhoods-and-local-reasoning}
The neighborhood system \(\mathcal N(x)\) satisfies: every \(N\in\mathcal N(x)\) contains \(x\); supersets of neighborhoods are neighborhoods; finite intersections of neighborhoods are neighborhoods; and every \(N\in\mathcal N(x)\) contains a neighborhood \(M\) of \(x\) such that \(N\in\mathcal N(y)\) for all \(y\in M\).
\end{proposition}

\begin{proof}
The first three properties follow directly from the open-set axioms. For the last, choose an open \(M\) with \(x\in M\subseteq N\). If \(y\in M\), then the same open set \(M\) shows that \(N\) is a neighborhood of \(y\).
\end{proof}

### Comparing topologies

A finer topology has more open sets, so it distinguishes points and limits more sharply.

\begin{definition}\label{definition-comparing-topologies}
If \(\mathcal T_1\subseteq\mathcal T_2\), then \(\mathcal T_2\) is finer than \(\mathcal T_1\), and \(\mathcal T_1\) is coarser than \(\mathcal T_2\).
\end{definition}

\begin{proposition}\label{proposition-comparing-topologies}
The identity map \(\operatorname{id}: (X,\mathcal T_2)\to (X,\mathcal T_1)\) is continuous if and only if \(\mathcal T_1\subseteq\mathcal T_2\).
\end{proposition}

\begin{proof}
Continuity of the identity means that every open set in the target topology \(\mathcal T_1\) has open inverse image in the source topology \(\mathcal T_2\). The inverse image of any subset under the identity is itself, so this condition is precisely \(\mathcal T_1\subseteq\mathcal T_2\).
\end{proof}

\begin{remark}\label{remark-comparing-topologies}
Finer topologies make continuity from the space easier and continuity into the space harder. This simple variance explains many choices of initial and final topologies later.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \(\{a,b\}\) the empty set, \(\{a\}\) and the whole set form a topology since the sets are nested and finite in number.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the closure of \(\{a\}\).

\begin{hint}
List the closed sets.
\end{hint}

\begin{solution}
The only closed set containing \(a\) is the whole set, so that is the closure.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapter 2 on topologies, maps and constructions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
