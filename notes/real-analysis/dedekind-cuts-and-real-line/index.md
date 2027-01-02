---
layout: note-detail
breadcrumb_child_label_en: "3. Dedekind cuts and construction of the real line"
breadcrumb_child_label_fr: "3. Coupures de Dedekind et construction de la droite réelle"
breadcrumb_child_label_zh: "3. 戴德金分割与实直线构造"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/ordered-fields-and-completeness/"
note_next_url: "/notes/real-analysis/cauchy-completion-of-rationals/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Identify the boundary of a rational cut.
{: .note-learning-goal}

Dedekind's construction replaces an intuitive continuum by an order-theoretic object. A real number is encoded by the rational numbers lying strictly to its left.

### Cuts as left halves of rational order

A cut records all rational approximations below a would-be real number.

\begin{definition}\label{definition-cuts-as-left-halves-of-rational-order}
A Dedekind cut is a nonempty proper subset \(\alpha\subset\mathbb Q\) such that \(q\in\alpha\) and \(r\lt q\) imply \(r\in\alpha\), and such that \(\alpha\) has no greatest element.
\end{definition}

\begin{example}\label{example-cuts-as-left-halves-of-rational-order}
For \(a\in\mathbb Q\), the rational cut is \(\alpha_a=\{q\in\mathbb Q:q\lt a\}\). The irrational cut for \(\sqrt2\) is \(\{q:q\lt 0\}\cup\{q\ge0:q^2\lt 2\}\).
\end{example}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### Order and rational embedding

The order of cuts is inclusion; larger cuts contain more rational numbers.

\begin{proposition}\label{proposition-order-and-rational-embedding}
The map \(a\mapsto\alpha_a\) embeds \(\mathbb Q\) into the set of cuts, and \(\alpha_a\subset\alpha_b\) if and only if \(a\le b\).
\end{proposition}

\begin{proof}
If \(a\le b\), then every rational below \(a\) is below \(b\). If \(\alpha_a\subset\alpha_b\) and \(b\lt a\), density of \(\mathbb Q\) gives \(q\) with \(b\lt q\lt a\); then \(q\in\alpha_a\) but \(q\notin\alpha_b\), contradiction.
\end{proof}

### Arithmetic of cuts

Addition and multiplication are first defined on positive cuts, then extended by signs.

\begin{definition}\label{definition-arithmetic-of-cuts}
For cuts \(\alpha,\beta\), define \(\alpha+\beta=\{r\in\mathbb Q:r\lt a+b\text{ for some }a\in\alpha,b\in\beta\}\). For positive cuts, define \(\alpha\beta=\{r:r\lt ab\text{ for some }a\in\alpha,b\in\beta,\ a,b>0\}\), with the usual sign extension.
\end{definition}

\begin{proposition}\label{proposition-arithmetic-of-cuts}
With these operations and inclusion order, Dedekind cuts form a complete ordered field.
\end{proposition}

\begin{proof}
For addition, nonemptiness
and downward closure are immediate from the definition. If
\(r<a+b\), rational density supplies
\(r<r'<a+b\), so the sum cut has no greatest element. Associativity and
commutativity follow by regrouping rational approximants, and
\(\alpha_0\) is the additive identity.

Define
\[
-\alpha=\{q\in\mathbb Q:\text{some }r>q
\text{ satisfies }-r\notin\alpha\}.
\]
This strict formulation removes a possible greatest element. Directly
from downward closure, \(-\alpha\) is a cut and
\(\alpha+(-\alpha)=\alpha_0\).

For positive cuts, products of positive approximants define a cut;
rational density again removes boundary points. Distributivity and
associativity follow from their rational counterparts. If
\(\alpha>\alpha_0\), define
\[
\alpha^{-1}
=\{q\le0\}\cup
\{q>0:\text{some }r>q\text{ has }r^{-1}\notin\alpha\}.
\]
Approximation from both sides of the boundary proves
\(\alpha\alpha^{-1}=\alpha_1\). Sign rules extend multiplication and
inverses to all nonzero cuts.

Inclusion is a total order because two lower sets with no greatest
element cannot cross: if \(a\in\alpha\setminus\beta\), then every
\(b\in\beta\) satisfies \(b<a\), and downward closure gives
\(\beta\subset\alpha\). The definitions of sum and positive product
preserve inclusion. Hence the cuts form an ordered field. Completeness
follows from the union construction below.
\end{proof}

### Suprema by unions

The crucial advantage of cuts is that bounded families have visibly defined suprema.

\begin{theorem}\label{theorem-suprema-by-unions}
If \(\mathcal A\) is a nonempty family of cuts bounded above by a cut \(\beta\), then \(\bigcup_{\alpha\in\mathcal A}\alpha\) is a cut and is \(\sup\mathcal A\).
\end{theorem}

\begin{proof}
The union is nonempty, downward closed, and proper because it is contained in \(\beta\). If it had a greatest rational \(q\), then \(q\in\alpha\) for some member \(\alpha\), contradicting that \(\alpha\) has no greatest element. Inclusion makes it an upper bound, and any other upper bound must contain every \(\alpha\), hence must contain the union.
\end{proof}

### Why cuts repair the rational gaps

The construction forces every bounded rational approximation process to have a target.

\begin{remark}\label{remark-why-cuts-repair-the-rational-gaps}
Dedekind completeness is order completeness. It is especially natural for monotone convergence, distribution functions, quantiles, and any argument where the endpoint is identified by what lies below it.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The cut \(q<3\) is closed downward and has no largest member since \((q+3)/2\) is larger and still below 3.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does \(q\le3\) define a cut under this convention?

\begin{hint}
Check its largest member.
\end{hint}

\begin{solution}
It contains 3 and nothing larger, violating the no-largest-member condition.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rudin, *Principles of Mathematical Analysis*, 3rd ed., Chapters 1 and 3 on the real number system and convergence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
