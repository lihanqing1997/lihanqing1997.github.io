---
layout: note-detail
breadcrumb_child_label_en: "10. Bifurcations"
breadcrumb_child_label_fr: "10. Bifurcations"
breadcrumb_child_label_zh: "10. 分岔"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/invariant-manifolds/"
note_next_url: "/notes/differential-equations/distributions-and-weak-derivatives/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Classify a pitchfork.
{: .note-learning-goal}

A bifurcation occurs when the qualitative phase portrait changes as a
parameter crosses a critical value. Nonhyperbolicity is necessary for a local
equilibrium bifurcation: hyperbolic equilibria persist smoothly.

### Persistence of hyperbolic equilibria

\begin{theorem}\label{theorem-persistence-of-hyperbolic-equilibria}
If
\(f(x_0,\mu_0)=0\) and \(D_xf(x_0,\mu_0)\) is invertible, then near
\(\mu_0\) there is a unique smooth equilibrium branch
\(x=x(\mu)\), with unchanged stable and unstable dimensions.
\end{theorem}

\begin{proof}\label{proof-1}
The implicit function theorem
gives the branch. Eigenvalues vary continuously, so none cross the imaginary
axis in a sufficiently small neighborhood.
\end{proof}

### Saddle-node bifurcation

The normal form
\[
\dot x=\mu-x^2
\]
has no equilibria for \(\mu<0\), one nonhyperbolic equilibrium at \(\mu=0\),
and two equilibria \(\pm\sqrt\mu\) for \(\mu>0\), one stable and one unstable.

\begin{theorem}[scalar saddle-node conditions]\label{theorem-scalar-saddle-node-conditions}
If
\[
f(0,0)=0,\quad f_x(0,0)=0,\quad
f_\mu(0,0)\ne0,\quad f_{xx}(0,0)\ne0,
\]
then smooth coordinate and parameter changes reduce the local equilibrium
equation to the saddle-node form up to a nonzero factor.
\end{theorem}

\begin{proof}\label{proof-of-theorem-scalar-saddle-node-conditions}
Assume \(f\) smooth. Since \(f_\mu\ne0\), the implicit function theorem writes equilibria as \(\mu=h(x)\). Differentiating twice gives \(h'(0)=0\) and \(h''(0)=-f_{xx}/f_\mu\ne0\). Taylor with integral remainder gives \(h(x)=x^2 a(x)\) with \(a(0)=h''(0)/2\). Then \(y=x\sqrt{|a(x)|}\) is a smooth local coordinate with nonzero derivative. Factor \(f(x,\mu)=(\mu-h(x))\int_0^1f_\mu(x,h(x)+s(\mu-h(x)))\,ds\). The last factor stays nonzero. The remaining equation is \(\mu=\operatorname{sign}(a(0))y^2\), the saddle-node form after a possible parameter reversal.
\end{proof}

The conditions express a simple fold: the equilibrium equation loses rank
in one direction, varies transversely with the parameter, and has nonzero
quadratic curvature.

### Transcritical and pitchfork bifurcations

Transcritical normal form
\[
\dot x=\mu x-x^2
\]
has branches \(x=0\) and \(x=\mu\) exchanging stability. Pitchfork normal form
\[
\dot x=\mu x-x^3
\]
has a symmetry-forced central branch and two new stable branches for
\(\mu>0\). Without the symmetry, a pitchfork is typically unfolded into
saddle-node behavior; it is not generic among arbitrary one-parameter systems.

### Hopf bifurcation

\begin{theorem}[External result. Hopf, schematic]\label{theorem-hopf-schematic}
Suppose a smooth family of vector fields has a smooth equilibrium branch and its linearization has a simple conjugate pair
\[
\lambda_{1,2}(\mu)=\alpha(\mu)\pm i\omega(\mu),
\qquad
\alpha(0)=0,\quad\alpha'(0)\ne0,\quad\omega(0)\ne0,
\]
while all other eigenvalues have nonzero real part. If the first Lyapunov
coefficient \(l_1\ne0\), a branch of small periodic orbits bifurcates. Its radial stability and the side on which it exists are determined by the signs of \(\alpha'\) and \(l_1\). A positive transverse real part makes the orbit unstable in the full system.
\end{theorem}

**Imported result.** Use the local Hopf theorem in Kuznetsov, [*Andronov–Hopf bifurcation*, multidimensional case](https://www.scholarpedia.org/article/Andronov-Hopf_bifurcation). The center reduction and existence of the periodic branch are the external inputs. Simplicity isolates the two central directions. All other directions are hyperbolic, and nonzero crossing and first Lyapunov coefficients give transversality and nondegeneracy. In the normal form below take \(\beta=\alpha'(0)\) in the chosen time scale. On the branch \(r^2=-\beta\mu/l_1+o(|\mu|)\) must be positive. Differentiating the radial field there gives \(2l_1r^2+o(r^2)\), so a negative coefficient gives radial attraction. Other unstable directions persist transversely.

Center-manifold reduction and normal-form transformations yield the radial
equation
\[
\dot r=r\{\beta\mu+l_1r^2+O(\mu^2+\mu r^2+r^4)\},
\]
from which the periodic-orbit branch follows.

### Normal forms and universality

Near-identity coordinate changes remove nonresonant nonlinear terms. The
remaining resonant coefficients determine local qualitative behavior.
Normal forms are asymptotic models, not globally accurate equations; higher
orders and global invariant manifolds determine what happens away from the
bifurcation neighborhood.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(x'=\mu x-x^3\), positive \(\mu\) gives equilibria \(0,\pm\sqrt\mu\). Their derivatives are \(\mu,-2\mu,-2\mu\), so only the outer equilibria attract.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What occurs for \(\mu<0\)?

\begin{hint}
Factor the vector field.
\end{hint}

\begin{solution}
The equation \(x(\mu-x^2)=0\) has only zero as real solution. Its negative derivative gives local attraction.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Perko, *Differential Equations and Dynamical Systems*, Chapters 2 and 4 on local behavior and bifurcations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
