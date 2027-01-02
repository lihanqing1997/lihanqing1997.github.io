---
layout: note-detail
breadcrumb_child_label_en: "3. Vector fields and flows"
breadcrumb_child_label_fr: "3. Champs de vecteurs et flots"
breadcrumb_child_label_zh: "3. 向量场与流"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/tangent-spaces-and-differentials/"
note_next_url: "/notes/differential-geometry/tensor-fields/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Recover a flow from a vector field.
{: .note-learning-goal}

A vector field assigns an infinitesimal direction to every point. Its
integral curves assemble into a local flow, converting differential
equations into geometric transformations of the manifold.

### Vector fields and derivations

\begin{definition}\label{definition-vector-fields-and-derivations}
A smooth vector field is
a smooth section \(X:M\to TM\), \(\pi\circ X=\operatorname{id}_M\). It acts
on functions by
\[
Xf(p)=X_p(f).
\]
In coordinates, \(X=\sum_iX^i\partial_i\).
\end{definition}

\begin{theorem}\label{theorem-vector-fields-and-derivations}
Every derivation
\(D:C^\infty(M)\to C^\infty(M)\) is induced by a unique smooth vector field.
\end{theorem}

\begin{proof}\label{proof-1}
Define \(X_p(f)=D(f)(p)\).
The Leibniz rule makes \(X_p\) a tangent vector. In coordinates,
\[
X=\sum_iD(x^i)\partial_i,
\]
whose coefficients are smooth. This field induces \(D\), and uniqueness is
pointwise.
\end{proof}

### Integral curves and maximal flows

\begin{definition}\label{definition-integral-curves-and-maximal-flows}
An integral curve of
\(X\) through \(p\) is a curve \(\gamma\) satisfying
\[
\dot\gamma(t)=X_{\gamma(t)},\qquad \gamma(0)=p.
\]
The maximal flow is the map \(\Phi:\mathcal D\subset\mathbb R\times M\to M\)
with \(\Phi_t(p)=\gamma_p(t)\).
\end{definition}

\begin{theorem}[flow theorem]\label{theorem-flow-theorem}
Every smooth
vector field has a unique maximal flow. Its domain is open,
\(\Phi_0=\operatorname{id}\), and whenever both sides are defined,
\[
\Phi_{t+s}=\Phi_t\circ\Phi_s.
\]
Each \(\Phi_t\) is a diffeomorphism with inverse \(\Phi_{-t}\).
\end{theorem}

\begin{proof}\label{proof-2}
In a chart the equation is a
smooth Euclidean ODE, so local existence, uniqueness, and smooth dependence
on initial conditions apply. Uniqueness lets overlapping local solutions
patch into maximal ones and gives the group law. The group law also proves
that \(\Phi_{-t}\) is the inverse of \(\Phi_t\).
\end{proof}

A field is complete if \(\mathcal D=\mathbb R\times M\). Every smooth field
on a compact manifold is complete, since a maximal integral curve cannot
escape all compact subsets in finite time.

### Lie brackets

\begin{definition}\label{definition-lie-brackets}
The Lie bracket is the
vector field
\[
[X,Y]f=X(Yf)-Y(Xf).
\]
In coordinates,
\[
[X,Y]^k=\sum_i\left(X^i\partial_iY^k-Y^i\partial_iX^k\right).
\]
\end{definition}

\begin{proposition}\label{proposition-lie-brackets}
The local flows of
\(X\) and \(Y\) commute if and only if \([X,Y]=0\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-lie-brackets}
If \(\Phi_t\) is the flow of \(X\), differentiate \(D\Phi_t(p)^{-1}Y(\Phi_t p)\) at zero. The derivative of the inverse is \(-DX(p)\) and the second factor contributes \(DY(p)X(p)\), giving \([X,Y](p)\). By the flow law the derivative at time \(t\) is the pullback of the same bracket. Thus zero bracket makes \(\Phi_t\) preserve \(Y\). It sends \(Y\)-integral curves to \(Y\)-integral curves with transported initial values, giving local commutation by uniqueness. Conversely differentiate the commuting flow identity first in the \(Y\) time at zero to obtain preservation, then in the \(X\) time to get the zero bracket.
\end{proof}

Infinitesimally, the commutator loop
\(\Phi_{-t}^Y\Phi_{-t}^X\Phi_t^Y\Phi_t^X\) differs from the identity by
\(t^2[X,Y]+o(t^2)\). Thus the bracket measures the failure of the two
directions to integrate independently.

\begin{example}\label{example-lie-brackets}
On \(\mathbb R^2\), let
\(X=\partial_x\) and \(Y=x\partial_y\). Then
\([X,Y]=\partial_y\). Moving in \(x\), then in the \(x\)-dependent
\(y\)-direction, produces a second-order displacement unavailable from either
field alone at \(x=0\).
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(X=x\partial_x\) the flow is \(e^t x\), since its derivative equals its current value and time zero gives \(x\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the inverse time map.

\begin{hint}
Reverse time.
\end{hint}

\begin{solution}
Multiplying by \(e^{-t}\) cancels \(e^t\), giving the flow at time \(-t\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Smooth Manifolds*, 2nd ed., Chapters 1–3 and 8–9 on coordinates, tangent maps, vector fields and flows.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
