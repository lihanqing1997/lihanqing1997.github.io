---
layout: note-detail
breadcrumb_child_label_en: "3. Bases and dimension"
breadcrumb_child_label_fr: "3. Bases et dimension"
breadcrumb_child_label_zh: "3. 基与维数"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/linear-combinations-span-and-independence/"
note_next_url: "/notes/linear-algebra/linear-maps-and-matrices/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Construct a basis under one constraint.
{: .note-learning-goal}

A basis is the point where generation and uniqueness meet. Dimension is the invariant number of degrees of freedom that survives every change of coordinates.

### Bases as coordinate systems

\begin{definition}\label{definition-bases-as-coordinate-systems}
A finite list \(B=(v_1,
\ldots,v_n)\) is a basis of \(V\) if it spans \(V\) and is linearly independent. Equivalently, every \(v\in V\) has a unique coordinate expansion
\[
v=a_1v_1+\cdots+a_nv_n.
\]
The coordinate vector relative to \(B\) is \([v]_B=(a_1,
\ldots,a_n)^\top\in F^n\).
\end{definition}

\begin{example}\label{example-bases-as-coordinate-systems}
The standard basis of \(F^n\) is \(e_1,
\ldots,e_n\). The list \((1,x,
\ldots,x^m)\) is a basis of \(F_m[x]\). The matrix units \(E_{ij}\) form a basis of \(M_{m,n}(F)\), so \(\dim M_{m,n}(F)=mn\).
\end{example}

### Existence of bases

\begin{theorem}\label{theorem-existence-of-bases}
In a finitely generated vector space, every spanning list contains a basis and every linearly independent list can be extended to a basis.
\end{theorem}

\begin{proof}\label{proof-1}
Starting from a spanning list, remove any vector that lies in the span of the others. The span is unchanged, and because the list is finite the process stops at an independent spanning list. Starting from an independent list inside a finite spanning set, add spanning vectors one at a time whenever they are not already in the current span; independence is preserved and the final span is all of \(V\).
\end{proof}

### The dimension theorem for bases

\begin{theorem}\label{theorem-the-dimension-theorem-for-bases}
Any two bases of a finite-dimensional vector space have the same number of vectors. This common number is \(\dim V\).
\end{theorem}

\begin{proof}\label{proof-2}
If \(B\) has \(n\) vectors and \(C\) has \(m\) vectors, then \(B\) is an independent list contained in the span of \(C\), so the exchange lemma gives \(n\le m\). Reversing the roles gives \(m\le n\), hence \(m=n\).
\end{proof}

### Coordinates and change of basis

\begin{proposition}\label{proposition-coordinates-and-change-of-basis}
If \(B=(v_1,
\ldots,v_n)\) is a basis, the coordinate map \(\Phi_B:V\to F^n\), \(v\mapsto [v]_B\), is an isomorphism. If \(C\) is another basis, the change-of-basis matrix \(P_{C\leftarrow B}\) is determined by
\[
[v]_C=P_{C\leftarrow B}[v]_B.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-coordinates-and-change-of-basis}
The inverse sends \(a\in F^n\) to \(\sum a_iv_i\). It is linear and composing either way gives the identity by existence and uniqueness of basis coefficients. Passing from \(B\) to \(C\) coordinates is \(\Phi_C\Phi_B^{-1}\). Its \(j\)th column is \([v_j]_C\) since the inverse sends the \(j\)th coordinate vector to \(v_j\). Reversing the bases gives its inverse.
\end{proof}

\begin{calculation}\label{calculation-coordinates-and-change-of-basis}
To find \(P_{C\leftarrow B}\), put the \(C\)-coordinates of the \(B\)-basis vectors into the columns:
\[
P_{C\leftarrow B}=\big[[v_1]_C\ \cdots\ [v_n]_C\big].
\]
In \(F^n\) with standard coordinates, if \(S_B\) and \(S_C\) are the matrices whose columns are the basis vectors, then \(P_{C\leftarrow B}=S_C^{-1}S_B\).
\end{calculation}

### Dimension formulas

\begin{proposition}\label{proposition-dimension-formulas}
If \(U,W\) are finite-dimensional subspaces of \(V\), then
\[
\dim(U+W)=\dim U+\dim W-\dim(U\cap W).
\]
In particular, \(\dim(U\oplus W)=\dim U+\dim W\).
\end{proposition}

\begin{proof}\label{proof-3}
Choose a basis of \(U\cap W\), extend it to a basis of \(U\), and separately extend it to a basis of \(W\). The union of the two extended bases spans \(U+W\), and the only overlap has already been counted in \(U\cap W\). Linear independence follows by separating the \(U\) and \(W\) parts.
\end{proof}

\begin{remark}\label{remark-dimension-formulas}
In infinite-dimensional spaces, bases still exist with the axiom of choice, but ordinary analysis often uses topological bases, Schauder bases, or orthonormal bases instead. This note mostly uses finite-dimensional bases, where coordinates are unambiguous and algebraic dimension behaves exactly as expected.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Polynomials of degree at most two vanishing at 1 factor as \((x-1)(a+bx)\). The two resulting basis polynomials are independent by cancellation.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Also require vanishing at \(-1\) over the reals. Find the dimension.

\begin{hint}
Use the second root.
\end{hint}

\begin{solution}
Now \(a-b=0\), leaving multiples of \(x^2-1\). This nonzero generator gives dimension one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Axler, *Linear Algebra Done Right*, 3rd ed., Chapters 1–3 on bases, linear maps and quotients.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
