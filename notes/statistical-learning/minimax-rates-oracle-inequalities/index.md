---
layout: note-detail
breadcrumb_child_label_en: "23. Minimax rates and oracle inequalities"
breadcrumb_child_label_fr: "23. Vitesses minimax et inégalités oracle"
breadcrumb_child_label_zh: "23. Minimax 速率与 oracle 不等式"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/nonconvex-sparse-penalties/"
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

**Learning goal.** Balance approximation and estimation error.
{: .note-learning-goal}

### Sparse minimax rate

\begin{theorem}\label{theorem-sparse-minimax-rate}
In Gaussian sparse linear regression with \(s\)-sparse \(\beta^*\), the prediction and estimation rates contain the complexity term \(s\log(p/s)\). A canonical squared-error rate is
\[
{\sigma^2s\log(p/s)\over n}
\]
up to design constants.
\end{theorem}

\begin{proof}
The upper bound comes from penalized estimators or Bayesian contraction: estimate \(s\) coefficients and pay a model-search price \(\log {p\choose s}\asymp s\log(p/s)\). The lower bound follows by packing many \(s\)-sparse vectors separated in loss and applying Fano's inequality.
\end{proof}

### Oracle inequalities

\begin{definition}\label{definition-oracle-inequalities}
An oracle inequality compares an estimator with the best candidate in a class:
\[
R(\hat f)\le C\inf_{m\in\mathcal M}\{R(f_m)+\operatorname{pen}(m)\}+r_n.
\]
\end{definition}

\begin{proposition}\label{proposition-oracle-inequalities}
For Lasso-type estimators, the oracle term balances approximation by a sparse vector and stochastic complexity of the chosen support.
\end{proposition}

\begin{remark}\label{remark-oracle-inequalities}
Minimax rates answer what no method can uniformly beat. Oracle inequalities answer whether an adaptive method behaves nearly as well as the best sparse approximation chosen with hindsight.
\end{remark}

### Fano lower bound template

\begin{theorem}\label{theorem-fano-lower-bound-template}
If one can construct an \(s\)-sparse packing \(\{\beta^1,\ldots,\beta^M\}\) with pairwise loss separation \(2\delta\) and average KL divergence at most \(\alpha\log M\) for \(\alpha\lt1\), then every estimator has worst-case risk at least a constant multiple of \(\delta\).
\end{theorem}

\begin{proof}
Estimating \(\beta\) would identify the packing index up to small error. Fano's inequality lower-bounds the probability of misidentifying that index when the KL information is smaller than the logarithmic packing size. Loss separation converts identification error into estimation risk.
\end{proof}

### Minimax decision criteria

\begin{definition}\label{definition-minimax-decision-criteria}
For experiments
\(\{P_\theta^{(n)}:\theta\in\Theta\}\), estimators
\(\widehat\theta\), and loss \(L\), the minimax risk is
\[
\mathcal R_n^*(\Theta,L)
=\inf_{\widehat\theta}
\sup_{\theta\in\Theta}
\mathbb E_\theta L(\widehat\theta,\theta).
\]
A sequence \(r_n\) is a minimax rate if
\(0<\liminf\mathcal R_n^*/r_n\le
\limsup\mathcal R_n^*/r_n<\infty\).
\end{definition}

An upper bound exhibits an estimator. A lower bound quantifies over every measurable estimator. Matching them under the same loss, parameter class, and asymptotic regime establishes optimality.

### Le Cam's two-point method

\begin{theorem}\label{theorem-le-cam-s-two-point-method}
If
\(d(\theta_0,\theta_1)\ge2\delta\), then for every estimator
\[
\max_{j=0,1}
P_{\theta_j}\{d(\widehat\theta,\theta_j)\ge\delta\}
\ge\frac{1-\|P_{\theta_0}-P_{\theta_1}\|_{\mathrm{TV}}}{2}.
\]
Hence squared-distance risk is at least
\[
\frac{\delta^2}{2}
\{1-\|P_{\theta_0}-P_{\theta_1}\|_{\mathrm{TV}}\}.
\]
\end{theorem}

\begin{proof}
The radius-\(\delta\) balls about
\(\theta_0,\theta_1\) are disjoint. Use \(\widehat\theta\) to test which ball it enters. The sum of errors of every test is at least
\(1-\|P_{\theta_0}-P_{\theta_1}\|_{\mathrm{TV}}\). At least one error probability is half that sum. On an error event the estimator distance is at least \(\delta\), giving the risk statement.
\end{proof}

### Assouad's hypercube lemma

\begin{theorem}\label{theorem-assouad-s-hypercube-lemma}
Let
\(\theta_\omega\), \(\omega\in\{-1,1\}^m\), satisfy
\[
L(\theta_\omega,\theta_{\omega'})
\ge a\,d_H(\omega,\omega').
\]
If experiments associated with neighboring vertices have total variation at most \(\alpha<1\), then
\[
\inf_{\widehat\theta}\sup_\omega
\mathbb E_\omega L(\widehat\theta,\theta_\omega)
\ge\frac{am}{2}(1-\alpha)
\]
up to the coordinate-decoding convention.
\end{theorem}

\begin{proof}[Proof outline.]
Decode each bit of
\(\omega\) from \(\widehat\theta\). The loss lower bound converts estimation loss into \(a\) times the number of incorrect bits. Average over the uniform hypercube prior. For each coordinate, condition on the others and apply Le Cam's bound to the two neighboring mixture distributions. Sum the coordinate errors.
\end{proof}

### Fano's inequality in metric form

\begin{theorem}\label{theorem-fano-s-inequality-in-metric-form}
Let
\(\theta_1,\ldots,\theta_M\) be \(2\delta\)-separated under \(d\), and let
\(\overline P=M^{-1}\sum_jP_{\theta_j}\). Then
\[
\inf_{\widehat\theta}\sup_j
P_{\theta_j}\{d(\widehat\theta,\theta_j)\ge\delta\}
\ge1-\frac{M^{-1}\sum_j
\operatorname{KL}(P_{\theta_j}\|\overline P)+\log2}{\log M}.
\]
\end{theorem}

\begin{proof}
Map any estimator to the nearest packing point. If its distance from the truth is below \(\delta\), separation guarantees correct decoding. Under a uniform random packing index \(J\), Fano's information inequality gives
\(P(\widehat J\ne J)\ge1-\{I(J;X)+\log2\}/\log M\).
Mutual information is the average KL divergence to \(\overline P\), and worst-case error dominates average error.
\end{proof}

### Sparse Gaussian sequence lower bound

\begin{theorem}\label{theorem-sparse-gaussian-sequence-lower-bound}
In
\[
Y=\theta+\frac{\sigma}{\sqrt n}Z,\qquad Z\sim N_p(0,I_p),
\]
over \(\Theta_s=\{\theta:\|\theta\|_0\le s\}\), \(1\le s\le p/2\),
\[
\inf_{\widehat\theta}\sup_{\theta\in\Theta_s}
\mathbb E_\theta\|\widehat\theta-\theta\|_2^2
\asymp\frac{\sigma^2s\log(ep/s)}{n}.
\]
\end{theorem}

\begin{proof}
For the lower bound, the
Varshamov-Gilbert lemma supplies \(M\ge\exp\{cs\log(ep/s)\}\) binary
\(s\)-sparse vectors with Hamming separation \(cs\). Multiply them by
\(a\), where \(a^2\asymp\sigma^2\log(ep/s)/n\) with a small constant. Pairwise squared separation is of order \(sa^2\), while KL divergence from zero is
\(nsa^2/(2\sigma^2)\lesssim\log M\). Fano yields the lower rate.
For the upper bound, hard-threshold each \(Y_j\) at
\(t\asymp\sigma\sqrt{\log(ep/s)/n}\). Gaussian tail integration bounds false positives, missed signals, and retained-coordinate variance by \(O(st^2)\).
\end{proof}

### Sparse linear-regression minimax rate

\begin{theorem}\label{theorem-sparse-linear-regression-minimax-rate}
Suppose the fixed design satisfies
\[
\kappa_-^2\|\Delta\|_2^2
\le\frac1n\|X\Delta\|_2^2
\le\kappa_+^2\|\Delta\|_2^2
\]
for every \(2s\)-sparse \(\Delta\). Then prediction risk over \(s\)-sparse coefficients has minimax order
\[
\frac{\sigma^2s\log(ep/s)}{n},
\]
up to constants depending on \(\kappa_\pm\).
\end{theorem}

\begin{proof}[Proof outline.]
Penalized least squares or Lasso under restricted curvature gives the upper bound. For the lower bound, embed the sparse sequence packing. Sparse eigenvalues convert coefficient separation into prediction separation, while Gaussian-regression KL is
\(\|X(\beta-\beta')\|^2/(2\sigma^2)\); the upper sparse eigenvalue keeps it within Fano's information budget.
\end{proof}

### Exact and weak oracle inequalities

\begin{definition}\label{definition-exact-and-weak-oracle-inequalities}
An exact oracle inequality has leading constant one:
\[
R(\widehat f)\le
\inf_{f\in\mathcal F}\{R(f)+\operatorname{pen}(f)\}+r_n.
\]
A weak oracle inequality allows a constant \(C>1\) before comparator risk. A sharp inequality has \(C=1+o(1)\).
\end{definition}

The distinction matters under misspecification. Multiplying approximation error by a fixed \(C>1\) can dominate the stochastic rate, even when both inequalities look similar in a correctly specified sparse model.

### An aggregation oracle inequality

\begin{theorem}\label{theorem-an-aggregation-oracle-inequality}
For i.i.d. observations \(Z_t\), a bounded loss \(\ell(f,Z_t)\) with \(f\mapsto e^{-\eta\ell(f,Z_t)}\) concave on a convex prediction space, positive prior weights summing to one, and fixed finite candidates \(f_1,\ldots,f_M\), exponential aggregation with prior \(\pi\) satisfies
\[
\mathbb ER(\widehat f)
\le\inf_{1\le j\le M}
\left\{R(f_j)+\frac{\log(1/\pi_j)}{\eta n}\right\}
\]
for an admissible exp-concavity parameter \(\eta\), under the standard online-to-batch construction.
\end{theorem}

\begin{proof}
Define \(S_{tj}=\sum_{i=1}^t\ell(f_j,Z_i)\), \(W_t=\sum_j\pi_j e^{-\eta S_{tj}}\), with \(S_{0j}=0\) and \(W_0=1\). Before observation \(t\), predict
\(g_t=\sum_j\pi_j e^{-\eta S_{t-1,j}}f_j/W_{t-1}\).
Concavity gives \(e^{-\eta\ell(g_t,Z_t)}\ge W_t/W_{t-1}\). Taking negative logs and summing telescopes:
\[
\sum_t\ell(g_t,Z_t)\le-\eta^{-1}\log W_n
\le S_{nj}+\eta^{-1}\log(1/\pi_j)
\]
for every \(j\), using just its term in the sum. Conditional on past data, \(g_t\) is fixed and \(Z_t\) independent with the population law, hence conditional expected loss equals \(R(g_t)\). Exp-concavity implies convexity of the loss by the weighted arithmetic-geometric mean inequality. Therefore \(\widehat f=n^{-1}\sum_t g_t\) has risk at most the average risk. Take expectations, divide by \(n\) and minimize over \(j\).
\end{proof}

### Adaptation costs

\begin{remark}\label{remark-adaptation-costs}
An adaptive procedure competes over many smoothness levels, sparsity values, or model dimensions. Sometimes the oracle penalty already pays the necessary search cost and adaptation is rate-free; sometimes a logarithmic loss is unavoidable; for honest confidence sets adaptation may be impossible without self-similarity or separation. Estimation, selection, and uncertainty are distinct decision problems.
\end{remark}

### Coordinates of a rate theorem

A complete minimax claim records the parameter class, observation experiment, loss, normalization, asymptotic regime, upper-bound estimator, and lower-bound reduction. A displayed rate without these coordinates is not a theorem: \(s\log p/n\), for example, may denote prediction loss, coefficient loss under restricted eigenvalues, or merely a complexity penalty, and those statements require different assumptions.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For bound \(k^{-2}+k/n\), balancing gives \(k\asymp n^{1/3}\) and error order \(n^{-2/3}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does this establish a minimax rate?

\begin{hint}
Distinguish a bound for one estimator from a bound over all estimators.
\end{hint}

\begin{solution}
It supplies an upper rate if the bound holds uniformly. A matching lower bound must rule out faster worst-case performance for every estimator before minimax optimality follows.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Tsybakov, *Introduction to Nonparametric Estimation*, Chapter 2 on minimax lower bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
