# Editing a chapter on GitHub

For a chapter URL such as /notes/real-analysis/absolute-continuity-and-bounded-variation/,
open [the chapter source](../notes/real-analysis/absolute-continuity-and-bounded-variation/index.md)
and click the pencil. Topic landing pages and redirects still use HTML.

Edit between `{% capture lesson %}` and `{% endcapture %}`. Keep the metadata
above it and the final include. The shared layout supplies both navigation bars.

For technical chapters, start with [the template](templates/note-chapter.md). Write plain headings with stable IDs. The layout numbers them and builds the collapsed contents and quick links after Markdown rendering. Reinforcement Learning retains its existing hand-numbered headings and lab links. Labs and Math History keep their own layout conventions. Preserve the public registry categories. See the [two editorial standards](NOTES_QUALITY_STANDARD.md).

### A short example

```markdown
### Differentiability and continuity {#differentiability}

Let $f$ be a real function defined near $a$.

\begin{theorem}[Differentiability implies continuity]\label{differentiability-continuity}
If \(f\) is differentiable at \(a\), then it is continuous there.
\end{theorem}

\begin{proof}
For \(x\ne a\), write
\[
f(x)-f(a) = \frac{f(x)-f(a)}{x-a}(x-a).
\]
The first factor tends to \(f'(a)\) and the second tends to zero.
\end{proof}
```

- Separate paragraphs, headings and statement blocks with blank lines. Use
  `###` and `####`, **bold**, *italics*, lists, and ordinary Markdown links.
- Use `\(...\)` for inline mathematics and `\[...\]` for displays.
  Short inline expressions can also use `$...$` within prose. Use the
  backslash delimiters in tables, titles or text that includes currency.
  Type a literal dollar as `&#36;`. Use `\lt` and `\gt` for inequalities
  when GitHub's preview interprets a less-than sign as a tag.
- Write `\begin{theorem}[Optional title]` on its own line. Technical
  chapters automatically number definitions, theorems, lemmas, propositions,
  corollaries, examples, worked examples (`workedexample`), counterexamples,
  calculations and remarks. Use singular lowercase names.
- For a permanent link append `\label{short-stable-name}` to the opening
  line. Use a unique lowercase ID with hyphens. Leave existing labels alone.
  A title supplies a fallback ID. Untitled results fall back to position.
  A link like `[the theorem](#differentiability-continuity)` survives
  renumbering. Check numeric references in prose after inserting a result.
- Write `\begin{proof}` for a full proof or `\begin{proof}[Proof outline.]`
  for an outline. A proof's optional title is its complete displayed label.
  To keep a proof link stable, use an explicit label such as
  `\begin{proof}\label{proof-of-continuity}`. Check unlabeled proofs
  before inserting a new proof earlier in a chapter. Their automatic
  numbers follow position, so a familiar link could lead to a different
  argument. Preserve old link targets with explicit labels where needed.
  Math History keeps unnumbered labels.
- Use the [chapter template](templates/note-chapter.md) for learning
  goals, exercises, hints, solutions and sources. Put each exercise inside
  the exercises environment. The site numbers exercises separately.
- Keep figure includes and any surrounding no-Markdown directives together.
  Custom interactive elements can still use HTML.
- Jekyll processes Liquid first. Avoid adjacent opening braces in formulas
  by adding a space between them, e.g. `x^{ {a+b} }`. This renderer supports
  MathJax and the blocks above. It does not compile a full LaTeX document.
- Review the GitHub diff before committing. GitHub's Markdown preview does
  not run the site renderer. Check the published URL after the Pages build.

### Local checks

Build the site with `bundle exec jekyll build`. Run
`node scripts/check-source-structure.mjs`,
`node scripts/audit-language-policy.mjs` and
`node scripts/audit-note-quality.mjs`. The last check reads built articles
from `_site` or the directory given in `SITE_DIR`.

Run `node scripts/check-built-links.mjs _site` for links. Use
`node scripts/audit-note-quality.mjs --strict` to include editorial work
in the exit status. See [the standard](NOTES_QUALITY_STANDARD.md).
