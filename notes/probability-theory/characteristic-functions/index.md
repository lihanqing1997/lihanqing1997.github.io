---
layout: note-detail
breadcrumb_child_label_en: "13. Characteristic functions"
breadcrumb_child_label_fr: "13. Fonctions caractéristiques"
breadcrumb_child_label_zh: "13. 特征函数"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/weak-convergence-tightness/"
note_next_url: "/notes/probability-theory/weak-law-of-large-numbers/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Recover tightness from a characteristic function and detect escape of mass at the origin of frequency space.
{: .note-learning-goal}

Characteristic functions convert convolution and weak convergence into pointwise analytic statements. They are the main Fourier tool of classical limit theory.

### Fourier transform of a law

The characteristic function is always defined and always bounded.

\begin{definition}\label{definition-fourier-transform-of-a-law}
For a real random variable \(X\), its characteristic function is
\[
\varphi_X(t)=\mathbb E e^{itX},\qquad t\in\mathbb R.
\]
For \(X\in\mathbb R^d\), use \(\varphi_X(t)=\mathbb E e^{i\langle t,X\rangle}\).
\end{definition}

\begin{proposition}\label{proposition-fourier-transform-of-a-law}
Every characteristic function satisfies
\[
\varphi_X(0)=1,\qquad
|\varphi_X(t)|\le1,\qquad
\varphi_X(-t)=\overline{\varphi_X(t)},
\]
and is uniformly continuous. It is positive definite:
\[
\sum_{j,k=1}^nc_j\overline{c_k}\,
\varphi_X(t_j-t_k)\ge0.
\]
\end{proposition}

\begin{proof}
At zero the integrand equals one. Its modulus is always one, so the triangle inequality bounds the modulus of its expectation by one. Replacing \(t\) by \(-t\) conjugates the integrand, and conjugation commutes with integration of a bounded complex variable. Uniform continuity follows from
\[
\sup_t|\varphi_X(t+h)-\varphi_X(t)|
\le\mathbb E|e^{ihX}-1|\longrightarrow0
\]
by dominated convergence. Finally,
\[
\sum_{j,k}c_j\overline{c_k}\varphi_X(t_j-t_k)
=\mathbb E\left|\sum_jc_je^{it_jX}\right|^2\ge0.
\]
\end{proof}

### Uniqueness and Levy continuity

A law is determined by its characteristic function, and pointwise convergence at a continuous limit identifies weak convergence.

\begin{theorem}\label{theorem-uniqueness-and-levy-continuity}
If \(\varphi_X=\varphi_Y\), then \(X\stackrel d=Y\). If \(\varphi_n(t)\to\varphi(t)\) pointwise and \(\varphi\) is continuous at \(0\), then \(\varphi\) is the characteristic function of a probability law \(\mu\), and the corresponding laws \(\mu_n\Rightarrow\mu\).
\end{theorem}

\begin{proof}
Let \(\gamma_\varepsilon\) be \(N(0,\varepsilon)\). If \(\varphi_\mu=\varphi_\nu\), then
\[
\widehat{\mu*\gamma_\varepsilon}
=\varphi_\mu(t)e^{-\varepsilon t^2/2}
=\varphi_\nu(t)e^{-\varepsilon t^2/2}
=\widehat{\nu*\gamma_\varepsilon}.
\]
The product is integrable, so Fourier inversion gives equal smooth densities. As \(\varepsilon\downarrow0\), Gaussian convolution converges weakly to the original measure, proving \(\mu=\nu\).

For continuity, average \(1-\operatorname{Re}\varphi_n(t)\) over \([-h,h]\). Fubini for the bounded integrand gives
\[
\int [1-\sin(hx)/(hx)]\,\mu_n(\mathrm{d}x)
\ge\tfrac12\mu_n(|x|>2/h),
\]
with the quotient one at zero. For fixed \(h\), dominated convergence gives the corresponding average of \(1-\operatorname{Re}\varphi\), arbitrarily small for small \(h\) by continuity at zero and \(\varphi(0)=1\). This controls all sufficiently late tails. Enlarge the radius for the finitely many earlier laws to obtain tightness. Every subsequence therefore has a weakly convergent further subsequence. Weak convergence passes characteristic functions to the limit, so every subsequential law has characteristic function \(\varphi\). Uniqueness makes all subsequential limits equal, proving full weak convergence. The limit is automatically a characteristic function.
\end{proof}

### Sums and moments

Independence changes sums into products.

\begin{proposition}\label{proposition-sums-and-moments}
If \(X\) and \(Y\) are independent, then \(\varphi_{X+Y}(t)=\varphi_X(t)\varphi_Y(t)\). If \(\mathbb E|X|^k\lt\infty\), then \(\varphi_X\) has derivatives up to order \(k\) at zero with \(\varphi_X^{(k)}(0)=i^k\mathbb E X^k\).
\end{proposition}

\begin{proof}
Independence gives
\[
\mathbb E[e^{itX}e^{itY}]
=\mathbb Ee^{itX}\,\mathbb Ee^{itY}.
\]
For derivatives,
\[
\frac{\mathrm{d}^j}{\mathrm{d}t^j}e^{itX}
=(iX)^je^{itX},
\]
whose absolute value is bounded by \(|X|^j\le1+|X|^k\) for \(j\le k\). Dominated differentiation yields the formula.
\end{proof}

\begin{proposition}[second-order expansion]\label{proposition-second-order-expansion}
If \(\mathbb EX=0\) and \(\mathbb EX^2=\sigma^2<\infty\), then
\[
\varphi_X(t)=1-\frac{\sigma^2t^2}{2}+o(t^2)
\qquad(t\to0).
\]
\end{proposition}

\begin{proof}
Use
\[
e^{iu}=1+iu-\frac{u^2}{2}+u^2r(u),
\qquad r(u)\to0.
\]
After substituting \(u=tX\), the remainder divided by \(t^2\) is \(X^2r(tX)\). A bounded version of \(r\) and dominated convergence with \(X^2\) show its expectation tends to zero.
\end{proof}

\begin{example}[Canonical characteristic functions]\label{example-canonical-characteristic-functions}
\[
\begin{array}{c|c}
\text{law}&\varphi(t)\\ \hline
N(\mu,\sigma^2)&\exp(i\mu t-\sigma^2t^2/2)\\
\operatorname{Poisson}(\lambda)&\exp(\lambda(e^{it}-1))\\
\operatorname{Bernoulli}(p)&1-p+pe^{it}\\
\operatorname{Cauchy}(0,\gamma)&e^{-\gamma|t|}
\end{array}
\]
The Cauchy characteristic function is not differentiable at \(0\), matching the failure of its first absolute moment.
\end{example}

\begin{remark}\label{remark-sums-and-moments}
Characteristic functions are especially robust for triangular arrays because no densities or smoothness of distributions are required.
\end{remark}

\begin{workedexample}[A discontinuous limit]\label{application-13}
For \(X_n\sim N(0,n)\), the transform \(e^{-nt^2/2}\) tends to zero for every nonzero frequency but stays one at zero. This discontinuity excludes weak convergence to any probability law.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-13}
If independent fair signs are averaged with weights \(2^{-k}\), find the law of their infinite weighted sum.

\begin{hint}
Iterate the double-angle identity for sine.
\end{hint}

\begin{solution}
Absolute convergence follows from the geometric series. Independence gives the finite transform \(\prod_{k=1}^n\cos(t/2^k)=\sin t/[2^n\sin(t/2^n)]\) wherever the quotient is defined. Bounded convergence and \(\sin u/u\to1\) give \(\sin t/t\), extended by one at zero. Integrating \(e^{itx}/2\) on \([-1,1]\) yields this transform, so uniqueness gives the uniform law.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 3.
- Billingsley, Probability and Measure, §26, for inversion and continuity.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
