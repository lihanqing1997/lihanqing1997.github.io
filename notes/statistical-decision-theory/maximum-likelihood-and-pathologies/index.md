---
layout: note-detail
breadcrumb_child_label_en: "31. Maximum likelihood and its pathologies"
breadcrumb_child_label_fr: "31. Maximum de vraisemblance et pathologies"
breadcrumb_child_label_zh: "31. 最大似然及其病态现象"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/consistent-and-root-n-estimation/"
note_next_url: "/notes/statistical-decision-theory/random-sample-sizes-and-stopping-rules/"
note_kind: chapter
note_chapter: 31
---
{% capture lesson %}

**Learning goal.** Detect an unbounded mixture likelihood.
{: .note-learning-goal}

Maximum likelihood is efficient when consistency, local quadratic curvature, and identifiability all hold. Maximization itself supplies none of these properties. Support changes, unbounded likelihoods, boundaries, mixtures, incidental parameters, and misspecification each break a different step of the regular proof.

### Approximate maximizers

\begin{definition}\label{definition-approximate-maximizers}
An approximate MLE satisfies
\[
\ell_n(\hat\theta_n)
\geq\sup_{\theta\in\Theta}\ell_n(\theta)-o_p(1).
\]
For root-\(n\) asymptotics, an \(o_p(1)\) log-likelihood error is enough because local log-likelihood differences are order one.
\end{definition}

### The regular MLE theorem

\begin{theorem}\label{theorem-the-regular-mle-theorem}
Suppose:

1. \(\hat\theta_n\to_p\theta_0\);
2. the model is uniformly LAN in a neighborhood of \(\theta_0\) with nonsingular \(I_{\theta_0}\);
3. the local maximizer is tight and the likelihood outside root-\(n\) neighborhoods is uniformly lower;
4. the approximate maximization error is \(o_p(1)\).

Then
\[
\sqrt n(\hat\theta_n-\theta_0)
=
I_{\theta_0}^{-1}\Delta_n+o_p(1)
\rightsquigarrow N_p(0,I_{\theta_0}^{-1}).
\]
\end{theorem}

\begin{proof}\label{proof-1}
Consistency localizes the estimator. The separation condition strengthens localization to root-\(n\) tightness. On bounded local sets, uniform LAN makes the likelihood an \(o_p(1)\) perturbation of
\[
h\mapsto h^\top\Delta_n-\tfrac12h^\top I_{\theta_0}h,
\]
whose unique maximizer is \(I_{\theta_0}^{-1}\Delta_n\). The argmax theorem gives the expansion, and the central-sequence CLT gives the limit. \(\square\)
\end{proof}

### Neyman–Scott incidental parameters

\begin{example}\label{example-neymanscott-incidental-parameters}
Observe, for
\(i=1,\ldots,n\),
\[
X_{i1},X_{i2}\overset{\mathrm{ind}}{\sim}
N(\mu_i,\sigma^2),
\]
with common \(\sigma^2\) and one nuisance mean \(\mu_i\) per pair. The MLEs are
\[
\hat\mu_i=\frac{X_{i1}+X_{i2}}2,
\qquad
\hat\sigma_{\mathrm{MLE}}^2
=
\frac1{2n}\sum_{i=1}^n
\sum_{j=1}^2(X_{ij}-\hat\mu_i)^2.
\]
Since
\[
\sum_{j=1}^2(X_{ij}-\hat\mu_i)^2
=\frac12(X_{i1}-X_{i2})^2,
\]
and \(E(X_{i1}-X_{i2})^2=2\sigma^2\),
\[
\hat\sigma_{\mathrm{MLE}}^2\to_p\frac{\sigma^2}{2}.
\]
The MLE is inconsistent because nuisance dimension grows with sample size.
\end{example}

The unbiased within-pair estimator divides the residual sum by \(n\), not \(2n\). Profiling out an increasing number of nuisance parameters consumed a nonvanishing fraction of the information.

### Unbounded mixture likelihoods

\begin{example}[Gaussian mixture]\label{example-gaussian-mixture}
In a finite Gaussian mixture with unknown component variances, place one component mean at an observed point and let its variance tend to zero. Its density at that point diverges like \(\sigma^{-1}\), while the remaining component fits the other observations. The likelihood is unbounded and an ordinary MLE does not exist.
\end{example}

Constraints, penalties, or priors preventing variance collapse are structural modifications of the decision problem, not mere numerical fixes.

### Separation in logistic regression

\begin{example}\label{example-separation-in-logistic-regression}
If a vector \(b\) satisfies
\[
x_i^\top b>0\quad\text{for all }Y_i=1,
\qquad
x_i^\top b<0\quad\text{for all }Y_i=0,
\]
then along \(\beta=tb\), \(t\to\infty\), every fitted probability tends to the observed label and the logistic likelihood increases toward its supremum. No finite MLE exists. Firth correction or a proper prior restores finite estimates by altering the criterion.
\end{example}

### Boundary parameters

\begin{example}\label{example-boundary-parameters}
Suppose an unconstrained estimator satisfies
\[
\sqrt n(\tilde\theta_n-\theta_0)\rightsquigarrow N(0,\sigma^2),
\]
but the parameter space is \([0,\infty)\) and \(\theta_0=0\). The constrained MLE is approximately
\[
\hat\theta_n=\max(0,\tilde\theta_n),
\]
so
\[
\sqrt n\,\hat\theta_n
\rightsquigarrow\max(0,\sigma Z),
\]
with an atom of mass \(1/2\) at zero. Likelihood-ratio statistics have chi-bar-square rather than ordinary chi-square limits.
\end{example}

### Support-dependent models

\begin{example}[uniform endpoint]\label{example-uniform-endpoint}
For
\(X_i\sim U[0,\theta]\), the MLE is \(X_{(n)}\). It converges at rate \(n\):
\[
n\left(1-\frac{X_{(n)}}{\theta}\right)
\rightsquigarrow\operatorname{Exp}(1).
\]
The model is not DQM because the support changes with \(\theta\), so root-\(n\) LAN theory does not apply.
\end{example}

### Misspecified likelihood

\begin{theorem}\label{theorem-misspecified-likelihood}
Assume i.i.d. data, a uniformly convergent average log likelihood with unique separated interior population maximum, a finite KL criterion, a vanishing scaled score at the fit, a centered finite-variance score at the population maximum, and locally uniform convergence of the negative average Hessian to a continuous limit nonsingular there. Then the MLE converges to the KL projection \(\theta^\dagger\) and
\[
\sqrt n(\hat\theta_n-\theta^\dagger)
\rightsquigarrow
N(0,A^{-1}BA^{-\top}),
\]
where
\[
A=-P\ddot\ell_{\theta^\dagger},
\qquad
B=P(\dot\ell_{\theta^\dagger}\dot\ell_{\theta^\dagger}^\top).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-misspecified-likelihood}
The expected log likelihood differs from negative KL by a parameter-independent constant. Outside any fixed neighborhood separation gives a positive population gap. A uniform error smaller than one third of this gap forces the maximizer inside the neighborhood. Consistency follows. Integrate the negative average Hessian along the segment between the projection and the fit.

By consistency and uniform convergence this integrated matrix tends in probability to \(A\). Multiplying the scaled estimation error by it yields the scaled score at the projection minus the negligible fitted score. The former converges to \(N(0,B)\) by the multivariate CLT. Invert and apply Slutsky.
\end{proof}

Under correct specification \(A=B=I\); under misspecification they differ. The inverse observed Hessian alone estimates \(A^{-1}\), not the sandwich covariance.

### Decision-theoretic diagnosis

Before invoking “MLE efficiency,” verify existence, identification, consistency, the correct local rate, likelihood-ratio convergence, nuisance dimension, and the loss under which optimality is claimed. The experiment determines the asymptotics; maximization is only a construction within it.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With distinct observations, fix a positive normal background density and add a component of weight 0.1 centered at the first observation with standard deviation \(s\). The first density exceeds \(0.1/(s\sqrt{2\pi})\) and all others stay bounded below by 0.9 times the background.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does a common positive lower bound on component standard deviations prevent this divergence?

\begin{hint}
Bound every component density.
\end{hint}

\begin{solution}
With standard deviations at least \(a>0\), each normal density is at most \(1/(a\sqrt{2\pi})\). A convex mixture satisfies the same bound. The sample likelihood is bounded by its \(n\)th power, though existence still needs justification.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 5 on M-estimation and consistency.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
