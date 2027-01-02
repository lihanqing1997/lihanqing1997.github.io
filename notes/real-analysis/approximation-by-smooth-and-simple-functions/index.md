---
layout: note-detail
breadcrumb_child_label_en: "44. Approximation by simple, continuous, and smooth functions"
breadcrumb_child_label_fr: "44. Approximation par fonctions simples, continues et lisses"
breadcrumb_child_label_zh: "44. 简单、连续与光滑函数逼近"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/egorov-lusin-and-approximation-theorems/"
note_next_url: "/notes/real-analysis/convolution-and-mollifiers/"
note_kind: chapter
note_chapter: 44
---
{% capture lesson %}

**Learning goal.** Bound the error of a simple approximation.
{: .note-learning-goal}

Approximation is the method that lets one prove a theorem for simple or smooth functions and then pass to rough measurable functions by density.

### Simple functions in \(L^p\)

Simple functions are the first dense class in \(L^p\).

\begin{theorem}\label{theorem-simple-functions-in-l-p}
If \(1\le p\lt \infty\), simple functions are dense in \(L^p(\mu)\).
\end{theorem}

\begin{proof}
For \(f\ge0\), dyadic simple approximations of \(f\wedge n\) converge pointwise to \(f\) and are dominated by \(f\). Dominated convergence gives \(L^p\) convergence after applying the construction to \(|f|^p\). Decompose general real or complex \(f\) into positive and negative real and imaginary parts.
\end{proof}

### Continuous approximation on \(\mathbb R^d\)

Regularity upgrades measurable approximations to continuous ones on Euclidean spaces.

\begin{theorem}\label{theorem-continuous-approximation-on-mathbb-r-d}
For \(1\le p\lt \infty\), \(C_c(\mathbb R^d)\) is dense in \(L^p(\mathbb R^d)\).
\end{theorem}

\begin{proof}
First truncate in value and space:
\[
f_n=f\,\mathbf1_{\{|f|\le n\}}\mathbf1_{B(0,n)}.
\]
Dominated convergence gives \(f_n\to f\) in \(L^p\). Approximate each bounded, finite-support \(f_n\) by a simple function \(\sum_ja_j\mathbf1_{E_j}\). Regularity gives compact \(K_j\subset E_j\subset U_j\) open with \(m(U_j\setminus K_j)\) arbitrarily small. The explicit continuous cutoff
\[
\varphi_j(x)=\frac{d(x,U_j^c)}{d(x,U_j^c)+d(x,K_j)}
\]
satisfies \(0\le\varphi_j\le1\), equals \(1\) on \(K_j\), and vanishes outside \(U_j\). Hence
\[
\|\varphi_j-\mathbf1_{E_j}\|_p^p
\le m(U_j\setminus K_j).
\]
Finite linear combinations of the \(\varphi_j\) approximate the simple function and belong to \(C_c(\mathbb R^d)\).
\end{proof}

\begin{lemma}[continuity of translations]\label{lemma-continuity-of-translations}
If \(1\le p<\infty\) and \(\tau_hf(x)=f(x-h)\), then
\[
\|\tau_hf-f\|_p\longrightarrow0
\qquad(h\to0).
\]
\end{lemma}

\begin{proof}
For \(g\in C_c\), uniform continuity and one fixed compact support neighborhood give \(\|\tau_hg-g\|_p\to0\). Given general \(f\in L^p\), choose \(g\in C_c\) with \(\|f-g\|_p<\varepsilon\). Translation invariance of Lebesgue measure gives
\[
\|\tau_hf-f\|_p
\le2\|f-g\|_p+\|\tau_hg-g\|_p,
\]
and then \(h\to0\), \(\varepsilon\to0\).
\end{proof}

### Smooth approximation by mollifiers

Convolution with smooth approximate identities produces smooth functions.

\begin{theorem}\label{theorem-smooth-approximation-by-mollifiers}
If \(f\in L^p(\mathbb R^d)\), \(1\le p\lt \infty\), and \(\rho_\varepsilon(x)=\varepsilon^{-d}\rho(x/\varepsilon)\) is a standard mollifier, then \(\rho_\varepsilon*f\to f\) in \(L^p\).
\end{theorem}

\begin{proof}
Since \(\int\rho_\varepsilon=1\),
\[
\rho_\varepsilon*f-f
=\int\rho_\varepsilon(h)(\tau_hf-f)\,\mathrm{d}h.
\]
Minkowski's integral inequality gives
\[
\|\rho_\varepsilon*f-f\|_p
\le\int\rho_\varepsilon(h)\|\tau_hf-f\|_p\,\mathrm{d}h.
\]
If \(\operatorname{supp}\rho\subset B(0,R)\), the integral uses only \(|h|\le R\varepsilon\). Translation continuity therefore makes the supremum of the integrand over this ball tend to zero.
\end{proof}

### Approximation with support control

Support matters in PDE and local analysis.

\begin{proposition}\label{proposition-approximation-with-support-control}
If \(f\in L^p(\Omega)\) and \(\Omega\subset\mathbb R^d\) is open, then functions in \(C_c^\infty(\Omega)\) approximate \(f\) in \(L^p\) when \(f\) is supported away from the boundary; general \(f\) is handled by cutoff exhaustion.
\end{proposition}

\begin{proof}
For support away from the boundary, extend \(f\) by zero and mollify with \(\varepsilon\) smaller than the distance to the boundary. For general \(f\), multiply by cutoffs \(\chi_k\) supported in \(\Omega\) and equal to \(1\) on an increasing exhaustion; \(\chi_k f\to f\) in \(L^p\), then mollify each cutoff version.
\end{proof}

### Failure of sup-norm density

Density changes with the topology, even when the underlying measurable functions are the same.

\begin{remark}\label{remark-failure-of-sup-norm-density}
Smooth functions are not dense in \(L^\infty\) under the essential sup norm. For example, no continuous \(g\) can approximate \(\mathbf1_{[0,\infty)}\) with essential-sup error below \(1/2\): continuity forces values near the jump to pass through the midpoint on sets of positive measure. Thus mollification converges in \(L^p\) for \(p<\infty\), and uniformly only when the original function is uniformly continuous.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(f(x)=x\) on \([0,1]\), rounding down to multiples of \(1/n\) gives pointwise error below \(1/n\), hence the same uniform bound with weak inequality.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute the exact integrated absolute error.

\begin{hint}
Each cell contributes a triangle.
\end{hint}

\begin{solution}
There are \(n\) triangles of width and height \(1/n\). The sum of their areas is \(1/(2n)\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapters 2 and 7 on approximation of measurable functions and regularity.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
