---
layout: note-detail
breadcrumb_child_label_en: "12. Splitting fields and normality"
breadcrumb_child_label_fr: "12. Corps de décomposition et normalité"
breadcrumb_child_label_zh: "12. 分裂域与正规性"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/field-extensions/"
note_next_url: "/notes/abstract-algebra/separable-extensions/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Check splitting inside a simple extension.
{: .note-learning-goal}

Splitting fields are the smallest fields where a polynomial breaks into linear factors. Normality is the extension-level condition that says all conjugate roots have been included.

### Splitting fields

\begin{definition}\label{definition-splitting-fields}
Let \(f\in K[x]\). A splitting field of \(f\) over \(K\) is an extension \(L/K\) such that \(f\) factors into linear factors over \(L\), and \(L\) is generated over \(K\) by the roots of \(f\).
\end{definition}

\begin{theorem}\label{theorem-splitting-fields}
Every nonconstant polynomial has a splitting field, unique up to \(K\)-isomorphism.
\end{theorem}

\begin{proof}\label{proof-1}
Existence follows by adjoining one root of an irreducible factor and inducting on the degree. Uniqueness follows by extending a \(K\)-isomorphism step by step along roots of corresponding irreducible polynomials.
\end{proof}

### Normal extensions

\begin{definition}\label{definition-normal-extensions}
An algebraic extension \(L/K\) is normal if every irreducible polynomial in \(K[x]\) that has one root in \(L\) splits completely over \(L\).
\end{definition}

\begin{theorem}\label{theorem-normal-extensions}
A finite extension \(L/K\) is normal iff \(L\) is the splitting field over \(K\) of some polynomial in \(K[x]\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-normal-extensions}
If \(L/K\) is finite normal choose finitely many generators and multiply their minimal polynomials. Normality puts every root in \(L\), while the chosen roots generate it, proving it is the splitting field. Conversely a \(K\)-embedding into an algebraic closure permutes the distinct roots of a defining polynomial and therefore preserves its splitting field. Each conjugate of an element is the image of that element by an embedding of its simple subfield, which extends across a finite tower by choosing roots of the successive minimal polynomials. Thus every conjugate lies in \(L\), proving normality.
\end{proof}

### Embedding criterion

\begin{proposition}\label{proposition-embedding-criterion}
Let \(L/K\) be finite inside an algebraic closure \(\overline K\). Then \(L/K\) is normal iff every \(K\)-embedding \(L\hookrightarrow\overline K\) has image \(L\).
\end{proposition}

\begin{proof}\label{proof-2}
A \(K\)-embedding sends a root of an irreducible polynomial to another root of the same polynomial. Normality says all those conjugate roots already lie in \(L\), so the embedding lands in \(L\). Conversely, if every embedding preserves \(L\), then conjugates of elements of \(L\) stay in \(L\), forcing splitting.
\end{proof}

### Quadratic and cubic examples

\begin{example}\label{example-quadratic-and-cubic-examples}
Every quadratic extension in characteristic not \(2\) is normal: if \(L=K(\sqrt a)\), then the minimal polynomial \(x^2-a\) has roots \(\pm\sqrt a\), both in \(L\).
\end{example}

\begin{counterexample}\label{counterexample-quadratic-and-cubic-examples}
\(\mathbb Q(\sqrt[3]{2})/\mathbb Q\) is not normal. The polynomial \(x^3-2\) has one root \(\sqrt[3]{2}\) in the field, but the other roots \(\zeta_3\sqrt[3]{2}\) and \(\zeta_3^2\sqrt[3]{2}\) are not real and hence not in \(\mathbb Q(\sqrt[3]{2})\).
\end{counterexample}

### Normal closure

\begin{definition}\label{definition-normal-closure}
The normal closure of a finite extension \(E/K\) inside \(\overline K\) is the smallest normal extension of \(K\) containing \(E\). It is obtained by adjoining all conjugates of generators of \(E\).
\end{definition}

\begin{calculation}\label{calculation-normal-closure}
The normal closure of \(\mathbb Q(\sqrt[3]{2})\) is \(\mathbb Q(\sqrt[3]{2},\zeta_3)\), the splitting field of \(x^3-2\). This extension has degree \(6\) over \(\mathbb Q\).
\end{calculation}

### Normality is not separability

\begin{remark}\label{remark-normality-is-not-separability}
Normality says all conjugates are present. Separability says the conjugates are distinct. Galois extensions require both conditions for finite extensions.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The real field \(\mathbb Q(\sqrt[3]2)\) contains one root of \(x^3-2\) but no nonreal roots, so the extension is not normal.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Which root of unity suffices to split it?

\begin{hint}
Divide one root by another.
\end{hint}

\begin{solution}
Adjoin a primitive cube root \(\omega\). The roots are \(\sqrt[3]2\) times \(1,\omega,\omega^2\), all in the new field.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 13–14 on field extensions and Galois theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
