---
layout: note-detail
breadcrumb_child_label_en: "2. Picard iteration and contraction"
breadcrumb_child_label_fr: "2. Itération de Picard et contraction"
breadcrumb_child_label_zh: "2. 皮卡迭代与压缩映射"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/initial-value-problems/"
note_next_url: "/notes/differential-equations/maximal-solutions-and-blow-up/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Compute a Picard iterate.
{: .note-learning-goal}

Picard iteration is both a proof of local well-posedness and a constructive
successive-approximation scheme. The contraction is obtained by controlling
the state range and shortening the time interval.

### The Picard operator

Assume on
\[
R=[t_0-a,t_0+a]\times\overline{B(x_0,b)}
\]
that
\[
\|f(t,x)\|\le M,\qquad
\|f(t,x)-f(t,y)\|\le L\|x-y\|.
\]
Assume \(f\) continuous on the rectangle. Choose \(M>0\) and \(0<h\le\min(a,b/M)\) and define
\[
(Tx)(t)=x_0+\int_{t_0}^tf(s,x(s))\,\mathrm{d}s.
\]

\begin{theorem}\label{theorem-the-picard-operator}
If \(Lh<1\), \(T\) is a
contraction on
\[
X=\{x\in C([t_0-h,t_0+h]):\|x-x_0\|_\infty\le b\}.
\]
It has a unique fixed point, and Picard iterates
\(x^{(n+1)}=Tx^{(n)}\) converge uniformly to it.
\end{theorem}

\begin{proof}
First,
\[
\|Tx(t)-x_0\|
\le M|t-t_0|\le Mh\le b,
\]
so \(T(X)\subset X\). Also,
\[
\|Tx-Ty\|_\infty
\le Lh\|x-y\|_\infty.
\]
Banach's fixed-point theorem gives a unique fixed point and geometric
convergence.
\end{proof}

### Factorial error bounds

\begin{proposition}\label{proposition-factorial-error-bounds}
Starting with
\(x^{(0)}(t)=x_0\),
\[
\|x^{(n+1)}(t)-x^{(n)}(t)\|
\le \frac{M L^n|t-t_0|^{n+1}}{(n+1)!}.
\]
Consequently, the Picard sequence converges whenever the iterates stay in the
rectangle, even without imposing \(Lh<1\) for the final interval.
\end{proposition}

\begin{proof}
The first difference is bounded
by \(M|t-t_0|\). If the claim holds at \(n-1\), then
\[
\|x^{(n+1)}(t)-x^{(n)}(t)\|
\le L\int_{\min(t_0,t)}^{\max(t_0,t)}
\frac{ML^{n-1}|s-t_0|^n}{n!}\,\mathrm{d}s,
\]
where taking a norm orders the endpoints even for backward time. Substituting \(r=|s-t_0|\) gives \(\int_0^{|t-t_0|}r^n\,\mathrm{d}r=|t-t_0|^{n+1}/(n+1)\), proving the next bound. The exponential series makes the differences
summable uniformly.
\end{proof}

### Uniqueness without a short interval

\begin{proof}
If \(x,y\) are two solutions
with the same initial value, repeated substitution gives
\[
\|x(t)-y(t)\|
\le\frac{L^n|t-t_0|^n}{n!}
\|x-y\|_\infty.
\]
For fixed \(t\), the factor tends to zero as \(n\to\infty\), proving equality.
Equivalently, Gronwall gives the result immediately.
\end{proof}

### Weighted norms

On a longer interval \([t_0,t_0+T]\), use the Bielecki norm
\[
\|x\|_\alpha
=\sup_{t_0\le t\le t_0+T}
e^{-\alpha(t-t_0)}\|x(t)\|.
\]
Then
\[
\|Tx-Ty\|_\alpha
\le\frac L\alpha\|x-y\|_\alpha.
\]
Choosing \(\alpha>L\) makes \(T\) contractive without shortening \(T\), provided
the operator maps the chosen complete set into itself.

### Picard series for linear systems

\begin{example}\label{example-picard-series-for-linear-systems}
For
\(\dot x=Ax\), \(x(0)=x_0\), Picard iteration yields
\[
x^{(n)}(t)
=\sum_{k=0}^n\frac{t^kA^k}{k!}x_0.
\]
The limit is
\[
x(t)=e^{tA}x_0,
\qquad
e^{tA}=\sum_{k\ge0}\frac{t^kA^k}{k!}.
\]
Thus the matrix exponential emerges directly from successive substitution.
\end{example}

### Beyond Lipschitz contraction

One-sided Lipschitz conditions can give uniqueness even when ordinary
Lipschitz bounds are poor. Osgood's criterion replaces
\(L\|x-y\|\) by a modulus \(\omega(\|x-y\|)\) with
\(\int_{0+}\mathrm{d}s/\omega(s)=\infty\). Compact fixed-point methods give
existence under continuity but cannot by themselves supply uniqueness.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(y'=y\), \(y(0)=1\), start at the constant one. The first two integrations give \(1+t\) and \(1+t+t^2/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What interval length makes the integral map a strict contraction in uniform norm?

\begin{hint}
Compare two integrals on \([0,T]\).
\end{hint}

\begin{solution}
Their difference is bounded by \(T\) times the uniform input difference. Constants attain this factor, so \(T<1\) is required.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Teschl, *Ordinary Differential Equations and Dynamical Systems*, Chapter 2 on initial values, comparison and continuation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
