---
layout: note-detail
breadcrumb_child_label_en: "1. Overview and roadmap"
breadcrumb_child_label_fr: "1. Vue d'ensemble et feuille de route"
breadcrumb_child_label_zh: "1. 总览与路线图"
note_back_url: "/notes/empirical-processes/"
note_next_url: "/notes/empirical-processes/outer-probability-and-measurability/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Distinguish pointwise and uniform convergence and separate the three sources of error in a fitted empirical average.
{: .note-learning-goal}

Empirical-process theory replaces one test function in the law of large numbers or central limit theorem by an entire class. The resulting random function records all empirical averages simultaneously, making uniform consistency, confidence bands, goodness-of-fit statistics, bootstrap processes, and estimator remainders instances of one theory.

### Empirical measures and indexed fluctuations

\begin{definition}\label{definition-empirical-measures-and-indexed-fluctuations}
Let \(X_1,\ldots,X_n\) be i.i.d. with law \(P\) on \((\mathcal X,\mathcal A)\). The empirical measure is
\[
P_n=\frac1n\sum_{i=1}^n\delta_{X_i},
\qquad
P_nf=\frac1n\sum_{i=1}^nf(X_i).
\]
Write \(Qf=\int f\,\mathrm{d}Q\) whenever defined. For a class \(\mathcal F\) of \(P\)-integrable measurable real functions, define
\[
\|Q\|_{\mathcal F}=\sup_{f\in\mathcal F}|Qf|,
\qquad
\mathbb G_nf=\sqrt n(P_n-P)f.
\]
The map \(f\mapsto\mathbb G_nf\) is the empirical process indexed by \(\mathcal F\).
\end{definition}

For a fixed \(f\in L^2(P)\), \(\mathbb G_nf\) is governed by the ordinary central limit theorem. The difficulty is uniformity: an infinite class can contain a data-dependent function that follows random noise even though every fixed coordinate is well behaved.

### Glivenko-Cantelli and Donsker classes

\begin{definition}\label{definition-glivenko-cantelli-and-donsker-classes}
For a possibly nonmeasurable event \(A\), outer probability is the infimum of probabilities of measurable supersets. A class \(\mathcal F\) is \(P\)-Glivenko-Cantelli if
\[
\|P_n-P\|_{\mathcal F}\to0
\]
in outer probability. It is \(P\)-Donsker if
\[
\mathbb G_n\rightsquigarrow\mathbb G_P
\quad\text{in }\ell^\infty(\mathcal F),
\]
where \(\mathbb G_P\) is a tight centered Gaussian process with covariance
\[
\operatorname{Cov}\{\mathbb G_Pf,\mathbb G_Pg\}
=P\{(f-Pf)(g-Pg)\}.
\]
\end{definition}

Under this definition Donsker convergence implies Glivenko-Cantelli convergence. Indeed the supremum norm is continuous, so the continuous mapping theorem gives convergence of the norms in distribution to a finite limit. Thus for any error tolerance we can bound \(\|\mathbb G_n\|_{\mathcal F}\) by a fixed \(M\) outside an event of arbitrarily small outer probability for all sufficiently large \(n\). On that event's complement the uniform deviation is at most \(M/\sqrt n\), which tends to zero.

\begin{workedexample}[A finite class versus a fitted set]\label{fitted-sets}
For \(m\) fixed indicator functions, each frequency has variance \(p(1-p)/n\le1/(4n)\) by independence. Chebyshev's inequality followed by the union bound gives
\[
P\{\max_{j\le m}|(P_n-P)f_j|>\epsilon\}\le m/(4n\epsilon^2).
\]
For \(m=5\), \(n=1000\), \(\epsilon=0.1\), the bound is \(0.125\). It vanishes for fixed \(m,\epsilon\) as the sample grows.

Now take the uniform law on \([0,1]\) and indicators of all finite sets. Every fixed finite set has probability zero, so almost surely no observation ever hits that fixed set. Yet the set of observed values itself has empirical mass one and population mass zero. The supremum equals one on every sample. The order of choosing the set and observing the data matters.
\end{workedexample}

### The canonical semimetric

\begin{definition}\label{definition-the-canonical-semimetric}
The intrinsic semimetric of the \(P\)-Brownian bridge is
\[
\rho_P(f,g)
=\left[
P\{(f-g)-P(f-g)\}^2
\right]^{1/2}.
\]
For square-integrable functions the larger semimetric (a metric after identifying almost surely equal functions)
\[
d_P(f,g)=\|f-g\|_{P,2}
\]
satisfies \(\rho_P(f,g)\le d_P(f,g)\).
\end{definition}

\begin{proof}[Proof of the comparison.]
Variance is bounded by second moment:
\[
\rho_P(f,g)^2
=P(f-g)^2-\{P(f-g)\}^2
\le P(f-g)^2=d_P(f,g)^2.
\]
\end{proof}

Functions at zero \(\rho_P\)-distance define the same Gaussian coordinate. Tight Gaussian limits have sample paths that are uniformly continuous for a suitable totally bounded version of this semimetric. Entropy and chaining quantify how many distinguishable functions remain at each scale.

### Five recurring proof problems

1. **Measurability:** the supremum over an uncountable class may not be measurable, which requires outer probability or a separability reduction.
2. **Finite-dimensional convergence:** ordinary multivariate limit theorems identify candidate coordinate laws.
3. **Tightness and equicontinuity:** these prevent oscillation between finitely many inspected coordinates.
4. **Complexity:** covering, bracketing, VC dimension, symmetrization, and chaining turn class size into numerical bounds.
5. **Localization:** statistical estimators need suprema over shrinking, often random, neighborhoods rather than a fixed global class.

### Indicator, loss, and score classes

\begin{example}[empirical distribution function]\label{example-empirical-distribution-function}
For
\[
\mathcal F=\{1_{(-\infty,t]}:t\in\mathbb R\},
\]
\[
P_nf=F_n(t),\qquad
Pf=F(t),\qquad
\mathbb G_nf=\sqrt n\{F_n(t)-F(t)\}.
\]
Glivenko-Cantelli becomes uniform convergence of \(F_n\), and Donsker convergence becomes the Brownian-bridge limit.
\end{example}

\begin{example}[M-estimation]\label{example-m-estimation}
If
\[
\hat\theta_n\in\arg\max_{\theta\in\Theta}P_nm_\theta,
\]
consistency for a target \(\theta_0\) follows if the population objective has a positive gap outside every neighborhood of \(\theta_0\) and the following quantity tends to zero in probability:
\[
\sup_{\theta\in\Theta}|(P_n-P)m_\theta|.
\]
Indeed the empirical maximizer can lose at most twice this supremum in population value, by comparing both criteria at the maximizer and at the target. Once this loss is smaller than the gap, the maximizer must be inside the neighborhood. Rates depend on the local oscillation
\[
\sup_{d(\theta,\theta_0)\le\delta}
|\mathbb G_n(m_\theta-m_{\theta_0})|
\]
balanced against curvature of \(P(m_\theta-m_{\theta_0})\).
\end{example}

\begin{example}[estimated nuisance functions]\label{example-estimated-nuisance-functions}
A semiparametric expansion contains
\[
\mathbb G_n(\phi_{\hat\eta}-\phi_{\eta_0}).
\]
If \(\phi_{\hat\eta},\phi_{\eta_0}\) belong to a fixed Donsker class and their \(L^2(P)\) distance tends to zero in probability, asymptotic equicontinuity can make this term \(o_p(1)\). Cross-fitting provides another route by conditionally fixing \(\hat\eta\) on evaluation folds.
\end{example}

### A deterministic-stochastic decomposition

\begin{proposition}[Reference-function decomposition]\label{proposition-reference-function-decomposition}
For integrable functions \(f,f_0\) with finite empirical averages,
\[
P_nf-Pf_0
=(P_n-P)(f-f_0)
+(P_n-P)f_0
+P(f-f_0).
\]
Thus a data-dependent \(f\) is handled by a local empirical-process increment, one fixed-coordinate fluctuation, and a population contrast. For fitted \(f\) this last term can still be random.
\end{proposition}

\begin{proof}
Add and subtract \(Pf\). For the realized function, linearity of integration gives
\[
\begin{aligned}
P_nf-Pf_0
&=(P_n-P)f+P(f-f_0)\\
&=(P_n-P)(f-f_0)+(P_n-P)f_0+P(f-f_0).
\end{aligned}
\]
Here \(Pf\) integrates the realized function over a fresh argument with law \(P\). This identity needs no sample splitting. Setting \(f=f_0\) leaves exactly the fixed-coordinate fluctuation, a useful check.
\end{proof}

The remainder of the note develops the conditions that control each term: weak convergence and measurability first, complexity and maximal inequalities next, refined bootstrap and sequential processes after that, and estimator applications last.

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{bridge-shift}
For square-integrable \(f\), compare \(g=f+3\) with \(f\) under both semimetrics and the empirical process.

\begin{hint}
Both probability measures integrate constants identically.
\end{hint}

\begin{solution}
The difference is the constant three. Its second moment is nine and its variance zero, giving \(d_P=3\) and \(\rho_P=0\). Since \((P_n-P)3=0\), the two empirical coordinates coincide for every sample.
\end{solution}
\end{exercise}
\begin{exercise}\label{split-average}
Let \(h\) be fitted independently of an evaluation sample of size \(n\), with \(Ph^2\to0\) in probability. Show \(\mathbb G_nh\to0\) in probability. Assume measurable evaluations.

\begin{hint}
Condition on the fitted function and separate the event \(Ph^2>\delta\).
\end{hint}

\begin{solution}
Given \(h\), the centered scaled average has mean zero and variance \(Ph^2-(Ph)^2\le Ph^2\) by independence. Conditional Chebyshev on \(Ph^2\le\delta\) gives \(P(|\mathbb G_nh|>\epsilon)\le P(Ph^2>\delta)+\delta/\epsilon^2\). Send \(n\) to infinity for fixed \(\delta\), then send \(\delta\) to zero. The fitted-set example explains why independence matters.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner, *Weak Convergence and Empirical Processes* (1996), §§1.2–1.3 and 2.1, for outer expectation, weak convergence and empirical processes.
- van der Vaart, *Asymptotic Statistics* (1998), Chapters 5 and 19, for M-estimation and empirical-process applications.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
