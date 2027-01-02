---
layout: note-detail
breadcrumb_child_label_en: "12. Finite-sample optimality"
breadcrumb_child_label_fr: "12. Optimalité en échantillon fini"
breadcrumb_child_label_zh: "12. 有限样本最优性"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/confidence-sets-pivots/"
note_next_url: "/notes/statistical-inference/linear-and-generalized-linear-models/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Evaluate the gain from conditioning an unbiased estimator.
{: .note-learning-goal}

Finite-sample optimality compares procedures without taking \(n\to\infty\). Strong universal optima are rare, so classical theory obtains them by restricting the comparison class: unbiased estimators, level-\(\alpha\) tests, invariant procedures, or one-sided alternatives in monotone-likelihood-ratio families. Admissibility and minimaxity over unrestricted risk functions belong to <a href="{{ '/notes/statistical-decision-theory/' | relative_url }}">statistical decision theory</a>.

### Minimum-variance unbiased estimation

\begin{definition}\label{definition-minimum-variance-unbiased-estimation}
An estimator \(U\) is unbiased for \(g(\theta)\) if \(\mathbb E_\theta U=g(\theta)\) for every \(\theta\). It is uniformly minimum-variance unbiased if, for every unbiased \(V\) with finite variance,
\[
\operatorname{Var}_\theta(U)
\le\operatorname{Var}_\theta(V)
\qquad\text{for every }\theta.
\]
\end{definition}

\begin{theorem}[Lehmann-Scheffe theorem]\label{theorem-lehmann-scheffe-theorem}
If \(T\) is complete and sufficient and \(U\) is unbiased, then
\[
U^\star=\mathbb E(U\mid T)
\]
is the unique UMVU estimator of \(\mathbb E_\theta U\).
\end{theorem}

\begin{proof}\label{proof-1}
Sufficiency makes \(U^\star\) a parameter-free function of \(T\), and iterated expectation preserves unbiasedness. Rao-Blackwell gives
\[
\operatorname{Var}_\theta(U^\star)
\le\operatorname{Var}_\theta(U).
\]
Apply the same conditioning to every competing unbiased estimator. If \(V_1(T)\) and \(V_2(T)\) are both unbiased for the same target, then \(\mathbb E_\theta(V_1-V_2)=0\) for all \(\theta\); completeness forces equality almost surely. Thus every Rao-Blackwellized competitor equals \(U^\star\).
\end{proof}

\begin{example}[Poisson functional]\label{example-poisson-functional}
If \(X_1,\ldots,X_n\) are i.i.d. \(\operatorname{Poisson}(\lambda)\), then \(T=\sum_iX_i\sim\operatorname{Poisson}(n\lambda)\) is complete sufficient. Since
\[
\mathbb E\{T(T-1)\}=n^2\lambda^2,
\]
the estimator \(T(T-1)/n^2\) is the unique UMVU estimator of \(\lambda^2\).
\end{example}

### Cramer-Rao inequality and equality

\begin{theorem}[Multivariate information inequality]\label{theorem-multivariate-information-inequality}
Let \(U\in\mathbb R^k\) be unbiased for \(g(\theta)\), and suppose the regular score \(s_\theta\in\mathbb R^d\) has nonsingular information \(I(\theta)\). Then
\[
\operatorname{Cov}_\theta(U)
\succeq
Dg(\theta)I(\theta)^{-1}Dg(\theta)^\top.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Differentiating \(\mathbb E_\theta U=g(\theta)\) gives
\[
\operatorname{Cov}_\theta(U,s_\theta)=Dg(\theta).
\]
Put
\[
R=U-g(\theta)-Dg(\theta)I^{-1}s_\theta.
\]
Expanding the positive semidefinite matrix \(\mathbb E(RR^\top)\) and using \(\mathbb E(s_\theta s_\theta^\top)=I\) yields
\[
\operatorname{Cov}(U)-Dg\,I^{-1}Dg^\top\succeq0.
\]
\end{proof}

\begin{corollary}[Equality condition]\label{corollary-equality-condition}
Equality holds exactly when
\[
U-g(\theta)=Dg(\theta)I(\theta)^{-1}s_\theta(X)
\quad P_\theta\text{-almost surely}.
\]
Thus exact attainment requires the estimation error to be a linear function of the score at every parameter value, a stringent structural condition.
\end{corollary}

\begin{proof}\label{proof-of-corollary-equality-condition}
The difference between the covariance and its information lower bound is the covariance of the centered residual \(U-g(\theta)-Dg(\theta)I(\theta)^{-1}s_\theta\) from the projection calculation. Its trace is the expected squared norm. The matrix vanishes exactly when that nonnegative norm is zero almost surely.
\end{proof}

### Monotone likelihood ratios

\begin{definition}\label{definition-monotone-likelihood-ratios}
A family \(\{P_\theta:\theta\in\mathbb R\}\) has monotone likelihood ratio in \(T\) if, whenever \(\theta_1>\theta_0\),
\[
\frac{p_{\theta_1}(x)}{p_{\theta_0}(x)}
\]
is a nondecreasing function of \(T(x)\).
\end{definition}

\begin{theorem}[Karlin-Rubin theorem]\label{theorem-karlin-rubin-theorem}
In a monotone-likelihood-ratio family, a test
\[
\phi^\star=1_{\{T>c\}}+\gamma1_{\{T=c\}},
\qquad \mathbb E_{\theta_0}\phi^\star=\alpha,
\]
is uniformly most powerful of level \(\alpha\) for
\[
H_0:\theta\le\theta_0
\quad\text{against}\quad
H_1:\theta>\theta_0.
\]
\end{theorem}

\begin{proof}\label{proof-3}
For every fixed \(\theta_1>\theta_0\), monotone likelihood ratio makes the Neyman-Pearson rejection region for \(\theta_0\) versus \(\theta_1\) an upper set in \(T\). The same critical value \(c\), determined by size at \(\theta_0\), is therefore most powerful against every \(\theta_1>\theta_0\). Moreover, stochastic monotonicity of \(T\) implies
\[
\sup_{\theta\le\theta_0}\mathbb E_\theta\phi^\star
=\mathbb E_{\theta_0}\phi^\star=\alpha.
\]
Hence the test is level \(\alpha\) for the composite null and simultaneously most powerful at every alternative.
\end{proof}

\begin{example}[binomial one-sided test]\label{example-binomial-one-sided-test}
For \(X\sim\operatorname{Binomial}(n,p)\),
\[
\frac{P_{p_1}(X=x)}{P_{p_0}(X=x)}
=\left(\frac{p_1(1-p_0)}{p_0(1-p_1)}\right)^x
\left(\frac{1-p_1}{1-p_0}\right)^n,
\]
which increases in \(x\) when \(p_1>p_0\). Therefore upper-tail tests are UMP for \(p\le p_0\) against \(p>p_0\), with boundary randomization if exact size is required.
\end{example}

### Why two-sided UMP tests usually fail

For testing \(\theta=\theta_0\) against \(\theta\ne\theta_0\), the most powerful test against \(\theta_1>\theta_0\) rejects in the upper tail, while the most powerful test against \(\theta_1<\theta_0\) rejects in the lower tail. No single level-\(\alpha\) allocation can usually be most powerful in both directions. Imposing unbiasedness leads to the weaker UMPU criterion.

\begin{definition}\label{definition-why-two-sided-ump-tests-usually-fail}
A level-\(\alpha\) test of \(H_0:\theta\in\Theta_0\) is unbiased if
\[
\mathbb E_\theta\phi\ge\alpha
\quad\text{for every }\theta\in\Theta_1,
\]
when its null rejection probability is exactly \(\alpha\). It is UMPU if it maximizes power at each alternative among all unbiased level-\(\alpha\) tests.
\end{definition}

In regular one-parameter exponential families, conditioning on a complete sufficient statistic for nuisance parameters and choosing two critical tails to satisfy both a size equation and a zero derivative of power at the null often yields a UMPU test. The classical two-sided \(t\)-test and equal-tail exact tests fit this structure.

### Conditioning away nuisance parameters

\begin{proposition}[Conditional exactness]\label{proposition-conditional-exactness}
Suppose \(S\) is sufficient for a nuisance parameter under the null and the conditional distribution of \(T\mid S\) depends only on the target null value. A conditional test satisfying
\[
\mathbb E_{\theta,\eta}(\phi\mid S)=\alpha
\quad\text{under }H_0
\]
has unconditional size \(\alpha\) for every nuisance value \(\eta\).
\end{proposition}

\begin{proof}\label{proof-4}
By iterated expectation,
\[
\mathbb E_{\theta,\eta}\phi
=\mathbb E_{\theta,\eta}\{\mathbb E_{\theta,\eta}(\phi\mid S)\}
=\alpha.
\]
\end{proof}

Fisher's exact test conditions on fixed margins so that the remaining hypergeometric law no longer contains the nuisance success probabilities. Such exactness is model-specific: conditioning can also discard power when the chosen statistic is not genuinely ancillary or sufficient for nuisance structure.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With two independent Bernoulli trials, estimating \(p\) by the first outcome has variance \(p(1-p)\). Given the sum, symmetry gives conditional expectation equal to half the sum and halves the variance.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Condition the indicator of first success and second failure on the sum.

\begin{hint}
Only a split pair contributes.
\end{hint}

\begin{solution}
Given sum one, either order is equally probable for interior \(p\). At sums zero and two the event is impossible. Thus the estimator is half the indicator of sum one and has mean \(p(1-p)\), including at both endpoints.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Casella and Berger (2002), *Statistical Inference*, 2nd ed., Chapters 7–8 on evaluating estimators and tests.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
