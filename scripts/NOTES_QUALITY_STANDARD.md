# Shared standard for all notes

Apply this standard to every technical subject, including older pages without
template markers. A reader with the stated prerequisites should be able to
follow the argument and solve a new problem without guessing an essential
step. Use Optimal Transport for proof depth, Transformers for worked
explanations and Reinforcement Learning for supplementary material.

**Math History is the only subject exception.** Keep a clear narrative.
Explain the historical problem, the development and why it mattered.
Attribute historical claims and distinguish modern notation from historical
terminology. Keep the navigation, accuracy and readability checks. Formal
goals, numbered results, exercises and a research chapter are optional here.

## Subject emphasis

The [subject map](proof-review.mjs) assigns each technical subject exactly once.
Choose the depth of coverage by the purpose of a chapter. Keep proof quality
constant. State any special prerequisites or narrower scope at the start.

| Level | Subjects | What to emphasize |
|---|---|---|
| I · Mathematical foundations | Linear Algebra, Abstract Algebra, Real Analysis, Complex Analysis, Functional Analysis, General Topology, Differential Geometry, Number Theory, Optimization, Optimal Transport, Numerical Analysis, Differential Equations, Information Theory, Information Geometry | Build a usable textbook sequence. Include concrete computations, counterexamples and links to later uses. Reliable textbook references suffice. |
| II · Research foundations | Probability Theory, Empirical Processes, Statistical Inference, Statistical Decision Theory, Statistical Learning | Explain reusable proof techniques, assumption sensitivity and transfer to statistics or ML. Connect selectively to papers and research examples. |
| III · Research subjects | Bayesian Statistics, Survival Analysis, Causal Inference, Reinforcement Learning, Transformers | Connect theory to methods, implementation or data when appropriate. Include a guided path through current papers, limitations, unresolved questions and feasible projects. |

Research outlooks are optional for I and II. A foundational chapter inside III
can teach one technique thoroughly. A research topic inside I can go further.
Give examples, exercises and references appropriate to the stated objective.

## Proof review required at every level

Apply this to proofs, derivations, examples, solution panels, appendices,
qualification paragraphs, lab explanations and arguments in prose. A reader
who knows the stated prerequisites must be able to reconstruct every step.

1. Write down the exact target. Match quantifiers, domains, constants and
   assumptions to the conclusion. Check endpoints, zero denominators, equality
   cases, existence and uniqueness separately where relevant.
2. Explain the strategy for a nontrivial proof. Introduce notation before use.
   Break lengthy arguments into meaningful steps. Explain why a construction
   works and what each display achieves. A direct corollary may take one sentence
   when the precise substitution and all hypotheses are transparent.
3. Reproduce the calculations independently. Check both directions of an
   equivalence and every part of a multipart claim. Identify the assumption or
   earlier result used at each nontrivial transition. Show intermediate bounds,
   convergence arguments and the final implication. Test a simple boundary case.
4. Supply a complete proof for each core result, locally or via a precise link
   to the complete argument. A sketch may orient the reader before that proof.
   For a genuinely external prerequisite, explicitly state what is imported,
   why the proof is outside scope, its exact hypotheses, a verifiable theorem
   or section reference and how the hypotheses hold here. Prove the application.
   Preserve the qualification on partial results until the work is complete.
5. Record the location, claim, evidence, correction and remaining uncertainties
   in the review. Recheck a repair against the original statement and dependent
   results. Keep unchecked arguments open even when the automated checks pass.

## What counts as enough detail

- Open with a question or obstruction. State what the reader will be able
  to calculate, derive, prove or distinguish.
- Define the objects, notation and assumptions before the argument that uses
  them. Point to the precise prerequisite result for a nontrivial dependency.
- Give intermediate steps and explain where each important assumption enters.
  Demonstrate a calculation or construction and interpret the result. Show
  what changes if an assumption fails. An illustration in prose can do this.
- Test transfer to a new case with independent exercises, hints and solutions.
  Include a route to further study with verifiable citations.
- Check short chapters for missing reasoning and long ones for repetition.
  Merge overlapping expansions while preserving stronger hypotheses,
  examples, qualifications, links and sources. Chapter length and counts
  of statements or exercises are diagnostic only.

## Shared implementation

Use the shared note-index and note-detail layouts, shared styles, and
[editing guide](EDITING-NOTES.md). Start with [the chapter template](templates/note-chapter.md)
or [the research template](templates/note-research.md) and replace all TODOs.
The contents template remains HTML. Use note_kind and note_chapter metadata
and maintain the topic registry. The audit discovers chapter files regardless
of registry format markers. A template marker does not certify review.

## Landing and reading order

The landing page contains the title/breadcrumb, a compact illustration when
useful, and sequential numbered contents grouped into meaningful parts. Keep a single primary reading order.
Compact shortcuts to labs, appendices and projects may accompany the contents.
Put full orientation and prerequisites in the first chapter.

Contents order is reading order. Establish dependencies before using them.
Keep identical order and numbering in English, French, and Chinese, and a
complete Back/Last page/Next page navigation chain.

## Chapter structure

1. Open with one short `note-learning-goal` paragraph labeled **Learning goal.**
   State a concrete capability. Link prerequisites where they first matter.
2. Introduce the setting, assumptions, and notation. Expose central definitions
   in `math-statement definition` blocks; routine notation can remain in prose.
3. Use mathematically named sections, with result, full proof, and explanatory
   insight where useful. Place examples and counterexamples near the relevant
   result rather than forcing them into a separate end-of-page collection.
4. Close the development with **Exercises**. Each has a stable ID and a visible
   chapter-local label, such as `Exercise 4.1`. Provide independent expandable
   **Hint** and **Solution** elements, in that order. Hints suggest a first step;
   solutions meet the main text's derivation standard.
5. Put **Sources and further reading** last in a `note-sources` section. Retain
   precise references, prerequisite links, theorem dependencies, and scope
   qualifications. Keep inline citations next to the claims they support too.

Avoid generic visible headings such as “Core facts”, “Proof guide”, or a bare
“Definition”. The standard closing labels above are intentional exceptions.
Do not impose a fixed number of sections or results on every chapter.

## Mathematical contract and statement format

- Number definitions, theorems, propositions, lemmas, corollaries, examples,
  counterexamples, and remarks in one chapter-local sequence, for example
  `Theorem 4.2 (Contraction of the Bellman operator).` Use the
  LaTeX label command to preserve a semantic ID. The renderer generates the
  number and permalink. Keep IDs when inserting results and check references.
- Use **Worked example** for a computation carried to its conclusion and
  **Example** for a shorter illustration. Both share numbering and styling.
- A block labeled **Proof** must contain the proof. Preserve qualifications such
  as **Proof under the stated assumptions**, **Derivation**, or **Proof outline**.
  Retain sketch and outline labels. The generated proof status records
  the author's description, not an independent verdict. Name and cite any imported theorem; a conditional derivation must not be
  presented as an unconditional proof. Use `note-external-input` for a separate
  paragraph explaining an imported input when helpful.
- Show constructed objects and intermediate equalities and inequalities, with
  short justifications. Naming a method in English does not carry it out. Split
  long arguments into named lemmas rather than compressing the steps into prose.
- Introduce symbols, domains, sigma-algebras, topologies, regularity, and
  quantifiers before use. State all hypotheses needed by a conclusion.
- For limits, specify the convergence mode, the domination, uniform estimate,
  or integrability condition permitting passage, and the order of limits.
  Justify exchanges of sums, integrals, expectations, derivatives, and limits.
  Distinguish almost-everywhere, in-probability, weak, norm, and pointwise claims.
- Prove the core theorem chain relative to the prerequisite notes in the
  registry. Link to precise prerequisite proofs rather than duplicating long
  results. Keep external inputs and their assumptions explicit.
- Number equations when referenced rather than numbering every display.
  Preserve existing tags during formatting changes. Prefer stable semantic
  anchors for links between pages.
- Use sentence case for headings, `\mathrm{d}` for differentials and measures,
  `A^\top` for transpose, and `A^*` for adjoint or conjugate transpose. Do not
  change mathematically meaningful notation during a format-only migration.
- Keep the canonical detail body in English; localize breadcrumbs, landing
  contents, and navigation. Prose should explain motivation, geometry, a proof
  step, or a limitation rather than restating labels.

## Page roles within the standard

Advanced topics and appendices follow the chapter requirements. When using a
separate sequence, label topics T1, T2 and so on, and appendices A, B and so
on. Keep navigation reciprocal across sequence boundaries.

A lab must give a concrete objective, runnable code, input and dependency
information, expected outcomes, independent checks, and an explanation of
failure modes or variability. Link the theory chapter. A lab can sit outside
the linear sequence.

## Research outlook

Each level III subject should end with a research outlook or guided reading
chapter. A guided reading chapter may organize its map around selected papers,
with specific questions, projects, checks and sources. It must still identify
what is proved, assumed, empirical or open.


Use the same labeled learning goal, then **Research map**, **Research
directions**, **Self-study projects**, and **Sources and further reading**, in
that order. An additional section on interpreting research claims is fine.

- The map connects selected directions to preceding chapters and gives a
  concrete question to take into a paper. Wrap tables in `note-table-scroll`.
- Give each direction a descriptive subsection, prerequisites, reading links,
  and an account of what is proved versus assumed, empirical, or open. Be
  selective rather than encyclopedic.
- Use `note-projects` for bounded projects with expandable **Suggested checks**.
  Open-ended projects need not pretend to have a unique complete solution.
- Place foundational references and reading ladders in the final source section.
  Record when current references were actually checked. Formatting alone must
  not advance that date.

## Figures and layout

Use figures when they perform mathematical work: constructions, flows, state
transitions, geometry, or convergence phenomena. Prefer sharp SVG, useful
alternative text, and mathematical captions. Use `note-comparison` and
`note-table-scroll` wrappers. Long equations scroll inside their display rather
than widening the page.

## Revision and completion checks

For a formatting-only migration, compare against the previous published source.
Preserve every statement body, proof body and qualification, formula, exercise
question and solution, citation, and navigation target. Reordering sources and
research sections is allowed when their content is retained. New wrappers,
numbers, anchors, or hints must not silently change a mathematical claim.

### Checks after every revision

1. Build with `bundle exec jekyll build`. Run `node scripts/audit-note-quality.mjs`
   against that build. Use SITE_DIR for a different output directory. The
   inventory must include every chapter, reading page, lab and appendix.
   Run the language, source structure and built link checks in the editing guide.
2. Resolve structural failures. Review the page-level editorial list.
   `node scripts/audit-note-quality.mjs --strict` also returns a failing status
   for editorial findings or proof review cues. An automated pass cannot certify a proof,
   the adequacy of an example or the accuracy of a citation.
3. Reproduce a derivation, solve an exercise independently, and check the
   cited source and scope of imported results. Inspect repeated sections,
   proof outlines, cross-references and whether the learning goal is met.
4. Inspect desktop and mobile rendering, formulas, navigation, statement links,
   figures, hints and solutions. Compare deployed pages with the reviewed build.

The [review queue](NOTES_REVIEW.md) groups open work by subject. Regenerate it
after building with `node scripts/note-review.mjs`. Use the JSON audit for
the detailed checklist on any individual page. Run `node --test scripts/proof-review.test.mjs` after changing the scanner. See [mathematical findings](NOTES_PROOF_REVIEW.md) for the separate close reading. Refresh that report manually when the arguments change.
