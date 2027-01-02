---
layout: note-detail
breadcrumb_child_label_en: "4. Risk sets and convex geometry"
breadcrumb_child_label_fr: "4. Ensembles de risque et géométrie convexe"
breadcrumb_child_label_zh: "4. 风险集合与凸几何"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/tests-decision-functions-dual-pairings/"
note_next_url: "/notes/statistical-decision-theory/risk-bayes-and-minimax/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Locate the effect of convexification.
{: .note-learning-goal}

For finitely many parameter values, every procedure becomes a point in Euclidean risk space. Randomization convexifies the attainable set, the positive orthant encodes domination, and priors are normals of supporting hyperplanes. This finite geometry is the clearest model for the functional-analytic complete-class theory used on general parameter spaces.

### The attainable and upper risk sets

\begin{definition}\label{definition-the-attainable-and-upper-risk-sets}
For
\(\Theta=\{\theta_1,\ldots,\theta_m\}\), the risk vector of \(\delta\) is
\[
r(\delta)
=
(R(\theta_1,\delta),\ldots,R(\theta_m,\delta))^\top.
\]
The attainable risk set and its upper closure are
\[
\mathcal R=\{r(\delta):\delta\in\mathcal D\},
\qquad
\mathcal S=\mathcal R+\mathbb R_+^m.
\]
\end{definition}

\begin{proposition}\label{proposition-the-attainable-and-upper-risk-sets}
If randomized rules are allowed, \(\mathcal R\) and \(\mathcal S\) are convex. A rule is admissible exactly when its risk vector is a minimal element of \(\mathcal S\) under coordinatewise order.
\end{proposition}

\begin{proof}\label{proof-1}
Mixtures of rules produce convex combinations of risk vectors. Adding the convex cone \(\mathbb R_+^m\) preserves convexity. A vector \(r\in\mathcal R\) is dominated exactly when another \(s\in\mathcal R\) satisfies \(s\leq r\) coordinatewise with \(s\ne r\), equivalently when \(r\) is not minimal in \(\mathcal S\). \(\square\)
\end{proof}

### Priors as supporting normals

\begin{proposition}\label{proposition-priors-as-supporting-normals}
A prior
\(\pi=(\pi_1,\ldots,\pi_m)^\top\in\Delta_{m-1}\) defines the Bayes risk
\[
r(\pi,\delta)=\pi^\top r(\delta).
\]
A rule is Bayes for \(\pi\) if and only if its risk vector lies in the exposed face
\[
\arg\min_{r\in\mathcal R}\pi^\top r.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-priors-as-supporting-normals}
Averaging the coordinate risks with their prior masses gives the inner product. If a rule is Bayes no attainable vector can have a smaller inner product. Conversely any attainable minimizer gives a rule whose prior risk is no greater than that of any competitor. The supporting hyperplane at the minimum cuts out precisely this face when the minimum is attained.
\end{proof}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

Every prior has nonnegative coordinates because increasing any risk cannot improve a Bayes criterion. A prior with zero mass on some parameter may expose a vertical or horizontal face and need not protect admissibility at the ignored coordinates.

### Supporting admissible points

\begin{theorem}[finite complete-class geometry]\label{theorem-finite-complete-class-geometry}
Assume the upper risk set \(\mathcal S\subset\mathbb R^m\) is closed and convex. If \(r_0\in\mathcal R\) is admissible, then there exists a nonzero vector
\(\pi\in\mathbb R_+^m\) such that
\[
\pi^\top r_0=\inf_{r\in\mathcal S}\pi^\top r.
\]
After normalization, \(\pi\) is a prior and any rule with risk \(r_0\) is Bayes for \(\pi\).
\end{theorem}

\begin{proof}\label{proof-2}
Admissibility implies
\[
\mathcal S\cap
\{r:r_j<r_{0j}\text{ for every }j\}
=\varnothing.
\]
The second set is open and convex. The separating-hyperplane theorem gives a nonzero \(\pi\) and \(c\) such that
\[
\pi^\top r\geq c\geq\pi^\top s
\]
for \(r\in\mathcal S\) and all \(s<r_0\). Letting \(s\uparrow r_0\) gives
\(c=\pi^\top r_0\). Because \(\mathcal S\) is closed upward, any negative coordinate of \(\pi\) would make
\(\inf_{r\in\mathcal S}\pi^\top r=-\infty\); hence \(\pi\geq0\). Normalize its coordinates to sum to one. \(\square\)
\end{proof}

The theorem may produce zero prior weights. Additional conditions, such as strict admissibility or continuity arguments, are needed to obtain a full-support prior. Conversely, every unique Bayes rule for a full-support prior is admissible.

### The minimax diagonal

Let \(\mathbf1=(1,\ldots,1)^\top\). The minimax value is the smallest \(c\) such that the cube
\[
(-\infty,c]^m
\]
intersects \(\mathcal R\), or equivalently the first point at which the diagonal \(c\mathbf1\) enters the upper risk set. A constant-risk rule lies directly on this diagonal. If a supporting prior touches \(\mathcal S\) at the same point, it supplies the matching Bayes lower bound.

\begin{proposition}[equalizer certificate]\label{proposition-equalizer-certificate}
Suppose \(\delta^*\) is Bayes for a prior \(\pi^*\) and
\[
R(\theta_j,\delta^*)=c
\quad\text{for every }j\text{ with }\pi_j^*>0,
\qquad
R(\theta_j,\delta^*)\leq c
\quad\text{otherwise}.
\]
Then \(\delta^*\) is minimax, \(\pi^*\) is least favorable, and both values equal \(c\).
\end{proposition}

\begin{proof}\label{proof-3}
Since \(\delta^*\) is Bayes,
\[
\inf_\delta\pi^{*\top}r(\delta)
=\pi^{*\top}r(\delta^*)=c.
\]
For every rule \(\delta\),
\[
\sup_jR(\theta_j,\delta)
\geq\pi^{*\top}r(\delta)\geq c.
\]
On the other hand \(\sup_jR(\theta_j,\delta^*)\leq c\). The lower and upper bounds coincide. \(\square\)
\end{proof}

### Closure and limits of procedures

The closedness assumption is not automatic on infinite observation or action spaces. A sequence of rules can have convergent risk vectors without a rule realizing the limit. One therefore works with the closure of the risk set, compactifies the action space, or uses randomized limits. This technical point is exactly why complete-class theorems require topological hypotheses and why Le Cam formulates many results through finite decision problems and closures of attainable risks.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Rules with risks \((1,5)\) and \((4,2)\) mixed equally give \((2.5,3.5)\), lowering the larger pure-rule maximum from 5.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Minimize worst risk on the segment.

\begin{hint}
Find where the coordinates cross.
\end{hint}

\begin{solution}
At weight \(w\) on the first rule the risks are \(4-3w,2+3w\). The maximum decreases until \(w=1/3\) and increases thereafter. Its minimum is 3.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Berger (1985), *Statistical Decision Theory and Bayesian Analysis*, 2nd ed., Chapter 1 on loss, rules and risk.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
