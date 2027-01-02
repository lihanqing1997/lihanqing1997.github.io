---
layout: note-detail
breadcrumb_child_label_en: "6. Cauchy estimates and analyticity"
breadcrumb_child_label_fr: "6. Estimations de Cauchy et analyticité"
breadcrumb_child_label_zh: "6. 柯西估计与解析性"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/cauchy-integral-formula/"
note_next_url: "/notes/complex-analysis/morera-theorem-and-locally-uniform-limits/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Turn a growth bound into a polynomial degree.
{: .note-learning-goal}

### Cauchy estimates

\begin{theorem}\label{theorem-cauchy-estimates}
If \(|f|\le M\) on \(|\zeta-a|=R\), then \(|f^{(n)}(a)|\le n!M/R^n\). This follows directly from the derivative form of Cauchy's integral formula and the length estimate.
\end{theorem}

### Taylor series radius

\begin{corollary}\label{corollary-taylor-series-radius}
If \(f\) is holomorphic on \(D(a,R)\), then its Taylor series at \(a\) converges to \(f\) on every smaller disc. Coefficients are controlled by Cauchy's estimates, and the integral formula identifies the sum.
\end{corollary}

### Liouville from estimates

\begin{example}\label{example-liouville-from-estimates}
If \(f\) is entire and bounded by \(M\), then \(|f'(a)|\le M/R\) for every \(R>0\), hence \(f'(a)=0\). Since \(a\) is arbitrary, \(f\) is constant.
\end{example}

### Derivative bounds

\begin{proposition}\label{proposition-derivative-bounds}
Bounds on a holomorphic function automatically give bounds on all derivatives in smaller discs. This is a major contrast with real differentiable functions, where a function can be small while its derivative is large.
\end{proposition}

### Removable singularity criterion

\begin{corollary}\label{corollary-removable-singularity-criterion}
If \(f\) is holomorphic on a punctured disc and bounded near the puncture, then the singularity is removable. Cauchy's estimates force the negative Laurent coefficients to vanish.
\end{corollary}

### Analytic rigidity

\begin{remark}\label{remark-analytic-rigidity}
Cauchy estimates are the quantitative form of rigidity: holomorphic functions cannot oscillate arbitrarily fast without becoming large nearby.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Derivative estimates

\begin{theorem}[Cauchy estimates]\label{theorem-cauchy-estimates-2}
If \(f\) is
holomorphic on a neighborhood of
\(\overline{D(z_0,R)}\) and
\(M_R=\max_{|z-z_0|=R}|f(z)|\), then
\[
|f^{(n)}(z_0)|\le\frac{n!M_R}{R^n}.
\]
\end{theorem}

\begin{proof}
Apply the derivative form of
Cauchy's formula and the ML estimate:
\[
|f^{(n)}(z_0)|
\le\frac{n!}{2\pi}(2\pi R)\frac{M_R}{R^{n+1}}.
\]
\end{proof}

### Liouville and polynomial growth

\begin{theorem}\label{theorem-liouville-and-polynomial-growth}
If an entire function satisfies
\[
|f(z)|\le C(1+|z|^m)
\]
for some integer \(m\ge0\), then \(f\) is a polynomial of degree at most
\(m\).
\end{theorem}

\begin{proof}
For \(n>m\), Cauchy's estimate
on \(|z|=R\) gives
\[
|f^{(n)}(0)|
\le n!C(1+R^m)R^{-n}\to0
\quad(R\to\infty).
\]
Thus all Taylor coefficients above degree \(m\) vanish. The case \(m=0\) is
Liouville's theorem.
\end{proof}

### Quantitative Taylor remainders

\begin{proposition}\label{proposition-quantitative-taylor-remainders}
If
\(|f|\le M_R\) on \(|\zeta-z_0|=R\), then for \(|z-z_0|=r<R\),
\[
\left|f(z)-\sum_{n=0}^{N}
\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n\right|
\le
\frac{M_R(r/R)^{N+1}}{1-r/R}.
\]
\end{proposition}

\begin{proof}
Set \(q=r/R<1\). By the Taylor expansion on the open disk and Cauchy's estimate \(|a_n|\le M_R/R^n\), the remainder satisfies
\[
\left|\sum_{n=N+1}^\infty a_n(z-z_0)^n\right|
\le M_R\sum_{n=N+1}^\infty q^n
=M_Rq^{N+1}\sum_{j=0}^\infty q^j
=\frac{M_Rq^{N+1}}{1-q}.
\]
The convergent majorant justifies applying the triangle inequality to the infinite tail.
\end{proof}

### Removable singularities from growth

\begin{theorem}\label{theorem-removable-singularities-from-growth}
If \(f\) is holomorphic on
\(0<|z-a|<R\) and bounded near \(a\), then \(f\) extends holomorphically to
\(a\).
\end{theorem}

\begin{proof}
Put
\(g(z)=(z-a)^2f(z)\) for \(z\ne a\) and \(g(a)=0\). Boundedness makes \(g\)
complex differentiable at \(a\) with \(g'(a)=0\), so \(g\) is holomorphic.
Its Taylor series has zero constant and linear terms:
\(g(z)=(z-a)^2h(z)\). Therefore \(f=h\) away from \(a\), giving the extension.
\end{proof}

A sharper criterion is
\(|f(z)|=o(|z-a|^{-1})\), which also forces removability by applying the same
argument to \((z-a)f(z)\) and checking its derivative.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For entire \(f\) with \(|f(z)|\le1+|z|\), Cauchy's bound gives \(|f^{(k)}(0)|\le k!(1+R)/R^k\). For \(k\ge2\) the limit is zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the growth power by \(5/2\).

\begin{hint}
Compare with integer derivative orders.
\end{hint}

\begin{solution}
All derivatives at zero of order at least three vanish as \(R\to\infty\). The Taylor series is a polynomial of degree at most two.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapter 4 on complex integration and the Cauchy formula.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
