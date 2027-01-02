---
layout: note-detail
breadcrumb_child_label_en: "1. Overview and roadmap"
breadcrumb_child_label_fr: "1. Vue d'ensemble et feuille de route"
breadcrumb_child_label_zh: "1. 总览与路线图"
note_back_url: "/notes/statistical-decision-theory/"
note_next_url: "/notes/statistical-decision-theory/decision-problems-rules-risks/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Compare experiments by constructing a simulation kernel and bound the risk cost of approximate simulation.
{: .note-learning-goal}

Statistical decision theory asks what can be achieved from an observation, not merely how one chosen estimator behaves. An experiment specifies the available information. A decision problem specifies the action and its consequences. A procedure is evaluated through its entire risk function, so Bayesian averaging, minimax protection, admissibility, testing, estimation, and confidence construction become different operations on the same object.

### Experiments and procedures

\begin{definition}\label{definition-experiments-and-procedures}
Equip \(\Theta\) with a sigma-field and assume \(\theta\mapsto P_\theta(B)\) is measurable for each measurable \(B\). A statistical experiment is
\[
\mathcal E=(\mathcal X,\mathcal A_{\mathcal X},
\{P_\theta:\theta\in\Theta\}),
\]
where \(P_\theta\) is the distribution of the observation \(X\) when the parameter is \(\theta\). A decision problem adds an action space \((\mathbb A,\mathcal A_{\mathbb A})\) and a measurable loss
\[
L:\Theta\times\mathbb A\to[0,\infty].
\]
A randomized decision rule is a Markov kernel
\(\delta:\mathcal X\rightsquigarrow\mathbb A\).
\end{definition}

A kernel assigns a probability measure to each observation, with \(x\mapsto\delta(x,C)\) measurable for every measurable action set \(C\). After observing \(X=x\), the rule draws an action from \(\delta(x,\cdot)\). Nonrandomized rules are the special kernels
\(\delta(x,\cdot)=\delta_{\!a(x)}\). Randomization is mathematically important because it makes the set of attainable risks convex and allows exact boundary calibration in discrete testing problems.

\begin{definition}\label{definition-experiments-and-procedures-2}
The risk and Bayes risk are
\[
R(\theta,\delta)
=
\int_{\mathcal X}\int_{\mathbb A}
L(\theta,a)\,\delta(x,\mathrm{d}a)\,P_\theta(\mathrm{d}x),
\]
\[
r(\Pi,\delta)
=
\int_\Theta R(\theta,\delta)\,\Pi(\mathrm{d}\theta),
\]
for a prior probability measure \(\Pi\).
\end{definition}

The risk function \(R(\cdot,\delta)\) is the procedure's decision-theoretic signature. Pointwise ordering gives domination and admissibility; integration against a prior gives Bayes optimality; taking a supremum gives minimax optimality.

### Information is an ordering of experiments

Suppose \(\mathcal E=\{P_\theta\}\) and \(\mathcal F=\{Q_\theta\}\) share the same parameter set. If a Markov kernel \(K\) transforms \(P_\theta\) exactly into \(Q_\theta\) for every \(\theta\), then any rule available in \(\mathcal F\) can be simulated after observing \(\mathcal E\). Thus \(\mathcal E\) is at least as informative as \(\mathcal F\) for every loss and action space. This is the Blackwell order.

\begin{proposition}\label{proposition-information-is-an-ordering-of-experiments}
If \(Q_\theta=P_\theta K\) for every \(\theta\), then for every decision rule \(\rho\) in \(\mathcal F\), the composed rule
\[
K\rho(x,C)
=
\int K(x,\mathrm{d}y)\rho(y,C)
\]
in \(\mathcal E\) has exactly the same risk:
\[
R_{\mathcal E}(\theta,K\rho)
=R_{\mathcal F}(\theta,\rho).
\]
\end{proposition}

\begin{proof}
First check the proposed rule. For fixed \(x\), integrating \(\rho(y,\mathbb A)=1\) gives total mass one. Countable additivity follows by moving a nonnegative sum through the integral by monotone convergence. For fixed \(C\), approximate the bounded measurable function \(\rho(\cdot,C)\) from below by simple functions. Their integrals against \(K(x,\cdot)\) are measurable in \(x\) by the kernel definition, hence so is their limit.

Fix \(\theta\). The identity \(P_\theta K=Q_\theta\) holds on indicators, hence on nonnegative simple functions by linearity and all nonnegative measurable functions by monotone convergence. Apply it to the conditional loss \(\int L(\theta,a)\rho(y,\mathrm{d}a)\). Nonnegativity permits iterated integration even for infinite risk:
\[
\begin{aligned}
R_{\mathcal E}(\theta,K\rho)
&=
\int P_\theta(\mathrm{d}x)
\int K(x,\mathrm{d}y)
\int L(\theta,a)\rho(y,\mathrm{d}a)\\
&=
\int Q_\theta(\mathrm{d}y)
\int L(\theta,a)\rho(y,\mathrm{d}a)
=R_{\mathcal F}(\theta,\rho).
\end{aligned}
\]

\end{proof}

### Approximate information and asymptotic experiments

Exact simulation is often too rigid. Le Cam's deficiency permits an error:
\[
\delta(\mathcal E,\mathcal F)
=\inf_K\sup_{\theta\in\Theta}
\|P_\theta K-Q_\theta\|_{\mathrm{TV}}.
\]
Use \(\|P-Q\|_{\rm TV}=\sup_B|P(B)-Q(B)|\). If \(0\le L\le1\), the conditional loss \(g(y)=\int L(\theta,a)\rho(y,\mathrm{d}a)\) lies in \([0,1]\). Write \(g(y)=\int_0^1 1\{g(y)>t\}\,\mathrm{d}t\). Tonelli applied separately to the two laws gives
\[
|(P_\theta K)g-Q_\theta g|
\le\int_0^1|(P_\theta K)(g>t)-Q_\theta(g>t)|\,\mathrm{d}t
\le\|P_\theta K-Q_\theta\|_{\rm TV}.
\]
Thus one kernel with uniform error \(\varepsilon\) transfers every rule with at most that risk error. If the infimum is unattained, allow any positive slack. The symmetric distance
\[
\Delta(\mathcal E,\mathcal F)
=\max\{\delta(\mathcal E,\mathcal F),
\delta(\mathcal F,\mathcal E)\}
\]
therefore bounds the risk discrepancy for simulation in either direction.

\begin{workedexample}[A noisy binary report]\label{binary-report}
Let \(\theta\in\{0,1\}\). Experiment \(\mathcal E\) reveals \(\theta\), while \(\mathcal F\) independently flips that bit with probability \(q\in[0,1/2]\). Flipping simulates \(\mathcal F\) exactly, so the forward deficiency is zero. Returning the reported bit estimates \(\theta\) with error \(q\) under both parameters. Its distance from the point mass at the truth is exactly \(q\).

Can another kernel do better in reverse? Let \(a,b\) be the probabilities of returning one after reports zero and one. Under zero-one loss the two risks are
\[
R_0=(1-q)a+qb,\qquad R_1=q(1-a)+(1-q)(1-b).
\]
Their average is \([1+(1-2q)(a-b)]/2\ge q\), since \(a-b\ge-1\). The maximum is at least the average. Thus the reverse deficiency and the minimax error both equal \(q\). The equal prior proves the lower bound and reporting the observation attains it.
\end{workedexample}

\begin{definition}\label{definition-approximate-information-and-asymptotic-experiments}
A sequence of experiments \(\mathcal E_n\) is asymptotically equivalent to \(\mathcal F_n\) if
\[
\Delta(\mathcal E_n,\mathcal F_n)\to0.
\]
It converges weakly to a limit experiment \(\mathcal E\) when its finite collections of likelihood ratios converge in distribution in the sense developed later in this note.
\end{definition}

Asymptotic equivalence transfers all bounded-loss procedures in both directions. Weak convergence of experiments is less uniform but is sufficient for local lower bounds and the transfer of finite decision problems under regularity.

### The Gaussian shift as local canonical form

In a \(p\)-dimensional i.i.d. model satisfying local asymptotic normality at \(\theta_0\) with positive definite information and locally dominated alternatives, fixed local directions \(h\) and parameters
\[
\theta=\theta_0+\frac h{\sqrt n}
\]
produce the likelihood expansion
\[
\log\frac{\mathrm{d}P_{\theta_0+h/\sqrt n}^{\,n}}
{\mathrm{d}P_{\theta_0}^{\,n}}
=h^\top\Delta_n-\frac12h^\top I_{\theta_0}h+o_{P_{\theta_0}}(1),
\qquad
\Delta_n\rightsquigarrow N_p(0,I_{\theta_0}).
\]
The Gaussian experiment matching this expansion observes
\[
Z=I_{\theta_0}h+W,
\qquad W\sim N_p(0,I_{\theta_0}),
\]
or, after whitening, \(I_{\theta_0}^{1/2}h+N_p(0,I_p)\). Indeed subtracting the centered Gaussian log density from the shifted one cancels the common quadratic term and leaves \(h^\top Z-h^\top I_{\theta_0}h/2\). Multiplication by \(I_{\theta_0}^{-1/2}\) transforms the covariance to the identity. The expansion is an assumption here. Later chapters develop its verification and consequences.

### From limit experiments to statistical conclusions

A typical Le Cam argument has five mathematical steps:

1. choose the parameter scale and local parameter set;
2. prove contiguity and joint likelihood-ratio convergence;
3. identify the limit experiment, often Gaussian or Poisson;
4. solve the corresponding limit decision problem;
5. transfer its lower bound or construct a procedure attaining it in the original experiments.

The early chapters develop finite-sample risk geometry and experiment comparison. The middle chapters build contiguity, weak convergence, LAN, Gaussian shifts, convolution, and local asymptotic minimax theory. The final chapters treat non-Gaussian limits, product experiments, empirical-process interfaces, estimators, stopping rules, and a unified transfer scheme.

### Prerequisites and neighboring notes

Measure-theoretic probability, weak convergence, Radon–Nikodym derivatives, conditional expectation, and Gaussian measures are used throughout. The likelihood and estimator expansions are developed from another angle in <a href="{{ '/notes/statistical-inference/' | relative_url }}">Statistical inference</a>. Uniform stochastic arguments are supplied by <a href="{{ '/notes/empirical-processes/' | relative_url }}">Empirical processes</a>, while posterior decisions and Bayesian asymptotics are treated in <a href="{{ '/notes/bayesian-statistics/' | relative_url }}">Bayesian statistics</a>.

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{random-mix}
Mix two rules with probabilities \(p,1-p\) independently of the observation. What happens to the risk function?

\begin{hint}
Condition on the independent coin.
\end{hint}

\begin{solution}
The kernel is \(p\delta_1+(1-p)\delta_2\). Integration first over actions and then over observations gives \(pR(\theta,\delta_1)+(1-p)R(\theta,\delta_2)\) for each parameter. At endpoints just use the selected rule. This proves convexity of attainable finite risk functions.
\end{solution}
\end{exercise}
\begin{exercise}\label{two-flips}
Two independent reporting devices flip a bit in succession, each with probability \(0.1\). Compute the minimax error if only the last bit is observed.

\begin{hint}
A wrong final report requires exactly one flip.
\end{hint}

\begin{solution}
The two disjoint orders have probability \(0.1(0.9)\) each, totaling \(0.18\). This is a binary reporting channel with error below one half. The equal-prior lower bound above applies and reporting the final bit attains \(0.18\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Berger, *Statistical Decision Theory and Bayesian Analysis*, 2nd ed., Chapter 1, for decisions, losses and risk.
- Torgersen, *Comparison of Statistical Experiments* (1991), for randomization and deficiency.
- van der Vaart, *Asymptotic Statistics* (1998), Chapters 7 and 9, for local asymptotic normality and limit experiments.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
