---
layout: note-detail
breadcrumb_child_label_en: "20. Self-concordance and interior-point Newton methods"
breadcrumb_child_label_fr: "20. Auto-concordance et méthodes de point intérieur de Newton"
breadcrumb_child_label_zh: "20. 自协调与内点牛顿方法"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/line-search-trust-regions/"
note_next_url: "/notes/optimization/proximal-maps-moreau-envelopes/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Use a barrier to approach a boundary.
{: .note-learning-goal}

Ordinary Lipschitz-Hessian analysis uses a fixed Euclidean scale and is not
well adapted to logarithmic barriers, whose curvature diverges near the
boundary. Self-concordance controls the third derivative relative to the local
Hessian metric and makes Newton's method quantitatively invariant to this
changing scale.

### Self-concordance in the local Hessian norm

\begin{definition}\label{definition-self-concordance-in-the-local-hessian-norm}
A \(C^3\) convex
function \(F\) on an open convex domain is self-concordant if
\[
|D^3F(x)[h,h,h]|
\le2\bigl(D^2F(x)[h,h]\bigr)^{3/2}
\qquad(x,h).
\]
When \(H_x=\nabla^2F(x)\succ0\), define
\[
\|h\|_x=(h^\top H_xh)^{1/2},\qquad
\|u\|_{x,*}=(u^\top H_x^{-1}u)^{1/2}.
\]
\end{definition}

\begin{theorem}[Hessian variation]\label{theorem-hessian-variation}
If \(F\) is
self-concordant and \(\|h\|_x<1\), then
\[
(1-\|h\|_x)^2H_x
\preceq H_{x+h}
\preceq(1-\|h\|_x)^{-2}H_x.
\]
\end{theorem}

\begin{proof}
For a fixed direction \(v\),
let \(\phi(t)=v^\top H_{x+th}v\). Polarization of the self-concordance
inequality yields
\[
|\phi'(t)|\le2\|h\|_{x+th}\phi(t).
\]
Applying the defining inequality first to
\(h^\top H_{x+th}h\) shows
\(\|h\|_{x+th}\le\|h\|_x/(1-t\|h\|_x)\).
Integrating the differential inequality for
\(\log\phi(t)\) from \(0\) to \(1\) gives the two matrix bounds.
\end{proof}

### Newton decrement and damped steps

\begin{definition}\label{definition-newton-decrement-and-damped-steps}
The Newton direction
and decrement are
\[
p_N(x)=-H_x^{-1}\nabla F(x),\qquad
\lambda(x)=\|p_N(x)\|_x
=\|\nabla F(x)\|_{x,*}.
\]
\end{definition}

\begin{theorem}[Self-concordant Newton estimates]\label{theorem-self-concordant-newton-estimates}
Let \(F\) be closed, strictly convex, and self-concordant, with minimizer
\(x^\star\). If \(\lambda(x)<1\), then
\[
F(x)-F(x^\star)
\le-\lambda(x)-\log(1-\lambda(x)).
\]
The damped step
\[
x^+=x+\frac1{1+\lambda(x)}p_N(x)
\]
satisfies
\[
F(x)-F(x^+)
\ge\lambda(x)-\log(1+\lambda(x)).
\]
Once \(\lambda(x)\) is sufficiently small, the full Newton step is
feasible and its next decrement is of order \(\lambda(x)^2\).
\end{theorem}

\begin{proof}
Assume positive definite Hessians. On the segment in direction \(h\), put \(r=\|h\|_x\) and \(v(t)=\|h\|_{x+th}\). Self-concordance gives \(|v'|\le v^2\) for \(r>0\). Integrating the reciprocal yields \(r/(1+tr)\le v(t)\le r/(1-tr)\), the upper bound for \(tr<1\). Integrate \(v(t)^2\) with weight \(1-t\) in Taylor's formula. Above the linear tangent the increase is at least \(r-\log(1+r)\) and, for \(r<1\), at most \(-r-\log(1-r)\). A segment of local length below one stays feasible, since otherwise the upper bound stays finite up to an excluded boundary point, contradicting closedness on the open effective domain.

For the minimizer the linear term is at least \(-\lambda r\) by duality. Maximizing \(\lambda r-r+\log(1+r)\) over \(r\ge0\) gives \(r=\lambda/(1-\lambda)\) and the first estimate. For the damped displacement \(r=\lambda/(1+\lambda)\) the linear term is \(-\lambda r\). Insert it into the upper bound to obtain the stated decrease.

For a full step \(p\) with \(\lambda<1\), \(\nabla F(x)+H_xp=0\). The new gradient is \(\int_0^1(H_{x+tp}-H_x)p\,dt\). The preceding Hessian comparison bounds its old dual norm by \(\lambda\int_0^1[(1-t\lambda)^{-2}-1]\,dt=\lambda^2/(1-\lambda)\). Changing to the new dual norm costs at most another factor \(1/(1-\lambda)\). This is quadratic near zero. A zero decrement means \(p=0\) and all estimates hold directly.
\end{proof}

### Logarithmic barriers and the central path

For a convex problem
\[
\min_x f(x)\quad\text{subject to}\quad g_i(x)\le0,
\]
the logarithmic barrier is
\[
\Phi(x)=-\sum_{i=1}^m\log(-g_i(x))
\]
on the strict interior. For \(t>0\), the central point \(x(t)\) minimizes
\[
tf(x)+\Phi(x).
\]
Its first-order equation is
\[
t\nabla f(x(t))
+\sum_{i=1}^m\frac{-1}{g_i(x(t))}\nabla g_i(x(t))=0.
\]
Defining \(\lambda_i(t)=-1/(t g_i(x(t)))>0\) turns this into dual
stationarity, with
\[
\lambda_i(t)(-g_i(x(t)))=\frac1t.
\]
Thus the aggregate complementarity gap is \(m/t\).

\begin{proposition}[Barrier suboptimality]\label{proposition-barrier-suboptimality}
For a convex
problem satisfying Slater's condition, a central point satisfies
\[
0\le f(x(t))-f^\star\le\frac mt.
\]
\end{proposition}

\begin{proof}
The multipliers
\(\lambda_i(t)\) are dual feasible and stationarity makes \(x(t)\) minimize
the Lagrangian. Weak duality gives
\[
f^\star\ge
\inf_x\mathcal L(x,\lambda(t))
=\mathcal L(x(t),\lambda(t))
=f(x(t))+\sum_i\lambda_i(t)g_i(x(t))
=f(x(t))-\frac mt.
\]
Primal feasibility gives the other inequality.
\end{proof}

### Polynomial complexity of path following

A \(\nu\)-self-concordant barrier permits a short-step path-following
method to increase the central-path parameter by a factor
\(1+O(\nu^{-1/2})\) while restoring centrality with a bounded number of Newton
steps. Reaching duality gap \(\varepsilon\) therefore requires
\[
O\!\left(\sqrt\nu\log\frac{\nu}{\varepsilon}\right)
\]
Newton iterations. For the standard logarithmic barrier of \(m\) scalar
inequalities, \(\nu\) is of order \(m\). The Hessian metric becomes singular at
the boundary, so the local unit ball remains inside the feasible domain and
guides iterates through its interior.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(x-\mu\log x\) on \(x>0\) with \(\mu>0\), stationarity gives \(x=\mu\) and positive curvature.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace \(x\) in the linear term by \(3x\).

\begin{hint}
Set the derivative to zero.
\end{hint}

\begin{solution}
The derivative is \(3-\mu/x\) and vanishes at \(\mu/3\). Strict convexity gives the minimum.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Boyd and Vandenberghe, *Convex Optimization*, Chapters 9 and 11 on Newton steps and barrier methods.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
