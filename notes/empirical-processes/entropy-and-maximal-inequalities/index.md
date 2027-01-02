---
layout: note-detail
breadcrumb_child_label_en: "15. Entropy and maximal inequalities"
breadcrumb_child_label_fr: "15. Entropie et inégalités maximales"
breadcrumb_child_label_zh: "15. 熵与最大不等式"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/chaining-and-gaussian-comparison/"
note_next_url: "/notes/empirical-processes/concentration-inequalities/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Balance local fluctuation against curvature.
{: .note-learning-goal}

Entropy describes a class; maximal inequalities convert that description into a numerical bound for its empirical fluctuations. The most useful inequalities are local: an estimator only explores functions close to its target, and their variance can be much smaller than that of the global envelope.

### Uniform entropy inequality

Let \(F\) be an envelope and define
\[
J(\delta,\mathcal F,F)
=
\sup_Q\int_0^\delta
\sqrt{1+\log N\!\left(
\varepsilon\|F\|_{Q,2},
\mathcal F,L_2(Q)
\right)}
\,\mathrm{d}\varepsilon.
\]

\begin{theorem}\label{theorem-uniform-entropy-inequality}
Suppose \(0\in\mathcal F\), the class is suitably measurable, \(PF^2<\infty\), and \(J(1,\mathcal F,F)<\infty\). Then
\[
E^*\|\mathbb G_n\|_{\mathcal F}
\leq C J(1,\mathcal F,F)\|F\|_{P,2}
\]
for a universal constant \(C\).
\end{theorem}

\begin{proof}\label{proof-1}
Symmetrization gives
\[
E^*\|\mathbb G_n\|_{\mathcal F}
\leq2E^*E_\varepsilon
\left\|\frac1{\sqrt n}\sum_{i=1}^n\varepsilon_if(X_i)\right\|_{\mathcal F}.
\]
Conditional on the data, the sign process is sub-Gaussian under \(L_2(P_n)\), has diameter at most \(2\|F\|_{P_n,2}\), and its normalized covering numbers are bounded by the uniform entropy. Dudley's theorem therefore gives
\[
E_\varepsilon\|\mathbb G_n^\varepsilon\|_{\mathcal F}
\leq C J(1,\mathcal F,F)\|F\|_{P_n,2}.
\]
Jensen's inequality yields
\(E\|F\|_{P_n,2}\leq(PF^2)^{1/2}\). Combine the three displays. \(\square\)
\end{proof}

\begin{corollary}[VC-type class]\label{corollary-vc-type-class}
If
\[
\sup_QN\!\left(
\varepsilon\|F\|_{Q,2},
\mathcal F,L_2(Q)
\right)
\leq(A/\varepsilon)^v,
\qquad 0<\varepsilon\leq1,
\]
then
\[
E^*\|\mathbb G_n\|_{\mathcal F}
\lesssim\sqrt v\,\|F\|_{P,2}
\]
when \(A\) is regarded as a fixed constant.
\end{corollary}

\begin{proof}\label{proof-of-corollary-vc-type-class}
Take \(v\ge1\) and \(A\ge e\) by enlarging the parameters if necessary. Adjoining zero at most doubles the covering count. Insert the logarithm of this count into the preceding inequality. The square root is bounded by \(C\sqrt v(\sqrt{\log A}+\sqrt{\log(1/\varepsilon)})\). The second term integrates to a constant by \(u=\log(1/\varepsilon)\). For fixed \(A\) this gives the result.
\end{proof}

### Localized VC-type bounds

Suppose now that every \(f\in\mathcal F\) satisfies \(Pf^2\leq\delta^2\), while \(\|F\|_\infty\leq b\). A global bound pays \(\|F\|_{P,2}\), which may be much larger than \(\delta\). Bernstein rather than purely sub-Gaussian chaining captures the smaller variance.

\begin{theorem}[localized maximal inequality]\label{theorem-localized-maximal-inequality}
For a pointwise measurable class with \(A\ge e\), \(v\ge1\) and \(F\le b\), assume the VC-type covering bound
\[
\sup_QN(\varepsilon\|F\|_{Q,2},\mathcal F,L_2(Q))
\leq(A/\varepsilon)^v,
\]
and \(\sup_fPf^2\leq\delta^2\). Then
\[
E^*\|\mathbb G_n\|_{\mathcal F}
\leq C\left[
\delta\sqrt{v\log\!\left(\frac{A b}{\delta}\right)}
+
\frac{vb}{\sqrt n}
\log\!\left(\frac{A b}{\delta}\right)
\right],
\]
whenever \(0<\delta\leq b\), with a universal \(C\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-localized-maximal-inequality}
Use \(A\ge e\), \(v\ge1\), a pointwise measurable class and envelope \(F\le b\). Let \(R\) be the expectation over data and signs of the supremum of the absolute normalized sign sums, and \(D^2=\sup_f P_n f^2\). Conditional on the data, adjoin zero and apply the sub-Gaussian chain bound with empirical distances. The diameter is at most \(2D\). For \(0<u\le b\) the log covering count is at most \(\log 2+v\log(Ab/u)\), using the envelope bound and a single zero center at larger radii. The entropy integral up to \(2D\) is bounded by
\[
C(D+\delta)\sqrt{v\log(Ab/\delta)}.
\]
Indeed split at \(\delta\). Below it substitute \(u=\delta s\) and integrate \(\sqrt{\log(1/s)}\), and above it use monotonicity. Consequently \(R\le C L(\delta+\sqrt{ED^2})\) for \(L=\sqrt{v\log(Ab/\delta)}\).

Now \(ED^2\le\delta^2+E\sup_f|(P_n-P)f^2|\). Symmetrize the last term and apply the [contraction inequality](/notes/empirical-processes/symmetrization-and-rademacher-processes/#theorem-rademacher-contraction) to squaring on \([-b,b]\) with Lipschitz constant \(2b\) (extend constantly outside). This gives \(ED^2\le\delta^2+8bR/\sqrt n\). Substitution yields \(R\le C_1L\delta+C_2L\sqrt{bR/\sqrt n}\). The second term is at most \(R/2+C_2^2L^2b/(2\sqrt n)\). Absorb \(R/2\) and symmetrize once more to obtain the claim.
\end{proof}

The first term is the Gaussian fluctuation at variance scale \(\delta^2\). The second is the finite-sample price for bounded but non-Gaussian increments. It becomes negligible when
\[
\sqrt n\,\delta
\gg b\sqrt{v\log(Ab/\delta)}.
\]

### Bracketing maximal inequality

For distribution-specific classes define
\[
J_{[]}(\delta,\mathcal F,L_2(P))
=\int_0^\delta
\sqrt{1+\log N_{[]}(\varepsilon,\mathcal F,L_2(P))}
\,\mathrm{d}\varepsilon.
\]

\begin{theorem}\label{theorem-bracketing-maximal-inequality}
Suppose \(\mathcal F\) is measurable, \(Pf^2\leq\delta^2\) for every \(f\in\mathcal F\), and \(|f|\leq b\). A standard bracketing bound is
\[
E^*\|\mathbb G_n\|_{\mathcal F}
\leq
C J_{[]}(\delta,\mathcal F,L_2(P))
\left[
1+
\frac{b\,J_{[]}(\delta,\mathcal F,L_2(P))}
{\delta^2\sqrt n}
\right].
\]
\end{theorem}

\begin{proof}[Application of an external inequality.]\label{proof-of-theorem-bracketing-maximal-inequality}
Use the bounded bracketing maximal inequality in van der Vaart and Wellner (1996), Lemma 3.4.2. Its chaining argument with truncation at each bracket scale is imported here. For \(b>0\) apply the unit-envelope version to \(f/b\), whose second moment is at most \((\delta/b)^2\). Dividing bracket endpoints by \(b\) divides their width by \(b\), so the new entropy integral at \(\delta/b\) equals \(J_{[]}(\delta)/b\) by a change of variables. The correction is thus \([J_{[]}(\delta)/b]/[(\delta/b)^2\sqrt n]\). Multiplying the full bound by \(b\) restores the original process and gives the display. A zero envelope gives a zero process.
\end{proof}

The first factor accumulates bracket increments. The correction appears because a bracket controls \(L_2(P)\)-width but its empirical width is random; truncation and Bernstein's inequality compare the two.

### Peeling

\begin{lemma}[peeling principle]\label{lemma-peeling-principle}
Let \(r(f)\geq0\) be a size functional and define shells
\[
\mathcal F_j
=\{f:2^{j-1}r_0<r(f)\leq2^jr_0\},
\qquad j\geq1.
\]
For any strictly positive threshold \(a(r)\),
\[
P^*\!\left\{\sup_{r(f)>r_0}\frac{|Z_n(f)|}{a(r(f))}>1\right\}
\leq
\sum_{j\geq1}
P^*\!\left\{
\sup_{f\in\mathcal F_j}|Z_n(f)|
>
\inf_{2^{j-1}r_0<r\leq2^jr_0}a(r)
\right\}.
\]
\end{lemma}

\begin{proof}\label{proof-of-lemma-peeling-principle}
Assume \(a\) is strictly positive on the radii under consideration. If the supremum exceeds one, some \(f\) realizes a ratio strictly above one. Its radius belongs to exactly one shell. On that shell \(|Z_n(f)|>a(r(f))\) is above the shell infimum. The event is contained in the union of the displayed shell events. Countable subadditivity of outer probability gives the bound without a measurable maximizer.
\end{proof}

Peeling turns a family of local bounds into one uniform statement. It is used in estimator-rate proofs because the random estimator may lie in any shell, while deterministic curvature grows with distance from the target.

### Balancing fluctuation and curvature

\begin{proposition}[rate template]\label{proposition-rate-template}
Let \(\hat\theta_n\) nearly maximize \(M_n(\theta)\), and suppose for \(d(\theta,\theta_0)\leq r_0\),
\[
M(\theta)-M(\theta_0)\leq-c\,d(\theta,\theta_0)^\alpha,
\qquad \alpha>1.
\]
If
\[
E^*\sup_{d(\theta,\theta_0)\leq r}
|\mathbb G_n(m_\theta-m_{\theta_0})|
\lesssim\phi(r),
\]
where \(\phi(r)/r^\beta\) is nonincreasing for some \(0\le\beta<\alpha\), then a candidate rate \(r_n\) is determined by
\[
\phi(r_n)\asymp\sqrt n\,r_n^\alpha.
\]
For \(M_n=P_nm_\theta\), \(M=Pm_\theta\), \(r_n\downarrow0\), consistency and a maximization deficit \(o_p(r_n^\alpha)\), \(d(\hat\theta_n,\theta_0)=O_p(r_n)\).
\end{proposition}

\begin{proof}\label{proof-2}
By consistency we can restrict to \(d\le r_0/2\) with probability tending to one. Also restrict to a deficit at most \(c r_n^\alpha/2\). On \(2^{j-1}r_n<d\le2^jr_n\), \(j\ge1\), curvature and near-optimality force the absolute centered difference to be at least \(c(2^{j-1}r_n)^\alpha/2\). For any shell meeting the restricted region its upper radius is at most \(r_0\). Markov's inequality bounds the shell probability on these events by
\[
C\frac{\phi(2^jr_n)}{\sqrt n(2^{j-1}r_n)^\alpha}
\le C'2^{-j(\alpha-\beta)}.
\]
Here we used the smaller exponent in the growth assumption and then the balance at \(r_n\). Summing over \(j>J\) gives a bound tending to zero as \(J\) grows, uniformly for all large \(n\). This proves tightness of the distance divided by \(r_n\). Growth with exponent \(\alpha\) alone would give a constant per shell, which cannot be summed.
\end{proof}

\begin{example}\label{example-balancing-fluctuation-and-curvature}
If local entropy produces
\(\phi(r)\asymp r^{1-\alpha_0/2}\) with entropy exponent \(0<\alpha_0<2\), and the criterion has quadratic curvature \(\alpha=2\), then
\[
r_n^{1-\alpha_0/2}\asymp\sqrt n\,r_n^2,
\qquad
r_n\asymp n^{-1/(2+\alpha_0)}.
\]
This is the familiar nonparametric rate generated by a complexity exponent \(\alpha_0\).
\end{example}

The next page adds deviation inequalities. Expectation bounds identify the scale; concentration states how reliably the process remains near that scale.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For quadratic drift and \(\phi(r)=\sqrt r\), the equation \(\sqrt n r^2=\sqrt r\) gives \(r=n^{-1/3}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repeat with \(\phi(r)=r^{1/3}\) and check summability.

\begin{hint}
Compare the two exponents.
\end{hint}

\begin{solution}
The equation is \(r^{5/3}=n^{-1/2}\), hence \(r=n^{-3/10}\). The shell factor is \(2^{-5j/3}\) and its tail is geometric.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §3.4 on maximal inequalities for estimator rates.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
