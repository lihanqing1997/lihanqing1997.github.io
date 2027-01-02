---
layout: note-detail
breadcrumb_child_label_en: "7. Sufficiency and reduction of experiments"
breadcrumb_child_label_fr: "7. Suffisance et réduction des expériences"
breadcrumb_child_label_zh: "7. 充分性与实验归约"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/admissibility-and-complete-classes/"
note_next_url: "/notes/statistical-decision-theory/blackwell-comparison-and-transitions/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Reduce a Bernoulli experiment without losing information.
{: .note-learning-goal}

A sufficient statistic is a lossless compression of an experiment. The ordinary definition through conditional distributions, the factorization theorem, and the decision-theoretic statement that no risk is lost are all expressions of one kernel equivalence.

### A statistic as deterministic post-processing

\begin{definition}\label{definition-a-statistic-as-deterministic-post-processing}
A measurable statistic
\(T:\mathcal X\to\mathcal Y\) induces the reduced experiment
\[
T\mathcal E
=
(\mathcal Y,\mathcal A_{\mathcal Y},
\{Q_\theta=P_\theta T^{-1}:\theta\in\Theta\}).
\]
The deterministic kernel
\[
K_T(x,B)=1\{T(x)\in B\}
\]
maps \(\mathcal E\) to \(T\mathcal E\).
\end{definition}

Thus the full observation is always at least as informative as its statistic. Sufficiency asks whether a parameter-free kernel can reconstruct an observation with the correct law from the statistic.

\begin{theorem}[kernel characterization]\label{theorem-kernel-characterization}
Suppose the spaces are standard Borel. The statistic \(T\) is sufficient for \(\{P_\theta\}\) if and only if a Markov kernel
\(K:\mathcal Y\rightsquigarrow\mathcal X\), independent of \(\theta\), exists such that
\[
Q_\theta K=P_\theta
\quad\text{for every }\theta.
\]
Consequently,
\[
\Delta(\mathcal E,T\mathcal E)=0.
\]
\end{theorem}

\begin{proof}\label{proof-1}
If \(T\) is sufficient, a version of the conditional law
\[
K(t,A)=P_\theta(X\in A\mid T=t)
\]
can be chosen independently of \(\theta\). Disintegration gives
\[
P_\theta(A)=\int K(t,A)Q_\theta(\mathrm{d}t).
\]
Conversely, such a reconstruction kernel supplies a parameter-free conditional simulation of \(X\) from \(T\), which is the conditional-distribution definition of sufficiency. The deterministic statistic kernel sends \(\mathcal E\) to \(T\mathcal E\), and \(K\) sends it back, so both deficiencies are zero. \(\square\)
\end{proof}

### Equality of attainable risks

\begin{corollary}\label{corollary-equality-of-attainable-risks}
If \(T\) is sufficient, then for every action space and loss, every rule \(\delta\) based on \(X\) has a rule \(\rho\) based on \(T\) with
\[
R(\theta,\rho)=R(\theta,\delta)
\quad\text{for all }\theta.
\]
\end{corollary}

\begin{proof}\label{proof-2}
Given \(T=t\), draw
\(X'\sim K(t,\cdot)\), then apply \(\delta(X',\cdot)\). The composed rule is
\[
\rho(t,C)=\int_{\mathcal X}\delta(x,C)K(t,\mathrm{d}x).
\]
Under \(Q_\theta\), the simulated \(X'\) has law \(Q_\theta K=P_\theta\), so all action distributions and risks match. \(\square\)
\end{proof}

### The Fisher–Neyman factorization theorem

\begin{theorem}\label{theorem-the-fisherneyman-factorization-theorem}
Suppose
\(P_\theta\ll\mu\) with densities \(p_\theta\). If
\[
p_\theta(x)=g_\theta(T(x))h(x)
\]
for nonnegative measurable \(g_\theta\) and \(h\), then \(T\) is sufficient. Under standard regularity and a common dominating measure, sufficiency also implies such a factorization up to \(\mu\)-null sets.
\end{theorem}

\begin{proof}[Proof of sufficiency.]\label{proof-3}
Define the measure
\(\nu(\mathrm{d}x)=h(x)\mu(\mathrm{d}x)\). Conditional on \(T=t\), the factor \(g_\theta(t)\) is constant and cancels from normalized conditional probabilities. Hence the conditional law of \(X\) given \(T=t\) under \(P_\theta\) equals a version of the conditional law under \(\nu\), independent of \(\theta\). The kernel characterization applies. \(\square\)
\end{proof}

\begin{example}[exponential family]\label{example-exponential-family}
For
\[
p_\eta(x_1,\ldots,x_n)
=
\exp\left\{
\eta^\top\sum_{i=1}^nT(x_i)-nA(\eta)
\right\}
\prod_{i=1}^nh(x_i),
\]
the sum \(\sum_iT(X_i)\) is sufficient. The original \(n\)-sample experiment and the distribution of this finite-dimensional statistic are exactly equivalent.
\end{example}

### Rao–Blackwellization as decision reduction

\begin{theorem}[Rao–Blackwell]\label{theorem-raoblackwell}
Let \(T\) be sufficient, let the action space be convex in a vector space, and suppose \(a\mapsto L(\theta,a)\) is convex. For any nonrandomized estimator \(\delta(X)\) with integrable action, define
\[
\delta_T(T)=E\{\delta(X)\mid T\}.
\]
Then
\[
R(\theta,\delta_T)\leq R(\theta,\delta)
\quad\text{for every }\theta.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Sufficiency makes the conditional distribution of \(X\) given \(T\), and hence \(\delta_T\), independent of the unknown parameter. Conditional Jensen inequality gives
\[
L\{\theta,E_\theta(\delta\mid T)\}
\leq E_\theta\{L(\theta,\delta)\mid T\}.
\]
Take \(P_\theta\)-expectations. \(\square\)
\end{proof}

For strictly convex loss, equality requires the original estimator to be essentially a function of \(T\). Thus a sufficient statistic not only retains all randomized risks; it often identifies a canonical improved nonrandomized estimator.

### Minimal sufficiency

\begin{definition}\label{definition-minimal-sufficiency}
A sufficient statistic \(T\) is minimal sufficient if, for every sufficient statistic \(S\), there is a measurable map \(f\) such that
\[
T=f(S)
\quad P_\theta\text{-almost surely for every }\theta.
\]
\end{definition}

\begin{theorem}[likelihood-ratio criterion]\label{theorem-likelihood-ratio-criterion}
For a countable observation space discard points with likelihood identically zero. Suppose \(T(x)=T(y)\) exactly when the two likelihood vectors are proportional by a strictly positive factor independent of \(\theta\). Then \(T\) is minimal sufficient. The same proof applies in a dominated model when the normalized likelihood vector \(p_\theta(x)/m(x)\) for a positive dominating mixture density \(m\) factors measurably through \(T\), sufficient factorizations hold on common full-measure sets, and fiberwise constancy gives measurable factorization there. The proportionality test must include the zero pattern.
\end{theorem}

\begin{proof}\label{proof-of-theorem-likelihood-ratio-criterion}
Take the common full-measure set on which the factorization holds. In the countable sample case choose one representative \(x_t\) per nonempty fiber with positive mixture mass. Proportionality gives \(p_\theta(x)=c(x)p_\theta(x_t)\) on that fiber with \(c\) independent of \(\theta\). This is a sufficient factorization. More generally, under the stated normalized representation \(p_\theta(x)=m(x)g_\theta(T(x))\) the factorization is already measurable.

If \(S\) is sufficient, write \(p_\theta(x)=h(x)k_\theta(S(x))\). On each positive fiber of \(S\) the likelihood vectors are proportional, including their zero coordinates. Hence \(T\) is constant there. By the stipulated measurable factorization through such fibers \(T\) is a function of \(S\) almost surely. This proves minimality.
\end{proof}

Minimal sufficiency concerns exact compression within one experiment. Le Cam equivalence extends the same idea to approximate compression between different sample spaces and asymptotic models.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For two i.i.d. trials the count one can be converted back into a pair by choosing 01 or 10 equally. The split probabilities are each \(p(1-p)\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Give the reverse kernel for three trials.

\begin{hint}
Group sequences by count.
\end{hint}

\begin{solution}
At count \(k\) choose uniformly among \(\binom3k\) sequences. Each then receives probability \(\binom3k p^k(1-p)^{3-k}/\binom3k\), its original probability, including degenerate parameters.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Berger (1985), *Statistical Decision Theory and Bayesian Analysis*, 2nd ed., Chapter 1 on sufficient statistics and information.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
