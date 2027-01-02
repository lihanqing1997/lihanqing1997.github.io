---
layout: note-detail
breadcrumb_child_label_en: "17. Principal bundles and connections"
breadcrumb_child_label_fr: "17. Fibrés principaux et connexions"
breadcrumb_child_label_zh: "17. 主丛与联络"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/lie-groups-and-lie-algebras/"
note_next_url: "/notes/differential-geometry/characteristic-classes/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Check curvature under an abelian gauge change.
{: .note-learning-goal}

Principal bundles encode geometric objects that are locally trivial but
globally twisted. A connection selects horizontal directions in the total
space and makes differentiation, parallel transport, and curvature compatible
with the symmetry group.

### Principal bundles and gauge transformations

\begin{definition}\label{definition-principal-bundles-and-gauge-transformations}
A principal
\(G\)-bundle is a manifold \(P\), a free right action \(R_g:P\to P\), and a
projection \(\pi:P\to M\) such that each \(x\in M\) has a neighborhood \(U\)
with an equivariant diffeomorphism
\[
\pi^{-1}(U)\cong U\times G.
\]
The fibers are \(G\)-torsors: they have no preferred identity but the group
acts freely and transitively.
\end{definition}

A local section \(s:U\to P\) gives a trivialization by
\(p=s(x)g\). On overlaps, sections satisfy
\[
s_\beta(x)=s_\alpha(x)g_{\alpha\beta}(x),
\]
where transition functions obey the cocycle identity
\(g_{\alpha\beta}g_{\beta\gamma}=g_{\alpha\gamma}\).

### Connection one-forms

\begin{definition}\label{definition-connection-one-forms}
A principal connection is
a \(\mathfrak g\)-valued one-form \(\omega\in\Omega^1(P;\mathfrak g)\)
satisfying
\[
\omega(\xi_P)=\xi,\qquad
R_g^*\omega=\operatorname{Ad}_{g^{-1}}\omega.
\]
Its horizontal subspace is \(H_pP=\ker\omega_p\), complementary to the
vertical tangent space.
\end{definition}

Pulling back by a local section gives the gauge potential
\(A=s^*\omega\in\Omega^1(U;\mathfrak g)\). Under
\(s'=sg\),
\[
A'=\operatorname{Ad}_{g^{-1}}A+g^{-1}\mathrm{d}g.
\]
The inhomogeneous term is the same phenomenon as the coordinate
transformation of Christoffel symbols.

### Curvature

\begin{definition}\label{definition-curvature}
The curvature two-form is
\[
\Omega=\mathrm{d}\omega+\frac12[\omega\wedge\omega].
\]
Locally,
\[
F_A=\mathrm{d}A+A\wedge A.
\]
\end{definition}

\begin{theorem}[Bianchi identity]\label{theorem-bianchi-identity}
\[
\mathrm{d}^\omega\Omega
=\mathrm{d}\Omega+[\omega\wedge\Omega]=0.
\]
\end{theorem}

\begin{proof}
Substitute
\(\Omega=\mathrm{d}\omega+\tfrac12[\omega,\omega]\), use
\(\mathrm{d}^2=0\), the graded Leibniz rule, and the Jacobi identity. The two
terms involving \([\mathrm{d}\omega,\omega]\) cancel and the triple-bracket
term vanishes by Jacobi.
\end{proof}

### Parallel transport and associated bundles

A curve \(\widetilde\gamma\) in \(P\) is horizontal when
\(\omega(\dot{\widetilde\gamma})=0\). Every base curve and starting point
have a unique horizontal lift, whose endpoint defines equivariant parallel
transport. Given a representation \(\rho:G\to\operatorname{GL}(V)\), the
associated vector bundle
\[
E=P\times_\rho V
\]
inherits a covariant derivative
\[
\nabla=\mathrm{d}+\rho_*(A)
\]
in a local gauge. Its curvature is \(\rho_*(F_A)\).

\begin{example}[frame bundle]\label{example-frame-bundle}
The frame
bundle \(FM\) is a principal \(\operatorname{GL}(n)\)-bundle. Linear
connections on \(TM\) correspond exactly to principal connections on \(FM\).
For a Riemannian manifold, the orthonormal frame bundle reduces the structure
group to \(O(n)\); the Levi-Civita connection is an \(O(n)\)-connection.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With real local potential \(A=x\,\mathrm dy\), curvature is \(\mathrm dA=\mathrm dx\wedge\mathrm dy\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace \(A\) by \(A+\mathrm d(xy)\). Compute the curvature.

\begin{hint}
Differentiate twice.
\end{hint}

\begin{solution}
The added curvature is \(\mathrm d^2(xy)=0\), so the same two-form remains.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Kobayashi and Nomizu, *Foundations of Differential Geometry*, Vol. I, Chapter II on connections in principal bundles.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
