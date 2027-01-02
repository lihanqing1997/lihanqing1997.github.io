---
layout: note-detail
breadcrumb_child_label_en: "9. Dirichlet series and Euler products"
breadcrumb_child_label_fr: "9. Séries de Dirichlet et produits eulériens"
breadcrumb_child_label_zh: "9. 狄利克雷级数与欧拉乘积"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/euler-phi-function-and-primitive-roots/"
note_next_url: "/notes/number-theory/prime-number-theorem/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Read an Euler product coefficient.
{: .note-learning-goal}

Dirichlet series transform multiplicative arithmetic into complex
analysis. Their Euler products encode prime factorization, while analytic
behavior near singularities controls average order and prime distribution.

### Dirichlet series

\begin{definition}\label{definition-dirichlet-series}
The Dirichlet series of
an arithmetic function \(a(n)\) is
\[
D_a(s)=\sum_{n=1}^{\infty}\frac{a(n)}{n^s},
\qquad s=\sigma+it.
\]
Absolute convergence in one half-plane implies uniform convergence on every
smaller closed half-plane and hence holomorphy there.
\end{definition}

\begin{proposition}\label{proposition-dirichlet-series}
If the relevant series
converge absolutely, then
\[
D_{a*b}(s)=D_a(s)D_b(s).
\]
\end{proposition}

\begin{proof}\label{proof-1}
Absolute convergence permits
rearrangement:
\[
\sum_{m,n\ge1}\frac{a(m)b(n)}{(mn)^s}
=\sum_{k\ge1}\frac1{k^s}\sum_{mn=k}a(m)b(n)
=\sum_{k\ge1}\frac{(a*b)(k)}{k^s}.
\]
\end{proof}

### Euler products

\begin{theorem}\label{theorem-euler-products}
If \(a\) is multiplicative
and its Dirichlet series converges absolutely, then
\[
D_a(s)=\prod_p\left(\sum_{k=0}^{\infty}
\frac{a(p^k)}{p^{ks}}\right).
\]
If \(a\) is completely multiplicative, this becomes
\[
D_a(s)=\prod_p(1-a(p)p^{-s})^{-1}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Expand a finite product over
\(p\le P\). Unique factorization gives exactly the terms \(a(n)n^{-s}\) whose
prime divisors are at most \(P\). Absolute convergence allows passage to the
limit \(P\to\infty\).
\end{proof}

### The Riemann zeta function

For \(\sigma>1\),
\[
\zeta(s)=\sum_{n\ge1}n^{-s}
=\prod_p(1-p^{-s})^{-1}.
\]
Since no Euler factor vanishes and the logarithm converges absolutely,
\(\zeta(s)\ne0\) in \(\sigma>1\). Also,
\[
\frac1{\zeta(s)}=\sum_{n\ge1}\frac{\mu(n)}{n^s},\qquad
-\frac{\zeta'(s)}{\zeta(s)}
=\sum_{n\ge1}\frac{\Lambda(n)}{n^s},
\]
where \(\Lambda(p^k)=\log p\) and is zero otherwise.

\begin{proof}[Logarithmic derivative.]\label{proof-3}
\[
\log\zeta(s)=\sum_p\sum_{k\ge1}\frac1{k p^{ks}}.
\]
Differentiating termwise gives
\[
-\frac{\zeta'}{\zeta}(s)
=\sum_p\sum_{k\ge1}\frac{\log p}{p^{ks}}
=\sum_n\frac{\Lambda(n)}{n^s}.
\]
\end{proof}

### Partial summation

\begin{proposition}[Abel summation]\label{proposition-abel-summation}
If
\(A(x)=\sum_{n\le x}a_n\) and \(f\in C^1\), then
\[
\sum_{n\le x}a_nf(n)
=A(x)f(x)-\int_1^xA(t)f'(t)\,\mathrm{d}t.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-abel-summation}
For \(x\ge1\) write \(f(n)=f(x)-\int_n^x f'(t)\,dt\) in the finite sum. The first parts add to \(A(x)f(x)\). Exchange the finite sum with the integral. At each \(t\) the terms present have \(n\le t\) and sum to \(A(t)\), giving the formula including integer endpoints.
\end{proof}

This is discrete integration by parts. Taking \(f(t)=t^{-s}\) links growth
of \(A(x)\) with analytic continuation or convergence of its Dirichlet
series. Tauberian theorems provide converses under positivity or boundary
regularity assumptions.

\begin{example}\label{example-partial-summation}
Since
\(\sigma_k=\operatorname{id}^k*1\),
\[
\sum_{n\ge1}\frac{\sigma_k(n)}{n^s}
=\zeta(s)\zeta(s-k)
\]
for \(\operatorname{Re}s>k+1\). A convolution identity becomes a product of
two classical analytic functions.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In the product for \(\zeta(s)\) the \(12^{-s}\) term arises by selecting \(2^{-2s}\) and \(3^{-s}\). Unique prime decomposition gives coefficient one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the coefficient of \(12^{-s}\) in \(\zeta(s)^2\) for real \(s>1\).

\begin{hint}
Count ordered factor pairs.
\end{hint}

\begin{solution}
Each positive divisor determines the first factor and forces the second. There are \((2+1)(1+1)=6\) such pairs.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Apostol, *Introduction to Analytic Number Theory*, Chapter 11 on Dirichlet series and Euler products.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
