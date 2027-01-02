---
layout: note-detail
breadcrumb_child_label_en: "19. Stone–Čech compactification"
breadcrumb_child_label_fr: "19. Compactification de Stone–Čech"
breadcrumb_child_label_zh: "19. 斯通-切赫紧化"
note_back_url: "/notes/general-topology/"
note_prev_url: "/notes/general-topology/baire-spaces/"
note_next_url: "/notes/general-topology/uniform-spaces/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Use the Stone–Čech extension property.
{: .note-learning-goal}

The Stone–Čech compactification is the largest compact Hausdorff compactification of a completely regular space. It is best understood by its universal extension property.

### Tychonoff spaces and compactifications

Stone–Čech belongs naturally to spaces with enough bounded continuous functions.

\begin{definition}\label{definition-tychonoff-spaces-and-compactifications}
A Tychonoff space is a completely regular \(T_1\) space. A compactification of \(X\) is a compact Hausdorff space \(K\) together with an embedding \(e:X\to K\) whose image is dense.
\end{definition}

\begin{definition}\label{definition-tychonoff-spaces-and-compactifications-2}
The Stone–Čech compactification \(\beta X\) of a Tychonoff space \(X\) is a compactification with the property that every continuous map \(f:X\to K\) into a compact Hausdorff space extends uniquely to a continuous map \(\beta f:\beta X\to K\).
\end{definition}

### Construction by evaluation

The construction embeds \(X\) into a product of compact intervals using all bounded continuous functions.

\begin{theorem}\label{theorem-construction-by-evaluation}
Every Tychonoff space \(X\) has a Stone–Čech compactification.
\end{theorem}

\begin{proof}\label{proof-1}
Let \(\mathcal F=C_b(X,[0,1])\), and define \(e:X\to[0,1]^{\mathcal F}\) by \(e(x)=(f(x))_{f\in\mathcal F}\). Complete regularity makes \(e\) an embedding because bounded continuous functions separate points from closed sets. By Tychonoff's theorem the product cube is compact Hausdorff. Let \(\beta X=\overline{e(X)}\). Then \(\beta X\) is compact Hausdorff and contains \(X\) densely via \(e\).
\end{proof}

\begin{remark}\label{remark-construction-by-evaluation}
This construction makes \(\beta X\) look enormous because it remembers all bounded continuous observables at once.
\end{remark}

### Universal extension property

The closure in the evaluation cube is designed to extend bounded continuous maps.

\begin{proposition}\label{proposition-universal-extension-property}
Every bounded continuous function \(f:X\to[0,1]\) extends continuously to \(\beta X\).
\end{proposition}

\begin{proof}\label{proof-2}
In the evaluation embedding, \(f\) is one coordinate projection on \([0,1]^{\mathcal F}\). Coordinate projections are continuous on the product and therefore restrict continuously to \(\beta X=\overline{e(X)}\).
\end{proof}

\begin{theorem}\label{theorem-universal-extension-property}
Every continuous map \(g:X\to K\) into a compact Hausdorff space \(K\) extends uniquely to \(\beta X\).
\end{theorem}

\begin{proof}\label{proof-3}
Embed \(K\) into a product cube using continuous \([0,1]\)-valued functions on \(K\). Each coordinate of the composite \(X\to K\to[0,1]^J\) extends to \(\beta X\). These extensions define a map \(\beta X\to[0,1]^J\). Since \(g(X)\subseteq K\) and \(K\) is closed in the cube, density of \(X\) in \(\beta X\) forces the extended image to lie in \(K\). Uniqueness follows because two continuous maps from compact Hausdorff spaces that agree on a dense subset agree everywhere.
\end{proof}

### Discrete spaces and ultrafilters

For discrete spaces, Stone–Čech compactification can be described by ultrafilters.

\begin{proposition}\label{proposition-discrete-spaces-and-ultrafilters}
If \(X\) is discrete, points of \(\beta X\) can be identified with ultrafilters on \(X\), with \(x\in X\) corresponding to the principal ultrafilter at \(x\).
\end{proposition}

\begin{proof}\label{proof-4}
A point of \(\beta X\) determines, for each subset \(A\subseteq X\), whether it lies in the closure of \(A\); because every subset of a discrete space is clopen, these choices form an ultrafilter. Conversely, an ultrafilter chooses a consistent point in the closures of sets according to the finite intersection property, producing a point of the compactification.
\end{proof}

\begin{remark}\label{remark-discrete-spaces-and-ultrafilters}
\(\beta\mathbb N\setminus\mathbb N\) is a central object in set-theoretic topology and topological dynamics; it is compact but profoundly nonsequential.
\end{remark}

<!-- quality-consolidation -->

### Extension to arbitrary compact Hausdorff targets {#universal-extension-property-1}

\begin{theorem}\label{theorem-universal-extension-property-2}
For a completely regular
space \(X\), its Stone–Čech compactification \(\beta X\) is characterized by:
every continuous map \(f:X\to K\) into a compact Hausdorff space extends
uniquely to
\[
\overline f:\beta X\to K.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-universal-extension-property-2}
For completely regular Hausdorff \(X\) embed it by all continuous \([0,1]\)-valued functions in their product cube. Point and closed-set separation makes this a topological embedding. Its closure is compact Hausdorff. Embed \(K\) by its analogous evaluation map. For each coordinate \(g\) of that cube, the composite \(g\circ f\) is a coordinate on the first cube and extends by projection.

Together these projections give a continuous extension with values in the closed copy of \(K\) by density. Compose with the inverse embedding. Two extensions agree on dense \(X\) and the target diagonal is closed, proving uniqueness. Applying the property in both directions to two compactifications yields inverse maps since their composites fix \(X\).
\end{proof}

Embed \(X\) by evaluation into the cube
\[
[0,1]^{C(X,[0,1])},\qquad
x\mapsto(f(x))_f,
\]
and take the closure. Tychonoff makes the cube compact, complete regularity
makes the embedding faithful, and coordinate extension proves the universal
property. Uniqueness follows because \(X\) is dense and the target is
Hausdorff.

\begin{example}[discrete integers]\label{example-discrete-integers}
Points of
\(\beta\mathbb N\) correspond to ultrafilters on \(\mathbb N\). Ordinary
integers give principal ultrafilters; the remainder
\(\beta\mathbb N\setminus\mathbb N\) consists of free ultrafilters. Every
bounded sequence \(a:\mathbb N\to[-M,M]\) has a continuous extension to
\(\beta\mathbb N\), whose value at a free ultrafilter is its ultralimit.
\end{example}

This compactification is generally enormous and nonmetrizable. Its role is
categorical maximality, not geometric minimality; the one-point
compactification sits at the opposite extreme.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The parity map from discrete \(\mathbb N\) to \(\{0,1\}\) extends continuously to \(\beta\mathbb N\) since the target is compact Hausdorff.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What separates the closures of the even and odd sets?

\begin{hint}
Consider the extended fibers.
\end{hint}

\begin{solution}
The fibers are disjoint closed sets containing the respective original subsets, so their closures remain disjoint.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Munkres, *Topology*, 2nd ed., §38 on Stone–Čech compactification.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
