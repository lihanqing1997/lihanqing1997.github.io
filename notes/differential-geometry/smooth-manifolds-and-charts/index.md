---
layout: note-detail
breadcrumb_child_label_en: "1. Smooth manifolds and charts"
breadcrumb_child_label_fr: "1. Variétés lisses et cartes"
breadcrumb_child_label_zh: "1. 光滑流形与坐标卡"
note_back_url: "/notes/differential-geometry/"
note_next_url: "/notes/differential-geometry/tangent-spaces-and-differentials/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Check a coordinate change.
{: .note-learning-goal}

Differential geometry begins by separating the intrinsic space from the
coordinates used to calculate on it. A manifold is locally Euclidean, while
compatibility of charts makes differentiation independent of the chosen
coordinates.

### Topological and smooth manifolds

\begin{definition}\label{definition-topological-and-smooth-manifolds}
An \(n\)-dimensional
topological manifold is a Hausdorff, second-countable space \(M\) for which
every \(p\in M\) has a neighborhood \(U\) homeomorphic to an open subset of
\(\mathbb R^n\). A chart is such a pair \((U,\varphi)\), with coordinate map
\(\varphi:U\to\varphi(U)\subset\mathbb R^n\).
\end{definition}

Hausdorffness guarantees uniqueness of limits. Second countability rules
out pathological disjoint unions and implies paracompactness, hence the
existence of partitions of unity.

\begin{definition}\label{definition-topological-and-smooth-manifolds-2}
Charts
\((U,\varphi)\) and \((V,\psi)\) are smoothly compatible if
\[
\psi\circ\varphi^{-1}:\varphi(U\cap V)\longrightarrow\psi(U\cap V)
\]
is a \(C^\infty\)-diffeomorphism. A smooth atlas is a covering by pairwise
compatible charts. A smooth structure is a maximal smooth atlas.
\end{definition}

\begin{proposition}\label{proposition-topological-and-smooth-manifolds}
Every smooth atlas is
contained in a unique maximal smooth atlas.
\end{proposition}

\begin{proof}\label{proof-1}
Add every chart smoothly
compatible with all charts in the given atlas. Two newly added charts are
compatible: on an overlap, insert any original chart around each point and
write their transition as a composition of known smooth transitions. The
resulting atlas is maximal, and any maximal extension must contain exactly
these compatible charts.
\end{proof}

### Smooth maps and diffeomorphisms

\begin{definition}\label{definition-smooth-maps-and-diffeomorphisms}
A map \(F:M\to N\) is
smooth at \(p\) if, in charts \(\varphi\) about \(p\) and \(\psi\) about
\(F(p)\),
\[
\psi\circ F\circ\varphi^{-1}
\]
is smooth near \(\varphi(p)\). A bijection with smooth inverse is a
diffeomorphism.
\end{definition}

\begin{proof}[Coordinate independence.]\label{proof-2}
Replacing
\(\varphi,\psi\) by other charts composes the displayed map on both sides
with smooth transition maps. The chain rule therefore preserves smoothness.
\end{proof}

### Basic constructions

\begin{example}[sphere]\label{example-sphere}
Stereographic
projection from the north and south poles gives two charts on \(S^n\). Their
transition on \(\mathbb R^n\setminus\{0\}\) is
\[
x\longmapsto \frac{x}{|x|^2},
\]
which is smooth. Thus \(S^n\) is a smooth \(n\)-manifold.
\end{example}

Open subsets of \(\mathbb R^n\), products \(M\times N\), disjoint unions,
regular level sets, and suitable quotients all inherit smooth structures.
The real projective space \(\mathbb{RP}^n=S^n/(x\sim -x)\) illustrates a
quotient that is locally Euclidean although no single global coordinate
system exists.

### Partitions of unity

\begin{theorem}\label{theorem-partitions-of-unity}
If \((U_\alpha)\) is an open
cover of a smooth manifold \(M\), there are smooth functions
\(\rho_\alpha:M\to[0,1]\), locally finitely many nonzero, such that
\[
\operatorname{supp}\rho_\alpha\subset U_\alpha,\qquad
\sum_\alpha\rho_\alpha=1.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-partitions-of-unity}
A second-countable Hausdorff manifold is paracompact. Use the [locally finite shrinking and bump construction](/notes/general-topology/paracompactness-and-partitions-of-unity/) for the given open cover. Choose locally finite relatively compact coordinate balls \(V_i\) with closures inside assigned \(U_{\alpha(i)}\) and smaller closed sets covering the manifold.

Smooth nonnegative bumps supported in \(V_i\) and positive on those closed sets have positive locally finite sum \(s\). Set \(\rho_\alpha\) to the sum of all bumps assigned to \(\alpha\) divided by \(s\). Local finiteness makes each union of the corresponding closed supports closed, hence the support lies in \(U_\alpha\). The normalized functions sum to one.
\end{proof}

Partitions of unity turn local constructions into global ones. They build
Riemannian metrics, patch local differential forms, and permit integration
without choosing a global chart. Their existence is the practical reason
that paracompactness is built into the manifold convention.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \(x>0\) the transition \(u=\log x\) has smooth inverse \(x=e^u\), giving compatible charts.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can \(x^3\) serve as a compatible coordinate near zero on the standard line?

\begin{hint}
Inspect the inverse.
\end{hint}

\begin{solution}
The cube root has no finite derivative at zero, so compatibility fails.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Smooth Manifolds*, 2nd ed., Chapters 1–3 and 8–9 on coordinates, tangent maps, vector fields and flows.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
