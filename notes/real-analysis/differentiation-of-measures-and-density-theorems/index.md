---
layout: note-detail
breadcrumb_child_label_en: "37. Differentiation of measures and density theorems"
breadcrumb_child_label_fr: "37. Différentiation des mesures et théorèmes de densité"
breadcrumb_child_label_zh: "37. 测度微分与密度定理"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/lebesgue-differentiation-theorem/"
note_next_url: "/notes/real-analysis/modes-of-convergence/"
note_kind: chapter
note_chapter: 37
---
{% capture lesson %}

**Learning goal.** Distinguish ordinary density from an atomic ratio.
{: .note-learning-goal}

Differentiation of measures studies local ratios of measures on shrinking balls. It generalizes differentiation of functions and is a key bridge to geometry and statistics.

### Measure ratios

Local densities compare a measure to a reference measure at small scales.

\begin{definition}\label{definition-measure-ratios}
For Radon measures \(\nu,\mu\) on \(\mathbb R^d\), a derivative of \(\nu\) with respect to \(\mu\) at \(x\) is a limit, when it exists,
\[
\lim_{r\downarrow0}\frac{\nu(B(x,r))}{\mu(B(x,r))}.
\]
\end{definition}

\begin{remark}\label{remark-measure-ratios}
When \(\mu\) is Lebesgue measure and \(\nu=f\mu\), this derivative is \(f(x)\) at Lebesgue points of \(f\).
\end{remark}

### Vitali covering theorem

A fine cover offers arbitrarily small balls at every point; disjoint selection turns its local information into an almost-everywhere statement.

\begin{lemma}[Theorem]\label{lemma-theorem}
Let \(E\subset\mathbb R^d\) have finite outer measure, and let \(\mathcal V\) be a family of closed balls such that for every \(x\in E\) and every \(\varepsilon>0\), some \(B\in\mathcal V\) is centered at \(x\) and has strictly positive radius below \(\varepsilon\). Then \(\mathcal V\) contains a countable pairwise disjoint subfamily \(\{B_i\}\) such that
\[
m\!\left(E\setminus\bigcup_iB_i\right)=0.
\]
\end{lemma}

\begin{proof}
Take an open set of finite volume containing \(E\) by outer regularity. Retain only positive-radius balls inside it, still a fine cover. Repeatedly choose a remaining ball of radius greater than half the supremum and discard every ball meeting it. The radii are bounded by the total volume and the chosen balls are disjoint. If the selection stops, a point outside their union would admit a sufficiently small ball avoiding the finite union, a contradiction.

Otherwise summability of volumes forces chosen radii to tend to zero. Fix \(N\). An uncovered point admits a ball avoiding the first \(N\) choices. This ball cannot remain forever, since its radius is positive. At its first intersection with a later chosen ball its radius is at most twice that chosen radius. Its center therefore belongs to the threefold enlargement of a chosen ball with index above \(N\). The outer measure of the entire remainder is at most \(3^d\sum_{j>N}m(B_j)\), tending to zero.
\end{proof}

### Besicovitch differentiation for Radon measures

Radon-Nikodym derivatives can be recovered from ball ratios.

\begin{theorem}[Besicovitch differentiation]\label{theorem-besicovitch-differentiation}
If \(\mu\) is a locally finite Borel measure on \(\mathbb R^d\) and \(f\in L^1_{\mathrm{loc}}(\mu)\), then
\[
\lim_{r\downarrow0}
\frac{1}{\mu(B(x,r))}
\int_{B(x,r)}f\,\mathrm{d}\mu=f(x)
\]
for \(\mu\)-almost every \(x\) for which the denominator is positive. Consequently, if \(\nu\ll\mu\) and \(f=\mathrm{d}\nu/\mathrm{d}\mu\), then
\[
\frac{\nu(B(x,r))}{\mu(B(x,r))}\to f(x)
\]
for \(\mu\)-almost every \(x\).
\end{theorem}

\begin{proof}
Work on a bounded ball and average over centered balls of radii below one, so integration stays in the enlarged ball. The geometric input is the Besicovitch covering theorem for bounded center sets in Euclidean space. For a direct bounded-overlap argument with finitely many possible radii, process radii in decreasing order and at each radius select uncovered centers until all are covered. Only finitely many fit by separation.

At a common covered point the vectors toward distinct selected centers have angles at least \(60\) degrees, since the separation is at least the larger radius and both distances to the point are at most that radius. The corresponding unit vectors are one-separated, so a volume packing bounds multiplicity by \(3^d+1\) allowing a zero vector. Assign each center a radius witnessing average \(|g|>t\).

Summing the inequalities for selected balls gives covered mass at most \((3^d+1)\int|g|\,d\mu/t\). Increase finite radius lists to all rational radii. Continuity of integrals from below for open balls or from above for closed balls recovers every strict witness. This proves the weak maximal bound without a doubling assumption. Approximate \(f\) in local \(L^1(\mu)\) by a continuous \(h\) using regularity.

The limsup absolute discrepancy is at most the maximal average of \(|f-h|\) plus \(|f-h|(x)\) because averages of \(h\) converge by continuity. The maximal estimate and Markov bound the exceptional mass at level \(2t\) by \((3^d+2)\|f-h\|_1/t\). Send the approximation error to zero, use countably many thresholds and exhaust space. For locally finite \(\nu\ll\mu\) substitute its density into each ball integral.
\end{proof}

### Density of measurable sets

A measurable set is locally almost all or almost nothing at almost every point.

\begin{theorem}\label{theorem-density-of-measurable-sets}
For measurable \(E\subset\mathbb R^d\), almost every \(x\in E\) has density \(1\) and almost every \(x\notin E\) has density \(0\).
\end{theorem}

\begin{proof}
Apply the differentiation theorem to \(\mathbf 1_E\). The averages over balls are exactly the relative densities \(m(E\cap B(x,r))/m(B(x,r))\), and they converge almost everywhere to \(\mathbf 1_E(x)\).
\end{proof}

### Local ratios of the singular part

Differentiation recovers only the part visible to the reference measure.

\begin{theorem}\label{theorem-local-ratios-of-the-singular-part}
Let \(\nu=f\mu+\nu_s\) be the Lebesgue decomposition of locally finite Borel measures on \(\mathbb R^d\). Then
\[
\lim_{r\downarrow0}\frac{\nu(B(x,r))}{\mu(B(x,r))}=f(x)
\quad\text{for }\mu\text{-almost every }x.
\]
In particular,
\[
\lim_{r\downarrow0}\frac{\nu_s(B(x,r))}{\mu(B(x,r))}=0
\quad\text{for }\mu\text{-almost every }x.
\]
\end{theorem}

\begin{proof}
Apply differentiation of measures to \(\rho=\mu+\nu_s\). Write
\[
g=\frac{\mathrm{d}\mu}{\mathrm{d}\rho},
\qquad
h=\frac{\mathrm{d}\nu_s}{\mathrm{d}\rho}.
\]
Singularity gives disjoint supports on which respectively \(g=1,h=0\) and \(g=0,h=1\), \(\rho\)-almost everywhere. At \(\mu\)-almost every point, differentiation recovers \(g=1\) and \(h=0\) from ball averages, so the ratio of the two ball masses tends to \(0\). Adding the absolutely continuous part, whose ratio tends to \(f\), proves the first identity.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(\mu=\mathrm dx+\delta_0\), the mass of \((-r,r)\) divided by its length is \(1+1/(2r)\) and diverges at zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Evaluate at any fixed \(a\ne0\).

\begin{hint}
Choose \(r<|a|\).
\end{hint}

\begin{solution}
The interval misses zero and only its length contributes. The ratio equals one for every sufficiently small radius.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapters 1 and 3 on distribution functions, signed measures and differentiation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
