---
layout: note-detail
breadcrumb_child_label_en: "6. Domination, admissibility, and complete classes"
breadcrumb_child_label_fr: "6. Domination, admissibilité et classes complètes"
breadcrumb_child_label_zh: "6. 支配、可容许性与完全类"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/risk-bayes-and-minimax/"
note_next_url: "/notes/statistical-decision-theory/sufficiency-and-reduction/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Test dominance before comparing Bayes risks.
{: .note-learning-goal}

Admissibility excludes uniform improvement but does not select one procedure among crossing risk functions. Complete-class theory turns this weak order into a useful reduction: under regularity, every admissible procedure is Bayes, generalized Bayes, or a limit of Bayes procedures.

### Domination and essential completeness

\begin{definition}\label{definition-domination-and-essential-completeness}
A rule \(\delta_1\) dominates \(\delta_0\) if
\[
R(\theta,\delta_1)\leq R(\theta,\delta_0)
\quad\text{for all }\theta,
\]
with strict inequality for some \(\theta\). A rule is admissible if no rule dominates it.

A class \(\mathcal C\) is *complete* if every rule outside \(\mathcal C\) is dominated by a rule in \(\mathcal C\). It is *essentially complete* if every rule outside \(\mathcal C\) is weakly dominated:
\[
R(\theta,\delta_C)\leq R(\theta,\delta)
\quad\text{for every }\theta
\]
for some \(\delta_C\in\mathcal C\), without requiring strict inequality.
\end{definition}

Every complete class contains all admissible rules up to risk equivalence. Essential completeness is often the natural conclusion when distinct rules have identical risk functions.

### Proper Bayes rules are admissible under full support

\begin{theorem}\label{theorem-proper-bayes-rules-are-admissible-under-full-support}
Let \(\Theta\) be a topological space, let \(\Pi\) assign positive mass to every nonempty open set, and suppose \(R(\theta,\delta)\) is continuous in \(\theta\) for every rule under comparison. Then every Bayes rule \(\delta_\Pi\) with finite Bayes risk is admissible.
\end{theorem}

\begin{proof}
Suppose \(\delta\) dominates \(\delta_\Pi\). Then
\[
D(\theta)=R(\theta,\delta_\Pi)-R(\theta,\delta)
\]
is continuous, nonnegative everywhere, and positive at some \(\theta_0\). Hence \(D\geq c>0\) on a nonempty neighborhood \(U\) of \(\theta_0\). Full support gives \(\Pi(U)>0\), so
\[
r(\Pi,\delta_\Pi)-r(\Pi,\delta)
=\int D(\theta)\Pi(\mathrm{d}\theta)
\geq c\Pi(U)>0.
\]
This contradicts Bayes optimality of \(\delta_\Pi\). \(\square\)
\end{proof}

Full support and continuity convert strict improvement at one parameter into positive prior-average improvement. Without either condition, a Bayes rule can be inadmissible at parameter values ignored by the prior.

\begin{example}\label{example-proper-bayes-rules-are-admissible-under-full-support}
If a prior is concentrated at one point \(\theta_0\), any rule minimizing risk at \(\theta_0\) is Bayes, regardless of its behavior elsewhere. Bayes optimality for a thin prior therefore carries no general admissibility guarantee.
\end{example}

### Finite complete-class theorem

\begin{theorem}\label{theorem-finite-complete-class-theorem}
Let \(\Theta\) be finite and assume the closed upper risk set
\[
\mathcal S
=
\overline{\{r(\delta):\delta\in\mathcal D\}+\mathbb R_+^{|\Theta|}}
\]
is closed. Then the class of Bayes rules is essentially complete. Every admissible risk vector is Bayes for at least one prior.
\end{theorem}

\begin{proof}
For an admissible risk vector \(r_0\), the separation argument of the preceding chapter produces a nonzero
\(\pi\geq0\) such that
\[
\pi^\top r_0=\inf_{r\in\mathcal S}\pi^\top r.
\]
Normalize \(\pi\) to a prior. Thus \(r_0\) is Bayes. For an arbitrary rule, either its risk is minimal and therefore Bayes, or a minimal vector in the lower section of the closed upper set weakly dominates it. This proves essential completeness. \(\square\)
\end{proof}

### Generalized Bayes rules

\begin{definition}\label{definition-generalized-bayes-rules}
Let \(\nu\) be a \(\sigma\)-finite, possibly improper measure on \(\Theta\). If the formal posterior expected loss
\[
a\mapsto
\int_\Theta L(\theta,a)p_\theta(x)\nu(\mathrm{d}\theta)
\]
is well defined and minimized by \(\delta_\nu(x)\), then \(\delta_\nu\) is a generalized Bayes rule.
\end{definition}

An improper prior does not define a Bayes risk, so the proper-prior admissibility proof cannot be used. A generalized Bayes rule may be admissible or inadmissible. Admissibility must be established by approximation or a recurrence argument.

\begin{example}[location]\label{example-location}
For
\(X\sim N(\theta,\sigma^2)\), \(\theta\in\mathbb R\), squared loss, the Lebesgue prior gives the generalized Bayes estimator \(\delta(X)=X\). Diffuse normal priors approximate it and prove minimaxity. Its admissibility in one dimension requires an additional argument; diffuse-prior minimaxity alone does not prove admissibility.
\end{example}

### Blyth's method

\begin{theorem}[Blyth criterion]\label{theorem-blyth-criterion}
Let \(\delta_0\) have continuous finite risk. Suppose there are finite prior measures \(\nu_n\) and Bayes rules \(\delta_n\) such that for every nonempty open \(U\subset\Theta\),
\[
\liminf_n\nu_n(U)>0,
\]
and
\[
r(\nu_n,\delta_0)-r(\nu_n,\delta_n)\longrightarrow0.
\]
Then \(\delta_0\) is admissible.
\end{theorem}

\begin{proof}
If \(\delta\) dominated \(\delta_0\), continuity would yield an open \(U\), \(c>0\), with
\[
R(\theta,\delta_0)-R(\theta,\delta)\geq c
\quad(\theta\in U).
\]
Hence
\[
r(\nu_n,\delta_0)-r(\nu_n,\delta)
\geq c\nu_n(U),
\]
whose liminf is positive. But Bayes optimality of \(\delta_n\) gives
\[
r(\nu_n,\delta_0)-r(\nu_n,\delta)
\leq r(\nu_n,\delta_0)-r(\nu_n,\delta_n)\to0,
\]
a contradiction. \(\square\)
\end{proof}

### Why limits of Bayes rules appear

On noncompact parameter spaces a least favorable or supporting prior may escape to infinity. On infinite action spaces the risk set may fail to be closed before compactification. Complete-class theorems therefore often identify admissible procedures with limits of proper Bayes rules rather than proper Bayes rules themselves. The topology is chosen on risks or kernels so that lower semicontinuity of loss survives passage to the limit.

### Admissibility is dimension sensitive

In multivariate normal mean estimation under squared loss, the usual estimator \(X\) remains minimax in every dimension because its risk is constant, but it becomes inadmissible for dimension at least three: James–Stein shrinkage improves it everywhere. This shows why minimaxity, Bayes optimality, and admissibility must be kept logically separate. The invariance and shrinkage chapter proves the risk comparison.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Risk vector \((1,2)\) dominates \((1,3)\) but both minimize among this pair for prior \((1,0)\). The prior ignores the strict improvement.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can a dominated rule minimize for a positive prior on every state in a finite problem?

\begin{hint}
Average the strict improvement.
\end{hint}

\begin{solution}
Every difference in the favorable direction is nonnegative, and one is positive with positive weight. The average improvement is strictly positive, excluding a dominated minimizer.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Berger (1985), *Statistical Decision Theory and Bayesian Analysis*, 2nd ed., Chapter 8 on complete classes.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
