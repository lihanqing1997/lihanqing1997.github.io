---
layout: note-detail
breadcrumb_child_label_en: "13. Doubly robust estimation"
breadcrumb_child_label_fr: "13. Estimation doublement robuste"
breadcrumb_child_label_zh: "13. 双重稳健估计"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/outcome-regression-and-g-formula/"
note_next_url: "/notes/causal-inference/efficient-influence-functions/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Calculate a doubly robust population drift.
{: .note-learning-goal}

Doubly robust estimators combine outcome regression and propensity weighting so that consistency survives misspecification of either nuisance model. Their deeper value is Neyman orthogonality: nuisance errors enter the target estimate primarily through a product.

### The augmented inverse-probability estimator

\begin{definition}\label{definition-the-augmented-inverse-probability-estimator}
Let
\(m_a(x)=\mathbb E(Y\mid A=a,X=x)\) and
\(e(x)=P(A=1\mid X=x)\). Define
\[
\psi(O;\eta)=
m_1(X)-m_0(X)
+\frac{A\{Y-m_1(X)\}}{e(X)}
-\frac{(1-A)\{Y-m_0(X)\}}{1-e(X)},
\]
where \(\eta=(m_0,m_1,e)\). The AIPW estimator is
\[
\widehat\tau=P_n\psi(O;\widehat\eta).
\]
\end{definition}

### Double robustness

\begin{theorem}\label{theorem-double-robustness}
Let
\(\bar m_a,\bar e\) be probability limits of nuisance estimators, bounded away from positivity boundaries. Under causal identification,
\[
P\psi(O;\bar m,\bar e)=\tau
\]
if either \(\bar m_a=m_a\) for both arms or \(\bar e=e\).
\end{theorem}

\begin{proof}
Condition on \(X\). The treated residual term has mean
\[
\frac{e(X)}{\bar e(X)}
\{m_1(X)-\bar m_1(X)\},
\]
and the control residual term has mean
\[
-\frac{1-e(X)}{1-\bar e(X)}
\{m_0(X)-\bar m_0(X)\}.
\]
Adding \(\bar m_1-\bar m_0\) equals \(m_1-m_0\) if
\(\bar m=m\), because both residual means vanish, or if \(\bar e=e\), because each regression error is exactly corrected. Integrate.
\end{proof}

### Exact remainder identity

\begin{proposition}\label{proposition-exact-remainder-identity}
For generic nuisances
\(\bar\eta\),
\[
P\psi(O;\bar\eta)-\tau
=
\mathbb E\left[
\frac{\bar e-e}{\bar e}
(\bar m_1-m_1)
+
\frac{\bar e-e}{1-\bar e}
(\bar m_0-m_0)
\right].
\]
\end{proposition}

\begin{proof}
Use the conditional expectation calculation from the preceding proof and collect coefficients of each outcome-regression error. No asymptotic approximation is involved.
\end{proof}

\begin{corollary}\label{corollary-exact-remainder-identity}
Assume square-integrable regression errors and \(\delta\le\bar e(X)\le1-\delta\) almost surely for fixed \(\delta>0\). Then
\[
|P\psi(\bar\eta)-\tau|
\lesssim
\|\bar e-e\|_{P,2}
\{\|\bar m_1-m_1\|_{P,2}+
\|\bar m_0-m_0\|_{P,2}\}.
\]
\end{corollary}

\begin{proof}
Taking absolute values inside the expectation in the exact remainder and bounding both reciprocal denominators gives
\[
|P\psi(\bar\eta)-\tau|\le
\delta^{-1}\sum_{a=0}^1 E[|\bar e-e|\,|\bar m_a-m_a|]
\le\delta^{-1}\|\bar e-e\|_{P,2}\sum_{a=0}^1\|\bar m_a-m_a\|_{P,2}.
\]
The last inequality is Cauchy–Schwarz for each arm. If \(e=1/2\), \(\bar e=\epsilon<1/2\), and the treated and control errors are one and zero respectively, the ratio to the norm product is \(1/\epsilon\). Overlap of the true propensity alone cannot control it.
\end{proof}

### Neyman orthogonality

\begin{definition}\label{definition-neyman-orthogonality}
A score
\(\psi(O;\tau,\eta)\) is Neyman-orthogonal at \((\tau_0,\eta_0)\) if the pathwise derivative
\[
\left.\frac{\mathrm{d}}{\mathrm{d}t}
P\psi(O;\tau_0,\eta_0+t h)\right|_{t=0}=0
\]
for every admissible nuisance direction \(h\).
\end{definition}

\begin{proposition}\label{proposition-neyman-orthogonality}
The AIPW score is
Neyman-orthogonal.
\end{proposition}

\begin{proof}
The exact bias identity is a product of propensity and outcome-regression errors. Along a path
\(\eta_t=\eta_0+t h\), it is \(O(t^2)\), so its derivative at zero vanishes.
\end{proof}

### Cross-fitting

\begin{definition}\label{definition-cross-fitting}
Partition observations into folds
\(I_1,\ldots,I_K\). Fit nuisances \(\widehat\eta^{(-k)}\) without fold \(k\), and set
\[
\widehat\tau_{\mathrm{CF}}
=\frac1n\sum_{k=1}^K\sum_{i\in I_k}
\psi(O_i;\widehat\eta^{(-k)}).
\]
\end{definition}

Conditional on training folds, evaluation observations are independent of their nuisance fits. This avoids Donsker restrictions on highly adaptive learners and lets empirical-process terms be controlled by conditional variance.

### Asymptotic linearity

\begin{theorem}\label{theorem-asymptotic-linearity}
Take i.i.d. observations and a fixed number of data-independent folds with sizes \(n_k/n\to p_k>0\). Assume true and fitted propensities lie in \([\delta,1-\delta]\) for fixed \(\delta>0\), \(EY^2<\infty\), and the conditional outcome variances given treatment and covariates are uniformly bounded. In every fold assume the nuisance estimates are \(L^2(P)\)-consistent and the product of propensity error norm and the sum of both regression error norms is \(o_P(n^{-1/2})\). Under the identification assumptions above, with \(V_{\rm eff}=\operatorname{Var}(\psi(O;\eta_0))\),
\[
\sqrt n(\widehat\tau_{\mathrm{CF}}-\tau)
=
\frac1{\sqrt n}\sum_{i=1}^n\phi_{\mathrm{eff}}(O_i)+o_P(1)
\rightsquigarrow N(0,V_{\mathrm{eff}}),
\]
where
\[
\phi_{\mathrm{eff}}(O)=\psi(O;\eta_0)-\tau.
\]
\end{theorem}

\begin{proof}
Within fold \(k\) write \(P_k\) for its evaluation average and \(D_k=\psi(\widehat\eta^{(-k)})-\psi(\eta_0)\). Adding and subtracting the true score gives the exact remainder after the true-score average as
\[
\sum_k(n_k/n)\{PD_k+(P_k-P)D_k\}.
\]
The earlier product bound makes each population term \(o_P(n^{-1/2})\). To control the second term, condition only on the training sample for this fold. For each arm \(a\) let \(p_a\) denote its true probability given \(X\), and put hats on fitted quantities. Before the arm sign, its score difference is
\[
(\widehat m_a-m_a)(1-1\{A=a\}/\widehat p_a)
+1\{A=a\}(Y-m_a)(1/\widehat p_a-1/p_a).
\]
The first multiplier is bounded by \(1+1/\delta\). The reciprocal difference is bounded by \(|\widehat e-e|/\delta^2\). Squaring and conditioning on covariates and treatment bounds the second term's squared norm by the conditional variance bound times \(\|\widehat e-e\|_2^2/\delta^4\). Thus \(PD_k^2=o_P(1)\). Conditional variance of \(\sqrt{n_k}(P_k-P)D_k\) is at most \(PD_k^2\). Conditional Chebyshev on \(PD_k^2\le b\), then \(n\to\infty\) followed by \(b\downarrow0\), gives convergence to zero in probability. Summing finitely many weighted terms needs no independence between folds. The true score has mean \(\tau\) by identification and finite variance by overlap and the second moment assumption, so the i.i.d. central limit theorem completes the proof.
\end{proof}

### Rate combinations

The sufficient product condition allows asymmetric nuisance rates. If the propensity is parametric at \(n^{-1/2}\), the outcome regression needs only consistency. If both nuisances converge at \(o_P(n^{-1/4})\), their product is \(o_P(n^{-1/2})\). Exact rates depend on norms, overlap, and whether one nuisance is known.

### Targeted minimum-loss estimation

TMLE begins with initial nuisance estimates and updates the outcome regression along a least-favorable fluctuation with clever covariate
\[
H(A,X)=\frac{A}{\widehat e(X)}-
\frac{1-A}{1-\widehat e(X)}.
\]
The update solves the empirical efficient-score equation, after which the target is evaluated as a substitution estimator. TMLE and one-step AIPW have the same first-order influence function but differ in finite-sample substitution and range properties.

### What double robustness does not mean

It does not mean the estimator is reliable when both models are badly wrong, immune to weak overlap, or free from regularity conditions. Near positivity boundaries, small nuisance errors are amplified. Finite-sample bias can be severe even when one nuisance is asymptotically correct. Diagnostics and sensitivity remain necessary.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At one covariate value let true treatment probability be 0.5 and treated mean 4. Fitted probability 0.4 and fitted mean 5 give augmented expectation \(5+(0.5/0.4)(4-5)=3.75\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repair only the propensity. Then repair only the mean. Compare.

\begin{hint}
Replace one fitted value at a time.
\end{hint}

\begin{solution}
With true propensity the residual contribution is \(-1\), giving four. With true mean the expected residual vanishes for either fitted propensity, again giving four.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bang and Robins (2005), *Doubly Robust Estimation in Missing Data and Causal Inference Models*. Identify the regression correction and the observation weights.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
