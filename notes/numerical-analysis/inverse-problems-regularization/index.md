---
layout: note-detail
breadcrumb_child_label_en: "29. Inverse problems and regularization"
breadcrumb_child_label_fr: "29. Problèmes inverses et régularisation"
breadcrumb_child_label_zh: "29. 反问题与正则化"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/spectral-methods/"
note_next_url: "/notes/numerical-analysis/numerical-analysis-and-statistics/"
note_kind: chapter
note_chapter: 29
---
{% capture lesson %}

**Learning goal.** Evaluate regularization on one singular direction.
{: .note-learning-goal}

Inverse problems try to recover causes from observed effects. They are often ill posed, so numerical analysis must include regularization from the start.

### Ill-posed inverse problem

\begin{definition}\label{definition-ill-posed-inverse-problem}
An inverse problem is ill posed when existence, uniqueness, or continuous dependence on data fails. Compact forward operators often have singular values tending to zero, which amplifies noise in inverse reconstruction.
\end{definition}

### Tikhonov regularization

\begin{definition}\label{definition-tikhonov-regularization}
Tikhonov regularization replaces \(Ax\approx b\) by minimizing \(\|Ax-b\|^2+\lambda\|Lx\|^2\). The parameter \(\lambda\) balances data fit against smoothness, size, or another structural penalty.
\end{definition}

### Spectral filtering

\begin{proposition}\label{proposition-spectral-filtering}
In the SVD basis, regularization multiplies each noisy inverse coefficient by a filter factor. Truncated SVD discards small singular values; Tikhonov shrinks them continuously.
\end{proposition}

\begin{proof}\label{proof-of-proposition-spectral-filtering}
Write \(A v_j=\sigma_j u_j\). In these coordinates the positive-mode inverse divides \(\langle y,u_j\rangle\) by \(\sigma_j\). A threshold retains only modes above it. Minimizing \(\|Ax-y\|^2+\lambda\|x\|^2\) separately gives \(x_j=\sigma_j\langle y,u_j\rangle/(\sigma_j^2+\lambda)\). Relative to the raw inverse this multiplies by \(\sigma_j^2/(\sigma_j^2+\lambda)\), with zero output in the kernel.
\end{proof}

### Bias-variance tradeoff

\begin{theorem}\label{theorem-bias-variance-tradeoff}
Regularization introduces bias to control noise amplification. Under source conditions and noise bounds, an appropriate choice of \(\lambda\) yields convergence rates determined by smoothness and singular-value decay.
\end{theorem}

\begin{proof}\label{proof-of-theorem-bias-variance-tradeoff}
Take noisy data \(y=Ax+\eta\) with \(\|\eta\|\le\delta\) and \(x=(A^*A)^\nu w\), \(\|w\|\le M\), \(0<\nu\le1\). In the singular basis the Tikhonov bias multiplier on \(w\) is \(\lambda t^\nu/(t+\lambda)\) at \(t=\sigma^2\). It is at most \(\lambda^\nu\) since \(s^\nu\le1+s\). The noise multiplier \(\sqrt t/(t+\lambda)\) is at most \(1/(2\sqrt\lambda)\) by arithmetic-geometric mean. Thus total error is at most \(M\lambda^\nu+\delta/(2\sqrt\lambda)\). For fixed \(M\) choose \(\lambda=\delta^{2/(2\nu+1)}\) to get rate \(\delta^{2\nu/(2\nu+1)}\). A variance calculation with random noise would instead involve sums over the singular spectrum.
\end{proof}

### Statistical link

\begin{remark}\label{remark-statistical-link}
Many inverse problems are also statistical estimation problems. Numerical regularization, Bayesian priors, penalized likelihood, and minimax rates often describe the same stabilization phenomenon in different languages.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Compact operators and ill-posedness

Let \(K:X\to Y\) be compact between Hilbert spaces, with singular system
\[
Kv_j=\sigma_ju_j,\qquad
K^*u_j=\sigma_jv_j,\qquad
\sigma_j\downarrow0.
\]
The formal inverse
\[
x=\sum_j\frac{\langle y,u_j\rangle}{\sigma_j}v_j
\]
amplifies high-index noise. The range of an infinite-rank compact operator is
not closed, so inversion is discontinuous.

### The regularized solution and its spectral filter {#tikhonov-regularization-1}

\begin{theorem}\label{theorem-tikhonov-regularization}
The minimizer of
\[
\|Kx-y^\delta\|^2+\alpha\|x\|^2
\]
is
\[
x_\alpha^\delta
=(K^*K+\alpha I)^{-1}K^*y^\delta
=\sum_j
\frac{\sigma_j}{\sigma_j^2+\alpha}
\langle y^\delta,u_j\rangle v_j.
\]
\end{theorem}

\begin{proof}\label{proof-1}
The strictly convex objective has
normal equation
\((K^*K+\alpha I)x=K^*y^\delta\). Expanding in the singular basis gives the
filter factors.
\end{proof}

The factor
\(\sigma/(\sigma^2+\alpha)\) behaves like \(1/\sigma\) for well-resolved modes
and suppresses modes with \(\sigma^2\ll\alpha\).

### Bias--noise balance

If \(\|y^\delta-y\|\le\delta\), then
\[
\|x_\alpha^\delta-x^\dagger\|
\le
\underbrace{\|x_\alpha-x^\dagger\|}_{\text{regularization bias}}
+
\underbrace{\frac{\delta}{2\sqrt\alpha}}_{\text{noise amplification}}.
\]
The noise bound follows from
\(\sup_{\sigma\ge0}\sigma/(\sigma^2+\alpha)=1/(2\sqrt\alpha)\).
Convergence requires \(\alpha\downarrow0\) and
\(\delta/\sqrt\alpha\to0\).

### Source conditions and rates

If
\[
x^\dagger=(K^*K)^\nu w,
\]
then the bias is controlled by a power of \(\alpha\). Balancing it with the
noise term yields an algebraic convergence rate determined by smoothness
\(\nu\). These source conditions link recoverability to alignment with
singular vectors, not merely ordinary differentiability.

### Parameter choice

The discrepancy principle chooses \(\alpha\) so
\[
\|Kx_\alpha^\delta-y^\delta\|\approx\tau\delta,\qquad\tau>1.
\]
Cross-validation, generalized cross-validation, L-curves, and empirical Bayes
are alternatives with different assumptions. A regularized solution without a
parameter-selection rule is not a complete numerical procedure.

### Iterative regularization

Landweber iteration
\[
x_{k+1}=x_k+\omega K^*(y^\delta-Kx_k),
\qquad 0<\omega<2/\|K\|^2,
\]
acts as a spectral filter whose effective cutoff moves outward with \(k\).
Early stopping is the regularization parameter. Iterating to full convergence
fits noise and recovers the unstable least-squares inverse.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For singular value 0.1, unregularized inversion amplifies by ten. With Tikhonov penalty 0.01 the gain is \(0.1/(0.01+0.01)=5\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What fraction of noiseless signal survives?

\begin{hint}
Include the forward singular value.
\end{hint}

\begin{solution}
The forward map multiplies by 0.1 and the inverse filter by five. Their product is 0.5, so half the signal remains.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hansen, *Discrete Inverse Problems*, discussion of Tikhonov regularization and filter factors.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
