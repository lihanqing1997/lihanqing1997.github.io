---
layout: note-detail
breadcrumb_child_label_en: "54. Local time and Tanaka formula"
breadcrumb_child_label_fr: "54. Temps local et formule de Tanaka"
breadcrumb_child_label_zh: "54. 局部时与田中公式"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/stochastic-differential-equations/"
note_next_url: "/notes/probability-theory/white-noise-stochastic-heat-equation/"
note_kind: chapter
note_chapter: 54
---
{% capture lesson %}

**Learning goal.** Recover local time by occupation averages and keep the level-set contribution consistent in Tanaka’s formula.
{: .note-learning-goal}

Local time resolves an apparent paradox: Brownian motion spends zero Lebesgue time at any single level, yet its repeated visits have a nontrivial density in space. Tanaka's formula is Ito's formula for a convex function with a kink; the missing second derivative is a point mass, and its integral is local time.

### Occupation measures

\begin{definition}\label{definition-occupation-measures}
The occupation measure of Brownian motion up to time \(t\) is
\[
\mu_t(A)=\int_0^t1_{\{B_s\in A\}}\,\mathrm{d} s.
\]
A local time is a density \(a\mapsto L_t^a\) satisfying
\[
\mu_t(A)=\int_AL_t^a\,\mathrm{d} a,
\]
or equivalently
\[
\int_0^tf(B_s)\,\mathrm{d} s
=
\int_{\mathbb R}f(a)L_t^a\,\mathrm{d} a
\]
for every nonnegative measurable \(f\).
\end{definition}

\begin{theorem}\label{theorem-occupation-measures}
Brownian motion has a version of local time jointly continuous in
\((t,a)\). For every \(a\),
\[
L_t^a
=
\lim_{\varepsilon\downarrow0}
\frac1{2\varepsilon}
\int_0^t1_{\{|B_s-a|<\varepsilon\}}\,\mathrm{d} s
\]
in \(L^2\), and along suitable subsequences almost surely.
\end{theorem}
{: data-result-status="external"}

\begin{proof}[Proof of the approximation given existence and continuity.]
We use the Brownian local-time existence and joint continuity theorem (Revuz and Yor, *Continuous Martingales and Brownian Motion*, Chapter VI, §1). This deeper regularity result supplies a jointly continuous density of the occupation measure of standard one-dimensional Brownian motion. We verify the claimed mode of approximation, which does not follow from pathwise continuity alone.

Write \(D_\epsilon\) for the displayed average and \(k_\epsilon(x)=1_{\{|x-a|<\epsilon\}}/(2\epsilon)\). The occupation identity gives \(D_\epsilon=\int k_\epsilon(x)L_t^x\,\mathrm{d}x\), tending almost surely to \(L_t^a\) by continuity. To check mean square, expand \(E[D_\epsilon D_\delta]\) by Tonelli. On \(0<r<s<t\) the expected product is
\[
\iint k_\epsilon(x)k_\delta(y)p_r(x)p_{s-r}(y-x)\,\mathrm{d}x\,\mathrm{d}y.
\]
Independence of Brownian increments supplies this joint density. As both radii vanish the expression tends to \(p_r(a)p_{s-r}(0)\) by continuity. It is bounded by \(1/(2\pi\sqrt{r(s-r)})\), integrable since substitution \(r=su\) gives inner integral \(\int_0^1[u(1-u)]^{-1/2}\mathrm{d}u=\pi\). The other time triangle interchanges the radii and has the same limit. The diagonal is null. Dominated convergence gives a common finite limit for both second moments and the cross moment. Hence \(E(D_\epsilon-D_\delta)^2\to0\). Completeness gives an \(L^2\) limit which must equal the pathwise limit.
\end{proof}

### Occupation density for semimartingales

\begin{theorem}\label{theorem-occupation-density-for-semimartingales}
If \(X\) is a real continuous semimartingale, for nonnegative Borel \(f\) there is symmetric local time \(L_t^a(X)\) such that
\[
\int_0^tf(X_s)\,\mathrm{d}[X]_s
=
\int_{\mathbb R}f(a)L_t^a(X)\,\mathrm{d} a.
\]
Brownian motion is the special case \([B]_s=s\).
\end{theorem}
{: data-result-status="external"}

\begin{proof}[Derivation from the right local time theorem.]
The occupation density theorem for real continuous semimartingales (Revuz and Yor, Chapter VI, §1) supplies a right local time, continuous in time and càdlàg in level, whose integral against any nonnegative Borel test gives the occupation measure for the bracket clock. This general existence theorem is the external input here. Its bracket is that of the continuous local martingale part, equal to \([X]\) by Chapter 46. Define symmetric local time as the average of right and left spatial values. For fixed \(t\) the level function has only countably many discontinuities on the line, so replacing it by this average leaves every Lebesgue integral unchanged. For Brownian motion the bracket is ordinary time and the two versions agree by spatial continuity.
\end{proof}

Local time is therefore density with respect to the clock that measures martingale roughness, not necessarily ordinary elapsed time.

### Tanaka's formula

\begin{theorem}[Tanaka]\label{theorem-tanaka}
For a continuous semimartingale \(X\), with
\(\operatorname{sgn}(0)=0\),
\[
|X_t-a|
=
|X_0-a|
+\int_0^t\operatorname{sgn}(X_s-a)\,\mathrm{d}X_s
+L_t^a(X).
\]
Equivalently,
\[
(X_t-a)^+
=
(X_0-a)^+
+\int_0^t\left(1_{\{X_s>a\}}+\tfrac12 1_{\{X_s=a\}}\right)\,\mathrm{d}X_s
+\frac12L_t^a(X).
\]
\end{theorem}

\begin{proof}
Convolve \(|x-a|\) with a smooth symmetric probability density \(\rho_\epsilon\) supported on \([-\epsilon,\epsilon]\). The resulting \(f_\epsilon\) is within \(\epsilon\) of the absolute value. Its derivative has modulus at most one and tends pointwise to the sign with value zero at the origin by symmetry. Its second derivative is \(2\rho_\epsilon(x-a)\). Itô's formula gives
\[
f_\epsilon(X_t)-f_\epsilon(X_0)=
\int_0^t f_\epsilon'(X_s)\,\mathrm{d}X_s+
\int_0^t\rho_\epsilon(X_s-a)\,\mathrm{d}[X]_s.
\]
Stop to bound the bracket and the variation of the drift. Dominated convergence against drift variation gives convergence of the drift integral. The squared derivative difference is bounded by four and tends to zero, so dominated convergence against the stopped expected bracket measure and the isometry give convergence of the martingale integral. Remove stopping by increasing the bounds. By the occupation identity the last term averages the right local time over levels near \(a\). Each half of the kernel has mass one half, so the one-sided limits give exactly the symmetric average. This proves the identity at fixed times, then simultaneously by the continuous version defined by the difference of the other terms.

Finally \(x^+=(|x|+x)/2\) and \((1+\operatorname{sgn}x)/2=1_{\{x>0\}}+1_{\{x=0\}}/2\). The equality term cannot generally be dropped for a finite-variation component charging the level. For Brownian motion its integral vanishes by isometry since \(E\int_0^t1_{\{B_s=a\}}\,\mathrm{d}s=0\) by the Gaussian densities.
\end{proof}

### Support and increase of local time

\begin{proposition}\label{proposition-support-and-increase-of-local-time}
For fixed \(a\),
\(t\mapsto L_t^a(X)\) is continuous and increasing, and
\[
\int_0^t1_{\{X_s\ne a\}}\,\mathrm{d}L_s^a(X)=0.
\]
Thus local time increases only while the process is at level \(a\).
\end{proposition}

\begin{proof}
Continuity follows from the absolute-value identity and continuity of stochastic integrals against continuous semimartingales. At rational endpoints the mollified occupation integrals above are increasing in time and converge to the local time. Intersect over these countably many endpoints and extend the ordering by continuity. On a rational closed interval staying away from level \(a\), the path has positive minimum distance from \(a\). For all smaller kernel radii the occupation increment is zero. Pass to the limit on that interval. These intervals cover the open set where the path differs from \(a\), up to endpoints which carry no atoms by continuity. This proves the support claim.
\end{proof}

### Reflection and Levy's identity

\begin{theorem}[Levy identity]\label{theorem-levy-identity}
For standard Brownian motion and
\(S_t=\sup_{s\le t}B_s\),
\[
(S_t-B_t,S_t)_{t\ge0}
\stackrel d=
(|B_t|,L_t^0)_{t\ge0}.
\]
\end{theorem}

\begin{proof}
Put \(W_t=-\int_0^t\operatorname{sgn}(B_s)\,\mathrm{d}B_s\). Its bracket equals \(t\) since Brownian motion spends zero Lebesgue time at zero by the density argument above. Lévy's characterization makes \(W\) Brownian. By Tanaka, \(|B|=L^0-W\). Since \(L^0\) is nondecreasing and the difference nonnegative, \(L_t^0\ge\sup_{s\le t}W_s\). Conversely the increase measure of \(L^0\) is supported on equality times \(L^0=W\). If \(L^0\) exceeded the running maximum through \(t\), it would have to increase above that fixed maximum somewhere before \(t\), impossible by the support property and continuity. Thus \(L_t^0=\sup_{s\le t}W_s\). Applying the same running-maximum map to two Brownian motions gives the asserted joint law.
\end{proof}

\begin{corollary}\label{corollary-reflection-and-levy-s-identity}
\[
L_t^0\stackrel d=S_t\stackrel d=|B_t|.
\]
Local time at zero therefore has the half-normal distribution at each fixed time, although it is defined through infinitely many microscopic visits.
\end{corollary}

\begin{proof}
Project the preceding identity onto its second coordinate at time \(t\). Chapter 39 gives \(P(S_t\ge a)=2P(B_t\ge a)=P(|B_t|\ge a)\) for \(a>0\) by reflection and symmetry. Nonnegativity identifies the entire law.
\end{proof}

\begin{workedexample}[Expected time density at zero]\label{application-54}
For standard Brownian motion \(L_t^0\) has the law of \(\sqrt t\,|Z|\) with \(Z\) standard normal. Integrating the positive half of the normal density gives \(EL_t^0=\sqrt{2t/\pi}\), although time spent exactly at zero is almost surely zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-54}
Use the absolute-value identity to find the expected local time at a fixed level \(a\) in terms of the terminal displacement.

\begin{hint}
Check the integrability of the sign integral.
\end{hint}

\begin{solution}
The integrand has absolute value at most one, so its expected squared integral is at most \(t\). The integral is therefore a true centered martingale. Taking expectations with \(B_0=0\) gives \(EL_t^a=E|B_t-a|-|a|\). At zero this recovers the half-normal mean.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 3.
- Revuz and Yor, Continuous Martingales and Brownian Motion, Chapter VI, for local times.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
