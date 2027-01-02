---
layout: note-detail
breadcrumb_child_label_en: "10. Covering and bracketing numbers"
breadcrumb_child_label_fr: "10. Nombres de recouvrement et de bracketing"
breadcrumb_child_label_zh: "10. 覆盖数与括号化数"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/stochastic-equicontinuity-and-applications/"
note_next_url: "/notes/empirical-processes/symmetrization-and-rademacher-processes/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Convert bracket mass into metric width.
{: .note-learning-goal}

A function class is infinite, but an empirical process can only resolve it to finite accuracy. Covering and bracketing numbers count the representatives needed at each resolution. Their logarithms are called entropies because they measure the information required to encode an index up to a prescribed statistical error.

### Coverings, packings, and total boundedness

\begin{definition}\label{definition-coverings-packings-and-total-boundedness}
Let \((T,d)\) be a semimetric space.

1. An \(\varepsilon\)-net is a finite set \(T_\varepsilon\subset T\) such that every \(t\in T\) satisfies \(d(t,T_\varepsilon)\leq\varepsilon\).
2. The covering number \(N(\varepsilon,T,d)\) is the least cardinality of an \(\varepsilon\)-net.
3. An \(\varepsilon\)-packing is a set whose distinct points are more than \(\varepsilon\) apart. The packing number \(M(\varepsilon,T,d)\) is its largest possible cardinality.
4. The metric entropy is \(H(\varepsilon,T,d)=\log N(\varepsilon,T,d)\).
\end{definition}

\begin{proposition}\label{proposition-coverings-packings-and-total-boundedness}
For every \(\varepsilon>0\),
\[
M(2\varepsilon,T,d)\leq N(\varepsilon,T,d)\leq M(\varepsilon,T,d).
\]
Consequently, \(T\) is totally bounded if and only if \(N(\varepsilon,T,d)<\infty\) for every \(\varepsilon>0\).
\end{proposition}

\begin{proof}
An \(\varepsilon\)-ball contains at most one point of a \(2\varepsilon\)-packing, proving the first inequality. For the second, take a maximal \(\varepsilon\)-packing. If some \(t\in T\) were farther than \(\varepsilon\) from every packing point, adjoining \(t\) would produce a larger packing. Hence a maximal packing is an \(\varepsilon\)-net. \(\square\)
\end{proof}

For function classes the semimetric is usually \(\|f-g\|_{Q,r}\), where \(Q\) may be the population law, the empirical measure, or an arbitrary finitely supported probability measure. Entropy is therefore not intrinsic to a set of formulas alone; it depends on which regions of the sample space the metric regards as important.

### Brackets

\begin{definition}\label{definition-brackets}
For measurable functions \(l\leq u\), the bracket
\[
[l,u]=\{f:l(x)\leq f(x)\leq u(x)\text{ for every }x\}
\]
has \(L_r(P)\)-width \(\|u-l\|_{P,r}\). The bracketing number
\(N_{[]}(\varepsilon,\mathcal F,L_r(P))\) is the least number of brackets of width at most \(\varepsilon\) whose union contains \(\mathcal F\).
\end{definition}

A bracket may be pointwise wide on a rare set and still be narrow in \(L_r(P)\). This is precisely why bracketing is adapted to probability: approximation error is charged according to how often it is observed.

\begin{proposition}\label{proposition-brackets}
If every covering bracket contains an element of \(\mathcal F\), then
\[
N(\varepsilon,\mathcal F,L_r(P))
\leq N_{[]}(\varepsilon,\mathcal F,L_r(P)).
\]
There is no converse bound without additional structure.
\end{proposition}

\begin{proof}
Select \(f_j\in\mathcal F\cap[l_j,u_j]\) from every nonempty bracket. If \(f\in[l_j,u_j]\), then pointwise
\[
|f-f_j|\leq u_j-l_j,
\]
so \(\|f-f_j\|_{P,r}\leq\varepsilon\). Thus the selected functions form an \(\varepsilon\)-net. A metric ball imposes no pointwise order, so it need not fit into any comparably narrow bracket. \(\square\)
\end{proof}

### Uniform entropy

\begin{definition}\label{definition-uniform-entropy}
If \(F\) is an envelope of \(\mathcal F\), the normalized uniform entropy is
\[
H_U(\varepsilon,\mathcal F,F)
=
\sup_Q
\log N\!\left(
\varepsilon\|F\|_{Q,2},
\mathcal F,L_2(Q)
\right),
\]
where \(Q\) ranges over finitely supported probability measures with \(\|F\|_{Q,2}>0\).
\end{definition}

The supremum over \(Q\) is what makes the bound usable after conditioning on \(X_1,\ldots,X_n\): one may set \(Q=P_n\). Distribution-specific bracketing can be sharper, whereas uniform covering is particularly natural for symmetrization and VC classes.

### Entropy calculus

\begin{lemma}\label{lemma-entropy-calculus}
Let \(d\) be induced by a norm.

1. If \(\mathcal F\subset\mathcal G\), then \(N(\varepsilon,\mathcal F,d)\leq N(\varepsilon,\mathcal G,d)\).
2. For \(\mathcal F+\mathcal G=\{f+g\}\),     \[     N(\varepsilon+\delta,\mathcal F+\mathcal G,d)     \leq N(\varepsilon,\mathcal F,d)N(\delta,\mathcal G,d).     \]
3. If \(\Phi\) is \(L\)-Lipschitz, then     \[     N(L\varepsilon,\Phi(\mathcal F),d)     \leq N(\varepsilon,\mathcal F,d).     \]
4. If \(|f|,|g|\leq B\), then     \[     N(2B\varepsilon,\mathcal F\mathcal G,L_2(Q))     \leq N(\varepsilon,\mathcal F,L_2(Q))        N(\varepsilon,\mathcal G,L_2(Q)).     \]
\end{lemma}

\begin{proof}
The first assertion is immediate. For sums, add a center from an \(\varepsilon\)-net of \(\mathcal F\) to a center from a \(\delta\)-net of \(\mathcal G\), then use the triangle inequality. The Lipschitz assertion follows from \(d(\Phi f,\Phi g)\leq Ld(f,g)\). Finally,
\[
|fg-f'g'|\leq |g||f-f'|+|f'||g-g'|
\leq B|f-f'|+B|g-g'|,
\]
and the triangle inequality proves the product bound. \(\square\)
\end{proof}

### Euclidean and ordered examples

\begin{example}[Euclidean ball]\label{example-euclidean-ball}
Volume comparison gives, for the radius-\(R\) ball \(B_2^d(R)\),
\[
\left(\frac{R}{\varepsilon}\right)^d
\lesssim N(\varepsilon,B_2^d(R),\|\cdot\|_2)
\leq \left(1+\frac{2R}{\varepsilon}\right)^d.
\]
Hence its entropy is of order \(d\log(R/\varepsilon)\), not \(\varepsilon^{-d}\). A compact \(d\)-parameter Lipschitz model inherits this logarithmic entropy.
\end{example}

\begin{proof}[Proof of the upper bound.]
Take a maximal \(\varepsilon\)-packing \(x_1,\ldots,x_M\). The disjoint balls \(B(x_j,\varepsilon/2)\) lie inside \(B(0,R+\varepsilon/2)\). Comparing volumes,
\[
M(\varepsilon/2)^d\leq (R+\varepsilon/2)^d.
\]
Thus \(M\leq(1+2R/\varepsilon)^d\), and maximality makes the packing an \(\varepsilon\)-net. \(\square\)
\end{proof}

\begin{example}[half-line indicators]\label{example-half-line-indicators}
Let
\(\mathcal F=\{1_{(-\infty,t]}:t\in\mathbb R\}\). Partition the possible values \(F(t)\) into \(m=\lceil\varepsilon^{-2}\rceil\) disjoint bins of width at most \(1/m\) on \([0,1]\), including the endpoint one in the last bin. In each nonempty bin take the pointwise infimum and supremum of its half-line indicators as bracket endpoints. These are measurable indicators of rays, possibly open or closed, empty or full. An increasing sequence of rays from the bin exhausts the union and a decreasing sequence gives the intersection, retaining any attained extreme. Continuity of probability along these sequences makes the squared bracket width equal to the supremum of \(F(t)\) in the bin minus its infimum. Thus it is at most \(1/m\) and \(N_{[]}(\varepsilon,\mathcal F,L_2(P))\le m\). This also works at atoms where an equal-mass partition of the observation space may fail.
Its square-root log entropy is integrable at zero, which is the analytic core of the classical Donsker theorem.
\end{example}

\begin{example}[bounded monotone functions]\label{example-bounded-monotone-functions}
Let \(\mathcal M\) be the nondecreasing functions \([0,1]\to[0,1]\). For every probability law \(P\),
\[
\log N_{[]}(\varepsilon,\mathcal M,L_2(P))
\lesssim \varepsilon^{-1}.
\]
The entropy is infinite-dimensional but its square-root integral is finite because
\(\int_0^1\varepsilon^{-1/2}\,\mathrm{d}\varepsilon<\infty\). Thus bounded monotonicity alone can produce a Donsker class.
\end{example}

### Which entropy condition is needed?

The level of convergence determines how entropy is used:

\[
\begin{array}{c|c}
\text{objective} & \text{typical complexity requirement}\\ \hline
\text{finite approximation / total boundedness}
&N(\varepsilon)<\infty\text{ for every }\varepsilon>0,\\[2mm]
\text{uniform law of large numbers}
&\text{finite bracketing at every fixed scale},\\[2mm]
\text{uniform central limit theorem}
&\displaystyle\int_0^1\sqrt{\log N(\varepsilon)}\,\mathrm{d}\varepsilon<\infty,\\[3mm]
\text{estimator rates}
&\text{a localized entropy integral at the unknown rate.}
\end{array}
\]

These are sufficient templates, not equivalences. The geometry of a class may permit sharper arguments than a global entropy integral, and a poor choice of metric can conceal useful structure.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
An indicator bracket differing on probability 0.04 has \(L_1\) width 0.04 and \(L_2\) width 0.2.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What mass makes both widths at most 0.05?

\begin{hint}
Square the stricter requirement.
\end{hint}

\begin{solution}
For mass \(m\le1\) the larger width is \(\sqrt m\). Thus \(m\le0.0025\) is necessary and sufficient.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §2.2 on packing, covering and entropy.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
