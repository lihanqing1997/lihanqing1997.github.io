---
layout: note-detail
breadcrumb_child_label_en: "18. Conservation laws"
breadcrumb_child_label_fr: "18. Lois de conservation"
breadcrumb_child_label_zh: "18. 守恒律"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/wave-equation/"
note_next_url: "/notes/differential-equations/semigroup-methods/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Determine a shock speed.
{: .note-learning-goal}

Conservation laws describe quantities transported through space without
being created or destroyed. Even smooth initial data can form discontinuities,
so weak solutions and an additional entropy principle are essential.

### Weak formulation and jump condition

\begin{definition}\label{definition-weak-formulation-and-jump-condition}
A bounded function \(u\)
is a weak solution of
\[
u_t+\partial_x f(u)=0,\qquad u(x,0)=u_0(x),
\]
if for every \(\varphi\in C_c^\infty(\mathbb R\times[0,\infty))\),
\[
\int_0^\infty\!\!\int_{\mathbb R}
\bigl(u\varphi_t+f(u)\varphi_x\bigr)\,\mathrm{d}x\,\mathrm{d}t
+\int_{\mathbb R}u_0(x)\varphi(x,0)\,\mathrm{d}x=0.
\]
\end{definition}

\begin{proposition}[Rankine-Hugoniot]\label{proposition-rankine-hugoniot}
If a
piecewise smooth weak solution jumps from \(u_-\) to \(u_+\) across
\(x=s(t)\), then
\[
s'(t)[u]=[f(u)],\qquad
s'(t)=\frac{f(u_+)-f(u_-)}{u_+-u_-}.
\]
\end{proposition}

\begin{proof}
Integrate the conservation law
over a thin spacetime control volume crossing the curve. Flux through the two
vertical sides converges to \(f(u_-)-f(u_+)\), while transport through the
moving interface contributes \(s'(t)(u_+-u_-)\). Vanishing of the total
boundary flux gives the identity.
\end{proof}

### Characteristics and shock formation

Where \(u\) is smooth,
\[
u_t+f'(u)u_x=0.
\]
Along \(x'(t)=f'(u)\), one has \(u'=0\). Thus the characteristic starting at
\(\xi\) is
\[
x(t)=\xi+t f'(u_0(\xi)),\qquad u(x(t),t)=u_0(\xi).
\]
Differentiation gives
\[
u_x(x(t),t)=
\frac{u_0'(\xi)}
{1+t f''(u_0(\xi))u_0'(\xi)}.
\]
For convex \(f\), negative initial slope can make the denominator vanish in
finite time: characteristics cross and a shock forms.

### Entropy solutions

\begin{definition}[Kruzhkov]\label{definition-kruzhkov}
A weak
solution is an entropy solution if, for every \(k\in\mathbb R\),
\[
\partial_t|u-k|
+\partial_x\!\left[
\operatorname{sgn}(u-k)(f(u)-f(k))
\right]\le0
\]
in distributions.
\end{definition}

For a convex flux, this condition excludes expansion shocks. A shock from
\(u_-\) to \(u_+\) is admissible precisely when characteristics enter it:
\[
f'(u_+)\le
\frac{f(u_+)-f(u_-)}{u_+-u_-}
\le f'(u_-).
\]
This is the Lax condition.

\begin{theorem}[Kruzhkov contraction]\label{theorem-kruzhkov-contraction}
For
\(u_0,v_0\in L^1\cap L^\infty\) and locally Lipschitz flux, assume the scalar entropy solutions are bounded on each finite time strip and continuous in time into \(L^1(\mathbb R)\), including their stated initial traces. Then
\[
\|u(t)-v(t)\|_{L^1(\mathbb R)}
\le \|u_0-v_0\|_{L^1(\mathbb R)}.
\]
Hence the entropy solution is unique and depends continuously on its data.
\end{theorem}

\begin{proof}
Write \(q(a,b)=\operatorname{sgn}(a-b)(f(a)-f(b))\). This symmetric function equals \(f(\max(a,b))-f(\min(a,b))\), hence is Lipschitz on bounded ranges. Let \(\psi\) be smooth, nonnegative and compactly supported at positive times. Use the four-variable test
\[
\Phi=\psi((x+y)/2,(t+s)/2)\rho_\epsilon(x-y)\rho_\epsilon(t-s)
\]
where \(\rho_\epsilon\) is a nonnegative smooth unit-mass mollifier supported in \((-\epsilon,\epsilon)\). For small \(\epsilon\) the support stays away from initial time. Fix \(y,s\), use \(k=v(y,s)\) in the inequality for \(u\), and integrate in \(y,s\). Reverse the roles and add. All integrands are integrable by compact support and boundedness. In the resulting integral
\[
\int\!\left[|u(x,t)-v(y,s)|(\partial_t+\partial_s)\Phi+
q(u(x,t),v(y,s))(\partial_x+\partial_y)\Phi\right]\ge0
\]
the paired derivatives cancel derivatives of the mollifiers and leave the corresponding derivatives of \(\psi\).

Change variables to midpoints and differences, with absolute Jacobian one. As differences tend to zero the translated solutions converge in local \(L^1\) by translation continuity. The two Lipschitz integrands therefore converge in local \(L^1\) as well. Averaging the error over differences of size at most \(\epsilon\) bounds it by the supremum of these vanishing translation errors times a fixed derivative bound. Thus \(\int(|u-v|\psi_t+q(u,v)\psi_x)\ge0\).

Take \(\psi=\eta(t)\chi(x/R)\) with \(\eta\ge0\) smooth compactly supported in positive time and \(0\le\chi\le1\) smooth compactly supported and one near zero. The flux term has absolute value at most
\(L\|\chi'\|_\infty R^{-1}\int\eta(t)\|u(t)-v(t)\|_1\,\mathrm{d}t\),
which vanishes by time continuity on compact intervals. Dominated convergence yields \(\int D(t)\eta'(t)\,\mathrm{d}t\ge0\) for \(D(t)=\|u(t)-v(t)\|_1\). Mollify the indicator of \([a,b]\) for \(0<a<b\) in time. Its derivative is a positive bump at \(a\) minus one at \(b\), so continuity gives \(D(a)\ge D(b)\). Let \(a\downarrow0\) and use the initial traces.
\end{proof}

### The Riemann problem

\begin{example}\label{example-the-riemann-problem}
For a strictly convex flux
and data \(u_0=u_L\) on \(x<0\), \(u_0=u_R\) on \(x>0\): if \(u_L>u_R\), the
entropy solution is a shock moving with
\[
\sigma=\frac{f(u_L)-f(u_R)}{u_L-u_R}.
\]
If \(u_L<u_R\), it is the rarefaction
\[
u(x,t)=
\begin{cases}
u_L,&x/t\le f'(u_L),\\
(f')^{-1}(x/t),&f'(u_L)<x/t<f'(u_R),\\
u_R,&x/t\ge f'(u_R).
\end{cases}
\]
The Burgers flux \(f(u)=u^2/2\) makes these formulas explicit.
\end{example}

For systems \(U_t+F(U)_x=0\), each eigenvalue of \(DF(U)\) defines a
characteristic family. Genuine nonlinearity, linear degeneracy, interacting
waves, and loss of a universal entropy theory make the system case
substantially harder.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With Burgers flux \(u^2/2\), states 3 and 1 give speed \((9/2-1/2)/(3-1)=2\). Characteristic speeds 3 and 1 point into the shock.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Reverse the states. Is the jump still entropic?

\begin{hint}
Compare the speeds in spatial order.
\end{hint}

\begin{solution}
The quotient still gives two. Now left speed one and right speed three point away, so the entropy solution uses a rarefaction instead.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Evans, *Partial Differential Equations*, 2nd ed., Chapter 3 on first-order equations and conservation laws.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
