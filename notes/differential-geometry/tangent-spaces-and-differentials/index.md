---
layout: note-detail
breadcrumb_child_label_en: "2. Tangent spaces and differentials"
breadcrumb_child_label_fr: "2. Espaces tangents et différentielles"
breadcrumb_child_label_zh: "2. 切空间与微分"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/smooth-manifolds-and-charts/"
note_next_url: "/notes/differential-geometry/vector-fields-and-flows/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Compute a pushforward.
{: .note-learning-goal}

The tangent space is the intrinsic linearization of a manifold at one
point. It can be defined through curves, derivations, or coordinates; the
equivalence of these descriptions is what makes geometric and analytic
calculations agree.

### Derivations and coordinate vectors

\begin{definition}\label{definition-derivations-and-coordinate-vectors}
A tangent vector at
\(p\in M\) is a derivation \(v:C^\infty_p(M)\to\mathbb R\): it is linear and
satisfies
\[
v(fg)=f(p)v(g)+g(p)v(f).
\]
The vector space of derivations is \(T_pM\).
\end{definition}

\begin{theorem}\label{theorem-derivations-and-coordinate-vectors}
In a chart
\((x^1,\ldots,x^n)\), every \(v\in T_pM\) has a unique representation
\[
v=\sum_{i=1}^n v(x^i)\left.\frac{\partial}{\partial x^i}\right|_p.
\]
Consequently \(\dim T_pM=n\).
\end{theorem}

\begin{proof}
For a smooth \(f\), Hadamard's
lemma in coordinates gives
\[
f(x)-f(p)=\sum_i(x^i-x^i(p))g_i(x),\qquad g_i(p)=\partial_if(p).
\]
Apply the derivation \(v\). Constants vanish and the Leibniz rule gives
\(v(f)=\sum_i v(x^i)\partial_if(p)\), proving existence and uniqueness.
\end{proof}

If \(\gamma:(-\varepsilon,\varepsilon)\to M\) satisfies \(\gamma(0)=p\),
then
\[
\dot\gamma(0)f=\left.\frac{\mathrm{d}}{\mathrm{d}t}
f(\gamma(t))\right|_{t=0}
\]
is a derivation. In coordinates, every tangent vector is represented by the
curve \(t\mapsto\varphi^{-1}(\varphi(p)+tv)\).

### The tangent bundle

\begin{definition}\label{definition-the-tangent-bundle}
The tangent bundle
\[
TM=\coprod_{p\in M}T_pM
\]
is a \(2n\)-manifold with induced coordinates
\((x^1,\ldots,x^n,v^1,\ldots,v^n)\). The projection
\(\pi:TM\to M\) sends \(v\in T_pM\) to \(p\).
\end{definition}

Under a coordinate change \(y=y(x)\), fiber coordinates transform by
\[
w^a=\sum_i\frac{\partial y^a}{\partial x^i}v^i.
\]
This linear transformation law is the prototype for vector bundles.

### Differentials and the chain rule

\begin{definition}\label{definition-differentials-and-the-chain-rule}
For a smooth map
\(F:M\to N\), its differential at \(p\) is
\[
\mathrm{d}F_p:T_pM\to T_{F(p)}N,\qquad
(\mathrm{d}F_pv)(h)=v(h\circ F).
\]
\end{definition}

\begin{proposition}\label{proposition-differentials-and-the-chain-rule}
If \(F:M\to N\) and
\(G:N\to P\) are smooth, then
\[
\mathrm{d}(G\circ F)_p=\mathrm{d}G_{F(p)}\circ\mathrm{d}F_p.
\]
In coordinates, \(\mathrm{d}F_p\) is represented by the Jacobian matrix.
\end{proposition}

\begin{proof}
For \(h\in C^\infty(P)\),
\[
\bigl(\mathrm{d}(G\circ F)_pv\bigr)h
=v(h\circ G\circ F)
=\bigl(\mathrm{d}G_{F(p)}(\mathrm{d}F_pv)\bigr)h.
\]
\end{proof}

### Cotangent vectors

The dual space \(T_p^*M\) has basis
\((\mathrm{d}x^1,\ldots,\mathrm{d}x^n)\), where
\(\mathrm{d}x^i(\partial/\partial x^j)=\delta^i_j\). For
\(f\in C^\infty(M)\),
\[
\mathrm{d}f_p=\sum_i\frac{\partial f}{\partial x^i}(p)\,\mathrm{d}x^i.
\]
The differential is naturally a covector; a gradient vector appears only
after a metric identifies \(T_pM\) with \(T_p^*M\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(F(x,y)=xy\), the differential at \((2,3)\) sends \((a,b)\) to \(3a+2b\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find its kernel.

\begin{hint}
Set the output to zero.
\end{hint}

\begin{solution}
Solving \(3a+2b=0\) gives the line spanned by \((2,-3)\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Smooth Manifolds*, 2nd ed., Chapters 1–3 and 8–9 on coordinates, tangent maps, vector fields and flows.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
