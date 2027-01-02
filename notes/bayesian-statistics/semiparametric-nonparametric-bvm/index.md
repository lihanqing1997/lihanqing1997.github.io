---
layout: note-detail
breadcrumb_child_label_en: "32. Semiparametric and nonparametric Bernstein-von Mises theory"
breadcrumb_child_label_fr: "32. Théorie de Bernstein-von Mises semi-paramétrique et non paramétrique"
breadcrumb_child_label_zh: "32. 半参数与非参数伯恩斯坦-冯·米塞斯理论"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/adaptive-bayes-empirical-bayes-hierarchical-bayes/"
note_next_url: "/notes/bayesian-statistics/sparse-structured-variational-bayesian-procedures/"
note_kind: chapter
note_chapter: 32
---
{% capture lesson %}

**Learning goal.** Quantify second-order nuisance bias.
{: .note-learning-goal}

Semiparametric and nonparametric BvM theorems ask when some low-dimensional functional has a Gaussian posterior limit even though the full parameter is infinite-dimensional.

### Functionals and influence functions

The target is often a functional \(\psi(P)\), not the whole distribution.

\begin{definition}\label{definition-functionals-and-influence-functions}
A functional \(\psi\) is pathwise differentiable at \(P_0\) if there is an influence function \(\tilde\psi\in L_0^2(P_0)\) such that along regular paths,
\[
\frac{\mathrm{d}}{\mathrm{d}t}\psi(P_t)\bigg|_{t=0}
=P_0\tilde\psi s,
\]
where \(s\) is the score of the path.
\end{definition}

\begin{remark}\label{remark-functionals-and-influence-functions}
The efficient variance bound is \(P_0\tilde\psi^2\).
\end{remark}

### Semiparametric BvM

A functional BvM says the posterior of the functional is asymptotically normal and efficient.

\begin{theorem}\label{theorem-semiparametric-bvm}
Under posterior contraction of the nuisance parameter, sufficient regularity of \(\psi\), and a no-bias condition, the posterior of
\[
\sqrt n(\psi(P)-\hat\psi)
\]
converges to \(N(0,P_0\tilde\psi^2)\).
\end{theorem}

\begin{proof}
Expand \(\psi(P)-\psi(P_0)\) into its linear influence-function term plus a remainder. Posterior contraction controls the remainder. The likelihood shifts the posterior in the least favorable direction, and the linear term obeys the ordinary Gaussian limit.
\end{proof}

### Nonparametric failure modes

The full posterior on an infinite-dimensional parameter usually cannot be Gaussian in strong norms.

\begin{remark}\label{remark-nonparametric-failure-modes}
Different functionals can have different regularity. Smooth linear functionals may satisfy BvM while the full density or regression function does not.
\end{remark}

### Credible intervals for functionals

When semiparametric BvM holds, Bayesian credible intervals can be efficient confidence intervals.

\begin{corollary}\label{corollary-credible-intervals-for-functionals}
Posterior quantile intervals for a regular functional have asymptotic frequentist coverage \(1-\alpha\) and length determined by the efficient variance.
\end{corollary}

\begin{proof}
The posterior quantiles converge to Gaussian quantiles with variance \(P_0\tilde\psi^2/n\), and the efficient estimator has the same asymptotic sampling law.
\end{proof}

### Pathwise differentiable functionals

\begin{definition}\label{definition-pathwise-differentiable-functionals}
Let
\(\psi(P)\in\mathbb R\). It is pathwise differentiable at \(P_0\) relative to tangent space \(\mathcal T\subset L_0^2(P_0)\) if there exists
\(\widetilde\psi\in\overline{\mathcal T}\) such that for every regular path
\[
\frac{\mathrm{d}P_t}{\mathrm{d}P_0}
=1+tg+o(t)
\quad(g\in\mathcal T),
\]
\[
\left.
\frac{\mathrm{d}}{\mathrm{d}t}
\psi(P_t)
\right|_{t=0}
=P_0(\widetilde\psi g).
\]
The minimum-norm representer \(\widetilde\psi\) is the efficient influence function.
\end{definition}

### Least-favorable local perturbation

\begin{theorem}[semiparametric BvM template]\label{theorem-semiparametric-bvm-template}
Take an efficient expansion \(\widehat\psi_n=\psi(\eta_0)+n^{-1}\sum_i\widetilde\psi(X_i)+o_P(n^{-1/2})\) with \(V_\psi=P_0\widetilde\psi^2>0\), \(P_0\widetilde\psi=0\). Write \(H_n=\sqrt n(\psi(\eta)-\widehat\psi_n)\). For each \(t\) near zero suppose a least-favorable perturbation \(\eta_{t,n}\) gives
\[
\ell_n(\eta_{t,n})-\ell_n(\eta)=tH_n-t^2V_\psi/2+o_P(1)
\]
uniformly on \(A_{n,t}\). Assume the integral of the shifted likelihood on this set against the prior divided by the original evidence tends to one, and \(E_\Pi[e^{tH_n}1_{A_{n,t}^c}\mid X]=o_P(1)\). Then the centered posterior of \(H_n\) converges weakly in probability to \(N(0,V_\psi)\). The sign of the path matters: in a normal location model use \(\eta_{t,n}=\eta-t/\sqrt n\) for unit variance.
\end{theorem}

\begin{proof}
Put \(q_n=e^{\ell_n}\) relative to the prior. Rearranging the shifted likelihood expansion gives \(e^{tH_n}q_n=e^{t^2V_\psi/2+o_P(1)}q_n(\eta_{t,n})\) uniformly on the stated sets. Divide the integral by the total likelihood. Bounding the uniform error on either side and adding the negligible weighted complement gives \(E_\Pi e^{tH_n}\to e^{t^2V_\psi/2}\) in probability.

To pass to laws, take any subsequence and extract almost sure convergence for all rational \(t\) near zero. Opposite nonzero rational points bound both tails by exponential Markov bounds and give uniform integrability for all interior exponential tests. Every subsequential limit therefore has the Gaussian transform on an interval by continuity. Uniqueness and the subsequence criterion give the conclusion.
\end{proof}

### No-bias condition

\begin{proposition}\label{proposition-no-bias-condition}
Suppose a plug-in functional has expansion
\[
\psi(\eta)-\psi(\eta_0)
=P_0\{\widetilde\psi_\eta(\eta-\eta_0)\}
+R(\eta,\eta_0),
\]
with
\[
|R(\eta,\eta_0)|
\lesssim d(\eta,\eta_0)^2.
\]
If the nuisance posterior contracts at rate \(\varepsilon_n\), then a sufficient remainder condition for root-\(n\) BvM is
\[
\sqrt n\,\varepsilon_n^2\to0.
\]
\end{proposition}

\begin{proof}
On the contraction set,
\[
\sqrt n|R(\eta,\eta_0)|
\lesssim\sqrt n\,\varepsilon_n^2=o(1).
\]
The first-order term is handled by the least-favorable score projection.
\end{proof}

This sufficient condition is not always necessary; exact conjugacy, orthogonality, or sharper remainder structure can weaken it. But it explains why nuisance estimation at slower than \(n^{-1/4}\) often obstructs root-\(n\) functional inference.

### Linear functionals in white noise

\begin{example}\label{example-linear-functionals-in-white-noise}
In
\[
Y_j=\theta_j+n^{-1/2}\varepsilon_j,
\]
consider
\[
\psi(\theta)=\sum_{j\ge1}a_j\theta_j,
\qquad (a_j)\in\ell^2.
\]
The efficient estimator is
\[
\widehat\psi=\sum_ja_jY_j,
\]
with variance
\[
\frac1n\sum_ja_j^2.
\]
Under independent Gaussian prior
\(\theta_j\sim N(0,\tau_j^2)\), the posterior mean is
\[
\sum_ja_j
\frac{n\tau_j^2}{1+n\tau_j^2}Y_j.
\]
Its bias at truth is
\[
-\sum_ja_j
\frac{1}{1+n\tau_j^2}\theta_{0j}.
\]
A BvM theorem requires this bias to be
\(o(n^{-1/2})\) and posterior variance to approach
\(n^{-1}\sum_ja_j^2\).
\end{example}

### Regular and irregular functionals

\begin{proposition}\label{proposition-regular-and-irregular-functionals}
In white noise, a linear functional with coefficients
\((a_j)\notin\ell^2\) has no finite-variance influence function in the observation tangent space and is not root-\(n\) regular.
\end{proposition}

\begin{proof}
A candidate influence function corresponds to coefficient sequence \(a\), whose variance is
\(\sum_ja_j^2\). If this diverges, the derivative is not a bounded linear functional on the \(L^2\) tangent space, so the Riesz representer does not exist there.
\end{proof}

Point evaluation of an unrestricted nonparametric function is a standard irregular functional. Its posterior limit depends on smoothing and has a slower rate; imposing a Gaussian BvM statement at root-\(n\) scale is incorrect.

### Prior invariance under local shifts

For a product prior on coefficients, a least-favorable shift changes many coordinates. Prior stability requires the log prior ratio
\[
\log\frac{\pi(\theta-t a/\sqrt n)}
{\pi(\theta)}
\]
to be \(o_P(1)\) uniformly on posterior-relevant sets after the appropriate nuisance correction. Thin tails, hard truncation, or highly informative shrinkage can violate this even when posterior contraction is optimal.

### Weak nonparametric BvM

A whole-posterior BvM may hold in a negative Sobolev space
\[
H^{-s}
\]
where white noise is tight, even though it fails in \(L^2\). The limiting Gaussian is then an infinite-dimensional Gaussian measure in the weak topology. Credible balls in that topology can have coverage, but mapping them to pointwise bands or \(L^2\) balls is not valid without additional arguments.

### Bias correction and one-step posteriors

When the raw plug-in posterior is biased for \(\psi\), one may center draws or posterior summaries using an estimated influence-function correction:
\[
\widehat\psi_{\mathrm{1step}}
=\psi(\widehat\eta)
+\mathbb P_n\widetilde\psi_{\widehat\eta}.
\]
Cross-fitting can make flexible nuisance estimation compatible with asymptotic linearity. Such a corrected distribution is a calibrated inferential construction; it need not be the pushforward of the original exact posterior.

### Checklist for a functional BvM claim

1. Is the functional pathwise differentiable?
2. What is its efficient influence function and variance?
3. In which metric does the nuisance posterior contract?
4. Is the second-order remainder \(o(n^{-1/2})\)?
5. Is the prior stable under the least-favorable shift?
6. Is the centering estimator efficient?
7. Is convergence pointwise in \(P_0\) or uniform over a class?

Only after these questions are answered do posterior quantiles inherit frequentist validity.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For a remainder bounded by \(\sqrt n\,r_n^2\) and \(r_n=n^{-1/3}\) the bound is \(n^{-1/6}\). At \(r_n=n^{-1/4}\) the bound stays constant.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can two nuisance rates of \(n^{-1/5}\) and \(n^{-1/3}\) suffice for a product remainder?

\begin{hint}
Add the exponents.
\end{hint}

\begin{solution}
Their sum is \(8/15>1/2\), so the scaled product is \(n^{-1/30}\). Neither rate by itself determines whether this particular remainder vanishes.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Castillo and Rousseau (2015), *A Bernstein–von Mises theorem for smooth functionals in semiparametric models*, §2. Identify the local change of variables.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
