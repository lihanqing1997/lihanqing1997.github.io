# Editing a chapter on GitHub

For a chapter URL such as /notes/math-history/infinitesimals-calculus-and-rigor/,
open [the chapter source](../notes/math-history/infinitesimals-calculus-and-rigor/index.md)
and click the pencil. Topic landing pages and redirects still use HTML.

Edit between `{% capture lesson %}` and `{% endcapture %}`. Keep the metadata
above it and the final include. The shared layout supplies both navigation bars.

### A short example

```markdown
### Differentiability and continuity

Let $f$ be a real function defined near $a$.

\begin{theorem}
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
- Available blocks are definition, theorem, lemma, proposition, corollary,
  proof, example, remark, exercise, solution, counterexample and calculation.
  Put each opening and closing command on its own line. For a custom title,
  use `\begin{theorem}[Theorem (intermediate value).]` on one line.
  Leave numbered labels, their links and lines starting with `{:` intact
  when editing an existing result. Numbering is explicit.
- Keep figure includes and any surrounding no-Markdown directives together.
  Existing exercise lists retain HTML for collapsible panels. Edit the text
  inside those panels. Custom interactive elements can still use HTML.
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
