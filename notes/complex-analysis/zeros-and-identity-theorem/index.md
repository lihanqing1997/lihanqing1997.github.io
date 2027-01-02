---
layout: note-detail
breadcrumb_child_label_en: "9. Zeros and identity theorem"
breadcrumb_child_label_fr: "9. Zéros et théorème d’identité"
breadcrumb_child_label_zh: "9. 零点与恒等定理"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/maximum-principle/"
note_next_url: "/notes/complex-analysis/isolated-singularities/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Apply the identity theorem at a limit point.
{: .note-learning-goal}

### Order of a zero

\begin{definition}\label{definition-order-of-a-zero}
If \(f\) is holomorphic near \(a\) and not identically zero, then \(a\) is a zero of order \(m\) when \(f(z)=(z-a)^m g(z)\) with \(g\) holomorphic and \(g(a)\ne0\). The order is the first nonzero Taylor coefficient.
\end{definition}

### Isolated zeros

\begin{theorem}\label{theorem-isolated-zeros}
On a connected domain the zeros of a holomorphic function that is not identically zero are isolated. If zeros accumulated inside the domain, the Taylor expansion at the accumulation point would have all coefficients zero, forcing the function to vanish nearby.
\end{theorem}

\begin{proof}\label{proof-of-theorem-isolated-zeros}
Let \(E\) consist of the points where every derivative, including order zero, vanishes. Continuity of the derivatives makes \(E\) relatively closed. A Taylor series based at a point of \(E\) vanishes on a disc, making \(E\) open. Connectedness and \(f\not\equiv0\) imply \(E\) is empty. At a zero \(a\), let \(m\) be the first order with \(f^{(m)}(a)\ne0\). Factoring the series gives \((z-a)^m g(z)\) with \(g(a)=f^{(m)}(a)/m!\ne0\). Continuity keeps \(g\) nonzero near \(a\), so no other zero occurs there.
\end{proof}

### Identity theorem

\begin{theorem}\label{theorem-identity-theorem}
If two holomorphic functions on a connected domain agree on a set with an accumulation point in the domain, then they agree everywhere. Apply isolated zeros to their difference.
\end{theorem}

\begin{proof}\label{proof-of-theorem-identity-theorem}
The difference is holomorphic and has zeros approaching an interior point. By continuity the limit point is also a zero, violating isolation unless the difference is identically zero on this connected domain.
\end{proof}

### Analytic continuation uniqueness

\begin{corollary}\label{corollary-analytic-continuation-uniqueness}
A holomorphic continuation, if it exists along a connected overlap, is unique. Local agreement propagates across overlapping discs by the identity theorem.
\end{corollary}

\begin{proof}\label{proof-of-corollary-analytic-continuation-uniqueness}
On the connected overlap, subtract the two proposed continuations. They agree on an open neighborhood carrying the original germ, so the difference has a nonisolated zero. The identity theorem makes it zero throughout the overlap. For a finite chain carry this equality from each overlap to the next using the same argument.
\end{proof}

### Multiplicity and products

\begin{proposition}\label{proposition-multiplicity-and-products}
Orders add under multiplication: \(\operatorname{ord}_a(fg)=\operatorname{ord}_a f+\operatorname{ord}_a g\), with poles treated later as negative orders. This arithmetic of orders underlies the argument principle.
\end{proposition}

\begin{proof}\label{proof-of-proposition-multiplicity-and-products}
Write \(f=(z-a)^m u\) and \(g=(z-a)^n v\), where the remaining factors are holomorphic and nonzero at \(a\). Then \(fg=(z-a)^{m+n}uv\) and \(u(a)v(a)\ne0\), giving exactly order \(m+n\). The computation permits negative integers when a pole is present, including cancellation to order zero.
\end{proof}

### Real-variable contrast

\begin{remark}\label{remark-real-variable-contrast}
A smooth real function can vanish on an interval and then become nonzero. A holomorphic function cannot do this unless it is globally zero on the connected component.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Local factorization and multiplicity

\begin{theorem}\label{theorem-local-factorization-and-multiplicity}
If \(f\) is holomorphic near
\(a\), not identically zero, and
\[
f(a)=f'(a)=\cdots=f^{(m-1)}(a)=0,\qquad f^{(m)}(a)\ne0,
\]
then
\[
f(z)=(z-a)^mg(z)
\]
for a holomorphic \(g\) with \(g(a)\ne0\). The integer \(m\) is the order of
the zero.
\end{theorem}

\begin{proof}\label{proof-1}
Factor the first nonzero term
from the Taylor series:
\[
f(z)=(z-a)^m
\sum_{k\ge0}\frac{f^{(m+k)}(a)}{(m+k)!}(z-a)^k.
\]
The bracket is holomorphic and nonzero at \(a\).
\end{proof}

### Propagation on a connected domain {#identity-theorem-1}

\begin{theorem}\label{theorem-identity-theorem-2}
If holomorphic functions
\(f,g\) on a domain agree on a set with an accumulation point in the domain,
then \(f\equiv g\).
\end{theorem}

\begin{proof}\label{proof-2}
Apply local factorization to
\(h=f-g\). Unless \(h\) vanishes identically near the accumulation point, its
zeros there are isolated, contradicting accumulation. The set on which \(h\)
vanishes in a neighborhood is both open and closed in the connected domain,
so it is all of \(\Omega\).
\end{proof}

### Orders under algebraic operations

Writing \(\operatorname{ord}_a f=m\), local factorization gives
\[
\operatorname{ord}_a(fg)
=\operatorname{ord}_af+\operatorname{ord}_ag,
\]
and, when \(g\not\equiv0\),
\[
\operatorname{ord}_a(f/g)
=\operatorname{ord}_af-\operatorname{ord}_ag.
\]
Negative orders describe poles. If orders of \(f\) and \(g\) differ, then
\(\operatorname{ord}_a(f+g)\) is their minimum; equal orders can cancel and
raise the result.

### Hurwitz stability of zeros

\begin{theorem}[Hurwitz]\label{theorem-hurwitz}
If nonvanishing
holomorphic \(f_n\) converge locally uniformly to \(f\) on a domain, then either
\(f\) is nonvanishing or \(f\equiv0\).
\end{theorem}

\begin{proof}\label{proof-3}
If \(f\not\equiv0\) has a zero
at \(a\), choose a small circle around \(a\) on which \(f\ne0\). Uniform
convergence and Rouché's theorem imply \(f_n\) and \(f\) have the same positive
number of zeros inside for all large \(n\), a contradiction.
\end{proof}

Zeros are thus stable under locally uniform perturbation when counted with
multiplicity, provided none cross the boundary of the region being counted.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
An entire function vanishing at every \(1/n\) vanishes identically since the zeros accumulate at zero inside its domain.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Do zeros at every integer suffice?

\begin{hint}
Locate their accumulation points.
\end{hint}

\begin{solution}
No finite accumulation point is forced. The nonzero entire function \(\sin(\pi z)\) vanishes on all integers.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on local analytic behavior, residues and series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
