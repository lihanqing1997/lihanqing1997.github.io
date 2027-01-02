---
layout: note-detail
breadcrumb_child_label_en: "30. Research directions and further reading"
breadcrumb_child_label_fr: "30. Directions de recherche et lectures complémentaires"
breadcrumb_child_label_zh: "30. 研究方向与延伸阅读"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/modern-inference-topics/"
note_template: unified-v1
note_kind: research
note_chapter: 30
---
{% capture lesson %}

**Learning goal.** Trace the route from a likelihood expansion to a calibrated interval and identify where nuisance fitting may affect coverage.
{: .note-learning-goal}

### Research map {#research-map}

An interval may shrink at the expected rate and cover far too rarely. Read the following results by tracking the centering error and the distribution used to choose the radius. The linked research reading was checked on 2 January 2027. The proposed comparisons are exercises.

<div class="note-table-scroll"><table>
<thead><tr><th>Direction</th><th>Start with</th><th>Question to carry into the paper</th></tr></thead>
<tbody>
<tr><td>Local likelihood and coverage</td><td><a href="/notes/statistical-inference/misspecification-robust-covariance/">Chapter 14</a>, <a href="/notes/statistical-inference/local-asymptotic-normality-contiguity/">Chapter 25</a>, <a href="/notes/statistical-inference/efficiency-theory/">Chapter 26</a></td><td>Which variance governs the center?</td></tr>
<tr><td>Orthogonal estimation</td><td><a href="/notes/statistical-inference/m-estimators-z-estimators/">Chapter 7</a>, <a href="/notes/statistical-inference/semiparametric-inference-interface/">Chapter 27</a>, <a href="/notes/statistical-inference/nonparametric-inference-interface/">Chapter 28</a></td><td>What does splitting the sample control?</td></tr>
<tr><td>Uniform guarantees</td><td><a href="/notes/statistical-inference/asymptotic-tools/">Chapter 6</a>, <a href="/notes/statistical-inference/bootstrap-jackknife/">Chapter 20</a>, <a href="/notes/statistical-inference/modern-inference-topics/">Chapter 29</a></td><td>Can the data-generating law vary with the sample size?</td></tr>
</tbody></table></div>

### Research directions {#research-directions}

#### Local likelihood and coverage {#local-likelihood-and-coverage}

Begin with van der Vaart, Chapters 7–8. Write down the local shift, the score covariance and the information used in the quadratic term. Under a regular correctly specified model the latter two agree. Revisit [Bayesian uncertainty under misspecification](/notes/bayesian-statistics/laplace-bvm-and-misspecification/) when that identity fails.

For scalar sensitivity \(A>0\) and score variance \(B>0\), a root of a regular estimating equation has limiting variance \(B/A^2\) at scale \(\sqrt n\). Using the curvature variance \(1/A\) gives a ratio of reported to actual standard errors \(\sqrt{A/B}\). No change to the order in \(n\) detects this error.

#### Orthogonal estimation {#orthogonal-estimation}

In [Chernozhukov et al.](https://arxiv.org/abs/1608.00060), separate the derivative condition on the population score from the construction of the evaluation folds. For a fitted score difference \(d\) trained independently of a validation sample of size \(m\), conditional variance of \(\sqrt m(P_m-P)d\) is \(P d^2-(Pd)^2\). Thus an \(L^2\) error tending to zero in probability suffices for this fluctuation by conditional Chebyshev and truncation at one.

The drift \(\sqrt m P d\) is a different term. Use orthogonality and remainder bounds to control it. When the score contains inverse probabilities, check their lower bounds before applying a product-rate argument.

#### Uniform guarantees {#uniform-guarantees}

Compare pointwise asymptotic statements with the quantifiers in a uniform statement. At a nonnegative normal mean the constrained estimate is \(\max(\bar X,0)\). With unit variance and independent observations at \(\theta_n=h/\sqrt n\), its scaled centered error has the law of \(\max(Z,-h)\) for standard normal \(Z\). The atom of size \(\Phi(-h)\) survives on this sequence even though every fixed interior parameter eventually looks regular.

A simulation on a moving grid of local alternatives can uncover the resulting coverage problem. Its finite grid cannot establish a uniform lower bound over the full parameter space.

### Self-study projects {#self-study-projects}

<ol class="note-projects">
<li><p><strong>Coverage curve.</strong> Set \(A=1\) and vary \(B\) over \(1,4,9\). For a centered normal limit compute coverage with radius \(1.96/\sqrt n\) and with the sandwich radius.</p>
<details><summary>Suggested checks</summary><p>The first curve is \(2\Phi(1.96/\sqrt B)-1\), which decreases as \(B\) grows. The corrected radius is \(1.96\sqrt{B/n}\), giving \(2\Phi(1.96)-1\) throughout. A nonzero limiting bias shifts both endpoints.</p></details></li>
<li><p><strong>Nuisance rate diagram.</strong> Draw the pairs \((a,b)\) for which a remainder bounded by \(Cn^{-a-b}\) is negligible at root-n scale. Test the diagonal and one asymmetric pair.</p>
<details><summary>Suggested checks</summary><p>The sufficient region is \(a+b>1/2\). On its boundary the scaled bound is constant. The pair \((1/5,1/3)\) works even though the first exponent is below one quarter. A faster actual remainder may allow other pairs.</p></details></li>
</ol>

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapters 7–8 and 25. Match each bound to its regularity requirement.
- White (1982), *Maximum Likelihood Estimation of Misspecified Models*, Theorem 3.2, for the sampling covariance under misspecification.
- Chernozhukov et al., [Double/debiased machine learning](https://arxiv.org/abs/1608.00060). Read the partially linear example alongside the general score conditions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
