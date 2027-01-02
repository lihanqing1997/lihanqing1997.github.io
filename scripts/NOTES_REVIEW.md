# Technical notes review

Internal standards only. Standard I covers 21 background subjects. Standard II covers 3 research subjects. Both require complete proofs. Public categories are unchanged.

Start with the [current mathematical audit](NOTES_AUDIT.md). Review the [organization](#organization), [presentation](#presentation-and-practice) and [research checks](#standard-ii-reading-priorities).

See the [mathematical findings and corrections](NOTES_PROOF_REVIEW.md) and the [shared standard](NOTES_QUALITY_STANDARD.md). Math History is excluded. Select a subject to inspect its source ledger.

Run `node scripts/note-review.mjs` after building the matching revision. This report regenerates only after structural checks pass. The mathematical findings are maintained separately.

## Proof coverage

Counts after Pages refer to blocks. Claims include theorems, propositions, lemmas and corollaries. Cues overlap. Every argument still needs mathematical review.

| Subject | Standard | Pages | Proofs | Solutions | Claims | outline | trace | external | shortcut | compact | exchange | scope | prose | empty |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [Linear algebra](reviews/linear-algebra.md) | I | 20 | 58 | 0 | 87 | 0 | 31 | 0 | 2 | 1 | 0 | 0 | 0 | 0 |
| [Abstract algebra](reviews/abstract-algebra.md) | I | 20 | 52 | 0 | 92 | 1 | 41 | 0 | 2 | 5 | 0 | 0 | 0 | 0 |
| [Real analysis](reviews/real-analysis.md) | I | 50 | 277 | 0 | 281 | 9 | 8 | 0 | 17 | 18 | 35 | 1 | 1 | 0 |
| [Complex analysis](reviews/complex-analysis.md) | I | 25 | 67 | 0 | 132 | 0 | 78 | 0 | 4 | 5 | 3 | 2 | 3 | 0 |
| [Functional analysis](reviews/functional-analysis.md) | I | 25 | 114 | 0 | 114 | 0 | 0 | 0 | 5 | 4 | 7 | 0 | 1 | 0 |
| [General topology](reviews/general-topology.md) | I | 20 | 96 | 0 | 98 | 0 | 4 | 0 | 2 | 6 | 0 | 0 | 2 | 0 |
| [Differential geometry](reviews/differential-geometry.md) | I | 20 | 34 | 0 | 53 | 0 | 22 | 0 | 0 | 4 | 1 | 3 | 1 | 0 |
| [Number theory](reviews/number-theory.md) | I | 20 | 44 | 0 | 62 | 2 | 19 | 0 | 1 | 6 | 0 | 5 | 1 | 0 |
| [Optimization](reviews/optimization.md) | I | 31 | 88 | 0 | 91 | 8 | 4 | 0 | 3 | 1 | 2 | 0 | 1 | 0 |
| [Optimal transport](reviews/optimal-transport.md) | I | 29 | 118 | 56 | 139 | 0 | 18 | 12 | 12 | 36 | 28 | 28 | 1 | 0 |
| [Numerical analysis](reviews/numerical-analysis.md) | I | 30 | 40 | 0 | 112 | 0 | 76 | 0 | 1 | 7 | 0 | 1 | 2 | 0 |
| [Differential equations](reviews/differential-equations.md) | I | 20 | 41 | 0 | 55 | 0 | 16 | 0 | 1 | 5 | 3 | 3 | 2 | 0 |
| [Probability theory](reviews/probability-theory.md) | I | 55 | 296 | 57 | 290 | 0 | 0 | 8 | 10 | 20 | 65 | 13 | 3 | 0 |
| [Statistical inference](reviews/statistical-inference.md) | II | 29 | 127 | 0 | 134 | 12 | 13 | 0 | 0 | 10 | 1 | 6 | 0 | 0 |
| [Survival analysis](reviews/survival-analysis.md) | II | 18 | 92 | 0 | 94 | 9 | 5 | 0 | 1 | 3 | 1 | 2 | 0 | 0 |
| [Bayesian statistics](reviews/bayesian-statistics.md) | II | 44 | 272 | 0 | 284 | 27 | 23 | 0 | 1 | 51 | 11 | 7 | 0 | 0 |
| [Empirical processes](reviews/empirical-processes.md) | I | 28 | 82 | 4 | 132 | 11 | 52 | 0 | 3 | 2 | 3 | 4 | 0 | 0 |
| [Statistical decision theory](reviews/statistical-decision-theory.md) | I | 33 | 76 | 3 | 124 | 6 | 48 | 0 | 0 | 3 | 5 | 2 | 1 | 0 |
| [Information theory](reviews/information-theory.md) | I | 30 | 163 | 0 | 206 | 35 | 75 | 0 | 2 | 30 | 2 | 0 | 0 | 0 |
| [Information geometry](reviews/information-geometry.md) | I | 31 | 117 | 0 | 128 | 0 | 13 | 0 | 5 | 12 | 2 | 1 | 1 | 0 |
| [Causal inference](reviews/causal-inference.md) | I | 20 | 74 | 0 | 75 | 14 | 2 | 0 | 2 | 11 | 0 | 0 | 0 | 0 |
| [Statistical learning](reviews/statistical-learning.md) | I | 23 | 179 | 0 | 185 | 26 | 8 | 0 | 2 | 10 | 0 | 2 | 0 | 0 |
| [Reinforcement learning](reviews/reinforcement-learning.md) | I | 33 | 104 | 175 | 90 | 0 | 0 | 0 | 6 | 63 | 6 | 0 | 1 | 0 |
| [Transformers](reviews/transformers.md) | I | 25 | 4 | 92 | 3 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |
| Total |  | 679 | 2615 | 387 | 3061 | 160 | 556 | 20 | 83 | 313 | 175 | 81 | 21 | 0 |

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

Counts refer to pages needing a check. A prose example may already meet the objective. Repeated headings can be intentional. Outlook checks for a research or reading page under Standard II. Presence alone cannot establish quality.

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
| [Probability theory](reviews/probability-theory.md) | 0 | 0 | 0 | 0 | 0 | Optional |
| [Statistical inference](reviews/statistical-inference.md) | 29 | 29 | 29 | 7 | 0 | Identify or complete |
| [Survival analysis](reviews/survival-analysis.md) | 18 | 18 | 18 | 5 | 0 | Identify or complete |
| [Bayesian statistics](reviews/bayesian-statistics.md) | 44 | 44 | 44 | 18 | 4 | Identify or complete |
| [Empirical processes](reviews/empirical-processes.md) | 26 | 26 | 26 | 3 | 0 | Optional |
| [Statistical decision theory](reviews/statistical-decision-theory.md) | 31 | 31 | 31 | 13 | 0 | Optional |
| [Information theory](reviews/information-theory.md) | 30 | 30 | 30 | 21 | 13 | Optional |
| [Information geometry](reviews/information-geometry.md) | 31 | 31 | 31 | 16 | 2 | Optional |
| [Causal inference](reviews/causal-inference.md) | 20 | 20 | 20 | 9 | 0 | Optional |
| [Statistical learning](reviews/statistical-learning.md) | 23 | 23 | 23 | 10 | 0 | Optional |
| [Reinforcement learning](reviews/reinforcement-learning.md) | 0 | 0 | 0 | 12 | 0 | Optional |
| [Transformers](reviews/transformers.md) | 0 | 0 | 0 | 0 | 0 | Optional |
| Total | 533 | 533 | 533 | 216 | 41 |  |

## Presentation and practice

First three checks count pages needing review among non-lab pages. Numbering includes substantive subsections. Contents must be collapsed and cover main sections in order. Quick links must lead to the subject and applicable closing sections. Teaching includes chapters, topics and appendices. Worked counts teaching pages without a labeled worked example. Inspect calculations and prose before adding material. Problems counts individual exercises on teaching pages.

| Subject | Non-lab | Numbering | Contents | Quick links | Teaching | Worked | Problems |
|---|---|---|---|---|---|---|---|
| [Linear algebra](reviews/linear-algebra.md) | 20 | 20 | 20 | 20 | 20 | 20 | 0 |
| [Abstract algebra](reviews/abstract-algebra.md) | 20 | 20 | 20 | 20 | 20 | 20 | 0 |
| [Real analysis](reviews/real-analysis.md) | 50 | 50 | 50 | 50 | 50 | 50 | 0 |
| [Complex analysis](reviews/complex-analysis.md) | 25 | 25 | 25 | 25 | 25 | 25 | 0 |
| [Functional analysis](reviews/functional-analysis.md) | 25 | 25 | 25 | 25 | 25 | 25 | 0 |
| [General topology](reviews/general-topology.md) | 20 | 20 | 20 | 20 | 20 | 20 | 0 |
| [Differential geometry](reviews/differential-geometry.md) | 20 | 20 | 20 | 20 | 20 | 20 | 0 |
| [Number theory](reviews/number-theory.md) | 20 | 20 | 20 | 20 | 20 | 20 | 0 |
| [Optimization](reviews/optimization.md) | 31 | 31 | 31 | 31 | 31 | 31 | 0 |
| [Optimal transport](reviews/optimal-transport.md) | 29 | 29 | 29 | 29 | 28 | 28 | 56 |
| [Numerical analysis](reviews/numerical-analysis.md) | 30 | 30 | 30 | 30 | 30 | 30 | 0 |
| [Differential equations](reviews/differential-equations.md) | 20 | 20 | 20 | 20 | 20 | 20 | 0 |
| [Probability theory](reviews/probability-theory.md) | 55 | 55 | 55 | 55 | 55 | 0 | 57 |
| [Statistical inference](reviews/statistical-inference.md) | 29 | 29 | 29 | 29 | 29 | 29 | 0 |
| [Survival analysis](reviews/survival-analysis.md) | 18 | 18 | 18 | 18 | 18 | 18 | 0 |
| [Bayesian statistics](reviews/bayesian-statistics.md) | 44 | 44 | 44 | 44 | 44 | 44 | 0 |
| [Empirical processes](reviews/empirical-processes.md) | 28 | 28 | 28 | 28 | 28 | 27 | 4 |
| [Statistical decision theory](reviews/statistical-decision-theory.md) | 33 | 33 | 33 | 33 | 33 | 31 | 3 |
| [Information theory](reviews/information-theory.md) | 30 | 30 | 30 | 30 | 30 | 30 | 0 |
| [Information geometry](reviews/information-geometry.md) | 31 | 31 | 31 | 31 | 31 | 31 | 0 |
| [Causal inference](reviews/causal-inference.md) | 20 | 20 | 20 | 20 | 20 | 20 | 0 |
| [Statistical learning](reviews/statistical-learning.md) | 23 | 23 | 23 | 23 | 23 | 23 | 0 |
| [Reinforcement learning](reviews/reinforcement-learning.md) | 32 | 1 | 0 | 0 | 31 | 13 | 171 |
| [Transformers](reviews/transformers.md) | 24 | 24 | 24 | 24 | 23 | 0 | 92 |
| Total | 677 | 646 | 645 | 645 | 674 | 575 | 383 |

## Exercise distribution

Teaching pages only. Compare the counts with 3–6 for I and 5–10 for II. Counts outside a range prompt a check of difficulty and coverage. They do not determine compliance.

| Subject | Typical range | None | Below range, nonzero | Within | Above |
|---|---|---|---|---|---|
| [Linear algebra](reviews/linear-algebra.md) | 3–6 | 20 | 0 | 0 | 0 |
| [Abstract algebra](reviews/abstract-algebra.md) | 3–6 | 20 | 0 | 0 | 0 |
| [Real analysis](reviews/real-analysis.md) | 3–6 | 50 | 0 | 0 | 0 |
| [Complex analysis](reviews/complex-analysis.md) | 3–6 | 25 | 0 | 0 | 0 |
| [Functional analysis](reviews/functional-analysis.md) | 3–6 | 25 | 0 | 0 | 0 |
| [General topology](reviews/general-topology.md) | 3–6 | 20 | 0 | 0 | 0 |
| [Differential geometry](reviews/differential-geometry.md) | 3–6 | 20 | 0 | 0 | 0 |
| [Number theory](reviews/number-theory.md) | 3–6 | 20 | 0 | 0 | 0 |
| [Optimization](reviews/optimization.md) | 3–6 | 31 | 0 | 0 | 0 |
| [Optimal transport](reviews/optimal-transport.md) | 3–6 | 0 | 28 | 0 | 0 |
| [Numerical analysis](reviews/numerical-analysis.md) | 3–6 | 30 | 0 | 0 | 0 |
| [Differential equations](reviews/differential-equations.md) | 3–6 | 20 | 0 | 0 | 0 |
| [Probability theory](reviews/probability-theory.md) | 3–6 | 0 | 55 | 0 | 0 |
| [Statistical inference](reviews/statistical-inference.md) | 5–10 | 29 | 0 | 0 | 0 |
| [Survival analysis](reviews/survival-analysis.md) | 5–10 | 18 | 0 | 0 | 0 |
| [Bayesian statistics](reviews/bayesian-statistics.md) | 5–10 | 44 | 0 | 0 | 0 |
| [Empirical processes](reviews/empirical-processes.md) | 3–6 | 26 | 2 | 0 | 0 |
| [Statistical decision theory](reviews/statistical-decision-theory.md) | 3–6 | 31 | 2 | 0 | 0 |
| [Information theory](reviews/information-theory.md) | 3–6 | 30 | 0 | 0 | 0 |
| [Information geometry](reviews/information-geometry.md) | 3–6 | 31 | 0 | 0 | 0 |
| [Causal inference](reviews/causal-inference.md) | 3–6 | 20 | 0 | 0 | 0 |
| [Statistical learning](reviews/statistical-learning.md) | 3–6 | 23 | 0 | 0 | 0 |
| [Reinforcement learning](reviews/reinforcement-learning.md) | 3–6 | 0 | 3 | 18 | 10 |
| [Transformers](reviews/transformers.md) | 3–6 | 0 | 0 | 23 | 0 |

## Standard II reading priorities

Counts show teaching pages where a text search found no cue for the indicated topic. Even a positive match can be incidental. Review assumptions, sharpness, method, reusable lemmas and actual papers directly. The outlook column in Organization checks for a final reading or research page. An ordinary chapter may already contain much of that material.

| Subject | Teaching | assumption analysis | limitations | research connection | Outlook |
|---|---|---|---|---|---|
| [Statistical inference](reviews/statistical-inference.md) | 29 | 2 | 12 | 29 | Identify or complete |
| [Survival analysis](reviews/survival-analysis.md) | 18 | 1 | 4 | 18 | Identify or complete |
| [Bayesian statistics](reviews/bayesian-statistics.md) | 44 | 8 | 15 | 42 | Identify or complete |
