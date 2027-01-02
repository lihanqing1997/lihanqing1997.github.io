---
layout: note-detail
breadcrumb_child_label_en: "8. Time-dependent covariates and risk-set dependence"
breadcrumb_child_label_fr: "8. Covariables dépendant du temps et dépendance des ensembles à risque"
breadcrumb_child_label_zh: "8. 时变协变量与风险集依赖"
note_back_url: "/notes/survival-analysis/"
note_prev_url: "/notes/survival-analysis/baseline-hazard-survival-prediction/"
note_next_url: "/notes/survival-analysis/model-diagnostics-and-alternatives/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Build a risk set using only past exposure information.
{: .note-learning-goal}

A time-dependent Cox model compares covariate values just before each event among subjects currently at risk. Its formulas look like the baseline-covariate formulas, but validity now depends critically on filtration, predictability, and how histories are encoded.

### Predictable covariate histories

\begin{definition}\label{definition-predictable-covariate-histories}
A predictable-covariate Cox intensity is
\[
\lambda_i(t\mid\mathcal F_{t-})
=Y_i(t)\lambda_0(t)
\exp\{\beta^\top Z_i(t)\},
\]
where \(Y_i\) and \(Z_i\) are predictable. The partial score remains
\[
U_n(\beta)
=\sum_i\int_0^\tau
\{Z_i(t)-\bar Z_n(\beta,t)\}\,\mathrm{d}N_i(t).
\]
\end{definition}

\begin{proposition}\label{proposition-predictable-covariate-histories}
At the true parameter,
\[
U_n(\beta_0)
=\sum_i\int_0^\tau
\{Z_i(t)-\bar Z_n(\beta_0,t)\}\,\mathrm{d}M_i(t),
\]
and is therefore a martingale, provided \(Z_i(t)\) is predictable.
\end{proposition}

\begin{proof}
The integrand is predictable because it is formed from predictable covariates and risk indicators. Substitution of
\[
\mathrm{d}N_i
=\mathrm{d}M_i
+Y_i e^{\beta_0^\top Z_i}\mathrm{d}\Lambda_0
\]
cancels the compensator after risk-set centering exactly as in the baseline-covariate case.
\end{proof}

If a value recorded after an event is carried backward to time \(t\), the integrand is anticipative and the martingale proof fails. This is a mathematical formulation of look-ahead bias.

### Start-stop representation

\begin{definition}\label{definition-start-stop-representation}
Divide subject \(i\)'s observed history into intervals
\[
(L_{ik},R_{ik}],\qquad k=1,\ldots,K_i,
\]
on which covariates are constant at \(Z_{ik}\). Define
\[
Y_{ik}(t)=1\{L_{ik}<t\le R_{ik}\},
\qquad
\Delta_{ik}=1\{\text{event at }R_{ik}\}.
\]
The interval rows are pieces of one subject trajectory, not independent observations.
\end{definition}

\begin{proposition}\label{proposition-start-stop-representation}
The partial log-likelihood computed from start-stop rows equals the counting-process partial likelihood for the original piecewise-constant path, provided each subject contributes at most one active row at a time and risk sets use the open-left, closed-right convention.
\end{proposition}

\begin{proof}
At any event time \(t\), exactly one row for each at-risk subject satisfies \(L_{ik}<t\le R_{ik}\), and its stored value equals \(Z_i(t-)\). Therefore the numerator and every term in the risk-set denominator coincide with those of the pathwise partial likelihood. Multiplication over event times gives equality.
\end{proof}

\begin{example}[treatment initiation]\label{example-treatment-initiation}
A subject enters at time \(0\), starts treatment at time \(4\), and fails at time \(9\). The correct rows are
\[
(0,4],\ Z=0,\ \Delta=0;
\qquad
(4,9],\ Z=1,\ \Delta=1.
\]
Coding \(Z=1\) from baseline incorrectly assigns the guaranteed event-free period \((0,4]\) to treatment and creates immortal-time bias.
\end{example}

### External and internal covariates

\begin{definition}\label{definition-external-and-internal-covariates}
An *external* covariate path is generated independently of the subject's event mechanism beyond modeled history, as with ambient temperature or a prescheduled intervention. An *internal* covariate is affected by the subject's evolving health or event history, as with current biomarker level or number of previous episodes.
\end{definition}

The partial likelihood can estimate conditional intensity associations for either type when predictability and intensity assumptions hold. However, survival under a fixed future internal-covariate path,
\[
\exp\left\{
-\int_0^te^{\beta^\top z(u)}\,\mathrm{d}\Lambda_0(u)
\right\},
\]
need not be a marginal survival probability because the path itself is random and jointly generated with survival. Dynamic prediction requires a model for that joint evolution, such as a landmark or joint longitudinal-survival model.

### Risk-set sampling and nested case-control designs

\begin{definition}\label{definition-risk-set-sampling-and-nested-case-control-designs}
In nested case-control sampling, when a case occurs at \(t\), a subset \(\widetilde{\mathcal R}(t)\) of controls is sampled from the full risk set. Let
\(\pi_j(t)\) be subject \(j\)'s conditional inclusion probability. A weighted risk-set sum is
\[
\widetilde S^{(k)}(\beta,t)
=\sum_{j\in\widetilde{\mathcal R}(t)}
\frac{e^{\beta^\top Z_j(t)}Z_j(t)^{\otimes k}}
{\pi_j(t)}.
\]
\end{definition}

\begin{proposition}[Horvitz-Thompson identity]\label{proposition-horvitz-thompson-identity}
Conditional on the full risk set and its covariates,
\[
E\{\widetilde S^{(k)}(\beta,t)\mid\mathcal R(t)\}
=S^{(k)}(\beta,t).
\]
\end{proposition}

\begin{proof}
Write \(I_j(t)\) for sampling inclusion. Since
\(E\{I_j(t)\mid\mathcal R(t)\}=\pi_j(t)\),
\[
E\left[
\frac{I_j(t)}{\pi_j(t)}
e^{\beta^\top Z_j(t)}Z_j(t)^{\otimes k}
\middle|\mathcal R(t)
\right]
=e^{\beta^\top Z_j(t)}Z_j(t)^{\otimes k}.
\]
Sum over the full risk set.
\end{proof}

Unweighted analysis of a sampled risk set generally changes the target. Variance must also account for the sampling design rather than treating sampled controls as an ordinary cohort.

### Recurrent-event risk sets

\begin{definition}[Andersen-Gill model]\label{definition-andersen-gill-model}
Let \(N_i(t)\) count all recurrent events for subject \(i\). The model
\[
\lambda_i(t\mid\mathcal F_{t-})
=Y_i(t)\lambda_0(t)e^{\beta^\top Z_i(t)}
\]
uses a common baseline intensity and leaves a subject at risk after an event. Its partial likelihood has the ordinary Cox form with every jump of \(N_i\) included.
\end{definition}

\begin{remark}[Dependence]\label{remark-dependence}
Repeated events within a subject are not independent. If the conditional intensity is correctly specified, martingale theory remains valid; a subject-cluster sandwich covariance is commonly used to protect against misspecified within-subject dependence. Event-number-stratified Prentice-Williams-Peterson models instead condition risk on having experienced the preceding event. These specifications answer different scientific questions.
\end{remark}

### Time-dependent coefficients

\begin{definition}\label{definition-time-dependent-coefficients}
Let
\[
\beta(t)=\sum_{k=1}^K\theta_kb_k(t).
\]
Then
\[
\lambda_i(t)
=Y_i(t)\lambda_0(t)
\exp\left\{\sum_{k=1}^K\theta_k^\top Z_i(t)b_k(t)\right\}
\]
is an ordinary Cox model in expanded predictable covariates
\(Z_i(t)b_k(t)\).
\end{definition}

\begin{example}\label{example-time-dependent-coefficients}
For a binary treatment \(A\), use
\(\beta(t)=\theta_0+\theta_1\log(1+t)\). The hazard ratio is
\[
\exp(\theta_0)(1+t)^{\theta_1}.
\]
Testing \(\theta_1=0\) is a direct test of proportionality for this specified temporal deviation. A flexible basis broadens the alternative but requires regularization or a sufficiently large number of events.
\end{example}

### Landmark prediction

At a landmark time \(s\), restrict to subjects with \(Y_i(s)=1\), summarize history through \(H_i(s)\), and model
\[
P(T_i>s+u\mid T_i>s,H_i(s)).
\]
Landmarking respects the information available at prediction time and can be repeated over \(s\). It estimates a sequence of conditional prediction laws, not automatically one globally coherent joint process. That tradeoff is often preferable to extrapolating an internal biomarker path that is not yet observed.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Treatment begins at time 3 and failure occurs at 5. With convention \((a,b]\), rows \((0,3]\) and \((3,5]\) have covariates 0 and 1. At another person's event at 2 this person contributes weight one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What distortion results if this individual is labeled treated from entry at hazard ratio 2?

\begin{hint}
Track the denominator at time 2.
\end{hint}

\begin{solution}
The contribution doubles to two and the denominator increases by one. The treated group would receive guaranteed pre-treatment survival time because reaching treatment required staying alive. This creates immortal time bias.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Andersen and Gill (1982), *Cox’s Regression Model for Counting Processes: A Large Sample Study*, §§2–3. Follow the predictable risk process into the partial likelihood and its limits.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
