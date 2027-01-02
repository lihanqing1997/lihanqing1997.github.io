---
layout: note-detail
breadcrumb_child_label_en: "9. Normal cones and projected optimality"
breadcrumb_child_label_fr: "9. Cônes normaux et optimalité projetée"
breadcrumb_child_label_zh: "9. 法锥与投影最优性"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/kkt-conditions/"
note_next_url: "/notes/optimization/saddle-points-minimax-formulations/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Compute a projected step.
{: .note-learning-goal}

At a boundary point, the negative gradient need not vanish; it can be
balanced by a normal force from the feasible set. Normal cones express this
balance without selecting a particular inequality representation of the set.

### Normals as polars of feasible motion

\begin{definition}\label{definition-normals-as-polars-of-feasible-motion}
For a nonempty closed
convex set \(C\subset\mathbb R^d\) and \(x\in C\), the normal cone is
\[
N_C(x)=
\{v:\langle v,y-x\rangle\le0\text{ for every }y\in C\}.
\]
Set \(N_C(x)=\varnothing\) when \(x\notin C\).
\end{definition}

\begin{proposition}[Normal-tangent polarity]\label{proposition-normal-tangent-polarity}
For
\(x\in C\),
\[
N_C(x)=T_C(x)^\circ
:=\{v:\langle v,w\rangle\le0\ \forall w\in T_C(x)\}.
\]
Moreover \(N_C(x)=\partial\iota_C(x)\).
\end{proposition}

\begin{proof}
If \(v\in N_C(x)\), then
\(\langle v,t(y-x)\rangle\le0\) for every \(t\ge0,y\in C\); continuity
extends the inequality to the closure \(T_C(x)\). Conversely,
\(y-x\in T_C(x)\) for every \(y\in C\), so membership in the polar implies
the defining normal inequality. Finally,
\(v\in\partial\iota_C(x)\) exactly when
\(\iota_C(y)\ge\iota_C(x)+\langle v,y-x\rangle\) for all \(y\); only
\(y\in C\) imposes a nontrivial condition, and that condition is normality.
\end{proof}

\begin{example}[Half-spaces and orthants]\label{example-half-spaces-and-orthants}
For
\(C=\{x:a^\top x\le b\}\),
\[
N_C(x)=
\begin{cases}
\{0\},&a^\top x<b,\\
\{\lambda a:\lambda\ge0\},&a^\top x=b.
\end{cases}
\]
For \(C=\mathbb R_+^d\), a vector \(v\in N_C(x)\) satisfies
\(v_i=0\) when \(x_i>0\) and \(v_i\le0\) when \(x_i=0\). These componentwise
relations are complementary slackness in geometric form.
\end{example}

### Constrained Fermat rule

\begin{theorem}[Variational inequality]\label{theorem-variational-inequality}
Let \(C\)
be nonempty, closed, and convex, and let \(f\) be differentiable and convex.
For \(x^\star\in C\), the following are equivalent:

\[
\begin{aligned}
&(i)\quad x^\star\in\operatorname*{arg\,min}_{x\in C}f(x),\\
&(ii)\quad \langle\nabla f(x^\star),x-x^\star\rangle\ge0
\quad(x\in C),\\
&(iii)\quad 0\in\nabla f(x^\star)+N_C(x^\star).
\end{aligned}
\]
\end{theorem}

\begin{proof}
If \(x^\star\) minimizes,
apply the one-dimensional necessary condition to
\(t\mapsto f(x^\star+t(x-x^\star))\) at \(t=0\), proving (ii). Convexity
gives
\[
f(x)\ge f(x^\star)+
\langle\nabla f(x^\star),x-x^\star\rangle,
\]
so (ii) implies global optimality. Finally, (ii) says precisely that
\(-\nabla f(x^\star)\in N_C(x^\star)\).
\end{proof}

### Projection as a fixed-point equation

\begin{proposition}[Projected optimality]\label{proposition-projected-optimality}
Under the
preceding assumptions, \(x^\star\) is optimal if and only if, for one
equivalently every \(\eta>0\),
\[
x^\star=P_C\!\left(x^\star-\eta\nabla f(x^\star)\right).
\]
\end{proposition}

\begin{proof}
The projection
characterization says \(p=P_Cz\) exactly when
\(\langle z-p,x-p\rangle\le0\) for all \(x\in C\). Substitute
\(p=x^\star\) and
\(z=x^\star-\eta\nabla f(x^\star)\), then divide by
\(-\eta<0\). The resulting inequality is the variational inequality above.
\end{proof}

This equivalence explains projected gradient descent:
\[
x_{k+1}=P_C(x_k-\eta_k\nabla f(x_k)).
\]
The algorithm seeks a fixed point of the exact optimality map. Projection is
not an after-the-fact correction; it is the resolvent
\((I+N_C)^{-1}\) of the normal-cone operator.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Projection of \((-2,3)\) onto the nonnegative quadrant gives \((0,3)\) since squared distance separates by coordinate.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Project onto the unit Euclidean ball instead.

\begin{hint}
Keep the direction.
\end{hint}

\begin{solution}
Cauchy–Schwarz maximizes alignment with the original vector. Its norm is \(\sqrt{13}>1\), so the projection is \((-2,3)/\sqrt{13}\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Boyd and Vandenberghe, *Convex Optimization*, Chapters 3 and 5 on conjugacy, duality and optimality conditions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
