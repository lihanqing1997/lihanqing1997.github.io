---
layout: note-detail
breadcrumb_child_label_en: "19. Symplectic manifolds"
breadcrumb_child_label_fr: "19. Variétés symplectiques"
breadcrumb_child_label_zh: "19. 辛流形"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/characteristic-classes/"
note_next_url: "/notes/differential-geometry/holonomy-and-parallel-transport/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Solve a Hamiltonian vector field with a fixed sign convention.
{: .note-learning-goal}

Symplectic geometry studies even-dimensional manifolds carrying a closed,
nondegenerate two-form. The form has no notion of length, yet it determines
Hamiltonian dynamics, volume, canonical coordinates, and powerful global
rigidity.

### Symplectic forms and Darboux coordinates

\begin{definition}\label{definition-symplectic-forms-and-darboux-coordinates}
A symplectic form is
\(\omega\in\Omega^2(M)\) such that
\[
\mathrm{d}\omega=0,\qquad
\omega_p(v,\cdot)=0\Longrightarrow v=0.
\]
A symplectic manifold is a pair \((M^{2n},\omega)\).
\end{definition}

Nondegeneracy forces even dimension and makes
\(\omega^n/n!\) a volume form. The model is
\[
\omega_0=\sum_{i=1}^n\mathrm{d}q^i\wedge\mathrm{d}p_i
\]
on \(\mathbb R^{2n}\) or a cotangent bundle.

\begin{theorem}[Darboux]\label{theorem-darboux}
Around every point
of a symplectic manifold there are coordinates
\((q^1,\ldots,q^n,p_1,\ldots,p_n)\) in which
\[
\omega=\sum_i\mathrm{d}q^i\wedge\mathrm{d}p_i.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-darboux}
Choose a symplectic basis at the point and place it at zero in a chart. Let \(\omega_0\) be the constant form with the same value there. On a star-shaped ball the closed form \(\omega-\omega_0\) equals \(d\alpha\) with \(\alpha_x(v)=\int_0^1 t(\omega-\omega_0)_{tx}(x,v)\,dt\) by the radial homotopy formula. In particular \(\alpha_0=0\). Shrink the ball so that every \(\omega_t=\omega_0+t\,d\alpha\) is nondegenerate for \(0\le t\le1\), by compactness in \(t\).

Solve \(\iota_{X_t}\omega_t=-\alpha\). This smooth field vanishes at zero, so its flow exists through time one on a smaller neighborhood by continuous dependence. Cartan's formula gives \((d/dt)\Phi_t^*\omega_t=\Phi_t^*(d\alpha+d\iota_{X_t}\omega_t)=0\). Thus \(\Phi_1^*\omega=\omega_0\). The inverse flow provides the desired coordinates.
\end{proof}

Unlike Riemannian metrics, symplectic forms have no local curvature
invariants. All of their geometry is global. Moser's path method proves the
theorem by solving \(\iota_{X_t}\omega_t=-\alpha_t\) so that the flow of
\(X_t\) pulls a varying form \(\omega_t\) back to a fixed one.

### Hamiltonian vector fields

\begin{definition}\label{definition-hamiltonian-vector-fields}
For
\(H\in C^\infty(M)\), nondegeneracy defines \(X_H\) by
\[
\iota_{X_H}\omega=-\mathrm{d}H.
\]
In canonical coordinates,
\[
\dot q^i=\frac{\partial H}{\partial p_i},\qquad
\dot p_i=-\frac{\partial H}{\partial q^i}.
\]
\end{definition}

\begin{proposition}\label{proposition-hamiltonian-vector-fields}
Hamiltonian flow preserves
\(\omega\), the symplectic volume, and \(H\).
\end{proposition}

\begin{proof}\label{proof-1}
Cartan's formula gives
\[
\mathcal L_{X_H}\omega
=\mathrm{d}(\iota_{X_H}\omega)+\iota_{X_H}\mathrm{d}\omega
=-\mathrm{d}^2H=0.
\]
For the flow \(\Phi_t\), differentiation of pullback gives \(\frac{\mathrm d}{\mathrm dt}\Phi_t^*\omega=\Phi_t^*\mathcal L_{X_H}\omega=0\). At time zero the pullback equals \(\omega\), so it stays equal throughout the interval of existence. Pullback commutes with wedge products and hence preserves \(\omega^n\) too. Moreover,
\[
X_HH=\mathrm{d}H(X_H)=-\omega(X_H,X_H)=0.
\]
\end{proof}

### Poisson brackets

\begin{definition}\label{definition-poisson-brackets}
\[
\{F,H\}=\omega(X_F,X_H)=X_HF.
\]
This bracket is antisymmetric, satisfies Jacobi, and obeys the Leibniz rule.
Furthermore,
\[
[X_F,X_H]=X_{\{F,H\}}.
\]
\end{definition}

An observable \(F\) is conserved under \(H\)-flow exactly when
\(\{F,H\}=0\). A completely integrable \(2n\)-dimensional system has \(n\)
independent commuting integrals; under compactness hypotheses,
Arnold-Liouville theory gives action-angle coordinates on invariant tori.

### Lagrangian submanifolds

\begin{definition}\label{definition-lagrangian-submanifolds}
A submanifold
\(L\subset M^{2n}\) is Lagrangian if \(\dim L=n\) and
\(\omega|_L=0\).
\end{definition}

\begin{example}\label{example-lagrangian-submanifolds}
In \(T^*Q\) with canonical
one-form \(\theta=p_i\,\mathrm{d}q^i\) and
\(\omega=-\mathrm{d}\theta\), the zero section is Lagrangian. The graph of a
one-form \(\alpha\) is Lagrangian exactly when \(\mathrm{d}\alpha=0\), and
locally it is the graph of \(\mathrm{d}S\). This is the geometric origin of
generating functions and the Hamilton-Jacobi equation.
\end{example}

### Symplectic rigidity

Volume preservation is far weaker than symplectic preservation.
Gromov's nonsqueezing theorem says that a symplectic ball of radius \(R\)
cannot embed into a cylinder
\(\{q_1^2+p_1^2<r^2\}\times\mathbb R^{2n-2}\) when \(R>r\), even though the
cylinder has infinite volume. Symplectic capacity detects this two-dimensional
rigidity inside high-dimensional phase space.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(\omega=\mathrm dq\wedge\mathrm dp\) and \(\iota_X\omega=\mathrm dH\), \(H=p^2/2\) gives \(X=p\partial_q\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Add \(q^2/2\) and find the new field.

\begin{hint}
Match coefficients of both differentials.
\end{hint}

\begin{solution}
For \(X=a\partial_q+b\partial_p\) contraction gives \(a\,\mathrm dp-b\,\mathrm dq\). Matching yields \(a=p,b=-q\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Smooth Manifolds*, 2nd ed., Chapter 22 on symplectic manifolds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
