---
layout: note-detail
breadcrumb_child_label_en: "19. Research directions and further reading"
breadcrumb_child_label_fr: "19. Directions de recherche et lectures complémentaires"
breadcrumb_child_label_zh: "19. 研究方向与延伸阅读"
note_back_url: "/notes/survival-analysis/"
note_prev_url: "/notes/survival-analysis/dependent-censoring-causal-survival/"
note_template: unified-v1
note_kind: research
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Connect the risk-set likelihood to a posterior limit and identify the observation assumptions needed for each step.
{: .note-learning-goal}

### Research map {#research-map}

Suppose two studies fit the same Cox formula but observe patients under different follow-up rules. Compare what enters the risk set, what identifies a coefficient and which sources of uncertainty a theorem covers. The linked posterior reading was checked on 2 January 2027. These are guided extensions of published work.

<div class="note-table-scroll"><table>
<thead><tr><th>Direction</th><th>Start with</th><th>Question to carry into the paper</th></tr></thead>
<tbody>
<tr><td>Risk sets and information</td><td><a href="/notes/survival-analysis/counting-processes-martingales/">Chapter 3</a>, <a href="/notes/survival-analysis/partial-likelihood-score-information/">Chapter 5</a>, <a href="/notes/survival-analysis/large-sample-theory-cox/">Chapter 6</a>, <a href="/notes/survival-analysis/time-dependent-covariates-risk-sets/">Chapter 8</a></td><td>Which records are predictable immediately before failure?</td></tr>
<tr><td>Joint posterior limits</td><td><a href="/notes/survival-analysis/baseline-hazard-survival-prediction/">Chapter 7</a>, <a href="/notes/survival-analysis/semiparametric-efficiency-cox/">Chapter 15</a>, <a href="/notes/survival-analysis/bayesian-cox-bvm/">Chapter 17</a></td><td>Which topology and which centering are used for the baseline?</td></tr>
<tr><td>Selection and observation</td><td><a href="/notes/survival-analysis/interval-censoring-and-truncation/">Chapter 11</a>, <a href="/notes/survival-analysis/high-dimensional-cox-regression/">Chapter 16</a>, <a href="/notes/survival-analysis/dependent-censoring-causal-survival/">Chapter 18</a></td><td>Can weighting repair an unsupported comparison?</td></tr>
</tbody></table></div>

### Research directions {#research-directions}

#### Risk sets and information {#risk-sets-and-information}

In Andersen and Gill, write the intensity as the product of the risk indicator, the relative risk and the baseline rate. Locate where observing only past information is needed for the compensated integral. Compare delayed entry with a covariate recording whether treatment will ever start.

In a risk set where all covariates equal \(x\), every relative risk equals \(\exp(\beta^\top x)\). It cancels from each partial likelihood probability, leaving the reciprocal of the risk-set size. Adding more such events cannot identify a coefficient. Check information growth separately from the total number of events.

#### Joint posterior limits {#joint-posterior-limits}

Read [Kim](https://arxiv.org/abs/math/0611230) after deriving the baseline increment estimator. Keep the regression vector and cumulative baseline in the same calculation. The joint approximation uses a class of neutral-to-the-right priors. Record its conditions and the fixed coefficient dimension before studying sparse models.

For a fixed covariate vector \(x\), differentiating \(\Lambda(t)\exp(x^\top\beta)\) in direction \((u,v)\) gives \(\exp(x^\top\beta)\{u(t)+\Lambda(t)x^\top v\}\). Its variance includes the cross covariance of the two terms. Separate marginal approximations alone leave that covariance unknown.

#### Selection and observation {#selection-and-observation}

For sparse regression, distinguish recovery of the active set from a conditional limit given that set. Errors in model weights persist in a mixture even if every fitted submodel is well approximated. For informative dropout, identify the history assumed sufficient for censoring and check whether any stratum has no chance of follow-up.

A useful extension to investigate is the interaction of weak overlap and weak signals. A weighted fit with few effective observations may lose curvature precisely where two predictors differ. A simulation can demonstrate this mechanism under a specified design. A theorem would need explicit information and weight bounds.

### Self-study projects {#self-study-projects}

<ol class="note-projects">
<li><p><strong>Hand audit a risk set.</strong> Two patients enter at time 0 with covariates 0 and 1. A third enters at time 2 with covariate 1. The first patient fails at 2 and nobody leaves earlier. Compare partial likelihood and baseline increment at hazard ratio two with the third patient entering just before 2.</p>
<details><summary>Suggested checks</summary><p>With the convention \((L,T]\) the third patient is initially excluded. The denominator is \(1+2=3\). Moving entry earlier adds 2 to make 5. Both the event probability and the baseline increment change from \(1/3\) to \(1/5\) in this example.</p></details></li>
<li><p><strong>Stress the censoring weights.</strong> Compare 100 equal weights of one with 99 weights of one and one weight of 20. Compute the effective sample size \((\sum w_i)^2/\sum w_i^2\) and repeat after capping at 5.</p>
<details><summary>Suggested checks</summary><p>The three values are \(100\), \(119^2/499\approx28.4\) and \(104^2/124\approx87.2\). This diagnostic measures weight concentration. The capped estimating equation may also change its expectation, so the increase does not certify lower mean squared error.</p></details></li>
</ol>

\begin{sources}
- Andersen and Gill (1982), *Cox’s Regression Model for Counting Processes: A Large Sample Study*, §§2–3. Trace the risk process through the score.
- Kim (2006), [The Bernstein–von Mises theorem for the proportional hazard model](https://arxiv.org/abs/math/0611230). Read the prior assumptions before the joint limit.
- Tibshirani (1997), *The lasso method for variable selection in the Cox model*. Compare penalized estimation with the unpenalized centering used above.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
