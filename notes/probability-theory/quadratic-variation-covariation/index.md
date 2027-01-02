---
layout: note-detail
breadcrumb_child_label_en: "46. Quadratic variation and covariation"
breadcrumb_child_label_fr: "46. Variation quadratique et covariation"
breadcrumb_child_label_zh: "46. 二次变差与协变差"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/continuous-time-martingales-local-martingales/"
note_next_url: "/notes/probability-theory/semimartingales/"
note_kind: chapter
note_chapter: 46
---
{% capture lesson %}

**Learning goal.** Construct quadratic variation from partition sums and distinguish realized from predictable jumps.
{: .note-learning-goal}

Quadratic variation is the second-order path statistic that survives when partition mesh vanishes. Continuous finite-variation motion contributes none; continuous local-martingale noise contributes all of it; jumps contribute their squared sizes. Covariation records common rough motion and drives the product and chain rules.

### Partition limits

\begin{definition}\label{definition-partition-limits}
For a partition
\(\pi=\{0=t_0<\cdots<t_m=t\}\), put
\[
Q_\pi(X)_t=\sum_{i=0}^{m-1}
(X_{t_{i+1}}-X_{t_i})^2.
\]
A cadlag process has quadratic variation \([X]\) if, along every deterministic partition sequence with mesh tending to zero,
\(Q_\pi(X)\to[X]\) uniformly on compact time intervals in probability.
\end{definition}

\begin{proposition}[finite variation]\label{proposition-finite-variation}
If \(A\) is continuous and has finite variation on compact intervals, then
\[
[A]_t=0.
\]
If \(A\) is cadlag of finite variation, then
\[
[A]_t=\sum_{0<s\le t}(\Delta A_s)^2.
\]
\end{proposition}

\begin{proof}
For continuous \(A\),
\[
\sum_i(\Delta A_i)^2
\le
\max_i|\Delta A_i|
\sum_i|\Delta A_i|.
\]
Uniform continuity makes the maximum tend to zero, while the second factor is bounded by total variation. For cadlag \(A\), isolate the finitely many jumps larger than \(\varepsilon\); the continuous and small-jump remainder is controlled by the same inequality. Let \(\varepsilon\downarrow0\).
\end{proof}

### Brownian and local-martingale variation

\begin{theorem}\label{theorem-brownian-and-local-martingale-variation}
For Brownian motion,
\[
[B]_t=t.
\]
More generally, every continuous local martingale \(M\) with \(E M_0^2<\infty\) has a unique continuous increasing adapted process \([M]\), starting at zero, such that
\[
M_t^2-[M]_t
\]
is a local martingale.
\end{theorem}

\begin{proof}
For Brownian motion and a deterministic partition,
\[
\mathbb EQ_\pi(B)_t=t,\qquad
\operatorname{Var}(Q_\pi(B)_t)
=2\sum_i(t_{i+1}-t_i)^2
\le2t|\pi|\to0.
\]
Thus \(Q_\pi(B)_t\to t\) in \(L^2\). At grid points the centered partial sums form a martingale, so Doob's squared maximal bound is at most four times the last variance. Between grid points the additional error is bounded by the squared path modulus plus the mesh, tending to zero by continuity. This gives uniform convergence on compact intervals in probability (ucp).

**General continuous martingale.** Subtract the initial value and first stop at absolute height \(K\), obtaining a bounded martingale \(M\) starting at zero. For a deterministic partition let \(I^\pi\) sum left endpoint values times increments, including the last partial increment. This is a continuous martingale. On a common refinement the difference of two sums has predictable coefficients given by the differences of the two left samples. Stop at the first time either current displacement from its most recent grid value reaches \(\epsilon\) (check each closed grid interval before resetting). Before stopping each coefficient has modulus at most \(2\epsilon\). By orthogonality of stopped increments and Doob,
\[
E\sup_{t\le T}|(I^\pi-I^\rho)_{t\wedge\tau}|^2
\le16\epsilon^2 E M_{T\wedge\tau}^2\le16\epsilon^2K^2.
\]
For fixed \(\epsilon\), uniform continuity makes the probability of stopping before \(T\) vanish as both meshes shrink. Markov's inequality and then \(\epsilon\downarrow0\) show the sums are Cauchy in probability in the uniform norm. A subsequence with summable probabilities of successive errors exceeding \(2^{-j}\) converges uniformly almost surely. The Cauchy bound makes its continuous adapted limit \(I\) independent of the sequence. Orthogonality also gives \(E|I_T^\pi|^2\le K^4\). Uniform integrability at each fixed time therefore passes the martingale identity to the limit.

The telescoping identity \(Q_\pi=M^2-2I^\pi\) gives a continuous limit. Dropping the last partial square changes the uniform norm by at most the squared path modulus, leaving increasing step functions. Thus the limit is increasing and \(M^2-[M]=2I\) is a martingale. Stopped partition sums equal the original sums evaluated at stopped times. The limits therefore agree before the smaller stopping time, so increasing \(K\) patches them into a local result. Adding back a square-integrable initial value changes the square by a constant and a local martingale after localization, without changing increments.

For uniqueness the difference of two candidates is a continuous finite-variation local martingale starting at zero. Stop to bound both its variation and its absolute value. Its expected squared terminal value equals the expected sum of squared partition increments by orthogonality. Those sums vanish by continuity and bounded variation, with a deterministic bound after stopping. Dominated convergence forces zero at every fixed time, then simultaneously by continuity. Remove the stops.
\end{proof}

\begin{definition}\label{definition-brownian-and-local-martingale-variation}
For a locally square-integrable martingale \(M\), its predictable bracket
\(\langle M\rangle\) is the unique predictable increasing process starting at zero such that
\[
M^2-\langle M\rangle
\]
is a local martingale. For continuous local martingales, \([M]\) is continuous and adapted, hence predictable, so
\[
[M]=\langle M\rangle.
\]
With jumps, optional quadratic variation and predictable bracket generally differ.
\end{definition}

### Semimartingale quadratic variation

\begin{theorem}\label{theorem-semimartingale-quadratic-variation}
If
\(X=X_0+M+A\) is a continuous semimartingale, with \(M\) a continuous local martingale and \(A\) continuous finite variation, then
\[
[X]=[M],\qquad [X,A]=0.
\]
\end{theorem}

\begin{proof}
Expanding partition sums gives
\[
Q_\pi(X)=Q_\pi(M)+2\sum_i\Delta M_i\Delta A_i+Q_\pi(A).
\]
The last term tends to zero. Cauchy-Schwarz gives
\[
\left|\sum_i\Delta M_i\Delta A_i\right|
\le Q_\pi(M)^{1/2}Q_\pi(A)^{1/2}\to0
\]
in probability because \(Q_\pi(M)\) is tight and
\(Q_\pi(A)\to0\).
\end{proof}

### Covariation and polarization

\begin{definition}\label{definition-covariation-and-polarization}
For semimartingales \(X,Y\),
\[
[X,Y]_t
=
\frac14\{[X+Y]_t-[X-Y]_t\}.
\]
Equivalently,
\[
[X,Y]_t
=\operatorname*{ucp-lim}_{|\pi|\to0}
\sum_i\Delta X_i\Delta Y_i.
\]
\end{definition}

\begin{proposition}\label{proposition-covariation-and-polarization}
Covariation is symmetric and bilinear, and
\[
\Delta[X,Y]_t=\Delta X_t\Delta Y_t.
\]
For independent Brownian coordinates,
\[
[B^i,B^j]_t=\delta_{ij}t.
\]
\end{proposition}

\begin{proof}
Polarization and elementary algebra give bilinearity. A single jump contributes the product of the two jump sizes. For independent Brownian coordinates, cross-increment sums have mean zero and variance
\[
\sum_i(\Delta t_i)^2\to0,
\]
while the diagonal case is Brownian quadratic variation.
\end{proof}

### Integration by parts

\begin{theorem}[product formula]\label{theorem-product-formula}
For cadlag semimartingales,
\[
X_tY_t
=
X_0Y_0
+\int_0^tX_{s-}\,\mathrm{d}Y_s
+\int_0^tY_{s-}\,\mathrm{d}X_s
+[X,Y]_t.
\]
\end{theorem}

\begin{proof}
On each partition interval,
\[
\Delta(XY)=X_{\mathrm{left}}\Delta Y
+Y_{\mathrm{left}}\Delta X+\Delta X\Delta Y.
\]
Sum the exact identity. The first two sums converge to the stochastic integrals and the last to covariation.
\end{proof}

The mnemonic
\(\mathrm{d}B_t\,\mathrm{d}B_t=\mathrm{d}t\),
\(\mathrm{d}t\,\mathrm{d}B_t=0\), and
\((\mathrm{d}t)^2=0\) is shorthand for these partition limits, not an algebra of ordinary infinitesimals.

\begin{workedexample}[A compensated count]\label{application-46}
For \(M_t=N_t-\lambda t\) with Poisson count \(N\), the linear term contributes no squared variation. Unit jumps give \([M]_t=N_t\). Since \(N_t-\lambda t\) is a martingale, replacing \(N_t\) by \(\lambda t\) in \(M_t^2-N_t\) preserves the martingale property, giving the predictable bracket.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-46}
Find the covariation of \(B_t\) and \(2B_t+t\).

\begin{hint}
Split the partition products into two sums.
\end{hint}

\begin{solution}
Twice the squared Brownian increment sum tends to \(2t\). The absolute cross sum with time is bounded by the largest absolute Brownian increment times \(t\), which vanishes by continuity. The answer is \(2t\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 3.
- Revuz and Yor, Continuous Martingales and Brownian Motion, Chapter IV, for brackets.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
