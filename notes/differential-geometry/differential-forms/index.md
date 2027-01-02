---
layout: note-detail
breadcrumb_child_label_en: "6. Differential forms"
breadcrumb_child_label_fr: "6. Formes différentielles"
breadcrumb_child_label_zh: "6. 微分形式"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/submanifolds-and-immersions/"
note_next_url: "/notes/differential-geometry/orientation-and-integration-on-manifolds/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Distinguish closed and exact forms.
{: .note-learning-goal}

Differential forms are alternating covariant tensors designed for
integration. Their wedge product and exterior derivative form a
coordinate-free calculus that contains gradients, curls, divergences, and
the integrands of Stokes' theorem.

### The exterior algebra

\begin{definition}\label{definition-the-exterior-algebra}
A differential
\(k\)-form is a smooth section of \(\Lambda^kT^*M\). In coordinates,
\[
\omega=\sum_{i_1<\cdots<i_k}
\omega_{i_1\cdots i_k}\,
\mathrm{d}x^{i_1}\wedge\cdots\wedge\mathrm{d}x^{i_k}.
\]
The wedge product satisfies
\[
\alpha\wedge\beta=(-1)^{k\ell}\beta\wedge\alpha
\]
for \(\alpha\in\Omega^k\), \(\beta\in\Omega^\ell\).
\end{definition}

### Exterior differentiation

\begin{theorem}\label{theorem-exterior-differentiation}
There is a unique family of
linear maps \(\mathrm{d}:\Omega^k(M)\to\Omega^{k+1}(M)\) such that
\[
\mathrm{d}f
\text{ is the ordinary differential},\qquad
\mathrm{d}(\alpha\wedge\beta)
=\mathrm{d}\alpha\wedge\beta+(-1)^k\alpha\wedge\mathrm{d}\beta,
\qquad
\mathrm{d}^2=0.
\]
In coordinates,
\[
\mathrm{d}\!\left(\sum_I\omega_I\,\mathrm{d}x^I\right)
=\sum_I\sum_j\partial_j\omega_I\,
\mathrm{d}x^j\wedge\mathrm{d}x^I.
\]
\end{theorem}

\begin{proof}[Proof of \(\mathrm{d}^2=0\).]\label{proof-1}
It
suffices to calculate in coordinates:
\[
\mathrm{d}^2\omega
=\sum_{I,j,k}\partial_k\partial_j\omega_I\,
\mathrm{d}x^k\wedge\mathrm{d}x^j\wedge\mathrm{d}x^I=0.
\]
The coefficient is symmetric in \(j,k\), while the wedge factor is
antisymmetric.
\end{proof}

\begin{proposition}[naturality]\label{proposition-naturality}
For every
smooth \(F:M\to N\),
\[
\mathrm{d}(F^*\omega)=F^*(\mathrm{d}\omega).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-naturality}
In a target chart write a form as a sum of \(f\,dy^{i_1}\wedge\cdots\wedge dy^{i_k}\). Pullback replaces \(f\) by \(f\circ F\) and \(dy^i\) by \(dF^i\). The exterior product rule and \(d^2=0\) leave only \(d(f\circ F)\) wedged with those factors. By the chain rule this first term is \(F^*(df)\). The resulting equality is local on the source, hence global.
\end{proof}

This identity can be checked in coordinates and then is intrinsic. It is
the mechanism by which changes of variables preserve differential relations.

### Closed and exact forms

\begin{definition}\label{definition-closed-and-exact-forms}
A form is closed if
\(\mathrm{d}\omega=0\), and exact if \(\omega=\mathrm{d}\eta\). Every exact
form is closed, but the converse can fail globally.
\end{definition}

\begin{theorem}[Lemma (Poincaré)]\label{theorem-lemma-poincare}
Every closed
\(k\)-form, \(k\ge1\), on a star-shaped open set \(U\subset\mathbb R^n\) is
exact.
\end{theorem}

\begin{proof}\label{proof-2}
Let \(H_t(x)=tx\) and let
\(R=\sum_ix^i\partial_i\) be the radial field. Define
\[
K\omega=\int_0^1t^{k-1}H_t^*(\iota_R\omega)\,\mathrm{d}t.
\]
Differentiating \(H_t^*\omega\) and using Cartan's formula gives the homotopy
identity
\[
\mathrm{d}K+K\mathrm{d}=\operatorname{id}-H_0^*.
\]
For \(k\ge1\), \(H_0^*\omega=0\); if \(\mathrm{d}\omega=0\), then
\(\omega=\mathrm{d}(K\omega)\).
\end{proof}

\begin{example}\label{example-closed-and-exact-forms}
On
\(\mathbb R^2\setminus\{0\}\),
\[
\omega=\frac{-y\,\mathrm{d}x+x\,\mathrm{d}y}{x^2+y^2}
\]
is closed, but \(\int_{S^1}\omega=2\pi\). It cannot be exact because the
integral of an exact form over a closed curve is zero. This local-global
failure is measured by de Rham cohomology.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(\omega=x\,\mathrm dy\) the derivative is \(\mathrm dx\wedge\mathrm dy\ne0\). Hence it cannot be exact.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Add \(y\,\mathrm dx\). What changes?

\begin{hint}
Use the product rule.
\end{hint}

\begin{solution}
The sum equals \(\mathrm d(xy)\), so it is exact and therefore closed.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Smooth Manifolds*, 2nd ed., Chapters 14–17 on forms, integration and cohomology.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
