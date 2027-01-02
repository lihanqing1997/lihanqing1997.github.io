---
layout: note-detail
breadcrumb_child_label_en: "4. Fisher metric and local distinguishability"
breadcrumb_child_label_fr: "4. Métrique de Fisher et distinguabilité locale"
breadcrumb_child_label_zh: "4. 费雪度量与局部可区分性"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/fisher-information-metric/"
note_next_url: "/notes/information-geometry/fisher-rao-length-distance/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Read a local divergence approximation.
{: .note-learning-goal}

The Fisher metric is the second-order part of several statistical divergences. It therefore quantifies local distinguishability of nearby distributions.

### Second-order KL expansion

Nearby models are separated quadratically by Fisher information.

\begin{theorem}\label{theorem-second-order-kl-expansion}
For a regular model,
\[
D_{\mathrm{KL}}(p_\theta\|p_{\theta+\mathrm{d}\theta})
=\frac12 g_{ij}(\theta)\,\mathrm{d}\theta^i\mathrm{d}\theta^j+o(\|\mathrm{d}\theta\|^2).
\]
\end{theorem}

\begin{proof}\label{proof-1}
Expand \(\ell_{\theta+\mathrm{d}\theta}\) around \(\theta\):
\[
\ell_{\theta+\mathrm{d}\theta}=\ell_\theta+s_i\mathrm{d}\theta^i+\frac12\partial_i\partial_j\ell_\theta\,\mathrm{d}\theta^i\mathrm{d}\theta^j+o(\|\mathrm{d}\theta\|^2).
\]
Taking \(\mathbb E_\theta(\ell_\theta-\ell_{\theta+\mathrm{d}\theta})\), the first-order term vanishes because \(\mathbb E_\theta s_i=0\). The expected Hessian identity gives the quadratic term.
\end{proof}

### Hellinger and chi-square geometry

Different divergences share the same local metric up to scale.

\begin{proposition}\label{proposition-hellinger-and-chi-square-geometry}
The squared Hellinger distance satisfies
\[
H^2(p_\theta,p_{\theta+\mathrm{d}\theta})
=\frac18 g_{ij}(\theta)\,\mathrm{d}\theta^i\mathrm{d}\theta^j+o(\|\mathrm{d}\theta\|^2)
\]
under the convention \(H^2(p,q)=\frac12\int(\sqrt p-\sqrt q)^2\,\mathrm{d}\mu\).
\end{proposition}

\begin{proof}\label{proof-2}
Differentiate \(\sqrt{p_\theta}\): \(\partial_i\sqrt p=\frac12s_i\sqrt p\). The squared \(L^2(\mu)\) norm of the first-order change is \(\frac14 g_{ij}\mathrm{d}\theta^i\mathrm{d}\theta^j\). The extra factor \(1/2\) in the Hellinger convention gives \(1/8\).
\end{proof}

### Cramer-Rao interpretation

The same metric controls local estimation lower bounds.

\begin{theorem}\label{theorem-cramer-rao-interpretation}
For an unbiased estimator \(T\) of a scalar parameter \(\psi(\theta)\),
\[
\operatorname{Var}_\theta(T)\ge \partial_i\psi\,g^{ij}\,\partial_j\psi.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Differentiate \(\mathbb E_\theta T=\psi(\theta)\) to obtain \(\partial_i\psi=\operatorname{Cov}_\theta(T,s_i)\). For any vector \(a\), \(a^i\partial_i\psi=\operatorname{Cov}(T,a^is_i)\). Cauchy-Schwarz gives \((a^i\partial_i\psi)^2\le\operatorname{Var}(T)a^ig_{ij}a^j\). Optimize over \(a\) to obtain the bound.
\end{proof}

### Local experiments

The Fisher metric is the quadratic geometry behind LAN and Gaussian local approximations.

\begin{remark}\label{remark-local-experiments}
For \(n\) i.i.d. observations, Fisher information scales by \(n\), so local alternatives of size \(n^{-1/2}\) have finite statistical separation. This is why Fisher geometry appears throughout asymptotic statistics.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Second-order separation of nearby laws

\begin{theorem}[local divergence expansion]\label{theorem-local-divergence-expansion}
For a quadratic-mean differentiable model at \(\theta\),
\[
D_{\mathrm{KL}}(P_\theta\|P_{\theta+h})
=\frac12h^\top I_\theta h+o(\|h\|^2),
\]
and, for squared Hellinger distance
\(H^2(P,Q)=\int(\sqrt p-\sqrt q)^2\,\mathrm{d}\mu\),
\[
H^2(P_\theta,P_{\theta+h})
=\frac14h^\top I_\theta h+o(\|h\|^2).
\]
\end{theorem}

\begin{proof}\label{proof-4}
The Hellinger statement is the
squared norm in the defining quadratic-mean expansion.  Under the additional
uniform-integrability conditions needed to expand the log likelihood,
\[
\log\frac{p_{\theta+h}}{p_\theta}
=h^\top\dot\ell_\theta
-\frac12h^\top I_\theta h+r_h,
\qquad P_\theta|r_h|=o(\|h\|^2).
\]
Taking \(-P_\theta\) and using \(P_\theta\dot\ell_\theta=0\) gives the KL
expansion.  Both therefore induce the same quadratic form up to normalization.
\end{proof}

More generally, if an \(f\)-divergence is normalized by
\(f(1)=f'(1)=0\) and \(f''(1)>0\), then
\[
D_f(P_{\theta+h},P_\theta)
=\frac{f''(1)}2h^\top I_\theta h+o(\|h\|^2).
\]
Fisher information is consequently the universal local metric of a broad class
of information losses, even though their global geometries differ.

### Local asymptotic normality

\begin{theorem}[LAN consequence]\label{theorem-lan-consequence}
For iid data
from a regular model and fixed \(h\),
\[
\log\frac{\mathrm{d}P_{\theta+h/\sqrt n}^{\,n}}
{\mathrm{d}P_\theta^{\,n}}
=h^\top\Delta_{n,\theta}
-\frac12h^\top I_\theta h+o_{P_\theta}(1),
\qquad
\Delta_{n,\theta}
=\frac1{\sqrt n}\sum_{i=1}^n\dot\ell_\theta(X_i)
\rightsquigarrow N(0,I_\theta).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-lan-consequence}
Work at an interior point with common positive support, three continuous log-density derivatives, integrable local envelope for third derivatives, square integrable centered score and integrable Hessian of mean \(-I_\theta\). These mean identities follow by differentiating the density normalization twice under integrable bounds for its derivatives. Taylor expansion of each log ratio has first term \(h^\top\dot\ell_i/\sqrt n\) and second term \(h^\top\ddot\ell_i h/(2n)\).

The summed absolute remainder is at most \(\|h\|^3/(6\sqrt n)\) times the sample average of the envelope, hence tends to zero by the law of large numbers. That law also replaces the average Hessian by \(-I_\theta\) up to a vanishing error. The multivariate central limit theorem gives the displayed score limit. In the limit tilting the centered normal by \(\exp(h^\top\Delta-h^\top I_\theta h/2)\) shifts its mean by \(I_\theta h\), as follows by computing its moment generating function.
\end{proof}

The local experiment is therefore Gaussian shift:
\(\Delta\sim N(I_\theta h,I_\theta)\).  In that limit,
\(\|h\|_{I_\theta}=(h^\top I_\theta h)^{1/2}\) controls testing power,
estimation precision, and contiguity.  This is the operational content of the
Fisher line element.

\begin{example}[local testing power]\label{example-local-testing-power}
For a
scalar regular model, the score test of \(H_0:\theta=\theta_0\) rejects when
\(\Delta_n/\sqrt{I_{\theta_0}}>z_{1-\alpha}\).  Under
\(\theta_n=\theta_0+h/\sqrt n\), Le Cam's third lemma gives limiting power
\[
1-\Phi\!\left(z_{1-\alpha}-h\sqrt{I_{\theta_0}}\right).
\]
Two directions having equal Fisher length have equal first-order
distinguishability.
\end{example}

### Information bounds as metric duality

\begin{theorem}[Cramér--Rao]\label{theorem-cramer-rao}
If \(T\) is
unbiased for a differentiable scalar functional \(\psi(\theta)\), then
\[
\operatorname{Var}_\theta(T)
\ge \nabla\psi(\theta)^\top I_\theta^{-1}\nabla\psi(\theta).
\]
\end{theorem}

\begin{proof}\label{proof-5}
Differentiating
\(E_\theta T=\psi(\theta)\) gives
\(\operatorname{Cov}_\theta(T,\dot\ell_\theta)=\nabla\psi(\theta)\).
For any \(a\),
\[
\{a^\top\nabla\psi\}^2
\le \operatorname{Var}(T)\,a^\top I_\theta a.
\]
Choose \(a=I_\theta^{-1}\nabla\psi\).  Equivalently, the differential
\(\mathrm{d}\psi\) is a cotangent vector and the right side is its squared norm
under the inverse Fisher metric.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At \(p=1/2\) the Bernoulli Fisher information is four. A displacement 0.01 therefore has leading KL divergence \(4(0.01)^2/2=0.0002\) nats.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Double the displacement. What happens to the leading term?

\begin{hint}
Use the quadratic order.
\end{hint}

\begin{solution}
It quadruples to 0.0008. Higher-order terms keep this from being an exact identity for finite shifts.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, Chapters 1–2 on statistical models, Fisher information and invariance.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
