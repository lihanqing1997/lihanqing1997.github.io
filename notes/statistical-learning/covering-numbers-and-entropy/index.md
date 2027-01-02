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
Conditional on \(Z_1,\ldots,Z_n\), for every \(\alpha>0\),
\[
\widehat{\mathfrak R}_n(\mathcal G)
\le4\alpha+
\frac{12}{\sqrt n}
\int_\alpha^{\operatorname{diam}(\mathcal G,d_n)/2}
\sqrt{\log N(\varepsilon,\mathcal G,d_n)}\,\mathrm{d}\varepsilon.
\]
\end{theorem}

\begin{proof}[Proof outline.]
Choose minimal nets at scales \(2^{-k}\) down to \(\alpha\), and represent each \(g\) by the telescoping sum of its successive projections. Rademacher increments are sub-Gaussian with standard deviation \(d_n(g,h)/\sqrt n\). Massart's finite-class lemma controls the maximum at each scale by
\(2^{-k}\sqrt{\log N(2^{-k})/n}\). Sum the scales, compare the Riemann sum with the integral, and bound the unresolved final increment by \(4\alpha\).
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

\begin{proof}[Proof outline.]
For the upper bound, partition the domain into cubes of side length
\(h\asymp\varepsilon^{1/s}\), approximate each function by local Taylor polynomials, and quantize the finitely many coefficients consistently with Hölder constraints. The number of cubes is \(h^{-d}\asymp\varepsilon^{-d/s}\), producing exponential covering size. For the lower bound, place disjoint smooth bumps of width \(h\) and amplitude \(h^s\), choose their signs independently, and use a Varshamov-Gilbert subset. Distinct sign patterns are separated in sup norm by a constant times \(\varepsilon\).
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

\begin{proof}[Proof outline.]
A finite \(L^1\)-bracketing cover reduces the uniform law to finitely many endpoint laws plus bracket widths. For the central limit theorem, bracketing entropy controls asymptotic equicontinuity of the empirical process through a maximal inequality; finite-dimensional convergence follows from the multivariate central limit theorem. Tightness and finite-dimensional convergence yield weak convergence in \(\ell^\infty(\mathcal G)\).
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

\begin{proof}[Proof outline.]
Restrict the process to a maximal \(\varepsilon\)-packing. Gaussian comparison reduces to the maximum of nearly independent normal variables whose pairwise increment variances are at least \(\varepsilon^2\). The expected maximum of \(M\) such variables is of order \(\varepsilon\sqrt{\log M}\). Thus large entropy is not merely an artifact of Dudley's upper bound; it forces a large stochastic supremum.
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
