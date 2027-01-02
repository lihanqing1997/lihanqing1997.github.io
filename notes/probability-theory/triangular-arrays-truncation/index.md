---
layout: note-detail
breadcrumb_child_label_en: "17. Triangular arrays and truncation methods"
breadcrumb_child_label_fr: "17. Tableaux triangulaires et troncature"
breadcrumb_child_label_zh: "17. 三角阵列与截断方法"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/strong-law-of-large-numbers/"
note_next_url: "/notes/probability-theory/central-limit-theorem/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Check the Feller and Lindeberg conditions separately for rare jumps.
{: .note-learning-goal}

A triangular array lets the number and distribution of summands vary with the asymptotic index. This is the correct language for non-identically distributed central limit theorems, rare-event limits, local alternatives, bootstrap weights, and asymptotically negligible remainders. Truncation supplies a common proof architecture: isolate large jumps, center the small part, and identify the limiting characteristic exponent.

### Rows, infinitesimality, and normalization

\begin{definition}\label{definition-rows-infinitesimality-and-normalization}
A triangular array is a collection
\[
\{X_{n,k}:1\le k\le k_n,\ n\ge1\}.
\]
It is *row-wise independent* if \(X_{n,1},\ldots,X_{n,k_n}\) are independent for each fixed \(n\). It is *uniformly asymptotically negligible*, or infinitesimal, if for every \(\varepsilon>0\),
\[
\max_{1\le k\le k_n}P(|X_{n,k}|>\varepsilon)\longrightarrow0.
\]
\end{definition}

Infinitesimality says that no individual summand remains visible at the scale of the row sum. It does not determine the limit: aggregated small Gaussian fluctuations, rare jumps, or both may survive.

\begin{proposition}[Feller condition implies infinitesimality]\label{proposition-feller-condition-implies-infinitesimality}
Suppose \(X_{n,k}\) are centered and square-integrable, and
\[
\max_{k\le k_n}\operatorname{Var}(X_{n,k})\longrightarrow0.
\]
Then the array is infinitesimal.
\end{proposition}

\begin{proof}
Chebyshev's inequality gives
\[
\max_{k\le k_n}P(|X_{n,k}|>\varepsilon)
\le\varepsilon^{-2}\max_{k\le k_n}\operatorname{Var}(X_{n,k})\to0.
\]
\end{proof}

### Lindeberg-Feller convergence

\begin{definition}\label{definition-lindeberg-feller-convergence}
For a centered, row-wise independent array, put
\[
s_n^2=\sum_{k=1}^{k_n}\mathbb EX_{n,k}^2.
\]
The Lindeberg condition at the row scale \(s_n\) is
\[
L_n(\varepsilon)
:=\frac1{s_n^2}\sum_{k=1}^{k_n}
\mathbb E\!\left[X_{n,k}^2
1_{\{|X_{n,k}|>\varepsilon s_n\}}\right]\longrightarrow0
\]
for every \(\varepsilon>0\).
\end{definition}

\begin{theorem}[Lindeberg-Feller]\label{theorem-lindeberg-feller}
Let \(X_{n,k}\) be centered and row-wise independent. If \(s_n^2\to\sigma^2\in(0,\infty)\) and the Lindeberg condition holds, then
\[
\sum_{k=1}^{k_n}X_{n,k}\Rightarrow N(0,\sigma^2).
\]
Conversely, still assuming \(s_n^2\to\sigma^2\in(0,\infty)\), if the row sums converge to \(N(0,\sigma^2)\) and the Feller condition
\[
\max_{k\le k_n}\frac{\operatorname{Var}(X_{n,k})}{s_n^2}\to0
\]
holds, then the Lindeberg condition holds.
\end{theorem}

\begin{proof}[Proof of sufficiency.]
Rescale to \(s_n^2\to1\). Let
\(\varphi_{n,k}(t)=\mathbb Ee^{itX_{n,k}}\). Centering gives
\[
\varphi_{n,k}(t)
=1-\frac{t^2}{2}\mathbb EX_{n,k}^2+r_{n,k}(t).
\]
For every \(\delta>0\), Taylor's formula and
\(|e^{ix}-1-ix+x^2/2|\le \min\{C|x|^2,\,|x|^3/6\}\) imply
\[
\sum_k|r_{n,k}(t)|
\le C t^2\sum_k\mathbb E[X_{n,k}^2
1_{\{|X_{n,k}|>\delta\}}]
+C|t|^3\delta\sum_k\mathbb EX_{n,k}^2.
\]
The first term tends to zero by Lindeberg; after taking \(n\to\infty\), the second can be made arbitrarily small by \(\delta\downarrow0\). Thus
\[
\sum_k r_{n,k}(t)\to0. \tag{1}
\]
Lindeberg also implies the Feller condition because
\[
\mathbb EX_{n,k}^2
\le \delta^2+
\mathbb E[X_{n,k}^2 1_{\{|X_{n,k}|>\delta\}}],
\]
uniformly in \(k\). Hence
\(\max_k|\varphi_{n,k}(t)-1|\to0\). Using
\(\log(1+z)=z+O(|z|^2)\), (1), and
\(\sum_k\mathbb EX_{n,k}^2\to1\),
\[
\log\prod_k\varphi_{n,k}(t)
=-\frac{t^2}{2}\sum_k\mathbb EX_{n,k}^2+o(1)
\longrightarrow-\frac{t^2}{2}.
\]
Row-wise independence makes the product the characteristic function of the row sum. Levy's continuity theorem proves convergence to \(N(0,1)\).
\end{proof}

\begin{proof}
**Necessity.** Fix frequency one. Put \(z_{nk}=E e^{iX_{n,k}}-1\). Centering and the integral Taylor bound \(|e^{ix}-1-ix|\le x^2/2\) give \(|z_{nk}|\le E X_{n,k}^2/2\). Thus their maximum vanishes by Feller and their absolute sum stays bounded. The sum of squares of the moduli tends to zero. Taking logarithms of the modulus of the product and using \(\log|1+z|=\operatorname{Re}z+O(|z|^2)\) gives
\[
\sum_k E[1-\cos X_{n,k}]\to \sigma^2/2
\]
because the limiting characteristic function at one equals \(e^{-\sigma^2/2}\). Subtract from half the total variance. The resulting sum of expectations of \(g(x)=x^2/2-1+\cos x\) tends to zero. Since \(1-\cos x=2\sin^2(x/2)<x^2/2\) off zero, \(g\) is nonnegative and \(g(x)/x^2\) has positive infimum on \(|x|\ge\epsilon\) by continuity and its limit \(1/2\) at infinity. Therefore the aggregate tail second moment vanishes at every positive cutoff. As \(s_n\to\sigma>0\), this also gives the standardized condition.
\end{proof}

### Lyapunov's moment condition

\begin{corollary}[Lyapunov]\label{corollary-lyapunov}
If, for some \(\delta>0\),
\[
\frac1{s_n^{2+\delta}}\sum_{k=1}^{k_n}
\mathbb E|X_{n,k}|^{2+\delta}\longrightarrow0,
\]
then the Lindeberg condition holds and the normalized row sums converge to \(N(0,1)\).
\end{corollary}

\begin{proof}
On
\(\{|X_{n,k}|>\varepsilon s_n\}\),
\[
X_{n,k}^2\le
\frac{|X_{n,k}|^{2+\delta}}{(\varepsilon s_n)^\delta}.
\]
Summing and dividing by \(s_n^2\) gives
\[
L_n(\varepsilon)
\le\varepsilon^{-\delta}s_n^{-(2+\delta)}
\sum_k\mathbb E|X_{n,k}|^{2+\delta}\to0.
\]
\end{proof}

### Truncation and transfer of limits

\begin{lemma}[converging together]\label{lemma-converging-together}
If \(T_n-U_n\to0\) in probability and \(U_n\Rightarrow U\), then \(T_n\Rightarrow U\).
\end{lemma}

\begin{proof}
The pair
\((U_n,T_n-U_n)\Rightarrow(U,0)\) by Slutsky's theorem, and addition is continuous.
\end{proof}

\begin{proposition}[tail deletion]\label{proposition-tail-deletion}
Let
\[
Y_{n,k}=X_{n,k}1_{\{|X_{n,k}|\le a_n\}}.
\]
Either of the conditions
\[
\sum_{k=1}^{k_n}P(|X_{n,k}|>a_n)\to0
\]
or
\[
\sum_{k=1}^{k_n}
\mathbb E[|X_{n,k}|1_{\{|X_{n,k}|>a_n\}}]\to0
\]
implies
\(\sum_k(X_{n,k}-Y_{n,k})\to0\) in probability.
\end{proposition}

\begin{proof}
Under the first condition,
\[
P\!\left(\exists k:X_{n,k}\ne Y_{n,k}\right)
\le\sum_kP(|X_{n,k}|>a_n)\to0.
\]
Under the second, Markov's inequality gives, for every \(\varepsilon>0\),
\[
P\!\left(\sum_k|X_{n,k}-Y_{n,k}|>\varepsilon\right)
\le\varepsilon^{-1}\sum_k
\mathbb E[|X_{n,k}|1_{\{|X_{n,k}|>a_n\}}]\to0.
\]
The converging-together lemma then transfers any weak limit proved for the truncated sum.
\end{proof}

### Infinitesimal arrays need not be Gaussian

\begin{example}[rare jumps]\label{example-rare-jumps}
Let
\(X_{n,1},\ldots,X_{n,n}\) be independent Bernoulli\((\lambda/n)\). The array is infinitesimal because
\[
\max_{k\le n}P(|X_{n,k}|>\tfrac12)=\frac{\lambda}{n}\to0,
\]
but
\[
\sum_{k=1}^nX_{n,k}\Rightarrow\operatorname{Poisson}(\lambda),
\]
not a Gaussian law. Here the Lindeberg condition fails at the unscaled jump size \(1\): rare jumps retain a nonvanishing aggregate intensity.
\end{example}

The general limits of infinitesimal row sums are exactly the infinitely divisible laws. The Gaussian theorem corresponds to the case in which all limiting jump mass disappears; <a href="{{ '/notes/probability-theory/stable-infinitely-divisible-laws/' | relative_url }}">Levy-Khintchine theory</a> records what remains when it does not.

\begin{workedexample}[Invisible individual risks]\label{application-17}
In a row of \(n\) independent entries let each equal \(1\) or \(-1\) with probability \(1/(2n)\) each and zero otherwise. Total variance is one and maximal variance \(1/n\). At cutoff \(1/2\) the Lindeberg sum remains one. Indeed the row transform tends from \([1+(\cos t-1)/n]^n\) to \(e^{\cos t-1}\), which is not Gaussian.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-17}
Replace each entry by an independent fair sign divided by \(\sqrt n\). Which conclusion changes?

\begin{hint}
Compare the magnitudes to a fixed cutoff.
\end{hint}

\begin{solution}
The variances are identical to those in the example, but \(1/\sqrt n<\epsilon\) eventually. Every term in the Lindeberg sum then vanishes. Row independence and unit total variance give the standard normal limit.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 3.
- Billingsley, Probability and Measure, §27, for independent arrays.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
