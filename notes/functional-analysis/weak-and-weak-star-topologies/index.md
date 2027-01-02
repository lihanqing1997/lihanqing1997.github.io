---
layout: note-detail
breadcrumb_child_label_en: "11. Weak and weak-star topologies"
breadcrumb_child_label_fr: "11. Topologies faible et faible-étoile"
breadcrumb_child_label_zh: "11. 弱拓扑与弱星拓扑"
note_back_url: "/notes/functional-analysis/"
note_prev_url: "/notes/functional-analysis/dual-spaces-and-annihilators/"
note_next_url: "/notes/functional-analysis/banach-alaoglu-theorem/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Distinguish weak-star from norm convergence.
{: .note-learning-goal}

Weak topologies deliberately forget norm distance and remember only scalar tests by continuous linear functionals. They are weaker but often more compact, which is why they appear throughout existence arguments.

### Weak topology

The weak topology is the topology of all continuous linear observations. It keeps precisely the information visible to the dual space.

\begin{definition}\label{definition-weak-topology}
The weak topology \(\sigma(X,X^*)\) on a normed space \(X\) is the coarsest topology for which every \(f\in X^*\) is continuous. A basic neighborhood of \(x_0\) has the form \(\{x:|f_i(x-x_0)|<\varepsilon,\ i=1,\ldots,n\}\).
\end{definition}

\begin{proposition}\label{proposition-weak-topology}
A net \(x_\alpha\) converges weakly to \(x\) iff \(f(x_\alpha)\to f(x)\) for every \(f\in X^*\).
\end{proposition}

\begin{proof}
If \(x_\alpha\to x\) in the weak topology, continuity of each \(f\) gives scalar convergence. Conversely, scalar convergence for every finite list \(f_1,\ldots,f_n\) eventually puts \(x_\alpha\) in every basic weak neighborhood of \(x\), which is exactly net convergence.
\end{proof}

### Weak-star topology

The weak-star topology is pointwise convergence on the predual. It is weaker than the dual norm topology and is designed for compactness.

\begin{definition}\label{definition-weak-star-topology}
The weak-star topology on \(X^*\) is \(\sigma(X^*,X)\), the coarsest topology making each evaluation \(f\mapsto f(x)\) continuous for \(x\in X\). Thus \(f_\alpha\to f\) weak-star iff \(f_\alpha(x)\to f(x)\) for every \(x\in X\).
\end{definition}

\begin{proposition}\label{proposition-weak-star-topology}
The weak-star topology on \(X^*\) is weaker than the weak topology \(\sigma(X^*,X^{**})\). They agree on \(X^*\) only in special situations, for instance when \(X\) is reflexive.
\end{proposition}

\begin{proof}
Every evaluation by \(x\in X\) is evaluation by \(J_Xx\in X^{**}\). The weak topology on \(X^*\) asks for continuity of all members of \(X^{**}\), while the weak-star topology asks only for those coming from \(J_X(X)\). Hence weak-star convergence imposes fewer scalar tests. If \(J_X\) is onto, the two families of tests coincide.
\end{proof}

### Boundedness of weakly convergent sequences

Weak convergence cannot see norm convergence, but it still implies norm boundedness. This is another uniform boundedness consequence.

\begin{theorem}\label{theorem-boundedness-of-weakly-convergent-sequences}
If \(X\) is Banach and \(x_n\to x\) weakly, then \(\sup_n\|x_n\|<\infty\).
\end{theorem}

\begin{proof}
View \(x_n\) as \(J_Xx_n\in X^{**}\). For each \(f\in X^*\), the scalar sequence \(J_Xx_n(f)=f(x_n)\) converges, hence is bounded. The uniform boundedness principle applied to the family \(\{J_Xx_n:n\ge1\}\subset\mathcal L(X^*,\mathbb F)\) gives \(\sup_n\|J_Xx_n\|<\infty\). Since \(J_X\) is an isometry, \(\sup_n\|x_n\|<\infty\).
\end{proof}

### Convex closed sets

Convexity makes weak closure and norm closure agree. Separation by continuous linear functionals is the reason.

\begin{theorem}\label{theorem-convex-closed-sets}
A convex subset \(C\) of a normed space \(X\) is weakly closed iff it is norm closed.
\end{theorem}

\begin{proof}
Weakly closed implies norm closed because the weak topology is weaker than the norm topology, so weakly closed sets are closed for the stronger norm topology. Conversely, if \(C\) is norm closed and convex and \(x_0\notin C\), Hahn-Banach separation gives \(f\in X^*\) and \(\alpha\) with \(f(c)\le\alpha<f(x_0)\). The weakly open half-space \(\{x:f(x)>\alpha\}\) contains \(x_0\) and misses \(C\). Thus the complement of \(C\) is weakly open.
\end{proof}

### Standard basis example

The standard basis example shows how weak convergence can be much weaker than norm convergence in infinite dimension.

\begin{example}\label{example-standard-basis-example}
For \(1<p<\infty\), the standard basis \(e_n\) in \(\ell^p\) converges weakly to \(0\). Indeed \((\ell^p)^*=\ell^q\) with \(1/p+1/q=1\), and for every \(a=(a_n)\in\ell^q\), \(a_n\to0\), so \(a(e_n)=a_n\to0\). But \(\|e_n\|_p=1\), so convergence is not in norm.
\end{example}

### Nets and sequential caution

Weak and weak-star compactness are not always sequential. Nets are the general language needed for compactness outside metrizable settings.

\begin{remark}\label{remark-nets-and-sequential-caution}
Weak topologies on infinite-dimensional spaces are typically not first countable. Compactness and closure statements are therefore naturally formulated with nets or filters. On bounded subsets of duals of separable spaces, Banach-Alaoglu often supplies metrizability, and sequences become sufficient there.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Point evaluations at \(1/n\) converge weak-star to evaluation at zero on \(C[0,1]\) by continuity.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute their norm distance from evaluation at zero.

\begin{hint}
Join opposite endpoint values by a line segment.
\end{hint}

\begin{solution}
A continuous function rising from \(-1\) at zero to one at \(1/n\) and then constant has norm one and realizes difference two. The triangle inequality gives the matching upper bound.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Brezis, *Functional Analysis, Sobolev Spaces and Partial Differential Equations*, Chapter 3 on weak topologies, compactness and reflexivity.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
