---
layout: note-detail
breadcrumb_child_label_en: "8. Stokes theorem"
breadcrumb_child_label_fr: "8. Théorème de Stokes"
breadcrumb_child_label_zh: "8. 斯托克斯定理"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/orientation-and-integration-on-manifolds/"
note_next_url: "/notes/differential-geometry/de-rham-cohomology/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Evaluate both sides of Stokes' identity.
{: .note-learning-goal}

Stokes' theorem is the global identity behind the fundamental theorem of
calculus, Green's theorem, the divergence theorem, and the classical curl
theorem. Its power is that the same exterior derivative governs all
dimensions.

\begin{theorem}[Stokes]\label{theorem-stokes}
Let \(M\) be an
oriented smooth \(n\)-manifold with boundary and let
\(\omega\in\Omega_c^{n-1}(M)\). Then
\[
\int_M\mathrm{d}\omega=\int_{\partial M}\omega,
\]
where \(\partial M\) has the outward-normal-first orientation.
\end{theorem}

<span id="reduction-to-a-half-space-chart"></span>

\begin{proof}\label{proof-1}
Choose an oriented partition
of unity subordinate to interior charts and boundary charts. By linearity it
suffices to prove the result when \(\omega\) is supported in one chart.

In an interior chart, write
\[
\omega=\sum_{i=1}^n(-1)^{i-1}f_i\,
\mathrm{d}x^1\wedge\cdots\widehat{\mathrm{d}x^i}\cdots
\wedge\mathrm{d}x^n.
\]
Then \(\mathrm{d}\omega=(\sum_i\partial_if_i)\,\mathrm{d}x^1\wedge
\cdots\wedge\mathrm{d}x^n\), whose integral is zero by compact support.

In a boundary chart modeled on
\(\mathbb H^n=\{x^n\ge0\}\), all \(i<n\) terms again integrate to zero. The
remaining term gives, by the one-dimensional fundamental theorem,
\[
\int_{\mathbb H^n}\partial_nf_n\,\mathrm{d}x
=-\int_{\mathbb R^{n-1}}f_n(x',0)\,\mathrm{d}x'.
\]
The induced boundary orientation contributes exactly this sign. Summing the
partition pieces proves the theorem.

To check the orientation, placing \(-\partial_n\) before the first \(n-1\) coordinate vectors contributes \((-1)^n\). The tangential restriction of the last summand already has factor \((-1)^{n-1}\). Their product is \(-1\), agreeing with the lower endpoint in the integral. Compact support and local finiteness reduce the chart sum to finitely many terms.
\end{proof}

### Classical integral theorems

\begin{example}[fundamental theorem]\label{example-fundamental-theorem}
For
\(M=[a,b]\) and a function \(f\),
\[
\int_a^b\mathrm{d}f=f(b)-f(a).
\]
\end{example}

\begin{example}[divergence theorem]\label{example-divergence-theorem}
On an
oriented Riemannian manifold, let \(X\) be a vector field and set
\(\omega=\iota_X\operatorname{vol}_g\). Since
\[
\mathrm{d}\omega=(\operatorname{div}X)\operatorname{vol}_g,
\]
Stokes gives
\[
\int_M\operatorname{div}X\,\mathrm{d}V_g
=\int_{\partial M}\langle X,\nu\rangle\,\mathrm{d}A_g.
\]
\end{example}

### Consequences

\begin{corollary}\label{corollary-consequences}
If \(M\) is compact and
has no boundary, then \(\int_M\mathrm{d}\omega=0\). In particular, an exact
top form cannot have nonzero integral.
\end{corollary}

\begin{proof}\label{proof-of-corollary-consequences}
A smooth form on compact \(M\) is compactly supported. Stokes therefore applies and the integral over the empty boundary is zero. An exact top form is \(d\omega\) for a globally defined form of degree one less, so its integral vanishes by the same identity.
\end{proof}

If a closed curve \(\gamma\) bounds an oriented surface \(S\), then
\[
\int_\gamma\alpha=\int_S\mathrm{d}\alpha.
\]
When no such surface exists, the obstruction is topological rather than a
failure of calculus. This observation leads directly to homology and de Rham
cohomology.

### Manifolds with corners

For piecewise smooth domains, codimension-two faces occur twice with
opposite induced orientations, so they cancel. The slogan
\(\partial^2=0\) is the geometric counterpart of \(\mathrm{d}^2=0\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On the positively oriented unit circle \(\int x\,\mathrm dy=\int_0^{2\pi}\cos^2 t\,\mathrm dt=\pi\), matching the disk area.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Integrate \(y\,\mathrm dx\) on the same boundary.

\begin{hint}
Reverse the wedge order.
\end{hint}

\begin{solution}
The derivative is \(\mathrm dy\wedge\mathrm dx\), the negative area form. The integral is \(-\pi\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Smooth Manifolds*, 2nd ed., Chapters 14–17 on forms, integration and cohomology.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
