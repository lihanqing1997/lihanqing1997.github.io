---
layout: note-detail
breadcrumb_child_label_en: "24. Sparse optimization and coordinate-proximal methods"
breadcrumb_child_label_fr: "24. Optimisation parcimonieuse et méthodes coordonnées-proximales"
breadcrumb_child_label_zh: "24. 稀疏优化与坐标近端方法"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/splitting-methods-admm/"
note_next_url: "/notes/optimization/monotone-operators-variational-inequalities/"
note_kind: chapter
note_chapter: 24
---
{% capture lesson %}

**Learning goal.** Identify an inactive lasso coordinate.
{: .note-learning-goal}

Sparsity is created by a nonsmooth geometry: the \(\ell_1\) ball has corners
on coordinate subspaces, and its subdifferential contains intervals at zero.
The same KKT equations drive optimization, screening, and statistical
support-recovery arguments.

### Lasso optimality coordinate by coordinate

For a differentiable convex loss \(\ell\), consider
\[
\widehat\beta\in\operatorname*{arg\,min}_{\beta\in\mathbb R^p}
\{\ell(\beta)+\lambda\|\beta\|_1\}.
\]
The Fermat rule is
\[
0\in\nabla\ell(\widehat\beta)+\lambda\partial\|\widehat\beta\|_1.
\]

\begin{theorem}[Coordinatewise KKT conditions]\label{theorem-coordinatewise-kkt-conditions}
A
vector \(\widehat\beta\) is optimal if and only if
\[
\begin{cases}
\nabla_j\ell(\widehat\beta)
=-\lambda\operatorname{sign}(\widehat\beta_j),
&\widehat\beta_j\ne0,\\[3pt]
|\nabla_j\ell(\widehat\beta)|\le\lambda,
&\widehat\beta_j=0.
\end{cases}
\]
\end{theorem}

\begin{proof}
The subdifferential of
\(|t|\) is \(\{\operatorname{sign}(t)\}\) for \(t\ne0\) and
\([-1,1]\) at zero. Since the \(\ell_1\) norm is separable, its
subdifferential is the Cartesian product of these coordinate sets.
Substituting into the Fermat inclusion gives the two cases.
\end{proof}

Inactive variables need not have zero loss gradient; the penalty can balance
any gradient within \([-\lambda,\lambda]\). This interval is what permits
exact zeros.

### Soft thresholding from a scalar subproblem

\begin{proposition}[Thresholding formula]\label{proposition-thresholding-formula}
For
\(a>0\), the unique minimizer of
\[
\frac a2t^2-bt+\lambda|t|
\]
is
\[
t^\star=\frac1aS_\lambda(b),\qquad
S_\lambda(b)=\operatorname{sign}(b)(|b|-\lambda)_+.
\]
\end{proposition}

\begin{proof}
The optimality inclusion is
\(0\in at-b+\lambda\partial|t|\). If \(t>0\), it gives
\(t=(b-\lambda)/a\), valid when \(b>\lambda\). If \(t<0\), it gives
\(t=(b+\lambda)/a\), valid when \(b<-\lambda\). At \(t=0\), it holds
exactly when \(|b|\le\lambda\). Combining the cases yields the formula.
\end{proof}

This scalar result is simultaneously the lasso coordinate update and the
proximal map of \(\lambda|\cdot|\). Coordinate descent and proximal gradient
therefore use the same local operation in different update geometries.

### Structured sparsity through proximal maps

\begin{example}[Group lasso]\label{example-group-lasso}
For a block
\(v\in\mathbb R^m\),
\[
\operatorname{prox}_{\tau\|\cdot\|_2}(v)
=\left(1-\frac{\tau}{\|v\|_2}\right)_+v.
\]
Thus an entire group is set to zero when its Euclidean norm is below the
threshold.
\end{example}

\begin{example}[Nuclear norm]\label{example-nuclear-norm}
If
\(Y=U\operatorname{diag}(\sigma_i)V^\top\), then
\[
\operatorname{prox}_{\tau\|\cdot\|_*}(Y)
=U\operatorname{diag}((\sigma_i-\tau)_+)V^\top.
\]
Singular-value thresholding is the matrix analogue of soft thresholding
and promotes low rank.
\end{example}

### Safe screening from a dual region

Suppose a computable duality gap confines a dual optimizer
\(\theta^\star\) to a ball \(B(\theta_c,r)\). For least-squares lasso, the dual
constraint is \(\|X^\top\theta^\star\|_\infty\le\lambda\). If
\[
|X_j^\top\theta_c|+\|X_j\|r<\lambda,
\]
then \(|X_j^\top\theta^\star|<\lambda\), so complementary slackness forces
\(\widehat\beta_j=0\). This is a safe screening rule: it removes a coordinate
without changing the exact solution.

Optimization conditions alone do not guarantee correct variable selection.
Statistical support recovery also requires signal strength and design
conditions, developed in
<a href="{{ '/notes/statistical-learning/compatibility-irrepresentability-support-recovery/' | relative_url }}">compatibility and irrepresentability</a>.
The KKT equation is the bridge between the computational and statistical
arguments.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With unit column squared norm and partial residual correlation 0.3, a threshold 0.5 gives coefficient zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Change the correlation to \(-0.8\).

\begin{hint}
Use signed soft thresholding.
\end{hint}

\begin{solution}
The magnitude exceeds the threshold by 0.3. Restoring the sign gives \(-0.3\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Parikh and Boyd, *Proximal Algorithms*, §§2–4 on proximal operators, splitting and optimization.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
