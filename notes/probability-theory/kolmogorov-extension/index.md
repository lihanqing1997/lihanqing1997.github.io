---
layout: note-detail
breadcrumb_child_label_en: "29. Kolmogorov extension theorem"
breadcrumb_child_label_fr: "29. Théorème d’extension de Kolmogorov"
breadcrumb_child_label_zh: "29. 柯尔莫哥洛夫扩张定理"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/martingale-clt/"
note_next_url: "/notes/probability-theory/path-spaces-finite-dimensional-distributions/"
note_kind: chapter
note_chapter: 29
---
{% capture lesson %}

**Learning goal.** Construct a process from consistent marginal laws and determine what path regularity needs beyond consistency.
{: .note-learning-goal}

A stochastic process is an infinite collection of jointly distributed random variables. Kolmogorov's extension theorem makes this statement constructive: a consistent family of finite-dimensional laws determines a probability measure on the coordinate product space. Existence of the process and regularity of its sample paths are deliberately separate questions.

### Projective families of distributions

\begin{definition}\label{definition-projective-families-of-distributions}
Let \(T\) be an arbitrary index set and \((S,\mathcal S)\) a measurable state space. For each finite ordered tuple
\(\mathbf t=(t_1,\ldots,t_n)\) of distinct indices, let
\(\mu_{\mathbf t}\) be a probability measure on
\((S^n,\mathcal S^{\otimes n})\). The family is *consistent* if:

1. permuting the indices permutes the coordinates of the measure;
2. for \(\{t_1,\ldots,t_m\}\subseteq\{t_1,\ldots,t_n\}\), the corresponding marginal of     \(\mu_{t_1,\ldots,t_n}\) equals \(\mu_{t_1,\ldots,t_m}\).
\end{definition}

These conditions are necessary for any process: reordering a vector does not change its joint law except by the same reordering, and forgetting coordinates must recover the lower-dimensional distribution.

\begin{definition}\label{definition-projective-families-of-distributions-2}
On
\(\Omega=S^T\), define coordinate maps
\(X_t(\omega)=\omega(t)\). The product sigma-field is
\[
\mathcal S^T=\sigma(X_t:t\in T).
\]
A cylinder set is an event of the form
\[
\{\omega:(X_{t_1}(\omega),\ldots,X_{t_n}(\omega))\in B\},
\qquad B\in\mathcal S^{\otimes n}.
\]
\end{definition}

### The extension theorem

\begin{theorem}[Daniell-Kolmogorov]\label{theorem-daniell-kolmogorov}
Let
\(S\) be a standard Borel space. Every consistent family
\(\{\mu_{\mathbf t}\}\) is the family of finite-dimensional distributions of a probability measure \(P\) on
\((S^T,\mathcal S^T)\). This measure is unique on the product sigma-field.
\end{theorem}

\begin{proof}
For a finite-coordinate cylinder assign the prescribed finite-dimensional probability. Two representations can be lifted to the union of their coordinate sets, where consistency gives the same probability. The same refinement proves finite additivity on the cylinder algebra.

To prove countable additivity it suffices to show continuity at the empty set: for a disjoint union in the algebra, subtract the first \(m\) members and apply continuity to the remaining decreasing sequence. Suppose instead that cylinders \(C_n\) decrease to the empty set with masses at least \(\epsilon>0\). Give \(S\) a Polish topology generating its given field, possible by the standard Borel assumption. In the finite product defining \(C_n\), choose a compact subset of the base losing less than \(\epsilon2^{-n-1}\) in mass by inner regularity of Borel probabilities on Polish spaces. Call the smaller cylinder \(D_n\). Every finite initial intersection of these cylinders has mass at least \(\epsilon/2\) by finite additivity.

Only countably many coordinates occur. Pick \(x_m\in\bigcap_{n\le m}D_n\). After each coordinate first appears, its values are confined to the compact projection of that first base. Successively extract convergent subsequences and take the diagonal. Its coordinatewise limit belongs to every \(D_n\), since each finite base is closed. Fill unused coordinates arbitrarily. This contradicts emptiness. Chapter 2 now extends the probability uniquely to the product field.
\end{proof}

\begin{remark}\label{remark-the-extension-theorem}
When \(T\) is uncountable, the product sigma-field can be strictly smaller than the Borel sigma-field of some chosen topology on all functions \(S^T\). The theorem asserts uniqueness on the coordinate-generated sigma-field. A regular path space such as \(C[0,1]\) introduces additional topological structure.
\end{remark}

### Gaussian process construction

\begin{theorem}\label{theorem-gaussian-process-construction}
Let \(m:T\to\mathbb R\) and let
\(K:T\times T\to\mathbb R\) be symmetric and positive semidefinite:
\[
\sum_{i,j=1}^na_ia_jK(t_i,t_j)\ge0
\]
for every finite choice of \(t_i\) and \(a_i\). Then there exists a Gaussian process \(X_t\) with
\[
\mathbb EX_t=m(t),\qquad
\operatorname{Cov}(X_s,X_t)=K(s,t).
\]
\end{theorem}

\begin{proof}
For every finite tuple
\(\mathbf t=(t_1,\ldots,t_n)\), assign the possibly singular Gaussian law
\[
N_n(m_{\mathbf t},K_{\mathbf t}),
\quad
m_{\mathbf t}=(m(t_i))_i,\quad
K_{\mathbf t}=(K(t_i,t_j))_{ij}.
\]
Positive semidefiniteness makes each covariance matrix valid. Gaussian marginals and coordinate permutations remain Gaussian with the corresponding subvector and submatrix, so the family is consistent. Apply Kolmogorov extension.
\end{proof}

\begin{example}[Brownian finite-dimensional laws]\label{example-brownian-finite-dimensional-laws}
Taking
\[
m(t)=0,\qquad K(s,t)=s\wedge t,\qquad s,t\ge0,
\]
gives consistent Gaussian laws because
\[
\sum_{i,j}a_ia_j(s_i\wedge s_j)
=\int_0^\infty
\left(\sum_i a_i1_{\{u\le s_i\}}\right)^2\mathrm{d} u\ge0.
\]
The extension theorem constructs a coordinate process with the desired Gaussian increments. It does not yet say that its paths are continuous.
\end{example}

### Versions and modifications

\begin{definition}\label{definition-versions-and-modifications}
Processes \(X\) and \(Y\) are modifications if
\(P(X_t=Y_t)=1\) for each fixed \(t\). They are indistinguishable if
\[
P(X_t=Y_t\text{ for every }t)=1.
\]
Indistinguishability implies modification, but the converse can fail for an uncountable time set.
\end{definition}

\begin{example}\label{example-versions-and-modifications}
On \([0,1]\), let \(U\) be uniform and set
\(X_t=1_{\{U=t\}}\), \(Y_t=0\). For each fixed \(t\),
\(P(X_t=Y_t)=1\), so \(X\) and \(Y\) are modifications. Yet every sample path of \(X\) equals one at \(t=U\), so
\(P(X_t=Y_t\text{ for all }t)=0\).
\end{example}

### Kolmogorov-Chentsov regularity

\begin{theorem}\label{theorem-kolmogorov-chentsov-regularity}
Let \(X_t\), \(t\in[0,T]^d\), take values in \(\mathbb R^m\). If for some
\(\alpha,\beta,C>0\),
\[
\mathbb E\|X_t-X_s\|^\alpha
\le C\|t-s\|^{d+\beta},
\]
then \(X\) has a modification whose paths are locally Hölder continuous of every order
\(\gamma<\beta/\alpha\).
\end{theorem}

\begin{proof}
Rescale to the unit cube, absorbing the scale into \(C\). At level \(n\) the dyadic grid has at most \(C_d2^{nd}\) neighboring edges. For \(0<\gamma<\beta/\alpha\), Markov's inequality and the union bound make the probability of any edge exceeding \(2^{-n\gamma}\) at most \(C'2^{-n(\beta-\alpha\gamma)}\). Summability gives a finite random multiplier \(K\) bounding all edges by \(K2^{-n\gamma}\), including finitely many early levels.

Round each coordinate down at level \(n\). Consecutive roundings are connected by at most \(d\) finer edges, so the values converge uniformly with tail bounded by \(Kd\sum_{j>n}2^{-j\gamma}\). At each fixed input the original moment estimate gives convergence in probability to its original value. Uniqueness of probability limits identifies the new limit as a modification. Points at sup distance in \((2^{-n-1},2^{-n}]\) have rounded values separated by at most \(d\) edges at level \(n\). Adding both tails proves the Hölder bound. Use the same rounding limit on the probability-one intersection over rational exponents approaching the threshold, defining zero on the exceptional set.
\end{proof}

Thus process construction has two layers: finite-dimensional consistency produces a law on raw coordinates; moment or tightness estimates select a regular version on a useful path space.

\begin{workedexample}[A diagonal process]\label{application-29}
Let every coordinate equal one fair sign. The joint law on \(k\) coordinates places half the mass on each constant vector. Dropping or permuting coordinates preserves the prescription, so the extension is consistent.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-29}
On \([0,1]\) let \(X_t=1_{\{U=t\}}\) for uniform \(U\). Compare this process with the zero process.

\begin{hint}
Separate fixed times from the random index.
\end{hint}

\begin{solution}
At any finite set of times the probability of hitting one of them is zero, so all finite-dimensional distributions agree. On every path \(X_U=1\). The processes are modifications of one another but are not indistinguishable. The zero version is continuous.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Billingsley, *Convergence of Probability Measures*, 2nd ed., Chapter 2.
- Kallenberg, Foundations of Modern Probability, 2nd ed., Chapter 6, for existence of processes.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
