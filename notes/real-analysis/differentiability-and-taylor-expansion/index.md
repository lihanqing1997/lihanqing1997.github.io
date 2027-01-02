---
layout: note-detail
breadcrumb_child_label_en: "15. Differentiability and Taylor expansion"
breadcrumb_child_label_fr: "15. Différentiabilité et développement de Taylor"
breadcrumb_child_label_zh: "15. 可微性与泰勒展开"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/equicontinuity-and-arzela-ascoli/"
note_next_url: "/notes/real-analysis/mean-value-theorems/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Bound a Taylor remainder.
{: .note-learning-goal}

Differentiability is linear approximation at small scales. Taylor's theorem refines this approximation by recording higher-order local information.

### Derivative as best linear approximation

In one dimension, the derivative is the coefficient of the first-order local model.

\begin{definition}\label{definition-derivative-as-best-linear-approximation}
Let \(x\) be an interior point of an interval \(I\). A function \(f:I\to\mathbb R\) is differentiable at \(x\) if there is a number \(A\) such that
\[
f(x+h)=f(x)+Ah+r(h),\qquad \frac{r(h)}{|h|}\longrightarrow0.
\]
The unique coefficient \(A\) is denoted \(f'(x)\). Equivalently,
\[
f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h.
\]
\end{definition}

\begin{proposition}\label{proposition-derivative-as-best-linear-approximation}
If \(f\) is differentiable at \(x\), then \(f(x+h)=f(x)+f'(x)h+o(h)\) as \(h\to0\), and \(f\) is continuous at \(x\).
\end{proposition}

\begin{proof}\label{proof-1}
The definition says \((f(x+h)-f(x))/h=f'(x)+r(h)\) with \(r(h)\to0\). Multiplying by \(h\) gives the expansion. Since \(f(x+h)-f(x)=h(f'(x)+r(h))\to0\), continuity follows.
\end{proof}

### Algebra and chain rules

Differentiability is stable under the usual algebraic operations.

\begin{theorem}\label{theorem-algebra-and-chain-rules}
If \(f,g\) are differentiable at \(x\), then \(f+g\), \(fg\), and \(f/g\) where \(g(x)\ne0\), are differentiable at \(x\). If \(g\) is differentiable at \(x\) and \(f\) is differentiable at \(g(x)\), then \((f\circ g)'(x)=f'(g(x))g'(x)\).
\end{theorem}

\begin{proof}\label{proof-2}
Addition and scalar multiplication follow by adding the first-order expansions. For the product,
\[
\begin{aligned}
f(x+h)g(x+h)-f(x)g(x)
&=f(x)\bigl(g(x+h)-g(x)\bigr)\\
&\quad+g(x)\bigl(f(x+h)-f(x)\bigr)\\
&\quad+\bigl(f(x+h)-f(x)\bigr)\bigl(g(x+h)-g(x)\bigr).
\end{aligned}
\]
The last term is \(o(h)\) because each increment is \(O(h)\), giving \((fg)'=f'g+fg'\). Since \(g(x+h)\to g(x)\ne0\),
\[
\frac{g(x+h)^{-1}-g(x)^{-1}}h
=-\frac{1}{g(x+h)g(x)}\frac{g(x+h)-g(x)}h
\longrightarrow-\frac{g'(x)}{g(x)^2}.
\]
This and the product rule give the quotient rule.

For the chain rule set \(k(h)=g(x+h)-g(x)\). Write
\[
f(g(x)+u)-f(g(x))=f'(g(x))u+u\eta(u),
\]
where \(\eta(u)\to0\), defining \(\eta(0)=0\). Since \(k(h)=g'(x)h+o(h)=O(h)\),
\[
f(g(x+h))-f(g(x))
=f'(g(x))k(h)+k(h)\eta(k(h))
=f'(g(x))g'(x)h+o(h).
\]
\end{proof}

### Taylor theorem with remainder

Higher derivatives give polynomial approximations and quantitative errors.

\begin{theorem}\label{theorem-taylor-theorem-with-remainder}
If \(f\in C^{n+1}\) on an interval containing \(a\) and \(x\), then
\[
f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}
\]
for some \(\xi\) between \(a\) and \(x\).
\end{theorem}

\begin{proof}\label{proof-3}
Assume \(x\ne a\) and let
\[
T_n(t)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(t-a)^k,\qquad
C=\frac{f(x)-T_n(x)}{(x-a)^{n+1}}.
\]
The function \(G(t)=f(t)-T_n(t)-C(t-a)^{n+1}\) satisfies \(G(x)=0\) and
\[
G(a)=G'(a)=\cdots=G^{(n)}(a)=0.
\]
Rolle's theorem applied successively to \(G,G',\ldots,G^{(n)}\) yields \(\xi\) between \(a\) and \(x\) with \(G^{(n+1)}(\xi)=0\). Since
\[
G^{(n+1)}(\xi)=f^{(n+1)}(\xi)-(n+1)!C,
\]
the asserted formula follows.
\end{proof}

\begin{corollary}[quantitative remainder]\label{corollary-quantitative-remainder}
If \(|f^{(n+1)}(t)|\le M\) between \(a\) and \(x\), then
\[
\left|f(x)-\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k\right|
\le\frac{M}{(n+1)!}|x-a|^{n+1}.
\]
For example, taking \(f(x)=e^x\) at \(a=0\) proves convergence of its Taylor polynomials uniformly on every bounded interval.
\end{corollary}

\begin{proof}\label{proof-of-corollary-quantitative-remainder}
Take absolute values in Taylor's remainder and use the derivative bound along the entire segment, including reversed endpoints. The integral of \(M|x-t|^n/n!\) over that segment is \(M|x-a|^{n+1}/(n+1)!\). For the exponential on \([-R,R]\) all derivatives are bounded by \(e^R\), and the resulting uniform bound tends to zero since the ratio of successive bounds is \(R/(n+2)\).
\end{proof}

### Integral remainder

\begin{theorem}\label{theorem-integral-remainder}
If \(f^{(n)}\) is absolutely continuous between \(a\) and \(x\), then
\[
f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k
+\frac1{n!}\int_a^x f^{(n+1)}(t)(x-t)^n\,\mathrm{d}t.
\]
\end{theorem}

\begin{proof}\label{proof-4}
For \(n=0\), this is the fundamental theorem of calculus. If it holds for \(n-1\), integrate the last term by parts:
\[
\frac1{(n-1)!}\int_a^x f^{(n)}(t)(x-t)^{n-1}\,\mathrm{d}t
=\frac{f^{(n)}(a)}{n!}(x-a)^n
+\frac1{n!}\int_a^x f^{(n+1)}(t)(x-t)^n\,\mathrm{d}t.
\]
Induction proves the formula. Unlike the Lagrange form, this remainder also works naturally with weak integrability assumptions.
\end{proof}

### Peano form

The Peano remainder is often cleaner for asymptotics.

\begin{theorem}\label{theorem-peano-form}
If \(f\) has \(n\) derivatives near \(a\) and \(f^{(n)}\) is continuous at \(a\), then
\[
f(a+h)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k+o(h^n).
\]
\end{theorem}

\begin{proof}\label{proof-5}
Subtract the Taylor polynomial and write the remainder as \(R_n(h)\). Repeated Cauchy mean-value arguments give, for \(h\ne0\), a point \(\xi_h\) between \(a\) and \(a+h\) such that
\[
\frac{R_n(h)}{h^n}
=\frac{f^{(n)}(\xi_h)-f^{(n)}(a)}{n!}.
\]
Since \(\xi_h\to a\) and \(f^{(n)}\) is continuous at \(a\), the right side tends to zero.
\end{proof}

### Quadratic expansions in statistical asymptotics

The first derivative gives the local linear response; the second derivative controls local curvature and identifiability.

\begin{remark}\label{remark-quadratic-expansions-in-statistical-asymptotics}
If \(M_n'(\widehat\theta_n)=0\), expansion around \(\theta_0\) gives
\[
0=M_n'(\theta_0)+M_n''(\theta_0)(\widehat\theta_n-\theta_0)
+o\bigl(|\widehat\theta_n-\theta_0|\bigr).
\]
After proving that \(M_n''(\theta_0)\) stays away from zero and controlling the remainder uniformly, this identity turns a limit theorem for the score \(M_n'(\theta_0)\) into one for the estimator. The multivariate and stochastic versions are developed in <a href="{{ '/notes/statistical-inference/m-estimators-z-estimators/' | relative_url }}">Statistical inference</a>.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Approximating \(e^{0.1}\) by \(1+0.1\) incurs error at most \(e^{0.1}(0.1)^2/2\) by the second derivative bound.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Add the quadratic term. Bound the error.

\begin{hint}
Use the third derivative.
\end{hint}

\begin{solution}
The next remainder is at most \(e^{0.1}(0.1)^3/6<0.000185\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rudin, *Principles of Mathematical Analysis*, 3rd ed., Chapter 5 on differentiation and the mean value theorem.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
