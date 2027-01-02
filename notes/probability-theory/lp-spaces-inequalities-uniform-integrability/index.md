---
layout: note-detail
breadcrumb_child_label_en: "7. Lp spaces, inequalities, and uniform integrability"
breadcrumb_child_label_fr: "7. Espaces Lp, inégalités et intégrabilité uniforme"
breadcrumb_child_label_zh: "7. Lp 空间、不等式与一致可积性"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/moments-kurtosis-tail-behavior/"
note_next_url: "/notes/probability-theory/pushforward-measures-densities/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Check uniform integrability using moments and diagnose failures on shrinking events.
{: .note-learning-goal}

The \(L^p\) spaces package integrability into normed spaces. Their inequalities control approximation, convergence, and uniform integrability.

### Lp spaces and norms

\(L^p\) identifies random variables that agree almost surely.

\begin{definition}\label{definition-lp-spaces-and-norms}
For \(1\le p\lt\infty\), \(L^p\) consists of random variables with \(\|X\|_p=(\mathbb E|X|^p)^{1/p}\lt\infty\), modulo almost-sure equality. \(L^\infty\) consists of essentially bounded variables with essential supremum norm.
\end{definition}

### Hölder, Jensen, and Minkowski {#hlder-jensen-and-minkowski}

The basic inequalities make \(L^p\) usable as analytic spaces.

\begin{theorem}\label{theorem-holder-jensen-and-minkowski-hlder-jensen-and-minkowski}
If \(p,q\gt1\) and \(1/p+1/q=1\), then \(\mathbb E|XY|\le\|X\|_p\|Y\|_q\). Consequently, \(\|X+Y\|_p\le\|X\|_p+\|Y\|_p\) for \(p\ge1\). If \(\phi\) is convex, \(\phi(\mathbb E X)\le\mathbb E\phi(X)\) whenever both sides are meaningful.
\end{theorem}

\begin{proof}
For positive finite norms put \(a=|X|/\|X\|_p\), \(b=|Y|/\|Y\|_q\). The weighted arithmetic-geometric mean inequality applied to \(a^p,b^q\) gives \(ab\le a^p/p+b^q/q\). The expectation on the right is one. Multiply back to get Hölder. A zero norm means the corresponding variable vanishes almost surely.

For \(1<p<\infty\), \(Z=X+Y\) belongs to \(L^p\) since \(|Z|^p\le2^{p-1}(|X|^p+|Y|^p)\) by convexity. Bound \(|Z|^p\) by \((|X|+|Y|)|Z|^{p-1}\). Hölder on each term and \((p-1)q=p\) give
\[
\|Z\|_p^p\le(\|X\|_p+\|Y\|_p)\|Z\|_p^{p-1}.
\]
Cancel the last factor unless it is zero, in which case the claim holds already. At one or infinity use the pointwise triangle inequality and take expectations or essential suprema.

For Jensen, at an interior mean \(m\) choose a supporting slope \(a\) between the left and right derivatives of the convex function. Then \(\phi(X)\ge\phi(m)+a(X-m)\), and the last term has mean zero. If the mean is an endpoint of the domain interval, the one-sided deviation has zero mean and must vanish almost surely.
\end{proof}

\begin{corollary}\label{corollary-holder-jensen-and-minkowski-hlder-jensen-and-minkowski}
On a probability space, if \(0<p<q\le\infty\), then
\[
\|X\|_p\le\|X\|_q.
\]
For \(X,Y\in L^2\),
\[
|\operatorname{Cov}(X,Y)|
\le\sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)}.
\]
\end{corollary}

\begin{proof}
For \(q=\infty\) integrate \(|X|^p\le\|X\|_\infty^p\). For finite \(q\), Jensen applied to the concave map \(u\mapsto u^{p/q}\) gives the norm comparison. Cauchy-Schwarz applied to \(X-\mathbb EX\) and \(Y-\mathbb EY\) gives the covariance inequality.
\end{proof}

\begin{example}[equality in the covariance bound]\label{example-equality-in-the-covariance-bound}
Equality holds precisely when the centered variables are linearly dependent in \(L^2\). If either variance is zero equality is automatic and correlation is undefined. When both are positive, set \(c=\operatorname{Cov}(X,Y)/\operatorname{Var}(X)\). The variance of \(Y-cX\) is \(\operatorname{Var}(Y)-\operatorname{Cov}(X,Y)^2/\operatorname{Var}(X)\), which vanishes precisely at equality. Equivalently,
\[
Y-\mathbb EY=c(X-\mathbb EX)\quad\text{a.s.}
\]
Thus correlation \(\pm1\) is an almost-sure affine relation, not merely a strong informal association.
\end{example}

### Uniform integrability

Uniform integrability is the missing hypothesis that upgrades convergence in probability to \(L^1\)-convergence.

\begin{proposition}\label{proposition-uniform-integrability}
A family \(\mathcal X\subset L^1\) is uniformly integrable if
\[
\lim_{K\to\infty}\sup_{X\in\mathcal X}\mathbb E[|X|1_{\{|X|\gt K\}}]=0.
\]
If \(X_n\to X\) in probability and \(\{X_n\}\) is uniformly integrable, then \(X\in L^1\) and \(X_n\to X\) in \(L^1\).
\end{proposition}

\begin{proof}
For \(K\) sufficiently large the tail expectations are below one, so \(E|X_n|\le K+1\). Choose \(n_j\) with \(P(|X_{n_j}-X|>2^{-j})\le2^{-j}\). The union bound on all indices after \(j\) tends to zero, giving almost sure convergence along this subsequence. Fatou yields \(E|X|\le K+1\). For any event \(A\),
\[
E[|X_n|1_A]\le K P(A)+E[|X_n|1_{\{|X_n|>K\}}].
\]
First choose \(K\) making the tails uniformly small, then choose \(P(A)\) small. The same holds for \(X\) by integrability. Thus uniform absolute continuity follows in the direction needed here.
The family \(\{X_n-X\}\) inherits this property by the triangle inequality. Use tolerance \(\varepsilon/2\) to choose \(\delta\). Choose \(\eta>0\) with \(\eta<\varepsilon/2\). Since \(X_n\to X\) in probability, the event \(A_n=\{|X_n-X|>\eta\}\) has probability below the corresponding \(\delta\), eventually. Hence
\[
\mathbb E|X_n-X|
\le\eta+\mathbb E[|X_n-X|\mathbf1_{A_n}]
<\varepsilon.
\]
\end{proof}

\begin{proposition}[moment criterion]\label{proposition-moment-criterion}
If
\[
\sup_{X\in\mathcal X}\mathbb E|X|^{1+\delta}<\infty
\]
for some \(\delta>0\), then \(\mathcal X\) is uniformly integrable.
\end{proposition}

\begin{proof}
On \(\{|X|>K\}\),
\[
|X|\le K^{-\delta}|X|^{1+\delta}.
\]
Therefore
\[
\sup_{X\in\mathcal X}\mathbb E[|X|\mathbf1_{\{|X|>K\}}]
\le K^{-\delta}
\sup_{X\in\mathcal X}\mathbb E|X|^{1+\delta}
\longrightarrow0.
\]
\end{proof}

\begin{example}[bounded means are not enough]\label{example-bounded-means-are-not-enough}
Let
\[
X_n=n\mathbf1_{A_n},\qquad P(A_n)=1/n.
\]
Then \(\mathbb EX_n=1\) for every \(n\), but
\[
\mathbb E[X_n\mathbf1_{\{X_n>K\}}]=1
\]
whenever \(n>K\). Thus \(\{X_n\}\) is \(L^1\)-bounded but not uniformly integrable. Rare events can carry a fixed amount of expectation.
\end{example}

\begin{workedexample}[The threshold for rare spikes]\label{application-7}
Keep \(P(A_n)=1/n\) and set \(X_n=n^\alpha 1_{A_n}\) with \(\alpha>0\). For fixed \(K\) the tail expectation is \(n^{\alpha-1}1_{\{n>K^{1/\alpha}\}}\). For \(0<\alpha<1\) the largest tail occurs at the first integer above \(K^{1/\alpha}\), and tends to zero as \(K\) increases. At \(\alpha=1\) the supremum stays one, while for \(\alpha>1\) it is infinite. Thus uniform integrability holds exactly below one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-7}
Replace the spike height by \(\sqrt n\). Does convergence hold in mean? In mean square?

\begin{hint}
Compare the first two moments.
\end{hint}

\begin{solution}
The second moments equal one, so the moment criterion gives uniform integrability. The variables converge to zero in probability and their means are \(1/\sqrt n\). Mean-square convergence to zero fails since the second moments stay one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 6.
- Durrett, Probability: Theory and Examples, 5th ed., §4.6, for the uniform integrability criterion in martingale convergence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
