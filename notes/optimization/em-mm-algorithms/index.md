---
layout: note-detail
breadcrumb_child_label_en: "26. EM and MM algorithms"
breadcrumb_child_label_fr: "26. Algorithmes EM et MM"
breadcrumb_child_label_zh: "26. EM 与 MM 算法"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/monotone-operators-variational-inequalities/"
note_next_url: "/notes/optimization/empirical-risk-m-estimation-objectives/"
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

**Learning goal.** Prove descent using a majorizer.
{: .note-learning-goal}

Majorization-minimization replaces a difficult objective by a tractable
surrogate that touches it at the current iterate. EM is the likelihood version
of this principle, with Jensen's inequality and conditional distributions
constructing the surrogate automatically.

### Tangent majorants and monotonic descent

\begin{definition}\label{definition-tangent-majorants-and-monotonic-descent}
A function
\(Q(\theta\mid\vartheta)\) majorizes \(f(\theta)\) at \(\vartheta\) if
\[
Q(\theta\mid\vartheta)\ge f(\theta)\quad\text{for every }\theta,
\qquad
Q(\vartheta\mid\vartheta)=f(\vartheta).
\]
An MM step chooses \(\theta^+\) satisfying
\(Q(\theta^+\mid\vartheta)\le Q(\vartheta\mid\vartheta)\).
\end{definition}

\begin{proposition}[MM descent]\label{proposition-mm-descent}
Every such step
satisfies \(f(\theta^+)\le f(\vartheta)\). If equality can hold only when
\(\vartheta\) is stationary, every nonstationary iteration strictly
decreases the objective.
\end{proposition}

\begin{proof}
The two defining
inequalities give
\[
f(\theta^+)
\le Q(\theta^+\mid\vartheta)
\le Q(\vartheta\mid\vartheta)
=f(\vartheta).
\]
The strict claim follows from the stated equality condition.
\end{proof}

Monotonicity alone does not imply convergence to a global minimum. A
surrogate should also agree with the first derivative of the objective at the
touching point; otherwise an MM fixed point need not be stationary.

### The likelihood-ELBO decomposition

Let \(X=x\) be observed, \(Z\) latent, and
\(p_\theta(x,z)\) a joint density. For any density \(q(z)\),
\[
\begin{aligned}
\ell(\theta)
&=\log p_\theta(x)\\
&=\underbrace{\mathbb E_q[\log p_\theta(x,Z)]
-\mathbb E_q[\log q(Z)]}_{\mathcal L(q,\theta)}
+\operatorname{KL}\!\left(q\,\middle\|\,p_\theta(\cdot\mid x)\right).
\end{aligned}
\]

\begin{proof}
Bayes' formula gives
\(\log p_\theta(x,z)
=\log p_\theta(z\mid x)+\log p_\theta(x)\).
Substitute this into \(\mathcal L(q,\theta)\):
\[
\mathcal L(q,\theta)
=\log p_\theta(x)
-\mathbb E_q\log\frac{q(Z)}{p_\theta(Z\mid x)}.
\]
The remaining expectation is the displayed KL divergence.
\end{proof}

Because KL divergence is nonnegative, \(\mathcal L\) is an evidence lower
bound. It is tight exactly when \(q=p_\theta(\cdot\mid x)\) almost everywhere.

### Expectation-maximization as coordinate ascent

\begin{definition}\label{definition-expectation-maximization-as-coordinate-ascent}
Starting from
\(\theta_k\), EM performs

\[
\begin{aligned}
\text{E-step:}\quad
q_k(z)&=p_{\theta_k}(z\mid x),\\
\text{M-step:}\quad
\theta_{k+1}&\in\operatorname*{arg\,max}_\theta
\mathbb E_{q_k}[\log p_\theta(x,Z)].
\end{aligned}
\]
\end{definition}

\begin{theorem}[Likelihood monotonicity]\label{theorem-likelihood-monotonicity}
Assume the observed likelihood is finite and positive at both iterates and all expected complete log likelihoods and entropy terms in the comparison are finite. With the exact conditional law at the E-step, every exact EM iteration satisfies
\[
\ell(\theta_{k+1})\ge\ell(\theta_k).
\]
The same conclusion holds for a generalized EM step that merely increases
the expected complete-data log likelihood at that same conditional law.
\end{theorem}

\begin{proof}
Tightness at the E-step gives
\(\ell(\theta_k)=\mathcal L(q_k,\theta_k)\). The M-step increases the only
\(\theta\)-dependent term in the ELBO, so
\[
\mathcal L(q_k,\theta_{k+1})
\ge\mathcal L(q_k,\theta_k).
\]
Finally,
\(\ell(\theta_{k+1})\ge\mathcal L(q_k,\theta_{k+1})\) because the omitted
KL divergence is nonnegative. This proves monotonicity of the observed log likelihood. The comparison is between consecutive iterates and gives no bound on the gap to the global optimum.
\end{proof}

### Score identity at an EM fixed point

\begin{proposition}[Fisher identity]\label{proposition-fisher-identity}
Under
differentiation-under-the-integral regularity,
\[
\nabla\ell(\theta)
=\mathbb E_\theta[
\nabla_\theta\log p_\theta(X,Z)\mid X=x].
\]
Consequently an interior EM fixed point that exactly maximizes the
M-step objective is a stationary point of the observed log-likelihood.
\end{proposition}

\begin{proof}
Differentiate
\(p_\theta(x)=\int p_\theta(x,z)\,\mathrm{d}z\):
\[
\nabla\log p_\theta(x)
=\int\frac{\nabla p_\theta(x,z)}{p_\theta(x)}\,\mathrm{d}z
=\int\nabla\log p_\theta(x,z)
p_\theta(z\mid x)\,\mathrm{d}z.
\]
At a fixed point, first-order optimality of the M-step makes this
conditional expectation zero.
\end{proof}

### A Gaussian-mixture E-step

\begin{example}\label{example-a-gaussian-mixture-e-step}
In a \(K\)-component
Gaussian mixture,
\[
p_\theta(x_i)=\sum_{k=1}^K\pi_k\varphi(x_i;\mu_k,\Sigma_k).
\]
The E-step computes responsibilities
\[
\tau_{ik}
=\frac{\pi_k\varphi(x_i;\mu_k,\Sigma_k)}
{\sum_{\ell=1}^K\pi_\ell
\varphi(x_i;\mu_\ell,\Sigma_\ell)}.
\]
The M-step replaces unobserved component indicators by these conditional
means, giving weighted updates such as
\(\mu_k^+=\sum_i\tau_{ik}x_i/\sum_i\tau_{ik}\). With positive component weights and nonsingular covariances, responsibilities have positive column sums. On well-defined finite EM steps the likelihood cannot decrease. Different initializations can converge to different local maxima or
singular configurations.
\end{example}

The missing-data and likelihood formulation is developed further in
<a href="{{ '/notes/statistical-inference/missing-data-em/' | relative_url }}">missing data and EM</a>;
the variational interpretation becomes approximate when the E-step posterior
is restricted to a tractable family.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(f(x)=x^2\), \(g(x\mid y)=x^2+(x-y)^2\) dominates \(f\) and touches it at \(y\). Its minimizer is \(y/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the objective decrease.

\begin{hint}
Evaluate the original function.
\end{hint}

\begin{solution}
The objective moves from \(y^2\) to \(y^2/4\). The decrease is \(3y^2/4\), strictly positive away from zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dempster, Laird and Rubin (1977), *Maximum Likelihood from Incomplete Data via the EM Algorithm*, §3 on monotonicity.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
