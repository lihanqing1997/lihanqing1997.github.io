---
layout: note-detail
breadcrumb_child_label_en: "44. Brownian motion and PDEs"
breadcrumb_child_label_fr: "44. Mouvement brownien et EDP"
breadcrumb_child_label_zh: "44. 布朗运动与偏微分方程"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/multidimensional-brownian-motion/"
note_next_url: "/notes/probability-theory/continuous-time-martingales-local-martingales/"
note_kind: chapter
note_chapter: 44
---
{% capture lesson %}

**Learning goal.** Turn boundary data into a Brownian exit expectation and check uniqueness by stopping.
{: .note-learning-goal}

Brownian transition probabilities form the heat semigroup, and Brownian stopping transforms boundary data into harmonic functions. Ito's formula translates the Laplacian into infinitesimal expected change; Feynman-Kac adds killing and source terms. Probability thereby supplies both representations and uniqueness arguments for elliptic and parabolic PDEs.

### The heat kernel

\begin{definition}\label{definition-the-heat-kernel}
For bounded measurable \(f\),
\[
P_tf(x)=\mathbb E_xf(B_t)
=\int_{\mathbb R^d}f(y)p_t(x,y)\,\mathrm{d} y,
\]
where
\[
p_t(x,y)
=(2\pi t)^{-d/2}
\exp\!\left(-\frac{\|y-x\|^2}{2t}\right).
\]
\end{definition}

\begin{proposition}[Gaussian semigroup]\label{proposition-gaussian-semigroup}
\[
p_{t+s}(x,z)
=
\int_{\mathbb R^d}p_t(x,y)p_s(y,z)\,\mathrm{d} y,
\]
and consequently \(P_{t+s}=P_tP_s\).
\end{proposition}

\begin{proof}
The sum of independent
\(N_d(0,tI_d)\) and \(N_d(0,sI_d)\) vectors is
\(N_d(0,(t+s)I_d)\). Convolution of their densities gives the kernel identity, and Fubini gives the operator identity.
\end{proof}

\begin{theorem}[heat equation]\label{theorem-heat-equation}
If \(f\) is bounded and continuous, then for \(t>0\),
\[
u(t,x)=P_tf(x)
\]
is smooth and satisfies
\[
\partial_tu=\frac12\Delta u,
\qquad
u(t,\cdot)\to f
\]
locally uniformly at continuity points as \(t\downarrow0\).
\end{theorem}

\begin{proof}
Direct differentiation of the Gaussian density gives
\[
\partial_tp_t(x,y)=\frac12\Delta_xp_t(x,y).
\]
For \(t\ge\varepsilon>0\), every derivative is dominated by an integrable polynomial times a Gaussian, so differentiation under the integral is valid. Approximate-identity convergence of \(p_t\) gives the initial condition.
\end{proof}

### The Brownian generator

\begin{theorem}\label{theorem-the-brownian-generator}
For
\(f\in C_b^2(\mathbb R^d)\) with uniformly continuous second derivatives,
\[
\lim_{t\downarrow0}
\left\|
\frac{P_tf-f}{t}-\frac12\Delta f
\right\|_\infty=0.
\]
\end{theorem}

\begin{proof}
Taylor's formula gives, uniformly in \(x\),
\[
f(x+h)
=f(x)+\nabla f(x)^\top h
+\frac12h^\top\nabla^2f(x)h+r(x,h),
\]
with \(r(x,h)=o(\|h\|^2)\) uniformly as \(h\to0\). Put
\(h=\sqrt t\,Z\), \(Z\sim N_d(0,I_d)\). The linear term has mean zero and
\[
\mathbb E[h^\top\nabla^2f(x)h]
=t\,\operatorname{tr}\nabla^2f(x)=t\Delta f(x).
\]
Split the remainder on \(\{\|h\|\le\delta\}\) and its Gaussian tail to show
\(\sup_x\mathbb E|r(x,h)|=o(t)\).
\end{proof}

### Harmonic measure and the Dirichlet problem

\begin{definition}\label{definition-harmonic-measure-and-the-dirichlet-problem}
For an open domain
\(D\subset\mathbb R^d\), let
\[
\tau_D=\inf\{t\ge0:B_t\notin D\}.
\]
The exit distribution
\[
\omega_D^x(A)=P_x(B_{\tau_D}\in A)
\]
on \(\partial D\) is harmonic measure.
\end{definition}

\begin{theorem}[probabilistic Dirichlet representation]\label{theorem-probabilistic-dirichlet-representation}
Let \(D\) be bounded and regular for Brownian motion, and let \(g\in C(\partial D)\). Then
\[
u(x)=\mathbb E_xg(B_{\tau_D})
=\int_{\partial D}g(y)\omega_D^x(\mathrm{d} y)
\]
is harmonic in \(D\), continuous on \(\overline D\), and equals \(g\) on the boundary. It is the unique function with these properties.
\end{theorem}

\begin{proof}
If \(U\Subset D\) and
\(\tau_U\) is its exit time, the strong Markov property gives
\[
u(x)
=\mathbb E_x[
\mathbb E_{B_{\tau_U}}g(B_{\tau_D})]
=\mathbb E_xu(B_{\tau_U}).
\]
For a ball centered at \(x\), rotation invariance makes the exit point uniform on its sphere. Exit is almost surely finite since one Brownian coordinate reaches any fixed positive displacement. The resulting spherical mean-value property implies harmonicity: averaging it over radii against a smooth radial mollifier shows that \(u\) equals its smooth convolution locally. Then the second-order Taylor expansion averaged over the sphere cancels the linear terms and gives \(r^2\Delta u(x)/(2d)+o(r^2)=0\), hence \(\Delta u(x)=0\). Boundary regularity gives
\(B_{\tau_D}\to z\) in probability when \(x\to z\in\partial D\), so continuity of \(g\) yields the boundary value. If \(v\) is another solution, then
\(v(B_{t\wedge\tau_D})\) is a bounded martingale by Ito's formula. Optional stopping gives
\(v(x)=\mathbb E_xg(B_{\tau_D})=u(x)\).
\end{proof}

\begin{corollary}[mean-value property]\label{corollary-mean-value-property}
If \(h\) is harmonic on a neighborhood of the closed ball
\(\overline B(x,r)\), then
\[
h(x)
=
\mathbb E_xh(B_{\tau_{B(x,r)}})
=
\frac1{|\partial B(x,r)|}
\int_{\partial B(x,r)}h(y)\,\mathrm{d}S(y).
\]
\end{corollary}

\begin{proof}
Optional stopping gives the first equality. Rotational invariance of Brownian motion makes its exit point from a ball centered at \(x\), when started at \(x\), uniform on the sphere, giving the second.
\end{proof}

### The Poisson problem and occupation time

\begin{theorem}\label{theorem-the-poisson-problem-and-occupation-time}
Suppose \(D\) is bounded with smooth boundary and \(f\) is Hölder continuous on its closure. Then
\[
u(x)=\mathbb E_x\int_0^{\tau_D}f(B_s)\,\mathrm{d} s
\]
solves
\[
-\frac12\Delta u=f\quad\text{in }D,
\qquad
u=0\quad\text{on }\partial D.
\]
\end{theorem}

\begin{proof}
We import classical Dirichlet existence for Poisson's equation on a smooth bounded domain with Hölder data (Gilbarg and Trudinger, *Elliptic Partial Differential Equations of Second Order*, Theorem 6.14). The Laplacian has constant uniformly elliptic coefficients, and the zero boundary data are smooth, so the result gives a bounded classical solution \(v\) continuous up to the boundary. This analytic existence input lets us prove the probabilistic representation without assuming smoothness of the expectation.

Stop first at time \(t\) or on leaving compact interior domains exhausting \(D\). Itô's martingale term has bounded integrand there. The stopped times increase to \(t\wedge\tau_D\) because each pre-exit path segment is compact inside \(D\). Bounded convergence yields
\[
v(x)=E_xv(B_{t\wedge\tau_D})+E_x\int_0^{t\wedge\tau_D}f(B_s)\,\mathrm{d}s.
\]
The exit time is bounded above by exit from a containing ball, whose mean is finite by Chapter 43. Thus \(\|f\|_\infty\tau_D\) dominates the integrals. As \(t\to\infty\), the boundary term vanishes by continuity and boundedness. The representation identifies \(v=u\), also proving uniqueness.
\end{proof}

### Feynman-Kac formula

\begin{theorem}\label{theorem-feynman-kac-formula}
Let \(V,f\in C_b^2(\mathbb R^d)\), with bounded continuous derivatives through order two. Define
\[
u(t,x)
=
\mathbb E_x\!\left[
\exp\!\left\{-\int_0^tV(B_s)\,\mathrm{d} s\right\}
f(B_t)\right].
\]
Then \(u\) solves
\[
\partial_tu
=\frac12\Delta u-Vu,
\qquad u(0,x)=f(x).
\]
\end{theorem}

\begin{proof}
Write \(B_s=x+W_s\) with \(W\) starting at zero. On a bounded time interval, differentiating the exponential weight and terminal function twice in \(x\) produces bounded terms, since all coefficient derivatives through order two are bounded and the weight is bounded by \(e^{T\|V\|_\infty}\). Dominated convergence gives two continuous spatial derivatives, jointly continuous in \(t,x\) by path continuity. The initial value follows at \(t=0\).

Splitting the Brownian path at \(h\) gives
\[
u(t+h,x)=E_x[e^{-\int_0^h V(B_s)\,\mathrm{d}s}u(t,B_h)].
\]
Subtract \(u(t,x)\) and divide by \(h\). The unweighted expectation difference tends to \(\Delta u(t,x)/2\) by Itô's formula for the fixed spatial function and bounded convergence. The weight difference divided by \(h\) tends almost surely to \(-V(x)\) by continuity, bounded for \(h\le1\) by \(\|V\|_\infty e^{\|V\|_\infty}\). Thus the right derivative equals the displayed PDE expression. For \(t>0\) replace \(t\) by \(t-h\) in the calculation. Joint continuity of the spatial derivatives and the same bounds give the identical left derivative. This proves the equation.
\end{proof}

For a general diffusion, the Laplacian is replaced by its generator
\(b^\top\nabla+\frac12\operatorname{tr}(a\nabla^2)\). The same martingale calculation is the basic bridge from stochastic differential equations to elliptic and parabolic PDEs.

\begin{workedexample}[Linear boundary interpolation]\label{application-44}
On \((0,3)\) with endpoint values two and eight, the probability of exiting at three from \(x\) is \(x/3\) by bounded stopping of the position. The expected boundary value is \(2(1-x/3)+8x/3=2+2x\), with zero second derivative.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-44}
Find the expected exit time on \((0,3)\) and identify its generator equation.

\begin{hint}
Use the stopped squared position minus elapsed time.
\end{hint}

\begin{solution}
At exit \(EB_\tau^2=9(x/3)=3x\). Stop first at \(\tau\wedge n\). Positions are bounded and times increase, so dominated and monotone convergence give \(E\tau=3x-x^2\). This function vanishes at both endpoints and half its second derivative is \(-1\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 2.
- Karatzas and Shreve, Brownian Motion and Stochastic Calculus, 2nd ed., Chapter 4, for PDE representations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
