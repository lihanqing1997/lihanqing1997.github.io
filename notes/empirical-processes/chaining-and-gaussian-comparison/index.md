---
layout: note-detail
breadcrumb_child_label_en: "14. Chaining and Gaussian comparison"
breadcrumb_child_label_fr: "14. Chaînage et comparaison gaussienne"
breadcrumb_child_label_zh: "14. 链式法与 高斯比较"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/entropy-of-smooth-classes/"
note_next_url: "/notes/empirical-processes/entropy-and-maximal-inequalities/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Calculate a Gaussian increment metric.
{: .note-learning-goal}

A single \(\varepsilon\)-net approximates the process only at one resolution. Chaining uses a nested sequence of nets and represents every coordinate as a sum of increments from coarse to fine scales. Each increment is small; the number of possible increments grows with resolution. The entropy integral is the accumulated price of this size–multiplicity tradeoff.

### Sub-Gaussian processes

\begin{definition}\label{definition-sub-gaussian-processes}
A centered process \(Z=\{Z_t:t\in T\}\) is sub-Gaussian with respect to a semimetric \(d\) if
\[
E\exp\{\lambda(Z_t-Z_s)\}
\leq\exp\{\lambda^2d(s,t)^2/2\}
\]
for every \(s,t\in T\) and \(\lambda\in\mathbb R\).
\end{definition}

A centered Gaussian process is sub-Gaussian for its canonical metric
\[
d(s,t)=\{E(Z_s-Z_t)^2\}^{1/2}.
\]
Conditional Rademacher processes are sub-Gaussian for \(d_n(f,g)=\|f-g\|_{P_n,2}\). Thus one geometric argument treats both Gaussian limits and symmetrized empirical processes.

### Dudley's entropy bound

\begin{theorem}[Dudley]\label{theorem-dudley}
Let \(Z\) be a separable, centered, sub-Gaussian process on \((T,d)\). For every \(t_0\in T\),
\[
E\sup_{t\in T}|Z_t-Z_{t_0}|
\leq
C\int_0^{\operatorname{diam}(T)}
\sqrt{\log\{2N(\varepsilon,T,d)\}}\,\mathrm{d}\varepsilon
\]
for a universal constant \(C\), whenever the integral is finite.
\end{theorem}

\begin{proof}\label{proof-1}
Put \(D=\operatorname{diam}(T)\), \(\delta_j=2^{-j}D\), and choose a minimal \(\delta_j\)-net \(T_j\), with \(T_0=\{t_0\}\). Select \(\pi_j(t)\in T_j\) with \(d(t,\pi_jt)\leq\delta_j\). Separability permits passage from finite levels to \(T\), and
\[
Z_t-Z_{t_0}
=\sum_{j\geq1}\{Z_{\pi_jt}-Z_{\pi_{j-1}t}\}.
\]
At level \(j\), every increment has sub-Gaussian scale at most
\[
d(\pi_jt,\pi_{j-1}t)
\leq\delta_j+\delta_{j-1}\leq3\delta_{j-1},
\]
and there are at most \(|T_j||T_{j-1}|\) possible pairs. The finite-class maximal inequality therefore yields
\[
E\sup_t|Z_{\pi_jt}-Z_{\pi_{j-1}t}|
\lesssim
\delta_{j-1}\sqrt{\log\{2|T_j||T_{j-1}|\}}.
\]
Summing over \(j\) and using monotonicity of covering numbers gives
\[
E\sup_t|Z_t-Z_{t_0}|
\lesssim\sum_{j\geq1}
\delta_j\sqrt{\log\{2N(\delta_j,T,d)\}}.
\]
This dyadic sum is bounded by a constant multiple of the stated integral. \(\square\)
\end{proof}

\begin{corollary}[continuity]\label{corollary-continuity}
If
\[
\lim_{\delta\downarrow0}
\int_0^\delta\sqrt{\log N(\varepsilon,T,d)}\,\mathrm{d}\varepsilon=0,
\]
then \(Z\) has a version with bounded, uniformly \(d\)-continuous sample paths.
\end{corollary}

\begin{proof}\label{proof-of-corollary-continuity}
Work first on a countable dense subset, available since the entropy condition gives finite nets at every positive scale. For \(d(s,t)\le\delta\), project both ends to a \(\delta\)-net. The projected points are within \(3\delta\). The finite sub-Gaussian maximum bound over at most \(N(\delta)^2\) pairs costs at most \(C\delta\sqrt{1+\log N(\delta)}\). For each endpoint telescope from that net down through scales \(2^{-j}\delta\). As in the preceding entropy proof, the expected sum of maximal increments is bounded by \(C\int_0^\delta\sqrt{1+\log N(u)}\,\mathrm du\).

At a fixed point the projections converge in probability by the increment bound, so the telescoping limits agree almost surely on the countable set. The first cost is also bounded by the integral by monotonicity. The expected modulus thus tends to zero. The moduli decrease to a nonnegative variable with expectation zero. Uniform continuity follows almost surely and finite nets then imply boundedness. Extend continuously from the dense set. At each fixed original index, convergence in probability along approximating points identifies this extension as a version.
\end{proof}

The version qualification matters when the index set is uncountable.

### Truncated chains

\begin{proposition}\label{proposition-truncated-chains}
For a separable process with the stated sub-Gaussian increments, let \(D\) be its finite diameter. For \(0<a<D\) use a projection onto a minimal \(a\)-net. Then
\[
E\sup_t|Z_t-Z_{t_0}|
\lesssim E\sup_t|Z_t-Z_{\pi_a t}|+
\int_{a/2}^D\sqrt{1+\log N(u,T,d)}\,\mathrm du .
\]
For \(a\ge D\) just use the singleton projection and omit the integral.
\end{proposition}

\begin{proof}\label{proof-of-proposition-truncated-chains}
For \(a<D\), project first to a minimal \(a\)-net. From there project the original indices to nets at radii \(2a,4a,\ldots\), ending with the singleton \(t_0\) once a radius reaches \(D\). The triangle inequality separates the first, unprojected remainder. A step starting at radius \(u\) has length at most \(3u\) and at most \(N(u)^2\) possible pairs. The sub-Gaussian maximum bound costs at most \(Cu\sqrt{1+\log N(u)}\). Charge it to the integral on \([u/2,u]\) using monotonicity, then sum the disjoint intervals. When \(a\ge D\) take the projection identically \(t_0\) and the integral zero. An arbitrary oversized net would not justify the cardinality bound.
\end{proof}

Truncation is useful when entropy diverges at zero or increments cease to be sub-Gaussian below a sample-dependent scale. One handles the unresolved remainder by an envelope or Bernstein bound and optimizes \(a\).

### Sudakov minoration

\begin{theorem}[Sudakov]\label{theorem-sudakov}
Let \(Z\) be a centered Gaussian process with canonical metric \(d\). Then
\[
E\sup_{t\in T}Z_t
\geq c\sup_{\varepsilon>0}
\varepsilon\sqrt{\log M(\varepsilon,T,d)}
\]
for a universal constant \(c>0\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-sudakov}
Take \(m\ge2\) points separated by at least \(\varepsilon\). Independent normals \(Y_j=\varepsilon g_j/\sqrt2\) with \(g_j\) standard normal have squared increment distance \(\varepsilon^2\). The comparison theorem proved below gives \(E\sup Z_t\ge E\max_jY_j\). To bound the latter, let \(u=\sqrt{\log m}/2\). Integrating the normal density on \([u,u+1]\) gives \(mP(g_1>u)\ge m\exp(-(u+1)^2/2)/\sqrt{2\pi}\to\infty\).

Therefore the probability of at least one exceedance tends to one. The negative part of the maximum is bounded by \(|g_1|\), giving expected maximum at least \(u/2\) for large \(m\). For the remaining finite range use \(E\max(g_1,g_2)=E|g_1-g_2|/2>0\) and reduce the constant. Take the supremum over finite packings and scales. This also covers infinite packing number by taking arbitrarily large finite subsets.
\end{proof}

Dudley gives an upper bound by adding all scales; Sudakov says that any single scale containing many well-separated points already forces a large supremum. Together they show why metric entropy is not merely a proof artifact.

### Gaussian comparison

\begin{theorem}[Sudakov–Fernique]\label{theorem-sudakovfernique}
Let \(\{X_t:t\in T\}\) and \(\{Y_t:t\in T\}\) be separable centered Gaussian processes. If
\[
E(X_s-X_t)^2\leq E(Y_s-Y_t)^2
\qquad\text{for all }s,t\in T,
\]
then
\[
E\sup_{t\in T}X_t\leq E\sup_{t\in T}Y_t.
\]
\end{theorem}

\begin{proof}\label{proof-2}
For a finite index set use independent copies of the two vectors and let \(Z(u)=\sqrt u X+\sqrt{1-u}Y\). For \(\beta>0\) put \(F(x)=\log(\sum_i e^{\beta x_i})/\beta\) and \(p_i=e^{\beta x_i}/\sum_j e^{\beta x_j}\). Differentiation gives \(F_i=p_i\) and \(F_{ij}=\beta(p_i1_{i=j}-p_ip_j)\). Write \(\Delta\) for the covariance of \(X\) minus that of \(Y\). For \(0<u<1\), bounded first derivatives justify differentiation on compact subintervals. Gaussian integration by parts, applied to the independent standard normals generating each vector, gives
\[
\frac{\mathrm d}{\mathrm du}EF(Z(u))
=\frac12\sum_{i,j}\Delta_{ij}EF_{ij}(Z(u))
=\frac{\beta}{4}E\sum_{i,j}p_i p_j
(\Delta_{ii}+\Delta_{jj}-2\Delta_{ij})\le0 .
\]
Indeed the factors \(\sqrt u\) and \(\sqrt{1-u}\) from differentiating the gradient cancel the denominators from differentiating \(Z\). The last parentheses are the difference of the increment variances. Continuity at the endpoints follows from the Lipschitz bound for \(F\). Its distance above the maximum is at most \(\log |T|/\beta\). Send \(\beta\) to infinity. Exhaust the union of the two countable separating sets by finite sets containing one common point. Subtract that point's value on each side and use monotone convergence of nonnegative differences. The two subtracted means vanish.
\end{proof}

\begin{example}[Gaussian width of a sphere]\label{example-gaussian-width-of-a-sphere}
For \(g\sim N_d(0,I_d)\) and \(Z_t=g^\top t\) on \(T=S^{d-1}\),
\[
\sup_{t\in S^{d-1}}Z_t=\|g\|_2,
\qquad
E\|g\|_2\asymp\sqrt d.
\]
The sphere has \(\log N(\varepsilon)\asymp d\log(1/\varepsilon)\), so Dudley's integral also gives order \(\sqrt d\). Here the entropy upper bound is sharp in order.
\end{example}

### Generic chaining

\begin{definition}\label{definition-generic-chaining}
An admissible sequence \((T_k)_{k\geq0}\) satisfies
\[
|T_0|=1,\qquad |T_k|\leq2^{2^k}.
\]
The generic chaining functional is
\[
\gamma_2(T,d)
=
\inf_{(T_k)}
\sup_{t\in T}\sum_{k\geq0}2^{k/2}d(t,T_k).
\]
\end{definition}

\begin{theorem}[External result. majorizing measures]\label{theorem-majorizing-measures}
For every separable centered Gaussian process with canonical metric \(d\),
\[
E\sup_{t\in T}(Z_t-Z_{t_0})\asymp\gamma_2(T,d),
\]
with universal comparison constants.
\end{theorem}

**Imported result.** Talagrand, [Gaussian Processes: The Majorizing Measure Theorem](https://michel.talagrand.net/ULBSPRINGER.pdf#page=75), Theorem 2.10.1. This uses the two-sided Gaussian comparison theorem. Its lower estimate requires the full multiscale construction, beyond the one-scale packing argument above. Here the process is centered and separable and the distance is its increment standard deviation. Subtracting \(Z_{t_0}\) leaves all increments and the expected supremum unchanged since \(EZ_{t_0}=0\). This identifies the centered form in the display.

Dudley's integral chooses nets according only to their worst covering radius. Generic chaining allocates approximating points unevenly across the geometry and is sharp for every Gaussian process. In most statistical applications Dudley is simpler and adequate; \(\gamma_2\) becomes essential for irregular, anisotropic, or high-dimensional index sets.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(Z_t=tG\) with standard normal \(G\) on \([-1,1]\), \(d(s,t)=|s-t|\) and \(\sup Z_t=|G|\). Integration gives mean \(\sqrt{2/\pi}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Restrict the index to \([0,1]\). Find the expected supremum.

\begin{hint}
Split on the sign of \(G\).
\end{hint}

\begin{solution}
The maximum is \(G\) for \(G>0\) and zero otherwise. Symmetry halves \(E|G|\), giving \(1/\sqrt{2\pi}\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §2.2 on sub-Gaussian maxima and chaining.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
