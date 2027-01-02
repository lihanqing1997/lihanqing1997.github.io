---
layout: note-detail
breadcrumb_child_label_en: "3. Weak convergence in metric spaces"
breadcrumb_child_label_fr: "3. Convergence faible dans les espaces métriques"
breadcrumb_child_label_zh: "3. 度量空间中的弱收敛"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/outer-probability-and-measurability/"
note_next_url: "/notes/empirical-processes/bounded-function-spaces/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Check continuity at the limiting law.
{: .note-learning-goal}

Finite-dimensional distributions specify what a process does at finitely many indices. Weak convergence in a function space additionally controls all unobserved indices through tightness. This distinction is what separates an ordinary vector central limit theorem from a Donsker theorem.

### Weak convergence with outer expectations

\begin{definition}\label{definition-weak-convergence-with-outer-expectations}
Let \(Z_n\) be arbitrary maps into a metric space \((S,d)\), and let \(Z\) be a Borel measurable, tight random element of \(S\). We write
\[
Z_n\rightsquigarrow Z
\]
if
\[
\mathbb E^\star h(Z_n)\to\mathbb Eh(Z)
\]
for every bounded continuous \(h:S\to\mathbb R\). When every \(Z_n\) is Borel measurable, this is ordinary weak convergence of laws.
\end{definition}

\begin{theorem}[Portmanteau inequalities]\label{theorem-portmanteau-inequalities}
If \(Z_n\rightsquigarrow Z\), then for every closed \(F\subseteq S\) and open \(G\subseteq S\),
\[
\limsup_nP^\star(Z_n\in F)\le P(Z\in F),
\]
\[
\liminf_nP_\star(Z_n\in G)\ge P(Z\in G).
\]
Consequently, for every Borel set \(A\) with \(P(Z\in\partial A)=0\),
\[
P^\star(Z_n\in A)\to P(Z\in A)
\]
when asymptotic measurability removes the inner-outer gap.
\end{theorem}

\begin{proof}\label{proof-1}
For a closed set \(F\), define
\[
h_\varepsilon(x)
=\left(1-\frac{d(x,F)}{\varepsilon}\right)_+.
\]
Then \(1_F\le h_\varepsilon\le1_{\{d(x,F)\le\varepsilon\}}\), and \(h_\varepsilon\) is bounded continuous. Therefore
\[
\limsup_nP^\star(Z_n\in F)
\le\mathbb Eh_\varepsilon(Z).
\]
Let \(\varepsilon\downarrow0\) and use dominated convergence. Apply the closed-set result to \(G^c\) for the open-set inequality. A continuity set is squeezed between its interior and closure.
\end{proof}

### Tightness and asymptotic tightness

\begin{definition}\label{definition-tightness-and-asymptotic-tightness}
A Borel random element \(Z\) is tight if, for every \(\varepsilon>0\), there is compact \(K\subseteq S\) with
\[
P(Z\in K)\ge1-\varepsilon.
\]
A sequence \(Z_n\) is asymptotically tight if, for every \(\varepsilon>0\), there is compact \(K\) such that every \(\delta>0\) satisfies
\[
\liminf_nP_\star(Z_n\in K^\delta)\ge1-\varepsilon,
\]
where \(K^\delta=\{x:d(x,K)<\delta\}\).
\end{definition}

The enlargement \(K^\delta\) accommodates nonmeasurability and spaces in which exact compact containment is inconvenient. In separable metric spaces with measurable \(Z_n\), it reduces to the usual uniform-tightness criterion.

\begin{theorem}[Prokhorov theorem]\label{theorem-prokhorov-theorem}
On a complete separable metric space, a family of probability measures is relatively compact for weak convergence if and only if it is tight.
\end{theorem}

\begin{proof}\label{proof-of-theorem-prokhorov-theorem}
Apply the [two directions of Prokhorov’s theorem](/notes/probability-theory/weak-convergence-tightness/#proposition-tightness-and-prokhorov) to this family. The complete separable metric makes the space Polish. The compact-closure argument there produces a common compact set at every tolerance, and the converse embeds the tight family into a compact cube and pulls back its subsequential limits.
\end{proof}

This theorem supplies subsequential limits. Identifying all subsequential limits through finite-dimensional distributions or a convergence-determining class then proves full weak convergence.

### Finite-dimensional convergence

\begin{definition}\label{definition-finite-dimensional-convergence}
Processes \(Z_n=\{Z_n(t):t\in T\}\) converge in finite-dimensional distributions to \(Z\) if, for every \(t_1,\ldots,t_k\in T\),
\[
(Z_n(t_1),\ldots,Z_n(t_k))
\rightsquigarrow
(Z(t_1),\ldots,Z(t_k)).
\]
\end{definition}

\begin{theorem}[Finite-dimensional convergence plus tightness]\label{theorem-finite-dimensional-convergence-plus-tightness}
Suppose \(Z_n\) are asymptotically tight in a function space \(S\), and every subsequential weak limit is determined uniquely by its finite-dimensional distributions. If the finite-dimensional distributions converge to those of a tight \(Z\in S\), then
\[
Z_n\rightsquigarrow Z.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Every subsequence has a further weakly convergent subsequence by asymptotic tightness and Prokhorov-type compactness. Coordinate evaluation is continuous at the relevant paths or can be handled by the finite-dimensional assumption, so the subsequential limit has the prescribed finite-dimensional distributions. Uniqueness makes its law equal to that of \(Z\). Since every subsequence has a further subsequence with the same limit, the original sequence converges.
\end{proof}

\begin{example}[finite-dimensional convergence is insufficient]\label{example-finite-dimensional-convergence-is-insufficient}
On \(C[0,1]\), let
\[
Z_n(t)=\max\{1-n|t-U_n|,0\},
\]
where \(U_n\sim U[0,1]\). For every fixed finite set of times, \(Z_n(t_j)\to_p0\), because a spike of width \(2/n\) misses them with high probability. Yet
\[
\|Z_n\|_\infty=1
\]
always, so \(Z_n\) cannot converge to zero in \(C[0,1]\). The missing ingredient is tight control of oscillations.
\end{example}

### Continuous mapping

\begin{theorem}[Extended continuous-mapping theorem]\label{theorem-extended-continuous-mapping-theorem}
Suppose \(Z_n\rightsquigarrow Z\), maps \(g_n:S\to T\) and \(g:S\to T\) satisfy
\[
x_n\to x,\ x\in S_0
\quad\Longrightarrow\quad
g_n(x_n)\to g(x),
\]
and \(P(Z\in S_0)=1\). Then
\[
g_n(Z_n)\rightsquigarrow g(Z),
\]
subject to asymptotic measurability.
\end{theorem}

\begin{proof}\label{proof-3}
Take any closed \(C\subset T\). Write \(D_m\) for the closure of \(\bigcup_{n\ge m}g_n^{-1}(C)\). For \(n\ge m\), the event \(g_n(Z_n)\in C\) implies \(Z_n\in D_m\). The closed-set Portmanteau bound gives a limsup of outer probabilities at most \(P(Z\in D_m)\). Since the sets decrease, send \(m\) to infinity.

If \(x\in S_0\cap\bigcap_mD_m\), choose recursively \(n_k>n_{k-1}\) and \(x_k\) within \(1/k\) of \(x\) with \(g_{n_k}(x_k)\in C\), using the closure with \(m>n_{k-1}\). Fill the other sequence positions with \(x\). The mapping hypothesis and closedness imply \(g(x)\in C\). Thus the limiting upper bound is at most \(P(g(Z)\in C)\). Portmanteau gives the conclusion for a Borel limit \(g(Z)\) under the stated measurability convention.
\end{proof}

\begin{corollary}[Supremum functional]\label{corollary-supremum-functional}
On \(\ell^\infty(T)\),
\[
\left|\sup_t|z(t)|-\sup_t|w(t)|\right|
\le\|z-w\|_T.
\]
Hence if \(Z_n\rightsquigarrow Z\) in \(\ell^\infty(T)\), then
\[
\|Z_n\|_T\rightsquigarrow\|Z\|_T.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-supremum-functional}
For each \(t\), \(|z(t)|\le |w(t)|+\|z-w\|_T\). Take the supremum and interchange \(z,w\) for the reverse inequality. The resulting Lipschitz map is continuous everywhere, so the mapping theorem applies with the same map at every \(n\).
\end{proof}

### Asymptotic equicontinuity criterion

For processes in \(\ell^\infty(T)\), tightness is commonly established by finding a semimetric \(\rho\) such that \((T,\rho)\) is totally bounded and
\[
\lim_{\delta\downarrow0}\limsup_{n\to\infty}
P^\star\left\{
\sup_{\rho(s,t)<\delta}
|Z_n(s)-Z_n(t)|>\varepsilon
\right\}=0
\]
for every \(\varepsilon>0\). Finite-dimensional convergence then specifies the values on a finite \(\delta\)-net, while equicontinuity controls all points between the net points.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If \(X_n=1/n\), then \(X_n\to0\) but \(1\{X_n>0\}=1\) for all \(n\). The limit falls at the jump.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does thresholding at 1 repair convergence?

\begin{hint}
Compare the distance to the threshold.
\end{hint}

\begin{solution}
For \(n>1\) the transformed value is zero, equal to the thresholded limit. Continuity is needed only where the limit puts mass.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §1.3 on weak convergence and mapping arguments.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
