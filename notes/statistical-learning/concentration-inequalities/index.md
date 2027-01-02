---
layout: note-detail
breadcrumb_child_label_en: "4. Concentration inequalities"
breadcrumb_child_label_fr: "4. Inégalités de concentration"
breadcrumb_child_label_zh: "4. 集中不等式"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/empirical-risk-minimization/"
note_next_url: "/notes/statistical-learning/bias-variance-and-approximation/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Apply a finite-class deviation bound.
{: .note-learning-goal}

Concentration inequalities turn random empirical quantities into deterministic error bars. They are the finite-sample engine behind learning bounds.

### Hoeffding inequality

Bounded independent variables concentrate at a sub-Gaussian scale.

\begin{theorem}\label{theorem-hoeffding-inequality}
If \(X_1,\ldots,X_n\) are independent, \(a_i\le X_i\le b_i\), and \(S_n=\sum_i(X_i-\mathbb E X_i)\), then
\[
P(S_n\ge t)\le
\exp\left\{-\frac{2t^2}{\sum_{i=1}^n(b_i-a_i)^2}\right\}.
\]
\end{theorem}

\begin{proof}
For each \(\lambda>0\), Hoeffding's lemma gives
\[
\mathbb E e^{\lambda(X_i-\mathbb E X_i)}
\le \exp\{\lambda^2(b_i-a_i)^2/8\}.
\]
Independence multiplies moment generating functions. Chernoff's bound gives
\[
P(S_n\ge t)\le \exp\{-\lambda t+\lambda^2\sum_i(b_i-a_i)^2/8\}.
\]
Optimizing over \(\lambda\) yields the displayed bound.
\end{proof}

### Bernstein inequality

Variance-sensitive inequalities improve Hoeffding when the variance is small.

\begin{theorem}\label{theorem-bernstein-inequality}
If \(X_i\) are independent, centered, \(|X_i|\le B\), and \(\sum_i\mathbb E X_i^2\le v\), then
\[
P\left(\sum_iX_i\ge t\right)
\le \exp\left\{-\frac{t^2}{2(v+Bt/3)}\right\}.
\]
\end{theorem}

\begin{proof}
The exponential-moment estimate
\[
\log\mathbb E e^{\lambda X_i}\le \frac{\lambda^2\mathbb E X_i^2}{2(1-\lambda B/3)}
\]
holds for \(0<\lambda<3/B\). Summing over \(i\), applying Chernoff's method, and optimizing \(\lambda=t/(v+Bt/3)\) gives the inequality.
\end{proof}

### Bounded differences

Many learning statistics are not simple sums, but they are stable under replacing one observation.

\begin{theorem}\label{theorem-bounded-differences}
Let \(F(Z_1,\ldots,Z_n)\) satisfy
\[
\sup_{z_1,\ldots,z_n,z_i'}|F(z_1,\ldots,z_i,\ldots,z_n)-F(z_1,\ldots,z_i',\ldots,z_n)|\le c_i.
\]
Then
\[
P(F-\mathbb EF\ge t)\le \exp\left\{-\frac{2t^2}{\sum_i c_i^2}\right\}.
\]
\end{theorem}

\begin{proof}
Let \(M_i=\mathbb E(F\mid Z_1,\ldots,Z_i)\). The martingale increments satisfy \(|M_i-M_{i-1}|\le c_i\). Applying Azuma-Hoeffding to this Doob martingale gives the displayed inequality.
\end{proof}

### From fixed functions to classes

A fixed-function concentration bound becomes a learning bound only after controlling the size of the class.

\begin{proposition}\label{proposition-from-fixed-functions-to-classes}
If a tail bound \(P(|P_ng-Pg|>t)\le a(t)\) holds for every \(g\in\mathcal G\), and \(\mathcal G\) is finite, then
\[
P\left(\sup_{g\in\mathcal G}|P_ng-Pg|>t\right)\le |\mathcal G|a(t).
\]
\end{proposition}

\begin{proof}
The event that the supremum exceeds \(t\) is contained in the union of the events \(\{|P_ng-Pg|>t\}\) over \(g\in\mathcal G\). Apply the union bound.
\end{proof}

### Sub-Gaussian and sub-exponential variables

\begin{definition}\label{definition-sub-gaussian-and-sub-exponential-variables}
A centered random variable \(X\) is sub-Gaussian with variance proxy \(\sigma^2\) if
\[
\mathbb E e^{\lambda X}\le e^{\sigma^2\lambda^2/2}
\quad\text{for every }\lambda\in\mathbb R.
\]
It is sub-exponential with parameters \((\nu^2,b)\) if the same inequality holds for \(|\lambda|<1/b\), with \(\sigma^2\) replaced by \(\nu^2\).
\end{definition}

\begin{proposition}\label{proposition-sub-gaussian-and-sub-exponential-variables}
If independent centered \(X_i\) are sub-Gaussian with proxies \(\sigma_i^2\), then
\[
P\!\left(\left|\sum_{i=1}^nX_i\right|\ge t\right)
\le2\exp\!\left(-\frac{t^2}{2\sum_i\sigma_i^2}\right).
\]
If they are sub-exponential with common scale bound \(b\) and total variance proxy \(\nu^2=\sum_i\nu_i^2\), then
\[
P\!\left(\left|\sum_iX_i\right|\ge t\right)
\le2\exp\!\left[-\frac12\min\!\left\{\frac{t^2}{\nu^2},\frac{t}{b}\right\}\right].
\]
\end{proposition}

\begin{proof}
Independence multiplies moment generating functions. Chernoff's inequality then gives
\(\exp(-\lambda t+\lambda^2\sum_i\sigma_i^2/2)\); optimizing over unrestricted \(\lambda\) proves the sub-Gaussian claim. In the sub-exponential case the unconstrained optimum is valid only when \(t/\nu^2<1/b\). Otherwise take \(\lambda\) of order \(1/b\), producing the linear tail regime.
\end{proof}

### Orlicz norms and moment growth

\begin{definition}\label{definition-orlicz-norms-and-moment-growth}
For \(\alpha\ge1\), define
\[
\|X\|_{\psi_\alpha}
=\inf\{c>0:\mathbb E\exp(|X|^\alpha/c^\alpha)\le2\}.
\]
Finite \(\psi_2\)-norm is equivalent, up to universal constants, to sub-Gaussian tails; finite \(\psi_1\)-norm is equivalent to sub-exponential tails.
\end{definition}

\begin{proposition}\label{proposition-orlicz-norms-and-moment-growth}
The following are equivalent up to universal constants:
\[
P(|X|>t)\le2e^{-t^2/K^2},\qquad
(\mathbb E|X|^p)^{1/p}\le CK\sqrt p,\qquad
\|X\|_{\psi_2}\le C'K.
\]
\end{proposition}

\begin{proof}
Take \(K>0\). The tail bound gives \(P(e^{X^2/(3K^2)}>u)\le 2u^{-3}\) for \(u\ge1\). Integrating this tail from one and adding one bounds the exponential moment by two. Conversely Markov applied to that exponential moment at scale \(A\) gives the tail at scale \(A\). To pass to moments, maximize \(v^{p/2}e^{-v}\) at \(p/2\). With \(v=X^2/A^2\) this gives \(E|X|^p\le 2A^p(p/(2e))^{p/2}\) for \(p\ge1\).

Finally suppose \(\|X\|_p\le D\sqrt p\). By monotone convergence the exponential moment at scale \(A\) equals one plus a series whose \(k\)th term is at most \((2kD^2/A^2)^k/k!\). Since \(k!\ge(k/e)^k\), choosing \(A^2=4eD^2\) bounds the series by \(\sum_{k\ge1}2^{-k}=1\). If \(D=0\), \(X=0\) almost surely.
\end{proof}

### Variance-adaptive empirical means

\begin{corollary}\label{corollary-variance-adaptive-empirical-means}
If \(0\le X_i\le1\), \(\mu=\mathbb EX_i\), and
\(\widehat\mu=n^{-1}\sum_iX_i\), then with probability at least \(1-\delta\),
\[
|\widehat\mu-\mu|
\le \sqrt{\frac{2\operatorname{Var}(X_1)\log(2/\delta)}{n}}
+\frac{2\log(2/\delta)}{3n}.
\]
\end{corollary}

\begin{proof}
Apply Bernstein's inequality to
\(X_i-\mu\) in both directions, set the exponent equal to
\(\log(2/\delta)\), and use the elementary implication
\(t^2/\{2(v+t/3)\}\ge u\) whenever
\(t\ge\sqrt{2vu}+2u/3\).
\end{proof}

### Efron-Stein variance control

\begin{theorem}\label{theorem-efron-stein-variance-control}
Let \(Z_1',\ldots,Z_n'\) be an independent copy of \(Z_1,\ldots,Z_n\), and let
\(F_i'=F(Z_1,\ldots,Z_{i-1},Z_i',Z_{i+1},\ldots,Z_n)\). Then
\[
\operatorname{Var}(F)\le\frac12\sum_{i=1}^n
\mathbb E(F-F_i')^2.
\]
\end{theorem}

\begin{proof}
Let
\(M_i=\mathbb E(F\mid Z_1,\ldots,Z_i)\). Orthogonality of martingale differences gives
\(\operatorname{Var}(F)=\sum_i\mathbb E(M_i-M_{i-1})^2\).
Conditional Jensen's inequality bounds the \(i\)th term by
\(\tfrac12\mathbb E(F-F_i')^2\). Summation completes the proof.
\end{proof}

### Self-normalized concentration

\begin{theorem}\label{theorem-self-normalized-concentration}
Let \((X_t,\mathcal F_t)\) be a martingale-difference sequence that is conditionally \(R\)-sub-Gaussian, and let \(v_t\in\mathbb R^d\) be \(\mathcal F_{t-1}\)-measurable. Put
\[
S_t=\sum_{s=1}^t v_sX_s,\qquad
V_t=\lambda I+\sum_{s=1}^t v_sv_s^\top.
\]
Then, with probability at least \(1-\delta\), simultaneously for all \(t\),
\[
\|S_t\|_{V_t^{-1}}^2
\le 2R^2\log\!\left(
\frac{\det(V_t)^{1/2}}{\det(\lambda I)^{1/2}\delta}
\right).
\]
\end{theorem}

\begin{proof}
Take \(\lambda,R>0\) and \(0<\delta<1\). For fixed \(u\), define
\[
M_t(u)=\exp\{u^\top S_t/R-u^\top(V_t-\lambda I)u/2\}.
\]
The conditional mean of its multiplicative increment is at most one by the sub-Gaussian bound at predictable argument \(u^\top v_t/R\). Integrate with respect to \(N(0,\lambda^{-1}I)\). Conditional Tonelli preserves the supermartingale inequality, and the starting value is one. In the integral the exponent becomes
\[
-\tfrac12(u-V_t^{-1}S_t/R)^\top V_t(u-V_t^{-1}S_t/R)
+\|S_t\|_{V_t^{-1}}^2/(2R^2).
\]
The Gaussian normalizer contributes \(\det(\lambda I)^{1/2}/\det(V_t)^{1/2}\). Stop the mixture at its first crossing of \(1/\delta\) or at a deterministic horizon, whichever comes first. Its expectation is at most one, so the crossing probability by that horizon is at most \(\delta\). Increase the horizon to infinity and take logarithms on the no-crossing event. For \(R=0\) every increment is almost surely zero.
\end{proof}

This self-normalized form is the basic confidence-ellipsoid tool for linear bandits and adaptive least squares. Ordinary iid concentration is insufficient there because the design vectors depend on past observations.

### Matrix Bernstein inequality

\begin{theorem}\label{theorem-matrix-bernstein-inequality}
Let \(X_1,\ldots,X_n\) be independent, centered, self-adjoint \(d\times d\) random matrices with
\(\|X_i\|_{\mathrm{op}}\le L\) almost surely. Set
\(v=\|\sum_i\mathbb EX_i^2\|_{\mathrm{op}}\). Then
\[
P\!\left(\left\|\sum_iX_i\right\|_{\mathrm{op}}\ge t\right)
\le2d\exp\!\left\{-\frac{t^2}{2(v+Lt/3)}\right\}.
\]
\end{theorem}

\begin{proof}[Proof using an external trace inequality.]
Let \(0<\theta<3/L\). For \(|x|\le L\), the exponential series and \(k!\ge2\cdot3^{k-2}\) for \(k\ge2\) give \(e^{\theta x}\le1+\theta x+c x^2\) with \(c=\theta^2/[2(1-\theta L/3)]\). Diagonalize each summand, average, and use centering. Operator monotonicity of the logarithm then gives \(\log E e^{\theta X_i}\preceq\log(I+cEX_i^2)\preceq cEX_i^2\).

The external matrix-analysis input is the trace moment inequality in Tropp, *User-Friendly Tail Bounds for Sums of Random Matrices*, Lemma 3.4. For independent self-adjoint summands with finite exponential moments it gives
\[
E\,\mathrm{tr}\exp(\theta\textstyle\sum_i X_i)
\le\mathrm{tr}\exp(\textstyle\sum_i\log Ee^{\theta X_i})
\le d\,e^{cv}.
\]
Bounded spectra ensure finiteness. For the last step every eigenvalue of the sum in the exponent is at most \(cv\). The trace dominates the exponential of the largest eigenvalue, so Markov gives \(d\exp(cv-\theta t)\). Take \(\theta=t/(v+Lt/3)\) for \(t,v>0\), and repeat for \(-X_i\). The union bounds the norm. If \(v=0\) the sum of all expected squared column norms vanishes and every summand is zero almost surely.
\end{proof}

\begin{example}\label{example-matrix-bernstein-inequality}
For isotropic sub-Gaussian vectors \(X_i\in\mathbb R^d\), matrix concentration applied to
\(X_iX_i^\top-I\), after truncation or a sub-exponential refinement, yields
\[
\left\|\frac1n\sum_{i=1}^nX_iX_i^\top-I\right\|_{\mathrm{op}}
=O_P\!\left(\sqrt{\frac dn}+\frac dn\right).
\]
This controls empirical curvature in linear regression and generalized linear models.
\end{example}

Concentration controls fluctuations for a fixed object or a finite net. The pages on <a href="{{ '/notes/statistical-learning/rademacher-complexity/' | relative_url }}">Rademacher complexity</a> and <a href="{{ '/notes/statistical-learning/covering-numbers-and-entropy/' | relative_url }}">metric entropy</a> explain how to pass from such nets to infinite function classes.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For ten fixed rules with independent bounded losses in \([0,1]\) across 500 examples, the union bound at error 0.1 gives \(20e^{-10}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How many examples ensure an upper bound of 0.05 at the same tolerance?

\begin{hint}
Invert \(20e^{-0.02n}\).
\end{hint}

\begin{solution}
We need \(n\ge\log(400)/0.02\approx299.57\). Thus 300 suffice. No independence across rules is needed.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Shalev-Shwartz and Ben-David, *Understanding Machine Learning*, Chapter 4 on uniform convergence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
