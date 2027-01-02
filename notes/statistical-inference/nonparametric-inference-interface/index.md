---
layout: note-detail
breadcrumb_child_label_en: "28. Nonparametric inference interface"
breadcrumb_child_label_fr: "28. Interface avec l’inférence non paramétrique"
breadcrumb_child_label_zh: "28. 非参数推断接口"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/semiparametric-inference-interface/"
note_next_url: "/notes/statistical-inference/modern-inference-topics/"
note_kind: chapter
note_chapter: 28
---
{% capture lesson %}

**Learning goal.** Choose a bandwidth by balancing leading risk terms.
{: .note-learning-goal}

Nonparametric inference estimates a distribution, regression function, density, or other infinite-dimensional object without a fixed finite-dimensional parametrization. Its central balance is between stochastic fluctuation and approximation bias. Smooth finite-dimensional functionals can still be root-\(n\) regular, while pointwise function estimation usually has slower rates.

### Empirical distribution and regular functionals

\begin{definition}\label{definition-empirical-distribution-and-regular-functionals}
The empirical measure and empirical distribution function are
\[
P_n=\frac1n\sum_{i=1}^n\delta_{X_i},
\qquad
F_n(x)=P_n1_{(-\infty,x]}.
\]
For a functional \(T:\mathcal P\to\mathbb R^k\), \(T(P_n)\) is the empirical plug-in estimator.
\end{definition}

\begin{theorem}[Functional delta principle]\label{theorem-functional-delta-principle}
If
\[
\sqrt n(P_n-P)\rightsquigarrow\mathbb G_P
\]
in a tangent space and \(T\) is Hadamard differentiable at \(P\), then
\[
\sqrt n\{T(P_n)-T(P)\}
\rightsquigarrow T_P'\mathbb G_P.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Write \(t_n=n^{-1/2}\) and \(h_n=\sqrt n(P_n-P)\). Hadamard differentiability gives
\[
\frac{T(P+t_nh_n)-T(P)}{t_n}
=T_P'h_n+o_p(1)
\]
for tight tangential \(h_n\). Since \(T_P'\) is continuous and linear, the continuous-mapping theorem gives \(T_P'h_n\rightsquigarrow T_P'\mathbb G_P\).
\end{proof}

Means, smooth moments, distribution values, and interior quantiles are regular functionals under suitable moments and positive density. Pointwise density values are not regular in an unrestricted model and require smoothing.

### Kernel density estimation

\begin{definition}\label{definition-kernel-density-estimation}
For a kernel \(K\) with \(\int K=1\) and bandwidth \(h>0\),
\[
\hat f_h(x)
=\frac1{nh}\sum_{i=1}^n
K\!\left(\frac{x-X_i}{h}\right).
\]
\end{definition}

\begin{proposition}[Pointwise bias and variance]\label{proposition-pointwise-bias-and-variance}
Suppose \(K\) is symmetric,
\[
\mu_2(K)=\int u^2K(u)\,\mathrm{d}u<\infty,
\qquad
R(K)=\int K(u)^2\,\mathrm{d}u<\infty,
\]
and \(f\) has two continuous derivatives near \(x\). Then, as \(h\to0\) and \(nh\to\infty\),
\[
\operatorname{Bias}\{\hat f_h(x)\}
=\frac{h^2\mu_2(K)}2f''(x)+o(h^2),
\]
\[
\operatorname{Var}\{\hat f_h(x)\}
=\frac{f(x)R(K)}{nh}
+o((nh)^{-1}).
\]
\end{proposition}

\begin{proof}\label{proof-2}
A change of variables gives
\[
\mathbb E\hat f_h(x)
=\int K(u)f(x-hu)\,\mathrm{d}u.
\]
Taylor-expand \(f(x-hu)\). Symmetry makes \(\int uK(u)\,\mathrm{d}u=0\), yielding the bias. For variance,
\[
\operatorname{Var}(\hat f_h(x))
=\frac1n\operatorname{Var}\!\left[
h^{-1}K\!\left(\frac{x-X}{h}\right)\right].
\]
Its second moment is
\[
h^{-1}\int K(u)^2f(x-hu)\,\mathrm{d}u
=h^{-1}f(x)R(K)+o(h^{-1}),
\]
while the squared mean is \(O(1)\), negligible relative to \(h^{-1}\).
\end{proof}

\begin{corollary}[Bandwidth rate]\label{corollary-bandwidth-rate}
The leading pointwise mean squared error is
\[
\frac{h^4\mu_2(K)^2}{4}f''(x)^2
+\frac{f(x)R(K)}{nh}.
\]
For positive leading coefficients, balancing the terms gives \(h\asymp n^{-1/5}\) and MSE of order \(n^{-4/5}\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-bandwidth-rate}
Squared bias plus variance gives \(Ah^4+B/(nh)\) to leading order. For positive \(A,B\), differentiation gives \(4Ah^3-B/(nh^2)=0\) only at \(h=(B/(4An))^{1/5}\). The derivative changes from negative to positive and substitution gives the displayed order. If the leading bias coefficient is zero this optimization no longer determines the rate.
\end{proof}

The optimal bandwidth depends on unknown curvature. Cross-validation, plug-in rules, and Lepski-type selection estimate this tradeoff. Inference additionally requires controlling or removing smoothing bias; a bandwidth optimized for estimation MSE need not give valid confidence intervals.

### Local polynomial regression

For \(m(x)=\mathbb E(Y\mid X=x)\), local polynomial regression of degree \(p\) chooses \(\hat\beta\) minimizing
\[
\sum_{i=1}^n
K\!\left(\frac{X_i-x}{h}\right)
\left[
Y_i-\sum_{j=0}^p\beta_j(X_i-x)^j
\right]^2,
\]
and sets \(\hat m(x)=\hat\beta_0\). Local linear regression (\(p=1\)) automatically corrects first-order design bias and has better boundary behavior than the Nadaraya-Watson ratio.

### Series estimation

Let \(\{\phi_j\}\) be a basis and approximate
\[
m(x)\approx\sum_{j=1}^J\beta_j\phi_j(x).
\]
Least squares estimates the \(J\) coefficients. Under orthonormal design and homoskedastic noise, integrated variance is of order \(J/n\), while approximation of an \(s\)-smooth function typically contributes squared bias \(J^{-2s}\) in one dimension. Balancing gives
\[
J\asymp n^{1/(2s+1)},
\qquad
\mathbb E\|\hat m-m\|_2^2
\asymp n^{-2s/(2s+1)}.
\]

### Minimax rates

\begin{definition}\label{definition-minimax-rates}
For a function class \(\mathcal F\), loss \(d^2\), and experiment \(P_f^{(n)}\), the minimax risk is
\[
R_n^\star(\mathcal F)
=\inf_{\hat f}\sup_{f\in\mathcal F}
\mathbb E_f d(\hat f,f)^2.
\]
\end{definition}

\begin{theorem}[Canonical smoothness rate]\label{theorem-canonical-smoothness-rate}
In Gaussian white noise on the unit cube, observe the coefficients of an orthonormal basis with independent \(N(0,1/n)\) errors. For a wavelet smoothness class with \(2^{jd}\) coefficients at level \(j\ge0\) bounded by \(C2^{-j(s+d/2)}\) in absolute value, \(s,C>0\), and finitely many bounded scaling coefficients, the minimax integrated squared risk satisfies \(R_n^\star\asymp n^{-2s/(2s+d)}\). Transfer to regression requires its own design argument.
\end{theorem}

\begin{proof}\label{proof-3}
Use resolution \(J\). Keeping all lower coefficients incurs total variance \(O(2^{Jd}/n)\). The squared bias is bounded by \(\sum_{j\ge J}C^2 2^{-2js}=O(2^{-2Js})\) by the coefficient bound. Choose \(2^J\asymp n^{1/(2s+d)}\).

Conversely put independent fair signs on the \(2^{Jd}\) level-\(J\) coefficients with magnitude \(a=c2^{-J(s+d/2)}\), \(0<c\le C\). All other coefficients vanish. A wrong estimated sign costs at least \(a^2\) in that coordinate. Under this prior other observations are independent of each sign. Comparing the two normal densities gives optimal threshold zero and sign error \(\Phi(-a\sqrt n)\), bounded below by a positive constant. Sum the errors using Parseval. The worst risk dominates the average, at least a constant times \(2^{Jd}a^2\asymp 2^{-2Js}\).
\end{proof}

The dimension \(d\) in the denominator is the curse of dimensionality. Additivity, sparsity, manifold structure, or compositional assumptions improve rates by reducing the effective model size, not by defeating the unrestricted lower bound.

### Pointwise and uniform inference

A pointwise interval controls \(m(x_0)\) at one fixed \(x_0\). A simultaneous confidence band \([L_n(x),U_n(x)]\) requires
\[
P_f\{L_n(x)\le f(x)\le U_n(x)
\text{ for every }x\in\mathcal X\}
\ge1-\alpha.
\]
Its critical value depends on a supremum of a stochastic process and is larger than a pointwise normal quantile. Evaluating many pointwise intervals does not create a simultaneous band.

### Bias-aware confidence sets

If
\[
\hat f_h(x)-f(x)
=\{\hat f_h(x)-\mathbb E\hat f_h(x)\}
+\operatorname{Bias}_h(x),
\]
studentizing only the stochastic term gives valid coverage only when
\[
\operatorname{Bias}_h(x)
=o\{\operatorname{se}(\hat f_h(x))\}.
\]
This can be achieved by undersmoothing, explicit bias correction with an adjusted variance, or honest upper bounds on smoothness bias. Ignoring a same-order bias shifts the limiting pivot.

### Adaptation limits

Estimators can often adapt to unknown smoothness up to logarithmic factors. Honest confidence bands cannot generally adapt over a union of nested smoothness classes at each class's optimal width without additional separation or self-similarity assumptions. The obstacle is testing: functions in a rougher class can lie statistically indistinguishably close to a smoother subclass while requiring wider bands.

### Inverse problems and regularization

If data identify \(Kf\) for a compact operator \(K\), recovering \(f\) amplifies noise along singular vectors with small singular values. Spectral cutoff, Tikhonov regularization, and Bayesian priors trade inverse amplification against bias. Rates depend jointly on smoothness of \(f\) and decay of the singular values of \(K\); the direct nonparametric rate above no longer applies.

Empirical-process tools for uniform stochastic control are developed in <a href="{{ '/notes/empirical-processes/' | relative_url }}">empirical processes</a>, while prediction-oriented complexity and regularization are developed in <a href="{{ '/notes/statistical-learning/' | relative_url }}">statistical learning</a>.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With leading error \(h^4+1/(nh)\), differentiation gives \(4h^5=1/n\). The minimum occurs at \((4n)^{-1/5}\) and has order \(n^{-4/5}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What changes for variance \(1/(nh^d)\) with fixed \(d>0\)?

\begin{hint}
Multiply the derivative by \(h^{d+1}\).
\end{hint}

\begin{solution}
The derivative has the sign of \(4h^{d+4}-d/n\). Its unique zero gives \(h=(d/(4n))^{1/(d+4)}\) and risk order \(n^{-4/(d+4)}\). The exponent deteriorates with dimension.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapters 19–20 and 24 on empirical processes, differentiability and smoothing.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
