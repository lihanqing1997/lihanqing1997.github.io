---
layout: note-detail
breadcrumb_child_label_en: "8. Donsker theorems"
breadcrumb_child_label_fr: "8. Théorèmes de Donsker"
breadcrumb_child_label_zh: "8. 唐斯克定理"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/empirical-measures-and-gc/"
note_next_url: "/notes/empirical-processes/stochastic-equicontinuity-and-applications/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Test a candidate entropy integral.
{: .note-learning-goal}

The ordinary central limit theorem controls finitely many empirical averages. A Donsker theorem controls all averages indexed by a function class at once. The essential distinction is tightness: no coordinate may carry appreciable fluctuation while escaping every finite approximation of the class.

### The \(P\)-Brownian bridge

\begin{definition}\label{definition-the-p-brownian-bridge}
Let \(\mathcal F\subset L_2(P)\). A *\(P\)-Brownian bridge indexed by \(\mathcal F\)* is a centered Gaussian process
\[
\mathbb G_P=\{\mathbb G_Pf:f\in\mathcal F\}
\]
with covariance
\[
\operatorname{Cov}(\mathbb G_Pf,\mathbb G_Pg)
=P\{(f-Pf)(g-Pg)\}
=P(fg)-Pf\,Pg.
\]
Its canonical semimetric is
\[
\rho_P(f,g)
=\bigl[P\{(f-g)-P(f-g)\}^2\bigr]^{1/2}.
\]
\end{definition}

The process depends only on equivalence classes modulo constants and \(P\)-null sets. Since
\[
\rho_P(f,g)\leq \|f-g\|_{P,2},
\]
\(L_2(P)\)-entropy is a convenient, slightly stronger way to control its paths.

\begin{definition}\label{definition-the-p-brownian-bridge-2}
A class \(\mathcal F\) is *\(P\)-pre-Gaussian* if its covariance kernel admits a version of \(\mathbb G_P\) whose sample paths are bounded and uniformly continuous on \((\mathcal F,\rho_P)\). It is *\(P\)-Donsker* if
\[
\mathbb G_n=\sqrt n(P_n-P)\ \rightsquigarrow\ \mathbb G_P
\qquad\text{in }\ell^\infty(\mathcal F),
\]
in the outer weak-convergence sense described on the preceding pages.
\end{definition}

Pre-Gaussianity is necessary for the usual Donsker conclusion, but it is not sufficient in full generality. It describes the proposed limit; one must still prevent the empirical process from developing finite-sample oscillations that are absent from that limit.

### Finite-dimensional convergence and tightness

\begin{proposition}\label{proposition-finite-dimensional-convergence-and-tightness}
If every \(f\in\mathcal F\) belongs to \(L_2(P)\), then the finite-dimensional distributions of \(\mathbb G_n\) converge to those of the \(P\)-Brownian bridge. More precisely, for \(f_1,\ldots,f_k\in\mathcal F\),
\[
(\mathbb G_nf_1,\ldots,\mathbb G_nf_k)
\rightsquigarrow
(\mathbb G_Pf_1,\ldots,\mathbb G_Pf_k).
\]
\end{proposition}

\begin{proof}\label{proof-1}
For every \(a=(a_1,\ldots,a_k)^\top\in\mathbb R^k\),
\[
\sum_{j=1}^k a_j\mathbb G_nf_j
=\frac1{\sqrt n}\sum_{i=1}^n
\left\{\sum_{j=1}^ka_jf_j(X_i)-P\sum_{j=1}^ka_jf_j\right\}.
\]
The summands are i.i.d., centered, and square integrable. The scalar central limit theorem gives a normal limit with variance
\[
P\left[\sum_{j=1}^ka_j(f_j-Pf_j)\right]^2.
\]
The Cramér–Wold device identifies the asserted Gaussian vector and its covariance matrix. \(\square\)
\end{proof}

\begin{theorem}[Donsker criterion]\label{theorem-donsker-criterion}
Suppose \((\mathcal F,\rho_P)\) is totally bounded and a version of \(\mathbb G_P\) has bounded, uniformly \(\rho_P\)-continuous paths. Then \(\mathcal F\) is \(P\)-Donsker if
\[
\lim_{\delta\downarrow0}\limsup_{n\to\infty}
P^*\!\left(
\sup_{\rho_P(f,g)<\delta}
|\mathbb G_nf-\mathbb G_ng|>\eta
\right)=0
\]
for every \(\eta>0\). Conversely, Donsker convergence to such a bridge implies this asymptotic equicontinuity.
\end{theorem}

\begin{proof}\label{proof-2}
Fix \(\delta>0\) and choose a finite \(\delta\)-net \(f_1,\ldots,f_N\). Let \(\pi_\delta f\) be a net point satisfying \(\rho_P(f,\pi_\delta f)<\delta\). Then
\[
\|\mathbb G_n-\mathbb G_n\circ\pi_\delta\|_{\mathcal F}
\leq
\sup_{\rho_P(f,g)<2\delta}
|\mathbb G_nf-\mathbb G_ng|.
\]
The right side is asymptotically negligible as \(\delta\downarrow0\), whereas \(\mathbb G_n\circ\pi_\delta\) takes only finitely many coordinates and hence converges by the preceding proposition. The same approximation holds for the uniformly continuous Gaussian limit. The approximation theorem for weak convergence now gives \(\mathbb G_n\rightsquigarrow\mathbb G_P\). For the converse, apply asymptotic tightness in \(\ell^\infty(\mathcal F)\) and the fact that compact subsets of \(UC(\mathcal F,\rho_P)\) are uniformly equicontinuous. \(\square\)
\end{proof}

This theorem isolates the two jobs in every Donsker proof. The multivariate central limit theorem determines the covariance. Entropy, combinatorial structure, or a direct oscillation estimate supplies asymptotic equicontinuity.

### Bracketing entropy

A bracket \([l,u]\) contains every \(f\) satisfying \(l\leq f\leq u\) pointwise. Its \(L_2(P)\)-width is \(\|u-l\|_{P,2}\), and \(N_{[]}(\varepsilon,\mathcal F,L_2(P))\) is the least number of brackets of width at most \(\varepsilon\) needed to cover \(\mathcal F\).

\begin{theorem}[bracketing central limit theorem]\label{theorem-bracketing-central-limit-theorem}
Let \(\mathcal F\) be suitably measurable and admit an envelope \(F\) with \(PF^2<\infty\). If
\[
J_{[]}(1,\mathcal F,L_2(P))
:=
\int_0^1
\sqrt{1+\log N_{[]}\!\left(
\varepsilon\|F\|_{P,2},
\mathcal F,L_2(P)
\right)}
\,\mathrm{d}\varepsilon
<\infty,
\]
then \(\mathcal F\) is \(P\)-Donsker.
\end{theorem}

\begin{proof}[Application of an external theorem.]\label{proof-3}
Use the bracketing central limit theorem of van der Vaart and Wellner (1996), Theorem 2.5.6. Its general chaining proof for unbounded brackets is an external prerequisite. Here the normalized integral on \((0,1)\) becomes the ordinary bracketing integral up to \(\|F\|_{P,2}\) after the substitution \(u=\varepsilon\|F\|_{P,2}\). At every larger positive radius the bracket count is finite by monotonicity.

One bracket \([-F,F]\) suffices beyond twice the envelope norm. This verifies finiteness over all scales using the unaugmented square root of log count. Every function is square integrable by domination. At zero envelope norm the entire process vanishes almost surely since the common envelope is zero on the sample. Thus the theorem gives the asserted limit.
\end{proof}

### Uniform covering entropy

Brackets exploit order and therefore can be inefficient for classes with a strong finite-dimensional or combinatorial geometry. Covering numbers measured uniformly over discrete probability laws give another route. Define
\[
J(1,\mathcal F)
=\int_0^1 \sup_Q\sqrt{1+\log N\!\left(
\varepsilon\|F\|_{Q,2},\mathcal F,L_2(Q)
\right)}\,\mathrm{d}\varepsilon,
\]
Here the supremum is taken at each scale before integration. A bound on the supremum of the integrals alone need not give the same control near zero. The supremum is over finitely supported probability measures \(Q\) with \(\|F\|_{Q,2}>0\).

\begin{theorem}[External result. uniform entropy criterion]\label{theorem-uniform-entropy-criterion}
Let \(\mathcal F\) be pointwise measurable with measurable envelope \(F\), \(PF^2<\infty\), and \(J(1,\mathcal F)<\infty\). Then \(\mathcal F\) is \(P\)-Donsker.
\end{theorem}

**Imported result.** van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, Theorem 2.5.2. This uses the full uniform entropy central limit theorem, including its tightness assertion. Pointwise measurability supplies countable approximations to differences and squared differences by taking pairs from the approximating subclass. The measurable envelope has finite second moment, and the integral just defined dominates the unaugmented entropy integral required by the theorem. A null envelope gives the zero process directly.

Conditionally on the observations, symmetrization turns \(\mathbb G_n\) into a Rademacher process whose canonical metric is the empirical metric \(L_2(P_n)\). The uniform entropy integral controls this random metric without first comparing \(P_n\) to \(P\). The square-integrability of \(F\) removes the large-envelope tail.

### Examples and permanence

\begin{example}[distribution functions]\label{example-distribution-functions}
For
\[
\mathcal F=\{1_{(-\infty,t]}:t\in\mathbb R\},
\]
the class has VC dimension one and satisfies a uniform polynomial covering bound. Consequently it is \(P\)-Donsker for every probability law \(P\). The limit is
\[
\mathbb G_P1_{(-\infty,t]}=B(F(t)),
\]
where \(B\) is a standard Brownian bridge and \(F\) is the distribution function of \(P\).
\end{example}

\begin{example}[compact parametric class]\label{example-compact-parametric-class}
Suppose \(\Theta\subset\mathbb R^d\) is compact and
\[
|f_\theta(x)-f_\eta(x)|\leq L(x)\|\theta-\eta\|,
\qquad PL^2<\infty,
\]
while one \(f_{\theta_0}\in L_2(P)\). Euclidean covering of \(\Theta\) gives
\[
N(\varepsilon,\mathcal F,L_2(P))
\leq C\varepsilon^{-d}.
\]
Since \(\int_0^1\sqrt{\log(C\varepsilon^{-d})}\,\mathrm{d}\varepsilon<\infty\), standard measurability conditions make \(\mathcal F=\{f_\theta:\theta\in\Theta\}\) Donsker.
\end{example}

\begin{proposition}\label{proposition-examples-and-permanence}
The following operations preserve the Donsker property whenever the displayed classes have square-integrable envelopes and the relevant maps are measurable:

1. subclasses and finite unions;
2. finite linear combinations \(a_1\mathcal F_1+\cdots+a_k\mathcal F_k\);
3. the image \(\{\phi\circ f:f\in\mathcal F\}\) under a fixed Lipschitz function \(\phi\);
4. products \(\mathcal F\mathcal G\) when both classes are uniformly bounded.
\end{proposition}

\begin{proof}\label{proof-4}
Subclasses require no new coordinates. Finite unions and linear combinations are continuous images of the joint process on a finite product of Donsker classes. If \(\phi\) is \(L\)-Lipschitz, then
\[
\|\phi\circ f-\phi\circ g\|_{Q,2}
\leq L\|f-g\|_{Q,2},
\]
so any applicable entropy bound transfers to the image class. For bounded products,
\[
|fg-f'g'|
\leq \|g\|_\infty|f-f'|+\|f'\|_\infty|g-g'|,
\]
and a product of nets yields a finite entropy integral. \(\square\)
\end{proof}

\begin{corollary}\label{corollary-examples-and-permanence}
If \(\mathcal F\) is \(P\)-Donsker, then
\[
\|P_n-P\|_{\mathcal F}
=n^{-1/2}\|\mathbb G_n\|_{\mathcal F}
=O_p(n^{-1/2})=o_p(1).
\]
Thus every Donsker class is Glivenko–Cantelli in probability.
\end{corollary}

\begin{proof}\label{proof-of-corollary-examples-and-permanence}
The supremum norm is continuous and its value at the tight limit is finite almost surely. Thus \(\|\mathbb G_n\|_{\mathcal F}\) is bounded in outer probability. Multiplication by \(n^{-1/2}\) makes it converge to zero, and the defining identity of the empirical process gives the asserted rate.
\end{proof}

### Why finite-dimensional convergence is insufficient

\begin{example}[Counterexample]\label{example-counterexample}
Let \(P\) be atomless and let \(\mathcal F\) contain the indicators of all finite subsets of the sample space. For every fixed \(f=1_A\in\mathcal F\), \(Pf=0\), so \(\mathbb G_nf=0\) almost surely and every fixed finite-dimensional distribution is degenerate. After observing \(X_1,\ldots,X_n\), however, the finite set \(A_n=\{X_1,\ldots,X_n\}\) belongs to the class and
\[
\sup_{f\in\mathcal F}\mathbb G_nf
\geq \mathbb G_n1_{A_n}
=\sqrt n.
\]
Hence the process is not tight. The example exposes both the need for uniform complexity control and the reason outer probability is used for potentially nonmeasurable suprema.
\end{example}

Donsker convergence is the reusable input behind Kolmogorov–Smirnov and Cramér–von Mises limits, asymptotic laws for quantiles, and the linearization of semiparametric estimators. The next page makes the random-index replacement in those arguments precise.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If log bracketing numbers are bounded by \(C/u\), the square-root contribution up to \(\delta\) is at most \(2\sqrt{C\delta}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does a bound \(C/u^2\) suffice by the same calculation?

\begin{hint}
Integrate from a positive cutoff.
\end{hint}

\begin{solution}
The upper integral from \(a\) to \(\delta\) is \(\sqrt C\log(\delta/a)\) and diverges as \(a\) vanishes. This bound fails to certify convergence. It does not prove divergence of the actual integral.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §2.5 on Donsker classes and tightness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
