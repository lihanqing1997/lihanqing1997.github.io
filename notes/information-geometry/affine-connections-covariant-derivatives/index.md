---
layout: note-detail
breadcrumb_child_label_en: "11. Affine connections and covariant derivatives"
breadcrumb_child_label_fr: "11. Connexions affines et dérivées covariantes"
breadcrumb_child_label_zh: "11. 仿射联络与协变导数"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/examples-fisher-geometry/"
note_next_url: "/notes/information-geometry/geodesics-parallel-transport/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Evaluate a connection in one dimension.
{: .note-learning-goal}

A Riemannian metric measures lengths, but a connection tells us how to differentiate vector fields and compare tangent vectors at nearby points. Information geometry studies families of affine connections adapted to statistical models.

### Affine connection

A connection is a rule for differentiating vector fields along vector fields.

\begin{definition}\label{definition-affine-connection}
An affine connection \(\nabla\) on a manifold assigns to vector fields \(X,Y\) another vector field \(\nabla_XY\), linear in \(X\), linear over constants in \(Y\), and satisfying the Leibniz rule
\[
\nabla_X(fY)=X(f)Y+f\nabla_XY.
\]
\end{definition}

\begin{remark}\label{remark-affine-connection}
In coordinates, \(\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\partial_k\). The functions \(\Gamma^k_{ij}\) are Christoffel symbols, but they are not tensor components.
\end{remark}

### Torsion

Most statistical connections used here are torsion-free.

\begin{definition}\label{definition-torsion}
The torsion tensor is
\[
T^\nabla(X,Y)=\nabla_XY-\nabla_YX-[X,Y].
\]
A connection is torsion-free if \(T^\nabla=0\).
\end{definition}

\begin{proposition}\label{proposition-torsion}
In a coordinate frame, torsion-free means \(\Gamma^k_{ij}=\Gamma^k_{ji}\).
\end{proposition}

\begin{proof}\label{proof-1}
Coordinate vector fields commute: \([\partial_i,\partial_j]=0\). Thus \(T(\partial_i,\partial_j)=(\Gamma^k_{ij}-\Gamma^k_{ji})\partial_k\). Vanishing torsion is equivalent to equality of the lower indices.
\end{proof}

### Covariant derivative of tensors

Connections extend from vector fields to tensors by compatibility with contraction and product rules.

\begin{definition}\label{definition-covariant-derivative-of-tensors}
For a covector field \(\omega=\omega_j\mathrm{d}\theta^j\),
\[
(\nabla_i\omega)_j=\partial_i\omega_j-\Gamma^k_{ij}\omega_k.
\]
For a vector field \(Y=Y^k\partial_k\),
\[
(\nabla_iY)^k=\partial_iY^k+\Gamma^k_{ij}Y^j.
\]
\end{definition}

\begin{remark}\label{remark-covariant-derivative-of-tensors}
These formulas ensure that \(\nabla_i(\omega_jY^j)=\partial_i(\omega_jY^j)\), so scalar contractions differentiate ordinarily.
\end{remark}

### Why connections enter statistics

Different affine structures correspond to different ways of declaring curves of distributions straight.

\begin{remark}\label{remark-why-connections-enter-statistics}
Mixture families are flat for the mixture connection; exponential families are flat for the exponential connection. Their duality is one of the central ideas of information geometry.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Why ordinary differentiation is not intrinsic

For a vector field \(Y=Y^j\partial_j\), the coordinate derivatives
\(\partial_iY^j\) do not transform tensorially because the basis
\(\partial_j\) itself varies. An affine connection \(\nabla\) corrects this
variation. In coordinates,
\[
\nabla_{\partial_i}\partial_j=\Gamma^k{}_{ij}\partial_k,
\qquad
(\nabla_XY)^k=X^i(\partial_iY^k+\Gamma^k{}_{ij}Y^j).
\]

\begin{definition}\label{definition-why-ordinary-differentiation-is-not-intrinsic}
An affine connection is a
map \((X,Y)\mapsto\nabla_XY\) satisfying
\[
\nabla_{fX+gZ}Y=f\nabla_XY+g\nabla_ZY,\qquad
\nabla_X(fY)=X(f)Y+f\nabla_XY.
\]
It is \(C^\infty\)-linear in its first argument and obeys a Leibniz rule in its
second.
\end{definition}

\begin{proposition}\label{proposition-why-ordinary-differentiation-is-not-intrinsic}
Under coordinates
\(\eta^a\), the coefficients transform as
\[
\widetilde\Gamma^c{}_{ab}
=\frac{\partial\eta^c}{\partial\theta^k}
\frac{\partial\theta^i}{\partial\eta^a}
\frac{\partial\theta^j}{\partial\eta^b}\Gamma^k{}_{ij}
+\frac{\partial\eta^c}{\partial\theta^k}
\frac{\partial^2\theta^k}{\partial\eta^a\partial\eta^b}.
\]
Thus Christoffel symbols are not tensor components.
\end{proposition}

\begin{proof}\label{proof-2}
Expand
\(\nabla_{\partial_{\eta^a}}\partial_{\eta^b}\) using
\(\partial_{\eta^a}=(\partial\theta^i/\partial\eta^a)\partial_{\theta^i}\)
and the Leibniz rule. The derivative of
\(\partial\theta^j/\partial\eta^b\) produces the inhomogeneous second-derivative
term. Converting the output basis to \(\partial_{\eta^c}\) gives the formula.
\end{proof}

### Torsion and curvature

The torsion and curvature are genuine tensors:
\[
T(X,Y)=\nabla_XY-\nabla_YX-[X,Y],
\]
\[
R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z.
\]
In a coordinate frame,
\[
T^k{}_{ij}=\Gamma^k{}_{ij}-\Gamma^k{}_{ji},
\]
\[
R^\ell{}_{kij}
=\partial_i\Gamma^\ell{}_{jk}-\partial_j\Gamma^\ell{}_{ik}
+\Gamma^m{}_{jk}\Gamma^\ell{}_{im}
-\Gamma^m{}_{ik}\Gamma^\ell{}_{jm}.
\]
A torsion-free flat connection admits local affine coordinates in which every
\(\Gamma^k{}_{ij}\) vanishes.

### Covariant derivatives of tensors

For a covector \(\omega=\omega_j\mathrm{d}\theta^j\) and a
\((0,2)\)-tensor \(A\),
\[
\nabla_i\omega_j=\partial_i\omega_j-\Gamma^k{}_{ij}\omega_k,
\]
\[
\nabla_iA_{jk}
=\partial_iA_{jk}-\Gamma^\ell{}_{ij}A_{\ell k}
-\Gamma^\ell{}_{ik}A_{j\ell}.
\]
The opposite signs for upper and lower indices ensure that contraction
commutes with \(\nabla\).

\begin{theorem}[fundamental theorem of Riemannian geometry]\label{theorem-fundamental-theorem-of-riemannian-geometry}
Every Riemannian metric \(g\) has a unique torsion-free
connection satisfying \(\nabla g=0\). Its coefficients are
\[
\Gamma^{(0)k}{}_{ij}
=\frac12g^{k\ell}
(\partial_i g_{j\ell}+\partial_j g_{i\ell}-\partial_\ell g_{ij}).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-fundamental-theorem-of-riemannian-geometry}
Lower the output index and write \(\Gamma_{ij,k}=g(\nabla_i\partial_j,\partial_k)\). Torsion freedom gives symmetry in \(i,j\), while compatibility gives \(\partial_i g_{jk}=\Gamma_{ij,k}+\Gamma_{ik,j}\). Add the identities for \(i,j\) and subtract that for \(k\) to isolate \(2\Gamma_{ij,k}\). Raise the last index to get the formula. Conversely the displayed coefficients define a connection in each chart and satisfy both identities by substitution. The two conditions are intrinsic. Uniqueness in each chart forces agreement on overlaps, yielding the global connection.
\end{proof}

Information geometry retains this Levi--Civita connection but also uses
metric-dual pairs \((\nabla,\nabla^*)\). Their departures from the midpoint
\(\nabla^{(0)}\) encode third-order, asymmetric information absent from the
Fisher metric alone.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(\nabla_{\partial_x}\partial_x=\Gamma\partial_x\), differentiating the field \(x\partial_x\) along \(\partial_x\) gives \((1+x\Gamma)\partial_x\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Choose \(\Gamma\) on \(x>0\) to make this field parallel.

\begin{hint}
Set the coefficient to zero.
\end{hint}

\begin{solution}
Solving \(1+x\Gamma=0\) gives \(\Gamma=-1/x\). This coefficient is singular at zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, chapters on differential geometry and dual connections. Compare the metric and the two connection coefficients in the same coordinates.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
