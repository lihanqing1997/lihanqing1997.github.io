---
layout: note-detail
breadcrumb_child_label_en: "18. Harmonic functions"
breadcrumb_child_label_fr: "18. Fonctions harmoniques"
breadcrumb_child_label_zh: "18. 调和函数"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/schwarz-lemma-and-automorphisms-of-the-disk/"
note_next_url: "/notes/complex-analysis/riemann-mapping-theorem/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Construct a harmonic conjugate.
{: .note-learning-goal}

### Harmonicity

\begin{definition}\label{definition-harmonicity}
A real-valued \(C^2\) function \(u\) on a plane domain is harmonic if \(\Delta u=u_{xx}+u_{yy}=0\). Real and imaginary parts of holomorphic functions are harmonic because the Cauchy-Riemann equations imply the Laplace equation.
\end{definition}

### Harmonic conjugates

\begin{proposition}\label{proposition-harmonic-conjugates}
On a simply connected domain, every harmonic function \(u\) has a harmonic conjugate \(v\) such that \(u+iv\) is holomorphic. The one-form \(-u_y\,\mathrm{d}x+u_x\,\mathrm{d}y\) is closed, and simply connectedness makes it exact.
\end{proposition}

### Mean value property

\begin{theorem}\label{theorem-mean-value-property}
A harmonic function equals its average over every sufficiently small circle centered at the point. Conversely, a continuous function with the mean value property is harmonic.
\end{theorem}

### Maximum principle

\begin{corollary}\label{corollary-maximum-principle}
A nonconstant harmonic function has no interior maximum or minimum. Apply the mean value property: if the average equals an extreme value, the function must be locally constant.
\end{corollary}

### Poisson integral formula

\begin{theorem}\label{theorem-poisson-integral-formula}
For continuous boundary data \(\varphi\) on the unit circle, the harmonic solution in the disc is \[ u(re^{i\theta})=\frac{1}{2\pi}\int_0^{2\pi}P_r(\theta-t)\varphi(e^{it})\,\mathrm{d}t, \] where \(P_r\) is the Poisson kernel.
\end{theorem}

### Dirichlet problem

\begin{remark}\label{remark-dirichlet-problem}
Harmonic functions connect complex analysis with potential theory. Boundary values determine interior values in well-behaved domains, mirroring Cauchy's boundary representation for holomorphic functions.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Holomorphic and harmonic functions

\begin{proposition}\label{proposition-holomorphic-and-harmonic-functions}
If \(f=u+iv\) is
holomorphic, then
\[
\Delta u=\Delta v=0.
\]
Conversely, every harmonic \(u\) on a simply connected domain has a harmonic
conjugate \(v\), unique up to a constant, such that \(u+iv\) is holomorphic.
\end{proposition}

\begin{proof}
Differentiate Cauchy--Riemann:
\(u_{xx}+u_{yy}=v_{yx}-v_{xy}=0\), and similarly for \(v\). Conversely, the
one-form
\[
\omega=-u_y\,\mathrm{d}x+u_x\,\mathrm{d}y
\]
is closed because
\(\mathrm{d}\omega=(u_{xx}+u_{yy})\,\mathrm{d}x\wedge\mathrm{d}y=0\). On a simply
connected domain it is exact, \(\omega=\mathrm{d}v\), giving Cauchy--Riemann.
\end{proof}

### Mean value and maximum principles

\begin{theorem}\label{theorem-mean-value-and-maximum-principles}
A harmonic function satisfies
\[
u(z_0)=\frac1{2\pi}\int_0^{2\pi}u(z_0+re^{it})\,\mathrm{d}t
\]
on every contained disc. Conversely, a continuous function with the mean-value
property on all sufficiently small discs is harmonic.
\end{theorem}

The forward statement is the real part of Cauchy's formula. For the converse,
compare with the harmonic solution having the same boundary values on a disc;
their difference has zero boundary values and the mean-value maximum principle
forces it to vanish. Smoothness and \(\Delta u=0\) follow.

### Poisson kernel and the disc Dirichlet problem

\begin{theorem}\label{theorem-poisson-kernel-and-the-disc-dirichlet-problem}
For continuous
\(\varphi\) on \(\partial\mathbb D\),
\[
u(re^{i\theta})
=\frac1{2\pi}\int_0^{2\pi}
P_r(\theta-t)\varphi(e^{it})\,\mathrm{d}t,
\]
\[
P_r(\alpha)=\frac{1-r^2}{1-2r\cos\alpha+r^2},
\]
is harmonic in \(\mathbb D\), extends continuously with boundary value
\(\varphi\), and is the unique such solution.
\end{theorem}

\begin{proof}
\(P_r\) is the real part of
\((e^{it}+z)/(e^{it}-z)\), so the integral is harmonic. It is positive,
integrates to one, and concentrates near \(t=\theta\) as \(r\uparrow1\);
uniform continuity of \(\varphi\) proves boundary convergence. Uniqueness is
the maximum principle applied to the difference.
\end{proof}

### Harnack inequalities

\begin{theorem}[Harnack]\label{theorem-harnack}
If \(u\ge0\) is
harmonic on \(\mathbb D\), then
\[
\frac{1-r}{1+r}u(0)
\le u(re^{i\theta})
\le\frac{1+r}{1-r}u(0).
\]
\end{theorem}

\begin{proof}
Apply the Poisson representation
on a larger concentric disc and bound its kernel between
\((1-r)/(1+r)\) and \((1+r)/(1-r)\), then let the larger radius approach one.
\end{proof}

Harnack's principle implies locally bounded sequences of positive harmonic
functions have compactness properties parallel to Montel's theorem.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(u=x^2-y^2\), the derivatives of \(v=2xy\) satisfy \(v_y=u_x\) and \(v_x=-u_y\). The analytic function is \(z^2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find a conjugate of \(u=xy\).

\begin{hint}
Integrate \(v_y=y\).
\end{hint}

\begin{solution}
We get \(v=y^2/2+c(x)\). The other equation gives \(c'(x)=-x\), so \(v=(y^2-x^2)/2\) up to a constant.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapter 4 on harmonic functions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
