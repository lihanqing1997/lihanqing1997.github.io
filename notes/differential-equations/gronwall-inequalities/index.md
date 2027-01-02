---
layout: note-detail
breadcrumb_child_label_en: "4. Gronwall inequalities"
breadcrumb_child_label_fr: "4. Inégalités de Gronwall"
breadcrumb_child_label_zh: "4. 格朗沃尔不等式"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/maximal-solutions-and-blow-up/"
note_next_url: "/notes/differential-equations/flows-and-phase-portraits/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Control growth by Grönwall.
{: .note-learning-goal}

Gronwall inequalities turn integral or differential error estimates into
explicit bounds. They are the basic mechanism for uniqueness, continuous
dependence, global existence, and numerical convergence.

### Integral Gronwall inequality

\begin{theorem}\label{theorem-integral-gronwall-inequality}
Let \(u\ge0\) be continuous on
\([t_0,T]\), let \(a\ge0\), and let \(b\ge0\) be integrable. If
\[
u(t)\le a+\int_{t_0}^tb(s)u(s)\,\mathrm{d}s,
\]
then
\[
u(t)\le a\exp\left(\int_{t_0}^tb(s)\,\mathrm{d}s\right).
\]
\end{theorem}

\begin{proof}\label{proof-1}
Put
\[
v(t)=a+\int_{t_0}^tb(s)u(s)\,\mathrm{d}s.
\]
Then \(u\le v\) and
\[
v'(t)=b(t)u(t)\le b(t)v(t).
\]
Where \(v>0\),
\((\log v)'\le b\). Integrate and use \(v(t_0)=a\). The case \(a=0\)
follows by replacing \(a\) with \(\varepsilon\) and letting
\(\varepsilon\downarrow0\).
\end{proof}

### Inhomogeneous form

\begin{theorem}\label{theorem-inhomogeneous-form}
If
\[
u(t)\le a(t)+\int_{t_0}^tb(s)u(s)\,\mathrm{d}s,
\]
for \(t\ge t_0\) with continuous functions \(u,a,b\), \(b\ge0\) and \(a\) nonnegative and nondecreasing, then
\[
u(t)\le a(t)
\exp\left(\int_{t_0}^tb(s)\,\mathrm{d}s\right).
\]
More generally, variation of constants gives
\[
u(t)\le a(t)+
\int_{t_0}^t
a(s)b(s)
\exp\left(\int_s^tb(r)\,\mathrm{d}r\right)\mathrm{d}s
\]
under suitable regularity.
\end{theorem}

\begin{proof}\label{proof-of-theorem-inhomogeneous-form}
Write \(v(t)=\int_{t_0}^t b(s)u(s)\,ds\). Nonnegativity of \(b\) gives \(v'\le b(a+v)\). Multiply by \(e^{-\int_{t_0}^t b}\) to bound the derivative of the weighted \(v\) by \(ab\) times the same weight. Integrate from \(t_0\), where \(v=0\), undo the weight and insert \(u\le a+v\). This proves the integral formula without requiring monotonicity of \(a\). When \(a\) is nondecreasing replace \(a(s)\) in the integral by \(a(t)\). The remaining integral equals \(e^{\int_{t_0}^t b}-1\) by differentiating the exponential in its lower endpoint.
\end{proof}

### Bellman--Gronwall kernel form

If
\[
u(t)\le a(t)+\int_{t_0}^tk(t,s)u(s)\,\mathrm{d}s
\]
with a nonnegative Volterra kernel, repeated substitution produces a resolvent
series. Fractional kernels
\((t-s)^{\alpha-1}\) lead to Mittag--Leffler rather than exponential bounds.
The ordinary exponential is special to a constant first-order accumulation
rate.

### Discrete Gronwall

\begin{theorem}\label{theorem-discrete-gronwall}
If
\[
u_n\le a+\sum_{j=0}^{n-1}h_jb_ju_j,
\qquad u_n,a,b_j,h_j\ge0,
\]
then
\[
u_n\le a\prod_{j=0}^{n-1}(1+h_jb_j)
\le a\exp\left(\sum_{j=0}^{n-1}h_jb_j\right).
\]
\end{theorem}

\begin{proof}\label{proof-2}
Define \(v_n=a+\sum_{j<n}h_jb_ju_j\). Then \(v_0=a\) and \(u_n\le v_n\). Nonnegativity of \(h_nb_n\) gives
\[
v_{n+1}=v_n+h_nb_nu_n\le(1+h_nb_n)v_n.
\]
Iterating through the nonnegative factors yields \(u_n\le v_n\le a\prod_{j<n}(1+h_jb_j)\). Bounding each factor by \(\exp(h_jb_j)\) proves the exponential estimate.
\end{proof}

### ODE stability estimate

If \(f\) is \(L\)-Lipschitz and \(x,y\) solve the same ODE with different
initial conditions, then
\[
\|x(t)-y(t)\|\le e^{L|t-t_0|}\|x_0-y_0\|.
\]
The bound can be sharpened using a one-sided Lipschitz constant
\[
\langle f(x)-f(y),x-y\rangle
\le\mu\|x-y\|^2,
\]
which for \(t\ge t_0\) yields a factor \(e^{\mu(t-t_0)}\). Indeed, differentiating \(e^{-2\mu(t-t_0)}\|x(t)-y(t)\|^2\) gives a nonpositive derivative by the displayed inequality. Compare its value at \(t_0\) and take square roots. A negative \(\mu\) gives contraction.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For nonnegative continuous \(u\) with \(u(t)\le2+3\int_0^t u(s)\,\mathrm ds\), Grönwall gives \(u(t)\le2e^{3t}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the initial constant by zero. Can \(u\) become positive?

\begin{hint}
Use the same estimate.
\end{hint}

\begin{solution}
The upper bound becomes zero. Nonnegativity then forces \(u\) to vanish everywhere on the interval.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Teschl, *Ordinary Differential Equations and Dynamical Systems*, Chapter 2 on initial values, comparison and continuation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
