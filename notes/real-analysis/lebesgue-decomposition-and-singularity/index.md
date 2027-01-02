---
layout: note-detail
breadcrumb_child_label_en: "34. Lebesgue decomposition and singularity"
breadcrumb_child_label_fr: "34. Décomposition de Lebesgue et singularité"
breadcrumb_child_label_zh: "34. 勒贝格分解与奇异性"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/radon-nikodym-derivatives/"
note_next_url: "/notes/real-analysis/distribution-functions-and-lebesgue-stieltjes-measures/"
note_kind: chapter
note_chapter: 34
---
{% capture lesson %}

**Learning goal.** Separate an atom from a continuous component.
{: .note-learning-goal}

Lebesgue decomposition separates a measure into the part visible through a reference measure and the part living on a reference-null set.

### Mutual singularity

Singular measures occupy disjoint measurable supports.

\begin{definition}\label{definition-mutual-singularity}
Measures \(\nu\) and \(\mu\) are mutually singular, written \(\nu\perp\mu\), if there is a measurable set \(N\) such that \(\mu(N)=0\) and \(\nu(X\setminus N)=0\).
\end{definition}

\begin{example}\label{example-mutual-singularity}
A point mass \(\delta_x\) is singular with respect to Lebesgue measure, because it is concentrated on the Lebesgue-null set \(\{x\}\).
\end{example}

### Lebesgue decomposition theorem

Every sigma-finite measure splits into absolutely continuous and singular parts.

\begin{theorem}\label{theorem-lebesgue-decomposition-theorem}
If \(\nu\) and \(\mu\) are sigma-finite, then there are unique measures \(\nu_a,\nu_s\) such that \(\nu=\nu_a+\nu_s\), \(\nu_a\ll\mu\), and \(\nu_s\perp\mu\).
\end{theorem}

\begin{proof}\label{proof-1}
Put \(\rho=\mu+\nu\). Both measures are absolutely continuous with respect to \(\rho\), so Radon-Nikodym gives
\[
f=\frac{\mathrm{d}\nu}{\mathrm{d}\rho},
\qquad
g=\frac{\mathrm{d}\mu}{\mathrm{d}\rho}.
\]
Let \(S=\{g=0\}\). Since
\[
\mu(S)=\int_Sg\,\mathrm{d}\rho=0,
\]
the restriction \(\nu_s(A)=\nu(A\cap S)\) is singular with respect to \(\mu\). On \(S^c\), define \(h=f/g\). Then
\[
\nu_a(A)=\nu(A\cap S^c)
=\int_{A\cap S^c}f\,\mathrm{d}\rho
=\int_Ah\,\mathrm{d}\mu,
\]
so \(\nu_a\ll\mu\), and clearly \(\nu=\nu_a+\nu_s\).

For uniqueness, suppose \(\nu=\alpha_a+\alpha_s=\beta_a+\beta_s\). Then
\[
\alpha_a-\beta_a=\beta_s-\alpha_s.
\]
The left signed measure is absolutely continuous with respect to \(\mu\), while the right is concentrated on the union of two \(\mu\)-null supports and is therefore singular. A signed measure that is both absolutely continuous and singular must vanish, so both parts agree.
\end{proof}

\begin{corollary}\label{corollary-lebesgue-decomposition-theorem}
The absolutely continuous part has the form
\[
\nu_a=\frac{\mathrm{d}\nu}{\mathrm{d}\mu}\,\mu,
\]
where the notation denotes the Radon-Nikodym derivative of \(\nu_a\), not of the whole \(\nu\) unless \(\nu\ll\mu\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-lebesgue-decomposition-theorem}
Apply Radon–Nikodym to \(\nu_a\ll\mu\) under the sigma-finiteness assumptions above. If signed, apply it to both Jordan parts and subtract. The density \(g\) satisfies \(\nu_a(E)=\int_E g\,d\mu\) for every measurable set. A nonzero singular component charges a \(\mu\)-null set on which every such integral is zero. Hence this density alone cannot represent that component.
\end{proof}

### Decomposition of distribution functions

On the line, finite measures correspond to increasing functions.

\begin{proposition}\label{proposition-decomposition-of-distribution-functions}
A distribution function decomposes into an absolutely continuous part, a pure jump part, and a singular continuous part.
\end{proposition}

\begin{proof}\label{proof-2}
Let \(\mu_F\) be the Lebesgue-Stieltjes measure of \(F\). Lebesgue decomposition gives
\[
\mu_F=f\,m+\mu_s.
\]
The set of atoms of a finite measure is countable: for each \(n\), only finitely many atoms can have mass at least \(1/n\). Hence
\[
\mu_{\mathrm{pp}}=\sum_x\mu_F(\{x\})\delta_x
\]
is well-defined, and \(\mu_{\mathrm{sc}}=\mu_s-\mu_{\mathrm{pp}}\) is singular and atomless. Taking cumulative masses on \((-\infty,x]\) yields
\[
F=F_{\mathrm{ac}}+F_{\mathrm{jump}}+F_{\mathrm{sc}},
\]
up to the constant \(F(-\infty)\).
\end{proof}

\begin{example}[a mixed law]\label{example-a-mixed-law}
The probability measure
\[
\nu=\frac12\mathcal N(0,1)+\frac14\delta_0+\frac14\mu_C
\]
has all three parts: Gaussian density \(\frac12\phi(x)\), a jump of size \(1/4\) at \(0\), and one quarter of the atomless Cantor measure. A distribution can therefore be continuous without possessing a density, and can possess a density without being purely continuous.
\end{example}

### Cantor singular measure

Singularity need not mean discreteness.

\begin{example}\label{example-cantor-singular-measure}
The Cantor distribution is continuous and singular with respect to Lebesgue measure. It assigns full mass to the Cantor set, which has Lebesgue measure zero, but has no atoms.
\end{example}

### Detecting singularity

Singular and absolutely continuous parts never overlap.

\begin{corollary}\label{corollary-detecting-singularity}
If \(\nu\ll\mu\) and \(\nu\perp\mu\), then \(\nu=0\).
\end{corollary}

\begin{proof}\label{proof-3}
Singularity gives a set \(N\) with \(\mu(N)=0\) and \(\nu(X\setminus N)=0\). Absolute continuity gives \(\nu(N)=0\). Hence \(\nu(X)=0\).
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(\nu=0.7\,\mathrm{Unif}[0,1]+0.3\delta_0\) the singular mass relative to Lebesgue measure is 0.3 because the singleton is null.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Is \(\nu\) absolutely continuous relative to Lebesgue measure plus \(\delta_0\)?

\begin{hint}
Check null sets of the new reference.
\end{hint}

\begin{solution}
A null set now misses zero and has zero length. Both parts vanish there, giving absolute continuity.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapters 1 and 3 on distribution functions, signed measures and differentiation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
