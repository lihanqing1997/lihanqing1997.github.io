---
layout: note-detail
breadcrumb_child_label_en: "33. Synthesis: from experiments to procedures"
breadcrumb_child_label_fr: "33. Synthèse : des expériences aux procédures"
breadcrumb_child_label_zh: "33. 总结：从实验到程序"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/random-sample-sizes-and-stopping-rules/"
note_kind: chapter
note_chapter: 33
---
{% capture lesson %}

**Learning goal.** Translate a uniform simulation error to a decision guarantee.
{: .note-learning-goal}

The organizing object is the experiment. Estimators, tests, confidence sets, posterior actions, and stopping rules are procedures that act on it. Once experiments can be compared or shown to converge, decision results can be transferred without rederiving every procedure from first principles.

### Exact simulation

\begin{theorem}\label{theorem-exact-simulation}
If
\[
Q_\theta=P_\theta K
\quad\text{for all }\theta,
\]
then every rule \(\rho\) in \(\mathcal F=\{Q_\theta\}\) has a rule
\(K\rho\) in \(\mathcal E=\{P_\theta\}\) with identical risk function. If kernels exist in both directions, the experiments have identical attainable risk sets for every decision problem.
\end{theorem}

\begin{proof}\label{proof-of-theorem-exact-simulation}
For any measurable action set \(A\), iterated integration gives \((P_\theta K)\rho(A)=P_\theta(K\rho)(A)\). The left side equals \(Q_\theta\rho(A)\) by simulation. Thus action distributions agree, and integrating the loss gives equal risks whenever defined. Simulating in each direction yields both inclusions of the risk sets.
\end{proof}

Sufficient statistics, deterministic coarsenings, noisy channels, and randomized transformations are all instances of this theorem.

### Approximate simulation

\begin{theorem}\label{theorem-approximate-simulation}
If
\[
\delta(\mathcal E_n,\mathcal F_n)\leq\varepsilon_n,
\]
then every rule in \(\mathcal F_n\) under loss \(0\leq L\leq C\) can be simulated in \(\mathcal E_n\) with risk error at most \(C(\varepsilon_n+\eta)\) for any \(\eta>0\), uniformly in the parameter. If the infimum is attained one may set \(\eta=0\). If
\[
\Delta(\mathcal E_n,\mathcal F_n)\to0,
\]
all bounded-loss decision values and procedures transfer asymptotically in both directions.
\end{theorem}

\begin{proof}\label{proof-of-theorem-approximate-simulation}
Choose a kernel within \(\eta\) of the deficiency infimum. At parameter \(\theta\) average the loss under the proposed action kernel conditional on its input. This gives a function valued in \([0,C]\). Its expectations under the target and simulated laws differ by at most \(C\) times their total variation. The composed rule attains exactly the simulated expectation. In the two-way limit choose \(\eta=1/n\) for each direction. Taking prior means or suprema and then infima preserves the uniform bound.
\end{proof}

This is the strongest reusable conclusion in the note. It applies to procedures not specified when asymptotic equivalence was proved.

### Weak convergence and lower bounds

\begin{theorem}\label{theorem-weak-convergence-and-lower-bounds}
If every finite local subexperiment of \(\mathcal E_n\) converges weakly to a limit experiment \(\mathcal E\), then for every finite prior and bounded loss,
\[
\liminf_n
\inf_{\delta_n}r_{\mathcal E_n}(\pi,\delta_n)
\geq
\inf_\delta r_{\mathcal E}(\pi,\delta).
\]
Maximizing these Bayes lower bounds over increasingly rich finite priors yields local minimax lower bounds.
\end{theorem}

\begin{proof}\label{proof-of-theorem-weak-convergence-and-lower-bounds}
Restrict to the support of the prior and take its predictive mixture over the positive weights as reference. The posterior probability vector lies in the compact simplex. Its law converges under weak convergence of the finite experiments since it is the vector of likelihood ratios against that mixture times the prior weights. The optimal conditional value \(v(p)=\inf_a\sum_j p_jL(j,a)\) is Lipschitz in the sum norm with constant \(\sup|L|\). Its expectation equals the optimal Bayes risk even without a measurable exact minimizer.

Indeed cover the simplex by finitely many small balls and choose a near-minimizing action at each center. Partition by the first covering ball and use its action. The excess risk is bounded by the center tolerance plus twice the Lipschitz constant times the radius. Send both to zero. Convergence of the expectations of \(v\) proves the bound. Each such average is bounded by the maximum over the same finite set, yielding the minimax comparison.
\end{proof}

Weak convergence is enough for lower bounds because a finite prior sees only a finite subexperiment. Constructive upper bounds generally require an explicit estimator, test, or reverse simulation.

### The regular LAN route

For a smooth finite-dimensional model, the complete argument is:

1. verify DQM and identify the score \(\dot\ell_{\theta_0}\);
2. derive LAN with   \[   \Delta_n=n^{-1/2}\sum_i\dot\ell_{\theta_0}(X_i),   \qquad I=P\dot\ell\dot\ell^\top;   \]
3. use Le Cam's first lemma for mutual contiguity;
4. use the third lemma to obtain local mean shifts;
5. solve the Gaussian shift decision problem;
6. derive minimax and convolution lower bounds;
7. construct an efficient one-step, likelihood, or influence-function procedure;
8. verify uniform integrability so distributional limits become risk limits.

### The nonregular route

When DQM fails, first determine the correct local scale and likelihood-ratio limit. Boundary counts may give Poisson experiments; change points may give compound-Poisson processes; random information gives LAMN; inequality constraints give Gaussian cone experiments. Applying a Gaussian root-\(n\) recipe before identifying the experiment leads to incorrect rates and reference laws.

### From lower bound to attained procedure

\begin{proposition}[attainment template]\label{proposition-attainment-template}
Suppose a limit experiment has optimal rule \(\delta^*\) with bounded continuous risk, and kernels
\(K_n:\mathcal E_n\rightsquigarrow\mathcal E\) satisfy
\[
\sup_{\theta\in\Theta_n}
\|P_{n,\theta}K_n-Q_\theta\|_{\mathrm{TV}}\to0.
\]
Then the composed rules
\[
\delta_n=K_n\delta^*
\]
attain the limit risk uniformly on \(\Theta_n\).
\end{proposition}

\begin{proof}\label{proof-1}
Under \(P_{n,\theta}\), the simulated limit observation has law within \(o(1)\) total variation of \(Q_\theta\). The expected bounded loss after applying \(\delta^*\) therefore differs by \(o(1)\), uniformly in \(\theta\). \(\square\)
\end{proof}

In practice one often cannot write \(K_n\) explicitly. An asymptotically sufficient central sequence, one-step estimator, multiplier process, or transformed point process acts as a constructive surrogate.

### Four distinct claims

The following should not be conflated:

1. **statistic convergence:** one chosen statistic has a limit law;
2. **weak experiment convergence:** all finite likelihood-ratio coordinates converge;
3. **asymptotic equivalence:** Le Cam distance tends to zero;
4. **procedure optimality:** a rule attains a specified Bayes, minimax, admissibility, or constrained criterion.

Each successive claim contains more decision-theoretic information and needs stronger proof.

### Risk diagnostics

Before declaring a procedure optimal, specify:

1. the parameter set and local scaling;
2. the action space and loss;
3. whether risk is pointwise, Bayes, minimax, or constrained;
4. whether convergence is pointwise or uniform in local parameters;
5. whether the loss is bounded or requires moment convergence;
6. whether competitors are all rules, regular rules, equivariant rules, or a smaller class.

Efficiency among regular estimators, unrestricted minimaxity, and admissibility are genuinely different conclusions, as the Hodges and James–Stein examples demonstrate.

### Interfaces across the notes

<a href="{{ '/notes/probability-theory/' | relative_url }}">Probability theory</a> supplies Radon–Nikodym derivatives, weak convergence, martingales, Gaussian and Poisson limits. <a href="{{ '/notes/statistical-inference/' | relative_url }}">Statistical inference</a> develops estimators, tests, confidence sets, robustness, and semiparametric efficiency. <a href="{{ '/notes/empirical-processes/' | relative_url }}">Empirical processes</a> proves the uniform laws and random-index controls needed for rich models. <a href="{{ '/notes/bayesian-statistics/' | relative_url }}">Bayesian statistics</a> develops posterior contraction and decision procedures beyond the local parametric setting.

### Primary sources

The experiment-comparison and asymptotic-decision framework follows Le Cam's *Asymptotic Methods in Statistical Decision Theory*. For modern finite-dimensional LAN, convolution, and minimax formulations, van der Vaart's *Asymptotic Statistics* is a complementary route. Complete-class, invariance, and shrinkage arguments belong to the classical decision-theory literature initiated by Wald, Blackwell, Hunt, Stein, and their successors.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At total variation error 0.03 a loss taking values from 0 to 20 has expectation error at most 0.6. This follows by applying the unit bound to loss divided by 20.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does this work unchanged for unbounded squared error?

\begin{hint}
Move a small mass very far away.
\end{hint}

\begin{solution}
Compare a point mass at zero with mass \(1-\epsilon\) at zero and \(\epsilon\) at \(1/\epsilon\). Their variation is \(\epsilon\) but the second moments differ by \(1/\epsilon\), which diverges.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapters 8–9 on decision bounds from limit experiments.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
