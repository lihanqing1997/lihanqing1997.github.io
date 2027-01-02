---
layout: note-detail
breadcrumb_child_label_en: "9. Deficiency and distance between experiments"
breadcrumb_child_label_fr: "9. Déficience et distance entre expériences"
breadcrumb_child_label_zh: "9. 实验之间的亏损度与距离"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/blackwell-comparison-and-transitions/"
note_next_url: "/notes/statistical-decision-theory/likelihood-ratios-hellinger-geometry/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Bound the cost of simulating an experiment.
{: .note-learning-goal}

Deficiency relaxes exact Blackwell simulation by allowing a uniform total-variation error. It is directional: \(\delta(\mathcal E,\mathcal F)\) measures how well data from \(\mathcal E\) can reproduce \(\mathcal F\). The symmetric Le Cam distance measures approximate equivalence.

### Directional deficiency

\begin{definition}\label{definition-directional-deficiency}
For experiments
\[
\mathcal E=(\mathcal X,\{P_\theta:\theta\in\Theta\}),
\qquad
\mathcal F=(\mathcal Y,\{Q_\theta:\theta\in\Theta\}),
\]
define
\[
\delta(\mathcal E,\mathcal F)
=
\inf_{K:\mathcal X\rightsquigarrow\mathcal Y}
\sup_{\theta\in\Theta}
\|P_\theta K-Q_\theta\|_{\mathrm{TV}}.
\]
The Le Cam distance is
\[
\Delta(\mathcal E,\mathcal F)
=
\max\{\delta(\mathcal E,\mathcal F),
\delta(\mathcal F,\mathcal E)\}.
\]
\end{definition}

Exact Blackwell dominance \(\mathcal E\succeq_B\mathcal F\) is the case
\(\delta(\mathcal E,\mathcal F)=0\), up to closure issues on general spaces. The infimum kernel is an approximate simulator.

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### Risk transfer

\begin{theorem}\label{theorem-risk-transfer}
If
\(\delta(\mathcal E,\mathcal F)\leq\varepsilon\), then for every decision rule \(\rho\) in \(\mathcal F\) and every loss \(0\leq L\leq C\), a rule \(\delta\) in \(\mathcal E\) exists such that
\[
R_{\mathcal E}(\theta,\delta)
\leq
R_{\mathcal F}(\theta,\rho)+C\varepsilon
\quad\text{for every }\theta.
\]
With a kernel attaining error \(\varepsilon\), the absolute risk difference is at most \(C\varepsilon\).
\end{theorem}

\begin{proof}\label{proof-1}
Choose \(K\) with
\(\sup_\theta\|P_\theta K-Q_\theta\|_{\mathrm{TV}}\leq\varepsilon+\eta\), and compose it with \(\rho\). Define
\[
\ell_\theta(y)=\int L(\theta,a)\rho(y,\mathrm{d}a),
\qquad0\leq\ell_\theta\leq C.
\]
Then
\[
|R_{\mathcal E}(\theta,K\rho)
-R_{\mathcal F}(\theta,\rho)|
=
|(P_\theta K-Q_\theta)\ell_\theta|
\leq C(\varepsilon+\eta).
\]
Let \(\eta\downarrow0\). \(\square\)
\end{proof}

\begin{theorem}[randomization criterion]\label{theorem-randomization-criterion}
For finite parameter sets and standard decision spaces,
\[
\delta(\mathcal E,\mathcal F)\leq\varepsilon
\]
if and only if, for every finite action space, every loss
\(0\leq L\leq1\), and every rule \(\rho\) in \(\mathcal F\), there is a rule \(\delta\) in \(\mathcal E\) such that
\[
R_{\mathcal E}(\theta,\delta)
\leq R_{\mathcal F}(\theta,\rho)+\varepsilon
\quad\text{for all }\theta.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-randomization-criterion}
For a finite action set, the randomized rules on the first experiment form a weak-star compact set. Indeed use the average input law as reference. The finitely many action probabilities lie in the unit ball of \(L^\infty\) and satisfy weak-star closed positivity and sum constraints, as tested against nonnegative integrable functions. Banach–Alaoglu gives compactness. Integration against each parameter density is continuous, so attainable risk vectors are compact. Compose with kernels approaching the deficiency and take a convergent risk subsequence. This removes the arbitrary positive slack in the forward implication.

Conversely fix a finite partition of the second observation space and let \(q_{\theta a}\) be its cell probabilities. Let \(C\) be the compact convex set of matrices of action probabilities attainable from the first experiment with these cells as actions. By finite-dimensional minimax,
\[
\min_{p\in C}\max_{\pi,w}\sum_{\theta,a}w_{\theta a}(p_{\theta a}-q_{\theta a})
=\max_{\pi,w}\min_{p\in C}\sum_{\theta,a}w_{\theta a}(p_{\theta a}-q_{\theta a}),
\]
where \(\pi\) is a probability vector and \(0\le w_{\theta a}\le\pi_\theta\). These constraints are compact and convex. The left inner maximum equals the largest row total variation by choosing a single row and its positive differences. The right inner minimum is at most \(\varepsilon\) by the risk hypothesis for loss \(w_{\theta a}/\pi_\theta\) (zero in a zero-weight row) and the rule reporting the observed cell.

To recover the original experiment, take its average law \(\mu\). Each density relative to \(\mu\) is bounded by the number of parameters. Partition simultaneously by bins of length \(\eta\) for these finitely many densities. On a reported cell draw from \(\mu\) conditioned on that cell, using any law on null cells. With exact cell probabilities this replaces each density by its cell average, changing total variation by at most \(\eta/2\). With simulated cells add at most \(\varepsilon\) by contraction. Let \(\eta\) decrease to zero in the infimum over kernels.
\end{proof}

The forward implication is the risk-transfer theorem. The converse uses separation: if no kernel simulates \(\mathcal F\) within \(\varepsilon\), a bounded finite decision problem separates \(Q\) from the convex set of approximate garblings of \(P\). Deficiency is therefore exactly a worst-case decision-theoretic loss, not merely a convenient probability metric.

### Triangle inequality

\begin{proposition}\label{proposition-triangle-inequality}
For experiments on the same parameter set,
\[
\delta(\mathcal E,\mathcal G)
\leq
\delta(\mathcal E,\mathcal F)
+\delta(\mathcal F,\mathcal G),
\]
and consequently \(\Delta\) is a pseudometric.
\end{proposition}

\begin{proof}\label{proof-2}
Choose kernels \(K\) from
\(\mathcal E\) to \(\mathcal F\) and \(L\) from \(\mathcal F\) to \(\mathcal G\). Data processing for total variation gives
\[
\begin{aligned}
\|P_\theta KL-R_\theta\|_{\mathrm{TV}}
&\leq
\|(P_\theta K-Q_\theta)L\|_{\mathrm{TV}}
+\|Q_\theta L-R_\theta\|_{\mathrm{TV}}\\
&\leq
\|P_\theta K-Q_\theta\|_{\mathrm{TV}}
+\|Q_\theta L-R_\theta\|_{\mathrm{TV}}.
\end{aligned}
\]
Take suprema and infima. Symmetrizing proves the triangle inequality for \(\Delta\). \(\square\)
\end{proof}

### Product experiments

\begin{proposition}\label{proposition-product-experiments}
If
\(\mathcal E_i,\mathcal F_i\) share parameter \(\theta\), then
\[
\Delta(\mathcal E_1\otimes\mathcal E_2,
\mathcal F_1\otimes\mathcal F_2)
\leq
\Delta(\mathcal E_1,\mathcal F_1)
+\Delta(\mathcal E_2,\mathcal F_2).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-product-experiments}
Choose for each coordinate a forward kernel within \(\eta\) of its deficiency. Their independent product sends a product input to the product of the simulated laws. Insert the intermediate product with only the first factor replaced by the target. A common probability factor preserves total variation by integration over sections and testing cylindrical events. The triangle inequality thus bounds the product error by the sum of the two errors. Take the supremum over the common parameter and let \(\eta\) decrease to zero. Repeat in reverse and bound both sums by the sum of the two symmetric distances.
\end{proof}

Use product kernels and the tensorization inequality
\[
\|P_1\otimes P_2-Q_1\otimes Q_2\|_{\mathrm{TV}}
\leq
\|P_1-Q_1\|_{\mathrm{TV}}
+\|P_2-Q_2\|_{\mathrm{TV}}.
\]
The bound is useful for assembling asymptotic equivalences block by block, though a linear accumulation can be too crude when the number of blocks grows.

### Restricted parameter sets

\begin{proposition}\label{proposition-restricted-parameter-sets}
If
\(\Theta_0\subset\Theta\), then
\[
\delta(\mathcal E|_{\Theta_0},\mathcal F|_{\Theta_0})
\leq
\delta(\mathcal E,\mathcal F).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-restricted-parameter-sets}
Every kernel for the full experiment is still available on restriction. Its largest error on the subset is bounded by its largest error over the original space. Take the infimum over kernels on both sides.
\end{proof}

Local asymptotic theory exploits this monotonicity by restricting to
\(\theta_0+r_n^{-1}K\) for compact \(K\). Uniform global equivalence may fail even when every bounded local parameter set is asymptotically equivalent to a Gaussian shift.

### Bounding deficiency through explicit approximations

To prove \(\delta(\mathcal E,\mathcal F)\leq\varepsilon\), one constructs a kernel and bounds total variation. Common tools include:

\[
\|P-Q\|_{\mathrm{TV}}
\leq H(P,Q),
\qquad
\|P-Q\|_{\mathrm{TV}}
\leq\sqrt{\tfrac12D_{\mathrm{KL}}(P\|Q)},
\]
under the convention
\[
H^2(P,Q)=\int(\sqrt p-\sqrt q)^2\,\mathrm{d}\mu.
\]
Couplings give another route:
\[
\|P-Q\|_{\mathrm{TV}}
=\inf_{\mathcal L(X)=P,\mathcal L(Y)=Q}P(X\ne Y).
\]

### Asymptotic equivalence

\begin{theorem}\label{theorem-asymptotic-equivalence}
If
\[
\Delta(\mathcal E_n,\mathcal F_n)\to0,
\]
then every sequence of decision rules with uniformly bounded losses can be transferred between the experiments with uniformly vanishing risk difference. In particular, their Bayes and minimax values differ by \(o(1)\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-asymptotic-equivalence}
For each direction choose a simulation kernel with uniform total variation error at most \(\Delta_n+1/n\). Compose with the requested rule. If loss has magnitude at most \(C\), its conditional average has range length at most \(2C\). Hence the uniform risk difference is at most \(2C(\Delta_n+1/n)\). Prior averaging and taking worst-case risk both preserve this bound. Taking infima and using the reverse simulation gives the two-sided value comparison.
\end{proof}

This is stronger than saying that one statistic has the same limiting distribution in both models. Asymptotic equivalence transfers the entire bounded-loss decision theory, including procedures not known when the equivalence is proved.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A binary symmetric channel with error 0.2 is exactly simulated from a noiseless bit by flipping it. The forward deficiency is zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the reverse deficiency.

\begin{hint}
Use equal-prior testing as a lower bound.
\end{hint}

\begin{solution}
Reporting the noisy bit unchanged costs 0.2 in worst total variation. No rule has average classification error below 0.2 because the observed bit has posterior mass 0.8. Since maximum error dominates average error, the bound is sharp.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Blackwell (1953), *Equivalent Comparisons of Experiments*. Compare exact randomization with approximation in total variation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
