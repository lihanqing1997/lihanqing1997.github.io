---
layout: note-detail
breadcrumb_child_label_en: "5. Flows and phase portraits"
breadcrumb_child_label_fr: "5. Flots et portraits de phase"
breadcrumb_child_label_zh: "5. 流与相图"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/gronwall-inequalities/"
note_next_url: "/notes/differential-equations/linear-systems-with-constant-coefficients/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Identify an orbit invariant.
{: .note-learning-goal}

For an autonomous system
\[
\dot x=f(x),
\]
uniqueness turns solutions into a local action of time on state space. Phase
portraits describe orbits geometrically, independent of their time
parametrization.

### Local and global flows

\begin{definition}\label{definition-local-and-global-flows}
Let
\(\phi_t(x)\) denote the solution at time \(t\) starting from \(x\), wherever
defined. It is a local flow if
\[
\phi_0(x)=x,\qquad
\phi_{t+s}(x)=\phi_t(\phi_s(x))
\]
whenever both sides are defined.
\end{definition}

\begin{proof}[Proof of the flow law.]\label{proof-1}
Both
\(t\mapsto\phi_{t+s}(x)\) and
\(t\mapsto\phi_t(\phi_s(x))\) solve the same autonomous initial-value problem
at \(t=0\) with value \(\phi_s(x)\). Uniqueness makes them equal.
\end{proof}

If every solution exists for all \(t\in\mathbb R\), the vector field is
complete and \(\phi_t\) is a one-parameter group of homeomorphisms; for
\(f\in C^k\), these are \(C^k\) diffeomorphisms.

### Variational equation and flow Jacobian

\begin{theorem}\label{theorem-variational-equation-and-flow-jacobian}
If \(f\in C^1\), the derivative
\[
J(t,x)=D_x\phi_t(x)
\]
solves
\[
\dot J(t,x)=Df(\phi_t(x))J(t,x),\qquad J(0,x)=I.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Differentiate the integral
equation
\[
\phi_t(x)=x+\int_0^tf(\phi_s(x))\,\mathrm{d}s
\]
with respect to \(x\), justified by differentiable dependence on initial data.
\end{proof}

\begin{corollary}[Liouville formula]\label{corollary-liouville-formula}
\[
\det J(t,x)
=\exp\left(
\int_0^t\operatorname{div}f(\phi_s(x))\,\mathrm{d}s
\right).
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-liouville-formula}
The derivative of the flow solves \(J'=Df(\phi_t(x))J\) with \(J(0)=I\). It is invertible by differentiating the inverse local flow identity. Jacobi's formula gives \((\det J)'=\det J\,\operatorname{tr}(J^{-1}Df\,J)=\det J\,\operatorname{div}f(\phi_t(x))\) by cyclicity. The scalar equation with initial determinant one integrates to the claimed exponential.
\end{proof}

This follows from Jacobi's determinant formula. Divergence-free flows
preserve volume; negative divergence contracts it.

### Orbits, equilibria, and periodic trajectories

An equilibrium satisfies \(f(x^*)=0\). A nonstationary orbit is
\(\{\phi_t(x):t\in I_x\}\). In the plane, uniqueness prevents distinct orbits
from crossing. A periodic orbit has \(\phi_T(x)=x\) for some least
\(T>0\). Its stability is studied by the derivative of a Poincaré return map,
which removes the neutral direction along the orbit.

### Omega-limit sets

For a forward precompact orbit,
\[
\omega(x)=
\bigcap_{T>0}\overline{\{\phi_t(x):t\ge T\}}
\]
is nonempty, compact, connected, and invariant. It records asymptotic states.
A strict Lyapunov function forces omega-limit sets into the set where its
derivative vanishes.

### Poincaré--Bendixson in the plane

For a \(C^1\) planar flow, a nonempty compact omega-limit set containing no
equilibrium is a periodic orbit. This strong classification is special to two
dimensions; in dimension three, recurrent sets and chaotic dynamics are
possible.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(x'=-y,y'=x\), differentiating \(x^2+y^2\) gives \(-2xy+2yx=0\). Trajectories lie on circles.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the trajectory from \((0,1)\).

\begin{hint}
Rotate the initial vector.
\end{hint}

\begin{solution}
The pair \((-\sin t,\cos t)\) has the prescribed derivative and initial value. Its radius stays one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Teschl, *Ordinary Differential Equations and Dynamical Systems*, Chapter 2 on initial values, comparison and continuation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
