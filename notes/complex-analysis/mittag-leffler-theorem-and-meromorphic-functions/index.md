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
A function is meromorphic on a domain if it is holomorphic except at isolated poles. Equivalently, locally it is a quotient of holomorphic functions whose denominator is not identically zero.
\end{definition}

### Prescribed principal parts

\begin{theorem}\label{theorem-prescribed-principal-parts}
The Mittag-Leffler theorem says that for a set of points having no accumulation point in the domain and prescribed finite principal parts at those points, there exists a meromorphic function having exactly those principal parts.
\end{theorem}

<span id="convergence-correction"></span>

\begin{proof}\label{proof-1}
For a finite set just add the principal parts. In the infinite case label the distinct points \(a_n\) and call their principal parts \(P_n\). We first construct corrections in the plane, where \(|a_n|\to\infty\). Keep any principal part at zero separately. For \(a_n\ne0\), the Taylor series of \(P_n\) at zero converges uniformly on \(|z|\le |a_n|/2\), because the nearest singularity is at \(a_n\). Choose a polynomial \(Q_n\) making the error at most \(2^{-n}\) on that disc. Every fixed compact set eventually lies in all these discs, regardless of how slowly \(|a_n|\) grows.

In a proper domain the analogous approximation uses the coordinates constructed in the general proof below. In either case \(Q_n\) is holomorphic on the domain and on each compact set the tail of \(\sum_n(P_n-Q_n)\) converges uniformly by the geometric bound. Near a prescribed point choose a closed disc containing no other prescribed point. All terms there except that single principal part combine into a holomorphic function. This gives exactly the required singular part and excludes poles elsewhere.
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

\begin{proof}\label{proof-of-corollary-quotient-representation}
List the poles of \(f\) with their orders. They have no finite accumulation point, so Chapter 23 supplies an entire \(g\) with precisely those zeros and orders. If there are no poles take \(g=1\). At a pole \(a\) of order \(m\) write \(f=(z-a)^{-m}u\) and \(g=(z-a)^m v\) with \(u(a)v(a)\ne0\). The product extends there as \(uv\), which is holomorphic and nonzero at \(a\). Thus \(h=fg\) extends to an entire function, and \(f=h/g\) with no common zeros.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Prescribing principal parts

\begin{theorem}[Mittag--Leffler]\label{theorem-mittag-leffler}
Let \(\{a_n\}\subset\Omega\) be a set of distinct points with no accumulation point in \(\Omega\), and at each \(a_n\) prescribe a finite
principal part
\[
P_n(z)=\sum_{k=1}^{m_n}c_{n,k}(z-a_n)^{-k}.
\]
There exists a meromorphic \(f\) on \(\Omega\) whose principal part at each
\(a_n\) is \(P_n\) and which has no other poles.
\end{theorem}

<span id="convergence-corrections"></span>

\begin{proof}\label{proof-2}
Handle finitely many prescribed points by direct addition. For infinitely many, we need holomorphic functions \(Q_n\) on \(\Omega\) approximating \(P_n\) on every fixed compact set for all sufficiently large \(n\). The plane construction appears above. Suppose \(\mathbb C\setminus\Omega\) is nonempty.

**Choose a coordinate adapted to each point.** Put \(d_n=\operatorname{dist}(a_n,\mathbb C\setminus\Omega)>0\) and choose a closest point \(b_n\) in that closed complement. Existence follows by minimizing on the intersection with a sufficiently large closed disc around \(a_n\). Set
\[
w_n(z)=
\begin{cases}
z/a_n,& |a_n|\ge 1/d_n,\\
(a_n-b_n)/(z-b_n),& |a_n|<1/d_n .
\end{cases}
\]
Both coordinates are holomorphic on \(\Omega\), take the value one only at \(a_n\), and have nonzero derivative there. The first case never uses \(a_n=0\).

**Control the coordinates on a compact set.** Write \(M_n=\max(|a_n|,1/d_n)\). For every \(B>0\) the set \(|z|\le B\), \(\operatorname{dist}(z,\mathbb C\setminus\Omega)\ge 1/B\) is compact in \(\Omega\), so it contains only finitely many prescribed points. Hence \(M_n\to\infty\). On a nonempty compact \(K\subset\Omega\), let \(R=\max_K|z|\) and \(\delta=\operatorname{dist}(K,\mathbb C\setminus\Omega)>0\). The two cases above give
\[
\sup_K |w_n|\le \frac{\max(R,1/\delta)}{M_n}\longrightarrow0.
\]

**Remove the divergent part.** Express \(P_n(z)\) as \(H_n(w_n(z))\). In the first coordinate \(z-a_n=a_n(w-1)\). In the second, \(z-a_n=(a_n-b_n)(1-w)/w\). Thus each negative power of \(z-a_n\) becomes a rational function of \(w\) holomorphic on \(|w|<1\), including at zero. Choose a Taylor polynomial \(T_n\) for \(H_n\) with error at most \(2^{-n}\) on \(|w|\le1/2\). The correction \(Q_n=T_n\circ w_n\) is holomorphic throughout \(\Omega\).

On every compact set the bound \(|w_n|\le1/2\) holds for all sufficiently large \(n\). Consequently \(\sum_n(P_n-Q_n)\) has a uniformly convergent holomorphic tail there. On a small closed disc around \(a_j\) containing no other prescribed point, subtract \(P_j\). The remaining finite terms and the uniform tail are holomorphic inside. Thus the principal part at \(a_j\) is exactly \(P_j\). On discs avoiding all the points the full sum is holomorphic.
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

\begin{proof}\label{proof-3}
For the plane the quotient corollary above applies. In a proper domain use the coordinates \(w_n\) from the preceding proof for the poles \(a_n\), repeating a coordinate according to the order of the pole. Repetition preserves \(w_n\to0\) uniformly on compact sets because each multiplicity is finite. Set \(g=\prod_n E_n(w_n)\) using Chapter 23. On each compact set the logarithms on the tail are bounded by \(2^{-n}\) as soon as \(|w_n|\le1/2\). The tail product is therefore holomorphic and nonvanishing locally.

The factor \(E_n(w_n)\) has a simple zero at \(a_n\) since \(w_n(a_n)=1\) and \(w_n'(a_n)\ne0\), and has no other zero. Thus \(g\) vanishes precisely to the prescribed orders. For finitely many poles use a finite product, or \(g=1\) if there are none. At each pole the product \(h=fg\) extends to a nonzero value by cancellation of the exact order. This gives \(f=h/g\) without common zeros.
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
