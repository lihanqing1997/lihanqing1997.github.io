---
layout: note-detail
breadcrumb_child_label_en: "18. Central limit theorems"
breadcrumb_child_label_fr: "18. Théorèmes centraux limites"
breadcrumb_child_label_zh: "18. 中心极限定理"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/triangular-arrays-truncation/"
note_next_url: "/notes/probability-theory/berry-esseen-rates/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Normalize a sum and recognize when a nonlinear transformation changes the fluctuation scale.
{: .note-learning-goal}

Central limit theorems describe the second-order behavior left after a law of large numbers removes deterministic drift. Finite variance selects the scale \(\sqrt n\); asymptotic negligibility makes the quadratic part of the characteristic exponent universal, and the resulting limit is Gaussian.

### Centering and fluctuation scale

\begin{definition}\label{definition-centering-and-fluctuation-scale}
For i.i.d. variables with
\(\mathbb EX_1=\mu\) and
\(0<\operatorname{Var}(X_1)=\sigma^2<\infty\), define
\[
Z_n=\frac{S_n-n\mu}{\sigma\sqrt n}
=\frac{\sqrt n(\overline X_n-\mu)}{\sigma}.
\]
The law of large numbers says \(\overline X_n-\mu=o_P(1)\); a central limit theorem identifies the nondegenerate limit of the magnified error \(\sqrt n(\overline X_n-\mu)\).
\end{definition}

\begin{lemma}[second-order characteristic expansion]\label{lemma-second-order-characteristic-expansion}
If \(\mathbb EX=0\) and \(\mathbb EX^2=\sigma^2<\infty\), then, as \(t\to0\),
\[
\varphi_X(t)=\mathbb Ee^{itX}
=1-\frac{\sigma^2t^2}{2}+o(t^2).
\]
\end{lemma}

\begin{proof}
Write
\[
\frac{e^{itX}-1-itX}{t^2}
=X^2\,\frac{e^{iu}-1-iu}{u^2}\bigg|_{u=tX}.
\]
The scalar factor tends to \(-1/2\) as \(u\to0\) and is bounded in absolute value by a universal constant, since
\(|e^{iu}-1-iu|\le u^2/2\). Dominated convergence, with dominating variable \(X^2/2\), gives
\[
\frac{\varphi_X(t)-1-it\mathbb EX}{t^2}\to-\frac12\mathbb EX^2.
\]
Centering removes the linear term.
\end{proof}

### The classical central limit theorem

\begin{theorem}[Lindeberg-Levy]\label{theorem-lindeberg-levy}
If \(X_1,X_2,\ldots\) are i.i.d. with mean \(\mu\) and variance
\(0<\sigma^2<\infty\), then
\[
\frac{S_n-n\mu}{\sigma\sqrt n}\Rightarrow N(0,1).
\]
\end{theorem}

\begin{proof}
Standardize so that \(\mu=0\) and \(\sigma^2=1\), and let \(\varphi\) be the characteristic function of \(X_1\). The lemma gives
\[
\varphi(t/\sqrt n)
=1-\frac{t^2}{2n}+o(n^{-1}).
\]
Independence yields
\[
\mathbb E e^{itS_n/\sqrt n}
=\varphi(t/\sqrt n)^n.
\]
Since \(n\log(1+u_n)=nu_n+o(1)\) whenever
\(u_n=O(n^{-1})\),
\[
n\log\varphi(t/\sqrt n)\longrightarrow-\frac{t^2}{2}.
\]
Thus the characteristic functions converge pointwise to
\(e^{-t^2/2}\), which is continuous at zero and is the characteristic function of \(N(0,1)\). Levy's continuity theorem completes the proof.
\end{proof}

\begin{example}[de Moivre-Laplace]\label{example-de-moivre-laplace}
If
\(B_n\sim\operatorname{Binomial}(n,p)\), then
\[
\frac{B_n-np}{\sqrt{np(1-p)}}\Rightarrow N(0,1).
\]
Consequently, for fixed \(a<b\),
\[
P\!\left(
a\le\frac{B_n-np}{\sqrt{np(1-p)}}\le b
\right)\to\Phi(b)-\Phi(a).
\]
A continuity correction improves finite-\(n\) approximation because the binomial law is supported on a lattice.
\end{example}

### Non-identical summands

\begin{theorem}[Lindeberg-Feller, normalized form]\label{theorem-lindeberg-feller-normalized-form}
Let \(X_{n,k}\) be centered and row-wise independent, with
\[
\sum_{k=1}^{k_n}\operatorname{Var}(X_{n,k})\to1.
\]
If, for every \(\varepsilon>0\),
\[
\sum_{k=1}^{k_n}
\mathbb E[X_{n,k}^2 1_{\{|X_{n,k}|>\varepsilon\}}]\to0,
\]
then \(\sum_kX_{n,k}\Rightarrow N(0,1)\).
\end{theorem}

\begin{proof}
Use Chapter 17 with \(s_n^2\to1\). Eventually \(s_n\ge1/2\), so its standardized Lindeberg sum is bounded by four times the displayed sum at cutoff \(\varepsilon/2\). This tends to zero for every positive cutoff. Row independence and centering are unchanged, so the conclusion follows with limiting variance one.
\end{proof}

The detailed characteristic-function proof and the converse under Feller's condition are given on the preceding <a href="{{ '/notes/probability-theory/triangular-arrays-truncation/' | relative_url }}">triangular-array page</a>. The condition says that asymptotically none of the total variance is carried by jumps visible at the scale of the whole sum.

\begin{corollary}[Lyapunov CLT]\label{corollary-lyapunov-clt}
Let \(X_1,X_2,\ldots\) be independent and centered, put
\(s_n^2=\sum_{i=1}^n\mathbb EX_i^2\), and assume \(s_n\to\infty\). If for some \(\delta>0\),
\[
\frac1{s_n^{2+\delta}}\sum_{i=1}^n
\mathbb E|X_i|^{2+\delta}\to0,
\]
then \(S_n/s_n\Rightarrow N(0,1)\).
\end{corollary}

\begin{proof}
Apply the normalized theorem to \(X_{n,i}=X_i/s_n\), whose variances sum to one. On \(|X_{n,i}|>\epsilon\), its square is at most \(\epsilon^{-\delta}|X_{n,i}|^{2+\delta}\). Sum expectations to bound the Lindeberg expression by \(\epsilon^{-\delta}\) times the assumed vanishing ratio.
\end{proof}

### Multivariate Gaussian limits

\begin{theorem}[Cramer-Wold device]\label{theorem-cramer-wold-device}
Random vectors \(Y_n,Y\in\mathbb R^d\) satisfy \(Y_n\Rightarrow Y\) if and only if
\[
t^\top Y_n\Rightarrow t^\top Y
\qquad\text{for every }t\in\mathbb R^d.
\]
\end{theorem}

\begin{proof}
The forward implication follows from the continuous mapping theorem. Conversely,
\[
\varphi_{Y_n}(t)=\mathbb Ee^{it^\top Y_n}
\longrightarrow\mathbb Ee^{it^\top Y}
=\varphi_Y(t)
\]
for each \(t\). Multivariate Levy continuity gives \(Y_n\Rightarrow Y\).
\end{proof}

\begin{theorem}[multivariate i.i.d. CLT]\label{theorem-multivariate-i-i-d-clt}
If \(X_i\in\mathbb R^d\) are i.i.d., \(\mathbb E\|X_1\|^2<\infty\),
\(\mathbb EX_1=\mu\), and
\(\operatorname{Cov}(X_1)=\Sigma\), then
\[
\sqrt n(\overline X_n-\mu)\Rightarrow N_d(0,\Sigma).
\]
The covariance matrix may be singular.
\end{theorem}

\begin{proof}
For each \(t\in\mathbb R^d\), the scalar variables
\(t^\top(X_i-\mu)\) are i.i.d., centered, and have variance
\(t^\top\Sigma t\). The scalar CLT gives
\[
t^\top\sqrt n(\overline X_n-\mu)
\Rightarrow N(0,t^\top\Sigma t).
\]
These are exactly the one-dimensional projections of
\(N_d(0,\Sigma)\); apply Cramer-Wold.
\end{proof}

### Studentization and smooth transformations

\begin{corollary}[Studentized mean]\label{corollary-studentized-mean}
Under the scalar i.i.d. assumptions, let
\[
\widehat\sigma_n^2=\frac1n\sum_{i=1}^n(X_i-\overline X_n)^2.
\]
Then
\[
\frac{\sqrt n(\overline X_n-\mu)}{\widehat\sigma_n}
\Rightarrow N(0,1).
\]
\end{corollary}

\begin{proof}
The strong law applied to \(X_i\) and \(X_i^2\) gives
\[
\widehat\sigma_n^2
=\frac1n\sum_iX_i^2-\overline X_n^2\to
\mathbb EX_1^2-\mu^2=\sigma^2
\]
almost surely. Hence \(\sigma/\widehat\sigma_n\to1\) in probability, and Slutsky's theorem combines this with the CLT.
\end{proof}

\begin{proposition}[delta method]\label{proposition-delta-method}
If
\(\sqrt n(T_n-\theta)\Rightarrow Z\) in \(\mathbb R^d\) and
\(g:\mathbb R^d\to\mathbb R^m\) is differentiable at \(\theta\), then
\[
\sqrt n\{g(T_n)-g(\theta)\}
\Rightarrow Dg(\theta)Z.
\]
\end{proposition}

\begin{proof}
Differentiability gives
\[
g(\theta+h)-g(\theta)=Dg(\theta)h+r(h),
\qquad
\frac{\|r(h)\|}{\|h\|}\to0.
\]
Tightness of \(\sqrt n(T_n-\theta)\) implies \(T_n-\theta=O_P(n^{-1/2})\), so
\(\sqrt n\,r(T_n-\theta)=o_P(1)\). The conclusion follows from Slutsky's theorem.
\end{proof}

The delta method is developed further in <a href="{{ '/notes/statistical-inference/asymptotic-tools/' | relative_url }}">the asymptotic tools for statistical inference</a>, including higher-order cases where \(Dg(\theta)=0\).

### Boundaries of Gaussian approximation

\begin{remark}\label{remark-boundaries-of-gaussian-approximation}
A CLT is a statement about fixed, standardized distributional regions. It does not automatically approximate probabilities far into a moving tail, nor does it provide a convergence rate. Berry-Esseen bounds address rates under a third moment, while moderate- and large-deviation theory governs tail regions.
\end{remark}

\begin{example}[infinite variance]\label{example-infinite-variance}
If \(X_i\) have regularly varying tails with index \(\alpha\in(0,2)\), the normalization \(\sqrt n\) is generally wrong. Under suitable balance conditions,
\[
\frac{S_n-b_n}{a_n}\Rightarrow Z_\alpha,
\qquad a_n\asymp n^{1/\alpha}L(n),
\]
where \(Z_\alpha\) is an \(\alpha\)-stable law. Gaussian universality is therefore a finite-variance phenomenon, not a universal law for every sum.
\end{example}

\begin{workedexample}[A derivative that vanishes]\label{application-18}
For a centered sample of unit variance with i.i.d. observations, \(\sqrt n\bar X_n\Rightarrow Z\sim N(0,1)\). Squaring gives \(n\bar X_n^2\Rightarrow Z^2\), a chi-square law with one degree of freedom. The ordinary first-order delta method gives only zero at the smaller scale.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-18}
Find the limit of \(n(\cos\bar X_n-1)\) in this setting.

\begin{hint}
Divide the cosine difference by the square.
\end{hint}

\begin{solution}
Define \(h(x)=(\cos x-1)/x^2\) off zero and \(h(0)=-1/2\). Taylor expansion makes it continuous. The weak law gives \(h(\bar X_n)\to-1/2\) in probability, so Slutsky applied to \(n\bar X_n^2h(\bar X_n)\) gives \(-Z^2/2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 3.
- van der Vaart, Asymptotic Statistics, Chapters 2–3, for asymptotic normality and the delta method.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
