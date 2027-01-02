---
layout: note-detail
breadcrumb_child_label_en: "24. Mittag-Leffler theorem and meromorphic functions"
breadcrumb_child_label_fr: "24. Théorème de Mittag-Leffler et fonctions méromorphes"
breadcrumb_child_label_zh: "24. 米塔格-莱夫勒定理与亚纯函数"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/infinite-products-and-weierstrass-theorem/"
note_next_url: "/notes/complex-analysis/meromorphic-functions-on-compact-surfaces/"
note_kind: chapter
note_chapter: 24
---
{% capture lesson %}

**Learning goal.** Adjust partial fractions for convergence.
{: .note-learning-goal}

### Meromorphic functions

\begin{definition}\label{definition-meromorphic-functions}
A function is meromorphic on a domain if it is holomorphic except at isolated poles. Equivalently, locally it is a quotient of holomorphic functions with nonzero denominator not identically zero.
\end{definition}

### Prescribed principal parts

\begin{theorem}\label{theorem-prescribed-principal-parts}
The Mittag-Leffler theorem says that for a discrete set of points in a domain and prescribed finite principal parts at those points, there exists a meromorphic function having exactly those principal parts.
\end{theorem}

### Convergence correction

\begin{proof}
One cannot simply sum all principal parts globally because the series may diverge. Subtract suitable Taylor polynomials from the local principal parts so the corrected series converges normally on compact subsets away from the poles.
\end{proof}

### Partial fractions

\begin{example}\label{example-partial-fractions}
Classical partial fraction expansions, such as expansions for \(\pi\cot\pi z\), are Mittag-Leffler constructions where the poles and principal parts are prescribed at the integers.
\end{example}

### Relation to Weierstrass products

\begin{remark}\label{remark-relation-to-weierstrass-products}
Weierstrass builds holomorphic functions with prescribed zeros; Mittag-Leffler builds meromorphic functions with prescribed poles. Together they describe the flexible global construction side of one-variable complex analysis.
\end{remark}

### Quotient representation

\begin{corollary}\label{corollary-quotient-representation}
On the complex plane, meromorphic functions can be represented as quotients of entire functions. Use Weierstrass products to create a denominator with the prescribed poles, then remove the poles from the product.
\end{corollary}

<!-- rigorous-expansion-2026 -->

### Prescribing principal parts

\begin{theorem}[Mittag--Leffler]\label{theorem-mittag-leffler}
Let
\(\{a_n\}\subset\Omega\) be discrete, and at each \(a_n\) prescribe a finite
principal part
\[
P_n(z)=\sum_{k=1}^{m_n}c_{n,k}(z-a_n)^{-k}.
\]
There exists a meromorphic \(f\) on \(\Omega\) whose principal part at each
\(a_n\) is \(P_n\) and which has no other poles.
\end{theorem}

### Convergence corrections

\begin{proof}[Proof on the plane.]
Exhaust
\(\mathbb C\) by discs and order \(a_n\to\infty\). On the \(n\)th compact disc,
\(P_n\) is holomorphic for all sufficiently large \(n\). Approximate its Taylor
expansion there by a polynomial \(q_n\) so accurately that
\[
\sup_{|z|\le n}|P_n(z)-q_n(z)|\le2^{-n}
\]
whenever \(a_n\) lies outside the disc. Then
\[
f(z)=\sum_n\{P_n(z)-q_n(z)\}
\]
converges normally away from the prescribed points. Near \(a_j\), every term
except \(P_j\) is holomorphic, so the desired principal part remains. A domain
version uses Runge approximation or a compact exhaustion with holomorphic
corrections.
\end{proof}

### Convergence after subtracting analytic terms {#partial-fractions-1}

\begin{example}\label{example-partial-fractions-2}
Prescribing simple poles of
residue \(1\) at all integers leads, after symmetric correction, to
\[
\pi\cot(\pi z)
=\frac1z+\sum_{n=1}^{\infty}
\left(\frac1{z-n}+\frac1{z+n}\right).
\]
The paired terms decay as \(O(n^{-2})\); the uncorrected sum
\(\sum_{n\in\mathbb Z}(z-n)^{-1}\) does not converge absolutely.
\end{example}

### Meromorphic functions as quotients

\begin{theorem}\label{theorem-meromorphic-functions-as-quotients}
Every meromorphic function on
a domain in \(\mathbb C\) is locally, and globally on a planar domain, a
quotient of holomorphic functions with no common zeros.
\end{theorem}

\begin{proof}
Use Weierstrass products or the
zero-set theorem to construct a holomorphic \(g\) whose zeros match the poles
of \(f\) with their orders. Then \(h=fg\) extends holomorphically across every
pole, and \(f=h/g\). Remove common zero factors if necessary.
\end{proof}

### Additive and multiplicative existence theorems

Mittag--Leffler solves an additive problem: prescribe polar parts.
Weierstrass solves a multiplicative problem: prescribe zeros. Together they
construct meromorphic functions with specified divisors and local data. On a
compact Riemann surface, global residue and divisor-degree constraints appear,
so arbitrary planar prescriptions are no longer possible.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For fixed \(z\) away from positive integers, \(1/(z-n)+1/n=z/[n(z-n)]\), which is \(O(n^{-2})\) on compact sets.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does the correction alter a residue at \(n\)?

\begin{hint}
Inspect the principal part.
\end{hint}

\begin{solution}
The added constant is analytic there, so the coefficient of \((z-n)^{-1}\) stays one. All other terms form a locally analytic sum.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on entire functions, partial fractions, products and normal families.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
