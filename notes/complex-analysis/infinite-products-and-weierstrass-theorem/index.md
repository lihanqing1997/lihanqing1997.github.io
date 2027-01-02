---
layout: note-detail
breadcrumb_child_label_en: "23. Infinite products and Weierstrass theorem"
breadcrumb_child_label_fr: "23. Produits infinis et théorème de Weierstrass"
breadcrumb_child_label_zh: "23. 无穷乘积与魏尔斯特拉斯定理"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/entire-functions-and-liouville-theorem/"
note_next_url: "/notes/complex-analysis/mittag-leffler-theorem-and-meromorphic-functions/"
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

**Learning goal.** Remove a divergent linear term in a product.
{: .note-learning-goal}

### Infinite products

\begin{definition}\label{definition-infinite-products}
An infinite product \(\prod_n(1+a_n)\) converges to a nonzero limit if the partial products converge and the limit is nonzero. If every \(1+a_n\) is nonzero, the condition \(\sum_n |a_n|<\infty\) suffices. Without the first hypothesis even one zero factor would force the product to vanish.
\end{definition}

### Canonical factors

\begin{definition}\label{definition-canonical-factors}
Weierstrass factors \(E_p(w)=(1-w)\exp(w+w^2/2+\cdots+w^p/p)\) make products converge while preserving a prescribed zero at \(w=1\). The exponential correction controls behavior away from the zero.
\end{definition}

### Weierstrass factorization theorem

\begin{theorem}\label{theorem-weierstrass-factorization-theorem}
Given a discrete sequence \((a_n)\) in \(\mathbb C\) with no finite accumulation point and assigned positive multiplicities, there exists an entire function whose zeros are exactly those points with those multiplicities.
\end{theorem}

<span id="proof-strategy"></span>

\begin{proof}
Let \(m\) be the prescribed multiplicity at zero, taking \(m=0\) when zero is absent. List the nonzero points as \(b_1,b_2,\ldots\), repeating each according to its finite multiplicity. If the list is finite an ordinary product of linear factors times \(z^m\) suffices. Otherwise \(|b_n|\to\infty\), because each compact disc contains only finitely many entries.

Use the product
\[
F(z)=z^m\prod_{n\ge1} E_n(z/b_n).
\]
On \(|w|\le1/2\) the logarithm defined by the power series at zero satisfies
\[
\log E_n(w)=-\sum_{k=n+1}^\infty\frac{w^k}{k},\qquad
|\log E_n(w)|\le 2|w|^{n+1}.
\]
Indeed the exponential correction cancels the first \(n\) terms of \(\log(1-w)\). On any fixed compact disc, eventually \(|z/b_n|\le1/2\) uniformly. The logarithms on this tail are bounded by \(2^{-n}\), so they sum locally uniformly and their exponential is holomorphic and nowhere zero there.

The finite initial factors are entire. Each \(E_n(z/b_n)\) has one simple zero at \(b_n\), since its exponential is never zero. On every compact disc only the finite factors can create zeros, and their repetitions give exactly the assigned multiplicities. This proves both holomorphy on the plane and absence of unintended zeros.
\end{proof}

### Sine product

\begin{example}\label{example-sine-product}
The classical product \(\sin\pi z=\pi z\prod_{n=1}^{\infty}(1-z^2/n^2)\) realizes the integer zeros of sine and illustrates how zero sets determine entire functions up to nonvanishing entire factors.
\end{example}

### Nonuniqueness

\begin{remark}\label{remark-nonuniqueness}
If two entire functions have the same zeros with the same multiplicities, their quotient is a nowhere-zero entire function, hence locally an exponential. Zero data alone does not determine the function uniquely.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Convergence of holomorphic products

\begin{theorem}\label{theorem-convergence-of-holomorphic-products}
If holomorphic \(u_n\) satisfy
\[
\sum_n\sup_K|u_n|<\infty
\]
for every compact \(K\Subset\Omega\), then
\(\prod_n(1+u_n)\) converges locally uniformly. If no factor vanishes and the
limit is not forced to zero by finitely many factors, the limit is holomorphic
and nonvanishing.
\end{theorem}

\begin{proof}
On a tail where
\(|u_n|\le1/2\), choose the principal logarithm and use
\(|\log(1+u_n)|\le2|u_n|\). The logarithm series converges normally, so its
exponential gives a nonzero holomorphic product. Multiplying finitely many
initial factors completes the result.
\end{proof}

### Controlling the tail of a canonical product {#canonical-factors-1}

The elementary factors
\[
E_p(w)=(1-w)\exp\left(w+\frac{w^2}{2}+\cdots+\frac{w^p}{p}\right)
\]
satisfy
\[
\log E_p(w)=O(w^{p+1})\quad(w\to0).
\]
Given nonzero points \(a_n\to\infty\), choose integers \(p_n\) so that
\(\sum|z/a_n|^{p_n+1}\) converges locally uniformly. Then
\[
\prod_nE_{p_n}(z/a_n)
\]
is entire with zeros exactly at \(a_n\), with prescribed multiplicities after
repetition or powers.

### Weierstrass factorization

\begin{theorem}\label{theorem-weierstrass-factorization}
If an entire function \(f\)
has a zero of order \(m\) at \(0\) and nonzero zeros \(a_n\), repeated by
multiplicity, then
\[
f(z)=z^me^{g(z)}
\prod_nE_{p_n}(z/a_n)
\]
for an entire \(g\) and suitable \(p_n\).
\end{theorem}

\begin{proof}
Construct the canonical product
\(P\) with the same zeros. Then \(f/(z^mP)\) is entire and nonvanishing. Since
\(\mathbb C\) is simply connected, it has an entire logarithm \(g\), giving the
factorization.
\end{proof}

### The sine product

The zeros of \(\sin\pi z\) are the integers, and pairing opposite zeros
gives the genus-zero product
\[
\frac{\sin\pi z}{\pi z}
=\prod_{n=1}^{\infty}\left(1-\frac{z^2}{n^2}\right).
\]
Logarithmic differentiation yields
\[
\pi\cot(\pi z)
=\frac1z+\sum_{n=1}^{\infty}
\left(\frac1{z-n}+\frac1{z+n}\right),
\]
with locally uniform interpretation away from the poles.

Factorization is nonunique: multiplying by \(e^{h(z)}\) changes no zeros.
Growth restrictions determine how small the canonical genus and exponential
factor can be.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The factor \((1-w)e^w\) expands as \(1-w^2/2+O(w^3)\). At \(w=z/n\) the deviations are summable on compact disks.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Why is \(1-z/n\) alone insufficient for absolute product convergence at \(z=1/2\)?

\begin{hint}
Sum absolute deviations.
\end{hint}

\begin{solution}
They are \(1/(2n)\) and form a divergent harmonic series. The exponential correction removes precisely this term.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on entire functions, partial fractions, products and normal families.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
