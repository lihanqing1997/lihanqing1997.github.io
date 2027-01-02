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
for \(u\in C^2(\Omega)\cap C(\overline\Omega)\) with bounded coefficients, \(A=(a^{ij})\) uniformly positive definite and \(c\ge0\), then
\[
\max_{\overline\Omega}u
\le\max\{0,\max_{\partial\Omega}u\}.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Let \(\lambda>0\) be the ellipticity lower bound. For \(\phi=e^{\alpha x_1}\) one has \(L\phi/\phi=-a^{11}\alpha^2+b^1\alpha+c\le-\lambda\alpha^2+\|b\|_\infty\alpha+\|c\|_\infty<0\) for large fixed \(\alpha\). Thus \(w=u+\epsilon\phi\) has \(Lw<0\). A positive interior maximum would give \(\nabla w=0\) and \(D^2w\preceq0\), hence \(Lw=-\operatorname{tr}(AD^2w)+cw\ge0\), a contradiction. Compactness gives a maximum on the closure, so it is nonpositive or occurs on the boundary. Let \(\epsilon\downarrow0\) using boundedness of \(\phi\) on this domain. This argument also handles \(c>0\) directly.
\end{proof}

### Strong maximum principle

\begin{theorem}\label{theorem-strong-maximum-principle}
On the connected domain under the coefficient and regularity assumptions above, if
\(Lu\le0\) and \(u\) attains a nonnegative maximum in the interior, then \(u\)
is constant.
\end{theorem}

\begin{proof}\label{proof-of-theorem-strong-maximum-principle}
Write \(M\) for the nonnegative maximum and \(K=\{u=M\}\) inside the domain. If \(K\) is nonempty and proper, connectedness gives an interior boundary point of \(K\). Choose \(y\) outside \(K\) sufficiently close to this point that its distance \(r\) to \(K\) is smaller than its distance to the boundary of the domain. Then the closed ball about \(y\) of radius \(r\) is inside the domain and touches \(K\) at a point \(z\), while the open ball has \(u<M\). Apply the following barrier proof on this ball. The outward derivative at \(z\) is strictly positive, contradicting \(\nabla u(z)=0\) at an interior maximum. Thus \(K\) is the whole domain.
\end{proof}



### Hopf boundary lemma

\begin{theorem}\label{theorem-hopf-boundary-lemma}
Suppose a subsolution under the preceding assumptions is \(C^1\) up to a smooth boundary point with an interior tangent ball. Suppose its value there is nonnegative and strictly greater than every value inside that ball. Then its outward normal derivative is strictly positive under
the sign convention \(Lu\le0\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-hopf-boundary-lemma}
Let the interior ball have center \(y\), radius \(R\), and contact point \(z\) with value \(M\). On the annulus \(R/2<r=|x-y|<R\) put \(w=e^{-\alpha r^2}-e^{-\alpha R^2}\). Then \(Lw\le e^{-\alpha r^2}[-4\alpha^2\lambda r^2+2\alpha\operatorname{tr}A+2\alpha\|b\|_\infty R+\|c\|_\infty]\), where \(\lambda\) is the ellipticity bound. Choose \(\alpha\) large so this is negative.

On the inner sphere the positive continuous gap \(M-u\) has a positive minimum, so \(u+\epsilon w\le M\) there for small positive \(\epsilon\). The outer boundary already has this bound by continuity. Apply the weak principle to \(u+\epsilon w-M\) using \(cM\ge0\). Approach \(z\) along the inward radius and divide the resulting gap inequality by the inward distance. The outward derivative is at least \(2\epsilon\alpha R e^{-\alpha R^2}>0\).
\end{proof}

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

\begin{proof}\label{proof-2}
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
