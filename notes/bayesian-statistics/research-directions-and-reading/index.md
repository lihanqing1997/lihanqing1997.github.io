---
layout: note-detail
breadcrumb_child_label_en: "45. Research directions and further reading"
breadcrumb_child_label_fr: "45. Directions de recherche et lectures complémentaires"
breadcrumb_child_label_zh: "45. 研究方向与延伸阅读"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/literature-map-current-research/"
note_template: unified-v1
note_kind: research
note_chapter: 45
---
{% capture lesson %}

**Learning goal.** Decide which posterior summaries a sparse regression guarantee protects and design a numerical check for the remaining error.
{: .note-learning-goal}

### Research map {#research-map}

Two predictors can fit nearly the same response. A paper may recover the fitted mean, miss both model weights and still satisfy its theorem. Use the following readings to keep those targets separate. Paper links and scope were checked on 2 January 2027. The projects are study questions, with no claim of novelty.

<div class="note-table-scroll"><table>
<thead><tr><th>Direction</th><th>Start with</th><th>Question to carry into the paper</th></tr></thead>
<tbody>
<tr><td>Prediction and support</td><td><a href="/notes/bayesian-statistics/sparse-priors-and-shrinkage/">Chapter 34</a>, <a href="/notes/bayesian-statistics/sparse-bvm-high-dimensional-posterior-normality/">Chapter 35</a>, <a href="/notes/bayesian-statistics/sparse-bvm-literature-map/">Chapter 36</a></td><td>Where is a lower bound on signal strength used?</td></tr>
<tr><td>Variational approximation</td><td><a href="/notes/bayesian-statistics/variational-bayes-kl-projections/">Chapter 15</a>, <a href="/notes/bayesian-statistics/sparse-structured-variational-bayesian-procedures/">Chapter 33</a>, <a href="/notes/bayesian-statistics/advanced-variational-inference/">Chapter 38</a></td><td>Does the guarantee concern an optimum or the fitted iterate?</td></tr>
<tr><td>Joint model uncertainty</td><td><a href="/notes/bayesian-statistics/bayesian-model-averaging/">Chapter 41</a>, <a href="/notes/bayesian-statistics/dilution-priors-dpp-projection-predictive/">Chapter 42</a>, <a href="/notes/bayesian-statistics/posterior-compression-density-ratio-diagnostics/">Chapter 43</a>, <a href="/notes/bayesian-statistics/literature-map-current-research/">Chapter 44</a></td><td>Can a marginal diagnostic detect a missed combination?</td></tr>
</tbody></table></div>

### Research directions {#research-directions}

#### Prediction and support {#prediction-and-support}

Read [Castillo, Schmidt-Hieber and van der Vaart](https://arxiv.org/abs/1403.0735) with three columns on a page for prediction, coefficient estimation and posterior shape. Record the design condition, allowed sparsity and posterior event in each result. In particular, identify when a mixture over supports can be reduced to a law on one support.

For standardized columns with squared norms \(n\) and correlation \(\rho\), moving a coefficient \(b\) from one column to the other changes the fitted vector by squared distance \(2nb^2(1-\rho)\). This follows by expanding \(\|b(x_1-x_2)\|^2\). The two coefficient vectors stay \(\sqrt{2}|b|\) apart. As \(\rho\) increases, a good prediction bound can therefore become a weak statement about the coefficient vector.

#### Variational approximation {#variational-approximation}

Use [Ray and Szabó](https://arxiv.org/abs/1904.07150) to compare the variational family, the statistical error bound and the implementation. Locate the compatibility assumption before interpreting the rate. The numerical experiment on coordinate order concerns the optimizer. A result for a global optimum needs an additional argument to describe a particular run.

For a small problem, compute the exact evidence and each fitted objective. The difference is the reverse KL divergence when both use the same likelihood normalization. It bounds the total approximation error in that divergence. Two runs agreeing only tells you that the runs agree.

#### Joint model uncertainty {#joint-model-uncertainty}

Use the model weights in Hoeting et al. to compute the expected value of a function of the support. For indicator variables \(A,B\), the probability of exactly one inclusion equals \(E A+E B-2E(AB)\). This identity follows by checking the four possible pairs. The product moment is essential even when both marginals are known exactly.

A useful investigation is to find when a chosen approximation preserves this moment in addition to predictive accuracy. An empirical comparison at a few correlations supplies a diagnostic. A uniform guarantee would require a bound over a specified family of designs and signals.

### Self-study projects {#self-study-projects}

<ol class="note-projects">
<li><p><strong>Four-state benchmark.</strong> Use masses \((0.05,0.45,0.45,0.05)\) on \(00,01,10,11\). Compare the independent law matching the marginals with the target in total variation and exactly-one probability.</p>
<details><summary>Suggested checks</summary><p>Both marginals are \(1/2\), so the independent masses all equal \(1/4\). Four absolute differences of 0.2 give total variation 0.4. The exactly-one probabilities are 0.9 and 0.5, attaining that discrepancy.</p></details></li>
<li><p><strong>Rare patterns.</strong> For a target event of probability 0.01, compare 100 independent target draws with 100 draws from a proposal giving the event probability 0.2. Assume a constant target-to-proposal ratio on each of the event and its complement. Use ordinary importance sampling.</p>
<details><summary>Suggested checks</summary><p>The event weight is \(0.01/0.2=0.05\). Per-draw variance falls from \(0.01(0.99)\) to \(0.05^2(0.2)(0.8)=0.0004\). Divide each by 100. These variances concern the event estimate with known normalization. Other events may suffer.</p></details></li>
</ol>

\begin{sources}
- Hoeting et al. (1999), *Bayesian Model Averaging: A Tutorial*, §2. Start with the exact mixture identity.
- Castillo, Schmidt-Hieber and van der Vaart (2015), [Bayesian linear regression with sparse priors](https://arxiv.org/abs/1403.0735), §2. Separate contraction from selection and posterior shape.
- Ray and Szabó, [Variational Bayes for high-dimensional linear regression with sparse priors](https://arxiv.org/abs/1904.07150). Compare the theory with the sensitivity to update order.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
