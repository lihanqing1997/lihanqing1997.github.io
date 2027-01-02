---
layout: note-detail
breadcrumb_child_label_en: "18. Compact operators"
breadcrumb_child_label_fr: "18. Opérateurs compacts"
breadcrumb_child_label_zh: "18. 紧算子"
note_back_url: "/notes/functional-analysis/"
note_prev_url: "/notes/functional-analysis/adjoint-operators-and-spectrum/"
note_next_url: "/notes/functional-analysis/spectral-theory-for-compact-self-adjoint-operators/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Approximate a compact map by finite ranks.
{: .note-learning-goal}

Compact operators behave like infinite-dimensional shadows of matrices. They send bounded sets into sets with convergent subsequences, recovering part of finite-dimensional spectral behavior.

### Compact linear maps

Compactness is not boundedness; it is a stronger regularizing property. A compact operator turns bounded input sets into sets with convergent subsequences.

\begin{definition}\label{definition-compact-linear-maps}
A bounded linear map \(T:X\to Y\) is compact if \(T(B_X)\) has compact closure in \(Y\), equivalently if every bounded sequence \((x_n)\) in \(X\) has a subsequence \((Tx_{n_k})\) converging in norm in \(Y\).
\end{definition}

\begin{proposition}\label{proposition-compact-linear-maps}
Every compact linear map is bounded.
\end{proposition}

\begin{proof}
If \(T\) were unbounded, choose \(x_n\) with \(\|x_n\|\le1\) and \(\|Tx_n\|\to\infty\). Then \((Tx_n)\) cannot have a convergent subsequence, contradicting compactness.
\end{proof}

### Finite-rank operators

Finite-rank maps are compact because bounded sets in finite-dimensional spaces have compact closure. They are the matrix-like examples inside infinite-dimensional analysis.

\begin{proposition}\label{proposition-finite-rank-operators}
Every finite-rank bounded operator is compact.
\end{proposition}

\begin{proof}
If \(\operatorname{Ran}T\) is finite-dimensional, then \(T(B_X)\) is bounded in a finite-dimensional normed space. Closed bounded sets in finite dimension are compact, so \(\overline{T(B_X)}\) is compact.
\end{proof}

### Norm limits

Compact operators form a closed class under operator-norm limits. This makes approximation by finite-rank operators a viable strategy whenever it is available.

\begin{theorem}\label{theorem-norm-limits}
The norm limit of compact operators is compact.
\end{theorem}

\begin{proof}
Let \(T_n\to T\) in operator norm and let \((x_k)\) be bounded. Choose a subsequence on which \(T_1x_k\) converges. From that subsequence choose a further subsequence on which \(T_2x_k\) converges, and continue. The diagonal subsequence makes \(T_jx_{k_m}\) converge for each fixed \(j\).

Let \(\|x_k\|\le M\). Given \(\varepsilon>0\), choose \(j\) with \(\|T-T_j\|M<\varepsilon/3\). Since \(T_jx_{k_m}\) is Cauchy, \(Tx_{k_m}\) is Cauchy up to the two approximation errors. Completeness of \(Y\) gives convergence.
\end{proof}

### Composition ideal

Compactness is stable under composition with bounded maps. This ideal property explains why compact operators behave like a distinguished small class of operators.

\begin{proposition}\label{proposition-composition-ideal}
If \(T:X\to Y\) is compact and \(A:W\to X\), \(B:Y\to Z\) are bounded, then \(TA\) and \(BT\) are compact.
\end{proposition}

\begin{proof}
The image of a bounded set under \(A\) is bounded, so compactness of \(T\) makes \(TA\) compact. If \(K=\overline{T(B_X)}\) is compact in \(Y\), then \(B(K)\) is compact in \(Z\) by continuity, and \(BT(B_X)\subset B(K)\).
\end{proof}

### Compactness and weak convergence

Compact operators convert weak convergence into norm convergence under suitable hypotheses. This is one reason compactness is so useful in PDE and variational arguments.

\begin{proposition}\label{proposition-compactness-and-weak-convergence}
If \(X\) is reflexive, \(T:X\to Y\) is compact, and \(x_n\rightharpoonup x\) weakly in \(X\), then \(Tx_n\to Tx\) in norm provided every subsequence has the same possible norm limit. In particular compact operators turn weakly convergent sequences into norm-convergent sequences.
\end{proposition}

\begin{proof}
The sequence \((x_n)\) is bounded. Compactness gives every subsequence a further subsequence such that \(Tx_{n_k}\to y\) in norm. Since bounded linear maps are weak-to-weak continuous, \(Tx_{n_k}\rightharpoonup Tx\) weakly. Norm convergence implies weak convergence to the same limit, so \(y=Tx\). If the full sequence did not converge in norm to \(Tx\), some subsequence would stay \(\varepsilon\)-away, contradicting the existence of a further norm-convergent subsequence to \(Tx\).
\end{proof}

### Integral operators

Integral operators show how compactness can arise from smoothing or equicontinuity rather than finite rank. They are the analytic prototype behind many compact embeddings.

\begin{example}\label{example-integral-operators}
If \(K\in C([0,1]^2)\), the operator \(Tf(s)=\int_0^1K(s,t)f(t)\,\mathrm{d}t\) maps \(C[0,1]\) compactly into itself. Bounded sets are sent to uniformly bounded and equicontinuous families; Arzelà–Ascoli gives relative compactness.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The diagonal operator with entries \(1/k\) on \(\ell^2\) has truncation error \(1/(m+1)\) after \(m\) entries. A norm limit of these finite-rank maps is compact.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Why does the identity fail compactness?

\begin{hint}
Use the unit vectors.
\end{hint}

\begin{solution}
Their images remain pairwise distance \(\sqrt2\), so the image of the unit ball lacks compact closure.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Brezis, *Functional Analysis, Sobolev Spaces and Partial Differential Equations*, Chapter 6 on compact operators and spectral theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
