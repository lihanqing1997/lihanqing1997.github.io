---
layout: note-detail
breadcrumb_child_label_en: "8. Maximum principle"
breadcrumb_child_label_fr: "8. Principe du maximum"
breadcrumb_child_label_zh: "8. 最大模原理"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/morera-theorem-and-locally-uniform-limits/"
note_next_url: "/notes/complex-analysis/zeros-and-identity-theorem/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Locate the maximum modulus.
{: .note-learning-goal}

### Maximum modulus principle

\begin{theorem}\label{theorem-maximum-modulus-principle}
If \(f\) is holomorphic and nonconstant on a connected domain \(U\), then \(|f|\) has no local maximum in \(U\). If \(|f|\) attains an interior maximum, the mean value property forces \(f\) to be constant on a small disc and hence everywhere by identity.
\end{theorem}

\begin{proof}\label{proof-of-theorem-maximum-modulus-principle}
At a local maximum \(a\) choose a small disc on which \(|f|\le M=|f(a)|\). If \(M=0\) then \(f\) vanishes throughout the disc. Otherwise rotate \(f\) by \(\overline{f(a)}/M\) to get \(g(a)=M\). The continuous nonnegative function \(M-\operatorname{Re}g\) has average zero on every smaller concentric circle by the mean formula. It vanishes on each circle. From \(\operatorname{Re}g=M\) and \(|g|\le M\) we obtain \(g=M\) on the disc. The Taylor-series identity argument in Chapter 9 extends constancy over the connected domain.
\end{proof}

### Minimum principle

\begin{corollary}\label{corollary-minimum-principle}
If \(f\) is holomorphic and nowhere zero on a connected domain, then \(|f|\) has no interior local minimum unless \(f\) is constant. Apply the maximum principle to \(1/f\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-minimum-principle}
At a positive minimum of \(|f|\), its reciprocal attains a local maximum. Since \(1/f\) is holomorphic on the connected domain, the maximum principle makes it constant. Taking the reciprocal gives constancy of \(f\).
\end{proof}

### Boundary maximum on compact sets

\begin{corollary}\label{corollary-boundary-maximum-on-compact-sets}
If \(f\) is continuous on \(\overline U\), holomorphic on bounded \(U\), and \(U\) has compact closure, then \(\max_{\overline U}|f|\) is achieved on \(\partial U\), unless \(f\) is constant.
\end{corollary}

\begin{proof}\label{proof-of-corollary-boundary-maximum-on-compact-sets}
Continuity on the compact closure gives a maximizer. An interior maximizer makes \(f\) constant on its component by the maximum principle. That bounded component has a nonempty boundary, contained in \(\partial U\) because every point of \(U\) has a connected disc in its own component. Continuity gives the same maximum at the boundary. If the maximizer is already on \(\partial U\) there is nothing further to show.
\end{proof}

### Open mapping theorem

\begin{theorem}\label{theorem-open-mapping-theorem}
A nonconstant holomorphic function on a connected domain maps open sets to open sets. Near a zero of order \(m\), one can write \(f(z)-f(a)=(z-a)^m g(z)\) with \(g(a)\ne0\), and the image contains a small disc around \(f(a)\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-open-mapping-theorem}
For \(a\) in the open subset, choose a small closed disc about \(a\) still in that subset, on which the Taylor factor \(g\) of \(f-f(a)\) has no zeros. Such a factor exists since local constancy would imply global constancy. On the boundary let \(\delta=\min|f-f(a)|>0\). If \(|w-f(a)|<\delta/2\), then \(|f-w|>\delta/2\) there, whereas at \(a\) it is smaller than \(\delta/2\). Its minimum on the closed disc lies inside. If \(f-w\) never vanished, the minimum principle would force constancy, a contradiction. Thus the image contains \(D(f(a),\delta/2)\).
\end{proof}

### Schwarz-type estimate

\begin{example}\label{example-schwarz-type-estimate}
If \(|f|\le1\) on the unit disc and \(f(0)=0\), the maximum principle applied to \(f(z)/z\) gives \(|f(z)|\le |z|\). This is the core estimate behind Schwarz's lemma.
\end{example}

### Harmonic parallel

\begin{remark}\label{remark-harmonic-parallel}
The real and imaginary parts of holomorphic functions are harmonic. The maximum principle for holomorphic functions mirrors the maximum principle for harmonic functions.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Maximum modulus and its strong form

\begin{theorem}[maximum modulus]\label{theorem-maximum-modulus}
If a
holomorphic \(f\) on a domain \(\Omega\) has a local maximum of \(|f|\), then
\(f\) is constant.
\end{theorem}

\begin{proof}\label{proof-1}
Let \(z_0\) be a local maximum
and choose a contained circle. The mean-value formula gives
\[
f(z_0)=\frac1{2\pi}\int_0^{2\pi}f(z_0+re^{it})\,\mathrm{d}t.
\]
The triangle inequality and maximality force equality throughout. Equality in
the complex triangle inequality implies the boundary values all have the same
argument and modulus as \(f(z_0)\), hence are equal. Cauchy's formula then makes
\(f\) constant inside the disc; the identity theorem extends constancy over
\(\Omega\).
\end{proof}

\begin{corollary}[minimum modulus]\label{corollary-minimum-modulus}
If \(f\) is holomorphic and nonvanishing on a connected domain and \(|f|\) has a local minimum, then \(f\) is constant.
Apply the maximum principle to \(1/f\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-minimum-modulus}
The reciprocal is holomorphic everywhere on the domain by nonvanishing. Since \(x\mapsto 1/x\) decreases on positive numbers, the assumed local minimum gives an interior local maximum of \(|1/f|\). The preceding result makes \(1/f\) constant, hence also \(f\).
\end{proof}

### A local proof of openness {#open-mapping-theorem-1}

\begin{theorem}\label{theorem-open-mapping-theorem-2}
A nonconstant holomorphic map
sends open sets to open sets.
\end{theorem}

\begin{proof}\label{proof-2}
Fix \(z_0\) and write
\[
f(z)-f(z_0)=(z-z_0)^mg(z),\qquad g(z_0)\ne0.
\]
Choose a small circle on which
\(|f(z)-f(z_0)|\ge\delta>0\). For \(|w-f(z_0)|<\delta\), Rouché's theorem
shows \(f(z)-w\) has the same number \(m\) of zeros inside as
\(f(z)-f(z_0)\). Hence every such \(w\) is in the image. A proof avoiding
Rouché uses the minimum principle on \(f-w\).
\end{proof}

### Boundary maximum and uniqueness

If \(\Omega\) is bounded, \(f\) is continuous on \(\overline\Omega\), and
holomorphic inside, then
\[
\max_{\overline\Omega}|f|=\max_{\partial\Omega}|f|.
\]
Applied to differences, this gives uniqueness for many boundary-value
problems. For harmonic \(u\), apply the holomorphic maximum principle locally
to \(e^{f}\) when a harmonic conjugate exists, or use the harmonic mean-value
property directly.

### Subharmonic logarithms

Where \(f\ne0\), \(\log|f|\) is harmonic; across zeros it is subharmonic.
The maximum principle is therefore part of a broader potential-theoretic fact:
a subharmonic function cannot have a strict interior maximum. Jensen's formula
later turns the logarithmic singularities at zeros into a quantitative counting
identity.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \(|z|\le1\), \(|2+z|\le3\) and equality holds at 1. The maximum lies on the boundary.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the minimum of the same modulus.

\begin{hint}
Use the reverse triangle inequality.
\end{hint}

\begin{solution}
The modulus is at least \(2-|z|\ge1\), attained at \(-1\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on local analytic behavior, residues and series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
