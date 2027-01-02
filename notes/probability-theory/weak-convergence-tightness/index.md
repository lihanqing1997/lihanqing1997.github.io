---
layout: note-detail
breadcrumb_child_label_en: "12. Weak convergence and tightness"
breadcrumb_child_label_fr: "12. Convergence faible et tension"
breadcrumb_child_label_zh: "12. 弱收敛与紧性"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/modes-of-convergence/"
note_next_url: "/notes/probability-theory/characteristic-functions/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Use compact containment to extract a weak limit and distinguish a coupling from the original variables.
{: .note-learning-goal}

Weak convergence is convergence of laws against bounded continuous test functions. Tightness is the compactness condition that lets subsequences of laws converge.

### Weak convergence of probability measures

Weak convergence lives on topological spaces, usually metric spaces with Borel sigma-fields.

\begin{definition}\label{definition-weak-convergence-of-probability-measures}
Probability measures \(\mu_n\) on a metric space \(S\) converge weakly to \(\mu\), written \(\mu_n\Rightarrow\mu\), if
\[
\int f\,\mathrm{d}\mu_n\to\int f\,\mathrm{d}\mu
\]
for every bounded continuous \(f:S\to\mathbb R\).
\end{definition}

### Portmanteau theorem

The portmanteau theorem gives equivalent setwise and functionwise formulations.

\begin{theorem}\label{theorem-portmanteau-theorem}
For probability measures on a metric space, \(\mu_n\Rightarrow\mu\) if and only if \(\limsup_n\mu_n(F)\le\mu(F)\) for every closed \(F\), equivalently \(\liminf_n\mu_n(G)\ge\mu(G)\) for every open \(G\).
\end{theorem}

\begin{proof}
The full equivalence, including continuity sets and semicontinuous test functions, is proved in <a href="{{ '/notes/real-analysis/weak-convergence-of-measures/' | relative_url }}">Real analysis</a>. For the key direction, approximate a closed-set indicator from above by
\[
f_k(x)=\max\{0,1-kd(x,F)\}\downarrow\mathbf1_F.
\]
Weak convergence followed by monotone convergence gives the closed-set upper bound; complements give the open-set lower bound. Conversely, layer-cake and the open-set inequalities recover integrals of bounded lower-semicontinuous functions, hence of bounded continuous functions.
\end{proof}

### Tightness and Prokhorov

Tight families do not let mass escape to infinity.

\begin{proposition}\label{proposition-tightness-and-prokhorov}
A family \(\mathcal P\) of probability measures on \(S\) is tight if for every \(\varepsilon\gt0\) there exists compact \(K\subseteq S\) such that \(\inf_{\mu\in\mathcal P}\mu(K)\ge1-\varepsilon\). On Polish spaces, tightness is equivalent to relative compactness for weak convergence.
\end{proposition}

\begin{proof}
Choose a compatible complete metric. First suppose the weak closure is compact. For each \(j\) cover the space by countably many open balls of radius \(2^{-j}\) about a dense set. Write \(U_m\) for the union of the first \(m\) at this scale. By Portmanteau the conditions \(\nu(U_m)>1-\epsilon2^{-j}\) define increasing weakly open sets covering the closure. Compactness gives a single \(m_j\) working for all laws. Intersect the corresponding closed finite unions over \(j\ge1\). The result is closed and totally bounded, hence compact by completeness, and its complement has mass at most \(\epsilon\) by summation.

Conversely embed the space into the compact metrizable cube \([0,1]^{\mathbb N}\) via \(J(x)_j=\min(1,d(x,x_j))\) for dense \(x_j\). These coordinates separate points and recover convergence: choose a center arbitrarily near the target and use the triangle inequality. The embedded laws have a weakly convergent subsequence. Indeed continuous functions on the cube have a countable uniformly dense family by Stone–Weierstrass applied to coordinate polynomials with rational coefficients. Diagonalize their bounded integrals. Uniform approximation extends the limits to a positive linear functional taking one to one, represented by a probability \(\nu\) by the Riesz representation theorem on compact spaces.

Choose increasing compact \(K_j\) with masses at least \(1-2^{-j}\) by tightness and finite unions. Portmanteau for the closed \(J(K_j)\) shows that \(\nu\) is carried by their union. Pull it back there by the continuous inverse. For any closed \(F\) in the original space, bound its subsequence masses by those of \(J(F\cap K_j)\) plus \(2^{-j}\). The former set is compact, so the limsup is at most the pulled-back mass of \(F\) plus \(2^{-j}\). Send \(j\) to infinity and use Portmanteau. This proves relative sequential compactness, equivalent to relative compactness since weak convergence on a Polish space is metrizable (Billingsley, §6).
\end{proof}

\begin{proposition}[moment criterion]\label{proposition-moment-criterion}
For real or Euclidean-valued \(X_n\), if
\[
\sup_n\mathbb E\|X_n\|^p<\infty
\]
for some \(p>0\), then their laws are tight.
\end{proposition}

\begin{proof}
Markov's inequality gives
\[
\sup_nP(\|X_n\|>K)
\le K^{-p}\sup_n\mathbb E\|X_n\|^p
\longrightarrow0.
\]
Closed Euclidean balls are compact.
\end{proof}

\begin{theorem}[Skorokhod representation]\label{theorem-skorokhod-representation}
If \(\mu_n\Rightarrow\mu\) on a Polish space, then there exist random variables \(Y_n,Y\) on one probability space with laws \(\mu_n,\mu\) such that \(Y_n\to Y\) almost surely.
\end{theorem}

\begin{proof}
Use a complete compatible metric. At level \(j\) cover the space by countably many balls of diameter at most \(2^{-j}\) with \(\mu\)-null boundaries. Use dense centers and radii between \(2^{-j-2}\) and \(2^{-j-1}\), avoiding the countably many positive-mass spheres at each center. Subtract earlier balls and refine the preceding partition by intersections. Each cell has null boundary because only finitely many boundaries enter its construction, so its masses converge by Portmanteau.

For each law separately partition \([0,1)\) into consecutive half-open intervals of cell masses, recursively splitting each parent interval in the same child order. For one common uniform \(U\), choose a point in each selected cell. Nested cells and shrinking diameters give a Cauchy sequence, hence a measurable limit. Its law is the intended one: for any bounded continuous test the level averages equal the integral under that law of the test evaluated at the cell representative. Representatives converge to the input point, so dominated convergence on both spaces proves the assertion.

At each fixed level, interval endpoints converge by induction because each left endpoint adds only finitely many preceding sibling masses. Except at countably many limit endpoints, \(U\) therefore selects the same cell for all sufficiently large \(n\) at that level. Both limits belong to its closure and differ by at most \(2^{-j}\). Intersect over levels and let \(j\) increase.
\end{proof}

\begin{remark}\label{remark-tightness-and-prokhorov}
Skorokhod representation changes the coupling: it does not say that the original \(X_n\) converge almost surely. It is a proof device that realizes weakly converging laws together on a new space.
\end{remark}

\begin{workedexample}[Escape to infinity]\label{application-12}
For \(\mu_n=\delta_n\) on the line, every compact set misses all sufficiently late atoms. No subsequence is tight, so none can converge weakly to a probability.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-12}
What changes for \(\nu_n=(1-1/n)\delta_0+\delta_n/n\)?

\begin{hint}
Test against a bounded function.
\end{hint}

\begin{solution}
For bounded continuous \(f\), the integral differs from \(f(0)\) by at most \(2\|f\|_\infty/n\). Thus the weak limit is the point mass at zero. Yet the means stay one because the identity function is unbounded.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 3.
- Billingsley, Convergence of Probability Measures, 2nd ed., §§5–6, for tightness and representation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
