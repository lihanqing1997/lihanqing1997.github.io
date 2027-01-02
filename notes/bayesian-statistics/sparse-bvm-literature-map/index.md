---
layout: note-detail
breadcrumb_child_label_en: "36. Sparse BvM literature map"
breadcrumb_child_label_fr: "36. Carte de la littérature BvM parcimonieuse"
breadcrumb_child_label_zh: "36. 稀疏 BvM 文献图谱"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/sparse-bvm-high-dimensional-posterior-normality/"
note_next_url: "/notes/bayesian-statistics/bayesian-glms-high-dimensional-likelihoods/"
note_kind: chapter
note_chapter: 36
---
{% capture lesson %}

**Learning goal.** Compare the targets of two posterior limit theorems.
{: .note-learning-goal}

### Classical to sparse

This page is a map for answering literature questions in seminars. It does not replace reading the papers; it records what role each line of work plays in a defense of sparse Bayesian asymptotics.

\begin{remark}\label{proposition-classical-to-sparse}
Classical parametric BvM proves posterior normality in fixed dimension. Semiparametric BvM studies finite-dimensional functionals in infinite-dimensional models. Sparse BvM studies a finite-dimensional parameter whose effective dimension is unknown and selected from a high-dimensional ambient space.
\end{remark}

\begin{remark}\label{remark-classical-to-sparse}
Castillo-Nickl type results are central for understanding when Bayesian credible sets have frequentist meaning in nonparametric and high-dimensional settings. Ghosal-Ghosh-van der Vaart type contraction theory supplies the testing-prior-mass machinery behind concentration. Spokoiny-style finite-sample likelihood theory supplies uniform quadratic expansions beyond classical fixed-dimensional asymptotics.
\end{remark}

### Comparison questions

\begin{definition}\label{definition-comparison-questions}
A comparison with an existing BvM theorem should identify four objects: the model class, the prior class, the metric or functional receiving Gaussian approximation, and the regime of \(n,p,s\).
\end{definition}

\begin{proposition}\label{proposition-comparison-questions}
For a sparse GLM BvM result, the natural comparison axes are: Gaussian linear model versus GLM likelihood, exact support recovery versus marginal functional normality, fixed support size versus growing sparsity, and asymptotic LAN versus nonasymptotic likelihood control.
\end{proposition}

\begin{proof}\label{proof-1}
Each axis changes one mathematical obstruction. GLM likelihoods require curvature control depending on the link. Support uncertainty changes mixture weights. Growing sparsity changes normal approximation dimension. Nonasymptotic control changes the statement from pointwise LAN to uniform high-probability quadratic approximation.
\end{proof}

### Questions that organize the literature

\begin{definition}\label{definition-questions-that-organize-the-literature}
Sparse BvM papers differ by target: full vector posterior, low-dimensional linear functional, prediction, selected model posterior, or debiased one-step marginal.
\end{definition}

\begin{proposition}\label{proposition-questions-that-organize-the-literature}
With continuous slabs, total variation convergence to an oracle Gaussian supported on exactly the true coordinates requires selection consistency. A Gaussian marginal on one common coordinate alone does not imply this.
\end{proposition}

\begin{proof}\label{proof-of-proposition-questions-that-organize-the-literature}
Take the event that the coefficient vector lies in the coordinate plane of the true support with every active coordinate nonzero. A nonsingular Gaussian on that plane gives it probability one. Under continuous slabs the posterior probability of this event is the true support weight. Total variation is at least the discrepancy on that event. In contrast, two models can give exactly the same marginal for a common coordinate while disagreeing about every other inclusion. Their mixture preserves that marginal regardless of their weights.
\end{proof}

\begin{remark}\label{remark-questions-that-organize-the-literature}
A useful reading order is: posterior contraction, selection consistency, LAN on sparse neighborhoods, BvM on the oracle model, then variants that relax selection by targeting functionals.
\end{remark}

### Four mathematical objects to separate

\begin{definition}\label{definition-four-mathematical-objects-to-separate}
Sparse posterior theory can target:

1. the parameter law \(\Pi(\beta\mid X)\);
2. the support law \(\Pi(S\mid X)\);
3. a functional pushforward \(\Pi(a^\top\beta\in\cdot\mid X)\);
4. the predictive law \[ p(\widetilde y\mid X) =\int p_\beta(\widetilde y)\Pi(\mathrm{d}\beta\mid X). \]

Each lives in a different metric and can have a different asymptotic limit.
\end{definition}

### Canonical implication chain

\begin{proposition}\label{proposition-canonical-implication-chain}
A typical oracle BvM proof decomposes into:

\[
\text{testing + prior mass}
\Longrightarrow
\text{contraction},
\]
\[
\text{contraction + complexity prior}
\Longrightarrow
\text{dimension control},
\]
\[
\text{dimension control + beta-min}
\Longrightarrow
\text{selection},
\]
\[
\text{selection + uniform sparse LAN + slab flatness}
\Longrightarrow
\text{oracle BvM}.
\]
None of the reverse implications holds in general.
\end{proposition}

\begin{proof}[Explanation.]\label{proof-2}
Each arrow adds a new property: local metric concentration, combinatorial control, testing separation of zero and nonzero coordinates, and second-order likelihood shape. Counterexamples are obtained by respectively using diffuse model-size priors, sub-threshold signals, or nonregular likelihoods while retaining earlier properties.
\end{proof}

### Regime table

For every theorem, record the asymptotic regime:

- sample size \(n\), ambient dimension \(p_n\), and sparsity \(s_n\);
- fixed or random design and its normalization;
- known or unknown noise/dispersion;
- minimum signal and restricted eigenvalue constants;
- slab scale and model-size prior;
- pointwise or uniform truth class;
- total variation, Wasserstein, bounded-Lipschitz, or moment convergence.

A statement such as “the posterior is asymptotically normal” is incomplete until all seven coordinates are specified.

### Three common BvM forms

\begin{definition}\label{definition-three-common-bvm-forms}
1. *Oracle conditional BvM:* \[ \Pi\{\sqrt n(\beta_{S_0}-\widehat\beta_{S_0}) \in\cdot\mid S_0,X\} \approx N(0,I_{S_0}^{-1}). \]
2. *Mixture BvM:* \[ \Pi(\mathrm{d}\beta\mid X) \approx\sum_Sw_SN_S(\widehat\beta_S,I_S^{-1}/n). \]
3. *Functional BvM:* \[ \Pi\{\sqrt n(\psi(\beta)-\widehat\psi) \in\cdot\mid X\} \approx N(0,V_\psi). \]
\end{definition}

The first becomes a full posterior result only after selection consistency. The second preserves model uncertainty. The third can hold when the first two fail, provided nuisance bias is removed.

### Proof obligations by result type

\begin{remark}\label{proposition-proof-obligations-by-result-type}
- One common contraction proof uses prior thickness, tests, and sieve complexity.
- One approach to selection compares posterior odds over underfitted and overfitted models separately.
- A likelihood-based oracle BvM argument typically checks uniform local quadratic expansion and prior flatness on the selected model.
- A functional BvM argument may identify an efficient or debiasing direction and control product remainders.
- For a computed variational BvM approximation, check approximation and optimization gaps at the BvM scale.
\end{remark}

### Underfitting and overfitting arguments

\begin{lemma}\label{lemma-underfitting-and-overfitting-arguments}
In sparse model selection, wrong supports split into:

- *underfitted supports* \(S\nsupseteq S_0\), where one seeks likelihood separation due to omitted signal;
- *overfitted supports* \(S\supsetneq S_0\), where one seeks model prior and marginal-likelihood dimension penalties.
\end{lemma}

\begin{proof}\label{proof-of-lemma-underfitting-and-overfitting-arguments}
For any wrong set \(S\), either \(S_0\subseteq S\) or at least one active coordinate is absent. In the former case inclusion is strict since the sets differ. The alternatives are disjoint. Neither classification by itself guarantees a posterior odds penalty.
\end{proof}

This split is mathematically useful because beta-min controls the first class, while complexity priors and slab concentration control the second. A proof that bounds only all wrong models together often hides which assumption pays which combinatorial cost.

### Uniformity near the selection boundary

\begin{remark}\label{remark-uniformity-near-the-selection-boundary}
Pointwise oracle BvM can hold for every fixed sparse vector with nonzero coefficients while failing uniformly as a coefficient approaches zero. At the \(n^{-1/2}\) or
\(\sqrt{\log p/n}\) boundary, the limit is a nonregular mixture between inclusion and exclusion. Honest inference must either retain model uncertainty, weaken uniformity, or impose beta-min separation.
\end{remark}

### Reading record for one paper

A useful technical record contains:

1. model and true parameter class;
2. prior, including all \(n,p\)-dependent scaling;
3. posterior target and convergence metric;
4. contraction and model-size lemmas;
5. LAN radius and remainder bound;
6. selection or debiasing mechanism;
7. limiting center and covariance;
8. coverage consequence and its uniformity;
9. one regime where an assumption fails.

This converts a literature list into a comparable theorem map and makes gaps between papers visible.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Two equally likely models share the same first-coordinate law but only one contains the second variable. Marginalizing over models preserves the first law exactly. Half the mass of the second marginal stays at zero under continuous slabs.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Could a single continuous bivariate Gaussian give vanishing total variation error?

\begin{hint}
Use the second-coordinate zero set.
\end{hint}

\begin{solution}
The zero set has mixture probability one half and nonsingular Gaussian probability zero. A singular Gaussian gives that set probability zero or one. Either way the discrepancy is at least one half.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Castillo, Schmidt-Hieber and van der Vaart (2015), *Bayesian linear regression with sparse priors*, §2. Check the design and signal conditions for each target before adapting the Gaussian argument.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
