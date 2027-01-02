---
layout: note-detail
breadcrumb_child_label_en: "3. Bayes actions, loss, and credible decisions"
breadcrumb_child_label_fr: "3. Actions bayésiennes, perte et décisions crédibles"
breadcrumb_child_label_zh: "3. 贝叶斯行动、损失与可信决策"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/posterior-prediction-marginal-likelihood/"
note_next_url: "/notes/bayesian-statistics/conjugacy-hierarchical-models-and-computation/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Choose an action from posterior losses.
{: .note-learning-goal}

Bayesian inference becomes decision theory once a loss function is specified. The posterior distribution is then used through posterior risk, not only through point summaries.

### Posterior risk

A Bayes action minimizes the conditional expected loss after seeing the data.

\begin{definition}\label{definition-posterior-risk}
Let \(a\in\mathcal A\) be an action and \(L(\theta,a)\) a loss. The posterior risk is
\[
\rho(a\mid X)=\int_\Theta L(\theta,a)\,\Pi(\mathrm{d}\theta\mid X).
\]
A Bayes action is any measurable minimizer \(\delta(X)\in\arg\min_a\rho(a\mid X)\).
\end{definition}

\begin{theorem}\label{theorem-posterior-risk}
If a measurable posterior-risk minimizer exists, then it minimizes the global Bayes risk \(r(\delta)=\int R(\theta,\delta)\Pi(\mathrm{d}\theta)\).
\end{theorem}

\begin{proof}
By Fubini and the definition of posterior,
\[
r(\delta)=\mathbb E_\Pi L(\theta,\delta(X))
=\mathbb E_\Pi\{\rho(\delta(X)\mid X)\}.
\]
If \(\delta(X)\) minimizes the integrand for each \(X\), then the expectation is no larger than for any other decision rule.
\end{proof}

### Quadratic and absolute losses

Classical posterior summaries arise as Bayes actions for different losses.

\begin{proposition}\label{proposition-quadratic-and-absolute-losses}
Under squared-error loss \(L(\theta,a)=\|\theta-a\|^2\), the Bayes action is \(a=\mathbb E(\theta\mid X)\), whenever the posterior second moment is finite. Under one-dimensional absolute loss, any posterior median is a Bayes action.
\end{proposition}

\begin{proof}
For squared loss,
\[
\mathbb E\|\theta-a\|^2=\mathbb E\|\theta-\bar\theta\|^2+\|a-\bar\theta\|^2
\]
with \(\bar\theta=\mathbb E(\theta\mid X)\). For absolute loss, a subgradient of \(a\mapsto\mathbb E|\theta-a|\) is \(\Pi(\theta\le a\mid X)-\Pi(\theta\ge a\mid X)\), so zero belongs to the subgradient exactly at a median.
\end{proof}

### Credible decisions

Credible sets become decision procedures only after one states what loss or coverage target they are intended to serve.

\begin{definition}\label{definition-credible-decisions}
A \(1-\alpha\) credible set is a measurable set \(C(X)\) such that \(\Pi(C(X)\mid X)\ge 1-\alpha\). A highest posterior density set has the form \(\{\theta:p(\theta\mid X)\ge c_X\}\) when a posterior density exists.
\end{definition}

\begin{remark}\label{remark-credible-decisions}
Posterior credibility is a conditional probability statement under the Bayesian joint law. Frequentist coverage is a different repeated-sampling property and requires separate analysis.
\end{remark}

### Randomized actions

For convex losses, randomization is usually unnecessary; for nonconvex losses it can be part of the decision space.

\begin{proposition}\label{proposition-randomized-actions}
If \(L(\theta,a)\) is convex in \(a\), then replacing a randomized action by its conditional mean cannot increase posterior risk.
\end{proposition}

\begin{proof}
Condition on the data and on the posterior draw of \(\theta\). Jensen's inequality gives \(L(\theta,\mathbb E A)\le \mathbb E\{L(\theta,A)\}\). Integrating over the posterior proves the claim.
\end{proof}

### Existence of Bayes actions

\begin{theorem}\label{theorem-existence-of-bayes-actions}
Let the action space \(\mathcal A\) be compact, and suppose \(a\mapsto L(\theta,a)\) is lower semicontinuous for every \(\theta\) and bounded below by an integrable function. Then the posterior risk
\[
\rho_x(a)=\int L(\theta,a)\Pi(\mathrm{d}\theta\mid x)
\]
is lower semicontinuous and attains its minimum on \(\mathcal A\).
\end{theorem}

\begin{proof}
If \(a_n\to a\), Fatou's lemma gives
\[
\rho_x(a)
\le\liminf_n\rho_x(a_n),
\]
after subtracting the integrable lower bound. Thus \(\rho_x\) is lower semicontinuous. A lower semicontinuous function on a compact space attains its minimum.
\end{proof}

### Posterior quantiles under asymmetric loss

\begin{theorem}\label{theorem-posterior-quantiles-under-asymmetric-loss}
For \(0<\tau<1\), define check loss
\[
L_\tau(\theta,a)
=(\theta-a)\{\tau-1(\theta<a)\}.
\]
Every posterior \(\tau\)-quantile minimizes posterior expected loss.
\end{theorem}

\begin{proof}
The subdifferential of the posterior risk is
\[
\partial\rho_x(a)
=\big[
\Pi(\theta<a\mid x)-\tau,\,
\Pi(\theta\le a\mid x)-\tau
\big].
\]
Zero belongs to this interval exactly when
\[
\Pi(\theta<a\mid x)\le\tau\le
\Pi(\theta\le a\mid x),
\]
the defining condition for a posterior \(\tau\)-quantile.
\end{proof}

\begin{example}[inventory asymmetry]\label{example-inventory-asymmetry}
If underestimation costs \(c_u\) per unit and overestimation costs \(c_o\), then
\[
L(\theta,a)
=c_u(\theta-a)_+
+c_o(a-\theta)_+.
\]
The optimal action is the posterior quantile
\[
\tau=\frac{c_u}{c_u+c_o}.
\]
The posterior median is optimal only when the two costs are equal.
\end{example}

### Testing as a Bayesian action

\begin{proposition}\label{proposition-testing-as-a-bayesian-action}
For hypotheses
\(H_0:\theta\in\Theta_0\) and
\(H_1:\theta\in\Theta_1\), suppose rejecting \(H_0\) when it is true costs \(c_{10}\), while accepting \(H_0\) under \(H_1\) costs \(c_{01}\). The Bayes rule rejects exactly when
\[
\frac{\Pi(\Theta_1\mid x)}
{\Pi(\Theta_0\mid x)}
>\frac{c_{10}}{c_{01}}.
\]
\end{proposition}

\begin{proof}
The posterior risk of rejecting is
\(c_{10}\Pi(\Theta_0\mid x)\); that of accepting is
\(c_{01}\Pi(\Theta_1\mid x)\). Choose the smaller and rearrange.
\end{proof}

Posterior probability is therefore not itself a decision threshold. The threshold encodes losses. Reporting a posterior probability while concealing the implied cost ratio leaves the action rule incomplete.

### Bayes risk and frequentist risk

\begin{definition}\label{definition-bayes-risk-and-frequentist-risk}
For a decision rule \(\delta(X)\),
\[
R(\theta,\delta)
=E_\theta L\{\theta,\delta(X)\}
\]
is its frequentist risk, and
\[
r(\Pi,\delta)
=\int R(\theta,\delta)\Pi(\mathrm{d}\theta)
\]
is its Bayes risk.
\end{definition}

\begin{theorem}\label{theorem-bayes-risk-and-frequentist-risk}
A rule minimizing posterior risk for almost every \(x\) minimizes Bayes risk.
\end{theorem}

\begin{proof}
Fubini's theorem gives
\[
r(\Pi,\delta)
=\int
\left[
\int L\{\theta,\delta(x)\}
\Pi(\mathrm{d}\theta\mid x)
\right]m(\mathrm{d}x).
\]
Pointwise minimization of the bracket minimizes its integral.
\end{proof}

### Posterior regret

\begin{definition}\label{definition-posterior-regret}
If
\(a_x^\star\) is a Bayes action, the posterior regret of \(a\) is
\[
\operatorname{Reg}_x(a)
=\rho_x(a)-\rho_x(a_x^\star)\ge0.
\]
\end{definition}

\begin{proposition}\label{proposition-posterior-regret}
Under squared loss,
\[
\operatorname{Reg}_x(a)
=\{a-E(\theta\mid x)\}^2.
\]
\end{proposition}

\begin{proof}
The bias-variance identity gives
\[
E\{(\theta-a)^2\mid x\}
=\operatorname{Var}(\theta\mid x)
+\{a-E(\theta\mid x)\}^2.
\]
Subtract the minimum posterior risk, which is the posterior variance.
\end{proof}

Decision-theoretic comparisons, minimaxity, admissibility, and least favorable priors are developed in <a href="{{ '/notes/statistical-decision-theory/' | relative_url }}">statistical decision theory</a>.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A false positive costs 3 and a false negative costs 2. At posterior probability \(p\), positive and negative decisions cost \(3(1-p)\) and \(2p\). Choose positive above \(3/5\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
An abstention costs 0.9. When is it strictly optimal?

\begin{hint}
Compare with both actions separately.
\end{hint}

\begin{solution}
Require \(0.9<2p\) and \(0.9<3(1-p)\), giving \(0.45<p<0.70\). At either endpoint abstention ties a decision.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gelman et al. (2013), *Bayesian Data Analysis*, 3rd ed., Chapter 9 on decision analysis.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
