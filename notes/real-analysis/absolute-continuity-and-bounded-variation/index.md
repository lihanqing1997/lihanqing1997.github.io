---
layout: note-detail
breadcrumb_child_label_en: "20. Bounded variation and absolute continuity"
breadcrumb_child_label_fr: "20. Variation bornée et continuité absolue"
breadcrumb_child_label_zh: "20. 有界变差与绝对连续性"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/riemann-stieltjes-integration/"
note_next_url: "/notes/real-analysis/fundamental-theorem-of-calculus-and-change-of-variables/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Compute total variation by monotone pieces.
{: .note-learning-goal}

Bounded variation controls total oscillation. Absolute continuity is stronger: it says all variation is accumulated by integrating an ordinary derivative.

### Total variation

Variation measures the total amount a function moves.

\begin{definition}\label{definition-total-variation}
The total variation of \(f:[a,b]\to\mathbb R\) is \(V_a^b(f)=\sup_P\sum_i |f(x_i)-f(x_{i-1})|\), where the supremum is over finite partitions.
\end{definition}

\begin{proposition}\label{proposition-total-variation}
\(f\) has bounded variation if and only if \(f=g-h\) for two increasing functions \(g,h\).
\end{proposition}

\begin{proof}
If \(f\) has bounded variation, set \(g(x)=V_a^x(f)\) and \(h(x)=g(x)-f(x)\). Both are increasing because variation over a larger interval increases and dominates increments of \(f\). Conversely, the variation of \(g-h\) is at most the variation of \(g\) plus the variation of \(h\), finite on \([a,b]\).
\end{proof}

\begin{proposition}\label{proposition-total-variation-2}
If \(f\in BV([a,b])\), then \(f\) is bounded, has one-sided limits at every interior point, and has at most countably many discontinuities. Moreover,
\[
|f(y)-f(x)|\le V_x^y(f),\qquad
V_a^b(f+g)\le V_a^b(f)+V_a^b(g).
\]
\end{proposition}

\begin{proof}
The inequalities follow directly from the supremum over partitions. The Jordan decomposition \(f=g-h\) expresses \(f\) as a difference of two increasing functions. Each increasing function is bounded on a compact interval, has one-sided limits, and has only countably many jump discontinuities; the same properties pass to their difference.
\end{proof}

### Absolute continuity

Absolute continuity is uniform smallness of image variation over collections of short intervals.

\begin{definition}\label{definition-absolute-continuity}
\(f\) is absolutely continuous on \([a,b]\) if for every \(\varepsilon>0\) there is \(\delta>0\) such that disjoint intervals \((a_k,b_k)\) with \(\sum_k(b_k-a_k)\lt \delta\) satisfy \(\sum_k|f(b_k)-f(a_k)|\lt \varepsilon\).
\end{definition}

\begin{proposition}\label{proposition-absolute-continuity}
Absolute continuity implies uniform continuity and bounded variation.
\end{proposition}

\begin{proof}
Uniform continuity follows by applying the definition to one interval. For bounded variation, choose \(\delta>0\) corresponding to \(\varepsilon=1\), and let \(P\) be any partition. Group its consecutive subintervals into at most
\[
N\le 1+\left\lceil\frac{2(b-a)}{\delta}\right\rceil
\]
families, each having total length below \(\delta\). Absolute continuity bounds the sum of increments in each family by \(1\), so \(\sum_i|f(x_i)-f(x_{i-1})|\le N\), independently of \(P\). Taking the supremum gives bounded variation.
\end{proof}

### Fundamental characterization

Absolutely continuous functions are exactly indefinite integrals of \(L^1\) functions.

\begin{theorem}\label{theorem-fundamental-characterization}
\(f\) is absolutely continuous on \([a,b]\) if and only if there is \(g\in L^1([a,b])\) such that \(f(x)=f(a)+\int_a^x g(t)\,\mathrm{d}t\). In that case \(f'=g\) almost everywhere.
\end{theorem}

\begin{proof}
Suppose first that \(f(x)=f(a)+\int_a^xg\). Absolute continuity of the Lebesgue integral says that for every \(\varepsilon>0\) there is \(\delta>0\) such that \(m(E)<\delta\) implies \(\int_E|g|<\varepsilon\). For disjoint intervals with union \(E\),
\[
\sum_k|f(b_k)-f(a_k)|
\le\sum_k\int_{a_k}^{b_k}|g|
=\int_E|g|<\varepsilon.
\]
Thus \(f\) is absolutely continuous, and the Lebesgue differentiation theorem gives \(f'=g\) almost everywhere.

Conversely, absolute continuity implies bounded variation, so increments define a finite signed measure
\[
\nu((s,t])=f(t)-f(s).
\]
If \(m(E)=0\), cover \(E\) by intervals of arbitrarily small total length; absolute continuity makes the total variation \(|\nu|(E)\) vanish. Hence \(\nu\ll m\). Radon-Nikodym gives \(g\in L^1\) with \(\nu(E)=\int_Eg\,\mathrm{d}m\), so
\[
f(x)-f(a)=\nu((a,x])=\int_a^xg(t)\,\mathrm{d}t.
\]
Differentiation of indefinite integrals identifies \(g=f'\) almost everywhere.
\end{proof}

### Singular bounded variation

Bounded variation allows movement on sets of Lebesgue measure zero.

\begin{example}[Cantor singular function]\label{example-cantor-singular-function}
The Cantor function \(C:[0,1]\to[0,1]\) is continuous and increasing, maps the Cantor set onto \([0,1]\), and is constant on every complementary middle-third interval. Consequently \(C'=0\) almost everywhere, because the complement of the Cantor set has full measure. Yet \(C(1)-C(0)=1\), so
\[
C(1)-C(0)\ne\int_0^1C'(x)\,\mathrm{d}x.
\]
It has bounded variation \(1\) but is not absolutely continuous.
\end{example}

### Variation measures

Bounded-variation functions are distribution functions of signed measures.

\begin{theorem}[Lebesgue decomposition of a \(BV\) function]\label{theorem-lebesgue-decomposition-of-a-bv-function}
After choosing a right-continuous representative, every \(f\in BV([a,b])\) decomposes, up to an additive constant, as
\[
f=f_{\mathrm{ac}}+f_{\mathrm{jump}}+f_{\mathrm{sc}},
\]
where \(f_{\mathrm{ac}}\) is absolutely continuous, \(f_{\mathrm{jump}}\) is a sum of jumps, and \(f_{\mathrm{sc}}\) is continuous singular: its derivative is zero almost everywhere but it may be nonconstant.
\end{theorem}

\begin{proof}
Represent the right-continuous function by its finite signed Stieltjes measure \(\nu((s,t])=f(t)-f(s)\), obtained by subtracting the measures of its two increasing Jordan components. Decompose \(\nu=g\,dx+\nu_s\) by the Lebesgue decomposition theorem in Chapter 34. For each \(m\) only finitely many atoms can have absolute mass at least \(1/m\) since total variation is finite. Their countable sum \(\sum_t\nu_s(\{t\})\delta_t\) converges in variation and is singular. Subtracting it leaves an atomless singular measure. Taking the three cumulative masses on \((a,x]\) gives an absolutely continuous integral, an absolutely convergent series of steps, and a continuous singular function since the remaining measure has no atoms. Their sum is \(f(x)-f(a)\). Uniqueness of the measure decomposition and the forced sizes of the jumps give uniqueness after normalizing each part at \(a\).
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The function \(|x|\) on \([-1,1]\) decreases from one to zero then returns to one. Variation is two despite zero net change.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the variation of \(\sin x\) on \([0,2\pi]\).

\begin{hint}
Split at the extrema.
\end{hint}

\begin{solution}
The absolute increments between \(0,1,-1,0\) are 1, 2 and 1. Monotonicity on each piece gives total four.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rudin, *Principles of Mathematical Analysis*, 3rd ed., Chapter 6 on the Riemann–Stieltjes integral and functions of bounded variation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
