---
layout: note-detail
breadcrumb_child_label_en: "31. Markov chains and transition kernels"
breadcrumb_child_label_fr: "31. Chaînes de Markov et noyaux de transition"
breadcrumb_child_label_zh: "31. 马尔可夫链与转移核"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/path-spaces-finite-dimensional-distributions/"
note_next_url: "/notes/probability-theory/markov-processes-semigroups/"
note_kind: chapter
note_chapter: 31
---
{% capture lesson %}

**Learning goal.** Compose kernels and use harmonicity to turn a hitting problem into a martingale.
{: .note-learning-goal}

A Markov chain retains the present state as a sufficient summary of its past for prediction of the future. A transition kernel expresses that statement without assuming a countable state space or a transition density. Kernel composition, path-law construction, strong stopping-time restart, and harmonic functions are the basic structural tools.

### Probability kernels and their actions

\begin{definition}\label{definition-probability-kernels-and-their-actions}
A transition kernel \(K\) on
\((S,\mathcal S)\) satisfies:

1. \(A\mapsto K(x,A)\) is a probability measure for every \(x\in S\);
2. \(x\mapsto K(x,A)\) is measurable for every \(A\in\mathcal S\).

It acts on bounded measurable functions and probability measures by
\[
Kf(x)=\int_Sf(y)K(x,\mathrm{d} y),
\qquad
\mu K(A)=\int_SK(x,A)\mu(\mathrm{d} x).
\]
\end{definition}

\begin{proposition}\label{proposition-probability-kernels-and-their-actions}
If \(f\) is bounded measurable, then \(Kf\) is bounded measurable and
\(\|Kf\|_\infty\le\|f\|_\infty\). Moreover, \(K1=1\) and \(f\ge0\) implies \(Kf\ge0\).
\end{proposition}

\begin{proof}
Measurability holds first for indicators by the kernel definition, then for simple functions, nonnegative functions by monotone convergence, and bounded signed functions by decomposition. The remaining claims follow from integration against a probability measure.
\end{proof}

### The Markov property

\begin{definition}\label{definition-the-markov-property}
An adapted process
\(X_n\) is a time-homogeneous Markov chain with kernel \(K\) if
\[
P(X_{n+1}\in A\mid\mathcal F_n)=K(X_n,A)
\]
almost surely for every \(A\in\mathcal S\). Equivalently, for every bounded measurable \(f\),
\[
\mathbb E[f(X_{n+1})\mid\mathcal F_n]=Kf(X_n).
\]
\end{definition}

\begin{proof}[Proof of equivalence.]
Indicators give the set form. Linearity gives simple functions, bounded monotone approximation gives nonnegative measurable functions, and positive-negative decomposition gives bounded measurable \(f\). The converse takes \(f=1_A\).
\end{proof}

\begin{theorem}[path-law construction]\label{theorem-path-law-construction}
Given an initial law \(\mu\) and a transition kernel \(K\) on a standard Borel space, there is a unique law on \(S^{\mathbb N_0}\) such that
\[
P(X_0\in\mathrm{d} x_0,\ldots,X_n\in\mathrm{d} x_n)
=
\mu(\mathrm{d} x_0)
K(x_0,\mathrm{d} x_1)\cdots K(x_{n-1},\mathrm{d} x_n).
\]
\end{theorem}

\begin{proof}
Iterated kernel integration defines a probability measure on each finite product. Integrating out the last coordinate uses \(K(x,S)=1\) and gives the preceding marginal, so the family is consistent. Kolmogorov extension constructs the path law; cylinder uniqueness makes it unique. Conditioning the displayed factorization verifies the Markov property.
\end{proof}

### Chapman-Kolmogorov equations

\begin{definition}\label{definition-chapman-kolmogorov-equations}
Define
\(K^0(x,\cdot)=\delta_x\) and recursively
\[
K^{n+1}(x,A)=\int_SK^n(y,A)K(x,\mathrm{d} y).
\]
\end{definition}

\begin{theorem}\label{theorem-chapman-kolmogorov-equations}
For all \(m,n\ge0\),
\[
K^{m+n}=K^mK^n,
\qquad
P(X_{m+n}\in A\mid\mathcal F_m)=K^n(X_m,A).
\]
\end{theorem}

\begin{proof}
Induct on \(n\). The one-step case is the Markov property. If the conditional identity holds for \(n\), then the tower property gives
\[
\begin{aligned}
P(X_{m+n+1}\in A\mid\mathcal F_m)
&=
\mathbb E[K(X_{m+n},A)\mid\mathcal F_m]\\
&=K^n(K1_A)(X_m)=K^{n+1}(X_m,A).
\end{aligned}
\]
Evaluating from \(X_0=x\) yields the kernel composition identity.
\end{proof}

### The strong Markov property

\begin{theorem}\label{theorem-the-strong-markov-property}
Let \(\tau\) be a stopping time for the natural filtration of a Markov chain. On \(\{\tau<\infty\}\), for every bounded measurable \(f\) and \(n\ge0\),
\[
\mathbb E[f(X_{\tau+n})\mid\mathcal F_\tau]
=K^nf(X_\tau).
\]
\end{theorem}

\begin{proof}
For
\(A\in\mathcal F_\tau\),
\[
\mathbb E[1_A1_{\{\tau<\infty\}}f(X_{\tau+n})]
=
\sum_{m=0}^\infty
\mathbb E[1_{A\cap\{\tau=m\}}f(X_{m+n})].
\]
Since \(A\cap\{\tau=m\}\in\mathcal F_m\), the deterministic-time Markov property turns the \(m\)th summand into
\[
\mathbb E[1_{A\cap\{\tau=m\}}K^nf(X_m)].
\]
Summing identifies the conditional expectation as
\(K^nf(X_\tau)\).
\end{proof}

### Harmonic functions and martingales

\begin{proposition}\label{proposition-harmonic-functions-and-martingales}
If \(h\) is bounded and \(Kh=h\), then
\(h(X_n)\) is a martingale. If \(Kh\ge h\), it is a submartingale.
\end{proposition}

\begin{proof}
Measurability of \(h\) gives adaptedness and boundedness gives integrability. The one-step Markov property gives \(E[h(X_{n+1})\mid\mathcal F_n]=Kh(X_n)\). Substituting \(Kh=h\) yields the martingale equality. Substituting \(Kh\ge h\) gives the conditional lower bound defining a submartingale.
\end{proof}

\begin{example}[random walk]\label{example-random-walk}
If
\(X_{n+1}=X_n+\xi_{n+1}\) with i.i.d. increments of law \(\nu\), then
\[
K(x,A)=\nu(A-x),\qquad
Kf(x)=\int f(x+z)\nu(\mathrm{d} z).
\]
When \(\mathbb E\xi_1=0\), the function \(h(x)=x\) is harmonic whenever integrable, so \(X_n\) is a martingale. For a simple symmetric walk,
\(h(x)=x^2\) satisfies \(Kh(x)=h(x)+1\), yielding the martingale \(X_n^2-n\).
\end{example}

On a countable state space, \(K\) is a stochastic matrix and \(K^n\) is its matrix power. The kernel formulation is the same theory without coordinates and is needed for general-state-space Monte Carlo and diffusion sampling.

\begin{workedexample}[A two-state forecast]\label{application-31}
With transition rows \((0.8,0.2)\) and \((0.3,0.7)\), the probability of being in state two after two steps from state one is \(0.8(0.2)+0.2(0.7)=0.30\). The two terms condition on the intermediate state.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-31}
For this kernel find every real harmonic function.

\begin{hint}
Use the first row of \(Kh=h\).
\end{hint}

\begin{solution}
The equation \(0.8h_1+0.2h_2=h_1\) forces \(h_1=h_2\). Any common value also satisfies the second row since it sums to one. Thus the only harmonic functions here are constants.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 5.
- Norris, Markov Chains, Chapter 1, for discrete transition matrices.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
