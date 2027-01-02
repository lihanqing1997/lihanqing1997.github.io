---
layout: note-detail
breadcrumb_child_label_en: "24. Censored and truncated data"
breadcrumb_child_label_fr: "24. Données censurées et tronquées"
breadcrumb_child_label_zh: "24. 删失与截断数据"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/missing-data-em/"
note_next_url: "/notes/statistical-inference/local-asymptotic-normality-contiguity/"
note_kind: chapter
note_chapter: 24
---
{% capture lesson %}

**Learning goal.** Separate a censoring likelihood from a truncation likelihood.
{: .note-learning-goal}

Censoring records that an event lies beyond or within an observed bound; truncation removes units outside an observation window entirely. They therefore induce different likelihoods. Independent observation mechanisms permit factorization, but independence must be conditional on the covariates included in the analysis when censoring depends on prognosis.

### Survival and hazard parametrizations

\begin{definition}\label{definition-survival-and-hazard-parametrizations}
For a nonnegative event time \(T\),
\[
F(t)=P(T\le t),\qquad
S(t)=P(T>t)=1-F(t).
\]
If \(T\) has density \(f\), its hazard and cumulative hazard are
\[
\lambda(t)=\frac{f(t)}{S(t)},\qquad
\Lambda(t)=\int_0^t\lambda(u)\,\mathrm{d}u,
\]
and \(S(t)=e^{-\Lambda(t)}\).
\end{definition}

\begin{proof}[Proof of the survival-hazard identity.]
Since \(S'(t)=-f(t)\),
\[
\frac{\mathrm{d}}{\mathrm{d}t}\log S(t)
=-\frac{f(t)}{S(t)}=-\lambda(t).
\]
Integrate from \(0\) to \(t\), using \(S(0)=1\) when there is no mass at zero.
\end{proof}

### Right censoring likelihood

\begin{definition}\label{definition-right-censoring-likelihood}
Let \(C\) be a censoring time and observe
\[
Y=\min(T,C),\qquad
\Delta=1_{\{T\le C\}}.
\]
Under independent continuous \(T\) and \(C\), the joint density of \((Y,\Delta)\) is
\[
\{f_T(y)S_C(y)\}^{\Delta}
\{f_C(y)S_T(y)\}^{1-\Delta}.
\]
\end{definition}

\begin{proposition}[Ignorable censoring factorization]\label{proposition-ignorable-censoring-factorization}
If the parameters of \(T\) and \(C\) are distinct, the likelihood contribution involving the event-time parameter is
\[
L_T(\theta;y,\delta)
=f_\theta(y)^\delta
S_\theta(y)^{1-\delta}
=\lambda_\theta(y)^\delta
e^{-\Lambda_\theta(y)}.
\]
\end{proposition}

\begin{proof}
In the joint density above, factors involving \(T\) and \(C\) separate:
\[
f_T(y)^\delta S_T(y)^{1-\delta}
\times
S_C(y)^\delta f_C(y)^{1-\delta}.
\]
The second factor contains no event-time parameter. Finally \(f=\lambda S\) and \(S=e^{-\Lambda}\).
\end{proof}

If \(T\perp C\mid X\) but not marginally, conditioning on \(X\) is necessary. Informative censoring that remains dependent after conditioning requires joint modeling, inverse-censoring weights, or sensitivity analysis.

### Other censoring schemes

Left censoring at \(L\) contributes \(F_\theta(L)\); right censoring at \(R\) contributes \(S_\theta(R)\); interval censoring \(T\in(L,R]\) contributes
\[
F_\theta(R)-F_\theta(L).
\]
Current-status data observe only \(1_{\{T\le C\}}\) at one inspection time. Its nonparametric estimator has cube-root rather than root-\(n\) local behavior, illustrating that all censoring schemes are not asymptotically equivalent.

### Kaplan-Meier nonparametric likelihood

Let \(t_1<\cdots<t_J\) be distinct observed event times, \(d_j\) the number of events at \(t_j\), and \(r_j\) the number at risk just before \(t_j\). Parametrize the conditional hazard jump by
\[
q_j=P(T=t_j\mid T\ge t_j).
\]

\begin{theorem}[Kaplan-Meier estimator]\label{theorem-kaplan-meier-estimator}
Under independent right censoring, the nonparametric likelihood is maximized at
\[
\hat q_j=\frac{d_j}{r_j},
\qquad
\hat S(t)
=\prod_{t_j\le t}\left(1-\frac{d_j}{r_j}\right).
\]
\end{theorem}

\begin{proof}
At time \(t_j\), each of the \(r_j\) at-risk subjects either fails there or survives past it. Up to factors involving censoring, the likelihood in the hazard jumps is
\[
L(q_1,\ldots,q_J)
=\prod_{j=1}^J
q_j^{d_j}(1-q_j)^{r_j-d_j}.
\]
The factors separate. The binomial log-likelihood for \(q_j\) is maximized at \(d_j/r_j\). Survival through \(t\) is the product of conditional survival probabilities \(1-q_j\) over event times no later than \(t\).
\end{proof}

### Greenwood variance

\begin{proposition}[Greenwood formula]\label{proposition-greenwood-formula}
A large-sample variance estimator is
\[
\widehat{\operatorname{Var}}\{\hat S(t)\}
=\hat S(t)^2
\sum_{t_j\le t}
\frac{d_j}{r_j(r_j-d_j)}.
\]
\end{proposition}

\begin{proof}[Derivation.]
Treat the hazard increments locally as binomial proportions:
\[
\operatorname{Var}(\hat q_j)
\approx\frac{q_j(1-q_j)}{r_j}.
\]
Since
\[
\log\hat S(t)=\sum_{t_j\le t}\log(1-\hat q_j),
\]
the delta method gives
\[
\operatorname{Var}\{\log\hat S(t)\}
\approx\sum_{t_j\le t}
\frac{q_j}{r_j(1-q_j)}.
\]
Substitution \(\hat q_j=d_j/r_j\) gives
\(\sum_jd_j/[r_j(r_j-d_j)]\); a second delta method for the exponential multiplies by \(\hat S(t)^2\).
\end{proof}

Log-log transformed intervals preserve the range \([0,1]\) and often behave better near the boundaries than symmetric Wald intervals.

### Left truncation

\begin{definition}\label{definition-left-truncation}
Under left truncation, a subject with entry time \(L\) is observed only if \(T\ge L\). Conditional on inclusion, an uncensored event-time density is
\[
f_\theta(t\mid T\ge L)
=\frac{f_\theta(t)}{S_\theta(L)},
\qquad t\ge L.
\]
\end{definition}

With additional right censoring, the contribution becomes
\[
\frac{
f_\theta(Y)^\Delta S_\theta(Y)^{1-\Delta}
}{S_\theta(L)},
\qquad Y\ge L.
\]
Risk sets for product-limit and Cox procedures include a subject only after entry \(L\). Ignoring delayed entry overrepresents long survivors because short event times could never enter the sample.

### Double truncation and selection

If a unit is observed only when \(L\le T\le R\), its conditional density is
\[
\frac{f_\theta(t)}
{F_\theta(R)-F_\theta(L)}
1_{\{L\le t\le R\}}.
\]
The denominator depends on \(\theta\) and cannot be dropped. More generally, every truncated likelihood must condition on the inclusion event under the model used for inference.

### Counting-process representation

Define
\[
N_i(t)=1_{\{Y_i\le t,\Delta_i=1\}},
\qquad
Y_i(t)=1_{\{L_i\le t\le Y_i\}}.
\]
Under a multiplicative intensity model,
\[
M_i(t)=N_i(t)-\int_0^tY_i(u)\lambda_i(u)\,\mathrm{d}u
\]
is a martingale. This representation yields Nelson-Aalen, Cox partial likelihood, martingale residuals, and rigorous variance formulas. Their detailed development is in <a href="{{ '/notes/survival-analysis/' | relative_url }}">survival analysis</a>.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For an exponential lifetime of rate \(\lambda\), a failure at 5 after entry at 2 contributes \(f(5)/S(2)=\lambda e^{-3\lambda}\). A right censoring at 5 instead contributes \(S(5)/S(2)=e^{-3\lambda}\) under independent observation.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the MLE for these two independent records together.

\begin{hint}
Add observed time at risk.
\end{hint}

\begin{solution}
The log likelihood up to a constant is \(\log\lambda-6\lambda\). Its derivative vanishes at \(1/6\) and its second derivative is negative. Counting time before entry would overstate exposure.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Klein and Moeschberger (2003), *Survival Analysis: Techniques for Censored and Truncated Data*, 2nd ed., Chapter 3 on the observation mechanism.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
