---
layout: note-detail
breadcrumb_child_label_en: "27. Finite element methods"
breadcrumb_child_label_fr: "27. Méthodes des éléments finis"
breadcrumb_child_label_zh: "27. 有限元方法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/finite-difference-methods-pdes/"
note_next_url: "/notes/numerical-analysis/spectral-methods/"
note_kind: chapter
note_chapter: 27
---
{% capture lesson %}

**Learning goal.** Assemble a one-dimensional element stiffness.
{: .note-learning-goal}

Finite element methods approximate weak formulations by piecewise polynomial spaces on meshes. They are natural for geometry, boundary conditions, and variational problems.

### Weak formulation

\begin{definition}\label{definition-weak-formulation}
A weak formulation seeks \(u\in V\) such that \(a(u,v)=\ell(v)\) for every test function \(v\in V\). It replaces pointwise derivatives by integral identities and is often the right formulation for nonsmooth solutions.
\end{definition}

### Galerkin method

\begin{definition}\label{definition-galerkin-method}
Given a finite-dimensional subspace \(V_h\subset V\), the Galerkin approximation \(u_h\in V_h\) satisfies \(a(u_h,v_h)=\ell(v_h)\) for every \(v_h\in V_h\).
\end{definition}

### Céa lemma

\begin{theorem}\label{theorem-cea-lemma}
If \(a\) is continuous and coercive, then \(\|u-u_h\|_V\le (M/\alpha)\inf_{v_h\in V_h}\|u-v_h\|_V\). Thus finite element error is controlled by best approximation in the chosen space.
\end{theorem}

\begin{proof}\label{proof-of-theorem-cea-lemma}
Let \(e=u-u_h\). Subtract the variational equations on \(V_h\) to obtain \(a(e,w_h)=0\). For any \(v_h\) coercivity and boundedness give \(\alpha\|e\|^2\le a(e,e)=a(e,u-v_h)\le M\|e\|\|u-v_h\|\). Divide when the error is positive, otherwise the claim is already true. Take the infimum over the discrete space.
\end{proof}

### Element basis functions

\begin{proposition}\label{proposition-element-basis-functions}
Local basis functions lead to sparse stiffness matrices because most basis functions have disjoint support. Mesh geometry influences both approximation error and conditioning of the resulting linear system.
\end{proposition}

\begin{proof}\label{proof-of-proposition-element-basis-functions}
In a local form such as \(\int\nabla\phi_i\cdot\nabla\phi_j\) the integrand vanishes almost everywhere for disjoint element interiors of the two support patches. Only neighboring nodes can contribute. For an affine element map \(x=B\widehat x+b\) gradients transform by \(B^{-\top}\) and volume by \(|\det B|\). Thus small singular values of \(B\) can amplify gradients even when few matrix entries are nonzero.
\end{proof}

### A posteriori error

\begin{remark}\label{remark-a-posteriori-error}
Residual-based a posteriori estimates guide adaptive mesh refinement. They measure where the computed solution fails to satisfy the equation or interface conditions strongly enough.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Deriving the elliptic variational problem {#weak-formulation-1}

For
\[
-\nabla\cdot(a\nabla u)+cu=f
\quad\text{in }\Omega,\qquad u=0\text{ on }\partial\Omega,
\]
define \(V=H_0^1(\Omega)\),
\[
A(u,v)=\int_\Omega a\nabla u\cdot\nabla v+cu v\,\mathrm{d}x,
\qquad
F(v)=\int_\Omega fv\,\mathrm{d}x.
\]
The weak problem is \(A(u,v)=F(v)\) for all \(v\in V\).

\begin{theorem}[Lax--Milgram]\label{theorem-lax-milgram}
If \(A\) is
bounded and coercive,
\[
|A(u,v)|\le M\|u\|_V\|v\|_V,\qquad
A(v,v)\ge\alpha\|v\|_V^2,
\]
then the weak problem has a unique solution and
\[
\|u\|_V\le\alpha^{-1}\|F\|_{V^*}.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-lax-milgram}
On a real Hilbert space use Riesz to write \(A(u,v)=\langle Tu,v\rangle\) for a bounded linear operator and \(F(v)=\langle f,v\rangle\). Coercivity implies \(\|Tu\|\ge\alpha\|u\|\) by Cauchy–Schwarz. Thus \(T\) is injective and its range is closed since convergence of images makes preimages Cauchy. If \(v\) is perpendicular to that range then \(\langle Tv,v\rangle=0\) forces \(v=0\). The range is dense and closed, hence all of the space. Solve \(Tu=f\) and use the lower bound together with \(\|f\|=\|F\|\).
\end{proof}

### Galerkin approximation and Céa's lemma

Choose a finite-dimensional \(V_h\subset V\) and solve
\[
A(u_h,v_h)=F(v_h)\quad(v_h\in V_h).
\]

\begin{theorem}[Céa]\label{theorem-cea}
\[
\|u-u_h\|_V
\le\frac M\alpha
\inf_{v_h\in V_h}\|u-v_h\|_V.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Galerkin orthogonality gives
\[
A(u-u_h,v_h)=0\quad(v_h\in V_h).
\]
For arbitrary \(v_h\),
\[
\alpha\|u-u_h\|_V^2
\le A(u-u_h,u-u_h)
=A(u-u_h,u-v_h)
\le M\|u-u_h\|_V\|u-v_h\|_V.
\]
Cancel and take the infimum.
\end{proof}

### Interpolation error

For degree-\(p\) conforming elements on a shape-regular mesh,
\[
\inf_{v_h\in V_h}\|u-v_h\|_{H^1}
\le Ch^p|u|_{H^{p+1}}.
\]
Therefore Céa gives the same energy-norm order. An Aubin--Nitsche duality
argument can add one power in \(L_2\) when the dual elliptic problem has
sufficient regularity:
\[
\|u-u_h\|_{L_2}\le Ch^{p+1}|u|_{H^{p+1}}.
\]

### Assembly and geometry

Local basis support makes the stiffness matrix sparse. Each element integral
is pulled back from a reference element by a geometric map; Jacobian factors
transform gradients and volume. Quadrature must be accurate enough not to
destroy consistency. Shape regularity prevents degenerate elements and keeps
inverse inequalities uniform.

### Nonconforming and mixed methods

When \(V_h\not\subset V\), Strang's lemma adds a consistency term to best
approximation. Mixed methods introduce flux or pressure variables and require
an inf--sup condition rather than coercivity. Stabilization can repair an
unstable pair, but changes the discrete problem and needs its own consistency
analysis.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On an interval of length \(h\), the two linear basis derivatives are \(\pm1/h\). Integrating pairwise products gives diagonal \(1/h\) and off-diagonal \(-1/h\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What vector spans the element kernel?

\begin{hint}
Check row sums.
\end{hint}

\begin{solution}
The constant vector \((1,1)\) is killed by both rows. One row is nonzero and the other its negative, so the kernel is one-dimensional.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Brenner and Scott, *The Mathematical Theory of Finite Element Methods*, chapter on the variational formulation of elliptic problems.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
