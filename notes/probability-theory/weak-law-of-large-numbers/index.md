---
layout: note-detail
breadcrumb_child_label_en: "14. Weak law of large numbers"
breadcrumb_child_label_fr: "14. Loi faible des grands nombres"
breadcrumb_child_label_zh: "14. 弱大数定律"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/characteristic-functions/"
note_next_url: "/notes/probability-theory/borel-cantelli-lemma/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Choose between variance control and truncation for a weak law.
{: .note-learning-goal}

The weak law of large numbers identifies the deterministic first-order scale of a sum. For independent observations, random fluctuations are smaller than \(n\), so division by \(n\) exposes the mean. The finite-variance proof is a one-line concentration argument; the integrable case shows why truncation is one of the central techniques of probability.

### Sample averages and empirical frequencies

\begin{definition}\label{definition-sample-averages-and-empirical-frequencies}
For random variables \(X_1,\ldots,X_n\), put
\[
S_n=\sum_{i=1}^nX_i,\qquad \overline X_n=\frac{S_n}{n}.
\]
A weak law of large numbers with center \(a\in\mathbb R\) is the assertion \(\overline X_n\to a\) in probability; equivalently, for every \(\varepsilon>0\),
\[
P(|S_n-na|>\varepsilon n)\longrightarrow0.
\]
\end{definition}

Taking \(X_i=1_{\{Z_i\in A\}}\) turns an average into the empirical frequency \(P_n(A)=n^{-1}\sum_i1_{\{Z_i\in A\}}\). Thus even the scalar weak law already says that repeated relative frequencies estimate probabilities.

\begin{example}[Bernoulli frequencies]\label{example-bernoulli-frequencies}
If \(X_i\) are independent Bernoulli\((p)\) variables, then
\[
P(|\overline X_n-p|>\varepsilon)
\le \frac{p(1-p)}{n\varepsilon^2}.
\]
The estimate gives both convergence and a finite-sample error bound. Hoeffding's inequality later improves the polynomial bound to \(2e^{-2n\varepsilon^2}\), but no exponential inequality is needed for the law itself.
\end{example}

### The variance criterion

\begin{proposition}\label{proposition-the-variance-criterion}
Let \(X_1,X_2,\ldots\) have finite means, and set \(S_n=\sum_{i\le n}X_i\). If
\[
\frac{\mathbb ES_n}{n}\longrightarrow a,
\qquad
\frac{\operatorname{Var}(S_n)}{n^2}\longrightarrow0,
\]
then \(S_n/n\to a\) in probability.
\end{proposition}

\begin{proof}
For fixed \(\varepsilon>0\), eventually \(|\mathbb ES_n/n-a|<\varepsilon/2\). Chebyshev's inequality then gives
\[
P\!\left(\left|\frac{S_n}{n}-a\right|>\varepsilon\right)
\le
P\!\left(|S_n-\mathbb ES_n|>\frac{\varepsilon n}{2}\right)
\le \frac{4\operatorname{Var}(S_n)}{\varepsilon^2n^2}\longrightarrow0.
\]
\end{proof}

\begin{theorem}[Chebyshev weak law]\label{theorem-chebyshev-weak-law}
If \(X_i\) are pairwise independent and identically distributed with
\(\mathbb EX_1=\mu\) and \(\operatorname{Var}(X_1)=\sigma^2<\infty\), then
\[
\overline X_n\longrightarrow\mu\qquad\text{in probability}.
\]
\end{theorem}

\begin{proof}
Pairwise independence is enough because it makes every covariance \(\operatorname{Cov}(X_i,X_j)\), \(i\ne j\), vanish. Consequently,
\[
\mathbb ES_n=n\mu,\qquad
\operatorname{Var}(S_n)=\sum_{i=1}^n\operatorname{Var}(X_i)=n\sigma^2.
\]
The preceding proposition applies since \(\operatorname{Var}(S_n)/n^2=\sigma^2/n\to0\).
\end{proof}

Independence cannot simply be omitted. If \(X_i=Y\) for every \(i\), where \(Y\) is nondegenerate and integrable, then every variable has the same mean and variance but \(\overline X_n=Y\) for all \(n\). What matters is not the marginal distribution alone, but suppression of accumulated covariance.

### Khinchin's integrable weak law

Finite variance is convenient but not necessary. The decisive estimate is obtained by cutting observations at the same order as the sum.

\begin{lemma}\label{lemma-khinchin-s-integrable-weak-law}
If \(\mathbb E|X|<\infty\), then
\[
tP(|X|>t)\longrightarrow0,
\qquad
\frac1t\mathbb E\!\left[X^2 1_{\{|X|\le t\}}\right]\longrightarrow0.
\]
\end{lemma}

\begin{proof}
On \(\{|X|>t\}\), \(t\le |X|\), hence
\[
0\le tP(|X|>t)\le \mathbb E[|X|1_{\{|X|>t\}}]\to0
\]
by dominated convergence. For the second assertion, the integrand
\[
\frac{X^2}{t}1_{\{|X|\le t\}}
\]
converges pointwise to zero and is bounded by \(|X|\). Dominated convergence applies again.
\end{proof}

\begin{theorem}[Khinchin weak law]\label{theorem-khinchin-weak-law}
If \(X_1,X_2,\ldots\) are i.i.d. and \(\mathbb E|X_1|<\infty\), then
\[
\frac1n\sum_{i=1}^nX_i\longrightarrow\mathbb EX_1
\qquad\text{in probability}.
\]
\end{theorem}

\begin{proof}
For each row \(n\), truncate all observations at level \(n\):
\[
Y_{n,i}=X_i1_{\{|X_i|\le n\}},\qquad 1\le i\le n.
\]
The union bound and the first part of the lemma yield
\[
P\bigl((X_1,\ldots,X_n)\ne(Y_{n,1},\ldots,Y_{n,n})\bigr)
\le nP(|X_1|>n)\to0. \tag{1}
\]
Since the \(Y_{n,i}\) are independent within each row,
\[
\operatorname{Var}\!\left(\frac1n\sum_{i=1}^nY_{n,i}\right)
=\frac{\operatorname{Var}(Y_{n,1})}{n}
\le\frac{\mathbb E[X_1^2 1_{\{|X_1|\le n\}}]}{n}\to0. \tag{2}
\]
Chebyshev's inequality therefore gives
\[
\frac1n\sum_{i=1}^n\bigl(Y_{n,i}-\mathbb EY_{n,i}\bigr)\to0
\quad\text{in probability}.
\]
Moreover, \(\mathbb EY_{n,1}\to\mathbb EX_1\) by dominated convergence. Combining this convergence with (1) and (2) proves the result.
\end{proof}

### What the weak law does and does not control

\begin{remark}\label{remark-what-the-weak-law-does-and-does-not}
Convergence in probability controls each sufficiently late average separately:
\[
P(|\overline X_n-\mu|>\varepsilon)\to0.
\]
It does not by itself control the random event that deviations occur infinitely often. That stronger, pathwise question requires summable error probabilities or maximal inequalities and leads to the <a href="{{ '/notes/probability-theory/strong-law-of-large-numbers/' | relative_url }}">strong law</a>.
\end{remark}

\begin{example}[finite mean without finite variance]\label{example-finite-mean-without-finite-variance}
Suppose \(P(X>x)=x^{-\alpha}\) for \(x\ge1\), with \(1<\alpha<2\). Then \(\mathbb EX<\infty\) but \(\mathbb EX^2=\infty\). The Chebyshev proof is unavailable, while Khinchin's truncation proof still gives \(\overline X_n\to\mathbb EX\) in probability. The centered sum fluctuates on scale \(n^{1/\alpha}\) (the sample mean on scale \(n^{1/\alpha-1}\)), not \(\sqrt n\), and their limits belong to stable-law theory.
\end{example}

\begin{workedexample}[Dependence with short memory]\label{application-14}
For independent centered unit-variance \(Z_i\), put \(X_i=Z_i+Z_{i+1}\). The sum has two endpoint coefficients one and \(n-1\) interior coefficients two. Its variance is \(4n-2\), so Chebyshev controls the average despite dependence.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-14}
What if \(X_i=Z_0+Z_i\) for \(i\ge1\)?

\begin{hint}
Separate the common shock before averaging.
\end{hint}

\begin{solution}
The idiosyncratic average has variance \(1/n\) and mean zero, hence vanishes in probability. The full average converges to \(Z_0\), whose variance one excludes an almost surely constant limit. A common component survives every sample size.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 2.
- Kallenberg, Foundations of Modern Probability, 2nd ed., Chapter 4, for convergence of averages.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
