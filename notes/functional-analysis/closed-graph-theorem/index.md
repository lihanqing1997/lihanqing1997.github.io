---
layout: note-detail
breadcrumb_child_label_en: "7. Closed graph theorem"
breadcrumb_child_label_fr: "7. Théorème du graphe fermé"
breadcrumb_child_label_zh: "7. 闭图定理"
note_back_url: "/notes/functional-analysis/"
note_prev_url: "/notes/functional-analysis/open-mapping-and-inverse-theorems/"
note_next_url: "/notes/functional-analysis/hahn-banach-theorem/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Check the domain in the closed graph theorem.
{: .note-learning-goal}

Closed graph arguments are useful when boundedness is hard to estimate directly. One proves stability of limits in the graph, and completeness upgrades that closedness to a norm bound.

### Closed graphs

A graph remembers both an input and the corresponding output. Closedness says that if both coordinates converge, the limiting pair still satisfies the equation \(y=Tx\).

\begin{definition}\label{definition-closed-graphs}
For normed spaces \(X,Y\), the graph of a linear map \(T:D(T)\subset X\to Y\) is \(G(T)=\{(x,Tx):x\in D(T)\}\subset X\times Y\). The operator is closed if \(G(T)\) is closed in \(X\times Y\).
\end{definition}

\begin{proposition}\label{proposition-closed-graphs}
If \(D(T)\) is equipped with the graph norm \(\|x\|_T=\|x\|_X+\|Tx\|_Y\), then \(T\) is closed iff \(D(T)\) is complete whenever \(X,Y\) are Banach and \(D(T)\) is viewed with this graph norm.
\end{proposition}

\begin{proof}
The map \(x\mapsto(x,Tx)\) is an isometry from \((D(T),\|\cdot\|_T)\) onto \(G(T)\) up to the equivalent product norm \(\|(x,y)\|=\|x\|+\|y\|\). A subspace of the Banach product \(X\times Y\) is complete iff it is closed.
\end{proof}

### Closed graph theorem

The theorem converts a qualitative stability property into a quantitative operator bound. Completeness is needed on both coordinates so that the graph is itself a Banach space.

\begin{theorem}\label{theorem-closed-graph-theorem}
Let \(X,Y\) be Banach spaces. If \(T:X\to Y\) is linear and its graph is closed in \(X\times Y\), then \(T\in\mathcal L(X,Y)\).
\end{theorem}

\begin{proof}
Since \(G(T)\) is a closed subspace of the Banach space \(X\times Y\), it is Banach. The projection \(\pi_1:G(T)\to X\), \(\pi_1(x,Tx)=x\), is bounded and bijective. By the bounded inverse theorem, \(\pi_1^{-1}:X\to G(T)\) is bounded. The second projection \(\pi_2:G(T)\to Y\) is bounded, and \(T=\pi_2\pi_1^{-1}\). Hence \(T\) is bounded.
\end{proof}

### Sequential closedness

Because normed spaces are metric, closedness of the graph can be checked by sequences. This is often the most practical form in analysis.

\begin{proposition}\label{proposition-sequential-closedness}
For operators between normed spaces, \(T\) is closed iff whenever \(x_n\in D(T)\), \(x_n\to x\) in \(X\), and \(Tx_n\to y\) in \(Y\), one has \(x\in D(T)\) and \(Tx=y\).
\end{proposition}

\begin{proof}
This is exactly the sequential characterization of closed subsets in metric spaces applied to \(G(T)\subset X\times Y\). Convergence \((x_n,Tx_n)\to(x,y)\) in the product norm is equivalent to \(x_n\to x\) and \(Tx_n\to y\).
\end{proof}

### Closable operators

Unbounded operators may not have closed graphs initially. Closability asks whether the graph has a meaningful closed extension rather than losing uniqueness at the limit.

\begin{definition}\label{definition-closable-operators}
A densely defined operator \(T:D(T)\subset X\to Y\) is closable if \(\overline{G(T)}\) is the graph of an operator. Its closure is denoted \(\overline T\).
\end{definition}

\begin{proposition}\label{proposition-closable-operators}
A densely defined operator \(T\) is closable iff \(x_n\to0\) and \(Tx_n\to y\) imply \(y=0\).
\end{proposition}

\begin{proof}
If \(\overline{G(T)}\) is a graph, it cannot contain both \((0,0)\) and \((0,y)\) with \(y\ne0\). Conversely, the stated condition gives uniqueness of the second coordinate over each first coordinate in \(\overline{G(T)}\): if \((x,y_1)\) and \((x,y_2)\) lie in the closure, subtract approximating graph sequences to get a sequence tending to \(0\) whose image tends to \(y_1-y_2\), hence \(y_1=y_2\).
\end{proof}

### Differentiation as a closed operator

Differentiation is the canonical example where boundedness fails but closedness survives. The derivative is controlled by convergence of both functions and derivatives.

\begin{example}\label{example-differentiation-as-a-closed-operator}
On \(C[0,1]\) with the sup norm, define \(D:C^1[0,1]\to C[0,1]\) by \(Df=f'\). If \(f_n\to f\) uniformly and \(f_n'\to g\) uniformly, then \(f(t)-f(0)=\lim_n\int_0^t f_n'(s)\,\mathrm{d}s=\int_0^t g(s)\,\mathrm{d}s\). Thus \(f\in C^1\) and \(f'=g\), so \(D\) is closed. It is not bounded, because \(\|\sin(nt)\|_\infty\le1\) while \(\|n\cos(nt)\|_\infty=n\).
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \(C^1[0,1]\) with the uniform norm, differentiation has closed graph into \(C[0,1]\) because uniform limits pass through \(f(x)=f(0)+\int_0^x f'\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Why is differentiation still unbounded?

\begin{hint}
Use \(x^n\).
\end{hint}

\begin{solution}
The input norm is one and output norm \(n\). The domain with the uniform norm is incomplete, so the closed graph theorem does not apply.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Brezis, *Functional Analysis, Sobolev Spaces and Partial Differential Equations*, Chapter 2 on Baire category and operator theorems.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
