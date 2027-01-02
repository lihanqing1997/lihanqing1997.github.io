---
layout: note-detail
breadcrumb_child_label_en: "27. Sieve and penalized estimators"
breadcrumb_child_label_fr: "27. Estimateurs par tamis et pénalisés"
breadcrumb_child_label_zh: "27. 筛估计与惩罚估计量"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/rates-of-m-estimators/"
note_next_url: "/notes/empirical-processes/semiparametric-and-random-empirical-processes/"
note_kind: chapter
note_chapter: 27
---
{% capture lesson %}

**Learning goal.** Balance a series bias and a stochastic error.
{: .note-learning-goal}

Infinite-dimensional estimation requires a mechanism that prevents the empirical criterion from fitting arbitrarily fine noise. A sieve imposes a hard complexity bound; a penalty imposes a soft one. In both cases, approximation error decreases as the admissible model expands, while empirical-process fluctuation increases.

### Sieve estimators

\begin{definition}\label{definition-sieve-estimators}
A sieve is a sequence
\(\Theta_n\subset\Theta\), usually finite dimensional, whose union is dense in the target space. A sieve \(M\)-estimator satisfies
\[
M_n(\hat\theta_n)
\geq\sup_{\theta\in\Theta_n}M_n(\theta)-o_p(1).
\]
Let
\[
\theta_n^\circ\in\arg\max_{\theta\in\Theta_n}M(\theta)
\]
be a population sieve projection.
\end{definition}

\begin{proposition}[basic sieve decomposition]\label{proposition-basic-sieve-decomposition}
For any metric \(d\),
\[
d(\hat\theta_n,\theta_0)
\leq
d(\hat\theta_n,\theta_n^\circ)
+d(\theta_n^\circ,\theta_0).
\]
The second term is approximation bias. The first is stochastic estimation error within \(\Theta_n\), controlled by local curvature and entropy of the sieve criterion class.
\end{proposition}

\begin{proof}\label{proof-of-proposition-basic-sieve-decomposition}
Insert the deterministic approximant \(\theta_n^\circ\) as the intermediate point in the triangle inequality. This separates the sample-dependent distance from the approximation error without assuming either tends to zero. A rate for the first distance requires additional identification and stochastic control.
\end{proof}

The decomposition is elementary but organizes the proof: first approximate the target by a sieve element, then analyze the empirical optimizer relative to that projection. Treating \(\theta_n^\circ\) as if it were exactly \(\theta_0\) can conceal a bias larger than the stochastic limit.

### Series least squares

\begin{theorem}[rate calculation]\label{theorem-rate-calculation}
Suppose
\(g_0\) is \(s\)-smooth on \([0,1]^d\), and a \(k\)-dimensional basis admits an approximation \(g_k^\circ\) satisfying
\[
\|g_k^\circ-g_0\|_{P_X,2}\lesssim k^{-s/d}.
\]
For i.i.d. observations in a population-orthonormal basis, if the smallest eigenvalue of the empirical Gram matrix is bounded away from zero with probability tending to one and noise has conditional mean zero and uniformly bounded conditional variance, series least squares has
\[
\|\hat g_k-g_0\|_{P_X,2}
=
O_p\!\left(k^{-s/d}+\sqrt{k/n}\right).
\]
Balancing the two terms gives
\[
k\asymp n^{d/(2s+d)},
\qquad
\|\hat g_k-g_0\|_{P_X,2}
=O_p(n^{-s/(2s+d)}).
\]
\end{theorem}

\begin{proof}\label{proof-1}
Write \(B\) for the sample basis matrix, \(G=B^\top B/n\), \(r_i=g_0(X_i)-g_k^\circ(X_i)\) and \(\epsilon_i=Y_i-g_0(X_i)\). On the event \(G\succeq cI\), the coefficient difference from the approximant equals \(G^{-1}B^\top(r+\epsilon)/n\). The operator \(G^{-1}B^\top/n\) times its transpose is \(G^{-1}/n\), so the first term has norm at most \(\|r\|_2/\sqrt{nc}\). Since \(E\|r\|_2^2/n\lesssim k^{-2s/d}\), Markov gives order \(O_p(k^{-s/d})\).

Conditionally on the design the noise term has mean zero and covariance bounded by \(\sigma^2G^{-1}/n\). Its conditional expected squared norm is at most \(\sigma^2 k/(nc)\). Markov and the vanishing probability of the bad Gram event give order \(O_p(\sqrt{k/n})\). Population orthonormality turns coefficient norm into prediction norm. Add the approximation error by the triangle inequality. Setting \(k^{-2s/d}=k/n\) gives the stated dimension and rate.
\end{proof}

### Penalized empirical risk

\begin{definition}\label{definition-penalized-empirical-risk}
Given a nonnegative complexity functional \(J\), a penalized estimator minimizes
\[
P_n\ell_\theta+\lambda_nJ(\theta)
\]
or equivalently maximizes \(P_nm_\theta-\lambda_nJ(\theta)\).
\end{definition}

The penalty is not only a numerical device. Its sublevel sets
\[
\Theta(R)=\{\theta:J(\theta)\leq R\}
\]
often have finite entropy. The basic inequality shows that \(\hat\theta_n\) lies in a random sublevel set whose radius can be bounded, thereby localizing the empirical process.

### The penalized least-squares basic inequality

\begin{theorem}\label{theorem-the-penalized-least-squares-basic-inequality}
In the regression model
\(Y=f_0(X)+\varepsilon\), \(E(\varepsilon\mid X)=0\), let
\[
\hat f\in\arg\min_{f\in\mathcal F}
\left\{P_n(Y-f(X))^2+\lambda J(f)\right\}.
\]
Then, for every \(f\in\mathcal F\),
\[
\|\hat f-f_0\|_{P_n,2}^2
+\lambda J(\hat f)
\leq
\|f-f_0\|_{P_n,2}^2
+\lambda J(f)
+2P_n\{\varepsilon(\hat f-f)\}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Optimality gives
\[
P_n(Y-\hat f)^2+\lambda J(\hat f)
\leq P_n(Y-f)^2+\lambda J(f).
\]
Substitute \(Y=f_0+\varepsilon\) and expand both squares. The common
\(P_n\varepsilon^2\) terms cancel, leaving the displayed inequality. \(\square\)
\end{proof}

All stochastic analysis is now concentrated in the multiplier-type term
\(P_n\{\varepsilon(\hat f-f)\}\). One bounds it uniformly over sets indexed by both prediction distance and penalty radius, then absorbs part of the quadratic loss into the left side.

### An abstract oracle inequality

\begin{proposition}\label{proposition-an-abstract-oracle-inequality}
Suppose an event of probability at least \(1-\eta\) satisfies, for every \(g\) in the relevant difference class,
\[
2|P_n(\varepsilon g)|
\leq\frac12\|g\|_{P_n,2}^2+\operatorname{pen}(g).
\]
Then the basic inequality implies, on this event,
\[
\|\hat f-f_0\|_{P_n,2}^2
\lesssim
\inf_{f\in\mathcal F}
\left[
\|f-f_0\|_{P_n,2}^2
+\lambda J(f)
+\operatorname{pen}(\hat f-f)
\right].
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-an-abstract-oracle-inequality}
Assume the penalty and its multiplier are nonnegative. Set \(a=\hat f-f_0\), \(b=f-f_0\) and use the empirical norm. Young's inequality gives \(2|\langle a,b\rangle|\le\|a\|^2/2+2\|b\|^2\). Therefore
\[
\tfrac12\|a-b\|^2\le\tfrac34\|a\|^2+\tfrac32\|b\|^2 .
\]
Substitute the noise bound and this estimate in the basic inequality, dropping the nonnegative fitted penalty. Moving the fitted term to the left gives \(\|a\|^2/4\le(5/2)\|b\|^2+\lambda J(f)+\operatorname{pen}(\hat f-f)\). The event works simultaneously for every competitor, so multiply by four and take the infimum. The cruder bound with coefficient one on \(\|a\|^2\) would leave no term to absorb.
\end{proof}

A useful oracle inequality makes the last penalty deterministic or bounds it by the same complexity assigned to \(f\). The result then compares \(\hat f\) with every candidate, automatically selecting a near-optimal approximation–estimation tradeoff.

### Sparsity penalties

\begin{example}[lasso basic inequality]\label{example-lasso-basic-inequality}
In fixed-design linear regression \(Y=X\beta_0+\varepsilon\),
\[
\hat\beta
\in\arg\min_\beta
\left\{\frac1n\|Y-X\beta\|_2^2+2\lambda\|\beta\|_1\right\}.
\]
With \(\Delta=\hat\beta-\beta_0\),
\[
\frac1n\|X\Delta\|_2^2
+2\lambda\|\hat\beta\|_1
\leq
\frac2n\varepsilon^\top X\Delta
+2\lambda\|\beta_0\|_1.
\]
On \(\|X^\top\varepsilon/n\|_\infty\leq\lambda/2\), duality bounds the stochastic term by \(\lambda\|\Delta\|_1\). For \(S\) the support of \(\beta_0\), the triangle inequality gives \(\|\beta_0\|_1-\|\hat\beta\|_1\le\|\Delta_S\|_1-\|\Delta_{S^c}\|_1\). Thus
\[
\|X\Delta\|_2^2/n+\lambda\|\Delta_{S^c}\|_1\le3\lambda\|\Delta_S\|_1.
\]
For \(\lambda>0\) this gives the cone condition. If \(\|Xv\|_2/\sqrt n\ge\kappa\|v\|_2\) on this cone with \(\kappa>0\), then \(\kappa^2\|\Delta\|_2^2\le3\lambda\sqrt{|S|}\|\Delta\|_2\). Dividing when the error is nonzero gives the coefficient bound \(3\lambda\sqrt{|S|}/\kappa^2\) and the zero case also satisfies it.
\end{example}

### Quadratic penalties and effective dimension

\begin{example}[spectral regularization]\label{example-spectral-regularization}
For a Hilbert-space penalty
\(J(f)=\|f\|_{\mathcal H}^2\), diagonalize the empirical or population covariance operator with eigenvalues \(\mu_j\). The regularized effective dimension
\[
d_{\mathrm{eff}}(\lambda)
=\sum_{j\geq1}\frac{\mu_j}{\mu_j+\lambda}
\]
replaces the raw dimension in variance bounds. The estimation term is typically of order
\(\sqrt{d_{\mathrm{eff}}(\lambda)/n}\), while regularization bias grows with \(\lambda\).
\end{example}

### Choosing complexity

For a sieve, choose dimension so approximation and stochastic errors balance. For a penalty, choose \(\lambda_n\) large enough to dominate the localized empirical process but small enough that regularization bias vanishes. Data-dependent selection by cross-validation, Lepski's method, information criteria, or aggregation requires another uniform argument over the candidate tuning parameters; it is not automatically justified by a rate proved for one deterministic choice.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If \(s=2,d=1\), balancing \(k^{-2}\) and \(\sqrt{k/n}\) gives \(k\asymp n^{1/5}\) and error \(n^{-2/5}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repeat for \(d=2\) at the same smoothness.

\begin{hint}
Square both terms.
\end{hint}

\begin{solution}
Now \(k^{-2}=k/n\) after squaring, so \(k\asymp n^{1/3}\) and error has order \(n^{-1/3}\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 24 on approximation and stochastic error in smoothing.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
