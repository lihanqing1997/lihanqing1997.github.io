---
layout: note-detail
breadcrumb_child_label_en: "27. Exponential families as dually flat manifolds"
breadcrumb_child_label_fr: "27. Familles exponentielles comme variétés doublement plates"
breadcrumb_child_label_zh: "27. 作为双平坦流形的指数族"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/information-projections/"
note_next_url: "/notes/information-geometry/mixture-families-mixture-geometry/"
note_kind: chapter
note_chapter: 27
---
{% capture lesson %}

**Learning goal.** Convert between natural and mean coordinates.
{: .note-learning-goal}

Regular exponential families are the central dually flat statistical manifolds. Natural and expectation parameters are dual affine coordinates, and KL divergence is the canonical Bregman divergence.

### Natural form

The log-partition function is the convex potential.

\begin{definition}\label{definition-natural-form}
A regular exponential family has densities
\[
p_\theta(x)=\exp\{\theta^iT_i(x)-\psi(\theta)+c(x)\}.
\]
The natural parameter is \(\theta\), and \(\psi(\theta)=\log\int e^{\theta^iT_i(x)+c(x)}\,\mathrm{d}\mu(x)\).
\end{definition}

\begin{proposition}\label{proposition-natural-form}
The expectation parameter is
\[
\eta_i=\mathbb E_\theta T_i=\partial_i\psi(\theta).
\]
\end{proposition}

\begin{proof}\label{proof-1}
Differentiate the normalizing identity \(1=\int e^{\theta^iT_i-\psi(\theta)+c}\,\mathrm{d}\mu\). The derivative gives \(0=\mathbb E_\theta T_i-\partial_i\psi(\theta)\).
\end{proof}

### Fisher metric as Hessian

The cumulant potential generates the Fisher metric.

\begin{theorem}\label{theorem-fisher-metric-as-hessian}
For a regular exponential family,
\[
g_{ij}=\partial_i\partial_j\psi(\theta)=\operatorname{Cov}_\theta(T_i,T_j).
\]
\end{theorem}

\begin{proof}\label{proof-2}
The score is \(s_i=T_i-\partial_i\psi\). Its covariance is \(\operatorname{Cov}(T_i,T_j)\). Differentiating \(\eta_i=\partial_i\psi=\mathbb E T_i\) gives \(\partial_j\eta_i=\operatorname{Cov}(T_i,T_j)\), hence the Hessian identity.
\end{proof}

### KL as Bregman divergence

KL between two members is the Bregman divergence of \(\psi\).

\begin{proposition}\label{proposition-kl-as-bregman-divergence}
For \(p_{\theta_1},p_{\theta_2}\),
\[
D(p_{\theta_1}\|p_{\theta_2})
=\psi(\theta_2)-\psi(\theta_1)-(\theta_2^i-\theta_1^i)\eta_i(\theta_1).
\]
\end{proposition}

\begin{proof}\label{proof-3}
Take the expectation under \(p_{\theta_1}\) of \(\log p_{\theta_1}-\log p_{\theta_2}\). Terms involving \(c(x)\) cancel, and \(\mathbb E_{\theta_1}T_i=\eta_i(\theta_1)\).
\end{proof}

### Flatness

Natural parameters are exponential-affine; expectation parameters are mixture-affine.

\begin{remark}\label{remark-flatness}
This dual flatness is why exponential families are the canonical playground for information projections and maximum entropy.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Regularity and minimality

Consider
\[
p_\theta(x)
=\exp\{\theta^\top T(x)-\psi(\theta)\}h(x),
\qquad
\Theta=\left\{\theta:\int e^{\theta^\top T}h\,\mathrm{d}\mu<\infty\right\}^{\circ}.
\]
The family is *minimal* when no nonzero \(a\) makes
\(a^\top T\) constant almost surely. Minimality is equivalent to strict
positive definiteness of \(\nabla^2\psi\) and to local identifiability of
natural parameters.

\begin{theorem}\label{theorem-regularity-and-minimality}
On a minimal regular
exponential family,
\[
\eta(\theta)=\nabla\psi(\theta)=E_\theta T,
\qquad
g(\theta)=\nabla^2\psi(\theta)=\operatorname{Cov}_\theta(T),
\]
natural coordinates are exponential-affine, and mean coordinates are
mixture-affine. The family is dually flat.
\end{theorem}

\begin{proof}\label{proof-4}
Differentiating the log
normalizer gives the mean and covariance identities. Since
\(\partial_{ij}\log p_\theta=-\partial_{ij}\psi\) is independent of \(x\),
the exponential-connection coefficients vanish in \(\theta\). The Hessian
metric and Legendre transform imply that \(\eta=\nabla\psi\) is a coordinate
system with vanishing dual coefficients.
\end{proof}

### KL as the canonical divergence

\begin{proposition}\label{proposition-kl-as-the-canonical-divergence}
\[
D(P_\theta\|P_\xi)
=\psi(\xi)-\psi(\theta)-(\xi-\theta)^\top\eta(\theta)
=B_\psi(\xi,\theta)
=B_{\psi^*}(\eta(\theta),\eta(\xi)).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-kl-as-the-canonical-divergence}
Subtract the two exponential-family log densities. The base measure cancels, leaving \((\theta-\xi)^\top T-\psi(\theta)+\psi(\xi)\). Under \(P_\theta\) the mean statistic is \(\eta(\theta)\), yielding \(B_\psi(\xi,\theta)\). Use \(\psi^*(\eta(\theta))=\theta^\top\eta(\theta)-\psi(\theta)\) at both points and \(\nabla\psi^*(\eta(\xi))=\xi\) to obtain the dual expression with reversed order.
\end{proof}

The orientation matters. A straight line in natural coordinates and a
straight line in mean coordinates are dual geodesics, while KL is the canonical
Bregman divergence linking their endpoints.

### Maximum likelihood as geometric projection

For observations \(x_1,\ldots,x_n\), the log likelihood is
\[
\ell_n(\theta)
=n\{\theta^\top\bar T-\psi(\theta)\}+\text{constant}.
\]
An interior MLE solves \(\eta(\widehat\theta)=\bar T\), so the empirical
sufficient statistic is projected into the mean-parameter geometry. Its
observed negative Hessian is \(n\nabla^2\psi(\widehat\theta)\), and asymptotic
covariance is \(g(\theta_0)^{-1}/n\).

\begin{proposition}[boundary criterion]\label{proposition-boundary-criterion}
In a minimal full exponential family with finite statistic support and positive base weights a finite MLE exists exactly for \(\bar T\) in the interior of the convex hull. At a boundary the fitted distributions converge to the extended family law on the smallest face containing \(\bar T\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-boundary-criterion}
For a minimal full family on a finite statistic support with positive base weights, the attainable mean at a finite parameter is a strictly positive mixture and lies in the interior. Conversely for an interior mean \(m\) there is a ball of radius \(r>0\) around \(m\) in the convex hull. Therefore \(\psi(\theta)-\theta^\top m\ge r\|\theta\|+\log w_{\min}\) by maximizing over support points. Coercivity and strict convexity give a unique minimum. On the boundary choose the smallest face containing \(m\). The same argument in its affine span gives the unique fitted law there.

Tilt its finite face parameter along an exposing normal tending to infinity. All weights off the face vanish relative to the face weights. Every observation lies on that face since their average does. The log likelihood gap to the face optimum for any full-family parameter equals the divergence from the fitted face law to the candidate times the sample size, by equality of the mean statistics. Thus maximizing sequences converge in distribution to that face law by Pinsker, and no bounded subsequence of parameters is possible.
\end{proof}

### Curved exponential families

A smooth restriction \(\theta=\theta(u)\), \(u\in\mathbb R^k\), is a curved
exponential family. It inherits Fisher metric by pullback but usually loses
exponential flatness. The component of ambient acceleration normal to the
submanifold is statistical curvature; it controls second-order information
loss relative to the full family and appears in higher-order asymptotic
efficiency.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A Poisson family has potential \(e^\theta\) and mean \(\mu=e^\theta\). At \(\theta=\log3\) natural information is three.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute information in the mean coordinate.

\begin{hint}
Square the derivative of \(\log\mu\).
\end{hint}

\begin{solution}
The result is \(\mu/\mu^2=1/\mu\), giving \(1/3\) at mean three.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, treatment of exponential and mixture coordinates on statistical models.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
