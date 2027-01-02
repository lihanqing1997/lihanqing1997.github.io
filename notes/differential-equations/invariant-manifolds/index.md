---
layout: note-detail
breadcrumb_child_label_en: "9. Invariant manifolds"
breadcrumb_child_label_fr: "9. Variétés invariantes"
breadcrumb_child_label_zh: "9. 不变流形"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/lyapunov-functions/"
note_next_url: "/notes/differential-equations/bifurcations/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Find the stable set of a saddle.
{: .note-learning-goal}

Invariant manifolds organize nonlinear dynamics near equilibria by
separating directions of exponential contraction, expansion, and neutral
motion.

### Hyperbolic splitting

Let \(f(0)=0\) and \(A=Df(0)\) have no eigenvalues on the imaginary axis.
Then
\[
\mathbb R^d=E^s\oplus E^u,
\]
where generalized eigenspaces in \(E^s\) have negative real parts and those in
\(E^u\) positive real parts.

\begin{theorem}[stable manifold]\label{theorem-stable-manifold}
If
\(f\in C^k\), \(k\ge1\), there are local \(C^k\) manifolds
\(W_{\mathrm{loc}}^s,W_{\mathrm{loc}}^u\) through zero such that
\[
T_0W_{\mathrm{loc}}^s=E^s,\qquad
T_0W_{\mathrm{loc}}^u=E^u.
\]
They are locally invariant; points on \(W^s\) converge exponentially to zero
forward in time, and points on \(W^u\) do so backward in time.
\end{theorem}

\begin{proof}
Write \(f(x)=Ax+F(x)\) with \(F(0)=DF(0)=0\). Cut \(F\) off smoothly outside a radius-\(2r\) ball, unchanged inside radius \(r\). Its global Lipschitz constant tends to zero with \(r\), since differentiating the cutoff costs \(O(1/r)\) times \(\sup_{\|x\|\le2r}\|F(x)\|=o(r)\). Jordan form gives constants \(M,a>0\) bounding the stable forward and unstable backward propagators with their projections by \(Me^{-at}\) for \(t\ge0\).

On continuous forward paths use \(\|x\|_b=\sup_{t\ge0}e^{bt}\|x(t)\|\) with \(0<b<a\). The two integrals below have combined Lipschitz bound \(M\operatorname{Lip}(F)[1/(a-b)+1/(a+b)]\) by integrating the weighted exponentials. Make this less than one half. Banach's theorem gives a unique path for each stable initial coordinate \(\xi\), bounded in norm by \(2M\|\xi\|\). For small \(\xi\) it stays within the unmodified ball. Differentiating the integral equations gives the original ODE.

The path operator is \(C^k\) in path and parameter. Its path derivatives are pointwise derivatives of \(F\) under the same bounded integrals. The derivatives are uniformly continuous and bounded after cutoff, and products of decaying increments still satisfy the chosen weight. The derivative of identity minus this operator is invertible in the path variable by the geometric series.

Implicit differentiation therefore gives \(C^k\) dependence. At zero the nonlinear derivative vanishes, so the unstable coordinate at time zero has derivative zero. Its graph has tangent \(E^s\). A forward translate of a solution solves the same integral equations for its new stable coordinate, proving local invariance by uniqueness. Reverse time for the unstable graph.
\end{proof}

### Graph-transform mechanism

In coordinates \(x=(\xi,\eta)\in E^s\oplus E^u\), a local stable manifold
is a graph
\[
\eta=h(\xi),\qquad h(0)=0,\quad Dh(0)=0.
\]
For the stable graph use the backward time map on small-slope graphs and restrict to the local chart. Forward contraction in
\(E^s\) and backward contraction in \(E^u\) make this graph transform a
contraction in a suitable function space. Its fixed graph is invariant. This
also proves uniqueness in the class of graphs with the prescribed tangent
space.

### Lyapunov--Perron formulation

Writing
\[
\dot \xi=A_s\xi+F_s(\xi,\eta),\qquad
\dot\eta=A_u\eta+F_u(\xi,\eta),
\]
a stable orbit satisfies
\[
\xi(t)=e^{tA_s}\xi_0
+\int_0^te^{(t-s)A_s}F_s(x(s))\,\mathrm{d}s,
\]
\[
\eta(t)=-
\int_t^\infty e^{(t-s)A_u}F_u(x(s))\,\mathrm{d}s.
\]
This integral operator is a contraction on exponentially weighted trajectories
for a sufficiently small neighborhood. Evaluating \(\eta(0)\) defines the
stable graph.

### Center manifolds

\begin{theorem}[center manifold, local form]\label{theorem-center-manifold-local-form}
At an equilibrium of a \(C^2\) vector field with stable, center and unstable spectral splitting there is a local \(C^1\) invariant graph tangent to \(E^c\). It contains all full trajectories staying in a sufficiently small neighborhood for all positive and negative times. Consequently local equilibria and periodic orbits contained there can be studied on the graph. Stability in transverse directions must also be checked.
\end{theorem}

\begin{proof}
Cut off the nonlinearity \(F\) as above, so its global derivative is arbitrarily small. Let stable forward and unstable backward semigroups have bounds \(Me^{-at}\) and let the center group satisfy \(Me^{b|t|/2}\) by Jordan form, where \(0<2b<a\). With projections included, define on two-sided paths
\[
Tx(t)=e^{tA_c}\xi+
\int_0^t e^{(t-s)A_c}F_c(x(s))\,ds+
\int_{-\infty}^t e^{(t-s)A_s}F_s(x(s))\,ds-
\int_t^\infty e^{(t-s)A_u}F_u(x(s))\,ds .
\]
In the norm \(\sup_t e^{-\beta|t|}\|x(t)\|\) for \(\beta=b,2b\) the Lipschitz constant is at most \(M\operatorname{Lip}(F)[1/(\beta-b/2)+2/(a-\beta)]\). Choose the cutoff radius so both constants are below one half. The fixed path \(x_\xi\) is unique, depends Lipschitz continuously on \(\xi\) in weight \(b\), and differentiating the integrals yields the ODE. Every orbit staying in the small ball satisfies these equations by sending the stable initial time to minus infinity and the unstable terminal time to plus infinity. Time translation preserves membership in the weighted space, giving invariance of the graph \(\xi\mapsto x_\xi(0)\).

For differentiability solve the linearized integral equation with forcing \(e^{tA_c}h\) and \(DF(x_\xi)\) in the integrals. Its solution has weight-\(b\) norm at most \(2M\|h\|\). Subtract it from the path increment. The Taylor remainder is bounded pointwise by a constant times \(\|h\|^2e^{2b|t|}\) because the cutoff second derivative is bounded.

Contraction in weight \(2b\) therefore bounds the remaining path norm by \(C\|h\|^2\). Subtracting two linearized equations gives the same estimate with \(\|h\|^2\) replaced by \(\|h\|\|\xi-\xi'\|\) by the Lipschitz bound on \(DF\). Evaluation at zero proves continuous differentiability, and \(DF(0)=0\) gives exactly the center inclusion as derivative.
\end{proof}

Center manifolds are generally not unique, though their finite Taylor jets
are determined to corresponding order. The reduced vector field is the correct
place to inspect nonlinear terms when linearization has zero real parts.

### Hartman--Grobman theorem

Near a hyperbolic equilibrium, the nonlinear flow is locally topologically
conjugate to \(\dot x=Ax\). The conjugacy is generally only a homeomorphism, so
it preserves orbit structure but not rates, angles, or differentiable
invariants. Stable manifolds refine this topological statement with smooth
geometry.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(x'=-x,y'=2y\) the solutions are \(x_0e^{-t},y_0e^{2t}\). Convergence to zero requires \(y_0=0\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the unstable manifold.

\begin{hint}
Reverse time.
\end{hint}

\begin{solution}
As \(t\to-\infty\) the first component diverges unless \(x_0=0\), while the second always decays. The unstable manifold is the vertical axis.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Perko, *Differential Equations and Dynamical Systems*, Chapters 2 and 4 on local behavior and bifurcations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
