---
layout: note-detail
breadcrumb_child_label_en: "11. Field extensions"
breadcrumb_child_label_fr: "11. Extensions de corps"
breadcrumb_child_label_zh: "11. 域扩张"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/structure-theorem-over-a-pid/"
note_next_url: "/notes/abstract-algebra/splitting-fields-and-normality/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Use a basis in a quadratic extension.
{: .note-learning-goal}

Field extensions are the algebraic setting for adjoining roots and measuring how much larger a field becomes. Degrees, minimal polynomials, and tower laws are the core computational tools.

### Extensions and degrees

\begin{definition}\label{definition-extensions-and-degrees}
A field extension \(L/K\) means \(K\subset L\) and the operations of \(K\) agree with those inherited from \(L\). The degree \([L:K]\) is the dimension of \(L\) as a vector space over \(K\).
\end{definition}

\begin{example}\label{example-extensions-and-degrees}
\(\mathbb C/\mathbb R\) has degree \(2\), with basis \(1,i\). The extension \(\mathbb Q(\sqrt2)/\mathbb Q\) also has degree \(2\), with basis \(1,\sqrt2\).
\end{example}

### Algebraic and transcendental elements

\begin{definition}\label{definition-algebraic-and-transcendental-elements}
An element \(\alpha\in L\) is algebraic over \(K\) if it is a root of a nonzero polynomial in \(K[x]\). Otherwise it is transcendental over \(K\). The extension \(L/K\) is algebraic if every element of \(L\) is algebraic over \(K\).
\end{definition}

\begin{proposition}\label{proposition-algebraic-and-transcendental-elements}
If \([L:K]<\infty\), then \(L/K\) is algebraic.
\end{proposition}

\begin{proof}\label{proof-1}
For \(\alpha\in L\), the vectors \(1,\alpha,\ldots,\alpha^n\) are linearly dependent over \(K\) once \(n\ge[L:K]\). A nontrivial linear relation gives a polynomial over \(K\) vanishing at \(\alpha\).
\end{proof}

### Minimal polynomials and simple extensions

\begin{definition}\label{definition-minimal-polynomials-and-simple-extensions}
If \(\alpha\) is algebraic over \(K\), its minimal polynomial \(m_{\alpha,K}\) is the unique monic irreducible polynomial in \(K[x]\) with \(m_{\alpha,K}(\alpha)=0\).
\end{definition}

\begin{theorem}\label{theorem-minimal-polynomials-and-simple-extensions}
If \(\alpha\) is algebraic over \(K\), then
\[
K(\alpha)\cong K[x]/(m_{\alpha,K}),
\qquad
[K(\alpha):K]=\deg m_{\alpha,K}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Evaluation \(K[x]\to K(\alpha)\), \(f\mapsto f(\alpha)\), has kernel \((m_{\alpha,K})\) and image \(K[\alpha]=K(\alpha)\) because \(\alpha^{-1}\), when \(\alpha\ne0\), is a polynomial in \(\alpha\) modulo the minimal polynomial.
\end{proof}

### Tower law

\begin{theorem}\label{theorem-tower-law}
If \(K\subset E\subset L\), then
\[
[L:K]=[L:E][E:K]
\]
whenever the degrees are finite.
\end{theorem}

\begin{proof}\label{proof-3}
If \((u_i)\) is a basis of \(E/K\) and \((v_j)\) is a basis of \(L/E\), then the products \(v_ju_i\) form a basis of \(L/K\). Spanning and linear independence follow by grouping coefficients in \(E\).
\end{proof}

### A two-radical calculation

\begin{calculation}\label{calculation-a-two-radical-calculation}
The extension \(\mathbb Q(\sqrt2,\sqrt3)/\mathbb Q\) has degree \(4\). Since \(\sqrt3\notin\mathbb Q(\sqrt2)\), the tower law gives
\[
[\mathbb Q(\sqrt2,\sqrt3):\mathbb Q]=2\cdot2=4.
\]
A basis is \(1,\sqrt2,\sqrt3,\sqrt6\).
\end{calculation}

### Finite generation and algebraicity

\begin{proposition}\label{proposition-finite-generation-and-algebraicity}
If \(\alpha_1,\ldots,\alpha_n\) are algebraic over \(K\), then \(K(\alpha_1,\ldots,\alpha_n)/K\) is finite and algebraic.
\end{proposition}

\begin{proof}\label{proof-of-proposition-finite-generation-and-algebraicity}
Each successive generator still satisfies its original polynomial over the enlarged base. Each adjoining step is therefore finite. The tower law multiplies finitely many finite degrees. Powers of any element of the resulting finite-dimensional space are linearly dependent over \(K\), giving algebraicity.
\end{proof}

\begin{remark}\label{remark-finite-generation-and-algebraicity}
This proposition is one reason algebraic extensions behave like finite-dimensional linear algebra locally: every finitely generated subextension is finite.
\end{remark}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Multiplying \((1+\sqrt2)\) by \((\sqrt2-1)\) gives one. Thus the inverse remains in the rational span of \(1,\sqrt2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Invert \(3+\sqrt2\).

\begin{hint}
Multiply by its conjugate.
\end{hint}

\begin{solution}
The product with \(3-\sqrt2\) is seven. The inverse is \((3-\sqrt2)/7\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 13–14 on field extensions and Galois theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
