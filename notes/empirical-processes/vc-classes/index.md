---
layout: note-detail
breadcrumb_child_label_en: "12. VC classes"
breadcrumb_child_label_fr: "12. Classes VC"
breadcrumb_child_label_zh: "12. VC 类"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/symmetrization-and-rademacher-processes/"
note_next_url: "/notes/empirical-processes/entropy-of-smooth-classes/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Compute a shattering threshold.
{: .note-learning-goal}

Vapnik–Chervonenkis theory turns a combinatorial restriction on possible labelings into a distribution-free entropy bound. It is especially powerful because it is invariant under the unknown sampling law and survives many Boolean and monotone operations.

### Traces and shattering

\begin{definition}\label{definition-traces-and-shattering}
Let \(\mathcal C\) be a class of subsets of \(\mathcal X\). Its trace on \(S=\{x_1,\ldots,x_n\}\) is
\[
\mathcal C|_S=\{C\cap S:C\in\mathcal C\}.
\]
The growth function is
\[
\Pi_{\mathcal C}(n)
=\sup_{|S|=n}|\mathcal C|_S|.
\]
The class shatters \(S\) if \(\mathcal C|_S=2^S\). Its VC dimension \(V(\mathcal C)\) is the largest cardinality of a shattered finite set, with value \(\infty\) if no finite bound exists.
\end{definition}

\begin{example}\label{example-traces-and-shattering}
The lower half-lines \((-\infty,t]\) shatter one point but cannot shatter two ordered points, so their VC dimension is \(1\). All intervals \([a,b]\) shatter any two points but not three: the labeling that keeps the two outer points and excludes the middle one is impossible. Thus their VC dimension is \(2\).
\end{example}

### The Sauer–Shelah lemma

\begin{theorem}[Sauer–Shelah]\label{theorem-sauershelah}
If \(V(\mathcal C)=V<\infty\), then for every \(n\),
\[
\Pi_{\mathcal C}(n)
\leq \sum_{j=0}^{V}\binom nj.
\]
In particular, for \(n\geq V\),
\[
\Pi_{\mathcal C}(n)\leq \left(\frac{en}{V}\right)^V.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Write \(m(n,V)\) for the largest trace cardinality among classes of VC dimension at most \(V\). Fix a point \(x_n\). Separate traces on \(n\) points according to their restrictions on the first \(n-1\) points. Restrictions that occur with both choices for membership of \(x_n\) form a class of VC dimension at most \(V-1\); otherwise that class together with \(x_n\) would shatter \(V+1\) points. All restrictions form a class of dimension at most \(V\). Hence
\[
m(n,V)\leq m(n-1,V)+m(n-1,V-1).
\]
With \(m(n,0)=1\) and \(m(0,V)=1\), Pascal's identity and induction give
\(m(n,V)\leq\sum_{j=0}^V\binom nj\). Finally,
\[
\sum_{j=0}^V\binom nj
\leq \inf_{t>0}t^{-V}(1+t)^n
\leq(en/V)^V
\]
by choosing \(t=V/(n-V)\), with the endpoint cases handled directly. \(\square\)
\end{proof}

The change from \(2^n\) to \(n^V\) is decisive. After taking a logarithm, the apparent exponential size of a set class becomes only \(V\log n\).

### From growth to metric entropy

\begin{theorem}[VC entropy bound]\label{theorem-vc-entropy-bound}
If \(\mathcal C\) has VC dimension \(V<\infty\), then universal constants \(A,c>0\) exist such that, for every probability measure \(Q\) and \(0<\varepsilon<1\),
\[
N\!\left(\varepsilon,\{1_C:C\in\mathcal C\},L_2(Q)\right)
\leq A\left(\frac{A}{\varepsilon}\right)^{cV}.
\]
Equivalently,
\[
\sup_Q\log N(\varepsilon,\mathcal C,L_2(Q))
\lesssim V\log(A/\varepsilon).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-vc-entropy-bound}
For \(V=0\) all sets agree pointwise. Otherwise take a packing of \(M\ge2\) sets separated by more than \(\varepsilon\) in indicator distance. Each pair differs on a set of \(Q\)-probability exceeding \(\varepsilon^2\). A sample of size \(m=\lceil3\log M/\varepsilon^2\rceil\) fails to distinguish some pair with probability at most \(M^2e^{-m\varepsilon^2}\le1/M\). Thus one sample produces \(M\) distinct traces.

If \(m<V\), then \(\log M<V\). Otherwise Sauer's bound gives \(M\le(em/V)^V\). Write \(u=(\log M)/V\). Since \(m\le5\log M/\varepsilon^2\), we obtain \(u\le\log(5e/\varepsilon^2)+\log u\). Using \(\log u\le u/2\) gives \(u\le2\log(5e/\varepsilon^2)\). This uniform finite bound lets a greedy packing stop after finitely many steps. At maximality its closed balls cover. Shrinking the radius by half also covers the open-ball convention.
\end{proof}

The proof samples a finite approximation from \(Q\), uses the Sauer–Shelah bound on its possible traces, and shows that sets separated in \(L_1(Q)\) remain distinguishable on that sample. The resulting polynomial exponent can be sharpened, but its precise universal constant is rarely important in empirical-process applications.

\begin{corollary}\label{corollary-from-growth-to-metric-entropy}
A measurable VC class of sets is \(P\)-Glivenko–Cantelli and \(P\)-Donsker for every \(P\). Indeed,
\[
\int_0^1\sqrt{V\log(A/\varepsilon)}\,\mathrm{d}\varepsilon<\infty.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-from-growth-to-metric-entropy}
Indicators have envelope one. The covering bound is uniform in \(Q\) and the change of variables \(u=\log(1/\varepsilon)\) reduces the entropy integral to a constant times an integral of \(\sqrt{1+u}e^{-u}\) on the positive half-line, which is finite. Apply the uniform entropy criterion in [Chapter 8](/notes/empirical-processes/donsker-and-gaussian-limits/#theorem-uniform-entropy-criterion) under its measurability condition. The final corollary there gives uniform consistency.
\end{proof}

### VC-subgraph classes

\begin{definition}\label{definition-vc-subgraph-classes}
The subgraph of a real-valued function \(f\) is
\[
\operatorname{subgraph}(f)
=\{(x,t)\in\mathcal X\times\mathbb R:t<f(x)\}.
\]
A function class \(\mathcal F\) is VC-subgraph if
\(\{\operatorname{subgraph}(f):f\in\mathcal F\}\) is a VC class of sets.
\end{definition}

\begin{theorem}\label{theorem-vc-subgraph-classes}
Let \(\mathcal F\) be VC-subgraph with dimension \(V\) and envelope \(F\). For every probability measure \(Q\) with \(0<\|F\|_{Q,2}<\infty\),
\[
N\!\left(
\varepsilon\|F\|_{Q,2},
\mathcal F,L_2(Q)
\right)
\leq A\left(\frac{A}{\varepsilon}\right)^{cV},
\qquad 0<\varepsilon<1,
\]
for universal constants \(A,c\). If \(PF^2<\infty\) and measurability is controlled, \(\mathcal F\) is \(P\)-Donsker.
\end{theorem}

\begin{proof}\label{proof-of-theorem-vc-subgraph-classes}
Assume \(0<QF^2<\infty\). Draw \(X\) with law \(F^2\,\mathrm dQ/QF^2\), then \(Y\) uniformly between \(-F(X)\) and \(F(X)\). The probability that the subgraphs of \(f,g\) disagree is
\[
\frac{Q(F|f-g|)}{2QF^2}\ge\frac{Q(f-g)^2}{4QF^2},
\]
because \(|f-g|\le2F\). An indicator cover of these subgraphs with radius \(\varepsilon/2\) thus gives a function cover at the requested radius. Use the preceding set bound in the product space and the same integrable logarithmic bound as for indicators. With the stated measurability and square integrability, the uniform entropy criterion applies.
\end{proof}

### Geometric examples

\begin{proposition}\label{proposition-geometric-examples}
The following dimensions are exact:

1. affine halfspaces in \(\mathbb R^d\): \(d+1\);
2. Euclidean balls in \(\mathbb R^d\): \(d+1\);
3. axis-parallel rectangles in \(\mathbb R^d\): \(2d\);
4. linear threshold functions \(1\{w^\top x>0\}\) on \(\mathbb R^d\): \(d\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-geometric-examples}
Assume \(d\ge1\). For homogeneous thresholds, a basis is shattered by choosing the signs of its coordinates in the linear functional. For any dependent collection pick a nonzero linear relation with some positive coefficient. Label just the positive coefficients positive. Applying a realizing functional to the relation would give a strictly positive sum instead of zero. Affine halfspaces follow by lifting \(x\) to \((x,1)\) and using \(d+1\) affinely independent points.

For balls take the vertices of a regular simplex on the unit sphere. Every labeling has a strictly separating affine inequality \(w^\top x>b\) by interpolation of values \(1,-1\). On the sphere the inequality is a ball test with center \(w\) and squared radius \(1+\|w\|^2-2b\) when the positive set is nonempty. A disjoint ball realizes the empty set. For \(d+2\) points take a nonzero dependence \(\sum c_i x_i=0\), \(\sum c_i=0\). For every center \(z\) and radius \(r\),
\[
\sum c_i(\|x_i-z\|^2-r^2)=\sum c_i\|x_i\|^2.
\]
The right side is fixed. Putting just the positive coefficients inside a closed ball forces a negative sum, while putting just the negative ones inside forces a positive sum. Both labelings cannot occur.

For boxes the \(2d\) signed basis vectors are shattered by choosing each endpoint independently just beyond or short of the corresponding vertex. In a larger sample choose one point realizing each coordinate minimum and maximum. Every box containing these at most \(2d\) points contains all the others, ruling out shattering.
\end{proof}

\begin{example}[finite-dimensional linear spaces]\label{example-finite-dimensional-linear-spaces}
If \(g_1,\ldots,g_d\) are fixed functions, then
\[
\mathcal F=\left\{\sum_{j=1}^d\theta_jg_j:\theta\in\mathbb R^d\right\}
\]
is VC-subgraph with dimension at most \(d+2\). Indeed, deciding whether \(t<f_\theta(x)\) is a linear threshold decision in the vector \((g_1(x),\ldots,g_d(x),t)\). Generalized linear models with a monotone link inherit the same finite-dimensional combinatorial structure.
\end{example}

### Permanence under operations

\begin{proposition}\label{proposition-permanence-under-operations}
Finite VC dimension is preserved under complements, inverse images, finite unions and intersections, and monotone transformations. More precisely, if \(\mathcal C_1,\ldots,\mathcal C_k\) have finite VC dimensions, then
\[
\left\{\bigcup_{j=1}^k C_j:C_j\in\mathcal C_j\right\},
\qquad
\left\{\bigcap_{j=1}^k C_j:C_j\in\mathcal C_j\right\}
\]
have finite VC dimension, with bounds depending only on \(k\) and the original dimensions.
\end{proposition}

\begin{proof}\label{proof-of-proposition-permanence-under-operations}
Complementing flips traces. A fixed inverse image takes its trace by applying the original class to the image sample. For unions or intersections, a trace is determined by the tuple of component traces. Their product count grows at most polynomially by Sauer's lemma for fixed \(k\), whereas shattering would require \(2^m\) traces at every size \(m\).

For subgraphs and a fixed increasing transformation, each comparison becomes a threshold cut on the original values. A weak cut can be approximated by strict ones on the finitely many witnesses to any proposed shattering. A decreasing transformation reverses the comparison and uses the complement argument. The transformation must be fixed across the class.
\end{proof}

VC theory should be checked whenever a class is generated by finitely many inequalities, thresholds, order restrictions, or Boolean operations. It often supplies both the uniform law and the central limit theorem without any distribution-specific calculation.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Half-lines realize the empty set and the singleton on one point. On two ordered points they miss the singleton on the right. Their VC dimension is one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the dimension of intervals on the line.

\begin{hint}
Try three ordered points.
\end{hint}

\begin{solution}
Any two points can be isolated separately, included together or both omitted. On three points an interval containing both extremes must contain the middle. The dimension is two.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §2.6 on combinatorial dimensions and covering bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
