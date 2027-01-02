---
layout: note-detail
breadcrumb_child_label_en: "9. De Rham cohomology"
breadcrumb_child_label_fr: "9. Cohomologie de de Rham"
breadcrumb_child_label_zh: "9. de Rham 上同调"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/stokes-theorem/"
note_next_url: "/notes/differential-geometry/lie-derivative-and-cartan-formula/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Detect a nonzero cohomology class.
{: .note-learning-goal}

De Rham cohomology measures the global failure of closed forms to be exact.
It converts differential equations into topological invariants while
retaining concrete representatives that can be integrated.

### The de Rham complex

\begin{definition}\label{definition-the-de-rham-complex}
Since
\(\mathrm{d}^2=0\), the sequence
\[
0\to\Omega^0(M)\xrightarrow{\mathrm{d}}\Omega^1(M)
\xrightarrow{\mathrm{d}}\cdots\xrightarrow{\mathrm{d}}\Omega^n(M)\to0
\]
is a cochain complex. Its \(k\)-th cohomology is
\[
H_{\mathrm{dR}}^k(M)
=\frac{\ker(\mathrm{d}:\Omega^k\to\Omega^{k+1})}
{\operatorname{im}(\mathrm{d}:\Omega^{k-1}\to\Omega^k)}.
\]
\end{definition}

The wedge product descends to cohomology because
\(\mathrm{d}\) is a graded derivation, making
\(H_{\mathrm{dR}}^\bullet(M)\) a graded-commutative algebra.

\begin{proposition}\label{proposition-the-de-rham-complex}
If \(M\) is connected,
\(H_{\mathrm{dR}}^0(M)\cong\mathbb R\).
\end{proposition}

\begin{proof}
A zero-form \(f\) is closed
exactly when \(\mathrm{d}f=0\), hence when it is locally constant. On a
connected manifold it is constant. There are no exact zero-forms other than
zero.
\end{proof}

### Homotopy invariance

\begin{theorem}\label{theorem-homotopy-invariance}
Smoothly homotopic maps
\(f_0,f_1:M\to N\) induce the same homomorphism on de Rham cohomology.
Consequently homotopy-equivalent manifolds have isomorphic de Rham
cohomology.
\end{theorem}

\begin{proof}
For a homotopy
\(F:M\times[0,1]\to N\), integration along the interval defines an operator
\(K:\Omega^k(N)\to\Omega^{k-1}(M)\) satisfying
\[
f_1^*-f_0^*=\mathrm{d}K+K\mathrm{d}.
\]
If \(\omega\) is closed, the difference
\(f_1^*\omega-f_0^*\omega=\mathrm{d}(K\omega)\) is exact, so the induced
cohomology classes agree.
\end{proof}

### Computations

\begin{example}[circle]\label{example-circle}
Every one-form on
\(S^1\) is closed. The map
\[
[\omega]\longmapsto\int_{S^1}\omega
\]
is an isomorphism \(H_{\mathrm{dR}}^1(S^1)\cong\mathbb R\). Its kernel
consists of exact forms: lift \(\omega\) to a periodic form \(a(t)\,\mathrm{d}t\)
and integrate \(a\); zero period makes the primitive periodic.
\end{example}

\begin{theorem}[Mayer-Vietoris]\label{theorem-mayer-vietoris}
If
\(M=U\cup V\), there is a long exact sequence
\[
\cdots\to H^{k-1}(U\cap V)\to H^k(M)\to
H^k(U)\oplus H^k(V)\to H^k(U\cap V)\to\cdots.
\]
\end{theorem}

A partition of unity produces the cochain-level splitting behind this
sequence. Applying it to two contractible arcs of \(S^1\), or to hemispheres
of \(S^n\), gives
\[
H_{\mathrm{dR}}^k(S^n)\cong
\begin{cases}
\mathbb R,&k=0,n,\\
0,&\text{otherwise}.
\end{cases}
\]

### Integration and topology

\begin{theorem}[de Rham]\label{theorem-de-rham}
Integration over
smooth singular cycles induces an isomorphism
\[
H_{\mathrm{dR}}^k(M)\cong H^k_{\mathrm{sing}}(M;\mathbb R).
\]
\end{theorem}

Thus a differential invariant defined using charts and derivatives depends
only on the underlying topology. For a compact oriented \(n\)-manifold,
integration identifies \(H_{\mathrm{dR}}^n(M)\cong\mathbb R\), and Poincaré
duality pairs \(H^k\) nondegenerately with \(H^{n-k}\) through
\(([\alpha],[\beta])\mapsto\int_M\alpha\wedge\beta\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On the unit circle the restriction of \(x\,\mathrm dy-y\,\mathrm dx\) is closed by dimension. Its integral is \(2\pi\), ruling out exactness.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What happens on the circle with one point removed?

\begin{hint}
Choose a continuous angle.
\end{hint}

\begin{solution}
A smooth angle branch exists there. Its differential is the restricted form, so the restricted class is zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Smooth Manifolds*, 2nd ed., Chapters 14–17 on forms, integration and cohomology.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
