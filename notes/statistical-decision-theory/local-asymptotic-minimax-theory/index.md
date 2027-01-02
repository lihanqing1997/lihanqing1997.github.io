---
layout: note-detail
breadcrumb_child_label_en: "16. Local asymptotic minimax theory"
breadcrumb_child_label_fr: "16. Théorie minimax asymptotique locale"
breadcrumb_child_label_zh: "16. 局部渐近极小极大理论"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/local-asymptotic-normality/"
note_next_url: "/notes/statistical-decision-theory/convolution-and-asymptotic-admissibility/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Distinguish bounded-radius from global minimax risk.
{: .note-learning-goal}

LAN identifies a Gaussian limit experiment. Local asymptotic minimax theory converts the optimal risk in that limit into a lower bound for every sequence of procedures in shrinking neighborhoods of the original parameter. Finite priors provide the rigorous bridge.

### Local loss and neighborhood risk

\begin{definition}\label{definition-local-loss-and-neighborhood-risk}
Let the LAN rate be \(r_n\), and let \(T_n\) estimate \(\theta\). For a loss
\(\ell:\mathbb R^p\to[0,\infty)\), the local risk at \(h\) is
\[
R_n(h,T_n)
=
E_{\theta_0+r_n^{-1}h}
\ell\!\left(
r_n\{T_n-(\theta_0+r_n^{-1}h)\}
\right).
\]
\end{definition}

The centering uses the true local parameter. A fixed estimator bias of order \(r_n^{-1}\) therefore remains visible in the limit.

### The Gaussian benchmark

\begin{theorem}[Gaussian location minimaxity]\label{theorem-gaussian-location-minimaxity}
Observe
\(Y=h+Z\), \(Z\sim N_p(0,I^{-1})\), \(h\in\mathbb R^p\). Let \(\ell\) be bowl-shaped: its sublevel sets are convex and symmetric about zero. Then
\[
\inf_\delta\sup_{h\in\mathbb R^p}
E_h\ell\{\delta(Y)-h\}
=
E\ell(Z),
\]
attained by \(\delta(Y)=Y\).
\end{theorem}

\begin{proof}\label{proof-1}
Assume a measurable nonnegative loss and positive definite \(I\). For any centered Gaussian \(U\) with nonsingular covariance and symmetric convex set \(C\), translating \(C\) cannot increase its Gaussian probability. To see this, intersect with a centered Gaussian density superlevel ellipsoid \(D\). The sets \((C+a)\cap D\) and \((C-a)\cap D\) are reflections. Their midpoint sum is contained in \(C\cap D\) by convexity, and Brunn–Minkowski bounds its volume below by their common volume. Integrating over density levels proves the probability claim. Apply it to each loss sublevel and integrate the complementary probabilities to get \(E\ell(U-a)\ge E\ell(U)\).

For prior \(N(0,t^2 I^{-1})\), completing the square gives posterior mean \(bY\) and covariance \(bI^{-1}\) where \(b=t^2/(1+t^2)\). The translation argument shows that the posterior mean is Bayes with risk \(E\ell(\sqrt b Z)\). Every maximum risk dominates this Bayes risk. As \(t\to\infty\) the densities converge pointwise to the density of \(Z\), so Fatou gives a lower limit at least \(E\ell(Z)\). The rule \(Y\) has this constant risk, giving the reverse inequality.

For squared loss \(\ell(u)=\|u\|_2^2\), the value is
\(\operatorname{tr}(I^{-1})\). For a weighted quadratic loss, it is
\(\operatorname{tr}(WI^{-1})\).
\end{proof}

### The local asymptotic minimax theorem

\begin{theorem}\label{theorem-the-local-asymptotic-minimax-theorem}
Suppose the experiments are LAN at \(\theta_0\) with nonsingular information \(I\), and let \(\ell\) be bounded, continuous, and bowl-shaped. Then
\[
\lim_{c\to\infty}\liminf_{n\to\infty}
\inf_{T_n}
\sup_{\|h\|\leq c}
R_n(h,T_n)
\geq
E\ell(I^{-1/2}Z),
\qquad Z\sim N_p(0,I_p).
\]
The same conclusion for unbounded lower-semicontinuous losses follows by truncation when the required moment control holds.
\end{theorem}

\begin{proof}\label{proof-2}
Fix a finite set
\(H=\{h_1,\ldots,h_k\}\) and a prior \(\pi\) on it. Weak convergence of the local finite experiments to the corresponding Gaussian subexperiment implies that the limiting Bayes risk of any sequence \(T_n\) is at least the optimal Gaussian Bayes risk:
\[
\liminf_n\sum_{j=1}^k\pi_jR_n(h_j,T_n)
\geq r_{\mathcal G}(\pi).
\]
Since a supremum dominates a prior average,
\[
\liminf_n\sup_{h\in H}R_n(h,T_n)
\geq r_{\mathcal G}(\pi).
\]
Take the infimum over \(T_n\). Then increase the finite support and choose priors approximating diffuse least favorable priors on expanding compact sets. Their Gaussian Bayes risks approach
\(E\ell(I^{-1/2}Z)\). Finally let \(c\to\infty\). For unbounded \(\ell\), apply the argument to \(\ell\wedge M\) and then let \(M\to\infty\). \(\square\)
\end{proof}

### A covariance lower bound

\begin{corollary}\label{corollary-a-covariance-lower-bound}
Under quadratic loss, no estimator sequence can have uniformly smaller local asymptotic mean squared error than
\[
\operatorname{tr}(I^{-1})
\]
over expanding root-\(n\) neighborhoods.
\end{corollary}

\begin{proof}\label{proof-of-corollary-a-covariance-lower-bound}
Use bounded truncations \(\ell_M(u)=\min(\|u\|^2,M)\) in the preceding local minimax inequality with root-\(n\) scaling. Each is dominated by squared loss. Monotone convergence as \(M\) increases gives the Gaussian second moment, the sum of the component variances \(\operatorname{tr}(I^{-1})\). The expanding-neighborhood supremum is essential to this conclusion.
\end{proof}

This is stronger than a pointwise Cramér–Rao inequality. It applies to biased and irregular estimators after taking the local supremum, and it is derived from experiment convergence rather than differentiating an estimator's expectation.

### Attaining the bound

\begin{theorem}\label{theorem-attaining-the-bound}
Suppose an estimator satisfies uniformly for bounded \(h\),
\[
r_n\{T_n-(\theta_0+r_n^{-1}h)\}
\rightsquigarrow N_p(0,I^{-1})
\]
under \(P_{n,\theta_0+r_n^{-1}h}\), and the losses are uniformly integrable. Then \(T_n\) attains the local asymptotic minimax bound for quadratic loss.
\end{theorem}

\begin{proof}\label{proof-of-theorem-attaining-the-bound}
For any fixed finite radius and truncation level, uniform weak convergence gives uniform convergence of the bounded continuous truncated quadratic risks. Uniform integrability removes the truncation uniformly in that radius, and the Gaussian tail expectation vanishes as well. Hence the limiting supremum on each fixed ball equals the Gaussian trace. Increasing the radius after the sample limit leaves it unchanged, matching the preceding lower bound.
\end{proof}

Asymptotic linear estimators with efficient influence function usually satisfy this property. Uniform integrability is needed because weak convergence alone does not imply convergence of unbounded quadratic risks.

### Finite-radius and global distinctions

For a fixed compact set \(\|h\|\leq c\), shrinkage can improve the Gaussian identity rule and lower the minimax risk below the unrestricted value. The theorem lets \(c\to\infty\) after \(n\to\infty\). This order of limits defines the classical local asymptotic minimax criterion and explains why it coexists with finite-radius shrinkage improvements.

### Semiparametric form

For a differentiable functional \(\psi(P)\), the Gaussian limit contains only its efficient tangent direction. The information bound becomes the variance of the efficient influence function:
\[
\|\tilde\psi_P\|_{P,2}^2.
\]
The same finite-prior argument in tangent submodels yields the semiparametric local asymptotic minimax lower bound.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In \(N(h,1)\) the constant zero rule has worst squared risk \(1/4\) on \([-1/2,1/2]\), below the observation's risk one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
At what radius does the constant rule stop improving worst risk?

\begin{hint}
Maximize \(h^2\).
\end{hint}

\begin{solution}
On \([-c,c]\) the maximum is \(c^2\). It equals one at \(c=1\) and exceeds one for larger radii, so there is no global improvement.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 8 on optimality and convolution bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
