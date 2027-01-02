---
layout: note-detail
breadcrumb_child_label_en: "26. Efficiency theory"
breadcrumb_child_label_fr: "26. Théorie de l’efficacité"
breadcrumb_child_label_zh: "26. 效率理论"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/local-asymptotic-normality-contiguity/"
note_next_url: "/notes/statistical-inference/semiparametric-inference-interface/"
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

**Learning goal.** Compute a nuisance-adjusted information bound.
{: .note-learning-goal}

Efficiency theory asks how much unavoidable uncertainty remains in an experiment after regularity has ruled out unstable, pointwise tricks. Finite-sample information inequalities concern unbiased estimators; asymptotic convolution and local minimax theorems concern estimator sequences under contiguous alternatives.

### Regular estimator sequences

\begin{definition}\label{definition-regular-estimator-sequences}
In a LAN model at \(\theta_0\), an estimator \(T_n\) of \(g(\theta)\in\mathbb R^k\) is regular at \(\theta_0\) if there is a law \(L_{\theta_0}\) such that, for every fixed \(h\in\mathbb R^d\),
\[
\sqrt n\{T_n-g(\theta_0+h/\sqrt n)\}
\rightsquigarrow L_{\theta_0}
\quad\text{under }P_{\theta_0+h/\sqrt n}^{(n)},
\]
and the limit does not depend on \(h\).
\end{definition}

Regularity requires stable behavior throughout a local \(n^{-1/2}\) neighborhood. Pointwise asymptotic normality only at \(\theta_0\) is weaker and permits superefficient constructions.

### Influence functions in a parametric model

\begin{theorem}[Score identity for a regular asymptotically linear estimator]\label{theorem-score-identity-for-a-regular-asymptotically-linear-estimator}
Suppose
\[
T_n-g(\theta_0)
=\frac1n\sum_{i=1}^n\phi_{\theta_0}(X_i)
+o_{P_{\theta_0}}(n^{-1/2}),
\]
where \(P_{\theta_0}\phi_{\theta_0}=0\) and \(P_{\theta_0}\|\phi_{\theta_0}\|^2\lt\infty\). If \(T_n\) is regular and the model is quadratic-mean differentiable with score \(s_{\theta_0}\), then
\[
P_{\theta_0}
\{\phi_{\theta_0}s_{\theta_0}^\top\}
=Dg(\theta_0).
\]
\end{theorem}

\begin{proof}
Under the null, the joint central limit theorem gives
\[
\left(
\frac1{\sqrt n}\sum_i\phi_{\theta_0}(X_i),
\Delta_n
\right)
\rightsquigarrow
N\!\left[
0,
\begin{pmatrix}
P\phi\phi^\top&P\phi s^\top\\
Ps\phi^\top&I
\end{pmatrix}
\right].
\]
Le Cam's third lemma shifts the first component under \(\theta_0+h/\sqrt n\) by
\[
P\phi s^\top h.
\]
Meanwhile
\[
\sqrt n\{g(\theta_0+h/\sqrt n)-g(\theta_0)\}
\to Dg(\theta_0)h.
\]
For the centered estimator to have the same limit for every \(h\), these shifts must agree for every \(h\), proving the identity.
\end{proof}

### Information bound by orthogonal decomposition

\begin{theorem}[Asymptotic information bound]\label{theorem-asymptotic-information-bound}
Every influence function satisfying the score identity obeys
\[
P(\phi\phi^\top)
\succeq
Dg\,I^{-1}Dg^\top.
\]
Equality holds precisely for
\[
\phi_{\mathrm{eff}}
=Dg\,I^{-1}s.
\]
\end{theorem}

\begin{proof}
Put
\[
r=\phi-Dg\,I^{-1}s.
\]
The score identity gives
\[
P(rs^\top)=Dg-Dg\,I^{-1}I=0.
\]
Hence the two terms are orthogonal in \(L^2(P)\), and
\[
P(\phi\phi^\top)
=Dg\,I^{-1}Dg^\top+P(rr^\top)
\succeq Dg\,I^{-1}Dg^\top.
\]
Equality is equivalent to \(r=0\) almost surely.
\end{proof}

\begin{definition}\label{definition-information-bound-by-orthogonal-decomposition}
A regular estimator is asymptotically efficient at \(\theta_0\) if its limit covariance equals
\[
Dg(\theta_0)I(\theta_0)^{-1}Dg(\theta_0)^\top.
\]
\end{definition}

### Convolution theorem

\begin{theorem}[Hájek-Le Cam convolution theorem]\label{theorem-hajek-le-cam-convolution-theorem}
Assume throughout this and the next section a LAN experiment at an interior point, with central sequence \(\Delta_n\Rightarrow Z\sim N(0,I)\) under the null, \(I\) positive definite, local laws absolutely continuous relative to the null and \(g\) differentiable there with derivative \(D=Dg(\theta_0)\). Thus for each fixed \(h\) the log likelihood ratio is \(h^\top\Delta_n-h^\top I h/2+o_P(1)\). Then the limit law of every regular estimator of \(g(\theta)\) has the form
\[
L_{\theta_0}
=N\{0,Dg\,I^{-1}Dg^\top\}*M
\]
for some probability law \(M\). Equivalently, the limit can be represented as
\[
Dg\,I^{-1}Z+W,
\]
where \(Z\sim N(0,I)\) and \(W\) is independent extra noise.
\end{theorem}

\begin{proof}
Set \(U_n=\sqrt n(T_n-g(\theta_0))\). Under the null both \(U_n\) and the score are tight by their marginal limits. Extract a joint weak limit \((U,Z)\) along a subsequence. Write \(\varphi(t)=E e^{it^\top U}\). For every fixed shift \(h\), the limiting likelihood ratio \(e^{h^\top Z-h^\top I h/2}\) has expectation one. The finite-sample ratios also have mean one, hence are uniformly integrable along the subsequence: truncate at a constant, pass to the limit in the bounded truncation, then subtract its expectation from one and increase the constant. This allows multiplying a bounded continuous test by the likelihood ratio before passing to the limit.

Under the local law regularity and differentiability shift the limit of \(U_n\) by \(Dh\). Applying the preceding change of law to its characteristic function gives
\[
E e^{it^\top U+h^\top Z}=\varphi(t)e^{it^\top Dh+h^\top I h/2}.
\]
For fixed real \(v\), put \(h=zv\). Both sides are entire functions of the scalar \(z\): on compact sets the left side and each derivative are bounded in absolute expectation by Gaussian exponential moments times polynomials. The identity theorem extends equality from real \(z\) to \(z=i\).

Put \(B=DI^{-1}\), \(W=U-BZ\). In that extended identity replace \(v\) by \(s-B^\top t\). Expanding the exponent and using \(BI=D\) cancels the mixed terms:
\[
E e^{it^\top W+is^\top Z}
=\varphi(t)e^{t^\top BIB^\top t/2}e^{-s^\top I s/2}.
\]
Setting \(s=0\) identifies the first factor as the characteristic function of \(W\). The joint transform factors, proving independence. Since \(U\) already has the prescribed regular limit, this representation proves the result without any second moment assumption on \(W\).
\end{proof}

The theorem is stronger than a covariance inequality: even a non-Gaussian regular limit must contain the efficient Gaussian component, and every departure from efficiency appears as additional independent noise.

### Local asymptotic minimax theorem

\begin{theorem}[Local minimax lower bound]\label{theorem-local-minimax-lower-bound}
Let \(\ell:\mathbb R^k\to[0,\infty)\) be bounded, continuous, and bowl-shaped (all sublevel sets convex and symmetric about zero). For every estimator sequence \(T_n\),
\[
\lim_{c\to\infty}\liminf_{n\to\infty}
\sup_{\|h\|\le c}
\mathbb E_{\theta_0+h/\sqrt n}
\ell\!\left(
\sqrt n\{T_n-g(\theta_0+h/\sqrt n)\}
\right)
\ge
\mathbb E\ell(Dg\,I^{-1}Z),
\]
where \(Z\sim N(0,I)\).
\end{theorem}

\begin{proof}
**Pass a finite prior to the limit.** Fix points \(h_j\) of norm at most \(c\) with weights \(w_j\) summing to one. Write \(L_{nj}\) for their local likelihood ratios, and \(d_{nj}=\sqrt n\{g(\theta_0+h_j/\sqrt n)-g(\theta_0)\}\). The maximum risk is at least the weighted average, hence at least
\[
E_0\inf_{a\in\mathbb R^k}\sum_j w_j L_{nj}\ell(a-d_{nj}).
\]
Indeed the actual action \(U_n\) is one candidate. The infimum can be taken over rational vectors by continuity. To avoid assuming uniform continuity on an unbounded action space, work first with a Lipschitz minorant.

For integer \(m>0\) put \(\ell_m(x)=\inf_y\{\ell(y)+m\|x-y\|\}\). This is nonnegative, bounded and \(m\)-Lipschitz by the triangle inequality. It increases pointwise to \(\ell\) because approximate minimizers must approach \(x\). With this smaller loss the infimum changes by at most \(m\max_j\|d_{nj}-Dh_j\|\sum_j w_j L_{nj}\) on replacing \(d_{nj}\) by \(Dh_j\).

Its expectation vanishes. The remaining infimum is Lipschitz in the likelihood ratios with weights \(w_j\|\ell\|_\infty\). Joint LAN convergence and the uniform integrability proved above give the finite-prior Bayes risk in the experiment \(Y\sim N(Ih,I)\). The pointwise infimum gives the Bayes risk by selecting the first rational action within an arbitrarily small tolerance.

**Approximate a diffuse prior.** In the Gaussian experiment take \(h\sim N(0,b^2 I_d)\), with \(I_d\) the identity. First truncate this prior to a large ball, changing every averaged risk by at most the loss bound times the discarded mass. Round the truncated parameter to a finite mesh of radius \(\delta\) inside the ball. Uniformly over decision rules the change is bounded by
\[
m\|D\|\delta+\|\ell\|_\infty\sup_{\|h-h'\|\le\delta}
\|N(Ih,I)-N(Ih',I)\|_{\rm TV}.
\]
The last term vanishes by translation continuity of the Gaussian density in \(L^1\). The bound survives infimization. Thus after letting \(c\) grow the lower bound holds for this Gaussian prior at every fixed \(b,m\).

**Evaluate a lower bound on its risk.** Completing the square yields posterior covariance \(V_b=(I+b^{-2}I_d)^{-1}\). For a centered posterior residual \(G_b\sim N(0,DV_bD^\top)\) the Bayes risk is \(\inf_a E\ell_m(a-G_b)\). To remove the minorant, use a uniform comparison over translations. For any threshold \(t\), if \(\ell_m(x)<t\), then \(x\) lies within \(t/m\) of the convex symmetric set \(\{\ell\le t\}\).

Anderson's inequality (T. W. Anderson, 1955, *The Integral of a Symmetric Unimodal Function over a Symmetric Convex Set and Some Probability Inequalities*, Theorem 1, applied to a centered Gaussian density) applies to its closed \(t/m\) enlargement, including for singular Gaussians by adding vanishing isotropic noise and using outer enlargements. Consequently
\[
P(\ell_m(a-G_b)<t)\le P\!\left(G_b\in\{\ell\le t\}+\overline B(0,t/m)\right).
\]
Integrate the complementary inequality over \(0<t<\|\ell\|_\infty\). The right-hand sets decrease to the closed sublevel sets. Bounded convergence gives a lower bound \(E\ell(G_b)\) as \(m\to\infty\), uniformly in the choice of action. Finally \(V_b\to I^{-1}\), so bounded continuity gives the asserted bound as \(b\to\infty\).
\end{proof}

### Efficient likelihood estimators

A regular MLE has expansion
\[
\sqrt n(\hat\theta-\theta_0)
=I^{-1}\frac1{\sqrt n}\sum_{i=1}^ns_{\theta_0}(X_i)+o_p(1),
\]
so its influence function is \(I^{-1}s\) and it attains the bound. A one-step estimator can attain the same expansion from a weaker preliminary estimator. For \(g(\theta)\), the delta method gives efficient influence \(Dg\,I^{-1}s\).

### Nuisance parameters

For \(\theta=(\psi,\lambda)\), the efficient score for \(\psi\) is
\[
s_\psi^{\mathrm{eff}}
=s_\psi-I_{\psi\lambda}
I_{\lambda\lambda}^{-1}s_\lambda,
\]
with efficient information
\[
I_{\psi\cdot\lambda}
=I_{\psi\psi}
-I_{\psi\lambda}I_{\lambda\lambda}^{-1}
I_{\lambda\psi}.
\]
The efficient influence function is
\[
\phi_\psi^{\mathrm{eff}}
=I_{\psi\cdot\lambda}^{-1}
s_\psi^{\mathrm{eff}}.
\]
This finite-dimensional projection is the template for semiparametric tangent-space calculations.

### Superefficiency and nonuniformity

\begin{example}[Hodges estimator]\label{example-hodges-estimator}
If \(\bar X_n\sim N(\theta,1/n)\), define
\[
T_n=
\begin{cases}
0,&|\bar X_n|\le n^{-1/4},\\
\bar X_n,&|\bar X_n|>n^{-1/4}.
\end{cases}
\]
At \(\theta=0\), \(\sqrt nT_n\to_p0\), apparently beating variance one. But under \(\theta_n=h/\sqrt n\), the threshold \(n^{-1/4}\) is much larger than \(|\theta_n|\), so \(T_n=0\) with high probability and
\[
\sqrt n(T_n-\theta_n)\to-h.
\]
The limit depends on \(h\), so the estimator is not regular.
\end{example}

Superefficiency at isolated points is purchased by poor behavior in shrinking neighborhoods. Efficiency bounds are therefore local-uniform statements, not pointwise prohibitions.

### A worked application {#worked-application}

The usual inverse information bound fails when the target score lies in the span of the nuisance scores. With perfect linear dependence its residual has variance zero.

\begin{workedexample}\label{worked-application-case}
For score covariance matrix with diagonal \((4,2)\) and cross term 2, subtracting the nuisance score from the target score gives covariance zero with the nuisance and variance \(4-4/2=2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if the cross term is zero? Compare the variance bounds.

\begin{hint}
The projection coefficient equals covariance divided by nuisance variance.
\end{hint}

\begin{solution}
The coefficient vanishes, so adjusted information is four. Its inverse is \(1/4\) instead of \(1/2\). Orthogonality removes the first-order cost of estimating the nuisance.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 8 on efficiency bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
