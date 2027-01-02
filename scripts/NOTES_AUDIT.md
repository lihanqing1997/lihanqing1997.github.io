# Technical notes audit under the two editorial standards

[All subjects and page ledgers](NOTES_REVIEW.md) · [Standard](NOTES_QUALITY_STANDARD.md) · [Source snapshot](https://github.com/lihanqing1997/lihanqing1997.github.io/tree/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes)

## Revision record

The findings under each subject describe the linked pre-revision snapshot. Use the [regenerated inventory](NOTES_REVIEW.md) for current counts and line numbers. The following entries track work since that reading. A cleared warning records a change to a passage. It does not certify mathematical validity.

### Shared reading layout and first corrections

The [first revision](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/b246c1ce7d6c8c710fcc505f239445b2ebbb2750) added section numbers, a collapsed contents list and chapter shortcuts while retaining old fragment identifiers. Corrections include the zero-discovery case in multiple testing, the fixed-support versus mixture distinction in sparse posterior approximation, conditions for localization in Cox regression, independent noise in the convolution argument and boundary conditions for numerical and algebraic results.

### Research subjects

Each of the 91 original research chapters now includes a worked application, a separate transfer problem with hint and solution, a learning goal and a source. Three new guided reading chapters connect results to papers and bounded projects. One independent exercise per chapter is a starting set. The usual range in the standard remains a guide for further problem selection.

- Bayesian Statistics. In Chapter 15 the coordinate proof now normalizes the exponential tilt and shows the exact gain by a KL difference. Chapter 29 separates the union bound under the null from the single covering test under an alternative. Chapter 35 separates conditional Gaussian error from missed support mass. Chapters 36–44 distinguish prediction, posterior shape and approximation error.
- Statistical Inference. The revisions address the LAN remainder, the convolution argument and the conditional bootstrap step. The exercises include support-dependent score identities, a boundary likelihood ratio and the effect of a nuisance product at the critical exponent.
- Survival Analysis. The Cox expansion integrates the information along the whole segment. Chapter 17 constructs a gamma random measure from its jumps and controls weak neighborhoods by cell oscillations. Chapter 18 states the conditional observation probability used in the weighting identity. The new projects compare risk-set membership and effective sample size.

The build, source and language checks passed. Existing section and statement identifiers were compared against the pre-revision build. The five explicitly imported proof dependencies across these three subjects remain visible in the ledgers. All other arguments still require independent mathematical review before certification.

### Empirical processes and decision problems

The two background sequences now have practice material across all 61 chapters. The proof pass covered the open outline and missing-argument cues. Some results rely on an identified external theorem. Read the assumptions there before extending an argument to a different class or law.

- Empirical Processes. Chapter 8 takes the entropy supremum before integration. Chapter 10 covers CDF levels even across atoms. Chapter 14 adjusts the lower integration endpoint in a truncated chain. Chapter 15 requires a strict growth gap for the geometric shell sum. Chapter 17 adds a counterexample to the claimed drift under only an L1 remainder. Chapters 24–28 strengthen the implicit-map and argmax hypotheses, restore the two additive penalties in the lasso inequality and derive the nuisance product condition.
- Statistical Decision Theory. Chapters 7–12 cover zero patterns, compactness for finite actions, risk transfer and the distinction between finite restrictions and uniform simulation. Chapters 15–17 relate the Gaussian shift to the complete LAN and convolution arguments. Chapters 20, 23, 27 and 30–33 separate pilot conditioning, uniform integrability, bitwise loss, uniform testing, independent information times and approximate kernel attainment.

### Practice and reading across the background subjects

A learning goal, worked application, problem, separate hint and solution, and suggested reading now accompany the 385 remaining chapters in mathematics, optimization, numerical analysis, differential equations, information theory, information geometry, causal inference and statistical learning. Worked cases also supplement the existing problem sets in 28 Optimal Transport chapters and 13 Reinforcement Learning chapters, topics or appendices. Probability Theory and Transformers already had these components. The new instructional material is in the same Markdown files as the arguments. Section labels distinguish repeated topics while keeping their old links.

### Proof review across the remaining subjects

The [research revision](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/049c976640321cf5240000ec107a080ecd1e4c58) and [empirical process and decision theory revision](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/94e6d6251d6785771706f318ac1c16feb999781a) were followed by the [mathematics](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/170f64a6d95f4b54e56e71fd9e99b23949921ab0) and [remaining practice material](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/137010379486fc0c587dfe28c7301c346c8439fe). At that point 93 outlines and 415 claims still needed attention. The following revisions address those passages. The links show the statements, proofs and surrounding text together.

| Subjects | Selected checks and corrections |
|---|---|
| [Causal inference and statistical learning](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/c70901ff1be574167a66b631033f6273133e3dcc) | Separate the assumptions on treatment assignment from those on observed outcomes. Trace the graphical separation argument and the roles of independence and coupling in generalization bounds. |
| [Information theory and information geometry](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/eacd3f82fe20185e841ed06d7a296b8571e14756) | Correct the direction of the normalized maximum likelihood comparison. Distinguish strict rate separation from equality at capacity. State the support and integrability assumptions behind exponential tilting. |
| [Optimization, analysis, algebra and topology](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/e7578b1693db072422e3ccb30f1d32390662cf02) | Give the matrix factorizations and approximation lower bounds, track the descent inequalities in ADMM, and explain how tightness prevents escape of mass in the compactness argument. |
| [Differential geometry, number theory and optimal transport](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/9ce68bff5fefd04f1515e6b2272b21575e6ec61f) | Check the domains of flows and geometric extensions. Separate the algebraic and lattice steps in the unit theorem. Distinguish proved transport results from imported regularity theorems. |
| [Numerical analysis and differential equations](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/070a8e09668f65f16cfa98ba175141fda019caeb) | Bound reciprocal perturbations on both sides, integrate over an unoriented interval for norm estimates, and check the sign of the perturbation in the maximum principle. |
| [Complex analysis](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/38e220554a3f0194c38779652bc5199d7db1184e) | State the contour index restriction, distinguish cancellation from a simple pole, compute the strict derivative improvement for an extremal map, and construct holomorphic corrections to prescribed principal parts even for poles approaching the boundary. |

### Additional checks on January 2, 2027

The [last content revision](https://github.com/lihanqing1997/lihanqing1997.github.io/commit/f529890a08013375b4e79af50078d02544d2f09b) also covered arguments outside the outline and trace lists.

- [Stability and generalization](../notes/statistical-learning/stability-and-generalization/index.md) now includes the sample-size term for deletion. Replacing one point keeps the sample size fixed. With squared loss the sample mean gives a correction of $v/(n(n-1))$ for variance $v>0$. The chapter also derives the regularized minimizer bound and the coupled gradient recursion.
- [Sequential empirical processes](../notes/empirical-processes/sequential-empirical-processes/index.md) separates the mean drift of the tied-down process from convergence of its centered fluctuations. [Potential outcomes](../notes/causal-inference/potential-outcomes/index.md) gives two explicit laws with the same observations and expands the randomization variance from the assignment covariances.
- [Bregman divergences](../notes/information-geometry/bregman-divergences/index.md) corrects a factor of two and checks the order of the dual arguments. [Contour integration](../notes/complex-analysis/evaluation-of-integrals-by-residues/index.md) computes the branch jump and both arc bounds.
- Additional solved problems address equality in the [moment inequality](../notes/probability-theory/moments-kurtosis-tail-behavior/index.md), a [bridge after a CDF jump](../notes/empirical-processes/empirical-distribution-functions/index.md), the [direction of continuity](../notes/general-topology/continuity-and-homeomorphisms/index.md) and the [empty attention block](../notes/transformers/serving-and-cache/index.md). A zero-mass row needs an explicit convention before division.

### Results and limits of the checks

| Measure | Original audit | Revised pages |
|---|---:|---:|
| Technical pages | 679 | 682 |
| Formal claims | 3,061 | 3,056 |
| Proof blocks | 2,615 | 3,113 |
| Outlines | 160 | 0 |
| Claims without a paired proof or an external designation | 556 | 0 |
| Explicit external results | 20 | 39 |
| Solutions | 387 | 924 |
| Empty proof or solution blocks | 0 | 0 |

Five passages in the Bayesian literature maps now appear as remarks because they organize reading strategies and comparisons. Their text and link targets remain available. An imported theorem is a dependency. The 39 explicit entries appear on 29 pages and are separate from locally proved results. Other proofs may also use standard prerequisites. The [review ledgers](NOTES_REVIEW.md#proof-coverage) retain the checks for compact arguments, interchanges, shortcuts, scope and reasoning in prose. Those cues overlap. Even a proof with no cues requires mathematical judgment.

All 680 non-lab pages passed the numbering, collapsed contents and quick-link checks. The 674 teaching pages contain 679 labeled worked examples and 920 exercises with solutions. The Reinforcement Learning reading guide supplies four more solutions. There are 584 teaching pages with a single exercise. Additional independent problems remain useful, especially in the research chapters. The ranges in the standard are advisory.

Source, language, build and structural checks passed, as did all ten scanner tests. The original 13,890 article IDs were present in the rebuilt pages. Checking the text at proof targets as well as the IDs identified shifted numeric links, which were restored. All 53,712 mathematical expressions extracted from the rendered technical articles passed a separate KaTeX syntax check. The site uses MathJax. The local build covered the notes and shared templates. The link check examined 47,995 internal references. All 47 distinct targets outside that checkout were present in the repository. There were no unresolved fragments.

The live site was checked at desktop and phone widths, including the section list, study links, expandable hints and solutions, a horizontally scrollable research table and project checks. The three new guides and examples of both editorial standards were inspected on the deployed site. The lab experiments were not rerun. This review does not establish that every proof, source or exercise is correct.

---

## Scope and decisions

**Historical record.** Everything below describes the original source snapshot, including the findings and proposed revision order. For the current state, see the [revision record](#revision-record) and [current inventory](NOTES_REVIEW.md).

All 24 technical subjects were checked against their sources and rendered lessons. The 679 pages comprise 663 chapters, six topics, five appendices, two labs, two research pages and one reading guide. Math History is excluded. The internal assignment affects editorial expectations only. None of the four public categories or subject placements changed.

The inventory covers 3,061 formal claims, 2,615 proof blocks and 387 solutions. The automated checks found no empty proof or solution blocks and no structural failures. They identified 160 outlines across 121 pages, 556 claims to trace across 285 pages and 20 explicitly marked external results across 13 pages. Counts overlap. A trace flag can indicate a shared proof, an imported result or an actual omission. A successful build cannot establish validity.

The close readings below cover selected passages in every subject, including arguments that attracted no warning. They are not a certification of all arguments, exercises or sources. The links identify the source reviewed. The revision record above tracks subsequent repairs. The [earlier findings](NOTES_PROOF_REVIEW.md) document earlier revisions separately.

| Standard | Subjects | Pages | Outlines | Claims to trace | Pages missing all three shared components |
|---|---:|---:|---:|---:|---:|
| I · Background | 21 | 588 | 112 | 515 | 442 |
| II · Research | 3 | 91 | 48 | 41 | 91 |

The three components are the labeled learning goal, structured exercises and final source section. An ordinary paragraph can still contain relevant material. Check before rewriting.

## Organization

- Of 677 non-lab pages, 645 need sequential main headings, a collapsed section list and quick links. Reinforcement Learning has these features on 32 pages. Its reading guide still needs subsection numbering under R.3, bringing the total numbering checks to 646.
- Of 674 teaching pages, 575 lack a separately labeled worked example. Only 216 pages trigger the broader example check. Preserve good derivations and relabel them only when they carry a calculation through to interpretation.
- Among the 583 Standard I teaching pages, 442 have no structured exercises, 90 have one or two, 41 have three to six and ten have more. All 91 Standard II chapters lack structured exercises. Review the purpose and difficulty of existing material before applying the advisory ranges. The reading guide contributes four additional exercises.
- Probability Theory retains 55 worked-example chapters, 57 solutions and no outline or trace flags. Its main gaps are the shared navigation and numbering, and the breadth of independent practice. Preserve the advanced theory.
- The two labs passed the basic checks for goals, code, downloads and checks. Their experiments were not rerun. Review the 41 pages with duplicated heading text before numbering them.

## Standard II priorities

The three subjects contain advanced material. None ends with a designated research or reading page. Reuse existing literature maps and methodological discussions. The [research cue counts](NOTES_REVIEW.md#standard-ii-reading-priorities) are search prompts, not judgments about original research.

### Bayesian statistics

**44 chapters, 27 outlines, 23 claims to trace.** Start with [sparse posterior normality](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/bayesian-statistics/sparse-bvm-high-dimensional-posterior-normality/index.md#L60). The bound on posterior weight outside the oracle support only transfers a conditional approximation. It does not prove one. Even with a known one-dimensional support, observations with law $N(\beta^2,1)$ at $\beta_0=1$ and a symmetric continuous positive prior near both roots give local normal likelihood behavior and nonsingular local information. The posterior stays symmetric with half its mass below zero. A single Gaussian centered near the positive root cannot approximate it in total variation. Require identification and control of the posterior outside the expansion region, with a specified center and uniform dimension-dependent bounds. At line 92 the cubic remainder alone does not control replacement of the observed Hessian by information. At line 129 define the mixture weights, normalize them and bound the omitted mass.

[Sequential updating](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/bayesian-statistics/bayesian-models-priors-posteriors/index.md#L147) correctly factors the likelihood when both updates have finite positive normalizers. Retain the calculation. Use [Chapter 44](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/bayesian-statistics/literature-map-current-research/index.md) as an outlook candidate. Pair the existing reading record with precise references and projects comparing selection, conditional Gaussian approximation and model averaging.

### Survival analysis

**18 chapters, nine outlines, five claims to trace.** The [Cox contraction template](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/survival-analysis/bayesian-cox-bvm/index.md#L97) allows an arbitrary metric on event-time laws. Entropy alone cannot yield tests from censored observations. For instance, under administrative censoring at the study horizon, two hazards identical through that horizon but different afterward give identical observed laws. For a rate with $n\varepsilon_n^2$ diverging, a prior placing half its mass on each meets a small-ball mass requirement at the truth and a two-point sieve has bounded entropy. No sample size separates the two tails. Restrict the estimand to the identifiable interval and prove test bounds for the observed model, with denominator control and explicit rate assumptions. For the following BvM result, quantify the nuisance rate, bias, prior shift and uniform remainder. Distinguish the full posterior from a partial-likelihood posterior.

[Interval censoring](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/survival-analysis/interval-censoring-and-truncation/index.md#L35) correctly uses an interval probability under independent inspection. Specify the observation mechanism when inspection is adaptive and distinguish an exact observation from a zero-width interval. Link Chapters 17–18 in an outlook comparing identifiability, likelihood choice and censoring sensitivity with a reproducible example.

### Statistical inference

**29 chapters, 12 outlines, 13 claims to trace.** In [efficiency theory](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/statistical-inference/efficiency-theory/index.md#L130), an arbitrary convolution remainder need not have a second moment. An efficient estimator plus independent Cauchy noise scaled by $1/\sqrt n$ can still be regular. A least-squares projection then need not exist. Use the Gaussian shift characterization with its exact hypotheses or a characteristic-function argument. Orthogonality alone would not give independence. At line 154 justify transfer first on finite parameter sets, then exhibit priors approaching the Gaussian minimax risk. Specify the smoothness of the target, information matrix and loss assumptions.

[Multiple testing](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/statistical-inference/modern-inference-topics/index.md#L45) should explicitly reject nothing for zero qualifying ranks. The expression involving the zeroth order statistic is undefined. Replacing one p-value by zero always yields at least one rejection at a valid level, so the zero-denominator caveat in the proof is unnecessary. Develop the final chapter into guided comparisons of multiple testing, selective targets and prediction coverage, with a worked failure of exchangeability.

## Standard I close readings

### Linear algebra

**Gap.** [Diagonalization and triangularization](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/linear-algebra/diagonalization-and-triangularization/index.md#L30). Pairwise trivial intersections do not imply a direct sum of three subspaces. Apply the product of the operators $T-\mu I$ for all eigenvalues other than the selected one to a putative relation. The selected component survives with a nonzero coefficient. Repeat for each eigenvalue.

### Abstract algebra

**Omission.** [Rings ideals and quotient rings](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/abstract-algebra/rings-ideals-and-quotient-rings/index.md#L36). The proof checks the kernel and quotient but omits the image claim. Show that differences and products of images are images of the corresponding operations. Address the identity under the adopted convention for subrings.

### Real analysis

**Retain.** [Lebesgue integral](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/real-analysis/lebesgue-integral/index.md#L161). The two-part bound is sound. Choose a strictly positive cutoff using convergence of the integrable tails to zero. This removes the zero-cutoff aside and makes the order of choices explicit.

### Complex analysis

**Scope.** [Isolated singularities](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/complex-analysis/isolated-singularities/index.md#L93). State the density conclusion for each sufficiently small punctured disc contained in the domain. The reciprocal argument works because its extension is not identically zero, so a zero at the center has finite order.

### Functional analysis

**Retain.** [Dual spaces and annihilators](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/functional-analysis/dual-spaces-and-annihilators/index.md#L28). The upper and lower bounds establish isometry. To make the Hahn–Banach step reusable, define the norming functional on the span of the fixed nonzero vector first. Linearity follows by evaluating on an arbitrary dual vector.

### General topology

**Retain.** [Continuity and homeomorphisms](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/general-topology/continuity-and-homeomorphisms/index.md#L40). The inverse-image calculation proves continuity of the composition with no separation assumptions. Retain this short proof. A transfer exercise can ask which direction of continuity follows from an open bijection.

### Differential geometry

**Expand.** [Symplectic manifolds](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/differential-geometry/symplectic-manifolds/index.md#L72). After Cartan’s formula, differentiate the pullback along the flow. It is the pullback of the zero Lie derivative. Evaluate at time zero and use preservation of wedge products. Restrict the conclusion to times when the flow exists.

### Number theory

**Omission.** [Quadratic residues and reciprocity](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/number-theory/quadratic-residues-and-reciprocity/index.md#L38). The proof starts in the multiplicative group and misses the zero residue in the stated definition. For a multiple of the odd prime, both sides vanish. Then apply the cyclic group argument to the nonzero residues.

### Optimization

**Retain.** [Em mm algorithms](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/optimization/em-mm-algorithms/index.md#L113). The two inequalities correctly give monotonicity when the E-step is exact and the lower bound is finite. Distinguish increasing the expected complete log likelihood from a guarantee of reaching a global maximum.

### Optimal transport

**Retain.** [Gromov wasserstein geometry](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/optimal-transport/gromov-wasserstein-geometry/index.md#L191). The pushforward of the product of two independent copies of the coupling gives the required distance marginals. Preserve the explicit construction and check the normalization when comparing sources that include a factor of one half.

### Numerical analysis

**Invalid intermediate bound.** [Floating point arithmetic](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/numerical-analysis/floating-point-arithmetic/index.md#L77). The product comparison at line 77 treats direct factors, but a reciprocal with perturbation $-u$ equals $1/(1-u)>1+u$ for positive $u<1$. Bound every allowed factor between $1-u$ and its reciprocal. Bernoulli’s inequality then puts the product between $1-nu$ and $1/(1-nu)$, proving the claimed envelope. No adjustment of perturbations is needed.

### Differential equations

**Sign error.** [Picard iteration and contraction](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/differential-equations/picard-iteration-and-contraction/index.md#L72). At lines 72–80 the norm is bounded by an oriented integral of a nonnegative function. For times before the initial point the right side can be negative. Integrate from the smaller endpoint to the larger one before computing the factorial bound. The uniqueness argument also uses a two-sided interval.

### Probability theory

**Retain.** [Moments kurtosis tail behavior](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/probability-theory/moments-kurtosis-tail-behavior/index.md#L38). The concavity argument covers all stated finite positive exponents including those below one. Clarify that the moment functional for an exponent below one is a quasi-norm. Ask students to identify the equality case for distinct exponents.

### Empirical processes

**Retain.** [Empirical distribution functions](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/empirical-processes/empirical-distribution-functions/index.md#L126). The bridge covariance expansion gives the stated subtraction of the product of the two time points. Keep the endpoint check and add a transfer exercise on the covariance under a distribution-function time change.

### Statistical decision theory

**Gap.** [Independent nonidentically distributed observations](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/statistical-decision-theory/independent-nonidentically-distributed-observations/index.md#L101). Specify the accumulated quadratic-mean remainder as a sum of integrals at the local shifts. Control the largest expansion term, the sum of squares and the logarithmic remainder separately. Condition 3 is an identity from the chosen normalization. It does not establish any of these bounds.

### Information theory

**Scope.** [Asymptotic equipartition property](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/information-theory/asymptotic-equipartition-property/index.md#L144). State the input and output tolerances separately. For finite alphabets, use a stricter input tolerance and a union bound on all joint counts divided by the full sample size. This treats rare symbols without dividing by zero. The preceding exponential-rate claim also needs an order of limits for the tolerance.

### Information geometry

**Retain.** [Chernoff information geodesic testing](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/information-geometry/chernoff-information-geodesic-testing/index.md#L112). The two divergence identities coincide at an interior stationary point. Make explicit where finiteness permits differentiation of the log normalizer and keep endpoint optima outside this argument.

### Causal inference

**Expand.** [Inverse probability weighting](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/causal-inference/inverse-probability-weighting/index.md#L29). The treated conditional expectation is correct under positivity and integrability. Write out the control term using the conditional probability of no treatment and specify integrability of potential outcomes. Finite variance of the weighted terms is a separate condition.

### Statistical learning

**Expand.** [Support vector machines](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/statistical-learning/support-vector-machines/index.md#L204). Exhibit the reduced dual certificate after dropping a zero multiplier. Its objective equals the old optimum and the old primal classifier stays feasible. Use uniqueness for the reduced fit or specify the tie rule. Removing a slack constraint without this justification is not a general proof.

### Reinforcement learning

**Scope.** [Deep q networks](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/reinforcement-learning/deep-q-networks/index.md#L112). The common reward and successor coupling gives the claimed contraction factor for fixed policy evaluation. State where reward moments guarantee that the output stays in the chosen space and how the maximum is interpreted for an infinite index set. Preserve the warning about greedy action changes.

### Transformers

**Retain.** [Serving and cache](https://github.com/lihanqing1997/lihanqing1997.github.io/blob/1e933514640c3c30ae1e6935dfb582f86f2807d7/notes/transformers/serving-and-cache/index.md#L81). The rescaling cancels the local maxima exactly for nonempty blocks with finite maxima. A useful exercise is to design the neutral summary of a fully masked block without evaluating the difference of two negative infinities.

## Revision order

1. Correct demonstrated errors and narrow overbroad claims before expanding the chapters. Recheck results that cite them.
2. Trace the outlines and unmatched claims, starting with the three research subjects. Preserve explicit qualifications and add precise links to complete proofs or external inputs.
3. Retain existing advanced examples and reading material. Add missing exercises and sources, then review each solution independently. Apply the shared navigation and numbering with stable anchors.
4. Rerun the inventory after each batch. Record which proofs were checked directly, including those with no automated flags.
