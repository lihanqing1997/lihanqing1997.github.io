---
layout: note-detail
breadcrumb_child_label_en: "11. Interval censoring and truncation"
breadcrumb_child_label_fr: "11. Censure par intervalle et troncature"
breadcrumb_child_label_zh: "11. 区间删失与截断"
note_back_url: "/notes/survival-analysis/"
note_prev_url: "/notes/survival-analysis/accelerated-failure-time-transformation-models/"
note_next_url: "/notes/survival-analysis/competing-risks-multistate-models/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Condition an interval likelihood on delayed entry.
{: .note-learning-goal}

Right censoring reveals that an event lies after one time. Interval censoring reveals only that it lies between two inspection times; truncation determines whether the subject is observed at all. These schemes lead to different likelihoods and, in current-status problems, different convergence rates.

### Interval-censored likelihood

\begin{definition}\label{definition-interval-censored-likelihood}
An interval-censored observation is
\[
O_i=(L_i,R_i],\qquad 0\le L_i<R_i\le\infty,
\]
known to contain \(T_i\). Exact observation has \(L_i=R_i=T_i\) in a density formulation; right censoring has \(R_i=\infty\); left censoring has \(L_i=0\).
\end{definition}

\begin{proposition}\label{proposition-interval-censored-likelihood}
For independent individuals with inspection schedules independent of event time and a schedule law free of \(F\), the likelihood for interval observations conditional on these schedules is
\[
L(F)=\prod_{i=1}^n
\{F(R_i)-F(L_i)\},
\]
with \(F(\infty)=1\). If exact observations have positive probability under a continuous model, their contributions are densities rather than zero-width interval probabilities.
\end{proposition}

\begin{proof}
Conditional on the inspection schedule,
\[
P(L_i<T_i\le R_i)
=F(R_i)-F(L_i).
\]
Independence across subjects gives the product. For exact observations from a continuous density \(f\), \(P(t<T\le t+h)/h\to f(t)\) at continuity points, explaining the density contribution. For adaptive visits one must instead factor the joint law of the history and the event. Dropping the visit factors is justified only if the resulting likelihood for the observed interval separates into the displayed term and a factor free of \(F\).
\end{proof}

### Turnbull nonparametric maximum likelihood estimator

\begin{definition}\label{definition-turnbull-nonparametric-maximum-likelihood-estimator}
Form the maximal intersections
\(I_1,\ldots,I_m\) of the observed intervals: disjoint intervals on which every observation indicator
\(1\{I_j\subset(L_i,R_i]\}\) is constant. Put probability mass
\[
p_j=P(T\in I_j),\qquad p_j\ge0,\quad\sum_jp_j=1.
\]
Then
\[
\ell(p)=\sum_{i=1}^n
\log\left(\sum_{j=1}^m a_{ij}p_j\right),
\qquad
a_{ij}=1\{I_j\subset(L_i,R_i]\}.
\]
\end{definition}

\begin{theorem}[finite-support reduction]\label{theorem-finite-support-reduction}
There exists a nonparametric maximum likelihood estimator supported on the maximal intersections. Hence the infinite-dimensional likelihood maximization reduces to concave maximization over the simplex \(\Delta_{m-1}\).
\end{theorem}

\begin{proof}
For any distribution \(F\), only the probabilities
\[
P\{T\in(L_i,R_i]\}
\]
enter the likelihood. Moving all mass within a region on which the vector
\((1\{t\in(L_i,R_i]\})_{i=1}^n\) is constant does not change any observation probability. Those equivalence regions are precisely the maximal intersections and irrelevant complementary regions. Mass outside every observed interval can be moved into an observationally equivalent boundary region when one exists, so a maximizer can be represented by masses \(p_j\). The log of affine functions is concave on the compact simplex, guaranteeing existence.
\end{proof}

### Self-consistency and EM updates

\begin{proposition}\label{proposition-self-consistency-and-em-updates}
Given current masses \(p^{(r)}\), define
\[
w_{ij}^{(r)}
=\frac{a_{ij}p_j^{(r)}}
{\sum_k a_{ik}p_k^{(r)}}.
\]
The EM update is
\[
p_j^{(r+1)}
=\frac1n\sum_{i=1}^n w_{ij}^{(r)}.
\]
Every update does not decrease the observed-data likelihood, and every interior fixed point satisfies the likelihood score equations.
\end{proposition}

\begin{proof}
Introduce latent \(J_i\), the maximal intersection containing \(T_i\). Conditional on the observed interval, its posterior probability is \(w_{ij}^{(r)}\). The expected complete-data log-likelihood is
\[
Q(p\mid p^{(r)})
=\sum_{i,j}w_{ij}^{(r)}\log p_j.
\]
Maximizing over the simplex gives
\(p_j=n^{-1}\sum_iw_{ij}^{(r)}\). Jensen's inequality yields the EM monotonicity property. At an interior fixed point, the Lagrange score for every \(p_j\) is equal.
\end{proof}

\begin{example}\label{example-self-consistency-and-em-updates}
Suppose observations are
\((0,2],(1,3],(2,4]\). The maximal intersections are
\((0,1],(1,2],(2,3],(3,4]\). The first observation permits the first two cells, the second permits the middle two, and the third permits the last two. The likelihood is
\[
(p_1+p_2)(p_2+p_3)(p_3+p_4).
\]
The data do not identify how mass is distributed inside each cell, only the cell masses.
\end{example}

### Current-status data and cube-root asymptotics

\begin{definition}\label{definition-current-status-data-and-cube-root-asymptotics}
In current-status sampling, observe one inspection time \(C\) and
\[
\Delta=1\{T\le C\}.
\]
Conditional on \(C=c\),
\[
\Delta\sim\operatorname{Bernoulli}\{F(c)\}.
\]
The NPMLE is isotonic regression of \(\Delta_i\) on ordered inspection times.
\end{definition}

\begin{theorem}[local limit, schematic]\label{theorem-local-limit-schematic}
For i.i.d. current-status observations with event time independent of inspection time, take the monotone likelihood estimator. At an interior point with \(0<F_0(t_0)<1\), assume positive continuous densities \(f_0,g\) of event and inspection time nearby. Then
\[
n^{1/3}(\widehat F(t_0)-F_0(t_0))\Rightarrow
\{4F_0(t_0)(1-F_0(t_0))f_0(t_0)/g(t_0)\}^{1/3}\mathbb Z,
\]
where \(\mathbb Z\) minimizes two-sided standard Brownian motion plus squared time.
\end{theorem}
{: data-result-status="external"}

\begin{proof}[Current-status limit and transformation of scale.]
The local limit uses Groeneboom and Wellner, *Information Bounds and Nonparametric Maximum Likelihood Estimation* (1992), Theorem 5.1. Monotonicity, independent inspection and positive local design density match the current-status setting. To interpret the scale, write \(p=F_0(t_0)\) and change to inspection quantiles. The success curve there has slope \(f_0(t_0)/g(t_0)\) by the chain rule.

The local Bernoulli variance is \(p(1-p)\), giving the displayed scale from the theorem in design coordinates. Multiplying the local inspection density by eight while keeping the event distribution fixed divides the scale by two. These calculations use the limit theorem, whose convex-minorant convergence is a separate result.
\end{proof}

This non-Gaussian limit explains why ordinary Wald intervals fail. Likelihood-ratio inversion, subsampling, or properly calibrated bootstrap methods are used instead; the naive \(n\)-out-of-\(n\) bootstrap can be inconsistent for cube-root estimators.

### Left truncation and product-limit estimation

\begin{definition}\label{definition-left-truncation-and-product-limit-estimation}
With entry \(A_i\), event time \(T_i\), and right censoring \(C_i\), subject \(i\) is observed only if \(A_i\le T_i\). Set
\[
X_i=T_i\wedge C_i,\qquad
Y_i(t)=1\{A_i\le t\le X_i\},
\qquad
N_i(t)=1\{X_i\le t,\Delta_i=1\}.
\]
\end{definition}

\begin{theorem}[delayed-entry product limit]\label{theorem-delayed-entry-product-limit}
Under independent truncation and censoring in the relevant filtration,
\[
\widehat\Lambda(t)
=\int_0^t\frac{\mathrm{d}N(u)}{Y(u)},
\qquad
\widehat S(t)
=\prod_{u\le t}\left\{1-\frac{\mathrm{d}N(u)}{Y(u)}\right\},
\]
where \(Y(u)=\sum_i1\{A_i\le u\le X_i\}\). These are consistent on intervals with positive limiting risk.
\end{theorem}

\begin{proof}
Conditional on inclusion and the observed filtration, an entered subject contributes to the event intensity only while \(A_i\le t\le X_i\). Therefore
\[
M_i(t)=N_i(t)-\int_0^tY_i(u)\,\mathrm{d}\Lambda(u)
\]
is a martingale. Dividing the aggregate increment by the delayed-entry risk set gives the Nelson-Aalen representation, and the product integral gives survival. Consistency follows from the same bracket argument as under ordinary right censoring.
\end{proof}

\begin{example}[prevalent cohort]\label{example-prevalent-cohort}
If disease onset precedes study recruitment, individuals with longer post-onset survival are more likely to be present at recruitment. Treating recruitment as time zero overrepresents long survivors. Using time since onset as the analysis scale and recruitment as delayed entry conditions risk sets on having survived to recruitment.
\end{example}

### Double truncation

Under double truncation, a subject is observed only when
\[
A_i\le T_i\le B_i.
\]
The conditional likelihood contribution is
\[
\frac{\mathrm{d}F(T_i)}
{F(B_i)-F(A_i-)}.
\]
Unlike ordinary delayed entry, observation depends on both earlier and later survival, so a simple at-risk product limit is generally unavailable. NPMLEs solve coupled self-consistency equations for the event and truncation distributions. Identifiability requires overlap: the support graph linking event times through observable truncation windows must be connected; otherwise relative mass between disconnected support regions cannot be learned.

### Inspection and truncation assumptions

Independent inspection or truncation is not empirically guaranteed. Scheduled visits may depend on symptoms, and recruitment may depend on prognosis. The correct assumption is conditional independence after measured history. If inspection is informative, a joint observation-process model or inverse-intensity weighting is needed. As always, positivity is essential: no method recovers event-time behavior in regions that the observation mechanism never reveals.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For an exponential rate \(\lambda\), entry at 1 and failure known to lie in \((2,4]\) give probability \((e^{-2\lambda}-e^{-4\lambda})/e^{-\lambda}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if the inspection interval is \((0,4]\) and entry is still at 1?

\begin{hint}
Intersect the event with the selection event.
\end{hint}

\begin{solution}
Entry implies \(T>1\). The numerator becomes \(e^{-\lambda}-e^{-4\lambda}\) and division by \(e^{-\lambda}\) gives \(1-e^{-3\lambda}\). Using the unadjusted lower endpoint would count impossible events.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Turnbull (1976), *The Empirical Distribution Function with Arbitrarily Grouped, Censored and Truncated Data*. Follow the likelihood contributions for intervals.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
