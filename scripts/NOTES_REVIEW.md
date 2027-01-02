# Notes review queue

Regenerate after a Jekyll build with `node scripts/note-review.mjs`. This snapshot covers 688 material pages. Structural checks and editorial review are reported separately. A blank review queue does not certify mathematical correctness.

Math History has a narrative standard. All technical subjects have the same depth and sourcing requirements. Pages with no marked example may already contain one in prose. Review repeated headings in context before merging material.

## Subject overview

| Subject | Pages | Missing goals | Exercise checks | Source checks | Check examples | Check outlines | Repeated headings¹ | Outlook |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| [Math history](../notes/math-history/) | 9 | 0 | 0 | 0 | 0 | 0 | 0 | Optional |
| [Linear algebra](../notes/linear-algebra/) | 20 | 20 | 20 | 20 | 0 | 0 | 0 | Add |
| [Abstract algebra](../notes/abstract-algebra/) | 20 | 20 | 20 | 20 | 0 | 2 | 2 | Add |
| [Real analysis](../notes/real-analysis/) | 50 | 50 | 50 | 50 | 24 | 9 | 0 | Add |
| [Complex analysis](../notes/complex-analysis/) | 25 | 25 | 25 | 25 | 6 | 0 | 9 | Add |
| [Functional analysis](../notes/functional-analysis/) | 25 | 25 | 25 | 25 | 6 | 0 | 0 | Add |
| [General topology](../notes/general-topology/) | 20 | 20 | 20 | 20 | 4 | 1 | 1 | Add |
| [Differential geometry](../notes/differential-geometry/) | 20 | 20 | 20 | 20 | 3 | 1 | 0 | Add |
| [Number theory](../notes/number-theory/) | 20 | 20 | 20 | 20 | 3 | 3 | 0 | Add |
| [Optimization](../notes/optimization/) | 31 | 31 | 31 | 31 | 8 | 9 | 0 | Add |
| [Optimal transport](../notes/optimal-transport/) | 29 | 0 | 0 | 0 | 8 | 0 | 0 | Present |
| [Numerical analysis](../notes/numerical-analysis/) | 30 | 30 | 30 | 30 | 29 | 0 | 10 | Add |
| [Differential equations](../notes/differential-equations/) | 20 | 20 | 20 | 20 | 11 | 1 | 0 | Add |
| [Probability theory](../notes/probability-theory/) | 55 | 55 | 55 | 55 | 19 | 25 | 0 | Add |
| [Statistical inference](../notes/statistical-inference/) | 29 | 29 | 29 | 29 | 7 | 12 | 0 | Add |
| [Survival analysis](../notes/survival-analysis/) | 18 | 18 | 18 | 18 | 5 | 8 | 0 | Add |
| [Bayesian statistics](../notes/bayesian-statistics/) | 44 | 44 | 44 | 44 | 18 | 22 | 4 | Add |
| [Empirical processes](../notes/empirical-processes/) | 28 | 28 | 28 | 28 | 4 | 12 | 0 | Add |
| [Statistical decision theory](../notes/statistical-decision-theory/) | 33 | 33 | 33 | 33 | 15 | 7 | 0 | Add |
| [Information theory](../notes/information-theory/) | 30 | 30 | 30 | 30 | 21 | 25 | 13 | Add |
| [Information geometry](../notes/information-geometry/) | 31 | 31 | 31 | 31 | 16 | 0 | 2 | Add |
| [Causal inference](../notes/causal-inference/) | 20 | 20 | 20 | 20 | 9 | 9 | 0 | Add |
| [Statistical learning](../notes/statistical-learning/) | 23 | 23 | 23 | 23 | 10 | 14 | 0 | Add |
| [Reinforcement learning](../notes/reinforcement-learning/) | 33 | 0 | 0 | 0 | 12 | 0 | 0 | Present |
| [Transformers](../notes/transformers/) | 25 | 0 | 0 | 0 | 0 | 0 | 0 | Present |

¹ Number of pages with at least one repeated section heading. All columns count pages, not individual defects. A zero in Math History means the technical test is optional.

## Specific review items

The subject-wide tasks above apply even when no individual page is listed below. The full JSON audit records each page.

### Linear algebra

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 20 pages. Prioritize dependencies and consolidate overlapping sections before expanding.


### Abstract algebra

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 20 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [structure-theorem-over-a-pid](../notes/abstract-algebra/structure-theorem-over-a-pid/index.md) — check scope and support for outlined arguments, review repeated heading: Smith normal form
- [finite-fields](../notes/abstract-algebra/finite-fields/index.md) — review repeated heading: Existence and uniqueness
- [solvable-groups-and-radicals](../notes/abstract-algebra/solvable-groups-and-radicals/index.md) — check scope and support for outlined arguments

### Real analysis

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 50 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [ordered-fields-and-completeness](../notes/real-analysis/ordered-fields-and-completeness/index.md) — review application or example in prose
- [cauchy-completion-of-rationals](../notes/real-analysis/cauchy-completion-of-rationals/index.md) — review application or example in prose
- [completeness-principles](../notes/real-analysis/completeness-principles/index.md) — review application or example in prose
- [sequences-and-subsequences](../notes/real-analysis/sequences-and-subsequences/index.md) — review application or example in prose
- [differentiability-and-taylor-expansion](../notes/real-analysis/differentiability-and-taylor-expansion/index.md) — review application or example in prose
- [mean-value-theorems](../notes/real-analysis/mean-value-theorems/index.md) — review application or example in prose
- [convex-functions-and-monotone-functions](../notes/real-analysis/convex-functions-and-monotone-functions/index.md) — review application or example in prose
- [riemann-integration](../notes/real-analysis/riemann-integration/index.md) — check scope and support for outlined arguments
- [absolute-continuity-and-bounded-variation](../notes/real-analysis/absolute-continuity-and-bounded-variation/index.md) — check scope and support for outlined arguments
- [fundamental-theorem-of-calculus-and-change-of-variables](../notes/real-analysis/fundamental-theorem-of-calculus-and-change-of-variables/index.md) — review application or example in prose, check scope and support for outlined arguments
- [multivariable-differentiation](../notes/real-analysis/multivariable-differentiation/index.md) — review application or example in prose
- [outer-measures-and-lebesgue-measure](../notes/real-analysis/outer-measures-and-lebesgue-measure/index.md) — review application or example in prose
- [lebesgue-integral](../notes/real-analysis/lebesgue-integral/index.md) — review application or example in prose
- [signed-measures-and-decompositions](../notes/real-analysis/signed-measures-and-decompositions/index.md) — review application or example in prose
- [radon-nikodym-derivatives](../notes/real-analysis/radon-nikodym-derivatives/index.md) — review application or example in prose
- [distribution-functions-and-lebesgue-stieltjes-measures](../notes/real-analysis/distribution-functions-and-lebesgue-stieltjes-measures/index.md) — review application or example in prose
- [lebesgue-differentiation-theorem](../notes/real-analysis/lebesgue-differentiation-theorem/index.md) — review application or example in prose
- [differentiation-of-measures-and-density-theorems](../notes/real-analysis/differentiation-of-measures-and-density-theorems/index.md) — review application or example in prose, check scope and support for outlined arguments
- [uniform-integrability-and-vitali-theorem](../notes/real-analysis/uniform-integrability-and-vitali-theorem/index.md) — review application or example in prose
- [inequalities-in-lp-spaces](../notes/real-analysis/inequalities-in-lp-spaces/index.md) — review application or example in prose, check scope and support for outlined arguments
- [lp-duality-and-weak-convergence](../notes/real-analysis/lp-duality-and-weak-convergence/index.md) — check scope and support for outlined arguments
- [egorov-lusin-and-approximation-theorems](../notes/real-analysis/egorov-lusin-and-approximation-theorems/index.md) — review application or example in prose
- [approximation-by-smooth-and-simple-functions](../notes/real-analysis/approximation-by-smooth-and-simple-functions/index.md) — review application or example in prose
- [convolution-and-mollifiers](../notes/real-analysis/convolution-and-mollifiers/index.md) — review application or example in prose
- [fourier-series-and-orthogonality](../notes/real-analysis/fourier-series-and-orthogonality/index.md) — review application or example in prose, check scope and support for outlined arguments
- [weak-convergence-of-measures](../notes/real-analysis/weak-convergence-of-measures/index.md) — check scope and support for outlined arguments
- [tightness-and-prokhorov-theorem](../notes/real-analysis/tightness-and-prokhorov-theorem/index.md) — review application or example in prose, check scope and support for outlined arguments
- [parameter-dependent-integrals](../notes/real-analysis/parameter-dependent-integrals/index.md) — review application or example in prose

### Complex analysis

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 25 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [cauchy-integral-formula](../notes/complex-analysis/cauchy-integral-formula/index.md) — review application or example in prose
- [morera-theorem-and-locally-uniform-limits](../notes/complex-analysis/morera-theorem-and-locally-uniform-limits/index.md) — review application or example in prose, review repeated heading: Weierstrass convergence theorem
- [maximum-principle](../notes/complex-analysis/maximum-principle/index.md) — review repeated heading: Open mapping theorem
- [zeros-and-identity-theorem](../notes/complex-analysis/zeros-and-identity-theorem/index.md) — review application or example in prose, review repeated heading: Identity theorem
- [residue-theorem](../notes/complex-analysis/residue-theorem/index.md) — review application or example in prose, review repeated heading: Residue at infinity
- [schwarz-lemma-and-automorphisms-of-the-disk](../notes/complex-analysis/schwarz-lemma-and-automorphisms-of-the-disk/index.md) — review application or example in prose, review repeated heading: Automorphisms of the disc
- [harmonic-functions](../notes/complex-analysis/harmonic-functions/index.md) — review application or example in prose
- [riemann-mapping-theorem](../notes/complex-analysis/riemann-mapping-theorem/index.md) — review repeated heading: Extremal construction, review repeated heading: Uniqueness, review repeated heading: Consequences
- [entire-functions-and-liouville-theorem](../notes/complex-analysis/entire-functions-and-liouville-theorem/index.md) — review repeated heading: Fundamental theorem of algebra
- [infinite-products-and-weierstrass-theorem](../notes/complex-analysis/infinite-products-and-weierstrass-theorem/index.md) — review repeated heading: Canonical factors
- [mittag-leffler-theorem-and-meromorphic-functions](../notes/complex-analysis/mittag-leffler-theorem-and-meromorphic-functions/index.md) — review repeated heading: Partial fractions

### Functional analysis

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 25 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [banach-spaces-and-completeness](../notes/functional-analysis/banach-spaces-and-completeness/index.md) — review application or example in prose
- [baire-category-theorem](../notes/functional-analysis/baire-category-theorem/index.md) — review application or example in prose
- [open-mapping-and-inverse-theorems](../notes/functional-analysis/open-mapping-and-inverse-theorems/index.md) — review application or example in prose
- [hahn-banach-theorem](../notes/functional-analysis/hahn-banach-theorem/index.md) — review application or example in prose
- [dual-spaces-and-annihilators](../notes/functional-analysis/dual-spaces-and-annihilators/index.md) — review application or example in prose
- [adjoint-operators-and-spectrum](../notes/functional-analysis/adjoint-operators-and-spectrum/index.md) — review application or example in prose

### General topology

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 20 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [bases-and-subbases](../notes/general-topology/bases-and-subbases/index.md) — review application or example in prose
- [compactness](../notes/general-topology/compactness/index.md) — check scope and support for outlined arguments
- [urysohn-lemma](../notes/general-topology/urysohn-lemma/index.md) — review application or example in prose
- [tietze-extension-theorem](../notes/general-topology/tietze-extension-theorem/index.md) — review application or example in prose
- [compact-open-topology](../notes/general-topology/compact-open-topology/index.md) — review application or example in prose
- [stone-cech-compactification](../notes/general-topology/stone-cech-compactification/index.md) — review repeated heading: Universal extension property

### Differential geometry

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 20 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [tangent-spaces-and-differentials](../notes/differential-geometry/tangent-spaces-and-differentials/index.md) — review application or example in prose
- [orientation-and-integration-on-manifolds](../notes/differential-geometry/orientation-and-integration-on-manifolds/index.md) — review application or example in prose
- [riemannian-metrics](../notes/differential-geometry/riemannian-metrics/index.md) — check scope and support for outlined arguments
- [levi-civita-connection](../notes/differential-geometry/levi-civita-connection/index.md) — review application or example in prose

### Number theory

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 20 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [prime-number-theorem](../notes/number-theory/prime-number-theorem/index.md) — review application or example in prose
- [ideals-in-dedekind-domains](../notes/number-theory/ideals-in-dedekind-domains/index.md) — check scope and support for outlined arguments
- [units-and-dirichlet-unit-theorem](../notes/number-theory/units-and-dirichlet-unit-theorem/index.md) — check scope and support for outlined arguments
- [valuations-and-p-adic-numbers](../notes/number-theory/valuations-and-p-adic-numbers/index.md) — review application or example in prose
- [hensel-lemma](../notes/number-theory/hensel-lemma/index.md) — check scope and support for outlined arguments
- [modular-forms-and-l-functions](../notes/number-theory/modular-forms-and-l-functions/index.md) — review application or example in prose

### Optimization

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 31 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [convex-sets-separation](../notes/optimization/convex-sets-separation/index.md) — review application or example in prose
- [convex-functions-subdifferentials](../notes/optimization/convex-functions-subdifferentials/index.md) — check scope and support for outlined arguments
- [kkt-conditions](../notes/optimization/kkt-conditions/index.md) — check scope and support for outlined arguments
- [saddle-points-minimax-formulations](../notes/optimization/saddle-points-minimax-formulations/index.md) — check scope and support for outlined arguments
- [accelerated-gradient-methods](../notes/optimization/accelerated-gradient-methods/index.md) — check scope and support for outlined arguments
- [stochastic-gradient-methods](../notes/optimization/stochastic-gradient-methods/index.md) — review application or example in prose, check scope and support for outlined arguments
- [quasi-newton-secant-methods](../notes/optimization/quasi-newton-secant-methods/index.md) — review application or example in prose, check scope and support for outlined arguments
- [line-search-trust-regions](../notes/optimization/line-search-trust-regions/index.md) — review application or example in prose
- [self-concordance-interior-point-newton](../notes/optimization/self-concordance-interior-point-newton/index.md) — review application or example in prose, check scope and support for outlined arguments
- [proximal-gradient-methods](../notes/optimization/proximal-gradient-methods/index.md) — check scope and support for outlined arguments
- [splitting-methods-admm](../notes/optimization/splitting-methods-admm/index.md) — check scope and support for outlined arguments
- [monotone-operators-variational-inequalities](../notes/optimization/monotone-operators-variational-inequalities/index.md) — review application or example in prose
- [empirical-risk-m-estimation-objectives](../notes/optimization/empirical-risk-m-estimation-objectives/index.md) — review application or example in prose
- [entropic-vi-mirror-descent](../notes/optimization/entropic-vi-mirror-descent/index.md) — review application or example in prose

### Optimal transport

- [kantorovich-duality](../notes/optimal-transport/kantorovich-duality/index.md) — review application or example in prose
- [entropic-regularization](../notes/optimal-transport/entropic-regularization/index.md) — review application or example in prose
- [wasserstein-barycenters-and-frechet-geometry](../notes/optimal-transport/wasserstein-barycenters-and-frechet-geometry/index.md) — review application or example in prose
- [gradient-flows-in-wasserstein-space](../notes/optimal-transport/gradient-flows-in-wasserstein-space/index.md) — review application or example in prose
- [talagrand-and-transport-inequalities](../notes/optimal-transport/talagrand-and-transport-inequalities/index.md) — review application or example in prose
- [schrodinger-bridges-and-entropic-dynamics](../notes/optimal-transport/schrodinger-bridges-and-entropic-dynamics/index.md) — review application or example in prose
- [unbalanced-optimal-transport](../notes/optimal-transport/unbalanced-optimal-transport/index.md) — review application or example in prose
- [gromov-wasserstein-geometry](../notes/optimal-transport/gromov-wasserstein-geometry/index.md) — review application or example in prose

### Numerical analysis

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 30 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [numerical-problems-algorithms-error](../notes/numerical-analysis/numerical-problems-algorithms-error/index.md) — review application or example in prose
- [conditioning-and-stability](../notes/numerical-analysis/conditioning-and-stability/index.md) — review application or example in prose
- [perturbation-theory](../notes/numerical-analysis/perturbation-theory/index.md) — review application or example in prose, review repeated heading: Linear systems, review repeated heading: Simple eigenvalues
- [discretization-consistency-convergence](../notes/numerical-analysis/discretization-consistency-convergence/index.md) — review application or example in prose
- [polynomial-interpolation](../notes/numerical-analysis/polynomial-interpolation/index.md) — review application or example in prose
- [orthogonal-polynomials-approximation](../notes/numerical-analysis/orthogonal-polynomials-approximation/index.md) — review application or example in prose, review repeated heading: Chebyshev approximation
- [splines-piecewise-approximation](../notes/numerical-analysis/splines-piecewise-approximation/index.md) — review application or example in prose
- [numerical-differentiation](../notes/numerical-analysis/numerical-differentiation/index.md) — review application or example in prose
- [numerical-integration](../notes/numerical-analysis/numerical-integration/index.md) — review application or example in prose, review repeated heading: Gaussian quadrature
- [adaptive-integration](../notes/numerical-analysis/adaptive-integration/index.md) — review application or example in prose
- [direct-methods-linear-systems](../notes/numerical-analysis/direct-methods-linear-systems/index.md) — review application or example in prose
- [matrix-factorizations](../notes/numerical-analysis/matrix-factorizations/index.md) — review application or example in prose, review repeated heading: QR factorization, review repeated heading: Singular value decomposition, review repeated heading: Rank-revealing factorizations
- [least-squares-problems](../notes/numerical-analysis/least-squares-problems/index.md) — review application or example in prose
- [eigenvalue-problems](../notes/numerical-analysis/eigenvalue-problems/index.md) — review application or example in prose, review repeated heading: Symmetric perturbation
- [iterative-methods-linear-systems](../notes/numerical-analysis/iterative-methods-linear-systems/index.md) — review application or example in prose
- [krylov-subspace-methods](../notes/numerical-analysis/krylov-subspace-methods/index.md) — review application or example in prose
- [preconditioning](../notes/numerical-analysis/preconditioning/index.md) — review application or example in prose
- [fixed-point-iteration-bisection](../notes/numerical-analysis/fixed-point-iteration-bisection/index.md) — review application or example in prose
- [newtons-method-equations](../notes/numerical-analysis/newtons-method-equations/index.md) — review application or example in prose
- [secant-quasi-newton-methods](../notes/numerical-analysis/secant-quasi-newton-methods/index.md) — review application or example in prose
- [initial-value-problems-odes](../notes/numerical-analysis/initial-value-problems-odes/index.md) — review application or example in prose
- [stability-and-stiffness](../notes/numerical-analysis/stability-and-stiffness/index.md) — review application or example in prose, review repeated heading: Stiffness
- [multistep-methods](../notes/numerical-analysis/multistep-methods/index.md) — review application or example in prose, review repeated heading: Adams and BDF families
- [boundary-value-problems](../notes/numerical-analysis/boundary-value-problems/index.md) — review application or example in prose, review repeated heading: Collocation
- [finite-difference-methods-pdes](../notes/numerical-analysis/finite-difference-methods-pdes/index.md) — review application or example in prose
- [finite-element-methods](../notes/numerical-analysis/finite-element-methods/index.md) — review application or example in prose, review repeated heading: Weak formulation
- [spectral-methods](../notes/numerical-analysis/spectral-methods/index.md) — review application or example in prose
- [inverse-problems-regularization](../notes/numerical-analysis/inverse-problems-regularization/index.md) — review application or example in prose, review repeated heading: Tikhonov regularization
- [numerical-analysis-and-statistics](../notes/numerical-analysis/numerical-analysis-and-statistics/index.md) — review application or example in prose

### Differential equations

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 20 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [gronwall-inequalities](../notes/differential-equations/gronwall-inequalities/index.md) — review application or example in prose
- [flows-and-phase-portraits](../notes/differential-equations/flows-and-phase-portraits/index.md) — review application or example in prose
- [stability-of-equilibria](../notes/differential-equations/stability-of-equilibria/index.md) — review application or example in prose
- [lyapunov-functions](../notes/differential-equations/lyapunov-functions/index.md) — review application or example in prose
- [invariant-manifolds](../notes/differential-equations/invariant-manifolds/index.md) — review application or example in prose
- [bifurcations](../notes/differential-equations/bifurcations/index.md) — review application or example in prose
- [sobolev-spaces-and-traces](../notes/differential-equations/sobolev-spaces-and-traces/index.md) — review application or example in prose
- [weak-formulations](../notes/differential-equations/weak-formulations/index.md) — review application or example in prose
- [elliptic-equations](../notes/differential-equations/elliptic-equations/index.md) — review application or example in prose
- [maximum-principles](../notes/differential-equations/maximum-principles/index.md) — review application or example in prose
- [wave-equation](../notes/differential-equations/wave-equation/index.md) — review application or example in prose
- [conservation-laws](../notes/differential-equations/conservation-laws/index.md) — check scope and support for outlined arguments

### Probability theory

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 55 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [moments-kurtosis-tail-behavior](../notes/probability-theory/moments-kurtosis-tail-behavior/index.md) — review application or example in prose
- [conditional-probability-regular-conditional-distributions](../notes/probability-theory/conditional-probability-regular-conditional-distributions/index.md) — check scope and support for outlined arguments
- [conditional-expectation](../notes/probability-theory/conditional-expectation/index.md) — review application or example in prose
- [weak-convergence-tightness](../notes/probability-theory/weak-convergence-tightness/index.md) — review application or example in prose, check scope and support for outlined arguments
- [borel-cantelli-lemma](../notes/probability-theory/borel-cantelli-lemma/index.md) — check scope and support for outlined arguments
- [triangular-arrays-truncation](../notes/probability-theory/triangular-arrays-truncation/index.md) — check scope and support for outlined arguments
- [berry-esseen-rates](../notes/probability-theory/berry-esseen-rates/index.md) — check scope and support for outlined arguments
- [poisson-convergence-processes](../notes/probability-theory/poisson-convergence-processes/index.md) — check scope and support for outlined arguments
- [stable-infinitely-divisible-laws](../notes/probability-theory/stable-infinitely-divisible-laws/index.md) — check scope and support for outlined arguments
- [doob-inequalities-martingale-convergence](../notes/probability-theory/doob-inequalities-martingale-convergence/index.md) — review application or example in prose
- [martingale-clt](../notes/probability-theory/martingale-clt/index.md) — check scope and support for outlined arguments
- [kolmogorov-extension](../notes/probability-theory/kolmogorov-extension/index.md) — check scope and support for outlined arguments
- [recurrence-transience-invariant-measures](../notes/probability-theory/recurrence-transience-invariant-measures/index.md) — check scope and support for outlined arguments
- [ergodic-theorems](../notes/probability-theory/ergodic-theorems/index.md) — review application or example in prose, check scope and support for outlined arguments
- [renewal-random-walks](../notes/probability-theory/renewal-random-walks/index.md) — review application or example in prose, check scope and support for outlined arguments
- [brownian-motion-construction](../notes/probability-theory/brownian-motion-construction/index.md) — review application or example in prose, check scope and support for outlined arguments
- [brownian-path-properties](../notes/probability-theory/brownian-path-properties/index.md) — review application or example in prose, check scope and support for outlined arguments
- [reflection-principle-hitting-times](../notes/probability-theory/reflection-principle-hitting-times/index.md) — review application or example in prose
- [brownian-strong-markov-property](../notes/probability-theory/brownian-strong-markov-property/index.md) — review application or example in prose
- [brownian-martingales](../notes/probability-theory/brownian-martingales/index.md) — review application or example in prose
- [donsker-theorem-brownian-bridge](../notes/probability-theory/donsker-theorem-brownian-bridge/index.md) — review application or example in prose, check scope and support for outlined arguments
- [multidimensional-brownian-motion](../notes/probability-theory/multidimensional-brownian-motion/index.md) — review application or example in prose, check scope and support for outlined arguments
- [brownian-motion-pdes](../notes/probability-theory/brownian-motion-pdes/index.md) — review application or example in prose
- [continuous-time-martingales-local-martingales](../notes/probability-theory/continuous-time-martingales-local-martingales/index.md) — check scope and support for outlined arguments
- [quadratic-variation-covariation](../notes/probability-theory/quadratic-variation-covariation/index.md) — review application or example in prose
- [semimartingales](../notes/probability-theory/semimartingales/index.md) — check scope and support for outlined arguments
- [stochastic-integration-brownian-motion](../notes/probability-theory/stochastic-integration-brownian-motion/index.md) — check scope and support for outlined arguments
- [stochastic-integration-semimartingales](../notes/probability-theory/stochastic-integration-semimartingales/index.md) — check scope and support for outlined arguments
- [ito-formula](../notes/probability-theory/ito-formula/index.md) — review application or example in prose, check scope and support for outlined arguments
- [applications-ito-formula](../notes/probability-theory/applications-ito-formula/index.md) — review application or example in prose
- [girsanov-theorem-change-of-measure](../notes/probability-theory/girsanov-theorem-change-of-measure/index.md) — check scope and support for outlined arguments
- [stochastic-differential-equations](../notes/probability-theory/stochastic-differential-equations/index.md) — check scope and support for outlined arguments
- [local-time-tanaka-formula](../notes/probability-theory/local-time-tanaka-formula/index.md) — review application or example in prose, check scope and support for outlined arguments
- [white-noise-stochastic-heat-equation](../notes/probability-theory/white-noise-stochastic-heat-equation/index.md) — review application or example in prose, check scope and support for outlined arguments

### Statistical inference

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 29 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [asymptotic-tools](../notes/statistical-inference/asymptotic-tools/index.md) — check scope and support for outlined arguments
- [m-estimators-z-estimators](../notes/statistical-inference/m-estimators-z-estimators/index.md) — check scope and support for outlined arguments
- [empirical-likelihood-estimating-equations](../notes/statistical-inference/empirical-likelihood-estimating-equations/index.md) — check scope and support for outlined arguments
- [misspecification-robust-covariance](../notes/statistical-inference/misspecification-robust-covariance/index.md) — review application or example in prose
- [u-statistics-v-statistics](../notes/statistical-inference/u-statistics-v-statistics/index.md) — check scope and support for outlined arguments
- [quantiles-order-statistics](../notes/statistical-inference/quantiles-order-statistics/index.md) — review application or example in prose, check scope and support for outlined arguments
- [goodness-of-fit-chi-square](../notes/statistical-inference/goodness-of-fit-chi-square/index.md) — review application or example in prose, check scope and support for outlined arguments
- [bootstrap-jackknife](../notes/statistical-inference/bootstrap-jackknife/index.md) — check scope and support for outlined arguments
- [higher-order-asymptotics](../notes/statistical-inference/higher-order-asymptotics/index.md) — review application or example in prose, check scope and support for outlined arguments
- [censored-truncated-data](../notes/statistical-inference/censored-truncated-data/index.md) — review application or example in prose
- [local-asymptotic-normality-contiguity](../notes/statistical-inference/local-asymptotic-normality-contiguity/index.md) — check scope and support for outlined arguments
- [efficiency-theory](../notes/statistical-inference/efficiency-theory/index.md) — check scope and support for outlined arguments
- [semiparametric-inference-interface](../notes/statistical-inference/semiparametric-inference-interface/index.md) — check scope and support for outlined arguments
- [nonparametric-inference-interface](../notes/statistical-inference/nonparametric-inference-interface/index.md) — review application or example in prose, check scope and support for outlined arguments
- [modern-inference-topics](../notes/statistical-inference/modern-inference-topics/index.md) — review application or example in prose

### Survival analysis

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 18 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [counting-processes-martingales](../notes/survival-analysis/counting-processes-martingales/index.md) — check scope and support for outlined arguments
- [large-sample-theory-cox](../notes/survival-analysis/large-sample-theory-cox/index.md) — review application or example in prose
- [model-diagnostics-and-alternatives](../notes/survival-analysis/model-diagnostics-and-alternatives/index.md) — review application or example in prose, check scope and support for outlined arguments
- [accelerated-failure-time-transformation-models](../notes/survival-analysis/accelerated-failure-time-transformation-models/index.md) — check scope and support for outlined arguments
- [interval-censoring-and-truncation](../notes/survival-analysis/interval-censoring-and-truncation/index.md) — check scope and support for outlined arguments
- [recurrent-event-models](../notes/survival-analysis/recurrent-event-models/index.md) — check scope and support for outlined arguments
- [semiparametric-efficiency-cox](../notes/survival-analysis/semiparametric-efficiency-cox/index.md) — review application or example in prose
- [high-dimensional-cox-regression](../notes/survival-analysis/high-dimensional-cox-regression/index.md) — review application or example in prose, check scope and support for outlined arguments
- [bayesian-cox-bvm](../notes/survival-analysis/bayesian-cox-bvm/index.md) — check scope and support for outlined arguments
- [dependent-censoring-causal-survival](../notes/survival-analysis/dependent-censoring-causal-survival/index.md) — review application or example in prose, check scope and support for outlined arguments

### Bayesian statistics

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 44 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [hierarchical-models-exchangeability](../notes/bayesian-statistics/hierarchical-models-exchangeability/index.md) — check scope and support for outlined arguments
- [bayesian-regression-and-glms](../notes/bayesian-statistics/bayesian-regression-and-glms/index.md) — review application or example in prose, check scope and support for outlined arguments
- [robust-models-missing-data-data-collection](../notes/bayesian-statistics/robust-models-missing-data-data-collection/index.md) — review application or example in prose
- [markov-chain-monte-carlo](../notes/bayesian-statistics/markov-chain-monte-carlo/index.md) — check scope and support for outlined arguments
- [variational-bayes-kl-projections](../notes/bayesian-statistics/variational-bayes-kl-projections/index.md) — review repeated heading: Mean-field coordinate updates
- [posterior-consistency-parametric-models](../notes/bayesian-statistics/posterior-consistency-parametric-models/index.md) — check scope and support for outlined arguments
- [local-asymptotic-normality-laplace-approximation](../notes/bayesian-statistics/local-asymptotic-normality-laplace-approximation/index.md) — check scope and support for outlined arguments
- [bernstein-von-mises-theorem](../notes/bayesian-statistics/bernstein-von-mises-theorem/index.md) — check scope and support for outlined arguments
- [credible-sets-frequentist-coverage](../notes/bayesian-statistics/credible-sets-frequentist-coverage/index.md) — review application or example in prose
- [laplace-bvm-and-misspecification](../notes/bayesian-statistics/laplace-bvm-and-misspecification/index.md) — review application or example in prose, check scope and support for outlined arguments
- [function-space-priors-random-series](../notes/bayesian-statistics/function-space-priors-random-series/index.md) — review application or example in prose, check scope and support for outlined arguments
- [priors-on-probability-measures](../notes/bayesian-statistics/priors-on-probability-measures/index.md) — check scope and support for outlined arguments
- [dirichlet-processes-polya-urns](../notes/bayesian-statistics/dirichlet-processes-polya-urns/index.md) — review application or example in prose, check scope and support for outlined arguments
- [polya-trees-histograms-tail-free-priors](../notes/bayesian-statistics/polya-trees-histograms-tail-free-priors/index.md) — check scope and support for outlined arguments, review repeated heading: Absolute continuity
- [gaussian-process-priors-rkhs-geometry](../notes/bayesian-statistics/gaussian-process-priors-rkhs-geometry/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Concentration function
- [mixture-priors-density-estimation](../notes/bayesian-statistics/mixture-priors-density-estimation/index.md) — review application or example in prose, check scope and support for outlined arguments
- [consistency-and-contraction](../notes/bayesian-statistics/consistency-and-contraction/index.md) — check scope and support for outlined arguments
- [testing-entropy-general-contraction-theorems](../notes/bayesian-statistics/testing-entropy-general-contraction-theorems/index.md) — review application or example in prose
- [contraction-rates-density-regression-white-noise](../notes/bayesian-statistics/contraction-rates-density-regression-white-noise/index.md) — review application or example in prose
- [adaptive-bayes-empirical-bayes-hierarchical-bayes](../notes/bayesian-statistics/adaptive-bayes-empirical-bayes-hierarchical-bayes/index.md) — check scope and support for outlined arguments
- [semiparametric-nonparametric-bvm](../notes/bayesian-statistics/semiparametric-nonparametric-bvm/index.md) — check scope and support for outlined arguments
- [sparse-structured-variational-bayesian-procedures](../notes/bayesian-statistics/sparse-structured-variational-bayesian-procedures/index.md) — check scope and support for outlined arguments
- [sparse-priors-and-shrinkage](../notes/bayesian-statistics/sparse-priors-and-shrinkage/index.md) — check scope and support for outlined arguments
- [sparse-bvm-high-dimensional-posterior-normality](../notes/bayesian-statistics/sparse-bvm-high-dimensional-posterior-normality/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Oracle posterior normality
- [sparse-bvm-literature-map](../notes/bayesian-statistics/sparse-bvm-literature-map/index.md) — review application or example in prose
- [bayesian-glms-high-dimensional-likelihoods](../notes/bayesian-statistics/bayesian-glms-high-dimensional-likelihoods/index.md) — review application or example in prose, check scope and support for outlined arguments
- [advanced-variational-inference](../notes/bayesian-statistics/advanced-variational-inference/index.md) — review application or example in prose, check scope and support for outlined arguments
- [importance-weighted-stein-flow-variational-inference](../notes/bayesian-statistics/importance-weighted-stein-flow-variational-inference/index.md) — review application or example in prose
- [bayesian-model-averaging](../notes/bayesian-statistics/bayesian-model-averaging/index.md) — check scope and support for outlined arguments
- [dilution-priors-dpp-projection-predictive](../notes/bayesian-statistics/dilution-priors-dpp-projection-predictive/index.md) — review application or example in prose
- [posterior-compression-density-ratio-diagnostics](../notes/bayesian-statistics/posterior-compression-density-ratio-diagnostics/index.md) — review application or example in prose
- [literature-map-current-research](../notes/bayesian-statistics/literature-map-current-research/index.md) — review application or example in prose

### Empirical processes

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 28 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [weak-convergence-in-metric-spaces](../notes/empirical-processes/weak-convergence-in-metric-spaces/index.md) — check scope and support for outlined arguments
- [bounded-function-spaces](../notes/empirical-processes/bounded-function-spaces/index.md) — review application or example in prose, check scope and support for outlined arguments
- [empirical-measures-and-processes](../notes/empirical-processes/empirical-measures-and-processes/index.md) — review application or example in prose
- [empirical-distribution-functions](../notes/empirical-processes/empirical-distribution-functions/index.md) — review application or example in prose, check scope and support for outlined arguments
- [donsker-and-gaussian-limits](../notes/empirical-processes/donsker-and-gaussian-limits/index.md) — check scope and support for outlined arguments
- [entropy-of-smooth-classes](../notes/empirical-processes/entropy-of-smooth-classes/index.md) — check scope and support for outlined arguments
- [chaining-and-gaussian-comparison](../notes/empirical-processes/chaining-and-gaussian-comparison/index.md) — check scope and support for outlined arguments
- [entropy-and-maximal-inequalities](../notes/empirical-processes/entropy-and-maximal-inequalities/index.md) — check scope and support for outlined arguments
- [concentration-inequalities](../notes/empirical-processes/concentration-inequalities/index.md) — check scope and support for outlined arguments
- [multiplier-empirical-processes](../notes/empirical-processes/multiplier-empirical-processes/index.md) — check scope and support for outlined arguments
- [bootstrap-empirical-processes](../notes/empirical-processes/bootstrap-empirical-processes/index.md) — check scope and support for outlined arguments
- [sequential-empirical-processes](../notes/empirical-processes/sequential-empirical-processes/index.md) — check scope and support for outlined arguments
- [goodness-of-fit-statistics](../notes/empirical-processes/goodness-of-fit-statistics/index.md) — review application or example in prose
- [sieve-and-penalized-estimators](../notes/empirical-processes/sieve-and-penalized-estimators/index.md) — check scope and support for outlined arguments

### Statistical decision theory

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 33 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [overview-and-roadmap](../notes/statistical-decision-theory/overview-and-roadmap/index.md) — review application or example in prose
- [tests-decision-functions-dual-pairings](../notes/statistical-decision-theory/tests-decision-functions-dual-pairings/index.md) — review application or example in prose
- [risk-sets-convex-geometry](../notes/statistical-decision-theory/risk-sets-convex-geometry/index.md) — review application or example in prose
- [deficiency-and-distance](../notes/statistical-decision-theory/deficiency-and-distance/index.md) — review application or example in prose
- [likelihood-ratios-hellinger-geometry](../notes/statistical-decision-theory/likelihood-ratios-hellinger-geometry/index.md) — review application or example in prose
- [weak-convergence-of-experiments](../notes/statistical-decision-theory/weak-convergence-of-experiments/index.md) — check scope and support for outlined arguments
- [local-asymptotic-normality](../notes/statistical-decision-theory/local-asymptotic-normality/index.md) — review application or example in prose, check scope and support for outlined arguments
- [local-asymptotic-minimax-theory](../notes/statistical-decision-theory/local-asymptotic-minimax-theory/index.md) — review application or example in prose, check scope and support for outlined arguments
- [convolution-and-asymptotic-admissibility](../notes/statistical-decision-theory/convolution-and-asymptotic-admissibility/index.md) — check scope and support for outlined arguments
- [global-asymptotic-normality](../notes/statistical-decision-theory/global-asymptotic-normality/index.md) — review application or example in prose
- [quadratic-likelihood-approximation](../notes/statistical-decision-theory/quadratic-likelihood-approximation/index.md) — review application or example in prose
- [tests-and-confidence-sets-gaussian](../notes/statistical-decision-theory/tests-and-confidence-sets-gaussian/index.md) — review application or example in prose
- [posterior-distributions-and-bayes-procedures](../notes/statistical-decision-theory/posterior-distributions-and-bayes-procedures/index.md) — review application or example in prose, check scope and support for outlined arguments
- [sequential-experiments](../notes/statistical-decision-theory/sequential-experiments/index.md) — review application or example in prose
- [independent-nonidentically-distributed-observations](../notes/statistical-decision-theory/independent-nonidentically-distributed-observations/index.md) — check scope and support for outlined arguments
- [empirical-measures-and-vc-classes](../notes/statistical-decision-theory/empirical-measures-and-vc-classes/index.md) — review application or example in prose, check scope and support for outlined arguments
- [consistent-and-root-n-estimation](../notes/statistical-decision-theory/consistent-and-root-n-estimation/index.md) — review application or example in prose
- [synthesis-experiments-to-procedures](../notes/statistical-decision-theory/synthesis-experiments-to-procedures/index.md) — review application or example in prose

### Information theory

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 30 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [relative-entropy-log-sum-inequality](../notes/information-theory/relative-entropy-log-sum-inequality/index.md) — check scope and support for outlined arguments, review repeated heading: Gibbs inequality
- [mutual-information-conditional-mutual-information](../notes/information-theory/mutual-information-conditional-mutual-information/index.md) — review repeated heading: Chain rules
- [data-processing-sufficiency](../notes/information-theory/data-processing-sufficiency/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Data-processing inequality
- [fano-inequality-inverse-bounds](../notes/information-theory/fano-inequality-inverse-bounds/index.md) — review application or example in prose
- [variational-formulas-information](../notes/information-theory/variational-formulas-information/index.md) — review application or example in prose, check scope and support for outlined arguments
- [asymptotic-equipartition-property](../notes/information-theory/asymptotic-equipartition-property/index.md) — review application or example in prose, check scope and support for outlined arguments
- [entropy-rates-stochastic-processes](../notes/information-theory/entropy-rates-stochastic-processes/index.md) — check scope and support for outlined arguments
- [method-of-types](../notes/information-theory/method-of-types/index.md) — check scope and support for outlined arguments, review repeated heading: Types and type classes
- [sanov-theorem-information-projections](../notes/information-theory/sanov-theorem-information-projections/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Information projection
- [information-spectrum](../notes/information-theory/information-spectrum/index.md) — check scope and support for outlined arguments
- [prefix-codes-kraft-mcmillan](../notes/information-theory/prefix-codes-kraft-mcmillan/index.md) — review application or example in prose, check scope and support for outlined arguments
- [lossless-source-coding-theorem](../notes/information-theory/lossless-source-coding-theorem/index.md) — review application or example in prose, check scope and support for outlined arguments
- [redundancy-mismatched-coding](../notes/information-theory/redundancy-mismatched-coding/index.md) — review application or example in prose, check scope and support for outlined arguments
- [universal-source-coding-minimax-redundancy](../notes/information-theory/universal-source-coding-minimax-redundancy/index.md) — check scope and support for outlined arguments, review repeated heading: Normalized maximum likelihood
- [kolmogorov-complexity-algorithmic-information](../notes/information-theory/kolmogorov-complexity-algorithmic-information/index.md) — review application or example in prose, check scope and support for outlined arguments
- [channels-stochastic-kernels-capacity](../notes/information-theory/channels-stochastic-kernels-capacity/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Concavity in the input law
- [channel-coding-achievability](../notes/information-theory/channel-coding-achievability/index.md) — review application or example in prose, check scope and support for outlined arguments
- [channel-coding-converse](../notes/information-theory/channel-coding-converse/index.md) — review application or example in prose, check scope and support for outlined arguments
- [strong-converses-error-exponents](../notes/information-theory/strong-converses-error-exponents/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Strong converse
- [continuous-alphabets-differential-entropy](../notes/information-theory/continuous-alphabets-differential-entropy/index.md) — check scope and support for outlined arguments, review repeated heading: Differential entropy, review repeated heading: Change of variables
- [gaussian-extremality-gaussian-channels](../notes/information-theory/gaussian-extremality-gaussian-channels/index.md) — review application or example in prose, check scope and support for outlined arguments
- [rate-distortion-function](../notes/information-theory/rate-distortion-function/index.md) — review application or example in prose
- [rate-distortion-theorem](../notes/information-theory/rate-distortion-theorem/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Converse by single-letterization
- [variational-characterization-rate-distortion](../notes/information-theory/variational-characterization-rate-distortion/index.md) — review application or example in prose, check scope and support for outlined arguments
- [source-channel-separation](../notes/information-theory/source-channel-separation/index.md) — review repeated heading: Lossless separation
- [entropy-power-inequality](../notes/information-theory/entropy-power-inequality/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Entropy power, review repeated heading: Entropy power inequality
- [entropy-fisher-information](../notes/information-theory/entropy-fisher-information/index.md) — review application or example in prose, check scope and support for outlined arguments
- [information-hypothesis-testing](../notes/information-theory/information-hypothesis-testing/index.md) — review application or example in prose, check scope and support for outlined arguments, review repeated heading: Chernoff-Stein lemma, review repeated heading: Chernoff information
- [information-estimation-statistical-experiments](../notes/information-theory/information-estimation-statistical-experiments/index.md) — review application or example in prose, check scope and support for outlined arguments

### Information geometry

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 31 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [tangent-spaces-score-representation](../notes/information-geometry/tangent-spaces-score-representation/index.md) — review application or example in prose
- [fisher-information-metric](../notes/information-geometry/fisher-information-metric/index.md) — review application or example in prose
- [cencov-theorem](../notes/information-geometry/cencov-theorem/index.md) — review application or example in prose
- [probability-simplex](../notes/information-geometry/probability-simplex/index.md) — review application or example in prose
- [affine-connections-covariant-derivatives](../notes/information-geometry/affine-connections-covariant-derivatives/index.md) — review application or example in prose
- [dual-connections](../notes/information-geometry/dual-connections/index.md) — review application or example in prose, review repeated heading: Metric duality
- [alpha-connections](../notes/information-geometry/alpha-connections/index.md) — review application or example in prose
- [kl-divergence-canonical-example](../notes/information-geometry/kl-divergence-canonical-example/index.md) — review application or example in prose
- [bregman-divergences](../notes/information-geometry/bregman-divergences/index.md) — review application or example in prose
- [dually-flat-manifolds](../notes/information-geometry/dually-flat-manifolds/index.md) — review application or example in prose
- [canonical-divergence](../notes/information-geometry/canonical-divergence/index.md) — review application or example in prose
- [dual-geodesics-pythagorean-theorem](../notes/information-geometry/dual-geodesics-pythagorean-theorem/index.md) — review application or example in prose
- [information-projections](../notes/information-geometry/information-projections/index.md) — review application or example in prose, review repeated heading: Alternating projections
- [exponential-families-dually-flat-manifolds](../notes/information-geometry/exponential-families-dually-flat-manifolds/index.md) — review application or example in prose
- [natural-gradient](../notes/information-geometry/natural-gradient/index.md) — review application or example in prose
- [chernoff-information-geodesic-testing](../notes/information-geometry/chernoff-information-geodesic-testing/index.md) — review application or example in prose

### Causal inference

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 20 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [potential-outcomes](../notes/causal-inference/potential-outcomes/index.md) — review application or example in prose
- [matching-and-stratification](../notes/causal-inference/matching-and-stratification/index.md) — review application or example in prose, check scope and support for outlined arguments
- [directed-acyclic-graphs](../notes/causal-inference/directed-acyclic-graphs/index.md) — check scope and support for outlined arguments
- [d-separation](../notes/causal-inference/d-separation/index.md) — check scope and support for outlined arguments
- [do-calculus](../notes/causal-inference/do-calculus/index.md) — review application or example in prose, check scope and support for outlined arguments
- [inverse-probability-weighting](../notes/causal-inference/inverse-probability-weighting/index.md) — review application or example in prose
- [doubly-robust-estimation](../notes/causal-inference/doubly-robust-estimation/index.md) — review application or example in prose, check scope and support for outlined arguments
- [efficient-influence-functions](../notes/causal-inference/efficient-influence-functions/index.md) — check scope and support for outlined arguments
- [difference-in-differences](../notes/causal-inference/difference-in-differences/index.md) — review application or example in prose, check scope and support for outlined arguments
- [regression-discontinuity-designs](../notes/causal-inference/regression-discontinuity-designs/index.md) — review application or example in prose, check scope and support for outlined arguments
- [longitudinal-treatment-regimes](../notes/causal-inference/longitudinal-treatment-regimes/index.md) — review application or example in prose
- [sensitivity-analysis](../notes/causal-inference/sensitivity-analysis/index.md) — review application or example in prose, check scope and support for outlined arguments

### Statistical learning

Add or complete the opening goal, exercise set with hints and solutions, and chapter references on 23 pages. Prioritize dependencies and consolidate overlapping sections before expanding.

- [empirical-risk-minimization](../notes/statistical-learning/empirical-risk-minimization/index.md) — check scope and support for outlined arguments
- [concentration-inequalities](../notes/statistical-learning/concentration-inequalities/index.md) — check scope and support for outlined arguments
- [vc-dimension](../notes/statistical-learning/vc-dimension/index.md) — check scope and support for outlined arguments
- [rademacher-complexity](../notes/statistical-learning/rademacher-complexity/index.md) — check scope and support for outlined arguments
- [covering-numbers-and-entropy](../notes/statistical-learning/covering-numbers-and-entropy/index.md) — check scope and support for outlined arguments
- [margins-in-classification](../notes/statistical-learning/margins-in-classification/index.md) — review application or example in prose, check scope and support for outlined arguments
- [surrogate-losses-and-calibration](../notes/statistical-learning/surrogate-losses-and-calibration/index.md) — check scope and support for outlined arguments
- [regularization](../notes/statistical-learning/regularization/index.md) — review application or example in prose
- [kernel-methods-and-rkhs](../notes/statistical-learning/kernel-methods-and-rkhs/index.md) — check scope and support for outlined arguments
- [support-vector-machines](../notes/statistical-learning/support-vector-machines/index.md) — review application or example in prose, check scope and support for outlined arguments
- [model-selection-and-aggregation](../notes/statistical-learning/model-selection-and-aggregation/index.md) — review application or example in prose
- [stability-and-generalization](../notes/statistical-learning/stability-and-generalization/index.md) — check scope and support for outlined arguments
- [boosting](../notes/statistical-learning/boosting/index.md) — check scope and support for outlined arguments
- [deep-learning-theory-interfaces](../notes/statistical-learning/deep-learning-theory-interfaces/index.md) — review application or example in prose, check scope and support for outlined arguments
- [distribution-shift-and-domain-adaptation](../notes/statistical-learning/distribution-shift-and-domain-adaptation/index.md) — review application or example in prose
- [pac-bayes-bounds](../notes/statistical-learning/pac-bayes-bounds/index.md) — review application or example in prose, check scope and support for outlined arguments
- [compatibility-irrepresentability-support-recovery](../notes/statistical-learning/compatibility-irrepresentability-support-recovery/index.md) — review application or example in prose
- [nonconvex-sparse-penalties](../notes/statistical-learning/nonconvex-sparse-penalties/index.md) — review application or example in prose
- [minimax-rates-oracle-inequalities](../notes/statistical-learning/minimax-rates-oracle-inequalities/index.md) — review application or example in prose, check scope and support for outlined arguments

### Reinforcement learning

- [sampling-models](../notes/reinforcement-learning/sampling-models/index.md) — review application or example in prose
- [general-function-approximation](../notes/reinforcement-learning/general-function-approximation/index.md) — review application or example in prose
- [policy-gradient-convergence](../notes/reinforcement-learning/policy-gradient-convergence/index.md) — review application or example in prose
- [deep-q-networks](../notes/reinforcement-learning/deep-q-networks/index.md) — review application or example in prose
- [imitation-learning](../notes/reinforcement-learning/imitation-learning/index.md) — review application or example in prose
- [rlhf](../notes/reinforcement-learning/rlhf/index.md) — review application or example in prose
- [monte-carlo-tree-search](../notes/reinforcement-learning/monte-carlo-tree-search/index.md) — review application or example in prose
- [concentration-inequalities](../notes/reinforcement-learning/concentration-inequalities/index.md) — review application or example in prose
- [stochastic-approximation](../notes/reinforcement-learning/stochastic-approximation/index.md) — review application or example in prose
- [convex-optimization-and-duality](../notes/reinforcement-learning/convex-optimization-and-duality/index.md) — review application or example in prose
- [information-theoretic-lower-bounds](../notes/reinforcement-learning/information-theoretic-lower-bounds/index.md) — review application or example in prose
- [matrix-analysis-and-fixed-points](../notes/reinforcement-learning/matrix-analysis-and-fixed-points/index.md) — review application or example in prose
