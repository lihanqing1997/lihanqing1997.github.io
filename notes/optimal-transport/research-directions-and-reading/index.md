---
layout: note-detail
breadcrumb_child_label_en: "29. Research directions and further reading"
breadcrumb_child_label_fr: "29. Directions de recherche et lectures complémentaires"
breadcrumb_child_label_zh: "29. 研究方向与延伸阅读"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/gromov-wasserstein-geometry/"
note_template: unified-v1
note_kind: research
note_chapter: 29
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Connect the preceding results to research questions, assess a paper’s assumptions and scope, and choose a self-study project.</p>

The earlier chapters establish a language for reading research: couplings, potentials, stability, and dynamics. This page offers a selective route into current work, rather than a claim to survey every frontier. The research links were checked on 28 October 2026. A recent paper is an entry point, not evidence that a whole research problem has been solved.

### Research map {#research-map}

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

### Research directions {#research-directions}

#### Statistical maps and uncertainty {#statistical-maps-and-uncertainty}

Estimating an optimal cost, estimating a potential, and estimating a map are different tasks. A map differentiates a convex potential, so a small objective error does not automatically give a small map error. Smoothness, source geometry, and the norm of interest determine what is statistically possible. After the empirical and inference chapters, ask: which estimator is used, what is its target, is the distribution fixed or allowed to vary over a class, and is the statement a risk bound or a limit law?

<a href="https://arxiv.org/abs/2506.19025">Balakrishnan, Manole, and Wasserman, *Statistical inference for optimal transport maps: recent advances and perspectives* (2025 preprint)</a>, reviews map estimation and limit theory. A useful research question is how to obtain reliable uncertainty statements when smoothing, dimensionality, and map regularity interact. Do not infer a universal map CLT from a cost CLT.

#### Entropic methods and joint limits {#entropic-methods-and-joint-limits}

At fixed positive regularization, smooth optimization is available in settings where unregularized transport is nonsmooth. But a sequence of regularization parameters approaching zero changes both the bias and the conditioning. The practical problem has at least three scales: sample size, regularization, and numerical tolerance. The decomposition in the computational chapters is a way to read a theorem: identify which scales are fixed, which vanish, and how constants depend on them.

Begin with <a href="https://arxiv.org/abs/1803.00567">Peyré–Cuturi, *Computational optimal transport*</a>, and <a href="https://arxiv.org/abs/1810.08278">Feydy et al., *Interpolating between optimal transport and MMD using Sinkhorn divergences*</a>. These are foundations for the frontier, not recent frontier claims. Questions about joint statistical and computational accuracy should be formulated for a specified cost and sampling model.

#### Flow matching, bridges, and generative models {#flow-matching-bridges-and-generative-models}

A coupling can generate a curve by interpolating paired samples; a learned velocity field can then approximate its continuity equation. The choice of coupling affects trajectories. An arbitrary coupling, a batchwise optimal matching, an optimal population coupling, and a Schrödinger bridge solve different problems. Straight training paths do not by themselves certify that the learned population flow minimizes kinetic action.

<a href="https://arxiv.org/abs/2501.16839">Wald–Steidl, *Flow matching: Markov kernels, stochastic processes and transport plans* (revised April 2026)</a>, connects these constructions to Wasserstein curves. Read it after the continuity-equation and bridge chapters. Useful questions concern the effects of coupling approximation, regression error, and numerical ODE integration on the resulting distribution.

#### Structured data and Gromov–Wasserstein computation {#structured-data-and-gromovwasserstein-computation}

Comparing intrinsic geometry adds two difficulties to sampling error: symmetries can prevent a unique point correspondence, and the optimization is generally nonconvex. A theorem about the exact GW value does not automatically justify an algorithm's output. Conversely, a stationary-point guarantee is not a global-optimality guarantee.

<a href="https://jmlr.org/papers/v25/24-0039.html">Rioux–Goldfeld–Kato, *Entropic Gromov–Wasserstein distances: stability and algorithms* (2024)</a>, develops guarantees in a specified quadratic entropic setting, including global conclusions under quantitative regularization conditions. The <a href="https://arxiv.org/abs/2609.03094">September 2026 preprint by Rioux, Marks, Passeggeri, and Goldfeld</a> studies discrete GW duality, algorithms, and isomorphism testing. Its finite-space scope and preprint status matter; neither reference establishes a universal global GW solver.

#### Geometry, curvature, and nonlinear evolution {#geometry-curvature-and-nonlinear-evolution}

Entropy convexity along Wasserstein geodesics provides a way to express lower curvature bounds without classical coordinates. This leads from the displacement-convexity and gradient-flow chapters to analysis on metric-measure spaces. A useful distinction is between defining curvature through entropy convexity and proving stronger analytic properties of the space; the latter requires further structure.

<a href="https://arxiv.org/abs/math/0412127">Lott–Villani, *Ricci curvature for metric-measure spaces via optimal transport*</a>, is a foundational source. The present note prepares the transport vocabulary; it does not develop synthetic curvature theory. For unbalanced evolution, <a href="https://arxiv.org/abs/1508.07941">Liero–Mielke–Savaré</a> provides the entropy–transport and HK framework. Questions about singular limits and transport–reaction PDEs belong to this analytic branch.

### Self-study projects {#self-study-projects}

{::nomarkdown}
<ol class="note-projects"><li id="project-29-1"><p>Take a one-dimensional pair with known quantiles. Compute its exact quadratic cost and map, approximate the laws on a grid, solve both the finite LP and entropic problem, and draw the displacement interpolation. Vary grid size and regularization separately. Explain which observed discrepancy comes from discretization, sampling (if samples are used), regularization, or an unfinished numerical solve. Finally, read one research paper and identify its estimand, assumptions, main theorem, and one limitation. Being able to do this is a more useful completion test than recognizing every topic name.</p><details><summary>Suggested checks</summary><p>Compare the exact and computed quantities, vary one approximation parameter at a time, and account separately for each source of discrepancy. In the paper review, distinguish the theorem’s conclusion from its assumptions and limitations.</p></details></li></ol>
{:/nomarkdown}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li><strong>First complete account.</strong> <a href="https://cvgmt.sns.it/paper/2813/">Santambrogio, <em>Optimal transport for applied mathematicians</em></a>: use Chapters 1–2 for plans, maps, and one-dimensional transport; Chapter 5 for Wasserstein geometry; Chapter 8 for gradient flows.</li>
<li><strong>Proofs behind the geometry.</strong> <a href="https://cvgmt.sns.it/paper/195/">Ambrosio–Gigli, <em>A user's guide to optimal transport</em></a>: §1 for optimality and maps, §2 for Wasserstein geometry, and §3 for flows.</li>
<li><strong>Metric evolution.</strong> <a href="https://doi.org/10.1007/978-3-7643-8722-8">Ambrosio–Gigli–Savaré, <em>Gradient flows</em></a>: Chapters 2–4 for minimizing movements, Chapters 8 and 11 for continuity equations and Wasserstein evolution.</li>
<li><strong>Computation and specialized branches.</strong> Use the sources linked above and on individual chapters. Follow one branch deeply before trying to read every extension.</li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
