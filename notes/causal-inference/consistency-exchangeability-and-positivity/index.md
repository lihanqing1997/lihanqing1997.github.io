---
layout: note-detail
breadcrumb_child_label_en: "2. Consistency, exchangeability, and positivity"
breadcrumb_child_label_fr: "2. Consistance, échangeabilité et positivité"
breadcrumb_child_label_zh: "2. 一致性、可交换性与正性"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/potential-outcomes/"
note_next_url: "/notes/causal-inference/average-treatment-effects/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Check overlap before adjustment.
{: .note-learning-goal}

Identification of causal effects from observational data rests on three logically distinct conditions: observed outcomes correspond to the specified intervention, treatment groups are exchangeable after adjustment, and every relevant covariate stratum contains the treatment alternatives being compared.

### Conditional exchangeability

\begin{definition}\label{definition-conditional-exchangeability}
Conditional exchangeability for binary treatment is
\[
\{Y(0),Y(1)\}\perp\!\!\!\perp A\mid X.
\]
Mean exchangeability, sufficient for the ATE mean, is the weaker condition
\[
\mathbb E\{Y(a)\mid A,X\}=
\mathbb E\{Y(a)\mid X\},\qquad a=0,1.
\]
\end{definition}

Exchangeability is not a testable independence in the observed law because one potential outcome is missing for every unit. Subject-matter knowledge, design, negative controls, and sensitivity analysis are needed to defend or probe it.

### Positivity and overlap

\begin{definition}\label{definition-positivity-and-overlap}
Positivity requires
\[
0<e(X)<1\quad\text{almost surely on the target population},
\qquad e(x)=P(A=1\mid X=x).
\]
Strong overlap assumes \(\varepsilon\le e(X)\le1-\varepsilon\) for some
\(\varepsilon>0\).
\end{definition}

Structural nonpositivity occurs when treatment is impossible in part of the target population. Practical nonpositivity occurs when estimated probabilities are extremely close to zero or one in finite samples. The former changes what is identifiable; the latter creates large variance and extrapolation.

### The adjustment formula

\begin{theorem}\label{theorem-the-adjustment-formula}
Under consistency, conditional mean exchangeability, and positivity,
\[
\mathbb EY(a)=
\mathbb E\{\mathbb E(Y\mid A=a,X)\}.
\]
Consequently,
\[
\operatorname{ATE}
=\mathbb E\{m_1(X)-m_0(X)\},
\qquad
m_a(x)=\mathbb E(Y\mid A=a,X=x).
\]
\end{theorem}

\begin{proof}
By iterated expectation,
\[
\mathbb EY(a)=\mathbb E[\mathbb E\{Y(a)\mid X\}].
\]
Mean exchangeability replaces the inner mean by
\(\mathbb E\{Y(a)\mid A=a,X\}\). Positivity makes this observed conditional mean well defined on the target support, and consistency replaces \(Y(a)\) with \(Y\).
\end{proof}

### Inverse-probability representation

\begin{theorem}\label{theorem-inverse-probability-representation}
Under the same assumptions,
\[
\mathbb EY(1)=\mathbb E\left\{\frac{AY}{e(X)}\right\},
\qquad
\mathbb EY(0)=\mathbb E\left\{\frac{(1-A)Y}{1-e(X)}\right\}.
\]
\end{theorem}

\begin{proof}
Condition on \(X\):
\[
\mathbb E\left(\frac{AY}{e(X)}\middle|X\right)
=\frac{P(A=1\mid X)}{e(X)}
\mathbb E(Y\mid A=1,X)=m_1(X).
\]
Integrate and use the adjustment theorem. The control identity is identical.
\end{proof}

### Why positivity is an identification condition

\begin{example}[Counterexample]\label{example-counterexample}
Suppose
\(A=X\) with \(X\in\{0,1\}\). Then no controls are observed at \(X=1\) and no treated units at \(X=0\). The observed law identifies
\(m_1(1)\) and \(m_0(0)\), but not \(m_0(1)\) or \(m_1(0)\). Even if conditional exchangeability is asserted, the ATE over both covariate strata remains unidentified without extrapolation restrictions.
\end{example}

### Minimal sufficient adjustment sets

\begin{proposition}\label{proposition-minimal-sufficient-adjustment-sets}
If
\(\{Y(0),Y(1)\}\perp\!\!\!\perp A\mid X\) and a statistic \(b(X)\) satisfies
\(A\perp\!\!\!\perp X\mid b(X)\), then
\[
\{Y(0),Y(1)\}\perp\!\!\!\perp A\mid b(X).
\]
\end{proposition}

\begin{proof}
For any potential-outcome event \(B\),
\[
P\{Y(a)\in B\mid A,b(X)\}
=\int P\{Y(a)\in B\mid A,X\}\,
P(\mathrm{d}X\mid A,b(X)).
\]
Exchangeability removes \(A\) from the first factor; the balancing property removes it from the second. The resulting integral depends only on \(b(X)\).
\end{proof}

### Conditioning on the wrong variables

\begin{example}[Collider bias]\label{example-collider-bias}
Let
\(A\) and \(Y\) be independent causes of \(C\). Marginally \(A\perp Y\), but conditioning on \(C\) generally associates them. Thus “adjust for every observed variable” is not a valid strategy. Variables affected by treatment can also block part of the causal effect or induce selection bias.
\end{example}

### Consistency as intervention semantics

When treatment has multiple versions, write \(Y(a,v)\). The coarse statement \(Y=Y(a)\) when \(A=a\) assumes either that versions have identical effects or that their distribution is part of the intervention definition. Similarly, measurement error in \(A\) can break consistency even when treatment assignment itself is unconfounded.

### Diagnostics do not verify exchangeability

Overlap plots and covariate balance diagnose the observed treatment mechanism. They can reveal practical positivity failure or failure of a weighting procedure to balance measured covariates. They cannot establish balance of unmeasured confounders. A defensible analysis states the measured adjustment set, the causal rationale for it, the target population on which positivity is plausible, and a sensitivity analysis for residual confounding.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Two strata have propensities 0.3 and one. Controls are never observed in the second stratum, so its control mean cannot be estimated directly.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can random assignment within the first stratum solve the second-stratum problem?

\begin{hint}
Identify the missing comparison.
\end{hint}

\begin{solution}
No. Even perfect randomization in the first stratum leaves the second control distribution unrestricted unless an additional extrapolation assumption links them.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hernán and Robins, *Causal Inference: What If*, Chapters 1–3 on counterfactuals, randomized experiments and observational studies.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
