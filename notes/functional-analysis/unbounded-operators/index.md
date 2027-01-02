---
layout: note-detail
breadcrumb_child_label_en: "21. Unbounded operators"
breadcrumb_child_label_fr: "21. Opérateurs non bornés"
breadcrumb_child_label_zh: "21. 无界算子"
note_back_url: "/notes/functional-analysis/"
note_prev_url: "/notes/functional-analysis/bounded-spectral-theorem-and-functional-calculus/"
note_next_url: "/notes/functional-analysis/locally-convex-spaces-and-seminorms/"
note_kind: chapter
note_chapter: 21
---
{% capture lesson %}

**Learning goal.** Identify a proper dense operator domain.
{: .note-learning-goal}

Differential operators are usually unbounded, so their domains carry real mathematical content. Closedness and adjoints are the tools that keep such operators analytically controllable.

### Operators with domains

For unbounded operators, the domain is part of the operator. Many pathologies come from changing the domain while keeping the same formula.

\begin{definition}\label{definition-operators-with-domains}
An unbounded operator \(T:X\supset D(T)\to Y\) is a linear map defined on a linear subspace \(D(T)\). The domain is part of the operator. Two formulas that agree pointwise but have different domains define different operators.
\end{definition}

\begin{definition}\label{definition-operators-with-domains-2}
The graph norm is \(\|x\|_T=\|x\|_X+\|Tx\|_Y\) on \(D(T)\). The operator is closed if \(D(T)\) is complete in this graph norm, equivalently if its graph is closed in \(X\times Y\).
\end{definition}

### Closed operators and boundedness

A closed everywhere-defined operator on a Banach space is bounded. Thus genuine unbounded operators must have proper domains.

\begin{theorem}\label{theorem-closed-operators-and-boundedness}
If \(X,Y\) are Banach and \(T:X\to Y\) is a closed linear operator defined on all of \(X\), then \(T\) is bounded.
\end{theorem}

\begin{proof}
This is exactly the closed graph theorem: the domain is all of \(X\), the graph is closed by assumption, and both spaces are Banach. Therefore \(T\in\mathcal L(X,Y)\). Hence any genuinely unbounded closed operator must have a proper domain.
\end{proof}

### Adjoints of densely defined operators

Dense domain is needed so that the adjoint is well-defined. Without density, the functional defining the adjoint may not determine a unique vector.

\begin{definition}\label{definition-adjoints-of-densely-defined-operators}
Let \(T:D(T)\subset H\to K\) be densely defined. A vector \(y\in K\) belongs to \(D(T^*)\) if the functional \(x\mapsto\langle Tx,y\rangle_K\) is bounded on \(D(T)\) with respect to the \(H\)-norm. Then \(T^*y\in H\) is the unique vector satisfying \(\langle Tx,y\rangle=\langle x,T^*y\rangle\) for all \(x\in D(T)\).
\end{definition}

\begin{proposition}\label{proposition-adjoints-of-densely-defined-operators}
The adjoint \(T^*\) of a densely defined operator is closed.
\end{proposition}

\begin{proof}
Suppose \(y_n\in D(T^*)\), \(y_n\to y\) in \(K\), and \(T^*y_n\to z\) in \(H\). For every \(x\in D(T)\), \(\langle Tx,y\rangle=\lim_n\langle Tx,y_n\rangle=\lim_n\langle x,T^*y_n\rangle=\langle x,z\rangle\). Thus the functional \(x\mapsto\langle Tx,y\rangle\) is represented by \(z\), so \(y\in D(T^*)\) and \(T^*y=z\).
\end{proof}

### Symmetric and self-adjoint

Symmetric is a formal identity on a domain; self-adjoint is an equality of operators and domains. The distinction is central for differential operators.

\begin{definition}\label{definition-symmetric-and-self-adjoint}
A densely defined operator \(T:D(T)\subset H\to H\) is symmetric if \(T\subset T^*\), meaning \(D(T)\subset D(T^*)\) and \(T^*x=Tx\) for \(x\in D(T)\). It is self-adjoint if \(T=T^*\), including equality of domains.
\end{definition}

\begin{proposition}\label{proposition-symmetric-and-self-adjoint}
If \(T\) is self-adjoint, then \(\langle Tx,x\rangle\in\mathbb R\) for \(x\in D(T)\), and \(T\pm iI\) are injective with closed range.
\end{proposition}

\begin{proof}
Reality follows from \(\langle Tx,x\rangle=\langle x,Tx\rangle=\overline{\langle Tx,x\rangle}\). For \(x\in D(T)\), \(\|(T\pm iI)x\|^2=\|Tx\|^2+\|x\|^2\), because the cross term is \(\pm i\langle x,Tx\rangle\mp i\langle Tx,x\rangle=0\). Hence \(\|(T\pm iI)x\|\ge\|x\|\), which gives injectivity and closed range.
\end{proof}

### Multiplication operators

Multiplication operators show unboundedness in its simplest form. The formula is harmless, but the domain selects exactly where it is square-integrable.

\begin{example}\label{example-multiplication-operators}
On \(L^2(\Omega,\mu)\), let \(m:\Omega\to\mathbb R\) be measurable and define \(Tf=mf\) on \(D(T)=\{f\in L^2:mf\in L^2\}\). Then \(T\) is self-adjoint. Closedness follows because if \(f_n\to f\) and \(mf_n\to g\) in \(L^2\), a subsequence converges a.e.; hence \(g=mf\) a.e. and \(f\in D(T)\). Symmetry is immediate from real-valued \(m\), and the adjoint domain calculation gives equality.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Multiplication by \(k\) on \(\ell^2\) is defined when \(\sum k^2|x_k|^2<\infty\). Finite sequences are included, but \((1/k)\) is excluded.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Is the operator bounded on this domain in the ambient norm?

\begin{hint}
Evaluate at \(e_k\).
\end{hint}

\begin{solution}
Every such input has norm one, yet the output norm is \(k\). No uniform bound exists.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Reed and Simon, *Methods of Modern Mathematical Physics I: Functional Analysis*, Chapters VII–VIII on spectral theory and unbounded operators.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
