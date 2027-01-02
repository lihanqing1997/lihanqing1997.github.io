---
layout: note-detail
breadcrumb_child_label_en: "13. Recurrent-event models"
breadcrumb_child_label_fr: "13. Modèles d'événements récurrents"
breadcrumb_child_label_zh: "13. 复发事件模型"
note_back_url: "/notes/survival-analysis/"
note_prev_url: "/notes/survival-analysis/competing-risks-multistate-models/"
note_next_url: "/notes/survival-analysis/frailty-random-effects/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Separate a mean count from an event probability.
{: .note-learning-goal}

Recurrent-event data record a sequence
\[
0<T_{i1}<T_{i2}<\cdots
\]
rather than one terminal time. The primary target may be an event intensity, a marginal mean count, an event-number-specific hazard, or a gap-time distribution. These are not interchangeable, especially when a terminal event stops recurrence.

### Counting-process targets

\begin{definition}\label{definition-counting-process-targets}
Let
\[
N_i(t)=\sum_{k\ge1}1\{T_{ik}\le t\}
\]
be the recurrent-event count and \(Y_i(t)\) the observation indicator. Its conditional intensity is
\[
\lambda_i(t\mid\mathcal F_{t-})
=\lim_{h\downarrow0}
\frac{E\{N_i(t+h)-N_i(t)\mid\mathcal F_{t-}\}}{h}.
\]
The marginal mean function is
\[
\mu(t)=E\{N_i(t)\}.
\]
\end{definition}

\begin{proposition}\label{proposition-counting-process-targets}
If observation is complete, the compensator is absolutely continuous with density \(\lambda_i\), and
\(E\int_0^t\lambda_i(u)\,\mathrm{d}u<\infty\), then
\[
\mu(t)=E\int_0^t\lambda_i(u\mid\mathcal F_{u-})\,\mathrm{d}u.
\]
\end{proposition}

\begin{proof}
The Doob-Meyer decomposition gives
\[
N_i(t)=M_i(t)+\int_0^t\lambda_i(u)\,\mathrm{d}u.
\]
Taking expectations and using \(EM_i(t)=0\) yields the identity.
\end{proof}

### Mean cumulative function

\begin{definition}\label{definition-mean-cumulative-function}
Under independent observation censoring, the Nelson-type mean cumulative function estimator is
\[
\widehat\mu(t)
=\int_0^t\frac{\mathrm{d}N(u)}{Y(u)},
\qquad
N=\sum_i A_i,\quad A_i(t)=\int_0^t Y_i(u)\,\mathrm{d}N_i(u),\quad Y=\sum_iY_i.
\]
Use zero for the integrand when the risk set is empty. Here \(N_i\) denotes the underlying count and \(A_i\) its observed part. Unlike a survival cumulative hazard, \(\widehat\mu(t)\) may exceed one.
\end{definition}

\begin{theorem}\label{theorem-mean-cumulative-function}
Fix \([0,T]\). Take i.i.d. subjects with \(Y_i(u)=1\{C_i\ge u\}\) for an independent censoring time \(C_i\) independent of the full event process. Suppose \(E N_i(T)^2<\infty\), \(y=EY_i\ge c>0\) and both \(y,\mu\) are continuous. Write \(a=EA_i\), with bars denoting sample means.

Assume a joint functional central limit theorem in the uniform topology for
\[
(H_n,K_n)=\sqrt n(\bar A-a,\bar Y-y)
\rightsquigarrow (H,K)
\]
with a tight centered Gaussian limit having continuous paths. This is a process assumption to verify for the sampling model. Then uniformly in \(t\),
\[
\widehat\mu(t)-\mu(t)=n^{-1}\sum_i\phi_i(t)+o_P(n^{-1/2}),
\quad
\phi_i(t)=\int_0^t\frac{\mathrm{d}A_i-Y_i\,\mathrm{d}\mu}{y}.
\]
The scaled error converges to a centered Gaussian process with covariance \(E[\phi_i(s)\phi_i(t)]\).
\end{theorem}

\begin{proof}
**Centering.** Independence and integration of nonnegative increments give \(\mathrm{d}a=y\,\mathrm{d}\mu\). The process assumption gives boundedness in probability of both uniform norms, so \(\inf\bar Y\ge c/2\) with probability tending to one. Work on this event. Subtraction gives exactly
\[
\sqrt n(\widehat\mu-\mu)(t)=
\int_0^t\bar Y^{-1}\,\mathrm{d}H_n
-\int_0^t(K_n/\bar Y)\,\mathrm{d}\mu.
\]
The second integral changes by at most \(\mu(T)\|K_n\|_\infty\|\bar Y^{-1}-y^{-1}\|_\infty=o_P(1)\) upon replacing the denominator.

**Random integrator.** Put \(b_n=1/\bar Y-1/y\). Its sup norm tends to zero and its total variation is bounded by \(3/c\) since both reciprocals are monotone. Approximate \(H_n\) by its polygonal interpolation on a fixed partition. The error in integrating \(b_n\) against the polygon is at most \(\|b_n\|_\infty\) times twice the number of intervals times \(\|H_n\|_\infty\), hence vanishes for fixed mesh. For the residual \(R_n\), integration by parts (left values of the risk integrand at jumps) bounds the supremum of the integral by
\[
(2\|b_n\|_\infty+\operatorname{Var}_{[0,T]} b_n)\|R_n\|_\infty.
\]
For each fixed partition the interpolation error norm converges in law to that of \(H\) by continuity of interpolation. Continuous limit paths make that error tend to zero almost surely as the mesh shrinks. Taking the sample limit first then shrinking the mesh proves that the entire replacement costs \(o_P(1)\).

**Limit.** With fixed denominators, expansion of the sample means gives precisely the stated sum because \(\mathrm{d}a=y\,\mathrm{d}\mu\). The map
\[
(h,k)\mapsto\int_0^\cdot y^{-1}\,\mathrm{d}h-\int_0^\cdot(k/y)\,\mathrm{d}\mu
\]
is linear and sup-norm continuous by integration by parts against the fixed bounded-variation function \(1/y\), which also defines the first integral for continuous limit paths. The continuous mapping theorem gives the Gaussian limit. Each centered influence is bounded in absolute value by \((N_i(T)+\mu(T))/c\), so the ordinary multivariate central limit theorem identifies every finite covariance matrix. The whole subject is the sampling unit.

With complete follow-up the influence reduces to \(N_i(t)-\mu(t)\). Finite mean alone permits infinite variance even at one fixed time, explaining why independence alone would be inadequate.
\end{proof}

### Andersen-Gill intensity model

\begin{definition}\label{definition-andersen-gill-intensity-model}
The Andersen-Gill model is
\[
\lambda_i(t\mid\mathcal F_{t-})
=Y_i(t)\lambda_0(t)e^{\beta^\top Z_i(t)}.
\]
After each event the subject may return immediately to the risk set. The Cox partial likelihood uses every recurrent event and calendar or total time as its clock.
\end{definition}

\begin{theorem}\label{theorem-andersen-gill-intensity-model}
If the conditional intensity model is correct, the partial-likelihood score is a martingale and
\[
\sqrt n(\widehat\beta-\beta_0)
\Rightarrow N(0,A^{-1}BA^{-\top}),
\]
where \(A\) is limiting partial-likelihood curvature and \(B\) is the variance of the subject-level score. If the model also supplies the correct conditional covariance structure, \(A=B\); otherwise the subject-cluster sandwich remains valid under suitable moment conditions.
\end{theorem}

\begin{proof}
Each subject contributes
\[
U_i(\beta_0)
=\int\{Z_i(t)-e(t)\}\,\mathrm{d}M_i(t).
\]
Subjects are independent, but events within one subject need not be. Taylor expansion of the aggregate score gives
\[
\sqrt n(\widehat\beta-\beta_0)
=A^{-1}n^{-1/2}\sum_iU_i(\beta_0)+o_P(1).
\]
The ordinary independent-subject CLT gives covariance \(A^{-1}BA^{-\top}\). Estimating \(B\) by \(n^{-1}\sum_i\widehat U_i\widehat U_i^\top\) retains all within-subject dependence.
\end{proof}

### Event-number-specific risk sets

\begin{definition}[PWP models]\label{definition-pwp-models}
For the \(k\)-th event, define
\[
Y_{ik}(t)
=1\{N_i(t-)=k-1,\text{ subject observed at }t\}.
\]
A Prentice-Williams-Peterson total-time model is
\[
\lambda_{ik}(t)
=Y_{ik}(t)\lambda_{0k}(t)
e^{\beta^\top Z_i(t)}.
\]
The gap-time version resets the clock after event \(k-1\).
\end{definition}

Only subjects who have experienced event \(k-1\) enter the \(k\)-th event risk set. This conditions on event history and estimates an event-order-specific effect. By contrast, a Wei-Lin-Weissfeld marginal model treats each event number as a separate process whose risk set may include everyone from baseline; robust covariance accounts for dependence across event types. The two approaches target different populations.

\begin{example}\label{example-event-number-specific-risk-sets}
In recurrent hospital admission, an intervention may strongly delay the first readmission but have little effect after several admissions. A common Andersen-Gill coefficient averages across event orders. A stratified PWP model can estimate \(\beta_1,\beta_2,\ldots\), but later-event risk sets are selected survivors with prior events and may be small.
\end{example}

### Gap-time models

\begin{definition}\label{definition-gap-time-models}
The \(k\)-th gap time is
\[
G_{ik}=T_{ik}-T_{i,k-1},\qquad T_{i0}=0.
\]
A renewal model assumes the \(G_{ik}\)'s are identically distributed and conditionally independent given covariates or frailty. A semi-Markov model allows the next-event hazard to depend on elapsed time since the preceding event.
\end{definition}

\begin{remark}[Censoring of gaps]\label{remark-censoring-of-gaps}
If follow-up ends at calendar time \(C_i\), later gap times are censored by
\(C_i-T_{i,k-1}\), a quantity depending on prior event history. Treating observed gaps as an ordinary independent survival sample induces selection. Calendar-time counting-process methods or explicit renewal likelihoods handle this dependence more transparently.
\end{remark}

### Terminal events

\begin{definition}\label{definition-terminal-events}
Let \(D_i\) be a terminal time, such as death, after which recurrence is impossible. The observed count is
\[
N_i(t\wedge D_i).
\]
Death is not independent censoring for recurrence: it is part of the outcome process.
\end{definition}

\begin{proposition}\label{proposition-terminal-events}
The marginal mean count
\[
\mu(t)=E\{N(t\wedge D)\}
\]
decomposes as
\[
\mu(t)
=\int_0^t
P(D\ge u)
E\{\lambda_N(u\mid\mathcal F_{u-})\mid D\ge u\}
\,\mathrm{d}u.
\]
Thus it depends jointly on recurrence intensity and terminal-event survival.
\end{proposition}

\begin{proof}
The at-risk indicator for recurrence contains \(1\{D\ge u\}\). Taking expectation of its compensator gives
\[
E\{1(D\ge u)\lambda_N(u\mid\mathcal F_{u-})\}
=P(D\ge u)
E\{\lambda_N(u\mid\mathcal F_{u-})\mid D\ge u\}.
\]
Integrate over time.
\end{proof}

Possible targets include the composite burden \(\mu(t)\), a while-alive rate, joint recurrence-death probabilities, or a causal estimand under treatment. Joint frailty models specify correlated recurrence and death intensities; multistate models treat death as an absorbing transition; inverse-probability methods require a hypothetical estimand in which death is treated as censoring. The scientific question must choose among them.

### Robustness and frailty

A sandwich covariance protects standard errors against some misspecified within-subject correlation while retaining the fitted mean or score target. A frailty model instead specifies a latent dependence mechanism and changes both likelihood and marginal interpretation. Robust covariance, frailty, and event-number stratification are therefore complementary modeling choices, not interchangeable variance options.

### A worked application {#worked-application}

For repeated failures within people, treating all event rows as independent can underestimate uncertainty. A model for the mean count alone cannot determine the within-person covariance.

\begin{workedexample}\label{worked-application-case}
For a Poisson process of rate 0.5 per year, the mean count by year 4 is two but the probability of any event is \(1-e^{-2}\). Recurrent events allow a mean greater than one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can the mean count alone determine the probability of any event? Construct two laws.

\begin{hint}
Compare a fixed count with a mixture.
\end{hint}

\begin{solution}
A count identically two gives probability one. A count taking zero and four with equal probability has the same mean two and probability one half. Distributional assumptions drive the Poisson conversion.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Andersen and Gill (1982), *Cox’s Regression Model for Counting Processes: A Large Sample Study*, §2. Check when a subject can resume contributing to a risk set.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
