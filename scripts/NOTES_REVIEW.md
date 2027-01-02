# Technical notes review

See the [mathematical findings and corrections](NOTES_PROOF_REVIEW.md) and the [shared standard](NOTES_QUALITY_STANDARD.md). Math History is excluded. Select a subject to inspect its source ledger.

Run `node scripts/note-review.mjs` after building the matching revision. This report regenerates only after structural checks pass. The mathematical findings are maintained separately.

## Proof coverage

Counts after Pages refer to blocks. Claims include theorems, propositions, lemmas and corollaries. Cues overlap. Every argument still needs mathematical review.

| Subject | Level | Pages | Proofs | Solutions | Claims | outline | trace | external | shortcut | compact | exchange | scope | prose | empty |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [Linear algebra](reviews/linear-algebra.md) | I | 20 | 58 | 0 | 87 | 0 | 31 | 0 | 2 | 2 | 0 | 0 | 0 | 0 |
| [Abstract algebra](reviews/abstract-algebra.md) | I | 20 | 52 | 0 | 92 | 2 | 41 | 0 | 1 | 6 | 0 | 0 | 0 | 0 |
| [Real analysis](reviews/real-analysis.md) | I | 50 | 277 | 0 | 281 | 10 | 8 | 0 | 17 | 18 | 35 | 1 | 1 | 0 |
| [Complex analysis](reviews/complex-analysis.md) | I | 25 | 67 | 0 | 132 | 0 | 78 | 0 | 4 | 6 | 3 | 2 | 3 | 0 |
| [Functional analysis](reviews/functional-analysis.md) | I | 25 | 114 | 0 | 114 | 0 | 0 | 0 | 5 | 4 | 7 | 0 | 1 | 0 |
| [General topology](reviews/general-topology.md) | I | 20 | 96 | 0 | 98 | 1 | 4 | 0 | 2 | 6 | 0 | 0 | 2 | 0 |
| [Differential geometry](reviews/differential-geometry.md) | I | 20 | 34 | 0 | 53 | 1 | 22 | 0 | 0 | 4 | 1 | 3 | 1 | 0 |
| [Number theory](reviews/number-theory.md) | I | 20 | 44 | 0 | 62 | 3 | 19 | 0 | 1 | 6 | 0 | 5 | 1 | 0 |
| [Optimization](reviews/optimization.md) | I | 31 | 88 | 0 | 91 | 9 | 4 | 0 | 3 | 1 | 2 | 0 | 1 | 0 |
| [Optimal transport](reviews/optimal-transport.md) | I | 29 | 118 | 56 | 139 | 0 | 18 | 12 | 12 | 36 | 28 | 28 | 1 | 0 |
| [Numerical analysis](reviews/numerical-analysis.md) | I | 30 | 40 | 0 | 112 | 0 | 76 | 0 | 1 | 8 | 0 | 1 | 2 | 0 |
| [Differential equations](reviews/differential-equations.md) | I | 20 | 41 | 0 | 55 | 1 | 16 | 0 | 1 | 6 | 2 | 3 | 2 | 0 |
| [Probability theory](reviews/probability-theory.md) | II | 55 | 271 | 0 | 290 | 46 | 25 | 0 | 6 | 20 | 40 | 5 | 3 | 0 |
| [Statistical inference](reviews/statistical-inference.md) | II | 29 | 127 | 0 | 134 | 13 | 13 | 0 | 0 | 10 | 1 | 6 | 0 | 0 |
| [Survival analysis](reviews/survival-analysis.md) | III | 18 | 92 | 0 | 94 | 10 | 5 | 0 | 1 | 4 | 1 | 2 | 0 | 0 |
| [Bayesian statistics](reviews/bayesian-statistics.md) | III | 44 | 272 | 0 | 284 | 28 | 23 | 0 | 1 | 52 | 11 | 7 | 0 | 0 |
| [Empirical processes](reviews/empirical-processes.md) | II | 28 | 82 | 0 | 132 | 13 | 52 | 0 | 3 | 3 | 2 | 4 | 0 | 0 |
| [Statistical decision theory](reviews/statistical-decision-theory.md) | II | 33 | 75 | 0 | 124 | 7 | 49 | 0 | 0 | 3 | 4 | 2 | 1 | 0 |
| [Information theory](reviews/information-theory.md) | I | 30 | 163 | 0 | 206 | 36 | 75 | 0 | 2 | 31 | 1 | 0 | 0 | 0 |
| [Information geometry](reviews/information-geometry.md) | I | 31 | 117 | 0 | 128 | 0 | 13 | 0 | 5 | 13 | 2 | 1 | 1 | 0 |
| [Causal inference](reviews/causal-inference.md) | III | 20 | 74 | 0 | 75 | 16 | 2 | 0 | 2 | 12 | 0 | 0 | 0 | 0 |
| [Statistical learning](reviews/statistical-learning.md) | II | 23 | 179 | 0 | 185 | 27 | 8 | 0 | 2 | 11 | 0 | 2 | 0 | 0 |
| [Reinforcement learning](reviews/reinforcement-learning.md) | III | 33 | 104 | 175 | 90 | 0 | 0 | 0 | 6 | 64 | 6 | 0 | 1 | 0 |
| [Transformers](reviews/transformers.md) | III | 25 | 4 | 92 | 3 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |
| Total |  | 679 | 2589 | 323 | 3061 | 223 | 582 | 12 | 78 | 326 | 146 | 73 | 21 | 0 |

## How to use the cues

- **outline** — Locate a complete companion argument or supply the missing steps.
- **trace** — Locate support in prose, another section or a cited result. Supply a proof if absent.
- **external** — Verify the precise source, scope and hypotheses of this imported result.
- **shortcut** — Inspect the flagged transition and fill any omitted reasoning.
- **compact** — Reproduce this short argument and check every implication, including equality cases.
- **exchange** — Verify the convergence mode and hypotheses for the interchange.
- **scope** — Compare the qualified argument with every part of the stated claim.
- **prose** — Check the argument outside a dedicated proof or solution block.
- **empty** — Supply the missing argument.

A claim is paired heuristically with the first proof before a new section, exercise or another claim. An outline retains its flag even where a full companion exists. External tags or titles trigger a source check. Compact means fewer than 160 source characters after removing labels and delimiters. Shortcut and exchange use selected phrases. Scope indicates a custom proof title. Prose detects selected labels and argument phrases in examples and remarks. Untagged reasoning, mathematical validity, citation accuracy and the quality of a research connection require direct reading.

## Organization

Counts refer to pages needing a check. A prose example may already meet the objective. Repeated headings can be intentional. Outlook checks for a research or reading page at level III. Presence alone cannot establish quality.

| Subject | Goals | Exercises | Sources | Examples | Repeated headings | Outlook |
|---|---|---|---|---|---|---|
| [Linear algebra](reviews/linear-algebra.md) | 20 | 20 | 20 | 0 | 0 | Optional |
| [Abstract algebra](reviews/abstract-algebra.md) | 20 | 20 | 20 | 0 | 2 | Optional |
| [Real analysis](reviews/real-analysis.md) | 50 | 50 | 50 | 24 | 0 | Optional |
| [Complex analysis](reviews/complex-analysis.md) | 25 | 25 | 25 | 6 | 9 | Optional |
| [Functional analysis](reviews/functional-analysis.md) | 25 | 25 | 25 | 6 | 0 | Optional |
| [General topology](reviews/general-topology.md) | 20 | 20 | 20 | 4 | 1 | Optional |
| [Differential geometry](reviews/differential-geometry.md) | 20 | 20 | 20 | 3 | 0 | Optional |
| [Number theory](reviews/number-theory.md) | 20 | 20 | 20 | 3 | 0 | Optional |
| [Optimization](reviews/optimization.md) | 31 | 31 | 31 | 8 | 0 | Optional |
| [Optimal transport](reviews/optimal-transport.md) | 0 | 0 | 0 | 8 | 0 | Optional |
| [Numerical analysis](reviews/numerical-analysis.md) | 30 | 30 | 30 | 29 | 10 | Optional |
| [Differential equations](reviews/differential-equations.md) | 20 | 20 | 20 | 11 | 0 | Optional |
| [Probability theory](reviews/probability-theory.md) | 55 | 55 | 55 | 19 | 0 | Optional |
| [Statistical inference](reviews/statistical-inference.md) | 29 | 29 | 29 | 7 | 0 | Optional |
| [Survival analysis](reviews/survival-analysis.md) | 18 | 18 | 18 | 5 | 0 | Add or identify |
| [Bayesian statistics](reviews/bayesian-statistics.md) | 44 | 44 | 44 | 18 | 4 | Add or identify |
| [Empirical processes](reviews/empirical-processes.md) | 28 | 28 | 28 | 4 | 0 | Optional |
| [Statistical decision theory](reviews/statistical-decision-theory.md) | 33 | 33 | 33 | 15 | 0 | Optional |
| [Information theory](reviews/information-theory.md) | 30 | 30 | 30 | 21 | 13 | Optional |
| [Information geometry](reviews/information-geometry.md) | 31 | 31 | 31 | 16 | 2 | Optional |
| [Causal inference](reviews/causal-inference.md) | 20 | 20 | 20 | 9 | 0 | Add or identify |
| [Statistical learning](reviews/statistical-learning.md) | 23 | 23 | 23 | 10 | 0 | Optional |
| [Reinforcement learning](reviews/reinforcement-learning.md) | 0 | 0 | 0 | 12 | 0 | Present |
| [Transformers](reviews/transformers.md) | 0 | 0 | 0 | 0 | 0 | Present |
| Total | 592 | 592 | 592 | 238 | 41 |  |
