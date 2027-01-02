---
layout: note-detail
breadcrumb_child_label_en: "22. Entire functions and Liouville theorem"
breadcrumb_child_label_fr: "22. Fonctions entières et théorème de Liouville"
breadcrumb_child_label_zh: "22. 整函数与刘维尔定理"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/normal-families/"
note_next_url: "/notes/complex-analysis/infinite-products-and-weierstrass-theorem/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Use Liouville after taking a reciprocal.
{: .note-learning-goal}

### Entire functions

\begin{definition}\label{definition-entire-functions}
An entire function is holomorphic on all of \(\mathbb C\). Polynomials, exponentials, and trigonometric functions are entire; rational functions with finite poles are not.
\end{definition}

### Liouville theorem

\begin{theorem}\label{theorem-liouville-theorem}
Every bounded entire function is constant. Cauchy's estimate gives \(|f'(a)|\le M/R\) on every circle of radius \(R\), and letting \(R\to\infty\) yields \(f'(a)=0\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-liouville-theorem}
Let \(M\) be the global bound. At any \(a\) the radius \(R\) in the derivative estimate can be arbitrarily large because the function is entire. Thus \(0\le|f'(a)|\le M/R\) for all \(R>0\), giving \(f'(a)=0\). Integrating the derivative along any straight segment shows the values at its endpoints agree.
\end{proof}

### Fundamental theorem of algebra

\begin{corollary}\label{corollary-fundamental-theorem-of-algebra}
Every nonconstant complex polynomial has a root. If a polynomial \(p\) had no zeros, then \(1/p\) would be bounded entire, hence constant, forcing \(p\) constant.
\end{corollary}

\begin{proof}\label{proof-of-corollary-fundamental-theorem-of-algebra}
Write \(p(z)=c_d z^d+\cdots+c_0\) with \(d\ge1\). The lower-order terms divided by \(z^d\) tend to zero as \(|z|\to\infty\), so outside a large disc \(|p(z)|\ge |c_d||z|^d/2\). If \(p\) had no root, \(|p|\) would also have a positive minimum on the closed disc by compactness. Thus \(1/p\) would be entire and bounded on both pieces. Liouville gives a constant reciprocal, contradicting \(d\ge1\).
\end{proof}

### Growth and degree

\begin{proposition}\label{proposition-growth-and-degree}
For an integer \(m\ge0\), if an entire function satisfies \(|f(z)|\le C(1+|z|)^m\), then \(f\) is a polynomial of degree at most \(m\). Cauchy's estimates force all derivatives of order greater than \(m\) to vanish.
\end{proposition}

\begin{proof}\label{proof-of-proposition-growth-and-degree}
For every integer \(k>m\), Cauchy's estimate gives \(|f^{(k)}(0)|\le k! C(1+R)^m/R^k\). For \(R\ge1\) this is at most \(k! C 2^m R^{m-k}\), which tends to zero. Thus all such Taylor coefficients vanish. The Taylor series represents the function on every finite disc since it is entire, so the same finite polynomial works on the whole plane.
\end{proof}

### Entire functions with omitted values

\begin{remark}\label{remark-entire-functions-with-omitted-values}
Picard's theorems refine Liouville dramatically: an entire non-polynomial function cannot omit too many complex values. This sits beyond the basic note but explains the strength of entire-function theory.
\end{remark}

### Examples

\begin{example}\label{example-examples}
The exponential function omits \(0\) but is unbounded. The sine function is entire and surjective onto \(\mathbb C\). Polynomials are exactly entire functions with a pole, rather than an essential singularity, at infinity.
\end{example}

<!-- rigorous-expansion-2026 -->

### Growth functions and order

For an entire function, define
\[
M(r,f)=\max_{|z|=r}|f(z).
\]
The maximum principle makes \(M(r,f)\) nondecreasing. Its order is
\[
\rho=\limsup_{r\to\infty}
\frac{\log\log M(r,f)}{\log r}.
\]
Polynomials have order \(0\); \(e^{z^m}\) has order \(m\). Order measures
global growth and controls the complexity of zero factorizations.

### Existence of a root via boundedness {#fundamental-theorem-of-algebra-1}

\begin{theorem}\label{theorem-fundamental-theorem-of-algebra}
Every nonconstant complex
polynomial has a zero.
\end{theorem}

\begin{proof}\label{proof-1}
If polynomial \(p\) had no zero,
\(1/p\) would be entire. Since \(|p(z)|\to\infty\), \(1/p\to0\) at infinity and
is bounded outside a large disc; it is bounded on the remaining compact disc.
Liouville makes \(1/p\) constant, a contradiction.
\end{proof}

### Cauchy estimates and coefficient growth

If \(f(z)=\sum a_nz^n\), then
\[
|a_n|\le\frac{M(r,f)}{r^n}.
\]
Optimizing over \(r\) translates growth bounds into coefficient decay. For
\(M(r)\le Ce^{Ar^\rho}\), choosing
\(r=(n/A\rho)^{1/\rho}\) gives a factorial-type bound on \(a_n\). Conversely,
coefficient decay bounds reconstruct growth through the power series.

### Jensen's formula

\begin{theorem}[Jensen]\label{theorem-jensen}
Suppose \(f\) is
holomorphic near \(\overline{D(0,R)}\), \(f(0)\ne0\), and its zeros in the disc
are \(a_k\), counted with multiplicity. Then
\[
\log|f(0)|
+\sum_{|a_k|<R}\log\frac R{|a_k|}
=\frac1{2\pi}\int_0^{2\pi}\log|f(Re^{it})|\,\mathrm{d}t.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Divide \(f\) by the finite
Blaschke-type factors that remove its zeros while preserving boundary modulus
up to \(R/|a_k|\). The logarithm of the modulus of the resulting nonvanishing
holomorphic function is harmonic. Apply its mean-value property at zero and
rearrange.
\end{proof}

Jensen's formula bounds the number of zeros in a smaller disc by growth on a
larger circle. It is the elementary precursor of Nevanlinna theory.

### Picard's global theorem

Little Picard states that a nonconstant entire function omits at most one
complex value. Equivalently, an entire function omitting two values is
constant. This sharpens Liouville, which requires the entire image to be
bounded. A proof follows from the modular covering of
\(\mathbb C\setminus\{0,1\}\) or from normal-family theory.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If an entire function satisfies \(|f|\ge2\), then \(1/f\) is bounded entire and constant, forcing \(f\) constant.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if \(|f-3|\ge1\)?

\begin{hint}
Translate the omitted disk.
\end{hint}

\begin{solution}
The bounded entire function \(1/(f-3)\) is constant and never zero, so \(f\) is constant too.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on entire functions, partial fractions, products and normal families.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
