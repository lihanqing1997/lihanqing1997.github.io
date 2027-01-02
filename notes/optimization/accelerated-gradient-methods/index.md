---
layout: note-detail
breadcrumb_child_label_en: "12. Accelerated gradient methods"
breadcrumb_child_label_fr: "12. Méthodes de gradient accéléré"
breadcrumb_child_label_zh: "12. 加速梯度方法"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/gradient-descent/"
note_next_url: "/notes/optimization/coordinate-descent-block-methods/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Inspect an extrapolation step.
{: .note-learning-goal}

Acceleration adds a carefully tuned extrapolation to the gradient step.
The extra sequence is not merely physical momentum: its coefficients are
chosen so that a weighted objective error and a weighted distance decrease
together, producing a \(1/k^2\) rate.

### Nesterov's convex iteration

\begin{definition}\label{definition-nesterov-s-convex-iteration}
Set \(x_0=y_0\) and
\(t_0=1\). For \(k\ge0\), define
\[
\begin{aligned}
x_{k+1}&=y_k-\frac1L\nabla f(y_k),\\
t_{k+1}&=\frac{1+\sqrt{1+4t_k^2}}2,\\
y_{k+1}&=x_{k+1}
+\frac{t_k-1}{t_{k+1}}(x_{k+1}-x_k).
\end{aligned}
\]
The recurrence implies \(t_{k+1}^2-t_{k+1}=t_k^2\) and
\(t_k\ge(k+2)/2\).
\end{definition}

\begin{lemma}[One-step model inequality]\label{lemma-one-step-model-inequality}
If \(f\)
is convex and \(L\)-smooth and
\(p_L(y)=y-L^{-1}\nabla f(y)\), then for every \(x\),
\[
f(p_L(y))-f(x)
\le\frac L2\bigl(\|x-y\|^2-\|x-p_L(y)\|^2\bigr).
\]
\end{lemma}

\begin{proof}
This is the three-point
inequality for a gradient step, with the base point renamed \(y\). It
follows by subtracting the convex lower model of \(f(x)\) from the
smooth quadratic upper model of \(f(p_L(y))\), then substituting
\(\nabla f(y)=L(y-p_L(y))\).
\end{proof}

### The accelerated potential

\begin{theorem}[Accelerated \(1/k^2\) rate]\label{theorem-accelerated-1-k-2-rate}
If
\(f\) is convex and \(L\)-smooth and \(x^\star\) is a minimizer, then the
preceding iteration satisfies
\[
f(x_k)-f^\star
\le\frac{2L\|x_0-x^\star\|^2}{(k+1)^2}
\qquad(k\ge1).
\]
\end{theorem}

\begin{proof}
Define
\(E_k=f(x_k)-f^\star\) and
\[
z_k=x_k+(t_k-1)(x_k-x_{k-1})
\quad(k\ge1),\qquad z_0=x_0.
\]
Apply the one-step model inequality at \(y_k\), first with
\(x=x_k\) and then with \(x=x^\star\). Multiply the second inequality by
\(t_{k+1}-1\), add the first, and use convexity to combine the two
comparison points. The identities defining \(y_k,t_k,z_k\) reduce the
result to
\[
t_{k+1}^2E_{k+1}
+\frac L2\|z_{k+1}-x^\star\|^2
\le
t_k^2E_k+\frac L2\|z_k-x^\star\|^2.
\]
Thus the potential telescopes. At \(k=0\), a gradient step and the
three-point inequality bound the initial potential by
\(\frac L2\|x_0-x^\star\|^2\). Since
\(t_k\ge(k+2)/2\), division by \(t_k^2\) gives the claimed rate after
reindexing.
\end{proof}

The potential explains the extrapolation coefficient: it is precisely what
makes the cross terms become \(\|z_{k+1}-x^\star\|^2\). Arbitrary momentum does
not preserve this cancellation.

### Acceleration with strong convexity

\begin{theorem}[Square-root condition-number rate]\label{theorem-square-root-condition-number-rate}
Suppose \(f\) is \(\mu\)-strongly convex and \(L\)-smooth. With
\[
\beta=\frac{\sqrt L-\sqrt\mu}{\sqrt L+\sqrt\mu},\qquad
y_k=x_k+\beta(x_k-x_{k-1}),\qquad
x_{k+1}=y_k-\frac1L\nabla f(y_k),
\]
an accelerated Lyapunov function decreases geometrically at rate
\(1-\sqrt{\mu/L}\). Consequently
\[
f(x_k)-f^\star
\le C\left(1-\frac1{\sqrt\kappa}\right)^k,
\qquad \kappa=L/\mu,
\]
where \(C\) depends on the initial point and momentum state.
\end{theorem}

\begin{proof}
Set \(q=\sqrt{\mu/L}\) and \(v_k=x_k+(1-q)(x_k-x_{k-1})/q\). Then \(y=(x_k+qv_k)/(1+q)\) and with \(g=\nabla f(y)\) the update gives
\[
v_{k+1}=(1-q)v_k+qy-qg/\mu.
\]
Write \(w=(1-q)v_k+qy\). Smoothness gives \(f(x_{k+1})\le f(y)-\|g\|^2/(2L)\). Expanding \(\mu\|v_{k+1}-x^\star\|^2/2\) cancels this last term because \(q^2/\mu=1/L\), leaving \(\mu\|w-x^\star\|^2/2-qg^\top(w-x^\star)\).

For the gradient term use \(q(w-x^\star)=(1-q)(y-x_k)+q(y-x^\star)\). Apply strong convexity at \(y\) toward \(x_k\) and \(x^\star\) with weights \(1-q,q\). This bounds \(f(y)-qg^\top(w-x^\star)\) by \((1-q)f(x_k)+q f^\star\) minus \(\mu[(1-q)\|x_k-y\|^2+q\|x^\star-y\|^2]/2\). By convexity of the squared norm \(\|w-x^\star\|^2\le(1-q)\|v_k-x^\star\|^2+q\|y-x^\star\|^2\). Cancel the matching terms. Thus \(E_{k+1}\le(1-q)E_k\) for \(E_k=f(x_k)-f^\star+\mu\|v_k-x^\star\|^2/2\). Iterate with \(C=E_0\).
\end{proof}

Ordinary gradient descent needs order
\(\kappa\log(1/\varepsilon)\) iterations for relative accuracy
\(\varepsilon\); acceleration reduces this to
\(\sqrt\kappa\log(1/\varepsilon)\). This dependence is optimal among
first-order black-box methods for smooth strongly convex functions.

### Oscillation, restart, and noise

\begin{example}[Quadratic modes]\label{example-quadratic-modes}
On
\(f(x)=\frac12x^\top Qx\), every eigencomponent follows a second-order
scalar recurrence. Tuning momentum to the spectral interval
\([\mu,L]\) damps all modes much faster than a first-order recurrence, but
an underestimated \(L\) can make high-curvature modes unstable.
\end{example}

In practice, backtracking estimates \(L\), and adaptive restart resets the
momentum when the objective rises or the extrapolation points in an
unproductive direction. Persistent stochastic-gradient noise can be amplified
by momentum; acceleration of deterministic optimization error does not
automatically accelerate statistical accuracy.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For successive iterates 1 and 3 with momentum \(1/2\), extrapolation gives \(3+(3-1)/2=4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
For objective \((x-3)^2\) compare objective values before and after extrapolation.

\begin{hint}
Evaluate the square.
\end{hint}

\begin{solution}
The value increases from zero to one. Momentum alone need not preserve monotone descent.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bubeck, *Convex Optimization: Algorithms and Complexity*, chapters on gradient, mirror and stochastic methods.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
