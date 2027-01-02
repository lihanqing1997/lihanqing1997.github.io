---
layout: note-detail
breadcrumb_child_label_en: "2. Decision problems, rules, and risks"
breadcrumb_child_label_fr: "2. Problèmes de décision, règles et risques"
breadcrumb_child_label_zh: "2. 决策问题、规则与风险"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/overview-and-roadmap/"
note_next_url: "/notes/statistical-decision-theory/tests-decision-functions-dual-pairings/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Compare rules by their statewise risk vectors.
{: .note-learning-goal}

A decision rule maps data into consequences. Decision theory keeps the observation model, action space, and loss separate, because the same experiment may support estimation, testing, prediction, classification, or confidence procedures. The risk integrates data randomness and any deliberate randomization in the action.

### Measurable decision rules

\begin{definition}\label{definition-measurable-decision-rules}
A statistical decision problem consists of:

1. a parameter set \(\Theta\);
2. an experiment     \(\mathcal E=(\mathcal X,\mathcal A_{\mathcal X},\{P_\theta\})\);
3. an action space \((\mathbb A,\mathcal A_{\mathbb A})\);
4. a jointly measurable loss \(L:\Theta\times\mathbb A\to[0,\infty]\).

A randomized rule is a Markov kernel
\(\delta(x,\mathrm{d}a)\) from \(\mathcal X\) to \(\mathbb A\). Its risk is
\[
R(\theta,\delta)
=
\int_{\mathcal X}\int_{\mathbb A}
L(\theta,a)\delta(x,\mathrm{d}a)P_\theta(\mathrm{d}x).
\]
\end{definition}

Standard Borel observation and action spaces ensure that conditional distributions and kernel compositions behave well. A nonrandomized measurable map \(d:\mathcal X\to\mathbb A\) corresponds to the degenerate kernel \(\delta(x,\cdot)=\delta_{d(x)}\).

### Examples of actions and losses

\begin{example}[point estimation]\label{example-point-estimation}
For
\(\mathbb A=\Theta\subset\mathbb R^p\) and quadratic loss
\[
L(\theta,a)=\|a-\theta\|_2^2,
\]
the risk is mean squared error. With a positive semidefinite matrix \(W(\theta)\), the local quadratic loss
\[
L(\theta,a)=(a-\theta)^\top W(\theta)(a-\theta)
\]
permits parameter-dependent geometry.
\end{example}

\begin{example}[testing]\label{example-testing}
For
\(H_0:\theta\in\Theta_0\) against \(H_1:\theta\in\Theta_1\), take
\(\mathbb A=\{0,1\}\), where \(1\) denotes rejection, and
\[
L(\theta,a)
=
c_0\,1_{\Theta_0}(\theta)a
+c_1\,1_{\Theta_1}(\theta)(1-a).
\]
The two pieces of risk are weighted type-I and type-II error probabilities.
\end{example}

\begin{example}[confidence set]\label{example-confidence-set}
Let an action be a measurable subset \(C\subset\Theta\). A loss can trade noncoverage against size:
\[
L(\theta,C)=
1\{\theta\notin C\}+\lambda\,\nu(C),
\]
where \(\nu\) is a volume or complexity measure. Thus confidence procedures also fit decision theory, although coverage constraints are often imposed directly rather than scalarized by one \(\lambda\).
\end{example}

### Convexification by randomization

\begin{proposition}\label{proposition-convexification-by-randomization}
If \(\delta_0,\delta_1\) are decision rules and \(0\leq\lambda\leq1\), the kernel
\[
\delta_\lambda
=\lambda\delta_1+(1-\lambda)\delta_0
\]
is a decision rule with
\[
R(\theta,\delta_\lambda)
=
\lambda R(\theta,\delta_1)
+(1-\lambda)R(\theta,\delta_0)
\]
for every \(\theta\).
\end{proposition}

\begin{proof}\label{proof-1}
A convex combination of probability kernels is again a probability kernel, and measurability is preserved. Linearity of integration gives
\[
\begin{aligned}
R(\theta,\delta_\lambda)
&=\int P_\theta(\mathrm{d}x)\int L(\theta,a)
\{\lambda\delta_1+(1-\lambda)\delta_0\}(x,\mathrm{d}a)\\
&=\lambda R(\theta,\delta_1)
+(1-\lambda)R(\theta,\delta_0).
\end{aligned}
\]
\(\square\)
\end{proof}

This mixture may be implemented by drawing one independent Bernoulli variable before seeing the data. More general randomized rules permit the action distribution to depend on \(x\). For convex losses and convex action spaces, conditional Jensen often shows that randomization is unnecessary for estimation, but it remains essential for exact tests and for convex-analytic closure.

### Dominance and admissibility

\begin{definition}\label{definition-dominance-and-admissibility}
A rule \(\delta_1\) dominates \(\delta_0\) if
\[
R(\theta,\delta_1)\leq R(\theta,\delta_0)
\quad\text{for every }\theta,
\]
with strict inequality for at least one \(\theta\). A rule is admissible if it is not dominated.
\end{definition}

Admissibility is a Pareto property of the full risk function. It does not assert that the risk is small, only that no other rule is uniformly no worse and somewhere better. Two admissible rules may cross substantially.

### Bayes, minimax, and constrained values

\begin{definition}\label{definition-bayes-minimax-and-constrained-values}
For a prior \(\Pi\), the Bayes value is
\[
r_\Pi^*=\inf_\delta\int R(\theta,\delta)\Pi(\mathrm{d}\theta).
\]
The minimax value is
\[
r^*=\inf_\delta\sup_{\theta\in\Theta}R(\theta,\delta).
\]
A constrained value, for example in testing, is
\[
\inf_{\delta:\,\sup_{\theta\in\Theta_0}R_0(\theta,\delta)\leq\alpha}
\sup_{\theta\in\Theta_1}R_1(\theta,\delta).
\]
\end{definition}

These are different scalarizations of one risk set. A prior uses a positive linear functional; minimax uses the support function in the direction of the constant vector; admissibility retains the full coordinatewise partial order.

### Posterior minimization

\begin{theorem}[Bayes rule by posterior loss]\label{theorem-bayes-rule-by-posterior-loss}
Suppose a prior \(\Pi\) and regular conditional posterior \(\Pi(\mathrm{d}\theta\mid x)\) exist. If a measurable action \(a_\Pi(x)\) minimizes
\[
\rho_\Pi(a\mid x)
=
\int L(\theta,a)\Pi(\mathrm{d}\theta\mid x)
\]
for almost every prior-predictive \(x\), then \(a_\Pi\) is a Bayes rule.
\end{theorem}

\begin{proof}\label{proof-2}
Under the joint law
\(\Pi(\mathrm{d}\theta)P_\theta(\mathrm{d}x)\), iterated expectation gives
\[
r(\Pi,\delta)
=
\int\left[
\int_{\mathbb A}\rho_\Pi(a\mid x)\delta(x,\mathrm{d}a)
\right]m_\Pi(\mathrm{d}x),
\]
where \(m_\Pi\) is the prior predictive law. Pointwise minimization of the bracketed posterior expected loss minimizes its integral. \(\square\)
\end{proof}

\begin{corollary}\label{corollary-posterior-minimization}
Under squared-error loss, the posterior mean is Bayes; under absolute-error loss, any posterior median is Bayes; under \(0\)-\(1\) loss on a discrete parameter space, a posterior mode is Bayes.
\end{corollary}

\begin{proof}\label{proof-of-corollary-posterior-minimization}
Assume finite posterior second moment for the square and finite first moment for the absolute loss. Expanding about the conditional mean gives posterior variance plus squared distance from that mean. For absolute loss the one-sided derivatives are \(2F(a-)-1\) and \(2F(a)-1\) by dominated convergence of the bounded difference quotients. Zero lies between these exactly at a median. Under zero-one loss the conditional risk is one minus the mass at the selected point, minimized by a mode. Integrate these conditional minima over the predictive law.
\end{proof}

Decision theory therefore distinguishes three sources of uncertainty cleanly: the sampling law \(P_\theta\), deliberate randomization in \(\delta\), and Bayesian averaging over \(\Pi\). Risk is frequentist even for a Bayes rule; it remains a function of the fixed true parameter.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For risks \((0,4)\) and \((2,1)\) with first-state mass 0.8 the averages are 0.8 and 1.8. The first wins despite worse maximum risk.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Locate the prior at which preference changes.

\begin{hint}
Equate the two averages.
\end{hint}

\begin{solution}
Solve \(4(1-p)=2p+1-p\). Thus \(p=3/5\). Above it the first rule has lower average risk.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Berger (1985), *Statistical Decision Theory and Bayesian Analysis*, 2nd ed., Chapter 1 on loss, rules and risk.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
