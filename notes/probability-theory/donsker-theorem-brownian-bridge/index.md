---
layout: note-detail
breadcrumb_child_label_en: "42. Donsker theorem and Brownian bridge"
breadcrumb_child_label_fr: "42. Théorème de Donsker et pont brownien"
breadcrumb_child_label_zh: "42. 唐斯克定理与布朗桥"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/brownian-martingales/"
note_next_url: "/notes/probability-theory/multidimensional-brownian-motion/"
note_kind: chapter
note_chapter: 42
---
{% capture lesson %}

**Learning goal.** Prove process tightness by interpolation and convert an empirical-process limit into a test-statistic limit.
{: .note-learning-goal}

Donsker's invariance principle lifts the scalar central limit theorem to an entire path: after diffusive rescaling, a random walk converges to Brownian motion. Centering a path by its endpoint produces the Brownian bridge, the universal Gaussian limit of empirical distribution functions.

### Partial-sum processes

\begin{definition}\label{definition-partial-sum-processes}
Let \(X_i\) be i.i.d. with
\(\mathbb EX_i=0\) and \(\mathbb EX_i^2=1\), and put
\(S_k=\sum_{i=1}^kX_i\). The step process is
\[
W_n^0(t)=\frac{S_{\lfloor nt\rfloor}}{\sqrt n},
\qquad0\le t\le1,
\]
regarded as an element of \(D[0,1]\). Its polygonal interpolation is
\[
W_n(t)
=
\frac{S_{\lfloor nt\rfloor}}{\sqrt n}
+(nt-\lfloor nt\rfloor)
\frac{X_{\lfloor nt\rfloor+1}}{\sqrt n},
\]
an element of \(C[0,1]\).
\end{definition}

\begin{lemma}\label{lemma-partial-sum-processes}
Under the finite-variance assumption,
\[
\|W_n-W_n^0\|_\infty
\le\frac{\max_{1\le i\le n}|X_i|}{\sqrt n}
\to0
\quad\text{in probability}.
\]
\end{lemma}

\begin{proof}
The deterministic bound follows from interpolation. For \(\varepsilon>0\),
\[
P\!\left(\max_{i\le n}|X_i|>\varepsilon\sqrt n\right)
\le nP(|X_1|>\varepsilon\sqrt n).
\]
Finite second moment implies
\(x^2P(|X_1|>x)\to0\); setting \(x=\varepsilon\sqrt n\) makes the right side tend to zero.
\end{proof}

### Donsker's invariance principle

\begin{theorem}[Donsker]\label{theorem-donsker}
Under the assumptions above,
\[
W_n^0\Rightarrow B
\quad\text{in }D[0,1]\text{ with }J_1,
\]
and
\[
W_n\Rightarrow B
\quad\text{in }C[0,1]\text{ with the uniform topology}.
\]
\end{theorem}

\begin{proof}
**Finite-dimensional laws.** On fixed consecutive time intervals the step increments are sums over disjoint blocks, hence independent. A block of length \(m_n\) with \(m_n/n\to h>0\) has scaled law \(\sqrt{m_n/n}\,(S_{m_n}/\sqrt{m_n})\Rightarrow N(0,h)\) by the CLT. Products of transforms give joint convergence. Cumulative summation and the interpolation lemma give the Brownian finite-dimensional laws for both processes.

**Uniform tightness using only two moments.** First truncate at a fixed \(K\) and center the truncated variables. Their polygonal process has increments of the form \(n^{-1/2}\sum_i a_iY_i\), where \(a_i\in[0,1]\) are the fractions of grid intervals covered by \([s,t]\) and \(\sum a_i=n(t-s)\). Independence and centering leave only single fourth powers and paired terms in the fourth moment. It is therefore at most
\[
C_K n^{-2}(\sum_i a_i^2)^2\le C_K(t-s)^2.
\]
Chapter 30 gives uniform tightness since all paths start at zero. For the centered discarded parts the maximal absolute interpolated value is attained at a grid endpoint. Kolmogorov's maximal inequality bounds the probability of exceeding \(\epsilon\) by \(E[X_1^2 1_{\{|X_1|>K\}}]/\epsilon^2\), uniformly in \(n\). This tends to zero by integrability. The full modulus is bounded by the truncated modulus plus twice the discarded supremum. First choose \(K\) to control that supremum, then shrink the mesh for the truncated paths. This proves tightness by the modulus criterion. Every subsequential limit is identified by rational-time evaluations on continuous paths, proving convergence of the polygons. The uniform distance bounds the \(J_1\) distance by taking the identity time change. Apply the interpolation lemma once more to obtain the step-process result.
\end{proof}

### Continuous functionals of random walks

\begin{corollary}\label{corollary-continuous-functionals-of-random-walks}
\[
\frac1{\sqrt n}\max_{0\le k\le n}S_k
\Rightarrow\sup_{0\le t\le1}B_t
\stackrel d=|N(0,1)|,
\]
and
\[
\frac1{n^{3/2}}\sum_{k=1}^nS_k
\Rightarrow\int_0^1B_t\,\mathrm{d} t
\sim N(0,1/3).
\]
\end{corollary}

\begin{proof}
The supremum and integration maps are continuous on
\(C[0,1]\), so the continuous mapping theorem applies. The reflection principle gives the maximum law. The integral is Gaussian and
\[
\operatorname{Var}\!\left(\int_0^1B_t\,\mathrm{d} t\right)
=
\int_0^1\int_0^1(s\wedge t)\,\mathrm{d} s\,\mathrm{d} t
=\frac13.
\]
\end{proof}

### The Brownian bridge

\begin{definition}\label{definition-the-brownian-bridge}
The standard Brownian bridge is
\[
\mathbb B_t=B_t-tB_1,\qquad0\le t\le1.
\]
It is centered Gaussian, satisfies
\(\mathbb B_0=\mathbb B_1=0\), and has covariance
\[
\mathbb E[\mathbb B_s\mathbb B_t]
=s\wedge t-st.
\]
\end{definition}

\begin{proof}
Linear transformations preserve Gaussianity. Expanding covariance gives
\[
s\wedge t-t\,s-s\,t+st=s\wedge t-st.
\]
\end{proof}

\begin{proposition}\label{proposition-the-brownian-bridge}
The process
\(\mathbb B\) is independent of \(B_1\), and its law is the regular conditional law of Brownian motion given \(B_1=0\).
\end{proposition}

\begin{proof}
For every \(t\),
\[
\operatorname{Cov}(\mathbb B_t,B_1)
=t-t=0.
\]
Every finite bridge vector is jointly Gaussian with \(B_1\), so zero covariance implies independence. The Gaussian conditioning formula gives
\[
\mathbb E[B_t\mid B_1=x]=tx,
\]
and conditional covariance \(s\wedge t-st\). Setting \(x=0\) identifies the bridge.
\end{proof}

### Empirical distribution functions

\begin{theorem}[empirical Donsker theorem]\label{theorem-empirical-donsker-theorem}
If \(U_i\) are i.i.d. uniform on \([0,1]\) and
\[
F_n(t)=\frac1n\sum_{i=1}^n1_{\{U_i\le t\}},
\]
then
\[
\alpha_n(t)=\sqrt n\{F_n(t)-t\}
\Rightarrow\mathbb B_t
\quad\text{in }\ell^\infty[0,1].
\]
\end{theorem}

\begin{proof}
Interpret uniform convergence in law in the outer-expectation sense of the empirical-process notes. We construct measurable continuous approximations. For fixed times the multivariate CLT for the bounded indicator vectors has covariance \(s\wedge t-st\), since the product indicator selects the smaller threshold. This identifies the bridge coordinates.

Interpolate \(\alpha_n\) linearly on the deterministic mesh \(1/n\), calling the result \(Y_n\). At grid endpoints separated by \(h\ge1/n\), the increment is a centered binomial count divided by \(\sqrt n\). Each centered Bernoulli summand has fourth and second moments at most \(h\). Expanding the fourth power and keeping only single or paired indices gives
\[
E|\Delta Y_n|^4\le h/n+3h^2\le4h^2.
\]
Within one cell an increment of length \(u\le1/n\) has fourth moment at most \((nu)^4\,4/n^2\le4u^2\). Split arbitrary intervals into at most two end fragments and a grid interval. The inequality \(|a+b+c|^4\le27(|a|^4+|b|^4+|c|^4)\) gives a uniform constant times squared length. Chapter 30 gives tightness.

The linear centering cancels in the interpolation difference. Monotonicity of the cdf bounds the uniform error by the largest cell count divided by \(\sqrt n\), almost surely. Each count has mean one and centered fourth moment at most four by the grid bound. Thus the probability of error above \(\epsilon\) is at most \(4n/(\epsilon\sqrt n-1)^4\) for large \(n\), tending to zero. The interpolants therefore have the same finite-dimensional limits, so tightness gives convergence in continuous paths. Vanishing uniform error transfers the limit by the bounded Lipschitz test inequality, also for outer expectations.
\end{proof}

\begin{corollary}\label{corollary-empirical-distribution-functions}
For an i.i.d. sample with continuous cdf \(F\) and empirical cdf \(F_n\), the Kolmogorov-Smirnov and Cramer-von Mises statistics satisfy
\[
\sqrt n\|F_n-F\|_\infty
\Rightarrow\sup_{0\le t\le1}|\mathbb B_t|,
\]
\[
n\int(F_n-F)^2\,\mathrm{d}F
\Rightarrow\int_0^1\mathbb B_t^2\,\mathrm{d} t.
\]
\end{corollary}

\begin{proof}
Generate observations by the generalized inverse of \(F\) applied to independent uniforms. The event that the generated value is at most \(x\) is the event \(U_i\le F(x)\) almost surely, simultaneously in \(x\). Hence the scaled empirical error is the uniform process composed with \(F\). Continuity ensures the range contains \((0,1)\) and \(F(X)\) is uniform. The supremum and integral thus reduce to those for uniforms. The first functional is Lipschitz. The second satisfies \(|\int f^2-\int g^2|\le\|f-g\|_\infty(\|f\|_\infty+\|g\|_\infty)\) on the unit interval. Continuous mapping gives both claims.
\end{proof}

The scalar class of half-lines is the first Donsker class. Uniform central limit theorems over general function classes are developed in the <a href="{{ '/notes/empirical-processes/donsker-and-gaussian-limits/' | relative_url }}">empirical-process note</a>.

\begin{workedexample}[The bridge at one half]\label{application-42}
At \(t=1/2\), \(B_t-tB_1\) is centered Gaussian with variance \(t-t^2=1/4\). This agrees with the variance of a scaled centered count of uniforms in the lower half.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-42}
Compute the mean integrated squared bridge.

\begin{hint}
The integrand is nonnegative.
\end{hint}

\begin{solution}
Tonelli gives \(E\int_0^1\mathbb B_t^2\,\mathrm{d}t=\int_0^1(t-t^2)\,\mathrm{d}t=1/2-1/3=1/6\). No exchange of a weak limit and an expectation is needed.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 2.
- Billingsley, Convergence of Probability Measures, 2nd ed., §§8 and 14, for invariance principles.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
