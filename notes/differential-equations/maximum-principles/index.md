---
layout: note-detail
breadcrumb_child_label_en: "15. Maximum principles"
breadcrumb_child_label_fr: "15. Principes du maximum"
breadcrumb_child_label_zh: "15. 最大值原理"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/elliptic-equations/"
note_next_url: "/notes/differential-equations/heat-equation/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Apply a maximum principle to a difference.
{: .note-learning-goal}

Maximum principles convert the sign of an elliptic or parabolic operator
into global control from boundary data. They imply uniqueness, comparison, and
positivity without an explicit solution formula.

### Weak elliptic maximum principle

\begin{theorem}\label{theorem-weak-elliptic-maximum-principle}
Let \(\Omega\) be bounded and
connected. If
\[
Lu=-a^{ij}u_{ij}+b^iu_i+c u\le0
\]
with \(A=(a^{ij})\) uniformly positive definite and \(c\ge0\), then
\[
\max_{\overline\Omega}u
\le\max\{0,\max_{\partial\Omega}u\}.
\]
\end{theorem}

\begin{proof}[Proof for \(c=0\).]
If \(u\) had a
strict positive interior maximum at \(x_0\), then
\(\nabla u(x_0)=0\) and \(D^2u(x_0)\preceq0\), so
\[
Lu(x_0)=-a^{ij}u_{ij}(x_0)\ge0.
\]
To make the contradiction strict, perturb
\(u_\varepsilon=u+\varepsilon e^{\alpha x_1}\) with \(\alpha\) large so
\(Lu_\varepsilon>0\), apply the nonstrict argument, and let
\(\varepsilon\downarrow0\). The \(c\ge0\) case applies to the positive part.
\end{proof}

### Strong maximum principle

\begin{theorem}\label{theorem-strong-maximum-principle}
Under uniform ellipticity, if
\(Lu\le0\) and \(u\) attains a nonnegative maximum in the interior, then \(u\)
is constant.
\end{theorem}

A proof uses interior balls and a barrier to propagate the set of maximum
points, or Harnack's inequality applied to the nonnegative difference from the
maximum. Connectedness then forces constancy.

### Hopf boundary lemma

\begin{theorem}\label{theorem-hopf-boundary-lemma}
Suppose a nonconstant
subsolution attains a strict maximum at a boundary point satisfying an interior
ball condition. Then its outward normal derivative is strictly positive under
the sign convention \(Lu\le0\).
\end{theorem}

An exponential radial barrier in the tangent interior ball has a known
operator sign. Comparing it with the solution and differentiating at the
contact point yields the strict normal derivative. Hopf's lemma is central to
boundary uniqueness and moving-plane symmetry arguments.

### Comparison and uniqueness

\begin{corollary}\label{corollary-comparison-and-uniqueness}
If
\[
Lu\le Lv\quad\text{in }\Omega,\qquad
u\le v\quad\text{on }\partial\Omega,
\]
then \(u\le v\) in \(\Omega\). In particular, the Dirichlet problem has at most
one classical solution.
\end{corollary}

\begin{proof}
Apply the maximum principle to
\(u-v\).
\end{proof}

### Parabolic maximum principle

If
\[
u_t-a^{ij}u_{ij}-b^iu_i-cu\le0,\qquad c\le0,
\]
on \(\Omega\times(0,T]\), then the positive maximum occurs on the parabolic
boundary
\[
(\overline\Omega\times\{0\})
\cup(\partial\Omega\times[0,T]).
\]
The terminal time slice is not prescribed: time orientation makes the initial
boundary the relevant one.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Two harmonic functions with identical boundary data on a bounded domain have harmonic difference with boundary zero. Applying the maximum principle to both signs gives uniqueness for continuous boundary extensions.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Bound the interior discrepancy if boundary error is at most \(\epsilon\).

\begin{hint}
Bound both signs again.
\end{hint}

\begin{solution}
Both the difference and its negative are at most \(\epsilon\) on the boundary, hence throughout the domain. The absolute error has the same bound.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Evans, *Partial Differential Equations*, 2nd ed., Chapters 2 and 6 on elliptic equations and maximum principles.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
