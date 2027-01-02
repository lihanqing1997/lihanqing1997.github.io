---
layout: note-detail
breadcrumb_child_label_en: "2. Power series and analytic functions"
breadcrumb_child_label_fr: "2. Séries entières et fonctions analytiques"
breadcrumb_child_label_zh: "2. 幂级数与解析函数"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/complex-differentiability/"
note_next_url: "/notes/complex-analysis/contour-integrals/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Locate a series radius.
{: .note-learning-goal}

### Radius of convergence

\begin{definition}\label{definition-radius-of-convergence}
A complex power series centered at \(a\) has the form \(\sum_{n=0}^\infty c_n(z-a)^n\). Its radius is \(R=(\limsup |c_n|^{1/n})^{-1}\), with the usual conventions. It converges absolutely for \(|z-a|<R\) and diverges for \(|z-a|>R\).
\end{definition}

### Uniform convergence on compact subdiscs

\begin{proposition}\label{proposition-uniform-convergence-on-compact-subdiscs}
For every \(0<r<R\), the series converges uniformly and absolutely on \(\overline{D(a,r)}\). This follows from the Weierstrass test after choosing \(\rho\) with \(r<\rho<R\) and comparing \(|c_n|r^n\) with a geometric tail.
\end{proposition}

\begin{proof}\label{proof-of-proposition-uniform-convergence-on-compact-subdiscs}
Fix \(r<\rho<R\). The terms \(c_n\rho^n\) tend to zero and are therefore bounded in modulus by some \(B\). For all \(|z-a|\le r\) the \(n\)th summand is bounded by \(B(r/\rho)^n\). The bound on the tail from index \(N\) is \(B(r/\rho)^N/(1-r/\rho)\) independently of \(z\). This tends to zero, proving both assertions.
\end{proof}

### Termwise differentiation

\begin{theorem}\label{theorem-termwise-differentiation}
Inside the disc of convergence, a power series defines a holomorphic function and may be differentiated term by term: \[ \frac{\mathrm{d}}{\mathrm{d}z}\sum_{n=0}^\infty c_n(z-a)^n=\sum_{n=1}^\infty n c_n(z-a)^{n-1}. \] The differentiated series has the same radius of convergence.
\end{theorem}

\begin{proof}\label{proof-of-theorem-termwise-differentiation}
On \(|z-a|\le r<\rho<R\), the derivative terms are bounded by \(Bn(r/\rho)^{n-1}/\rho\) with \(B\) as above. Their sum \(G\) is continuous by uniform convergence. For the partial sums \(S_N\), integrate their derivatives along a short segment to obtain \(S_N(z+h)-S_N(z)=h\int_0^1 S_N'(z+th)\,\mathrm dt\). Uniform convergence permits passage to the limit on the segment.

After division by \(h\), continuity of \(G\) makes the average tend to \(G(z)\). This proves differentiation for every interior point. If the derivative series converged at a positive radius \(s>R\), boundedness of \(n|c_n|s^{n-1}\) would make the original series absolutely convergent at every radius below \(s\) by geometric comparison. This contradicts the definition of \(R\).
\end{proof}

### Identity of coefficients

\begin{proposition}\label{proposition-identity-of-coefficients}
If two power series with the same center agree on a set with an accumulation point inside the common disc of convergence, then all their coefficients agree. In particular, if \(f(z)=\sum c_n(z-a)^n\), then \(c_n=f^{(n)}(a)/n!\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-identity-of-coefficients}
Subtract the series and call the difference \(F\). At any interior point \(b\), expand \((z-a)^n\) in powers of \(z-b\). For \(|z-b|\le r\) with \(|b-a|+r<R\) the sum of absolute values is bounded by \(\sum_n |c_n|(|b-a|+r)^n\) for the difference coefficients \(c_n\). Thus we may regroup. A first nonzero coefficient at \(b\) would give \(F(z)=(z-b)^m G(z)\) with \(G(b)\ne0\), precluding other zeros sufficiently near \(b\).

Hence at an accumulation point all coefficients vanish. The set of points where all derivatives vanish is closed by continuity and open by this local expansion. It is nonempty, so connectedness gives the whole disc. Repeated differentiation at \(a\) gives \(F^{(n)}(a)=n!c_n\) and gives the same coefficient formula for either original series.
\end{proof}

### Analytic continuation warning

\begin{remark}\label{remark-analytic-continuation-warning}
A power series gives a local representation. The same holomorphic function may require different power series around different centers, and singularities determine how far each local expansion can reach.
\end{remark}

### Geometric series model

\begin{example}\label{example-geometric-series-model}
The function \((1-z)^{-1}\) equals \(\sum_{n\ge0}z^n\) on \(|z|<1\). Around \(a\ne1\), it has a different expansion whose radius is exactly \(|1-a|\), the distance to the nearest singularity.
\end{example}

<!-- rigorous-expansion-2026 -->

### Cauchy--Hadamard radius

\begin{theorem}\label{theorem-cauchy-hadamard-radius}
For
\(\sum_{n\ge0}a_n(z-z_0)^n\), let
\[
\frac1R=\limsup_{n\to\infty}|a_n|^{1/n}
\]
with the usual conventions. The series converges absolutely for
\(|z-z_0|<R\) and diverges for \(|z-z_0|>R\).
\end{theorem}

\begin{proof}\label{proof-1}
Apply the root test:
\[
\limsup |a_n(z-z_0)^n|^{1/n}
=|z-z_0|/R.
\]
The test is inconclusive on the boundary, where behavior can vary from point
to point.
\end{proof}

### Uniform convergence and differentiation

\begin{theorem}\label{theorem-uniform-convergence-and-differentiation}
Inside its radius of
convergence, a power series converges uniformly on every closed subdisc and may
be differentiated term by term:
\[
\left(\sum_{n\ge0}a_n(z-z_0)^n\right)'
=\sum_{n\ge1}na_n(z-z_0)^{n-1}.
\]
The differentiated series has the same radius \(R\).
\end{theorem}

\begin{proof}\label{proof-2}
Choose
\(r<\rho<R\). Since \(\sum|a_n|\rho^n<\infty\),
\(|a_n(z-z_0)^n|\le|a_n|\rho^n\) on \(|z-z_0|\le r\), proving uniform
convergence. Also
\[
n|a_n|r^{n-1}
\le\frac1r n(r/\rho)^n|a_n|\rho^n.
\]
The factor \(n(r/\rho)^n\) is bounded, so the derivative series converges
uniformly on the smaller disc. The standard theorem on uniform convergence of
derivatives identifies the derivative. Since \(n^{1/n}\to1\), Cauchy--Hadamard
gives the same radius.
\end{proof}

### Algebra and composition

Power series with positive radius can be added and multiplied by the Cauchy
product. If \(g(z_0)=w_0\) and the image of a small disc lies inside the
convergence disc of \(\sum b_n(w-w_0)^n\), then substitution defines the
composition. Absolute uniform convergence justifies rearrangement. If
\(a_0\ne0\), recursive coefficient comparison constructs a reciprocal series,
so analytic functions form a local algebra.

### Uniqueness of coefficients

\begin{proposition}\label{proposition-uniqueness-of-coefficients}
If a power series represents
\(f\) near \(z_0\), then
\[
a_n=\frac{f^{(n)}(z_0)}{n!}.
\]
Consequently, two analytic functions agreeing on a neighborhood have identical
Taylor coefficients.
\end{proposition}

\begin{proof}\label{proof-3}
Differentiate termwise \(n\)
times and set \(z=z_0\); all terms vanish except \(n!a_n\).
\end{proof}

### Boundary behavior and continuation

The radius of a Taylor series is the distance to the nearest obstruction to
holomorphic continuation in the complex plane, not to a singularity visible
only on the real line. For example,
\[
\frac1{1+z^2}=\sum_{n\ge0}(-1)^nz^{2n}
\]
has radius \(1\) because of poles at \(\pm i\), although the function is smooth
for every real \(z\). Analytic continuation may extend beyond one convergence
disc through overlapping expansions.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The expansion \(1/(2-z)=\sum_{n\ge0}z^n/2^{n+1}\) converges for \(|z|<2\) by the geometric series.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Recenter at 1.

\begin{hint}
Write \(z=1+w\).
\end{hint}

\begin{solution}
The function becomes \(1/(1-w)\), whose series has radius one because the pole is at \(w=1\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapter 2 on analytic functions and power series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
