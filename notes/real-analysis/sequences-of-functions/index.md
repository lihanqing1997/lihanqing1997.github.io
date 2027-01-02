---
layout: note-detail
breadcrumb_child_label_en: "13. Sequences of functions and uniform convergence"
breadcrumb_child_label_fr: "13. Suites de fonctions et convergence uniforme"
breadcrumb_child_label_zh: "13. 函数列与一致收敛"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/semicontinuity-and-extreme-values/"
note_next_url: "/notes/real-analysis/equicontinuity-and-arzela-ascoli/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Separate pointwise and uniform convergence.
{: .note-learning-goal}

Function sequences require tracking both the input variable and the sequence index. The central distinction is whether convergence is pointwise or uniform.

### Pointwise and uniform convergence

Pointwise convergence fixes the input first; uniform convergence controls all inputs at once.

\begin{definition}\label{definition-pointwise-and-uniform-convergence}
For maps \(f_n:X\to(Y,d)\),
\[
\begin{aligned}
f_n\to f\text{ pointwise}
&\quad\Longleftrightarrow\quad
\forall x\ \forall\varepsilon>0\ \exists N=N(x,\varepsilon)\
\forall n\ge N:\ d(f_n(x),f(x))<\varepsilon,\\
f_n\to f\text{ uniformly}
&\quad\Longleftrightarrow\quad
\forall\varepsilon>0\ \exists N=N(\varepsilon)\
\forall n\ge N\ \forall x:\ d(f_n(x),f(x))<\varepsilon.
\end{aligned}
\]
When the supremum is defined, uniform convergence is equivalent to \(\sup_{x\in X}d(f_n(x),f(x))\to0\).
\end{definition}

\begin{proposition}\label{proposition-pointwise-and-uniform-convergence}
Uniform convergence implies pointwise convergence, but the converse need not hold.
\end{proposition}

\begin{proof}
Uniform convergence immediately bounds each fixed \(x\). For the converse, \(f_n(x)=x^n\) on \([0,1]\) converges pointwise to \(0\) on \([0,1)\) and \(1\) at \(1\), so the limit is not continuous despite all \(f_n\) being continuous; uniform convergence of continuous functions would preserve continuity.
\end{proof}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### Uniform Cauchy criterion

Uniform convergence can be tested without knowing the limit when the target is complete.

\begin{theorem}\label{theorem-uniform-cauchy-criterion}
If \(Y\) is complete, then \(f_n:X\to Y\) converges uniformly if and only if for every \(\varepsilon>0\) there is \(N\) such that \(m,n\ge N\Rightarrow \sup_x d(f_m(x),f_n(x))\lt \varepsilon\).
\end{theorem}

\begin{proof}
Uniform convergence implies the uniform Cauchy estimate by the triangle inequality. Conversely, for each \(x\), \(f_n(x)\) is Cauchy in \(Y\), so define \(f(x)=\lim_n f_n(x)\). Letting \(m\to\infty\) in the uniform Cauchy inequality gives \(\sup_x d(f_n(x),f(x))\le\varepsilon\) for large \(n\).
\end{proof}

\begin{corollary}\label{corollary-uniform-cauchy-criterion}
If \(Y\) is Banach, then the space \(C_b(X;Y)\) of bounded continuous maps, equipped with
\[
\|f\|_\infty=\sup_{x\in X}\|f(x)\|_Y,
\]
is Banach.
\end{corollary}

\begin{proof}
A sup-norm Cauchy sequence is uniformly Cauchy, hence converges uniformly to a \(Y\)-valued function by completeness of \(Y\). The uniform limit theorem makes the limit continuous, and a uniform limit of bounded maps is bounded.
\end{proof}

### Uniform convergence of series of functions

\begin{theorem}[Weierstrass \(M\)-test]\label{theorem-weierstrass-m-test}
If \(|f_n(x)|\le M_n\) for every \(x\in X\) and \(\sum_nM_n<\infty\), then \(\sum_nf_n\) converges uniformly and absolutely.
\end{theorem}

\begin{proof}
For \(m>n\),
\[
\sup_{x\in X}\left|\sum_{k=n+1}^{m}f_k(x)\right|
\le\sum_{k=n+1}^{m}M_k.
\]
The scalar series has Cauchy tails, so the function-series partial sums are uniformly Cauchy. Completeness of \(\mathbb R\) or \(\mathbb C\) and the preceding criterion give uniform convergence. The same estimate applied to \(|f_n|\) gives absolute convergence at every \(x\).
\end{proof}

### Continuity under uniform limits

Uniform convergence permits epsilon estimates to be split into three controlled pieces.

\begin{theorem}\label{theorem-continuity-under-uniform-limits}
If \(f_n:X\to Y\) are continuous and \(f_n\to f\) uniformly, then \(f\) is continuous.
\end{theorem}

\begin{proof}
Fix \(x\) and \(\varepsilon>0\). Choose \(n\) with \(d(f_n(z),f(z))\lt \varepsilon/3\) for all \(z\). Then choose \(\delta\) from continuity of \(f_n\) at \(x\). The triangle inequality gives \(d(f(y),f(x))\lt \varepsilon\) for \(d(x,y)\lt \delta\).
\end{proof}

### Interchanging limits and integrals

Uniform convergence is strong enough for Riemann integration on compact intervals.

\begin{proposition}\label{proposition-interchanging-limits-and-integrals}
If \(f_n\) are Riemann integrable on \([a,b]\) and \(f_n\to f\) uniformly, then \(f\) is Riemann integrable and \(\int_a^b f_n\,\mathrm{d}x\to\int_a^b f\,\mathrm{d}x\).
\end{proposition}

\begin{proof}
Uniform limits of Riemann integrable functions are Riemann integrable because upper and lower sums of \(f\) are controlled by those of \(f_n\) plus \(2(b-a)\|f-f_n\|_\infty\). The integral difference satisfies \(|\int(f_n-f)\,\mathrm{d}x|\le(b-a)\|f_n-f\|_\infty\).
\end{proof}

### Differentiation requires stronger hypotheses

Uniform convergence of derivatives, not just functions, controls derivatives of limits.

\begin{theorem}\label{theorem-differentiation-requires-stronger-hypotheses}
If \(f_n\in C^1([a,b])\), \(f_n(x_0)\) converges at one point, and \(f_n'\to g\) uniformly, then \(f_n\) converges uniformly to a differentiable \(f\) with \(f'=g\).
\end{theorem}

\begin{proof}
By the fundamental theorem, \(f_n(x)=f_n(x_0)+\int_{x_0}^x f_n'(t)\,\mathrm{d}t\). The right side is uniformly Cauchy because the constants converge and the derivatives converge uniformly. Passing to the limit gives \(f(x)=c+\int_{x_0}^x g(t)\,\mathrm{d}t\), hence \(f'=g\).
\end{proof}

\begin{example}[why derivative control is needed]\label{example-why-derivative-control-is-needed}
The smooth functions
\[
f_n(x)=\sqrt{x^2+\frac1n},\qquad x\in[-1,1],
\]
converge uniformly to \(|x|\), because \(0\le f_n(x)-|x|\le n^{-1/2}\). Their limit is not differentiable at \(0\). Correspondingly,
\[
f_n'(x)=\frac{x}{\sqrt{x^2+1/n}}
\]
does not converge uniformly on any interval containing \(0\).
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \([0,1]\), \(x^n\) converges to the indicator of \(\{1\}\). The discontinuous limit rules out uniform convergence.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the uniform error on \([0,a]\) with \(0<a<1\).

\begin{hint}
Use monotonicity.
\end{hint}

\begin{solution}
The limit is zero and the maximum is \(a^n\to0\). Convergence is uniform on this smaller interval.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rudin, *Principles of Mathematical Analysis*, 3rd ed., Chapters 2, 4 and 7 on metric topology, continuity and function sequences.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
