---
layout: note-detail
breadcrumb_child_label_en: "14. Stochastic gradient methods"
breadcrumb_child_label_fr: "14. Méthodes de gradient stochastique"
breadcrumb_child_label_zh: "14. 随机梯度方法"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/coordinate-descent-block-methods/"
note_next_url: "/notes/optimization/mirror-descent-bregman-geometry/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Evaluate one noisy gradient step.
{: .note-learning-goal}

Stochastic gradient descent replaces an exact gradient by a noisy but cheap
estimate. Its analysis must balance deterministic contraction against the
variance injected at every iteration.

### Stochastic first-order oracle

\begin{definition}\label{definition-stochastic-first-order-oracle}
Let
\(\mathcal F_k\) contain the iterates and randomness observed through time
\(k\). A stochastic gradient \(G_k\) at \(x_k\) is conditionally unbiased
if
\[
\mathbb E[G_k\mid\mathcal F_k]=\nabla f(x_k).
\]
Stochastic gradient descent is
\[
x_{k+1}=x_k-\eta_kG_k.
\]
A common noise condition is
\(\mathbb E[\|G_k-\nabla f(x_k)\|^2\mid\mathcal F_k]\le\sigma^2\).
\end{definition}

For a finite-sum objective
\(f(x)=n^{-1}\sum_{i=1}^nf_i(x)\), drawing \(I_k\) uniformly and setting
\(G_k=\nabla f_{I_k}(x_k)\) is unbiased. A mini-batch average reduces the
conditional variance approximately by the batch size when its draws are
independent.

### The basic squared-distance recursion

\begin{lemma}[Robbins-Monro recursion]\label{lemma-robbins-monro-recursion}
Suppose
\(f\) is \(\mu\)-strongly convex with minimizer \(x^\star\), the oracle is
unbiased, and
\(\mathbb E[\|G_k\|^2\mid\mathcal F_k]\le G^2\). Then
\[
\mathbb E[\|x_{k+1}-x^\star\|^2\mid\mathcal F_k]
\le(1-2\mu\eta_k)\|x_k-x^\star\|^2+\eta_k^2G^2.
\]
\end{lemma}

\begin{proof}
Expand the update:
\[
\|x_{k+1}-x^\star\|^2
=\|x_k-x^\star\|^2
-2\eta_k\langle G_k,x_k-x^\star\rangle
+\eta_k^2\|G_k\|^2.
\]
Take conditional expectation. Strong convexity and
\(\nabla f(x^\star)=0\) imply
\(\langle\nabla f(x_k),x_k-x^\star\rangle
\ge\mu\|x_k-x^\star\|^2\). Substitute the moment bound.
\end{proof}

### Decreasing steps and almost-sure convergence

\begin{theorem}[Robbins-Monro convergence]\label{theorem-robbins-monro-convergence}
Under
the preceding conditions, if
\[
\sum_{k=0}^\infty\eta_k=\infty,\qquad
\sum_{k=0}^\infty\eta_k^2<\infty,
\]
then \(x_k\to x^\star\) almost surely. With
\(\eta_k=1/(\mu(k+1))\), one obtains
\[
\mathbb E\|x_k-x^\star\|^2=O\!\left(\frac{G^2}{\mu^2k}\right).
\]
\end{theorem}

\begin{proof}
Take deterministic positive steps and square-integrable initial error. Let \(D_k=\|x_k-x^\star\|^2\) and \(T_k=G^2\sum_{i\ge k}\eta_i^2\). The preceding recursion yields \(E[D_{k+1}+T_{k+1}\mid\mathcal F_k]\le D_k+T_k-2\mu\eta_kD_k\). The nonnegative supermartingale converges almost surely and \(T_k\to0\), so \(D_k\) converges. Sum the expectation inequalities. The nonnegative series \(\sum\eta_kD_k\) has finite expectation and hence is finite almost surely. A positive limit of \(D_k\) would contradict \(\sum\eta_k=\infty\).

For the specified steps put \(A=G^2/\mu^2\). At \(k=0\) the recursion gives \(ED_1\le A\). If \(ED_k\le A/k\) for \(k\ge1\), then \(ED_{k+1}\le A(k-1)/(k(k+1))+A/(k+1)^2\le A/(k+1)\). Induction gives the rate.
\end{proof}

### Constant steps reach a noise floor

\begin{proposition}[Stationary error scale]\label{proposition-stationary-error-scale}
With a
constant step \(0<\eta<1/(2\mu)\), the same recursion gives
\[
\mathbb E\|x_k-x^\star\|^2
\le(1-2\mu\eta)^k\|x_0-x^\star\|^2
+\frac{\eta G^2}{2\mu}.
\]
Thus a larger step contracts faster but leaves a larger asymptotic
neighborhood.
\end{proposition}

\begin{proof}
Iterate the affine recursion
and sum the geometric series:
\[
\eta^2G^2\sum_{j=0}^{k-1}(1-2\mu\eta)^j
\le\frac{\eta G^2}{2\mu}.
\]
\end{proof}

### Polyak-Ruppert averaging

For smooth stochastic approximation, the averaged iterate
\[
\bar x_k=\frac1k\sum_{j=1}^kx_j
\]
can attain the optimal \(1/k\) mean-square scale under less delicate step-size
tuning. Locally, write
\[
\nabla f(x)\approx H(x-x^\star),\qquad
G_k=\nabla f(x_k)+\xi_k.
\]
After averaging, the asymptotic covariance is
\[
\sqrt{k}(\bar x_k-x^\star)
\ \Longrightarrow\
N(0,H^{-1}\Sigma H^{-1}),
\]
where \(\Sigma\) is the covariance of the gradient noise at the optimum. This
is the same sandwich form that appears in asymptotic statistics.

Algorithmic subsampling noise and statistical data noise are distinct. One
can drive the first to zero by more computation, while the second determines
the inferential accuracy of the empirical objective itself.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For gradient estimate \(x+\xi\) with centered unit variance noise, the next conditional squared error is \((1-\eta)^2x^2+\eta^2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
At \(x=1\) find the best single-step size.

\begin{hint}
Minimize the quadratic in \(\eta\).
\end{hint}

\begin{solution}
The expression is \(2(\eta-1/2)^2+1/2\), minimized at \(1/2\). This choice depends on the current error.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bubeck, *Convex Optimization: Algorithms and Complexity*, chapters on gradient, mirror and stochastic methods.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
