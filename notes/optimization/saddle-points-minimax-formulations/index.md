---
layout: note-detail
breadcrumb_child_label_en: "10. Saddle points and minimax formulations"
breadcrumb_child_label_fr: "10. Points selle et formulations minimax"
breadcrumb_child_label_zh: "10. 鞍点与极小极大表述"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/normal-cones-projected-optimality/"
note_next_url: "/notes/optimization/gradient-descent/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Check a saddle point on a box.
{: .note-learning-goal}

A minimax problem has two opposed variables: one player minimizes while the
other maximizes. A saddle point is stronger than equality of the two optimal
values because it supplies a pair of strategies that certify each other.

### Lower and upper values

\begin{definition}\label{definition-lower-and-upper-values}
For
\(L:X\times Y\to\overline{\mathbb R}\), define
\[
\underline v=\sup_{y\in Y}\inf_{x\in X}L(x,y),
\qquad
\overline v=\inf_{x\in X}\sup_{y\in Y}L(x,y).
\]
A pair \((x^\star,y^\star)\) is a saddle point if
\[
L(x^\star,y)\le L(x^\star,y^\star)\le L(x,y^\star)
\qquad(x\in X,y\in Y).
\]
\end{definition}

\begin{proposition}[Weak minimax inequality]\label{proposition-weak-minimax-inequality}
For every
function \(L\),
\[
\underline v\le\overline v.
\]
If a saddle point exists, equality holds and
\(L(x^\star,y^\star)=\underline v=\overline v\).
\end{proposition}

\begin{proof}
For every \(x,y\),
\[
\inf_{u\in X}L(u,y)\le L(x,y)\le\sup_{v\in Y}L(x,v).
\]
Take the supremum over \(y\) on the left and the infimum over \(x\) on the
right. If the saddle inequalities hold, then
\[
\sup_y\inf_xL(x,y)\ge\inf_xL(x,y^\star)
=L(x^\star,y^\star)
=\sup_yL(x^\star,y)\ge\inf_x\sup_yL(x,y),
\]
so weak minimax forces equality throughout.
\end{proof}

The converse requires attainment. Equality of the values alone need not
produce a saddle pair when one of the infimum or supremum is not achieved.

### Convex-concave minimax

\begin{theorem}[Sion's minimax theorem]\label{theorem-sion-s-minimax-theorem}
Let \(X\)
be a compact convex subset of a linear topological space and \(Y\) a convex
subset of another. Suppose \(L(\cdot,y)\) is lower semicontinuous and
convex on \(X\) for every \(y\), and \(L(x,\cdot)\) is upper
semicontinuous and concave on \(Y\) for every \(x\). Then
\[
\sup_{y\in Y}\inf_{x\in X}L(x,y)
=
\inf_{x\in X}\sup_{y\in Y}L(x,y).
\]
\end{theorem}

\begin{proof}
Let \(a<\inf_x\sup_y L(x,y)\). The open sets \(\{x:L(x,y)>a\}\) cover \(X\) by lower semicontinuity. Choose a finite subcover indexed by \(y_1,\ldots,y_m\). In \(\mathbb R^m\) consider the upper set \(U\) of vectors \(v\) dominating \((L(x,y_i))_i\) for some \(x\). Convexity in \(x\) gives convexity of \(U\). For a convergent sequence of such vectors, compactness gives a convergent subnet of their witnesses and lower semicontinuity makes the limiting point a witness. Thus \(U\) is closed.

The constant vector \(a\mathbf1\) is outside \(U\). Strictly separate it from \(U\), orienting the normal \(p\) so that \(p^\top a\mathbf1<\inf_{v\in U}p^\top v\). All entries of \(p\) must be nonnegative because \(U\) is upward closed. Normalize their sum to one. For \(y=\sum p_i y_i\in Y\), concavity gives \(L(x,y)\ge\sum p_iL(x,y_i)\), uniformly bounded below by that infimum, strictly above \(a\). Let \(a\) increase to the right side. The reverse inequality follows by comparing both extrema with each \(L(x,y)\). This proves the stated real-valued convex-concave case for nonempty sets.
\end{proof}

### Lagrangian saddle points and strong duality

\begin{theorem}[Saddle certificate for convex programs]\label{theorem-saddle-certificate-for-convex-programs}
For a convex program with Lagrangian
\(\mathcal L(x,\lambda,\nu)\), a primal-dual feasible triple
\((x^\star,\lambda^\star,\nu^\star)\) satisfies KKT if and only if
\[
\mathcal L(x^\star,\lambda,\nu)
\le\mathcal L(x^\star,\lambda^\star,\nu^\star)
\le\mathcal L(x,\lambda^\star,\nu^\star)
\]
for every \(x\) and every dual-feasible \((\lambda,\nu)\), with the
equality-variable convention handled by unrestricted \(\nu\).
Consequently the primal and dual values agree.
\end{theorem}

\begin{proof}
Stationarity and convexity
make \(x^\star\) a global minimizer of
\(\mathcal L(\cdot,\lambda^\star,\nu^\star)\), proving the right saddle
inequality. Primal feasibility and complementary slackness imply
\[
\mathcal L(x^\star,\lambda,\nu)
\le f(x^\star)
=\mathcal L(x^\star,\lambda^\star,\nu^\star),
\]
proving the left inequality. Conversely, varying \(x\) gives stationarity
or subgradient stationarity, while varying each nonnegative multiplier
enforces feasibility and complementary slackness.
\end{proof}

### A finite zero-sum game

\begin{example}\label{example-a-finite-zero-sum-game}
For a payoff matrix
\(A\in\mathbb R^{m\times n}\), mixed strategies
\(p\in\Delta_m,q\in\Delta_n\) give payoff \(p^\top Aq\). The function is
linear in each variable and both simplices are compact convex, so
\[
\max_{q\in\Delta_n}\min_{p\in\Delta_m}p^\top Aq
=
\min_{p\in\Delta_m}\max_{q\in\Delta_n}p^\top Aq.
\]
Linear programming duality computes the same equality. Randomization
convexifies the pure strategies and removes a possible minimax gap.
\end{example}

The same geometry appears in
<a href="{{ '/notes/statistical-decision-theory/risk-bayes-and-minimax/' | relative_url }}">Bayes and minimax decision theory</a>:
a rule minimizes risk while a least favorable prior maximizes Bayes risk.
Adversarial learning and distributionally robust optimization use analogous
saddle formulations.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For payoff \(xy\) on \([-1,1]^2\), maximizing over \(y\) gives \(|x|\). Its minimum is zero at \(x=0\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Reverse the order of optimization.

\begin{hint}
Minimize at a suitable endpoint.
\end{hint}

\begin{solution}
For fixed \(y\) the minimum is \(-|y|\), maximized at zero. Thus both values are zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Boyd and Vandenberghe, *Convex Optimization*, Chapters 3 and 5 on conjugacy, duality and optimality conditions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
