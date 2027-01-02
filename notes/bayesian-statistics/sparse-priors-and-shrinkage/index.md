---
layout: note-detail
breadcrumb_child_label_en: "34. Sparse priors and shrinkage"
breadcrumb_child_label_fr: "34. A priori parcimonieux et retrait"
breadcrumb_child_label_zh: "34. 稀疏先验与收缩"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/sparse-structured-variational-bayesian-procedures/"
note_next_url: "/notes/bayesian-statistics/sparse-bvm-high-dimensional-posterior-normality/"
note_kind: chapter
note_chapter: 34
---
{% capture lesson %}

**Learning goal.** Evaluate prior odds against a sparsity penalty.
{: .note-learning-goal}

### Coordinate sparsity

Sparse Bayesian inference encodes the belief that the signal has many exactly or effectively zero coordinates. The prior must both search over supports and estimate coefficients on a selected support.

\begin{definition}\label{definition-coordinate-sparsity}
A spike-and-slab prior has indicators \(\gamma_j\in\{0,1\}\) and coefficients
\[
\beta_j\mid\gamma_j\sim (1-\gamma_j)\delta_0+\gamma_jG_j,\qquad \gamma_j\sim\operatorname{Bernoulli}(q).
\]
The induced support is \(S_\gamma=\{j:\gamma_j=1\}\).
\end{definition}

\begin{proposition}\label{proposition-coordinate-sparsity}
If the indicators are independent, the prior mass of a support \(S\) is \(q^{|S|}(1-q)^{p-|S|}\). Choosing \(q\asymp p^{-a}\) penalizes large models by approximately \(a|S|\log p\).
\end{proposition}

\begin{proof}
The first identity is the Bernoulli product probability. Taking negative logarithms gives \(-|S|\log q-(p-|S|)\log(1-q)\). When \(q\) is small, the second term is lower order for sparse \(S\), while \(-\log q\asymp \log p\).
\end{proof}

### Continuous shrinkage

\begin{definition}\label{definition-continuous-shrinkage}
A global-local shrinkage prior has \(\beta_j\mid\lambda_j,\tau\sim N(0,\tau^2\lambda_j^2)\), where \(\tau\) is global shrinkage and \(\lambda_j\) is local shrinkage. The horseshoe prior takes \(\lambda_j\sim C^+(0,1)\) and often \(\tau\sim C^+(0,\tau_0)\).
\end{definition}

\begin{remark}\label{remark-continuous-shrinkage}
Spike-and-slab priors are natural for support recovery. Horseshoe-type priors are natural for adaptive shrinkage and uncertainty quantification when exact zeros are less central.
\end{remark}

### Model-size priors and beta-min separation

\begin{definition}\label{definition-model-size-priors-and-beta-min-separation}
A complexity prior assigns \(\Pi(|S|=s)\propto e^{-a s\log(ep/s)}\). It matches the combinatorial size \({p\choose s}\) of the sparse model class.
\end{definition}

\begin{theorem}\label{theorem-model-size-priors-and-beta-min-separation}
Exact support recovery generally requires posterior concentration near the truth and a beta-min condition \(\min_{j\in S_0}|\beta_{0j}|\) larger than the estimation noise and shrinkage bias.
\end{theorem}

\begin{proof}
If an active coefficient is below the local uncertainty scale, the likelihood cannot reliably distinguish it from zero. Conversely, once likelihood separation exceeds the prior penalty for adding the variable, posterior odds favor the true support over supports missing that coordinate.
\end{proof}

### Spike-and-slab prior

\begin{definition}\label{definition-spike-and-slab-prior}
A model-selection prior is
\[
s\sim\pi_p,\qquad
S\mid s\sim\operatorname{Unif}\{A\subset[p]:|A|=s\},
\]
\[
\beta_S\sim g_S,\qquad
\beta_{S^c}=0.
\]
A complexity prior often satisfies
\[
\pi_p(s)\asymp
\exp\{-a s\log(bp/s)\}.
\]
\end{definition}

\begin{proposition}\label{proposition-spike-and-slab-prior}
For a fixed support \(S\) of size \(s\),
\[
-\log\Pi(S)
=-\log\pi_p(s)+\log\binom ps
\asymp s\log(p/s)
\]
under a compatible complexity prior.
\end{proposition}

\begin{proof}
Conditional uniformity gives
\(\Pi(S)=\pi_p(s)/\binom ps\). Stirling bounds
\[
s\log(p/s)\le\log\binom ps
\le s\log(ep/s).
\]
\end{proof}

### Normal means posterior odds

\begin{example}\label{example-normal-means-posterior-odds}
Observe
\[
Y_j\mid\beta_j\sim N(\beta_j,\sigma^2),
\]
with prior
\[
\beta_j\sim(1-w)\delta_0+wN(0,\tau^2).
\]
The posterior inclusion odds are
\[
\frac{P(z_j=1\mid Y_j)}
{P(z_j=0\mid Y_j)}
=\frac{w}{1-w}
\sqrt{\frac{\sigma^2}{\sigma^2+\tau^2}}
\exp\left[
\frac{\tau^2Y_j^2}
{2\sigma^2(\sigma^2+\tau^2)}
\right].
\]
Conditional on inclusion,
\[
\beta_j\mid Y_j,z_j=1
\sim N\left(
\frac{\tau^2}{\sigma^2+\tau^2}Y_j,\,
\frac{\sigma^2\tau^2}{\sigma^2+\tau^2}
\right).
\]
\end{example}

\begin{proof}
Under the spike,
\(Y_j\sim N(0,\sigma^2)\); under the slab,
\(Y_j\sim N(0,\sigma^2+\tau^2)\). Their density ratio times prior odds gives inclusion odds. Gaussian conjugacy gives the conditional slab posterior.
\end{proof}

### Global-local shrinkage

\begin{definition}\label{definition-global-local-shrinkage}
A global-local prior has
\[
\beta_j\mid\lambda_j,\tau
\sim N(0,\tau^2\lambda_j^2),
\qquad
\lambda_j\sim\pi_{\mathrm{loc}},
\qquad
\tau\sim\pi_{\mathrm{glob}}.
\]
For the horseshoe,
\[
\lambda_j,\tau\sim C^+(0,1).
\]
\end{definition}

\begin{proposition}[shrinkage coefficient]\label{proposition-shrinkage-coefficient}
In unit-variance normal means, conditional on \((\lambda_j,\tau)\),
\[
E(\beta_j\mid Y_j,\lambda_j,\tau)
=(1-\kappa_j)Y_j,
\qquad
\kappa_j=\frac1{1+\tau^2\lambda_j^2}.
\]
\end{proposition}

\begin{proof}
Gaussian posterior precision is
\[
1+\frac1{\tau^2\lambda_j^2}.
\]
The posterior mean coefficient multiplying \(Y_j\) is
\[
\frac{\tau^2\lambda_j^2}
{1+\tau^2\lambda_j^2}=1-\kappa_j.
\]
\end{proof}

The global scale \(\tau\) pushes most \(\kappa_j\) toward one, while heavy-tailed local scales allow signals to have \(\kappa_j\) near zero. Continuous shrinkage never sets a coefficient exactly to zero; support summaries require an explicit threshold or decision loss.

### Horseshoe singularity and tails

\begin{proposition}\label{proposition-horseshoe-singularity-and-tails}
After integrating a half-Cauchy local scale, the horseshoe marginal density has an infinite spike at zero and Cauchy-like polynomial tails. These are statements about the prior density. Posterior shrinkage also depends on the observation variance and the global scale.
\end{proposition}

\begin{proof}
At unit global scale, integrating the normal density against the half-Cauchy gives a constant times \(\int_0^\infty e^{-x^2/(2s^2)}[s(1+s^2)]^{-1}\,\mathrm{d}s\). Put \(u=s^{-2}\) to get half the same constant times \(\int_0^\infty e^{-x^2u/2}/(1+u)\,\mathrm{d}u\). At zero this diverges logarithmically. For nonzero \(x\), substitute \(v=x^2u/2\). After multiplying the density by \(x^2\), the integrand apart from the constant tends to \(e^{-v}\) and is bounded by it. Dominated convergence gives a finite positive limit. A fixed positive global scale rescales the argument and the density without changing the tail exponent.
\end{proof}

### Posterior contraction in sparse normal means

\begin{theorem}[rate template]\label{theorem-rate-template}
In unit-noise normal means put \(r=s_0\log(p/s_0)\to\infty\), \(s_0<p\), and \(A=\{\|\beta-\beta_0\|_2>M\sqrt r\}\). Assume a denominator at least \(e^{-Cr}\) with probability tending to one, prior sieve tail at most \(e^{-(C+1)r}\) and a test for \(A\) on the sieve with vanishing null error and maximal miss probability at most \(e^{-(C+1)r}\). Then \(\Pi(A\mid Y)\to0\) in probability. For noise of scale \(1/\sqrt n\), apply the result to the rescaled mean \(\sqrt n\beta\) with the induced prior satisfying the same conditions, giving radius \(M\sqrt{r/n}\).
\end{theorem}

\begin{proof}
On the denominator event, split the posterior probability into the test and the remaining numerator multiplied by \(e^{Cr}\). Taking expectations under truth, the latter is bounded by \(e^{Cr}\int_A E_\theta(1-\phi)\,\mathrm{d}\Pi(\theta)\) for the alternative \(A\), by Tonelli and change of law. Bound by the miss probability on the sieve and by one off it. This gives \(2e^{-r}\). The expected test and the probability of denominator failure vanish. Markov gives the claim.
\end{proof}

### Beta-min and uncertainty near zero

\begin{proposition}\label{proposition-beta-min-and-uncertainty-near-zero}
Uniform exact support recovery is impossible if nonzero signals may satisfy
\[
|\beta_{0j}|=o\left(
\sqrt{\frac{\log p}{n}}
\right)
\]
in an orthogonal regression with \(p\) candidate coordinates.
\end{proposition}

\begin{proof}
Locating one active coordinate among \(p\) alternatives requires distinguishing \(p\) normal laws. Their pairwise KL divergences are order
\(n\beta^2\). If this is \(o(\log p)\), Fano's inequality bounds the probability of correct support identification away from one.
\end{proof}

This is not a failure of a particular prior. It is an information limit. A posterior that reports near-certain exact inclusion below this scale is overconfident or using strong structural information beyond generic sparsity.

### Structured shrinkage

Group, fused, tree, matrix, and low-rank priors replace coordinate count by the complexity of a structured class. Examples include:

- group spike-and-slab for all-or-none factors;
- horseshoe differences for piecewise-constant signals;
- matrix-normal shrinkage for coefficient arrays;
- factorized singular-value priors for low rank;
- heredity priors requiring interactions to include main effects.

The contraction rate combines parameter count within the chosen structure and logarithmic cost of locating that structure. A prior should penalize the actual combinatorial model class, not reuse an independent-coordinate penalty blindly.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Prior inclusion probability \(1/p\) gives odds \(1/(p-1)\). With \(p=101\) and a Bayes factor of 20 the posterior odds are \(1/5\), hence inclusion probability \(1/6\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the minimum Bayes factor for inclusion probability at least 0.9.

\begin{hint}
Convert 0.9 to odds.
\end{hint}

\begin{solution}
Odds of at least 9 require a factor of at least \(9(p-1)=900\). This comparison assumes the factor already averages over all other coordinates.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Castillo, Schmidt-Hieber and van der Vaart (2015), *Bayesian linear regression with sparse priors*, §2. Check the design and signal conditions for each target before adapting the Gaussian argument.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
