---
layout: note-detail
breadcrumb_child_label_en: "9. Hypothesis testing foundations"
breadcrumb_child_label_fr: "9. Fondements des tests d’hypothèses"
breadcrumb_child_label_zh: "9. 假设检验基础"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/empirical-likelihood-estimating-equations/"
note_next_url: "/notes/statistical-inference/likelihood-based-tests/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Calibrate randomization at a discrete testing threshold.
{: .note-learning-goal}

A test is a measurable decision rule between sets of probability laws. Its null calibration and alternative performance are different mathematical requirements. A reported \(p\)-value is valid only when an entire nested family of tests is calibrated, not merely because the observed number is small.

### Tests, size, and power

\begin{definition}\label{definition-tests-size-and-power}
Let \(\mathcal P_0\) and \(\mathcal P_1\) be disjoint sets of laws. A randomized test is an \(\mathcal A\)-measurable function
\[
\phi:\mathcal X\to[0,1].
\]
Given \(X=x\), it rejects with conditional probability \(\phi(x)\). Its power function is \(\beta_\phi(P)=P\phi\), its size is
\[
\|\phi\|_{\mathcal P_0}
=\sup_{P\in\mathcal P_0}P\phi,
\]
and it has level \(\alpha\) if this supremum is at most \(\alpha\).
\end{definition}

For a simple null \(P_0\) and alternative \(P_1\), type I and type II error probabilities are \(P_0\phi\) and \(P_1(1-\phi)\). For composite hypotheses, a single type I number is replaced by the supremum over all null laws, while power remains a function over alternatives.

\begin{definition}[consistency and unbiasedness]\label{definition-consistency-and-unbiasedness}
A sequence \(\phi_n\) is pointwise consistent against \(\mathcal P_1\) if \(P^n\phi_n\to1\) for each fixed \(P\in\mathcal P_1\). A level-\(\alpha\) test is unbiased if
\[
\inf_{P\in\mathcal P_1}P\phi
\ge\sup_{P\in\mathcal P_0}P\phi.
\]
Uniform consistency over \(\mathcal Q_n\subseteq\mathcal P_1\) requires
\[
\inf_{P\in\mathcal Q_n}P^n\phi_n\to1.
\]
\end{definition}

### Neyman-Pearson optimality

\begin{theorem}[Neyman-Pearson lemma]\label{theorem-neyman-pearson-lemma}
Let \(P_0,P_1\) be dominated by \(\mu\), with densities \(p_0,p_1\). Choose \(c\ge0\) and \(\gamma\in[0,1]\) so that
\[
\phi^\star
=1_{\{p_1>cp_0\}}+\gamma1_{\{p_1=cp_0\}}
\]
has \(P_0\phi^\star=\alpha\), whenever exact equality can be achieved. Then \(\phi^\star\) is most powerful among all tests \(\phi\) with \(P_0\phi\le\alpha\). Conversely, every most powerful test has this form up to null sets, apart from regions on which both densities vanish.
\end{theorem}

\begin{proof}\label{proof-1}
Pointwise,
\[
(\phi^\star-\phi)(p_1-cp_0)\ge0,
\]
because \(\phi^\star=1\) where the second factor is positive and \(\phi^\star=0\) where it is negative. Integrating,
\[
P_1(\phi^\star-\phi)
\ge cP_0(\phi^\star-\phi)\ge0.
\]
Hence \(\phi^\star\) has no smaller power. For the converse, if a most powerful test differs from the likelihood-ratio rule on a set where \(p_1-cp_0\ne0\), the first inequality is strict after exchanging rejection probability between lower- and higher-ratio regions while preserving size, contradicting optimality.
\end{proof}

\begin{example}[normal mean]\label{example-normal-mean}
For one observation \(X\sim N(\mu,\sigma^2)\), testing \(\mu=\mu_0\) against \(\mu=\mu_1>\mu_0\) gives
\[
\log\frac{p_{\mu_1}(X)}{p_{\mu_0}(X)}
=\frac{\mu_1-\mu_0}{\sigma^2}X
-\frac{\mu_1^2-\mu_0^2}{2\sigma^2}.
\]
The likelihood ratio is increasing in \(X\), so the most powerful level-\(\alpha\) test rejects when \(X>\mu_0+\sigma z_{1-\alpha}\).
\end{example}

### Critical functions and randomization

Randomization is required for exact size in discrete models. If \(T\) has a discrete null law and \(c\) satisfies
\[
P_0(T>c)\le\alpha\le P_0(T\ge c),
\]
then
\[
\phi=1_{\{T>c\}}+\gamma1_{\{T=c\}},
\qquad
\gamma=\frac{\alpha-P_0(T>c)}{P_0(T=c)}
\]
has exact level \(\alpha\). Without randomization, the attainable size is usually below \(\alpha\), producing a conservative test.

### Valid p-values

\begin{definition}\label{definition-valid-p-values}
A measurable \(p:\mathcal X\to[0,1]\) is a valid \(p\)-value for \(\mathcal P_0\) if
\[
\sup_{P\in\mathcal P_0}P\{p(X)\le u\}\le u
\qquad\text{for every }u\in[0,1].
\]
It is exact under \(P\) if \(p(X)\sim U[0,1]\) under \(P\).
\end{definition}

\begin{proposition}[Equivalence of p-values and nested tests]\label{proposition-equivalence-of-p-values-and-nested-tests}
If \(p\) is valid, then
\[
\phi_\alpha=1_{\{p\le\alpha\}}
\]
is level \(\alpha\) and the rejection regions are nested. Conversely, if \(\{R_\alpha\}_{\alpha\in[0,1]}\) is increasing in \(\alpha\), measurable, right-continuous, and satisfies \(\sup_{P\in\mathcal P_0}P(R_\alpha)\le\alpha\), then
\[
p(x)=\inf\{\alpha:x\in R_\alpha\}
\]
is valid.
\end{proposition}

\begin{proof}\label{proof-2}
The forward direction is the defining inequality at \(u=\alpha\). For the converse, right-continuity gives \(\{p\le u\}=R_u\) up to boundary conventions. Therefore
\[
\sup_{P\in\mathcal P_0}P(p\le u)
=\sup_{P\in\mathcal P_0}P(R_u)\le u.
\]
\end{proof}

\begin{proposition}[Tail-probability construction]\label{proposition-tail-probability-construction}
If large values of \(T\) are unfavorable to the null and \(F_P(t)=P(T\le t)\), then
\[
p(X)=\sup_{P\in\mathcal P_0}P\{T\ge T(X)\}
\]
is valid when the tail is computed with the appropriate discrete randomization or conservatively with \(\ge\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-tail-probability-construction}
Fix any null \(P\). For \(U\) independent uniform the randomized upper tail \(P(T'>T\mid T)+U P(T'=T\mid T)\), using an independent copy \(T'\), is uniform by the randomized distribution transform. Indeed splitting the mass at any upper quantile fills exactly the interval of tail probabilities skipped by its jump. The inclusive tail dominates this variable and the supremum dominates the inclusive tail for \(P\). Thus the event that the supremum is at most \(\alpha\) has probability at most \(\alpha\). This assumes measurability of the reported value.
\end{proof}

A \(p\)-value is not \(P(H_0\mid X)\), is not the probability that the result arose “by chance,” and does not quantify effect size. It records how extreme the chosen statistic is under a specified null calibration.

### Local alternatives and detection

Fixed alternatives often make consistent tests have power tending to one, so first-order comparisons become trivial. Local alternatives \(\theta_n=\theta_0+h/\sqrt n\) retain nondegenerate power. If a standardized statistic satisfies
\[
T_n\rightsquigarrow N(0,1)\quad\text{under }\theta_0,
\qquad
T_n\rightsquigarrow N(\delta(h),1)
\quad\text{under }\theta_n,
\]
then the one-sided level-\(\alpha\) test has limiting power
\[
1-\Phi\{z_{1-\alpha}-\delta(h)\}.
\]
The shift \(\delta(h)\) exposes which directions are detectable at the parametric rate.

### Tests as dual objects

Because \(0\le\phi\le1\), tests lie in \(L^\infty\), while probability laws or signed differences of laws act on them by the pairing \(P\phi\). This functional-analytic viewpoint makes randomization convex and turns comparison of experiments into comparison of attainable risk sets; it is developed in <a href="{{ '/notes/statistical-decision-theory/tests-decision-functions-dual-pairings/' | relative_url }}">tests, decision functions, and dual pairings</a>.

### A worked application {#worked-application}

Exact size requires a random decision at the boundary here. A nonrandom upper-tail rule cannot attain every prescribed size.

\begin{workedexample}\label{worked-application-case}
For \(X\sim\mathrm{Bin}(3,1/2)\) under the null, rejecting at 3 uses size \(1/8\). To reach \(1/4\), reject with probability \((1/8)/(3/8)=1/3\) at 2.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute power at \(p=3/4\).

\begin{hint}
Weight each rejection probability by its alternative mass.
\end{hint}

\begin{solution}
The two contributions are \(27/64\) and \((1/3)(27/64)\). The sum is \(36/64=9/16\). Rejecting only at 3 loses \(9/64\) power.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Casella and Berger (2002), *Statistical Inference*, 2nd ed., Chapter 8 on testing hypotheses.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
