---
layout: note-detail
breadcrumb_child_label_en: "7. Rademacher complexity"
breadcrumb_child_label_fr: "7. Complexité de Rademacher"
breadcrumb_child_label_zh: "7. 拉德马赫复杂度"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/vc-dimension/"
note_next_url: "/notes/statistical-learning/covering-numbers-and-entropy/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Compute a sign average for constant functions.
{: .note-learning-goal}

Rademacher complexity measures the ability of a real-valued class to correlate with pure noise on the observed sample. It is a data-dependent and geometry-sensitive alternative to pure counting.

### Empirical complexity

The empirical complexity is computed on the realized design points and then averaged over random signs.

\begin{definition}\label{definition-empirical-complexity}
For functions \(\mathcal G\) on \(\mathcal Z\), the empirical Rademacher complexity is
\[
\widehat{\mathfrak R}_n(\mathcal G)
=\mathbb E_\varepsilon\sup_{g\in\mathcal G}\frac1n\sum_{i=1}^n\varepsilon_i g(Z_i),
\]
where \(\varepsilon_i\) are independent signs with \(P(\varepsilon_i=1)=P(\varepsilon_i=-1)=1/2\).
\end{definition}

\begin{remark}\label{remark-empirical-complexity}
If a class can fit random signs well, it can also fit noise in the sample. This is why \(\widehat{\mathfrak R}_n\) appears naturally in generalization bounds.
\end{remark}

### Symmetrization

Symmetrization is the main bridge from unknown expectations to observable random fluctuations.

\begin{theorem}\label{theorem-symmetrization}
For any class \(\mathcal G\) with integrable envelope,
\[
\mathbb E\sup_{g\in\mathcal G}|(P_n-P)g|
\le 2\,\mathbb E\widehat{\mathfrak R}_n(\mathcal G).
\]
\end{theorem}

\begin{proof}\label{proof-1}
Let \(Z_1',\ldots,Z_n'\) be an independent ghost sample. Jensen's inequality gives
\[
\mathbb E\sup_g(P-P_n)g
\le \mathbb E\sup_g(P_n'-P_n)g.
\]
Conditioning on both samples, the distribution of \(\sum_i(g(Z_i')-g(Z_i))\) is unchanged after multiplying each paired difference by an independent sign. The supremum of the signed difference is bounded by the sum of two signed empirical suprema, giving the factor \(2\). Apply the same argument to the negative class for absolute values.
\end{proof}

### Contraction

Lipschitz transformations of a class do not increase Rademacher complexity beyond the Lipschitz factor.

\begin{theorem}\label{theorem-contraction}
If \(\phi_i:\mathbb R\to\mathbb R\) are \(L\)-Lipschitz and \(\phi_i(0)=0\), then
\[
\mathbb E_\varepsilon\sup_{g\in\mathcal G}\frac1n\sum_i\varepsilon_i\phi_i(g(Z_i))
\le
L\,\mathbb E_\varepsilon\sup_{g\in\mathcal G}\frac1n\sum_i\varepsilon_i g(Z_i).
\]
\end{theorem}

\begin{proof}\label{proof-2}
This is the Ledoux-Talagrand contraction inequality. The proof replaces coordinates one at a time and uses the fact that, conditional on the other signs, the two-point oscillation of \(\phi_i\circ g\) is at most \(L\) times the oscillation of \(g\). Iterating over coordinates gives the result.
\end{proof}

### Linear classes

For linear prediction, complexity is controlled by the dual norm of the design.

\begin{proposition}\label{proposition-linear-classes}
Let \(\mathcal G=\{z\mapsto\langle w,z\rangle:\|w\|\le B\}\) for a norm with dual \(\|\cdot\|_*\). Then
\[
\widehat{\mathfrak R}_n(\mathcal G)
=\frac{B}{n}\mathbb E_\varepsilon\left\|\sum_{i=1}^n\varepsilon_iZ_i\right\|_*.
\]
\end{proposition}

\begin{proof}\label{proof-3}
By duality,
\[
\sup_{\|w\|\le B}\left\langle w,\sum_i\varepsilon_iZ_i\right\rangle
=B\left\|\sum_i\varepsilon_iZ_i\right\|_*.
\]
Divide by \(n\) and take the conditional expectation over the signs.
\end{proof}

### A data-dependent generalization theorem

\begin{theorem}\label{theorem-a-data-dependent-generalization-theorem}
Suppose \(0\le g\le1\) for every \(g\in\mathcal G\). With probability at least \(1-\delta\), simultaneously for all \(g\in\mathcal G\),
\[
Pg\le P_ng+2\widehat{\mathfrak R}_n(\mathcal G)
+3\sqrt{\frac{\log(2/\delta)}{2n}}.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Define
\(\Phi(Z_1,\ldots,Z_n)=\sup_g(Pg-P_ng)\). Replacing one observation changes
\(\Phi\) by at most \(1/n\), so bounded differences gives
\[
\Phi\le\mathbb E\Phi+\sqrt{\frac{\log(2/\delta)}{2n}}.
\]
Symmetrization bounds \(\mathbb E\Phi\) by
\(2\mathbb E\widehat{\mathfrak R}_n(\mathcal G)\). The empirical complexity itself changes by at most \(1/n\) under one replacement, so a second bounded-differences argument gives
\[
\mathbb E\widehat{\mathfrak R}_n(\mathcal G)
\le\widehat{\mathfrak R}_n(\mathcal G)
\sqrt{\frac{\log(2/\delta)}{2n}}.
\]
Combine the events by a union bound and absorb constants.
\end{proof}

### Massart's finite-class lemma

\begin{lemma}\label{lemma-massart-s-finite-class-lemma}
Let
\(A\subset\mathbb R^n\) be finite and \(r=\max_{a\in A}\|a\|_2\). Then
\[
\mathbb E_\varepsilon\max_{a\in A}\langle\varepsilon,a\rangle
\le r\sqrt{2\log|A|}.
\]
\end{lemma}

\begin{proof}\label{proof-5}
For every \(\lambda>0\),
\[
e^{\lambda\mathbb E\max_a\langle\varepsilon,a\rangle}
\le \mathbb E e^{\lambda\max_a\langle\varepsilon,a\rangle}
\le\sum_{a\in A}\mathbb Ee^{\lambda\langle\varepsilon,a\rangle}
\le |A|e^{\lambda^2r^2/2}.
\]
Taking logarithms gives
\(\mathbb E\max_a\langle\varepsilon,a\rangle
\le\log|A|/\lambda+\lambda r^2/2\).
Optimize at \(\lambda=\sqrt{2\log|A|}/r\).
\end{proof}

\begin{corollary}\label{corollary-massart-s-finite-class-lemma}
If
\(|g(Z_i)|\le B\) for every \(g\in\mathcal G\), and the sample realizes only
\(M\) distinct evaluation vectors \((g(Z_1),\ldots,g(Z_n))\), then
\[
\widehat{\mathfrak R}_n(\mathcal G)
\le B\sqrt{\frac{2\log M}{n}}.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-massart-s-finite-class-lemma}
Apply the preceding lemma to the set of distinct evaluation vectors. Each squared length is at most \(nB^2\). Divide the resulting maximum by \(n\). For one vector its signed average has mean zero, giving equality without optimizing a parameter.
\end{proof}

### Euclidean and sparse linear prediction

\begin{example}\label{example-euclidean-and-sparse-linear-prediction}
If
\(\|w\|_2\le B\) and \(\|Z_i\|_2\le R\), then
\[
\widehat{\mathfrak R}_n
\le\frac{B}{n}\left(\sum_{i=1}^n\|Z_i\|_2^2\right)^{1/2}
\le\frac{BR}{\sqrt n}.
\]
If instead \(\|w\|_1\le B\) and \(\|Z_i\|_\infty\le R\), then
\[
\widehat{\mathfrak R}_n
\lesssim BR\sqrt{\frac{\log(2p)}{n}}.
\]
Thus an \(\ell^1\) constraint replaces ambient dimension \(p\) by \(\log p\).
\end{example}

\begin{proof}\label{proof-6}
In the Euclidean case, Jensen and sign orthogonality give
\[
\mathbb E_\varepsilon\Big\|\sum_i\varepsilon_iZ_i\Big\|_2
\le\left(\sum_i\|Z_i\|_2^2\right)^{1/2}.
\]
For the \(\ell^1\) class, the dual norm is \(\ell^\infty\). Apply the sub-Gaussian maximal inequality to the \(2p\) signed coordinate sums.
\end{proof}

### Loss contraction and risk bounds

\begin{corollary}\label{corollary-loss-contraction-and-risk-bounds}
Suppose
\(u\mapsto\ell(u,y)\) is \(L\)-Lipschitz for every \(y\), and let
\(\ell\circ\mathcal F=\{(x,y)\mapsto\ell(f(x),y):f\in\mathcal F\}\).
Then
\[
\widehat{\mathfrak R}_n(\ell\circ\mathcal F)
\le L\widehat{\mathfrak R}_n(\mathcal F),
\]
after subtracting the irrelevant constants \(\ell(0,Y_i)\). Consequently an ERM over a bounded loss class has excess risk of order
\(\mathfrak R_n(\mathcal F)+\sqrt{\log(1/\delta)/n}\).
\end{corollary}

\begin{proof}\label{proof-7}
Constants disappear after multiplication by centered Rademacher signs in expectation. Apply the contraction inequality to each coordinate map
\(u\mapsto\ell(u,Y_i)-\ell(0,Y_i)\), then combine with the data-dependent generalization theorem and the basic ERM inequality.
\end{proof}

### Local Rademacher complexity

\begin{definition}\label{definition-local-rademacher-complexity}
For an excess-loss class
\(\mathcal G\) and \(r>0\), define
\[
\mathfrak R_n(r)=
\mathbb E\sup_{\substack{g\in\mathcal G\\Pg^2\le r}}
\frac1n\sum_{i=1}^n\varepsilon_i g(Z_i).
\]
A sub-root function \(\psi\) is nonnegative, nondecreasing, and has
\(\psi(r)/\sqrt r\) nonincreasing. Unless identically zero, it has a unique positive fixed point
\(r_*\) satisfying \(\psi(r_*)=r_*\).
\end{definition}

\begin{theorem}\label{theorem-local-rademacher-complexity}
Assume \(|g|\le1\), \(Pg^2\le B Pg\) for \(B\ge1\), and \(\mathfrak R_n(r)\le\psi(r)\) for a nonzero sub-root function. Under the measurability conditions of Chapter 3 an ERM satisfies with probability at least \(1-\delta\)
\[
Pg_{\widehat f}\lesssim B\{r_*+\log(2/\delta)/n\}.
\]
\end{theorem}

\begin{proof}\label{proof-8}
Choose \(B\ge1\) and a nonzero sub-root bound. The class contains zero. On \(Pg\le u\) we have \(Pg^2\le Bu\). Symmetrizing the two one-sided deviations and using sign symmetry bounds the expected absolute supremum by \(4\psi(Bu)\). This function is itself sub-root in \(u\). For \(Bu\ge r_*\) it is at most \(4\sqrt{Bu r_*}\) by the fixed-point identity.

At \(u_0=1024 B r_*\) this is at most \(u_0/8\). Apply the [localized argument](/notes/statistical-learning/empirical-risk-minimization/#theorem-a-localized-fixed-point-theorem) with \(M=1\) and starting radius \(u_0\). Its final radius is at most \(\max\{1024 B r_*,256(2+B)\log(2/\delta)/n\}\). This also works for signed excess losses when \(|g|\le1\).
\end{proof}

### Gaussian complexity

Replacing Rademacher signs by iid standard Gaussians defines Gaussian complexity. For a Gaussian vector, condition on its signs and apply Jensen to its magnitudes. The Gaussian complexity is at least \(\sqrt{2/\pi}\) times the sign complexity. A reverse universal constant fails even for the signed coordinate vectors, where the two unnormalized maxima have expectations \(E\max_i|G_i|\) and one respectively. The former diverges since \(P(\max_i|G_i|\le t)=P(|G_1|\le t)^n\to0\) for fixed \(t\). Gaussian processes are often algebraically easier, while signs give sharper bounded-difference arguments and direct data-dependent estimates.

Metric entropy provides a multiscale upper bound for these complexities; that relation is developed on the <a href="{{ '/notes/statistical-learning/covering-numbers-and-entropy/' | relative_url }}">covering numbers and entropy</a> page.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For constants \(c\in[-1,1]\), maximizing \(c\sum_i\varepsilon_i/n\) gives \(|\sum_i\varepsilon_i|/n\). At \(n=2\) its expectation is \(1/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the value for three signs.

\begin{hint}
Separate unanimous patterns.
\end{hint}

\begin{solution}
Two of eight patterns have normalized magnitude one. The other six give \(1/3\). Their average is \(1/2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bartlett and Mendelson (2002), *Rademacher and Gaussian Complexities: Risk Bounds and Structural Results*. Compare the function class with its values on a sample.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
