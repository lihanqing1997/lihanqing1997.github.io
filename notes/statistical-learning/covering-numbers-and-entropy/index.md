---
layout: note-detail
breadcrumb_child_label_en: "8. Covering numbers and entropy"
breadcrumb_child_label_fr: "8. Nombres de recouvrement et entropie"
breadcrumb_child_label_zh: "8. 覆盖数与熵"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/rademacher-complexity/"
note_next_url: "/notes/statistical-learning/margins-in-classification/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Relate a geometric cover to a prediction cover.
{: .note-learning-goal}

Covering numbers measure metric size. In learning theory they quantify how many finite representatives are needed to approximate a loss class at a chosen accuracy.

### Metric entropy

Entropy replaces an infinite class by finite nets at multiple scales.

\begin{definition}\label{definition-metric-entropy}
For a metric space \((T,d)\), the covering number \(N(\varepsilon,T,d)\) is the smallest number of \(d\)-balls of radius \(\varepsilon\) needed to cover \(T\). The metric entropy is \(\log N(\varepsilon,T,d)\).
\end{definition}

\begin{example}\label{example-metric-entropy}
The Euclidean ball \(B_2^p(R)\) satisfies
\[
N(\varepsilon,B_2^p(R),\|\cdot\|_2)\le \left(1+\frac{2R}{\varepsilon}\right)^p.
\]
This is a volume comparison between a large ball and disjoint small balls centered at a maximal separated set.
\end{example}

### Bracketing

For function classes, brackets often give stronger integral bounds than ordinary covers.

\begin{definition}\label{definition-bracketing}
For functions on \((\mathcal Z,P)\), an \(L^r(P)\)-bracket \([l,u]\) is the set of \(g\) satisfying \(l\le g\le u\) and \(\|u-l\|_{L^r(P)}\le\varepsilon\). The bracketing number \(N_{[]}(\varepsilon,\mathcal G,L^r(P))\) is the minimum number of such brackets covering \(\mathcal G\).
\end{definition}

\begin{remark}\label{remark-bracketing}
Brackets control both approximation and order. This is why monotone and bounded-variation classes often have clean bracketing entropy bounds.
\end{remark}

### Dudley entropy integral

Chaining converts entropy at all scales into an expected supremum bound.

\begin{theorem}\label{theorem-dudley-entropy-integral}
For a sub-Gaussian process \((X_t:t\in T)\) with canonical metric \(d(s,t)^2=\mathbb E(X_s-X_t)^2\),
\[
\mathbb E\sup_{t\in T}(X_t-X_{t_0})
\le C\int_0^{\operatorname{diam}(T)}\sqrt{\log N(\varepsilon,T,d)}\,\mathrm{d}\varepsilon.
\]
\end{theorem}

\begin{proof}
Choose nested \(2^{-k}\)-nets and write each \(X_t-X_{t_0}\) as a telescoping sum of increments between successive net projections. At each scale, the maximum over finitely many sub-Gaussian increments is bounded by the scale times the square root of the log covering number. Summing over scales and passing to the integral gives Dudley's bound.
\end{proof}

### Entropy and uniform convergence

Entropy bounds become learning bounds after applying them to the loss class.

\begin{proposition}\label{proposition-entropy-and-uniform-convergence}
If \(\mathcal G\) is uniformly bounded and
\[
\int_0^1\sqrt{\log N(\varepsilon,\mathcal G,L^2(P_n))}\,\mathrm{d}\varepsilon
\]
is bounded in probability, then \(\mathcal G\) has controlled Rademacher complexity and hence uniform deviations of order \(n^{-1/2}\) up to the entropy integral.
\end{proposition}

\begin{proof}
Conditional on the data, the Rademacher process indexed by \(\mathcal G\) is sub-Gaussian under the empirical \(L^2(P_n)\) metric. Dudley's bound controls its expected supremum. Symmetrization then transfers this control to \(\sup_g|(P_n-P)g|\).
\end{proof}

### Packing numbers and maximal separated sets

\begin{definition}\label{definition-packing-numbers-and-maximal-separated-sets}
The packing number
\(M(\varepsilon,T,d)\) is the largest cardinality of an
\(\varepsilon\)-separated subset of \(T\).
\end{definition}

\begin{proposition}\label{proposition-packing-numbers-and-maximal-separated-sets}
For every metric space,
\[
M(2\varepsilon,T,d)\le N(\varepsilon,T,d)
\le M(\varepsilon,T,d).
\]
\end{proposition}

\begin{proof}
An \(\varepsilon\)-ball contains at most one member of a \(2\varepsilon\)-separated set, proving the first inequality. A maximal \(\varepsilon\)-separated set must be an \(\varepsilon\)-net; otherwise one could add a point farther than \(\varepsilon\) from every selected point. Its cardinality therefore upper-bounds the minimum covering size.
\end{proof}

### Volumetric entropy in finite dimensions

\begin{theorem}\label{theorem-volumetric-entropy-in-finite-dimensions}
If \(B\) is the unit ball of any norm on \(\mathbb R^p\), then for \(0<\varepsilon\le1\),
\[
N(\varepsilon,B,\|\cdot\|)\le(1+2/\varepsilon)^p.
\]
\end{theorem}

\begin{proof}
Take a maximal
\(\varepsilon\)-separated set \(x_1,\ldots,x_M\subset B\). The translates
\(x_j+(\varepsilon/2)B\) are disjoint and lie in
\((1+\varepsilon/2)B\). Lebesgue volume scales as the \(p\)th power, so
\[
M(\varepsilon/2)^p\operatorname{vol}(B)
\le(1+\varepsilon/2)^p\operatorname{vol}(B).
\]
Rearranging gives \(M\le(1+2/\varepsilon)^p\), and maximality makes the centers an \(\varepsilon\)-cover.
\end{proof}

### Chaining rather than a single net

A one-scale union bound approximates each \(t\in T\) by one net point and pays both an approximation error and a maximal deviation over the net. Chaining repeats this at geometrically decreasing scales, so fine-scale increments pay only their correspondingly small diameter.

\begin{theorem}\label{theorem-chaining-rather-than-a-single-net}
Let
\[
X_g=\frac1n\sum_{i=1}^n\varepsilon_i g(Z_i),
\qquad
d_n(g,h)=\left\{\frac1n\sum_{i=1}^n(g(Z_i)-h(Z_i))^2\right\}^{1/2}.
\]
Conditional on \(Z_1,\ldots,Z_n\), suppose the diameter \(D\) is finite and positive. For \(0<\alpha\le D/2\),
\[
\widehat{\mathfrak R}_n(\mathcal G)
\le4\alpha+
\frac{12}{\sqrt n}
\int_\alpha^{\operatorname{diam}(\mathcal G,d_n)/2}
\sqrt{\log N(\varepsilon,\mathcal G,d_n)}\,\mathrm{d}\varepsilon.
\]
\end{theorem}

\begin{proof}
Let \(r_k=D2^{-k}\) and choose a singleton at level zero and minimal \(r_k\)-nets thereafter, using nearest representatives \(\pi_k g\). Stop at the largest \(K\ge0\) with \(r_K\ge2\alpha\). If a required covering number is infinite, the integral is infinite. The initial signed sum has mean zero. Cauchy–Schwarz bounds the unresolved difference \(|X_g-X_{\pi_Kg}|\) by \(r_K<4\alpha\).

Telescope the intermediate differences. At level \(k\) there are at most \(N(r_k)^2\) possible pairs and their distances are at most \(r_k+r_{k-1}=3r_k\). Massart's lemma bounds the expected maximum at this level by \(6r_k\sqrt{\log N(r_k)/n}\). Since the integrand is nonincreasing, \(r_k\sqrt{\log N(r_k)}\) is at most twice its integral from \(r_k/2\) to \(r_k\). These intervals are disjoint apart from endpoints and lie in \([\alpha,D/2]\). Summing gives the claim. For diameter zero the complexity itself is zero.
\end{proof}

### Polynomial and logarithmic entropy regimes

\begin{proposition}\label{proposition-polynomial-and-logarithmic-entropy-regimes}
Suppose
\(\log N(\varepsilon,\mathcal G,L^2(P_n))\le
C\varepsilon^{-q}\) for \(0<\varepsilon\le1\), and the envelope is bounded.
Dudley's bound gives the following characteristic scales:
\[
\widehat{\mathfrak R}_n(\mathcal G)\lesssim
\begin{cases}
n^{-1/2},&q<2,\\
n^{-1/2}\log n,&q=2,\\
n^{-1/q},&q>2,
\end{cases}
\]
up to constants and possible logarithmic refinements.
\end{proposition}

\begin{proof}
Insert the entropy bound into the truncated integral:
\[
\alpha+\frac{C'}{\sqrt n}\int_\alpha^1
\varepsilon^{-q/2}\,\mathrm{d}\varepsilon.
\]
The integral is finite at zero when \(q<2\); logarithmic at \(q=2\); and of order
\(\alpha^{1-q/2}\) when \(q>2\). In the last case, balancing with \(\alpha\) gives \(\alpha\asymp n^{-1/q}\).
\end{proof}

### Entropy of smooth function classes

\begin{theorem}\label{theorem-entropy-of-smooth-function-classes}
Let
\(\mathcal H^s(L)\) be a Hölder ball of smoothness \(s>0\) on
\([0,1]^d\), uniformly bounded by \(L\). Then
\[
\log N(\varepsilon,\mathcal H^s(L),\|\cdot\|_\infty)
\asymp \varepsilon^{-d/s}
\]
as \(\varepsilon\downarrow0\), up to constants depending on \(d,s,L\).
\end{theorem}

\begin{proof}
Use the convention \(s=k+\beta\) with \(k\) a nonnegative integer and \(0<\beta\le1\), including the Lipschitz endpoint. Bound all derivatives through order \(k\) and the order-\(k\) Hölder seminorm by \(L>0\). This is the class of the [smooth entropy proof](/notes/empirical-processes/entropy-of-smooth-classes/#theorem-kolmogorovtikhomirov-entropy) with \(M=L\). Equivalently divide the functions by \(L\), which takes a sup-norm cover at radius \(\varepsilon\) to one at radius \(\varepsilon/L\) and preserves packing correspondences in both directions. Substitution in the upper and lower estimates there gives \((L/\varepsilon)^{d/s}\) up to constants.
\end{proof}

### Bracketing laws of large numbers and central limits

\begin{theorem}\label{theorem-bracketing-laws-of-large-numbers-and-central-limits}
If an integrable envelope exists and
\(N_{[]}(\varepsilon,\mathcal G,L^1(P))<\infty\) for every \(\varepsilon>0\), then \(\mathcal G\) is \(P\)-Glivenko-Cantelli. If a square-integrable envelope exists and
\[
\int_0^1\sqrt{\log N_{[]}(\varepsilon\|F\|_{P,2},
\mathcal G,L^2(P))}\,\mathrm{d}\varepsilon<\infty,
\]
then, under standard measurability conditions, \(\mathcal G\) is \(P\)-Donsker.
\end{theorem}

\begin{proof}
Clip each bracket endpoint to the integrable envelope and its negative. For \(\ell\le g\le u\) in a bracket of width at most \(\varepsilon\), \(P_ng-Pg\le(P_n-P)u+\varepsilon\), and \(Pg-P_ng\le(P-P_n)\ell+\varepsilon\). For a finite cover the maximum of the endpoint errors vanishes almost surely by the strong law. Intersect these events for widths \(1/m\) and then send \(m\) to infinity.

For the second conclusion apply the [bracketing central limit theorem](/notes/empirical-processes/donsker-and-gaussian-limits/#theorem-bracketing-central-limit-theorem). Take pointwise measurable classes with measurable brackets and envelope. Its integral includes an additional one under the square root, which costs at most one since \(\sqrt{1+a}\le1+\sqrt a\). Square integrability and the required integral are thus available. When \(\|F\|_2=0\) every function vanishes off a common null set, and the process is identically zero almost surely.
\end{proof}

### Sudakov lower bound

\begin{theorem}\label{theorem-sudakov-lower-bound}
For a centered Gaussian process
\((X_t)_{t\in T}\) with canonical metric \(d\),
\[
\mathbb E\sup_{t\in T}X_t
\ge c\,\varepsilon\sqrt{\log M(\varepsilon,T,d)}
\quad\text{for every }\varepsilon>0.
\]
\end{theorem}

\begin{proof}
Take a finite \(\varepsilon\)-separated subset of size \(m\). Its increments have variances at least \(\varepsilon^2\), those of \(m\) independent \(N(0,\varepsilon^2/2)\) variables. The [Gaussian comparison and maximum calculation](/notes/empirical-processes/chaining-and-gaussian-comparison/#theorem-sudakov) therefore lower bounds the expected maximum on this subset by \(c\varepsilon\sqrt{\log m}\). The full measurable supremum dominates every such maximum. Let \(m\) increase to the packing number, allowing infinity. A singleton gives zero on the right.
\end{proof}

For full empirical-process versions of these results, including outer probability and asymptotic equicontinuity, see <a href="{{ '/notes/empirical-processes/covering-and-bracketing-numbers/' | relative_url }}">covering and bracketing numbers</a> and the following entropy chapters.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(|x|\le2\) the predictors \(f_a(x)=ax\) satisfy \(\|f_a-f_b\|_\infty\le2|a-b|\). A parameter net of radius 0.05 yields prediction radius 0.1.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Cover \(a\in[0,1]\) with ten centers at that radius.

\begin{hint}
Use cell midpoints.
\end{hint}

\begin{solution}
Divide into ten equal intervals. Each midpoint is within 0.05 of its whole closed cell, giving the desired prediction cover.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bartlett and Mendelson (2002), *Rademacher and Gaussian Complexities: Risk Bounds and Structural Results*. Compare the function class with its values on a sample.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
