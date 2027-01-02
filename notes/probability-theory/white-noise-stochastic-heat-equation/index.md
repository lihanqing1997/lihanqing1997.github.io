---
layout: note-detail
breadcrumb_child_label_en: "55. White noise and stochastic heat equation"
breadcrumb_child_label_fr: "55. Bruit blanc et équation de la chaleur stochastique"
breadcrumb_child_label_zh: "55. 白噪声与随机热方程"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/local-time-tanaka-formula/"
note_kind: chapter
note_chapter: 55
---
{% capture lesson %}

**Learning goal.** Construct the white-noise integral, test when heat smoothing yields finite variance and derive space-time regularity.
{: .note-learning-goal}

Space-time white noise is too irregular to be evaluated pointwise: it is a Gaussian random distribution indexed by square-integrable test functions. The stochastic heat equation becomes meaningful after the heat semigroup smooths this noise. Whether the smoothing is sufficient is an explicit integrability question, and for spatially white noise it singles out one spatial dimension for function-valued random-field solutions.

### White noise as an isonormal process

\begin{definition}\label{definition-white-noise-as-an-isonormal-process}
Let
\[
H=L^2(\mathbb R_+\times\mathbb R^d).
\]
Space-time white noise is an isonormal Gaussian process
\[
W=\{W(\phi):\phi\in H\}
\]
such that \(W(\phi)\) is centered Gaussian and
\[
\mathbb E[W(\phi)W(\psi)]
=
\langle\phi,\psi\rangle_H
=
\int_0^\infty\int_{\mathbb R^d}
\phi(t,x)\psi(t,x)\,\mathrm{d} x\,\mathrm{d} t.
\]
\end{definition}

\begin{proposition}\label{proposition-white-noise-as-an-isonormal-process}
If
\(A_1,\ldots,A_n\) are pairwise disjoint measurable space-time sets of finite Lebesgue measure, then
\[
W(A_j):=W(1_{A_j})
\]
are independent and
\(W(A_j)\sim N(0,|A_j|)\).
\end{proposition}

\begin{proof}
The vector is jointly Gaussian, and
\[
\operatorname{Cov}(W(A_i),W(A_j))
=|A_i\cap A_j|=0
\]
for \(i\ne j\). Orthogonality implies independence for Gaussian vectors.
\end{proof}

The formal symbol \(\dot W(t,x)\) denotes the distributional derivative of this random measure. Point evaluation is unavailable in this \(L^2\) construction. For a cell \(A\) of positive volume the average \(W(A)/|A|\) has variance \(1/|A|\), which diverges as the cell shrinks. In particular these averages cannot converge in mean square to a finite-variance point value.

### Walsh stochastic integration

\begin{theorem}[Walsh isometry]\label{theorem-walsh-isometry}
Use the usual filtration of the noise, so increments on future time intervals are independent of the past. For predictable simple space-time processes \(H\), define the integral by summing coefficients times white-noise increments over predictable rectangles. The definition extends uniquely to predictable \(H\) satisfying
\[
\mathbb E\int_0^t\int_{\mathbb R^d}
|H(s,y)|^2\,\mathrm{d} y\,\mathrm{d} s<\infty,
\]
and
\[
\mathbb E\left|
\int_0^t\int_{\mathbb R^d}
H(s,y)W(\mathrm{d} s,\mathrm{d} y)
\right|^2
=
\mathbb E\int_0^t\int_{\mathbb R^d}
|H(s,y)|^2\,\mathrm{d} y\,\mathrm{d} s.
\]
\end{theorem}

\begin{proof}
Refine a finite collection of predictable rectangles into a common time partition and disjoint spatial cells within each time slab. The sum on \((s_j,s_{j+1}]\) has terms \(H_{jk}W((s_j,s_{j+1}]\times A_{jk})\), with bounded coefficients measurable at \(s_j\). Conditional on that past the increments are independent centered Gaussians. Thus the slab has conditional mean zero and conditional second moment \(\sum_k H_{jk}^2(s_{j+1}-s_j)|A_{jk}|\). Earlier slabs are measurable at \(s_j\), so cross products between slabs also have expectation zero. Sum the second moments to obtain the isometry. Refinement preserves the sum since the noise of a disjoint union equals the sum in mean square by the covariance formula.

On a bounded time interval and bounded spatial box the predictable rectangles with past events and Borel spatial cells generate the predictable product sigma-field up to the zero-time slice. Their finite linear span is dense in \(L^2\): the sets whose indicators lie in its closure contain the generating rectangle algebra and are closed under monotone limits by dominated convergence. The monotone class theorem gives all indicators and simple approximation gives all square-integrable functions. Expand the boxes and truncate in \(L^2\) to remove the spatial restriction. For any approximating sequence the isometry makes the integrals Cauchy in \(L^2(\Omega)\). Applying the same estimate to two sequences gives independence of the chosen approximation, and continuity of the norm proves the identity in the limit.
\end{proof}

### The linear stochastic convolution

\begin{theorem}\label{theorem-the-linear-stochastic-convolution}
For
\[
\partial_tu=\frac12\Delta u+\dot W,\qquad u(0,\cdot)=u_0,
\]
the mild candidate is
\[
u(t,x)
=
(P_tu_0)(x)
+\int_0^t\int_{\mathbb R^d}
p_{t-s}(x-y)W(\mathrm{d} s,\mathrm{d} y).
\]
For \(t>0\) the stochastic integral is a finite-variance random variable at each
\((t,x)\) if and only if \(d=1\).
\end{theorem}

\begin{proof}
The Walsh isometry requires
\[
\int_0^t\int_{\mathbb R^d}
p_{t-s}(x-y)^2\,\mathrm{d} y\,\mathrm{d} s<\infty.
\]
Translation invariance and a Gaussian integral give
\[
\|p_r\|_{L^2(\mathbb R^d)}^2=(4\pi r)^{-d/2}.
\]
Therefore the variance is
\[
\int_0^t(4\pi r)^{-d/2}\,\mathrm{d} r,
\]
finite near zero exactly when \(d<2\), hence for integer dimensions only when \(d=1\).
\end{proof}

\begin{remark}\label{remark-the-linear-stochastic-convolution}
In \(d\ge2\), the equation can still have distribution-valued solutions. What fails is a pointwise random-field solution with finite second moment. This distinction is analogous to white noise itself being a distribution rather than a function.
\end{remark}

\begin{workedexample}[Pointwise noise variance]\label{heat-variance}
In one dimension at time \(t\) the additive stochastic convolution has variance \(\int_0^t(4\pi r)^{-1/2}\,\mathrm{d}r=\sqrt{t/\pi}\). Quadrupling time doubles the variance and multiplies the standard deviation by \(\sqrt2\). This is the temporal scaling that appears in the increment argument below.
\end{workedexample}

### The semilinear stochastic heat equation

\begin{theorem}\label{theorem-the-semilinear-stochastic-heat-equation}
In \(d=1\), consider
\[
\partial_tu=\frac12\Delta u+b(u)+\sigma(u)\dot W
\]
with bounded continuous initial data and globally Lipschitz
\(b,\sigma\). Then there is a unique predictable mild solution
\[
\begin{aligned}
u(t,x)=&(P_tu_0)(x)
+\int_0^tP_{t-s}\{b(u(s,\cdot))\}(x)\,\mathrm{d} s\\
&+\int_0^t\int_{\mathbb R}
p_{t-s}(x-y)\sigma(u(s,y))
W(\mathrm{d} s,\mathrm{d} y),
\end{aligned}
\]
with bounded second moments on compact time intervals.
\end{theorem}

\begin{proof}
Fix \(T<\infty\) and let \(\mathcal T v\) denote the displayed right side with \(v\) in both coefficients. Use the norm
\[
\|v\|_\lambda=\sup_{0\le t\le T,x\in\mathbb R}e^{-\lambda t/2}(\mathbb E|v(t,x)|^2)^{1/2}.
\]
Work with adapted, jointly mean-square continuous fields of finite norm, identifying fields equal almost surely at every fixed point. This space is complete. On a fixed horizon the norm is equivalent to uniform convergence of maps into the complete space \(L^2(\Omega)\). Uniform limits preserve continuity, and each adapted subspace \(L^2(\mathcal F_t)\) is closed. Such fields admit predictable versions: approximate on compact rectangles by earlier time grid values on left-open, right-closed intervals and spatial grid values. Uniform mean-square continuity on each compact set permits successive grids with squared errors at most \(2^{-j}\) on expanding rectangles. At every fixed point summability yields almost sure convergence. Take the measurable pointwise limit where it exists and zero elsewhere, treating time zero separately.

**Well-defined map.** Lipschitz coefficients have linear growth, so their second moments are uniformly bounded for a fixed input. The drift kernel \(1_{0<s<t}p_{t-s}(x-y)\) has space-time integral \(t\), and its squared integral is \(C\int_0^t r^{-1/2}\,\mathrm{d}r\). Minkowski's inequality and the Walsh isometry respectively give bounded second moments of the two integrals. They are adapted by the integral construction. For continuity, the kernels are translates of \(1_{0<r<T}p_r(z)\) after reflection and restriction to the integration domain. Translation continuity in \(L^1\) for the drift and \(L^2\) for the noise, with the same two estimates for kernel differences, gives mean-square continuity. The initial semigroup is continuous by bounded convergence applied to \(u_0(x+\sqrt t Z)\) with \(Z\) standard normal.

**Contraction.** Set \(D(s)=\sup_y E|v(s,y)-w(s,y)|^2\). Cauchy–Schwarz against the drift kernel of mass \(t\le T\) gives a bound \(TL_b^2\int_0^t D(s)\,\mathrm{d}s\) on the squared drift difference in expectation. For the noise difference the isometry gives \(CL_\sigma^2\int_0^t(t-s)^{-1/2}D(s)\,\mathrm{d}s\). Bounding the square of the sum by twice the sum of squares and using \(D(s)\le e^{\lambda s}\|v-w\|_\lambda^2\) yields
\[
\|\mathcal T v-\mathcal T w\|_\lambda^2
\le C_T\|v-w\|_\lambda^2
\int_0^T e^{-\lambda r}(1+r^{-1/2})\,\mathrm{d}r.
\]
The integral tends to zero by dominated convergence. Choose \(\lambda\) making the coefficient less than one. The contraction theorem gives a unique fixed point. Any other predictable solution with the stated uniform moment bound inherits mean-square continuity from the kernel estimates and so belongs to the same space. Uniqueness makes the solutions on nested horizons agree.
\end{proof}

### Spatial and temporal regularity

\begin{proposition}\label{proposition-spatial-and-temporal-regularity}
For the one-dimensional additive equation with regular initial data, the stochastic convolution has a modification locally Hölder continuous in space of every order
\(\alpha<1/2\) and in time of every order
\(\gamma<1/4\).
\end{proposition}

\begin{proof}
Write \(U\) for the stochastic integral alone. The heat kernel at time \(r\) has Fourier transform \(e^{-r\xi^2/2}\) with the convention \(\widehat f(\xi)=\int e^{-ix\xi}f(x)\,\mathrm{d}x\). By the Walsh isometry, Plancherel and Tonelli for the nonnegative integrand, a spatial increment of size \(h\ne0\) has variance
\[
\frac1{2\pi}\int_{\mathbb R}|e^{ih\xi}-1|^2
\frac{1-e^{-t\xi^2}}{\xi^2}\,\mathrm{d}\xi
\le C\int_{\mathbb R}\min(h^2,4/\xi^2)\,\mathrm{d}\xi\le C'|h|.
\]
The time integration gives the fraction, and splitting at \(|\xi|=2/|h|\) gives the last order.

For the increment from \(s\) to \(s+a\), \(a>0\), separate the new noise after \(s\) from the change of kernel on \([0,s]\). They are independent. The new part contributes \(C\int_0^a r^{-1/2}\,\mathrm{d}r=2C\sqrt a\) by the squared kernel norm. For the earlier part repeat the Fourier calculation with multiplier \(1-e^{-a\xi^2/2}\). Its variance is bounded by
\[
C\int_{\mathbb R}\frac{(1-e^{-a\xi^2/2})^2}{\xi^2}\,\mathrm{d}\xi
=C\sqrt a\int_{\mathbb R}\frac{(1-e^{-z^2/2})^2}{z^2}\,\mathrm{d}z.
\]
The integrand is \(O(z^2)\) at zero and \(O(z^{-2})\) at infinity.

**One modification for both variables.** On a bounded rectangle with integer endpoints use spatial mesh \(2^{-m}\) and temporal mesh \(2^{-2m}\). There are at most \(C2^{3m}\) adjacent grid edges. Each increment is centered Gaussian of variance at most \(C2^{-m}\), so its absolute \(p\)-th moment is at most \(C_p2^{-mp/2}\) by scaling a standard normal. Fix \(0<\beta<1/2\) and choose \(p\) with \(p(1/2-\beta)>3\). Markov's inequality and a union bound give probability at most \(C_p2^{-m[p(1/2-\beta)-3]}\) that any edge exceeds \(2^{-m\beta}\). Summability and Borel–Cantelli bound all edges by a finite random constant times \(2^{-m\beta}\), absorbing finitely many initial levels.

Round each point down to its grid point. Consecutive roundings are connected by at most one finer spatial and three finer temporal edges. Summing the geometric tail gives a uniform limit with error \(O(2^{-m\beta})\). At each fixed point the variance bounds give convergence in probability to the original value, so the limit is a modification. For two points at parabolic distance \(d=\max(|x-y|,\sqrt{|t-s|})\) between \(2^{-m-1}\) and \(2^{-m}\), the rounded points differ by at most one edge per coordinate. Adding the two tail errors gives \(O(d^\beta)\). This yields spatial exponent \(\beta\) and temporal exponent \(\beta/2\). Take a countable intersection over expanding integer rectangles and rational \(\beta\) tending to \(1/2\). The grids agree on overlaps.
\end{proof}

### Spatially colored noise

\begin{theorem}[Dalang condition]\label{theorem-dalang-condition}
Suppose the noise is white in time and has spatial spectral measure \(\mu\). A function-valued stochastic heat convolution exists under the condition
\[
\int_{\mathbb R^d}
\frac{\mu(\mathrm{d}\xi)}{1+\|\xi\|^2}<\infty.
\]
For spatial white noise, \(\mu\) is Lebesgue measure, and the condition again reduces to \(d=1\).
\end{theorem}

\begin{proof}
Plancherel and
\(\widehat p_t(\xi)=e^{-t\|\xi\|^2/2}\) turn the stochastic-convolution variance into
\[
\int_{\mathbb R^d}
\int_0^t e^{-s\|\xi\|^2}\,\mathrm{d} s\,\mu(\mathrm{d}\xi)
=
\int_{\mathbb R^d}
\frac{1-e^{-t\|\xi\|^2}}{\|\xi\|^2}\,\mu(\mathrm{d}\xi),
\]
with the value \(t\) at \(\xi=0\). For fixed \(t>0\) the fraction is continuous and positive on the unit ball after filling in zero, so it is bounded above and away from zero there. Outside the ball its numerator lies between \(1-e^{-t}\) and one. This proves comparability with \((1+\|\xi\|^2)^{-1}\) everywhere. For Lebesgue measure the radial tail is comparable to \(\int_1^\infty r^{d-3}\,\mathrm{d}r\), finite exactly for \(d<2\).
\end{proof}

The stochastic heat equation is thus not merely a deterministic PDE with a random right side. Its meaning depends on a stochastic integral, and existence is governed by a quantitative balance between noise roughness and semigroup smoothing.

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{heat-cutoff}
In dimension two discard the last \(\epsilon\) units of additive noise before time \(t>\epsilon\). How fast does the variance diverge as the cutoff vanishes?

\begin{hint}
Integrate the squared kernel norm over ages \(r\in[\epsilon,t]\).
\end{hint}

\begin{solution}
By the isometry the variance is \((4\pi)^{-1}\int_\epsilon^t r^{-1}\,\mathrm{d}r=\log(t/\epsilon)/(4\pi)\). The divergence is logarithmic. Removing very recent noise regularizes the variance at every fixed cutoff, but no finite pointwise second moment survives its removal.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Walsh, *An Introduction to Stochastic Partial Differential Equations* (1986), for martingale measures and stochastic integration.
- Dalang, *Extending the Martingale Measure Stochastic Integral with Applications to Spatially Homogeneous S.P.D.E.'s* (1999), for spectral integrability and spatial covariance.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
