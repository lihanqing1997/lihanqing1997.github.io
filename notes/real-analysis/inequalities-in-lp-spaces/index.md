---
layout: note-detail
breadcrumb_child_label_en: "41. Inequalities in L^p spaces"
breadcrumb_child_label_fr: "41. Inégalités dans les espaces L^p"
breadcrumb_child_label_zh: "41. L^p 空间中的不等式"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/lp-spaces/"
note_next_url: "/notes/real-analysis/lp-duality-and-weak-convergence/"
note_kind: chapter
note_chapter: 41
---
{% capture lesson %}

**Learning goal.** Identify equality in Hölder's inequality.
{: .note-learning-goal}

Inequalities are the working estimates of analysis. In \(L^p\) spaces they control products, averages, convolutions, interpolation, and tail probabilities.

### Jensen inequality

Convexity moves through integration.

\begin{theorem}\label{theorem-jensen-inequality}
If \(\mu\) is a probability measure, \(\phi\) is convex, and \(f,\phi(f)\in L^1\), then \(\phi(\int f\,\mathrm{d}\mu)\le\int\phi(f)\,\mathrm{d}\mu\).
\end{theorem}

\begin{proof}\label{proof-1}
For any point \(x_0\) in the interior of the domain of \(\phi\), convexity gives a supporting affine function \(\ell\) with \(\ell\le\phi\) and \(\ell(x_0)=\phi(x_0)\). Apply this with \(x_0=\int f\). Then \(\phi(x_0)=\ell(\int f)=\int \ell(f)\le\int\phi(f)\).
\end{proof}

### Hölder and generalized Hölder {#hlder-and-generalized-hlder}

Products are integrable when reciprocal exponents add to one.

\begin{theorem}\label{theorem-holder-and-generalized-holder-hlder-and-generalized-hlder}
If \(p_i\in[1,\infty]\) and \(\sum_i1/p_i=1\), then \(\|\prod_i f_i\|_1\le\prod_i\|f_i\|_{p_i}\).
\end{theorem}

\begin{proof}\label{proof-2}
The two-factor case is Hölder. The finite-factor case follows by induction: combine the first \(n-1\) factors into one function with exponent \(r\) satisfying \(1/r=\sum_{i\lt n}1/p_i\), then apply the two-factor inequality to that product and \(f_n\).
\end{proof}

### Interpolation

Intermediate norms are controlled by endpoint norms.

\begin{theorem}\label{theorem-interpolation}
If \(1\le p\lt r\lt q\le\infty\) and \(1/r=\theta/p+(1-\theta)/q\), then \(\|f\|_r\le\|f\|_p^\theta\|f\|_q^{1-\theta}\).
\end{theorem}

\begin{proof}\label{proof-3}
For \(q\lt \infty\), write \(|f|^r=|f|^{\theta r}|f|^{(1-\theta)r}\) and apply Hölder with exponents \(p/(\theta r)\) and \(q/((1-\theta)r)\). The \(q=\infty\) case follows directly from \(\int |f|^r\le\|f\|_\infty^{r-p}\int|f|^p\).
\end{proof}

### Young convolution inequality

Convolution smooths while obeying norm bounds.

\begin{theorem}[Young convolution inequality]\label{theorem-young-convolution-inequality}
On \(\mathbb R^d\), if \(1\le p,q,r\le\infty\) and
\[
1+\frac1r=\frac1p+\frac1q,
\]
then
\[
\|f*g\|_r\le\|f\|_p\|g\|_q.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Use absolute values. For finite \(r\) the exponent relation gives \(r\ge p,q\). Factor the integrand as \((|f(x-y)|^p|g(y)|^q)^{1/r}|f(x-y)|^{1-p/r}|g(y)|^{1-q/r}\). The Hölder reciprocal exponents \(1/r,1/p-1/r,1/q-1/r\) sum to one, with zero entries omitted. Raise the bound to power \(r\) to get at most \(\|f\|_p^{r-p}\|g\|_q^{r-q}\int |f(x-y)|^p|g(y)|^q\,dy\). Integrate in \(x\) and apply Tonelli and translation invariance. The remaining double integral equals \(\|f\|_p^p\|g\|_q^q\). Take the root. For \(r=\infty\) the exponents \(p,q\) are conjugate and ordinary Hölder at each \(x\) gives the result, including \(1,\infty\).
\end{proof}

\begin{theorem}[Minkowski integral inequality]\label{theorem-minkowski-integral-inequality}
For \(1\le p<\infty\),
\[
\left(
\int_X\left|\int_YF(x,y)\,\mathrm{d}\nu(y)\right|^p\mathrm{d}\mu(x)
\right)^{1/p}
\le
\int_Y\left(\int_X|F(x,y)|^p\,\mathrm{d}\mu(x)\right)^{1/p}\mathrm{d}\nu(y),
\]
whenever the right side is finite.
\end{theorem}

\begin{proof}\label{proof-5}
For simple \(F\) in the \(y\)-variable, this is repeated Minkowski inequality in \(L^p(X)\). Approximate a general integrable \(F\) by such simple functions and use monotone convergence for nonnegative majorants, or Bochner integration in the Banach space \(L^p(X)\). The inequality is precisely the norm bound
\[
\left\|\int_YF(\cdot,y)\,\mathrm{d}\nu(y)\right\|_{L^p(X)}
\le\int_Y\|F(\cdot,y)\|_{L^p(X)}\,\mathrm{d}\nu(y).
\]
\end{proof}

### Markov and Chebyshev inequalities

Integral bounds imply tail bounds.

\begin{proposition}\label{proposition-markov-and-chebyshev-inequalities}
If \(f\ge0\), then \(\mu(f>\lambda)\le\lambda^{-1}\int f\,\mathrm{d}\mu\). More generally, \(\mu(|X|>\lambda)\le\lambda^{-p}\|X\|_p^p\).
\end{proposition}

\begin{proof}\label{proof-6}
On the set \(\{f>\lambda\}\), one has \(f\ge\lambda\mathbf 1_{\{f>\lambda\}}\). Integrating gives Markov's inequality. Apply it to \(f=|X|^p\) for the \(L^p\) form.
\end{proof}

\begin{corollary}[Chebyshev and moment tails]\label{corollary-chebyshev-and-moment-tails}
For a random variable \(X\) with finite variance,
\[
\mathbb P(|X-\mathbb EX|\ge t)\le\frac{\operatorname{Var}(X)}{t^2}.
\]
More generally, any finite \(p\)-th moment gives
\[
\mathbb P(|X|\ge t)\le t^{-p}\mathbb E|X|^p.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-chebyshev-and-moment-tails}
For \(t,p>0\) the pointwise inequality \(t^p1\{|X|\ge t\}\le |X|^p\) integrates to the second assertion. Apply it to \(X-EX\) with \(p=2\) to obtain the first, since the centered second moment is the variance.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(f=x\) on \([0,1]\), \(g=x^2\) makes \(|f|^3=|g|^{3/2}\), giving equality at conjugate exponents 3 and \(3/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Verify using the two norms.

\begin{hint}
Integrate the same power twice.
\end{hint}

\begin{solution}
The norms are \(4^{-1/3}\) and \(4^{-2/3}\). Their product is \(1/4=\int_0^1x^3\,\mathrm dx\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 6 on integrability, inequalities and duality.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
