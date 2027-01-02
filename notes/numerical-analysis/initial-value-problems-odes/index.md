---
layout: note-detail
breadcrumb_child_label_en: "22. Initial value problems for ODEs"
breadcrumb_child_label_fr: "22. Problèmes de Cauchy pour EDO"
breadcrumb_child_label_zh: "22. 常微分方程初值问题"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/secant-quasi-newton-methods/"
note_next_url: "/notes/numerical-analysis/stability-and-stiffness/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Calculate local Euler error.
{: .note-learning-goal}

ODE solvers approximate trajectories of differential equations while controlling local truncation error, global error, and stability.

### Initial value problem

\begin{definition}\label{definition-initial-value-problem}
An initial value problem has the form \(\mathrm{d}y/\mathrm{d}t=f(t,y)\), \(y(t_0)=y_0\). A one-step numerical method constructs approximations \(y_n\approx y(t_n)\) on a grid \(t_n\).
\end{definition}

### Euler methods

\begin{definition}\label{definition-euler-methods}
Forward Euler uses \(y_{n+1}=y_n+h f(t_n,y_n)\). Backward Euler uses \(y_{n+1}=y_n+h f(t_{n+1},y_{n+1})\). The first is explicit; the second requires solving an equation but is much more stable for stiff problems.
\end{definition}

### Local and global error

\begin{proposition}\label{proposition-local-and-global-error}
The local truncation error measures the error made in one step starting from the exact solution. The global error accumulates these local errors through the stability behavior of the method.
\end{proposition}

\begin{proof}\label{proof-of-proposition-local-and-global-error}
For a step map \(\Phi_h\) with Lipschitz bound \(1+Lh\), add and subtract the same step started from the exact value. The error obeys \(e_{j+1}\le(1+Lh)e_j+\tau_j\) where \(\tau_j\) is the local error norm. Iteration gives \(e_n\le e^{Lnh}(e_0+\sum_{j<n}\tau_j)\). Over a fixed time interval local bounds \(Ch^{p+1}\) thus contribute at most a constant times \(h^p\) globally.
\end{proof}

### Runge-Kutta methods

\begin{theorem}\label{theorem-runge-kutta-methods}
Runge-Kutta methods approximate the integral form \(y(t+h)=y(t)+\int_t^{t+h} f(s,y(s))\,\mathrm{d}s\) by several staged slope evaluations. Order conditions determine which Taylor terms are matched.
\end{theorem}

\begin{proof}\label{proof-of-theorem-runge-kutta-methods}
For stages with row sums \(c_i=\sum_j a_{ij}\), smoothness gives \(k_i=f+hc_i(f_t+f_y f)+O(h^2)\) by substituting \(k_j=f+O(h)\) in each stage equation. The update is \(y+h\sum b_i k_i\). Compare to \(y+hf+h^2(f_t+f_y f)/2+O(h^3)\). Matching yields \(\sum b_i=1\) and \(\sum b_i c_i=1/2\) for order two. These conditions are necessary by considering constant and time-linear right sides. They illustrate how staged slope evaluations match the integral expansion.
\end{proof}

### Adaptive step size

\begin{remark}\label{remark-adaptive-step-size}
Embedded Runge-Kutta pairs estimate local error by comparing two orders. Step-size adaptation is essential because trajectory difficulty is usually nonuniform in time.
\end{remark}

<!-- rigorous-expansion-2026 -->

### One-step methods and local truncation error

For \(y'=f(t,y)\), \(y(t_0)=y_0\), a one-step method is
\[
y_{n+1}=y_n+h\Phi(t_n,y_n,h).
\]
Its local truncation error inserts the exact solution:
\[
\tau_{n+1}
=\frac{y(t_{n+1})-y(t_n)}h
-\Phi(t_n,y(t_n),h).
\]
Order \(p\) means \(\tau_{n+1}=O(h^p)\), equivalently one-step defect
\(O(h^{p+1})\).

### Euler convergence

\begin{theorem}\label{theorem-euler-convergence}
Suppose \(f\) is Lipschitz in
\(y\) with constant \(L\), and the exact solution has bounded second derivative.
Explicit Euler,
\[
y_{n+1}=y_n+hf(t_n,y_n),
\]
satisfies on \(0\le t_n-t_0\le T\)
\[
\|y(t_n)-y_n\|
\le
\frac{Mh}{2L}(e^{L(t_n-t_0)}-1)
\]
when \(\|y''\|\le M\), with the \(L=0\) limit understood.
\end{theorem}

\begin{proof}\label{proof-1}
Taylor's theorem and subtraction
give
\[
\|e_{n+1}\|
\le(1+hL)\|e_n\|+\frac M2h^2.
\]
Iterating the recurrence and bounding
\((1+hL)^n\le e^{Lnh}\) yields the result.
\end{proof}

### Runge--Kutta order

An \(s\)-stage Runge--Kutta method has
\[
k_i=f\!\left(t_n+c_ih,
y_n+h\sum_j a_{ij}k_j\right),
\qquad
y_{n+1}=y_n+h\sum_i b_ik_i.
\]
Explicit methods have \(a_{ij}=0\) for \(j\ge i\). Order conditions arise by
matching Taylor expansions indexed by rooted trees. Up to order two,
\[
\sum_i b_i=1,\qquad \sum_i b_ic_i=\frac12.
\]
Classical RK4 satisfies all conditions through order four.

### Embedded error estimation

Embedded pairs share stages but use weights \(b,\widehat b\) of different
orders. Their difference estimates local error:
\[
e_{n+1}^{\mathrm est}
=h\sum_i(b_i-\widehat b_i)k_i.
\]
A controller proposes
\[
h_{\mathrm new}
=\text{safety}\cdot h
\left(\frac{\text{tol}}{\|e^{\mathrm est}\|}\right)^{1/(p+1)}.
\]
Weighted component norms combine absolute and relative scales. Rejected steps
must recompute stages at the smaller step.

### Dense output and events

Interpolation using stage data provides \(y(t)\) between grid points and
locates events \(g(t,y(t))=0\). Event time accuracy depends on both dense-output
order and transversality
\(\mathrm{d} g(t,y(t))/\mathrm{d}t\ne0\); grazing events are ill conditioned and
can be missed without specialized detection.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(y'=y\) from one, Euler gives \(1+h\) while the exact value is \(e^h\). Their difference starts at \(h^2/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compare two half steps to one full step.

\begin{hint}
Multiply the half-step factors.
\end{hint}

\begin{solution}
The new value is \((1+h/2)^2=1+h+h^2/4\). The leading local error halves over this interval.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ascher and Petzold, *Computer Methods for Ordinary Differential Equations and Differential-Algebraic Equations*, sections on one-step and multistep methods, stability and boundary conditions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
