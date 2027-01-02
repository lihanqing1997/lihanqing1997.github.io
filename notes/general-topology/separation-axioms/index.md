---
layout: note-detail
breadcrumb_child_label_en: "6. Separation axioms"
breadcrumb_child_label_fr: "6. Axiomes de séparation"
breadcrumb_child_label_zh: "6. 分离公理"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/product-topology/"
note_next_url: "/notes/general-topology/compactness/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Separate the first two separation axioms.
{: .note-learning-goal}

Separation axioms measure how strongly a topology can distinguish points and closed sets. They are the hypotheses that make limits unique, compact sets closed, and function-extension theorems possible.

### The point-separation hierarchy

The first separation axioms concern points alone.

\begin{definition}\label{definition-the-point-separation-hierarchy}
A space is \(T_0\) if any two distinct points are topologically distinguishable by an open set containing one but not the other. It is \(T_1\) if each point is closed. It is Hausdorff, or \(T_2\), if distinct points have disjoint open neighborhoods.
\end{definition}

\begin{proposition}\label{proposition-the-point-separation-hierarchy}
Hausdorff implies \(T_1\), and \(T_1\) implies \(T_0\).
\end{proposition}

\begin{proof}
If \(X\) is Hausdorff and \(x\ne y\), choose disjoint open neighborhoods \(U\ni x\) and \(V\ni y\). For every \(y\ne x\), there is an open set containing \(y\) but not \(x\), so \(X\setminus\{x\}\) is open and \(\{x\}\) is closed. Thus \(X\) is \(T_1\). If points are closed, then \(X\setminus\{y\}\) is an open set containing \(x\) but not \(y\), so \(T_0\) holds.
\end{proof}

\begin{example}\label{example-the-point-separation-hierarchy}
The Sierpinski space \(\{0,1\}\) with open sets \(\varnothing,\{1\},\{0,1\}\) is \(T_0\) but not \(T_1\).
\end{example}

### Regular and normal spaces

Stronger axioms separate points from closed sets, or closed sets from closed sets.

\begin{definition}\label{definition-regular-and-normal-spaces}
A \(T_1\) space is regular if for every closed \(F\) and point \(x\notin F\), there are disjoint open sets \(U,V\) with \(x\in U\) and \(F\subseteq V\). A \(T_1\) space is normal if disjoint closed sets can be separated by disjoint open neighborhoods.
\end{definition}

\begin{proposition}\label{proposition-regular-and-normal-spaces}
Normal implies regular, and regular implies Hausdorff.
\end{proposition}

\begin{proof}
If \(X\) is normal and \(F\) is closed with \(x\notin F\), then \(\{x\}\) and \(F\) are disjoint closed sets because \(T_1\) makes singletons closed; normality separates them. If \(X\) is regular and \(x\ne y\), apply regularity to the closed set \(\{y\}\) and the point \(x\).
\end{proof}

### Compactness improves separation

Compactness can convert pointwise Hausdorff separation into global separation from compact sets.

\begin{proposition}\label{proposition-compactness-improves-separation}
In a Hausdorff space, every compact subset is closed.
\end{proposition}

\begin{proof}
Let \(K\subseteq X\) be compact and \(x\notin K\). For each \(y\in K\), choose disjoint open sets \(U_y\ni y\) and \(V_y\ni x\). The sets \(U_y\) cover \(K\); choose \(U_{y_1},\dots,U_{y_n}\) covering \(K\). Then \(V=\bigcap_{k=1}^nV_{y_k}\) is an open neighborhood of \(x\) disjoint from \(K\). Hence \(X\setminus K\) is open.
\end{proof}

\begin{corollary}\label{corollary-compactness-improves-separation}
A continuous bijection from a compact space to a Hausdorff space is a homeomorphism.
\end{corollary}

\begin{proof}
If \(F\subseteq X\) is closed, then \(F\) is compact. Its image under the continuous map is compact, hence closed in the Hausdorff target. Thus the bijection is a closed map, so its inverse is continuous.
\end{proof}

### Function separation

Normality is powerful because it creates continuous real-valued functions separating closed sets.

\begin{theorem}\label{theorem-function-separation}
Urysohn's lemma says that if \(X\) is normal and \(A,B\subseteq X\) are disjoint closed sets, then there is a continuous \(f:X\to[0,1]\) with \(f(A)=0\) and \(f(B)=1\).
\end{theorem}

\begin{proof}
The detailed dyadic construction is given in the Urysohn lemma page. The separation axiom supplies nested open sets whose closures are properly contained in later open sets; the dyadic labels on these sets define \(f\), and normality ensures continuity.
\end{proof}

\begin{remark}\label{remark-function-separation}
This is the bridge from pure open-set topology to analysis on topological spaces.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In an infinite cofinite space singletons are closed, yet two nonempty open sets intersect since their complements have finite union.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can a sequence of distinct points have two limits?

\begin{hint}
Check avoidance of finite sets.
\end{hint}

\begin{solution}
Every finite set contains at most finitely many terms. Thus the sequence eventually belongs to every neighborhood of every point.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapters 2 and 4 on separation axioms.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
