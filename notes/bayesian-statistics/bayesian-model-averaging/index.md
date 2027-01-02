---
layout: note-detail
breadcrumb_child_label_en: "41. Bayesian model averaging"
breadcrumb_child_label_fr: "41. Moyennage bayésien de modèles"
breadcrumb_child_label_zh: "41. 贝叶斯模型平均"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/entropic-variational-inference/"
note_next_url: "/notes/bayesian-statistics/dilution-priors-dpp-projection-predictive/"
note_kind: chapter
note_chapter: 41
---
{% capture lesson %}

**Learning goal.** Separate within-model and between-model predictive uncertainty.
{: .note-learning-goal}

### Model index

Bayesian model averaging treats the model itself as an unknown quantity. Predictions and summaries should average over posterior model uncertainty rather than condition on a single selected model.

\begin{definition}\label{definition-model-index}
Let \(M\in\mathcal M\) be a model index with prior \(\pi(M)\), parameter prior \(\pi_M(\theta_M)\), and marginal likelihood
\[
m_M(x)=\int p_M(x\mid\theta_M)\pi_M(\theta_M)\,\mathrm{d}\theta_M.
\]
Then
\[
\Pi(M\mid x)={\pi(M)m_M(x)\over\sum_{M'}\pi(M')m_{M'}(x)}.
\]
\end{definition}

\begin{proposition}\label{proposition-model-index}
For a future observation \(Y\), the BMA predictive distribution is
\[
p(y\mid x)=\sum_{M\in\mathcal M}\Pi(M\mid x)\int p_M(y\mid x,\theta_M)\Pi_M(\mathrm{d}\theta_M\mid x).
\]
\end{proposition}

\begin{proof}\label{proof-1}
Apply the law of total probability with respect to the posterior distribution of \(M\), then integrate over the posterior of parameters inside each model.
\end{proof}

### Occam factor

\begin{remark}\label{remark-occam-factor}
The marginal likelihood averages likelihood over prior volume. A complex model is rewarded only when enough of its prior mass predicts the observed data well, producing the Bayesian Occam effect.
\end{remark}

### Bayes factors and posterior odds

\begin{proposition}\label{proposition-bayes-factors-and-posterior-odds}
For two models \(M_1,M_0\),
\[
{\Pi(M_1\mid x)\over\Pi(M_0\mid x)}
={\pi(M_1)\over\pi(M_0)}\,{m_1(x)\over m_0(x)}.
\]
The second factor is the Bayes factor.
\end{proposition}

\begin{proof}\label{proof-2}
Divide the two posterior model probabilities. The common normalizing denominator over all models cancels.
\end{proof}

### Prediction versus selection

\begin{remark}\label{remark-prediction-versus-selection}
BMA can have excellent predictive behavior even when posterior mass does not concentrate on a single model. This distinction matters when predictors are redundant or when several models approximate the truth equally well.
\end{remark}

### Posterior predictive mixture

\begin{theorem}\label{theorem-posterior-predictive-mixture}
For models
\(M_1,\ldots,M_K\),
\[
p(\widetilde y\mid y)
=\sum_{k=1}^K
P(M_k\mid y)
p(\widetilde y\mid y,M_k).
\]
\end{theorem}

\begin{proof}\label{proof-3}
Apply total probability over the posterior model index:
\[
p(\widetilde y\mid y)
=\sum_k
\int p(\widetilde y\mid\theta_k,M_k)
\Pi(\mathrm{d}\theta_k,M_k\mid y).
\]
\end{proof}

### Predictive variance decomposition

\begin{proposition}\label{proposition-predictive-variance-decomposition}
Let
\[
\mu_k=E(\widetilde Y\mid y,M_k),
\qquad
v_k=\operatorname{Var}(\widetilde Y\mid y,M_k),
\qquad
w_k=P(M_k\mid y).
\]
Then
\[
E(\widetilde Y\mid y)=\sum_kw_k\mu_k,
\]
\[
\operatorname{Var}(\widetilde Y\mid y)
=\sum_kw_kv_k
+\sum_kw_k(\mu_k-\bar\mu)^2.
\]
\end{proposition}

\begin{proof}\label{proof-4}
Apply total expectation and total variance conditional on the model index. The second term is between-model uncertainty and disappears after selecting one model.
\end{proof}

### Posterior inclusion probabilities

\begin{definition}\label{definition-posterior-inclusion-probabilities}
In variable selection,
\[
\operatorname{PIP}_j
=P(j\in S\mid y)
=\sum_{S:j\in S}P(S\mid y).
\]
Under additive utility for inclusion decisions, thresholding PIPs can be Bayes optimal, with threshold determined by false-inclusion and false-exclusion costs.
\end{definition}

\begin{proposition}\label{proposition-posterior-inclusion-probabilities}
If loss is
\[
L(S_0,\widehat S)
=c_{\mathrm{FP}}|\widehat S\setminus S_0|
+c_{\mathrm{FN}}|S_0\setminus\widehat S|,
\]
the Bayes action includes variable \(j\) exactly when
\[
\operatorname{PIP}_j
>\frac{c_{\mathrm{FP}}}
{c_{\mathrm{FP}}+c_{\mathrm{FN}}}.
\]
\end{proposition}

\begin{proof}\label{proof-5}
Posterior expected loss separates over coordinates. Inclusion costs
\(c_{\mathrm{FP}}P(j\notin S_0\mid y)\); exclusion costs
\(c_{\mathrm{FN}}P(j\in S_0\mid y)\). Compare them.
\end{proof}

### Median probability model

\begin{theorem}[orthogonal prediction setting]\label{theorem-orthogonal-prediction-setting}
In Gaussian linear regression with orthogonal design, the same included posterior mean for a coordinate in every model containing it, all subsets available, and squared-error prediction for future responses with diagonal future predictor second moment and zero conditional mean noise, the model containing all variables with
\[
\operatorname{PIP}_j\ge1/2
\]
minimizes posterior expected predictive loss among single submodels.
\end{theorem}

\begin{proof}\label{proof-6}
Let \(b_j\) be the common included coefficient estimate and \(p_j\) its inclusion probability. Its model-averaged mean is \(p_j b_j\). By expanding squared error around the predictive mean, excess risk is the mean squared discrepancy from that mean. With diagonal future second moment \(D\), this is \(\sum_j D_{jj}b_j^2(1_{\{j\in S\}}-p_j)^2\). Each summand favors inclusion when \((1-p_j)^2\le p_j^2\), equivalently \(p_j\ge1/2\). Zero coefficients and ties admit either action. All coordinate choices are feasible by assumption.
\end{proof}

The theorem is not universal. Correlated predictors create joint predictive effects, and the optimal submodel need not be formed by marginal PIP thresholding.

### Redundant predictors and dilution

\begin{example}\label{example-redundant-predictors-and-dilution}
Suppose \(m\) nearly duplicate predictors produce \(m\) models with almost identical likelihood and prior mass, while one distinct predictor produces one comparable model. A uniform prior over models assigns the redundant predictive direction roughly \(m\) times as much total prior mass. Posterior odds can therefore reflect representation multiplicity rather than distinct predictive evidence.
\end{example}

Dilution priors allocate mass to neighborhoods of model space or use determinant/geometry penalties so redundant models share rather than multiply prior support.

### Model-selection consistency

\begin{theorem}[finite model list]\label{theorem-finite-model-list}
If one model \(M_{k_0}\) contains the true distribution, every other model is at positive KL distance or is a regular overfitted extension penalized by dimension, and all model priors are positive, then
\[
P(M_{k_0}\mid Y^{(n)})\to1
\]
in probability provided the log evidence ratios to the target obey \(-nc_k+o_P(n)\), \(c_k>0\), for separated models and \(-\tfrac12(d_k-d_{k_0})\log n+O_P(1)\), \(d_k>d_{k_0}\), for regular larger models, with fixed positive prior weights. These expansions require a model-specific argument.
\end{theorem}

\begin{proof}\label{proof-of-theorem-finite-model-list}
For each competitor, multiply its evidence ratio by its fixed prior odds. For a separated model the log odds go to minus infinity by the negative linear term. For a larger regular model the diverging negative dimension penalty dominates the tight term. The sum of finitely many odds therefore tends to zero in probability. The target weight is the reciprocal of one plus this sum.
\end{proof}

When several models contain truth, posterior mass can favor the smallest regular true model through Occam factors. Under misspecification, it tends toward models with best KL approximation plus complexity effects. With expanding model spaces, multiplicity priors and signal conditions become essential.

### BMA versus stacking

BMA weights are posterior probabilities derived from joint model priors and marginal likelihoods. Stacking weights solve
\[
\max_{w\in\Delta}
\sum_i\log\sum_kw_kp_{k,-i}(y_i)
\]
and target out-of-sample prediction. If no candidate model is true, stacking can outperform BMA by mixing complementary misspecifications. The two methods answer different questions and should not be evaluated by whether their weights agree.

### Computation over large model spaces

Exact enumeration is impossible for \(2^p\) subsets. Stochastic search variable selection, MC3, birth-death chains, shotgun search, variational model distributions, and dynamic programming exploit different structure. Posterior model probability estimates must account for unvisited mass; normalizing probabilities only over visited models can create severe overconfidence.

### Reporting model uncertainty

Report posterior predictive distributions, inclusion probabilities or grouped inclusion probabilities, sensitivity to model and slab priors, and the distribution of model size. A single selected formula conceals between-model uncertainty and can make subsequent standard errors conditional on a decision that the posterior itself regarded as uncertain.

### A worked application {#worked-application}

A single conditional predictive variance cannot account for uncertainty across model means. The missing term persists even when all models agree about the conditional noise.

\begin{workedexample}\label{worked-application-case}
Two models predict means 0 and 4 with weights 0.75 and 0.25 and common conditional variance 1. The predictive mean is 1 and variance \(1+0.75(0.25)4^2=4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What expected squared loss does using the modal model's mean add?

\begin{hint}
Expand around the mixture mean.
\end{hint}

\begin{solution}
The cross term has expectation zero. The added loss is \((0-1)^2=1\). Total predictive risk increases from 4 to 5.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hoeting et al. (1999), *Bayesian Model Averaging: A Tutorial*, §2. Reconstruct a mixture of predictions from posterior model weights.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
