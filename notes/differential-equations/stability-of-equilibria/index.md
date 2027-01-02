---
layout: note-detail
breadcrumb_child_label_en: "7. Stability of equilibria"
breadcrumb_child_label_fr: "7. Stabilité des équilibres"
breadcrumb_child_label_zh: "7. 平衡点稳定性"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/linear-systems-with-constant-coefficients/"
note_next_url: "/notes/differential-equations/lyapunov-functions/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Check stability beyond linearization.
{: .note-learning-goal}

Let \(x^*\) be an equilibrium of the autonomous system
\(\dot x=f(x)\). Stability concerns all nearby trajectories; attraction concerns
their long-time limits. These are logically distinct.

### Lyapunov, asymptotic, and exponential stability

\begin{definition}\label{definition-lyapunov-asymptotic-and-exponential-stability}
\(x^*\) is Lyapunov stable
if for every \(\varepsilon>0\) there is \(\delta>0\) such that
\[
\|x_0-x^*\|<\delta
\Longrightarrow
\|\phi_t(x_0)-x^*\|<\varepsilon
\quad(t\ge0).
\]
It is asymptotically stable if it is stable and nearby trajectories converge to
\(x^*\). It is exponentially stable if
\[
\|\phi_t(x_0)-x^*\|
\le M e^{-\alpha t}\|x_0-x^*\|
\]
locally.
\end{definition}

### Linearization principle

\begin{theorem}\label{theorem-linearization-principle}
Suppose \(f\in C^1\),
\(f(x^*)=0\), and \(A=Df(x^*)\).

1. If every eigenvalue of \(A\) has negative real part, \(x^*\) is locally exponentially stable.
2. If \(A\) has an eigenvalue with positive real part, \(x^*\) is unstable.
\end{theorem}

\begin{proof}[Proof of the stable case.]
Translate
\(x^*=0\) and write
\[
f(x)=Ax+r(x),\qquad \|r(x)\|=o(\|x\|).
\]
Choose a positive definite \(P\) solving
\[
A^\top P+PA=-I.
\]
For \(V(x)=x^\top Px\),
\[
\dot V=-\|x\|^2+2x^\top Pr(x).
\]
Near zero, the remainder is at most \(\tfrac12\|x\|^2\), so
\(\dot V\le-cV\). Integration gives exponential decay. For an unstable
eigenvalue, an invariant-cone or unstable-manifold argument produces
arbitrarily small initial points that leave a fixed neighborhood.
\end{proof}

### The inconclusive center case

If all eigenvalues have nonpositive real parts and some have zero real part,
linearization alone is inconclusive. The scalar systems
\[
\dot x=-x^3,\qquad
\dot x=x^3
\]
both have zero derivative at the origin; the first is asymptotically stable and
the second unstable. Nonlinear terms on the center manifold decide.

### Orbital stability

A periodic orbit cannot be asymptotically stable as an individual phase
point because time translation gives a neutral tangent direction. Orbital
stability measures distance to the whole orbit. Floquet multipliers of the
Poincaré map determine transverse stability; one trivial multiplier equals one
for the flow direction.

### Input-to-state stability

For a forced system
\[
\dot x=f(x,u),
\]
input-to-state stability asks for
\[
\|x(t)\|
\le\beta(\|x_0\|,t)+\gamma(\|u\|_\infty),
\]
with \(\beta\) decaying in time. This separates decay of initial conditions
from persistent forcing and is the nonlinear analogue of stable
variation-of-constants bounds.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(x'=-x^3\), the linearization at zero vanishes. Yet \((x^2)'=-2x^4<0\) away from zero, yielding asymptotic stability.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Reverse the sign. Is zero stable?

\begin{hint}
Track a positive start.
\end{hint}

\begin{solution}
Solving gives \(x(t)=x_0/\sqrt{1-2x_0^2t}\). Every positive start eventually leaves any fixed small neighborhood, so zero is unstable.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Perko, *Differential Equations and Dynamical Systems*, Chapters 2 and 4 on local behavior and bifurcations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
