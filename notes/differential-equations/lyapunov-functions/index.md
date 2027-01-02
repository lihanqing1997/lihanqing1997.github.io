---
layout: note-detail
breadcrumb_child_label_en: "8. Lyapunov functions"
breadcrumb_child_label_fr: "8. Fonctions de Lyapunov"
breadcrumb_child_label_zh: "8. 李雅普诺夫函数"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/stability-of-equilibria/"
note_next_url: "/notes/differential-equations/invariant-manifolds/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Test a candidate Lyapunov function.
{: .note-learning-goal}

A Lyapunov function proves stability without solving the differential
equation. It is an energy-like scalar whose derivative along trajectories has
a controlled sign.

### Direct stability theorem

\begin{theorem}[Lyapunov]\label{theorem-lyapunov}
Let \(x^*=0\), and
suppose \(V\in C^1\) near zero satisfies
\[
V(0)=0,\qquad V(x)>0\ (x\ne0),\qquad
\dot V(x)=\nabla V(x)^\top f(x)\le0.
\]
Then zero is stable. If \(\dot V(x)<0\) for \(x\ne0\), zero is asymptotically
stable.
\end{theorem}

\begin{proof}
Given a small sphere of radius
\(\varepsilon\), compactness makes
\[
m_\varepsilon=\min_{\|x\|=\varepsilon}V(x)>0.
\]
Choose \(\delta\) so \(V(x_0)<m_\varepsilon\) for \(\|x_0\|<\delta\). Since
\(V\) is nonincreasing, the trajectory cannot cross the sphere, proving
stability. If \(\dot V<0\), a precompact trajectory has omega-limit set on
which \(V\) is constant; strict negativity forces that set to be \(\{0\}\),
giving convergence.
\end{proof}

### Exponential estimates

\begin{proposition}\label{proposition-exponential-estimates}
If locally
\[
c_1\|x\|^2\le V(x)\le c_2\|x\|^2,
\qquad
\dot V(x)\le-c_3\|x\|^2,
\]
then
\[
\|x(t)\|
\le\sqrt{\frac{c_2}{c_1}}
e^{-c_3t/(2c_2)}\|x_0\|.
\]
\end{proposition}

\begin{proof}
\(\dot V\le-(c_3/c_2)V\), so
\(V(t)\le e^{-c_3t/c_2}V(0)\). Apply the quadratic bounds and take square
roots.
\end{proof}

### LaSalle invariance principle

\begin{theorem}[LaSalle]\label{theorem-lasalle}
Let \(K\) be compact
and positively invariant, and let \(\dot V\le0\) on \(K\). Every trajectory in
\(K\) approaches the largest invariant subset of
\[
E=\{x\in K:\dot V(x)=0\}.
\]
\end{theorem}

\begin{proof}
\(V(\phi_t(x))\) is
nonincreasing and bounded below, hence converges. On the omega-limit set it must
be constant by invariance and continuity, so \(\dot V=0\) there. The omega-limit
set is invariant and lies in \(E\), proving approach to its largest invariant
subset.
\end{proof}

### Quadratic functions for linear systems

\begin{theorem}\label{theorem-quadratic-functions-for-linear-systems}
A matrix \(A\) is Hurwitz if
and only if for every \(Q\succ0\) there is a unique \(P\succ0\) satisfying
\[
A^\top P+PA=-Q.
\]
\end{theorem}

\begin{proof}
If \(A\) is Hurwitz, define
\[
P=\int_0^\infty e^{tA^\top}Qe^{tA}\,\mathrm{d}t.
\]
The integral converges, is positive definite, and differentiation under the
integral gives the equation. Uniqueness follows by integrating the homogeneous
identity. Conversely, \(V=x^\top Px\) has
\(\dot V=-x^\top Qx<0\), giving exponential stability and hence Hurwitz
spectrum.
\end{proof}

### Constructing Lyapunov functions

Mechanical energy, entropy, relative entropy, and distance to an invariant
set are common candidates. Sum-of-squares programming searches polynomial
certificates but supplies sufficient, not necessary, conditions at fixed
degree. Converse Lyapunov theorems show asymptotic stability implies existence
of a Lyapunov function under regularity, though it may not have a simple closed
form.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(x'=-x+y,y'=-y\), \(V=x^2+y^2\) has derivative \(-2V+2xy\le-V\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Bound distance from zero after time \(t\).

\begin{hint}
Integrate the scalar inequality.
\end{hint}

\begin{solution}
Since \((e^tV)'\le0\), \(V(t)\le e^{-t}V(0)\). Taking square roots gives distance at most \(e^{-t/2}\) times its initial value.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Perko, *Differential Equations and Dynamical Systems*, Chapters 2 and 4 on local behavior and bifurcations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
