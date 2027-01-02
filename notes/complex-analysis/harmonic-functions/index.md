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

\begin{proof}\label{proof-of-proposition-harmonic-conjugates}
Consider \(g=u_x-iu_y\). The two Cauchy–Riemann equations for \(g\) are \(u_{xx}=-u_{yy}\) and \(u_{xy}=u_{yx}\). They hold by harmonicity and continuous second derivatives. Thus \(g\) is holomorphic and has a primitive \(F\) by simple connectedness. The gradient of \(\operatorname{Re}F\) is \((\operatorname{Re}g,-\operatorname{Im}g)=(u_x,u_y)\). Subtracting a real constant from \(F\) therefore gives real part \(u\). The imaginary part is the desired \(v\) and satisfies \(v_x=-u_y\), \(v_y=u_x\).
\end{proof}

### Mean value property

\begin{theorem}\label{theorem-mean-value-property}
A harmonic function equals its average over every sufficiently small circle centered at the point. Conversely, a continuous function with the mean value property is harmonic.
\end{theorem}

\begin{proof}\label{proof-of-theorem-mean-value-property}
On a disc with closure inside the domain, take the real part of the circle formula for a holomorphic function with real part \(u\). For the converse take any such closed disc and let \(v\) be the Poisson solution for the boundary values of \(u\), constructed below independently of this converse. Then \(w=u-v\) vanishes on the boundary and has the mean value property for sufficiently small circles at every interior point. If its maximum were positive, it would be attained inside.

At each maximizer all sufficiently small circles consist entirely of maximizers, since a continuous function bounded above by its average must equal that average everywhere on the circle. The interior maximizer set is therefore open and relatively closed, forcing constancy on the disc and contradicting the zero boundary values. Apply the same argument to \(-w\) to get \(w=0\). Thus \(u=v\) is harmonic locally and hence on the domain.
\end{proof}

### Maximum principle

\begin{corollary}\label{corollary-maximum-principle}
A nonconstant harmonic function has no interior maximum or minimum. Apply the mean value property: if the average equals an extreme value, the function must be locally constant.
\end{corollary}

\begin{proof}\label{proof-of-corollary-maximum-principle}
At a local maximum choose a disc where \(u\le u(a)\). On each smaller concentric circle the mean equals \(u(a)\), so by continuity every point on it has that value. Thus \(u\) is constant near \(a\). The holomorphic function \(u_x-iu_y\) now vanishes on an open set, so it vanishes on the whole connected domain by identity. A zero gradient gives constancy. Replace \(u\) by \(-u\) for a minimum.
\end{proof}

### Poisson integral formula

\begin{theorem}\label{theorem-poisson-integral-formula}
For continuous boundary data \(\varphi\) on the unit circle, the harmonic solution in the disc is \[ u(re^{i\theta})=\frac{1}{2\pi}\int_0^{2\pi}P_r(\theta-t)\varphi(e^{it})\,\mathrm{d}t, \] where \(P_r\) is the Poisson kernel.
\end{theorem}

\begin{proof}\label{proof-of-theorem-poisson-integral-formula}
For \(z=re^{i\theta}\) and \(\zeta=e^{it}\),
\[
P_r(\theta-t)=\operatorname{Re}\frac{\zeta+z}{\zeta-z}
=\frac{1-r^2}{|\zeta-z|^2}.
\]
The fraction is holomorphic in \(z\) with expansion \(1+2\sum_{k\ge1}(z/\zeta)^k\), uniformly convergent for \(|z|\le s<1\). Integrating against continuous real boundary data thus gives the real part of a holomorphic power series, which is harmonic. The kernel is positive, and its normalized integral is one because each nonconstant Fourier term has integral zero.

Fix a boundary point \(\eta\). Subtract \(\varphi(\eta)\) using the unit integral. By continuity, on a sufficiently short arc around \(\eta\) the absolute difference of the data is at most \(\epsilon\). The contribution from this arc is bounded by \(\epsilon\). On the complement \(|\zeta-\eta|\ge\delta>0\), so for \(|z-\eta|<\delta/2\) the kernel is at most \(4(1-|z|^2)/\delta^2\). The data are bounded and this part tends to zero. The limit is therefore \(\varphi(\eta)\) along every approach. The difference of two solutions vanishes on the boundary and is harmonic inside. Its maximum and minimum principles give uniqueness.
\end{proof}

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

\begin{proof}\label{proof-1}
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

\begin{proof}\label{proof-of-theorem-mean-value-and-maximum-principles}
Take the real part of the holomorphic mean formula on a slightly larger disc containing the closed disc in question. Conversely, on each such disc let \(v\) be the Poisson integral of the continuous boundary values after rescaling to the unit disc. The difference \(u-v\) is continuous up to the boundary, has the small-circle average property and vanishes on the boundary. The preceding maximum argument for functions with that average property rules out positive maxima and negative minima, so \(u=v\). Such discs cover the domain, giving harmonicity.
\end{proof}

Only continuity and the local averaging identity were assumed in the converse. Differentiability follows from the Poisson representation.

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

\begin{proof}\label{proof-2}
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

\begin{proof}\label{proof-3}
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
