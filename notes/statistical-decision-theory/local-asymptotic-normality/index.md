---
layout: note-detail
breadcrumb_child_label_en: "15. Local asymptotic normality"
breadcrumb_child_label_fr: "15. Normalité asymptotique locale"
breadcrumb_child_label_zh: "15. 局部渐近正态性"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/gaussian-shift-experiments/"
note_next_url: "/notes/statistical-decision-theory/local-asymptotic-minimax-theory/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Translate local coordinates and information together.
{: .note-learning-goal}

Local asymptotic normality is a quadratic approximation of the entire likelihood-ratio process on the root-\(n\) parameter scale. It identifies a Gaussian shift limit and thereby determines local testing power, minimax risk, and the form of regular estimator limits.

### The LAN property

\begin{definition}\label{definition-the-lan-property}
A sequence of experiments
\(\{P_{n,\theta}:\theta\in\Theta\subset\mathbb R^p\}\) is locally asymptotically normal at \(\theta_0\) with rate matrices \(r_n\) and information \(I\) if, for every fixed \(h\),
\[
\log\frac{\mathrm{d}P_{n,\theta_0+r_n^{-1}h}}
{\mathrm{d}P_{n,\theta_0}}
=
h^\top\Delta_n-\frac12h^\top Ih+o_{P_{n,\theta_0}}(1),
\]
where
\[
\Delta_n\rightsquigarrow N_p(0,I)
\quad\text{under }P_{n,\theta_0}.
\]
In regular i.i.d. models, \(r_n=\sqrt n\,I_p\).
\end{definition}

The same matrix \(I\) is the covariance of the central sequence and the negative quadratic curvature of the log likelihood. This compatibility ensures that the limiting exponential likelihood ratio has expectation one.

### Quadratic mean differentiability

\begin{definition}\label{definition-quadratic-mean-differentiability}
A dominated model
\(\{p_\theta:\theta\in\Theta\}\) is differentiable in quadratic mean at \(\theta_0\) if a score
\(\dot\ell_{\theta_0}\in L_2^p(P_{\theta_0})\) exists such that
\[
\int\left[
\sqrt{p_{\theta_0+t}}
-\sqrt{p_{\theta_0}}
-\frac12t^\top\dot\ell_{\theta_0}\sqrt{p_{\theta_0}}
\right]^2\mathrm{d}\mu
=o(\|t\|^2).
\]
\end{definition}

\begin{proposition}\label{proposition-quadratic-mean-differentiability}
Quadratic mean differentiability implies
\[
P_{\theta_0}\dot\ell_{\theta_0}=0,
\qquad
I_{\theta_0}
=
P_{\theta_0}
(\dot\ell_{\theta_0}\dot\ell_{\theta_0}^\top)
<\infty.
\]
\end{proposition}

\begin{proof}\label{proof-1}
The \(L_2\)-norm of every square-root density equals one. Expand
\[
\|\sqrt{p_{\theta_0+t}}\|_2^2-\|\sqrt{p_{\theta_0}}\|_2^2=0
\]
using the quadratic-mean expansion. The coefficient of the linear term is
\(t^\top P_{\theta_0}\dot\ell_{\theta_0}\), which must vanish for every \(t\). Square integrability of the score is part of the expansion; its second moment defines \(I_{\theta_0}\). \(\square\)
\end{proof}

### DQM implies LAN for i.i.d. samples

\begin{theorem}\label{theorem-dqm-implies-lan-for-i-i-d-samples}
If the one-observation model is differentiable in quadratic mean at \(\theta_0\), then for i.i.d. observations and every fixed \(h\),
\[
\log\frac{\mathrm{d}P_{\theta_0+h/\sqrt n}^{\,n}}
{\mathrm{d}P_{\theta_0}^{\,n}}
=
h^\top\Delta_n
-\frac12h^\top I_{\theta_0}h
+o_{P_{\theta_0}}(1),
\]
where
\[
\Delta_n
=
\frac1{\sqrt n}\sum_{i=1}^n
\dot\ell_{\theta_0}(X_i)
\rightsquigarrow N_p(0,I_{\theta_0}).
\]
\end{theorem}

\begin{proof}\label{proof-2}
Use the [square-root likelihood proof](/notes/bayesian-statistics/local-asymptotic-normality-laplace-approximation/#theorem-dqm-implies-lan) with increment \(h/\sqrt n\). The one-observation remainder has squared integral \(o(1/n)\) by DQM, so the sum of its squared errors vanishes in probability by Markov. The linked argument uses normalization to center the linear term and controls the logarithmic remainder.

It yields the displayed expansion. The multivariate CLT for the i.i.d. mean-zero square-integrable scores gives the normal limit. Interpret the ratio as the density ratio on the null support if local domination is absent. DQM makes the one-observation mass off that support \(o(1/n)\), so the probability of seeing any such point is \(o(1)\) by a union bound.
\end{proof}

### Weak convergence to the Gaussian shift

\begin{theorem}\label{theorem-weak-convergence-to-the-gaussian-shift}
If LAN holds, then for every finite
\(K=\{h_0=0,h_1,\ldots,h_k\}\), the local experiments
\[
\{P_{n,\theta_0+r_n^{-1}h}:h\in K\}
\]
converge weakly to the Gaussian shift experiment
\[
\{N_p(Ih,I):h\in K\}
\]
observed through its canonical statistic.
\end{theorem}

\begin{proof}\label{proof-3}
Under the base parameter, the vector of log likelihood ratios is
\[
\left(
h_j^\top\Delta_n-\tfrac12h_j^\top Ih_j+o_p(1)
\right)_{j=1}^k.
\]
By the continuous-mapping theorem it converges jointly to the corresponding vector with \(\Delta\sim N(0,I)\). Exponentiation gives the likelihood-ratio vector of the Gaussian shift, whose coordinates have mean one. Apply the likelihood-ratio criterion for weak convergence of experiments. \(\square\)
\end{proof}

### Local alternatives and the central sequence

\begin{corollary}\label{corollary-local-alternatives-and-the-central-sequence}
Under
\(P_{n,\theta_0+r_n^{-1}h}\),
\[
\Delta_n\rightsquigarrow N_p(Ih,I).
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-local-alternatives-and-the-central-sequence}
Under the base law the score and log likelihood ratio converge jointly to \((Z,h^\top Z-h^\top Ih/2)\) with \(Z\sim N(0,I)\). The exponential of the second component has mean one by the Gaussian moment generating function. The third lemma therefore tilts the law of \(Z\) by that exponential. Multiplication of the normal density and completion of the square gives mean \(Ih\) and unchanged covariance \(I\).
\end{proof}

This follows from Le Cam's third lemma. Local alternatives change the mean of the score but not its covariance to first order.

### Reparameterization

\begin{proposition}\label{proposition-reparameterization}
If \(\eta=\phi(\theta)\) is continuously differentiable near \(\theta_0\) with nonsingular Jacobian
\(J=\partial\phi(\theta_0)/\partial\theta^\top\), then the information in \(\eta\)-coordinates is
\[
I_\eta=J^{-\top}I_\theta J^{-1}.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-reparameterization}
Assume a differentiable local inverse, as supplied for a continuously differentiable map with nonsingular Jacobian. A displacement \(u\) in the new coordinates corresponds to \(J^{-1}u\) to first order. The new score is \(J^{-\top}\dot\ell_\theta\) by the chain rule, so its second moment matrix is \(J^{-\top}I_\theta J^{-1}\). For a LAN formulation use the expansion along convergent local directions to absorb the inverse map's little-oh term.
\end{proof}

The quadratic form is invariant:
\[
h_\theta^\top I_\theta h_\theta
=h_\eta^\top I_\eta h_\eta,
\qquad h_\eta=Jh_\theta.
\]
Thus LAN information is a coordinate tensor defining the local statistical metric.

### Uniform LAN and local asymptotic quadraticity

Pointwise LAN holds for each fixed \(h\). Many estimator and minimax arguments need the remainder uniform on compact sets:
\[
\sup_{h\in K}
\left|
\log\frac{\mathrm{d}P_{n,\theta_0+r_n^{-1}h}}
{\mathrm{d}P_{n,\theta_0}}
-h^\top\Delta_n+\frac12h^\top Ih
\right|
\to_p0.
\]
Local asymptotic quadraticity allows a random or parameter-dependent information matrix and is useful beyond exactly Gaussian limits. Uniformity must be proved; it does not follow from pointwise LAN alone.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If \(\eta=2\theta\), a unit displacement in \(\eta\) moves \(\theta\) by one half. Information 12 in \(\theta\) becomes \(12/4=3\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Verify preservation of the quadratic LAN term at \(\theta\)-shift \(h=2\).

\begin{hint}
Transform the displacement too.
\end{hint}

\begin{solution}
The new displacement is 4. Both quadratic costs equal \(12(2^2)/2=3(4^2)/2=24\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 7 on local asymptotic normality.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
