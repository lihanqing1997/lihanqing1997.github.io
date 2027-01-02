---
layout: note-detail
breadcrumb_child_label_en: "20. Variational methods"
breadcrumb_child_label_fr: "20. Méthodes variationnelles"
breadcrumb_child_label_zh: "20. 变分方法"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/semigroup-methods/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Recover an Euler equation from energy.
{: .note-learning-goal}

Variational methods solve differential equations by identifying solutions
as minimizers or critical points of an energy. Compactness supplies a limit,
lower semicontinuity preserves the energy inequality, and differentiation of
the functional recovers the equation.

### The direct method

\begin{theorem}[direct method]\label{theorem-direct-method}
Let \(X\) be
a reflexive Banach space and \(J:X\to(-\infty,\infty]\) be proper, coercive,
and sequentially weakly lower semicontinuous. Then \(J\) attains its minimum.
\end{theorem}

\begin{proof}\label{proof-1}
Choose a minimizing sequence
\((u_k)\). Coercivity makes it bounded. Reflexivity gives a weakly convergent
subsequence \(u_{k_j}\rightharpoonup u\). Weak lower semicontinuity yields
\[
J(u)\le\liminf_{j\to\infty}J(u_{k_j})=\inf_XJ,
\]
so \(u\) is a minimizer.
\end{proof}

\begin{example}[Poisson equation]\label{example-poisson-equation}
On
\(H_0^1(\Omega)\), define
\[
J(u)=\frac12\int_\Omega|\nabla u|^2\,\mathrm{d}x
-\int_\Omega fu\,\mathrm{d}x.
\]
Poincaré's inequality makes \(J\) coercive, convexity makes it weakly lower
semicontinuous, and the direct method gives a minimizer. For every
\(v\in H_0^1(\Omega)\),
\[
0=\left.\frac{\mathrm{d}}{\mathrm{d}t}J(u+tv)\right|_{t=0}
=\int_\Omega\nabla u\cdot\nabla v\,\mathrm{d}x-\int_\Omega fv\,\mathrm{d}x,
\]
which is precisely the weak form of \(-\Delta u=f\).
\end{example}

### Euler-Lagrange equations

\begin{proposition}\label{proposition-euler-lagrange-equations}
If
\[
J(u)=\int_\Omega L(x,u,\nabla u)\,\mathrm{d}x
\]
and \(u\) is a smooth local minimizer with fixed boundary values, then
\[
L_z(x,u,\nabla u)
-\operatorname{div}L_p(x,u,\nabla u)=0.
\]
\end{proposition}

\begin{proof}\label{proof-2}
For
\(\varphi\in C_c^\infty(\Omega)\), differentiate
\(J(u+t\varphi)\) at \(t=0\):
\[
0=\int_\Omega
\bigl(L_z\varphi+L_p\cdot\nabla\varphi\bigr)\,\mathrm{d}x
=\int_\Omega
\bigl(L_z-\operatorname{div}L_p\bigr)\varphi\,\mathrm{d}x.
\]
The fundamental lemma of the calculus of variations gives the equation.
\end{proof}

Strict convexity of \(J\) implies uniqueness of the minimizer. Convexity
also turns the first-order condition into a global one:
\[
0\in\partial J(u)
\quad\Longleftrightarrow\quad
J(v)\ge J(u)\ \text{for all }v.
\]

### Eigenvalues through constrained minimization

\begin{theorem}[first Dirichlet eigenvalue]\label{theorem-first-dirichlet-eigenvalue}
For a bounded domain,
\[
\lambda_1=\min_{\substack{u\in H_0^1(\Omega)\\u\ne0}}
\frac{\int_\Omega|\nabla u|^2\,\mathrm{d}x}
{\int_\Omega|u|^2\,\mathrm{d}x}
\]
is attained, and a minimizer satisfies
\[
-\Delta u=\lambda_1u
\]
weakly. It may be chosen positive and \(\lambda_1\) is simple on a connected
domain.
\end{theorem}

\begin{proof}\label{proof-3}
Normalize a minimizing
sequence by \(\|u_k\|_2=1\). It is bounded in \(H_0^1\), hence converges weakly
there and, by Rellich compactness, strongly in \(L^2\). The limit retains
unit norm and minimizes by weak lower semicontinuity. A Lagrange multiplier
gives the eigenvalue equation. Positivity follows by replacing \(u\) with
\(|u|\); the strong maximum principle and the standard quotient argument
give strict positivity and simplicity.
\end{proof}

### Critical points beyond minima

\begin{theorem}[mountain-pass principle]\label{theorem-mountain-pass-principle}
Let \(J\in C^1(X,\mathbb R)\) satisfy the Palais-Smale compactness condition.
Suppose \(J(0)=0\), \(J\ge\alpha>0\) on \(\|u\|=r\), and
\(J(e)<0\) for some \(\|e\|>r\). Then
\[
c=\inf_{\gamma(0)=0,\,\gamma(1)=e}\max_{t\in[0,1]}J(\gamma(t))
\]
is a critical value of \(J\), with \(c\ge\alpha\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-mountain-pass-principle}
Use continuous paths in a real Banach space. Every path crosses the radius-\(r\) sphere by continuity, so \(c\ge\alpha\) and the line segment gives a finite upper bound. Suppose no critical point lies at level \(c\). Then there are \(\delta,\eta>0\) with \(2\delta<c\) and \(\|J'\|\ge2\eta\) on the band \(|J-c|<2\delta\). Otherwise a sequence of values tending to \(c\) with derivatives tending to zero would have a convergent subsequence by Palais–Smale, producing a critical point.

At each point of the band choose a unit vector \(v\) with \(J'v>\eta\) on a neighborhood by continuity. Construct a locally Lipschitz field \(V\) by averaging these vectors using a locally finite open refinement of the neighborhoods and weights equal to distances to the complements, normalized by their sum. Metric spaces are paracompact. Thus \(\|V\|\le1\) and \(J'V\ge\eta\). Multiply by a Lipschitz cutoff in \(J\) equal to one at distance at most \(\delta\) from \(c\) and zero beyond \(3\delta/2\). Extend by zero outside the band.

The negative field generates a continuous flow for every finite forward time by local Lipschitz continuity and bounded speed, which gives a Cauchy limit at any finite endpoint. Energy never increases and decreases at rate at least \(\eta\) in the inner band. Flow a path with maximum below \(c+\delta/2\) for time \(2\delta/\eta\). Both endpoints are fixed because their energies are nonpositive. Every point finishes at energy at most \(c-\delta/2\), since otherwise it stayed in the inner band for the full time. This contradicts the defining infimum.
\end{proof}

The geometry forces every path from \(0\) to \(e\) over an energy barrier.
The Palais-Smale condition prevents an almost-critical sequence at that
height from escaping or oscillating without a convergent subsequence.
Semilinear elliptic equations often possess both a minimizing solution and a
second mountain-pass solution.

### Gradient flows and compactness defects

The evolution
\[
u_t\in-\partial J(u)
\]
is the gradient flow of \(J\). Formally,
\[
\frac{\mathrm{d}}{\mathrm{d}t}J(u(t))
=-\|u_t(t)\|^2\le0.
\]
Heat flow is the \(L^2\)-gradient flow of Dirichlet energy; nonlinear
diffusions arise from other convex energies and metrics.

On unbounded domains or at critical Sobolev exponents, bounded minimizing
sequences need not be compact. They may translate, vanish, or split into
separated packets. Concentration-compactness isolates these alternatives and
replaces a false compactness assertion with a precise analysis of the lost
mass.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \(H_0^1(0,1)\) the energy \(\int[(u')^2/2-u]\) has directional derivative \(\int(u'v'-v)\), giving \(-u''=1\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the minimizer and justify optimality.

\begin{hint}
Integrate twice and expand the energy.
\end{hint}

\begin{solution}
The zero-endpoint solution is \(x(1-x)/2\). Adding \(v\) changes energy by \(\int(v')^2/2\) because the linear term vanishes. Equality forces \(v=0\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Evans, *Partial Differential Equations*, 2nd ed., Chapter 8 on the calculus of variations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
