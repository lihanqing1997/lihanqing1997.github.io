# Mathematical review of the technical notes

This review covers the technical sources at [bb8d75b](https://github.com/lihanqing1997/lihanqing1997.github.io/tree/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes). Math History is outside scope. The [index](NOTES_REVIEW.md) links every subject to a page-by-page inventory. The close readings below are selected checks in all 24 subjects. Unreviewed reasoning and external references remain open. The original findings below are historical. Their line links point to the reviewed revision. Consult the [current index](NOTES_REVIEW.md) for updated locations and counts.

## First revision pass

The first pass addressed the identified errors and proof gaps. It also corrected the one-coordinate tightness assumption in Empirical Processes and removed a circular dependence between Brownian reflection and almost sure hitting. The Gaussian mixture argument now gives a sufficient uniform approximation bound. The recurrent-event result explicitly assumes a joint functional central limit theorem. The regression discontinuity rates are conditional on a regular local design. These qualifications limit the scope of the conclusions.

The following eight chapters received learning goals, worked material, exercises with separate hints and solutions, sources and proof revisions. Other chapters remain in the review queue.

- Probability Theory — [Probability spaces](../notes/probability-theory/probability-spaces/index.md), [Reflection](../notes/probability-theory/reflection-principle-hitting-times/index.md), [Strong Markov property](../notes/probability-theory/brownian-strong-markov-property/index.md), [Stochastic heat equation](../notes/probability-theory/white-noise-stochastic-heat-equation/index.md).
- Empirical Processes — [Overview](../notes/empirical-processes/overview-and-roadmap/index.md), [Bounded function spaces](../notes/empirical-processes/bounded-function-spaces/index.md).
- Statistical Decision Theory — [Overview](../notes/statistical-decision-theory/overview-and-roadmap/index.md), [Empirical measures and VC classes](../notes/statistical-decision-theory/empirical-measures-and-vc-classes/index.md).

## Probability Theory follow-up

The remaining 51 chapters received proof revisions, learning goals, worked examples, exercises with hints and solutions, and reading references. Together with the four chapters above this covers the 55-chapter sequence. See the [current chapter inventory](reviews/probability-theory.md) for individual review cues.

The corrections include the upcrossing estimate, conditions for optional sampling, the distinction between convergence in probability and convergence in mean, and the initial value in the stochastic exponential. The local time chapter now explains why the symmetric convention matters for a continuous semimartingale with a finite-variation part.

Some arguments depend on results from the literature. For example, Chapter 21 imports the limit theorem for infinitesimal arrays and proves the converse. Chapter 47 proves the good-integrator implication for a locally square-integrable martingale part and cites the full characterization. Chapter 54 uses local time existence and proves the approximation. A recorded proof or solution still needs mathematical judgment even when no structural issue is flagged.

## Original audit

The remainder of this document preserves historical counts and priorities. For the two current standards, consult the [new audit](NOTES_AUDIT.md) and [live inventory](NOTES_REVIEW.md).

## First priority — corrections with direct evidence

### Empirical processes

[overview-and-roadmap · L145](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/empirical-processes/overview-and-roadmap/index.md#L145) — The roadmap identity is correct. The first expression in the proof loses the fluctuation of the reference function. Set $f=f_0$ with $P_nf_0\ne Pf_0$. The printed left side becomes zero while the right side is nonzero. For integrable functions with finite empirical averages, add and subtract $Pf$ and use linearity.

$$
P_nf-Pf_0=(P_n-P)f+P(f-f_0)
=(P_n-P)(f-f_0)+(P_n-P)f_0+P(f-f_0).
$$

When $f$ is fitted, $P(f-f_0)$ integrates the realized function against the population law. Its value can still depend on the training sample.

[bounded-function-spaces · L104](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/empirical-processes/bounded-function-spaces/index.md#L104) — The proposed nearest-net approximation can jump at cell boundaries. On $[0,1]$ take the two endpoints with values zero and one. The approximant need not belong to the uniformly continuous space. For each mesh and each realized vector of rounded net values, choose one uniformly continuous function producing it. There are countably many representatives. For a clean error bound, group functions additionally by requiring oscillation at that mesh at most the desired tolerance. At tolerance $1/k$ choose a fine enough finite net for the target and round to multiples of $1/k$. At an arbitrary point, compare both functions to their values at the same net point. The two oscillations and the rounding discrepancy sum to at most $3/k$. The union over integer tolerances and mesh indices is countable and dense.

### Real analysis

[fundamental-theorem-of-calculus-and-change-of-variables · L127](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/real-analysis/fundamental-theorem-of-calculus-and-change-of-variables/index.md#L127) — The area formula proof assumes every Lipschitz map splits, up to a null set, into countably many injective pieces. A constant map on $[0,1]$ is injective only on singletons, whose countable union has measure zero. The formula survives this test. Its derivative side vanishes and the nonzero multiplicity is confined to a single image point. Treat the zero-derivative set and its image explicitly, justify decomposition on the remaining set and substitution on measurable pieces, or import the precise one-dimensional area theorem and prove the application.

### Statistical decision theory

[empirical-measures-and-vc-classes · L53](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/statistical-decision-theory/empirical-measures-and-vc-classes/index.md#L53) — For $1\le V\le n$, the stated trace-counting argument gives at best a bound of order $\sqrt{V\log(en/V)/n}$ by inserting $(en/V)^V$ into the finite-class maximum bound. It cannot drop the logarithm. Supply the scale-dependent VC covering bound and chaining step, including why the entropy integral is finite, then the concentration step. Also fix the endpoint. A class consisting of one event of probability $1/2$ has VC dimension zero. For $n=1$ its expected deviation is $1/2$, contradicting the displayed expectation bound. Use $V\vee1$ or explicitly assume $V\ge1$.

### Optimization

[proximal-gradient-methods · L122](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/optimization/proximal-gradient-methods/index.md#L122) — State the accelerated guarantee for $k\ge1$. At $k=0$, take $f(x)=x^2/2$, $L=1$, $g(x)=10|x|$, $x_0=1$ and $x^\star=0$. The initial gap is $10.5$ while the claimed bound would be $2$. For the given indexing, use $u_{k+1}=t_k x_{k+1}-(t_k-1)x_k-x^\star$. In the three-point inequality compare to $(1-1/t_k)x_k+x^\star/t_k$, apply convexity and multiply by $2t_k^2/L$. Show that the potential $2t_k^2(F(x_{k+1})-F^\star)/L+\|u_{k+1}\|^2$ is bounded by its predecessor using $t_k(t_k-1)=t_{k-1}^2$. The first step is bounded by $\|x_0-x^\star\|^2$. Finish with $t_{k-1}\ge(k+1)/2$.

### Survival analysis

[accelerated-failure-time-transformation-models · L206](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/survival-analysis/accelerated-failure-time-transformation-models/index.md#L206) — Restrict the odds ratio to times at which both survival probabilities are strictly between zero and one, as in the preceding definition. Before any possible failure both odds can vanish, giving $0/0$. On the interior, subtracting the two log odds cancels $H(t)$. Exponentiation gives precisely the stated ratio.

[recurrent-event-models · L82](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/survival-analysis/recurrent-event-models/index.md#L82) — The recurrent-event outline still needs the influence function, control of the uniform inverse-risk remainder and conditions for a functional central limit theorem. With no censoring, a random number of events having finite mean and infinite variance by time one already obstructs the asserted ordinary Gaussian limit. State the moment and process assumptions and show how clustering affects covariance.

## Second priority — hypotheses, missing steps and proof dependencies

### Bayesian statistics

[entropic-variational-inference · L115](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/bayesian-statistics/entropic-variational-inference/index.md#L115) — Assume $\eta_k>0$, finite gradient almost surely and $0<Z=E_{Q_k}\exp(-\eta_k g_k)<\infty$. Require the tilted law to be admissible with integrable gradient and finite divergence. For each competitor with finite terms, expand the log density ratio to get

$$
E_Q g_k+\eta_k^{-1}D(Q\Vert Q_k)
=\eta_k^{-1}\{D(Q\Vert Q_{k+1})-\log Z\}.
$$

Nonnegativity and the equality case give optimality and uniqueness over the unrestricted admissible laws. A restricted variational family may exclude this tilt.

[mixture-priors-density-estimation · L134](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/bayesian-statistics/mixture-priors-density-estimation/index.md#L134) — The mixture argument invokes integrated error for a uniform approximation claim. Specify the norm and target tolerance. For a Gaussian kernel of scale $\sigma$, the supremum of its location derivative scales as $\sigma^{-2}$. Moving all mass by at most $h$ gives a crude uniform bound $Ch/\sigma^2$. Taking $h$ proportional to $\sigma$ fails to prove a vanishing error by this argument. Supply sharper assumptions and an actual rate before using the support count.

### Causal inference

[doubly-robust-estimation · L93](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/causal-inference/doubly-robust-estimation/index.md#L93) — Carry the earlier positivity condition on the candidate explicitly into the corollary. If $\delta\le\bar e\le1-\delta$, each inverse is at most $1/\delta$. Apply Cauchy–Schwarz to each product in the preceding exact identity and sum. True overlap alone is insufficient. Take $e=1/2$, $\bar e=\epsilon$, treated regression error one and control error zero. The ratio of the absolute remainder to the proposed product is $1/\epsilon$.

[regression-discontinuity-designs · L103](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/causal-inference/regression-discontinuity-designs/index.md#L103) — An observation count alone cannot bound variance. Write the one-sided local linear weights, show they reproduce constants and annihilate centered linear terms, then bound the sum of squared weights under a nonsingular local design, kernel conditions, bounded conditional variance and independent sampling. State $h\to0$ and $nh\to\infty$ before balancing rates.

### Probability theory

[white-noise-stochastic-heat-equation · L162](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/probability-theory/white-noise-stochastic-heat-equation/index.md#L162) — Derive the increment estimates from the isometry. Split the temporal difference at the earlier time to separate the new noise from the kernel difference. For moment order $p$, the displayed variances yield moment powers $p/2$ in space and $p/4$ in time. Separate one-parameter arguments give exponents below $1/2-1/p$ and $1/4-1/p$ on fixed slices. Supply a joint anisotropic continuity argument for a single locally uniform modification.

[brownian-strong-markov-property · L113](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/probability-theory/brownian-strong-markov-property/index.md#L113) — Explain the stopping-time step. For continuous paths the minimum distance to $a$ on $[0,t]$ equals the infimum over a countable dense subset. Its vanishing is measurable at time $t$ and equivalent to hitting by then. Match the finiteness assumption to the precise strong Markov theorem used.

### Statistical inference

[m-estimators-z-estimators · L65](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/statistical-inference/m-estimators-z-estimators/index.md#L65) — Under i.i.d. sampling and a compact metric parameter space, define the oscillation $w_\delta(x)$ as the supremum of absolute criterion differences for parameter pairs at distance less than $\delta$. Use separability and almost sure continuity for measurability. Uniform continuity pointwise gives $w_\delta\to0$ and $2M$ dominates. For a finite open $\delta$-net the supremum is bounded by the maximum empirical deviation on the net plus $P_n w_\delta+Pw_\delta$. Apply the strong law for a countable sequence of meshes on one probability-one event. The limsup is at most $2Pw_\delta$, which vanishes as the mesh shrinks.

[modern-inference-topics · L99](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/statistical-inference/modern-inference-topics/index.md#L99) — The short coverage proof works. Conditional coverage is assumed and the tower property gives unconditional coverage even with a random target. Keep that assumption visible.

### Statistical learning

[minimax-rates-oracle-inequalities · L210](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/statistical-learning/minimax-rates-oracle-inequalities/index.md#L210) — Specify i.i.d. draws and a prediction chosen using past data only. Conditional on the past, the expected current loss equals that predictor's population risk. Mere exchangeability does not give this conditional identity. Perfectly repeated Bernoulli observations are exchangeable and can be predicted perfectly after the first draw, unlike a fresh independent draw. Show the telescoping weights and Jensen step for the averaged predictor.

[bias-variance-and-approximation · L80](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/statistical-learning/bias-variance-and-approximation/index.md#L80) — To explain optimality for positive $s,d$, set $h_0=n^{-1/(2s+d)}$. Above $h_0$ the bias term is at least $h_0^{2s}$ and below it the variance term is at least that large. At $h_0$ their sum equals twice this value. This proves the rate for the displayed objective.

### Abstract algebra

[isomorphism-theorems · L59](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/abstract-algebra/isomorphism-theorems/index.md#L59) — Complete the subgroup assertion first. The image $\pi(A)$ is a subgroup and $\pi^{-1}(\pi(A))=AN$ since equal cosets differ by an element of $N$. Thus $AN$ is a subgroup. The kernel of the restriction is $A\cap N$, normal in $A$. The first isomorphism theorem now identifies the quotient with $\pi(A)=AN/N$.

[solvable-groups-and-radicals · L118](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/abstract-algebra/solvable-groups-and-radicals/index.md#L118) — A radical tower need not be normal over the base. Explain how to adjoin all conjugates at each stage and why the new relative group embeds in a product of cyclic groups. State the exact Kummer input for the converse.

### Differential geometry

[riemannian-metrics · L67](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/differential-geometry/riemannian-metrics/index.md#L67) — The lower metric bound holds inside the coordinate ball. A competing curve may leave it. Center the ball at the starting point with coordinate radius $r$. Before first exit the curve already costs at least $\sqrt c\,r$. Curves staying inside cost at least $\sqrt c$ times endpoint distance. Compare to the straight coordinate segment for the upper bound and explain why connectedness supplies finite paths.

### Differential equations

[conservation-laws · L105](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/differential-equations/conservation-laws/index.md#L105) — Supply a compactly supported spatial cutoff in the doubling argument. Justify the diagonal limit and bound the boundary flux by a Lipschitz constant on the bounded solution range times the integrable difference. Show how the initial trace enters before concluding contraction.

[gronwall-inequalities · L96](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/differential-equations/gronwall-inequalities/index.md#L96) — Insert $v_0=a$ and $v_{n+1}=v_n+h_nb_nu_n\le(1+h_nb_n)v_n$ using $u_n\le v_n$ and nonnegative factors. This one line makes the induction transparent.

### General topology

[compactness · L99](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/general-topology/compactness/index.md#L99) — Construct a subnet from a point in all tail closures. Index by neighborhoods and tail indices with compatible chosen terms, ordered by shrinking neighborhoods and increasing indices. For the reverse ultrafilter implication, extend a closed family with the finite intersection property to an ultrafilter, naming the extension principle. Its limit belongs to every closed member because an open complement containing that limit would also belong to the filter.

### Number theory

[hensel-lemma · L73](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/number-theory/hensel-lemma/index.md#L73) — Specify integral polynomial coefficients, initial point in the valuation ring and the open ball of radius $d=|f'(a_0)|_p$. For $x,y$ inside, the divided difference polynomial differs from $f'(a_0)$ by at most the maximum of their distances to $a_0$, strictly less than $d$. Its absolute value is therefore $d$, so distinct points cannot both be roots. Also show the Newton increments remain inside the ball.

### Information theory

[continuous-alphabets-differential-entropy · L108](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/information-theory/continuous-alphabets-differential-entropy/index.md#L108) — Replace the approximate bin argument with a precise sufficient case. For a continuous compactly supported density let $f_\Delta$ equal the average density on each bin. Then $H(X_\Delta)+\log\Delta=-\int f_\Delta\log f_\Delta$. Uniform continuity gives convergence of bin averages. The densities are uniformly bounded on a common bounded support for $\Delta\le1$. Continuity of $u\log u$ at zero with value zero gives dominated convergence. General tails require additional control.

### Information geometry

[legendre-duality-potential-functions · L123](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/information-geometry/legendre-duality-potential-functions/index.md#L123) — Justify differentiability of the inverse gradient locally by the inverse function theorem at an interior point with positive definite Hessian. Use the previous dual correspondence to identify the inverse. Display $\nabla^2\psi^*(\eta)\nabla^2\psi(\theta)=I$ before multiplying on the right by the inverse.

## Readability checks and examples worth retaining

### Linear algebra

[inner-products-and-orthogonality · L172](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/linear-algebra/inner-products-and-orthogonality/index.md#L172) — The residual identity proves the inequality. Add the equality chain explicitly. The squared residual vanishes exactly when the residual is zero, which is equivalent to membership in the span because the projection fixes every linear combination of the orthonormal vectors.

### Complex analysis

[cauchy-estimates-and-analyticity · L109](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/complex-analysis/cauchy-estimates-and-analyticity/index.md#L109) — The coefficient bound and tail index are correct. For readers learning the method set $q=r/R<1$ and display the triangle bound $|\sum_{n>N}a_n(z-z_0)^n|\le M_R\sum_{n>N}q^n=M_R q^{N+1}/(1-q)$. This explains both the exponent and denominator.

### Functional analysis

[locally-convex-spaces-and-seminorms · L52](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/functional-analysis/locally-convex-spaces-and-seminorms/index.md#L52) — Keep the direct reference to the preceding theorem. The scalar field with absolute value is a normed target. The preceding proof already handles a vanishing seminorm maximum by scaling, so repeating the full proof would add little.

### Numerical analysis

[discretization-consistency-convergence · L76](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/numerical-analysis/discretization-consistency-convergence/index.md#L76) — The sign of the truncation error is correct. Make the last step explicit by writing $u_h-R_hu=-L_h^{-1}\tau_h(u)$ and taking norms. Uniformity in $h$ lets the consistency error tend to zero after multiplication by the fixed bound.

### Optimal transport

[displacement-interpolation · L183](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/optimal-transport/displacement-interpolation/index.md#L183) — Good model for a longer calculation. The affine representation identifies the Gaussian law, the centered covariance calculation preserves matrix order, and the final sentence identifies the geometric theorem being applied.

[continuity-equation · L267](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/optimal-transport/continuity-equation/index.md#L267) — The exercise correctly differentiates at fixed initial position and inverts the flow. On the stated forward time interval $1+t$ is positive, so the Eulerian substitution is legitimate.

### Reinforcement learning

[exploration-and-regret · L186](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/reinforcement-learning/exploration-and-regret/index.md#L186) — Make the conditioning explicit. Given the realized policies and their associated starting states, choose a fresh uniform episode index. Its expected gap is the arithmetic mean of those realized gaps. With varying starts, drawing only a policy and evaluating at an unrelated start would need another argument.

[linear-quadratic-control · L237](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/reinforcement-learning/linear-quadratic-control/index.md#L237) — The scalar-noise solution is correct. With discount $1/2$, the multiplier $\gamma/(1-\gamma)$ is one. Multiplying the preceding Riccati solution by unit variance gives the additional cost $\sqrt{2}$.

### Transformers

[serving-and-cache · L81](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/transformers/serving-and-cache/index.md#L81) — The block merge proof clearly explains the rescaling of both sums. Keep the shared-query and disjoint-block conditions. With finite scores at least one term has weight one after shifting, so division by the combined normalizer is valid.

[one-attention-head · L222](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/bb8d75b7789620c3e3281ae11c4812957f6ddfb8/notes/transformers/one-attention-head/index.md#L222) — The exercise correctly uses odds. Solving $e^s/(e^s+99)\ge0.9$ gives $e^s\ge891$. A common additive shift leaves the gap unchanged. This is a good example of a short solution with an explicit interpretation.

## Revision order

1. Repair the demonstrated errors and check dependent statements. Preserve source labels so existing links survive.
2. Trace the 223 outlines across 160 pages and 582 unpaired statements across 306 pages. Check for companion arguments and imported results before writing new proofs. Verify each of the 12 explicitly marked external claims against its source.
3. Review all remaining proofs and solutions, including unflagged ones. Check inline arguments directly. Recompute the examples and inspect proof readability with only the stated prerequisites.
4. Address the 592 pages flagged for all three of opening goal, exercise structure and source section. Check the 238 example cues and 41 pages with repeated headings before adding or merging material. For Bayesian Statistics, Causal Inference and Survival Analysis, identify or add a guided research page. Check paper selection and project feasibility separately.
