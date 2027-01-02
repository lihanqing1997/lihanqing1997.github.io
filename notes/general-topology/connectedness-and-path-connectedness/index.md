---
layout: note-detail
breadcrumb_child_label_en: "8. Connectedness and path connectedness"
breadcrumb_child_label_fr: "8. Connexité et connexité par arcs"
breadcrumb_child_label_zh: "8. 连通性与道路连通性"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/compactness/"
note_next_url: "/notes/general-topology/local-compactness-and-one-point-compactification/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Use a continuous image to test connectedness.
{: .note-learning-goal}

Connectedness says a space cannot be split into two separated open pieces. Path connectedness is stronger and uses continuous intervals to join points.

### Separations and connected spaces

A separation is a genuine topological tear.

\begin{definition}\label{definition-separations-and-connected-spaces}
A separation of \(X\) is a pair of disjoint nonempty open sets \(U,V\) with \(X=U\cup V\). A space is connected if it has no separation.
\end{definition}

\begin{proposition}\label{proposition-separations-and-connected-spaces}
A space \(X\) is connected if and only if the only subsets that are both open and closed are \(\varnothing\) and \(X\).
\end{proposition}

\begin{proof}
If \(A\) is nonempty, proper, open, and closed, then \(A\) and \(X\setminus A\) form a separation. Conversely, if \(U,V\) form a separation, then \(U\) is nonempty, proper, open, and also closed because its complement is \(V\).
\end{proof}

### Continuous images and intervals

Connectedness is preserved by continuous maps and explains the intermediate value theorem.

\begin{theorem}\label{theorem-continuous-images-and-intervals}
The continuous image of a connected space is connected.
\end{theorem}

\begin{proof}
Let \(f:X\to Y\) be continuous and suppose \(f(X)=A\cup B\) is separated by disjoint nonempty open sets in the subspace \(f(X)\). Then \(f^{-1}(A)\) and \(f^{-1}(B)\) are disjoint nonempty open sets covering \(X\), contradicting connectedness.
\end{proof}

\begin{corollary}\label{corollary-continuous-images-and-intervals}
If \(X\) is connected and \(f:X\to\mathbb R\) is continuous, then \(f(X)\) is an interval.
\end{corollary}

\begin{proof}
Connected subsets of \(\mathbb R\) are intervals. Indeed, if \(a<c<b\) with \(a,b\in E\subseteq\mathbb R\) and \(c\notin E\), then \(E\cap(-\infty,c)\) and \(E\cap(c,\infty)\) separate \(E\).
\end{proof}

### Path connectedness

A path is a continuous parametrized bridge from one point to another.

\begin{definition}\label{definition-path-connectedness}
A path from \(x\) to \(y\) in \(X\) is a continuous map \(\gamma:[0,1]\to X\) with \(\gamma(0)=x\) and \(\gamma(1)=y\). A space is path connected if every two points can be joined by a path.
\end{definition}

\begin{proposition}\label{proposition-path-connectedness}
Every path connected space is connected.
\end{proposition}

\begin{proof}
If \(X=U\cup V\) were a separation and \(x\in U,y\in V\), any path \(\gamma\) from \(x\) to \(y\) would have connected image \(\gamma([0,1])\). But this image would meet both \(U\) and \(V\), producing a separation of the image. This contradicts connectedness of \([0,1]\).
\end{proof}

\begin{example}\label{example-path-connectedness}
The topologist's sine curve closure is connected but not path connected. Thus path connectedness is strictly stronger.
\end{example}

### Components

Components decompose a space into maximal connected pieces.

\begin{definition}\label{definition-components}
The connected component of \(x\in X\) is the union of all connected subsets of \(X\) containing \(x\). Path components are defined similarly using path connected subsets.
\end{definition}

\begin{proposition}\label{proposition-components}
Connected components are connected, closed, and form a partition of \(X\).
\end{proposition}

\begin{proof}
A union of connected subsets with a common point is connected, so the component is connected. Maximality makes two components either equal or disjoint, giving a partition. The closure of a connected set is connected, so the closure of a component is connected and hence contained in the component; therefore the component is closed.
\end{proof}

\begin{remark}\label{remark-components}
Components need not be open. They are open in locally connected spaces, a condition often satisfied by manifolds but not by arbitrary spaces.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The two components of \(\mathbb R\setminus\{0\}\) are distinguished by the continuous sign map into a discrete two-point set.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can a connected space map continuously onto both signs?

\begin{hint}
Pull back both singletons.
\end{hint}

\begin{solution}
Their preimages would be disjoint nonempty open sets covering the space, contradicting connectedness.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., Chapter 3 on connectedness, compactness and local compactness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
