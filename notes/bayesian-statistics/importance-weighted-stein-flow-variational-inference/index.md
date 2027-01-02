---
layout: note-detail
breadcrumb_child_label_en: "39. Importance-weighted, Stein, and flow variational inference"
breadcrumb_child_label_fr: "39. Inférence variationnelle pondérée, Stein et par flots"
breadcrumb_child_label_zh: "39. 重要性加权、Stein 与流式变分推断"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/advanced-variational-inference/"
note_next_url: "/notes/bayesian-statistics/entropic-variational-inference/"
note_kind: chapter
note_chapter: 39
---
{% capture lesson %}

**Learning goal.** Check an importance-weighted bound by enumeration.
{: .note-learning-goal}

### Importance-weighted bounds

\begin{definition}\label{definition-importance-weighted-bounds}
For proposal \(q_\phi(z\mid x)\) and samples \(z_1,\ldots,z_K\), the importance-weighted objective is
\[
\mathcal L_K=E\log\left({1\over K}\sum_{k=1}^K {p_\theta(x,z_k)\over q_\phi(z_k\mid x)}\right).
\]
\end{definition}

\begin{proposition}\label{proposition-importance-weighted-bounds}
\(\mathcal L_K\le \log p_\theta(x)\), and \(\mathcal L_K\) is nondecreasing in \(K\).
\end{proposition}

\begin{proof}\label{proof-1}
Jensen gives the lower bound because the average importance weight has expectation \(p_\theta(x)\). Monotonicity follows by conditioning on \(K+1\) samples and averaging over subsets of size \(K\), then applying Jensen to the logarithm.
\end{proof}

### Stein variational inference

\begin{definition}\label{definition-stein-variational-inference}
Stein variational gradient descent transports particles by \(T_\epsilon(z)=z+\epsilon\phi(z)\), choosing \(\phi\) in an RKHS to most decrease \(D(T_{\epsilon\#}Q\|\Pi)\) at \(\epsilon=0\).
\end{definition}

\begin{remark}\label{remark-stein-variational-inference}
Normalizing flows use explicit invertible maps and Jacobian determinants; Stein methods use interacting particles and kernelized gradients. Both enlarge the variational family beyond mean-field factorization.
\end{remark}

### Reparameterization gradients and degeneracy

\begin{proposition}\label{proposition-reparameterization-gradients-and-degeneracy}
If \(z=T_\phi(\epsilon,x)\) with \(\epsilon\sim r\), gradients of reparameterized objectives can be written by differentiating through \(T_\phi\) under the expectation, provided domination conditions hold.
\end{proposition}

\begin{proof}\label{proof-2}
Express the objective as \(\int F(T_\phi(\epsilon,x),\phi)r(\epsilon)\,\mathrm{d}\epsilon\). If the derivative is dominated by an integrable envelope, dominated convergence permits interchange of differentiation and integration.
\end{proof}

### Stein identity

\begin{definition}\label{definition-stein-identity}
For a smooth target density \(\pi\), the Langevin Stein operator is
\[
\mathcal A_\pi\phi(z)=\nabla\log\pi(z)^\top\phi(z)+\nabla\cdot\phi(z).
\]
Under boundary conditions, \(E_\pi\mathcal A_\pi\phi=0\).
\end{definition}

### Importance-weighted evidence bounds

\begin{theorem}\label{theorem-importance-weighted-evidence-bounds}
For
\(z_{1:K}\stackrel{\mathrm{iid}}{\sim}q_\phi(z\mid x)\), define
\[
w_k=\frac{p(x,z_k)}{q_\phi(z_k\mid x)}
\]
and
\[
\mathcal L_K(\phi)
=E\log\left(\frac1K\sum_{k=1}^Kw_k\right).
\]
Then
\[
\mathcal L_1\le\mathcal L_K\le\log p(x),
\]
and the sequence is nondecreasing in \(K\).
\end{theorem}

\begin{proof}\label{proof-3}
Jensen gives
\[
\mathcal L_K
\le\log E\left(\frac1K\sum_kw_k\right)
=\log p(x).
\]
For monotonicity, draw \(K+1\) weights and remove one uniformly at random. Conditional on all weights, the average of the resulting \(K\)-sample means equals the \((K+1)\)-sample mean. Concavity of log implies the log of the latter is at least the average log of the former. Take expectations.
\end{proof}

### Normalized-weight degeneracy

\begin{definition}\label{definition-normalized-weight-degeneracy}
Normalized importance weights are
\[
\widetilde w_k
=\frac{w_k}{\sum_{\ell=1}^Kw_\ell},
\]
with conditional effective sample size
\[
\operatorname{ESS}
=\frac1{\sum_k\widetilde w_k^2}.
\]
\end{definition}

As latent dimension grows, variance of log weights often grows, causing one \(\widetilde w_k\) to dominate unless \(K\) grows rapidly. The bound becomes tighter in principle while gradient signal for inference-network parameters can deteriorate. Doubly reparameterized gradients and wake-sleep variants target this signal-to-noise problem but do not remove proposal mismatch.

### Stein identity by integration by parts

\begin{theorem}\label{theorem-stein-identity-by-integration-by-parts}
Let \(\pi\) be a continuously differentiable density on \(\mathbb R^d\), and let
\(\phi:\mathbb R^d\to\mathbb R^d\) satisfy
\[
\pi(z)\phi(z)\to0
\]
at the boundary sufficiently fast. Then
\[
E_\pi\left[
\nabla\log\pi(Z)^\top\phi(Z)
+\nabla\cdot\phi(Z)
\right]=0.
\]
\end{theorem}

\begin{proof}\label{proof-4}
\[
\pi\nabla\log\pi^\top\phi
+\pi\nabla\cdot\phi
=\nabla\cdot(\pi\phi).
\]
Integrate over \(\mathbb R^d\). The divergence theorem and boundary condition make the boundary flux zero.
\end{proof}

### Derivative of KL under transport

\begin{theorem}\label{theorem-derivative-of-kl-under-transport}
Let
\[
T_\epsilon(z)=z+\epsilon\phi(z),
\qquad
Q_\epsilon=T_{\epsilon\#}Q.
\]
Under smoothness and integrability,
\[
\left.
\frac{\mathrm{d}}{\mathrm{d}\epsilon}
\operatorname{KL}(Q_\epsilon\|\Pi)
\right|_{\epsilon=0}
=-E_Q\{\mathcal A_\pi\phi(Z)\}.
\]
\end{theorem}

\begin{proof}\label{proof-5}
Change of variables gives
\[
\log q_\epsilon(T_\epsilon z)
=\log q(z)-\log\det(I+\epsilon\nabla\phi(z)).
\]
Differentiate at zero:
\[
\frac{\mathrm{d}}{\mathrm{d}\epsilon}
\log q_\epsilon(T_\epsilon z)
=-\nabla\cdot\phi(z).
\]
The target term differentiates to
\(-\nabla\log\pi(z)^\top\phi(z)\). Taking \(Q\)-expectation gives the formula.
\end{proof}

### Optimal RKHS transport direction

\begin{theorem}[SVGD direction]\label{theorem-svgd-direction}
Let \(\mathcal H^d\) be a vector-valued RKHS with scalar kernel \(k\). Among
\(\|\phi\|_{\mathcal H^d}\le1\), the direction maximizing
\[
E_Q\{\mathcal A_\pi\phi(Z)\}
\]
is proportional to
\[
\phi^\star(\cdot)
=E_{Z\sim Q}
\left[
k(Z,\cdot)\nabla\log\pi(Z)
+\nabla_Zk(Z,\cdot)
\right].
\]
\end{theorem}

\begin{proof}\label{proof-6}
Use the reproducing identities
\[
\phi(Z)=\langle\phi,k(Z,\cdot)\rangle_{\mathcal H^d},
\]
\[
\nabla\cdot\phi(Z)
=\langle\phi,\nabla_Zk(Z,\cdot)\rangle_{\mathcal H^d}.
\]
Thus the Stein expectation is the RKHS inner product
\(\langle\phi,\phi^\star\rangle\). Cauchy-Schwarz makes the normalized representer optimal.
\end{proof}

The first term attracts particles toward high target density; the kernel-gradient term repels nearby particles and preserves diversity. Bandwidth controls the balance: too small yields nearly independent local moves, while too large can make interactions nearly identical.

### Kernel Stein discrepancy

\begin{definition}\label{definition-kernel-stein-discrepancy}
The kernel Stein discrepancy is
\[
\operatorname{KSD}(Q,\Pi)
=\sup_{\|\phi\|_{\mathcal H^d}\le1}
E_Q\mathcal A_\pi\phi
=\|\phi^\star\|_{\mathcal H^d}.
\]
It has V-statistic form
\[
\operatorname{KSD}^2
=E_{Z,Z'\sim Q}k_\pi(Z,Z'),
\]
where \(k_\pi\) applies Stein operators to both kernel arguments.
\end{definition}

KSD requires the target score but not its normalizing constant. For suitable kernels and target tails, KSD convergence implies weak convergence; for other kernels, particles can escape to infinity while discrepancy tends to zero. The kernel-target conditions are part of the theorem.

### Normalizing flows

\begin{theorem}[change of variables]\label{theorem-change-of-variables}
If
\[
Z=T_\phi(\varepsilon)
\]
for a \(C^1\) diffeomorphism \(T_\phi\) and base density \(r\), then
\[
q_\phi(z)
=r\{T_\phi^{-1}(z)\}
\left|
\det\nabla T_\phi^{-1}(z)
\right|,
\]
or along a composition \(T_L\circ\cdots\circ T_1\),
\[
\log q_L(z_L)
=\log r(z_0)
-\sum_{\ell=1}^L
\log|\det\nabla T_\ell(z_{\ell-1})|.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-change-of-variables}
For a bounded test \(f\), substitute \(z=T_\phi(u)\) in \(\int f(T_\phi(u))r(u)\,\mathrm{d}u\). The volume multiplier is \(|\det DT_\phi^{-1}(z)|\), giving the stated density since the test is arbitrary. Apply the chain rule and determinant multiplicativity to the composition. Each inverse determinant is reciprocal to its forward counterpart at the corresponding point. Taking logs where the base density is positive gives the sum.
\end{proof}

Flows trade tractable Jacobians for representational flexibility. They can represent dependence and skewness but still struggle with disconnected modes unless architecture or base distribution supports them. Expressivity, gradient stability, and Jacobian cost must be evaluated together.

### Particle and flow diagnostics

Useful checks include normalized-weight ESS, held-out log score, KSD under multiple kernels, particle diversity, mode occupancy, reverse importance estimates, and comparison with short exact chains on reduced problems. A visually dispersed particle cloud can still have incorrect weights, while a low ELBO gap estimate can miss an omitted mode.

### A worked application {#worked-application}

A larger sample of importance weights cannot recover a region missed by the proposal. The argument requires proposal support wherever the target has positive mass.

\begin{workedexample}\label{worked-application-case}
With independent weights equally likely to be 1 or 3, one draw gives expected log weight \(\log(3)/2\). Two draws have mean 1, 2 or 3 with probabilities \(1/4,1/2,1/4\), giving \(\log(2)/2+\log(3)/4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How much of the log evidence gap remains after two draws?

\begin{hint}
The mean weight is two.
\end{hint}

\begin{solution}
Subtract from \(\log 2\) to obtain \(\log(4/3)/4\). This is half the one-draw gap for this example. There is no universal halving rule.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Burda, Grosse and Salakhutdinov (2016), *Importance Weighted Autoencoders*, Theorem 1. Trace the averaging step inside the logarithm.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
