---
layout: note-detail
breadcrumb_child_label_en: "3. Convex functions and subdifferentials"
breadcrumb_child_label_fr: "3. Fonctions convexes et sous-différentiels"
breadcrumb_child_label_zh: "3. 凸函数与次微分"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/convex-sets-separation/"
note_next_url: "/notes/optimization/smoothness-strong-convexity-condition-numbers/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Compute a kink subgradient.
{: .note-learning-goal}

A convex function may be nonsmooth, may encode constraints by taking the
value \(+\infty\), and may have many minimizers. Subgradients replace the
gradient without sacrificing global first-order optimality.

### Epigraphs and extended-real convexity

\begin{definition}\label{definition-epigraphs-and-extended-real-convexity}
A function
\(f:\mathbb R^d\to(-\infty,+\infty]\) is proper if
\(\operatorname{dom}f\ne\varnothing\) and it never equals \(-\infty\). It
is convex if
\[
f(\lambda x+(1-\lambda)y)
\le\lambda f(x)+(1-\lambda)f(y)
\quad(0\le\lambda\le1).
\]
Its epigraph is
\(\operatorname{epi}f=\{(x,r):r\ge f(x)\}\).
\end{definition}

\begin{proposition}[Epigraph characterization]\label{proposition-epigraph-characterization}
A
function \(f\) is convex if and only if \(\operatorname{epi}f\) is a convex
subset of \(\mathbb R^{d+1}\). It is lower semicontinuous if and only if
its epigraph is closed.
\end{proposition}

\begin{proof}
If
\((x,r),(y,s)\in\operatorname{epi}f\), convexity gives
\[
f(\lambda x+(1-\lambda)y)
\le\lambda f(x)+(1-\lambda)f(y)
\le\lambda r+(1-\lambda)s,
\]
so the convex combination remains in the epigraph. Conversely, apply
epigraph convexity to \((x,f(x))\) and \((y,f(y))\). The closed-epigraph
equivalence follows from
\(\{x:f(x)\le a\}=\{x:(x,a)\in\operatorname{epi}f\}\) together with the
sequential characterization of lower semicontinuity in Euclidean space.
\end{proof}

The extended-real formulation is structural: the indicator \(\iota_C\) is
proper, lower semicontinuous, and convex exactly when \(C\) is nonempty, closed,
and convex. Constraints can therefore enter the same calculus as penalties.

### Supporting affine functions

\begin{definition}\label{definition-supporting-affine-functions}
For a proper convex
function and \(x\in\operatorname{dom}f\), a vector \(g\in\mathbb R^d\) is a
subgradient at \(x\) if
\[
f(y)\ge f(x)+\langle g,y-x\rangle
\qquad(y\in\mathbb R^d).
\]
The set of subgradients is the subdifferential \(\partial f(x)\).
\end{definition}

Thus \(g\) is the slope of an affine function supporting the epigraph at
\((x,f(x))\). If \(f\) is differentiable at an interior point of its domain,
then \(\partial f(x)=\{\nabla f(x)\}\). The converse need not hold at boundary
points of the domain.

\begin{example}[Absolute value]\label{example-absolute-value}
For
\(f(t)=|t|\),
\[
\partial f(t)=
\begin{cases}
\{1\},&t>0,\\
[-1,1],&t=0,\\
\{-1\},&t<0.
\end{cases}
\]
Indeed, \(g\in\partial f(0)\) precisely when \(|y|\ge gy\) for every
\(y\), which is equivalent to \(|g|\le1\).
\end{example}

\begin{example}[Norm and maximum]\label{example-norm-and-maximum}
For the Euclidean
norm,
\[
\partial\|x\|=
\begin{cases}
\{x/\|x\|\},&x\ne0,\\
\{g:\|g\|\le1\},&x=0.
\end{cases}
\]
If \(f(x)=\max_{1\le i\le m}f_i(x)\) with differentiable convex \(f_i\),
then
\[
\partial f(x)=
\operatorname{conv}\{\nabla f_i(x):f_i(x)=f(x)\}.
\]
Only the active functions contribute.
\end{example}

### Global optimality from a local inequality

\begin{theorem}[Fermat rule for convex functions]\label{theorem-fermat-rule-for-convex-functions}
Let \(f\) be proper and convex. A point \(x^\star\in\operatorname{dom}f\)
minimizes \(f\) if and only if
\[
0\in\partial f(x^\star).
\]
\end{theorem}

\begin{proof}
If
\(0\in\partial f(x^\star)\), the subgradient inequality gives
\(f(y)\ge f(x^\star)\) for every \(y\). Conversely, if \(x^\star\)
minimizes \(f\), then the same inequality holds with \(g=0\), so
\(0\in\partial f(x^\star)\).
\end{proof}

For minimizing \(f\) over a closed convex set \(C\), apply the rule to
\(f+\iota_C\). This yields
\[
0\in\partial f(x^\star)+N_C(x^\star),
\]
under a standard qualification condition, where the normal cone
\(N_C(x^\star)=\{v:\langle v,y-x^\star\rangle\le0\ \forall y\in C\}\).
This is the common ancestor of projected optimality and the KKT equations.

### Sum and affine-composition rules

\begin{theorem}[Subdifferential calculus]\label{theorem-subdifferential-calculus}
Let
\(f,g\) be proper convex functions and suppose
\(\operatorname{ri}(\operatorname{dom}f)\cap
\operatorname{ri}(\operatorname{dom}g)\ne\varnothing\). Then
\[
\partial(f+g)(x)=\partial f(x)+\partial g(x).
\]
If \(A:\mathbb R^d\to\mathbb R^m\) is linear and \(h\) is proper convex
and continuous at some point of \(A(\mathbb R^d)\), then
\[
\partial(h\circ A)(x)=A^\top\partial h(Ax).
\]
\end{theorem}

\begin{proof}
Use the finite-dimensional supporting-hyperplane theorem at a relative interior point. For \(v\in\partial(f+g)(x)\) consider the convex value function
\[
p(u)=\inf_z\{f(z)-v^\top z+g(z-u)\}.
\]
The subgradient inequality gives finite \(p(0)=f(x)-v^\top x+g(x)\). The relative-interior intersection puts zero in the relative interior of \(\operatorname{dom} f-\operatorname{dom}g\) by the relative-interior rule for linear images of convex sets. The infimum cannot be minus infinity elsewhere in that set, since extending a short distance in the opposite direction and using convexity would force \(p(0)=-\infty\). Take a supporting slope \(a\) at zero. Substituting \(u=z-w\) gives
\[
f(z)-v^\top z+g(w)\ge p(0)+a^\top(z-w).
\]
Set \(w=x\) and then \(z=x\) to get \(v+a\in\partial f(x)\) and \(-a\in\partial g(x)\). Conversely add the two subgradient inequalities.

For the composition apply the sum rule in product space to \(h(w)\) and the indicator of the graph \(w=Az\). Continuity at a range point ensures the graph meets the relative interior of the first domain. A subgradient \(v\) of the composition is equivalent to \((v,0)\) supporting the sum at \((x,Ax)\). The two subdifferentials are \((0,b)\) for \(b\in\partial h(Ax)\) and \((-A^\top c,c)\) for arbitrary \(c\) by orthogonality to the graph. Thus \(c=-b\) and \(v=A^\top b\). The reverse inclusion follows by substitution. Outside the effective domains both sides are empty.
\end{proof}

The qualification is substantive. Without it, the right side can be
strictly smaller than the subdifferential of the sum. Later duality and KKT
results use the same interiority principle in a more recognizable form.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(|x|\) at zero the supporting slopes satisfy \(sx\le|x|\) for both signs, giving \([-1,1]\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
For which \(a\) does \(|x|+ax\) have a minimum at zero?

\begin{hint}
Translate the subdifferential.
\end{hint}

\begin{solution}
The translated interval \([a-1,a+1]\) contains zero exactly when \(|a|\le1\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Boyd and Vandenberghe, *Convex Optimization*, Chapters 2–4 on convex sets, functions and optimality.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
