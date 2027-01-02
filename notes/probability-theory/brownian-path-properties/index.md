---
layout: note-detail
breadcrumb_child_label_en: "38. Brownian path properties"
breadcrumb_child_label_fr: "38. Propriétés des trajectoires browniennes"
breadcrumb_child_label_zh: "38. 布朗路径性质"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/brownian-motion-construction/"
note_next_url: "/notes/probability-theory/reflection-principle-hitting-times/"
note_kind: chapter
note_chapter: 38
---
{% capture lesson %}

**Learning goal.** Compare a fixed partition limit with a supremum over all partitions and prove Brownian roughness.
{: .note-learning-goal}

Brownian paths are continuous but live exactly at the boundary where ordinary first-order calculus fails. Their oscillations have order \(\sqrt h\), refined by a logarithmic factor; total variation is infinite; deterministic-partition quadratic variation is time. These facts explain both the correction term in Ito's formula and the geometry of diffusion paths.

### Hölder continuity below one half {#hlder-continuity-below-one-half}

\begin{definition}\label{definition-holder-continuity-below-one-half-hlder-continuity-below}
A function \(f\) is Hölder continuous of order \(\alpha\in(0,1]\) on \([0,T]\) if
\[
|f(t)-f(s)|\le C|t-s|^\alpha
\]
for all \(s,t\), for some finite \(C\). Local Hölder continuity means this holds on every compact time interval.
\end{definition}

\begin{theorem}\label{theorem-holder-continuity-below-one-half-hlder-continuity-below}
For every
\(\alpha<1/2\), Brownian paths are locally Hölder continuous of order
\(\alpha\) almost surely.
\end{theorem}

\begin{proof}
For \(p>2\),
\[
\mathbb E|B_t-B_s|^p
=C_p|t-s|^{p/2}
=C_p|t-s|^{1+(p/2-1)}.
\]
Kolmogorov-Chentsov gives Hölder continuity of every order
\[
\gamma<\frac{p/2-1}{p}=\frac12-\frac1p.
\]
Given \(\alpha<1/2\), choose \(p>(1/2-\alpha)^{-1}\). Intersecting the resulting probability-one events over rational \(\alpha<1/2\) proves the simultaneous claim.
\end{proof}

### Sharp modulus of continuity

\begin{theorem}[Levy modulus]\label{theorem-levy-modulus}
On every fixed interval \([0,T]\),
\[
\limsup_{h\downarrow0}
\frac{
\sup_{\substack{0\le s<t\le T\\t-s\le h}}
|B_t-B_s|}
{\sqrt{2h\log(1/h)}}=1
\quad\text{almost surely}.
\]
\end{theorem}

\begin{proof}
Write \(w(h)\) for the supremum and \(a(h)=\sqrt{2h\log(1/h)}\). Fix \(r>1\), \(h_n=r^{-n}\), and \(0<\eta<1\). We use the reflection principle from Chapter 39, whose bounded restart proof needs only continuity and independent increments. On a grid of spacing \(\eta h_n\), pairs at distance at most \((1+\eta)h_n\) number at most \(C_{T,\eta}/h_n\). The Gaussian bound \(P(|Z|>x)\le2e^{-x^2/2}\) for a standard normal gives probability at most
\(C_{T,\eta}h_n^{(1+\epsilon)^2-1}\)
that some such increment exceeds \((1+\epsilon)\sqrt{1+\eta}\,a(h_n)\). For each single cell the probability that displacement from its left endpoint ever exceeds \((1+\epsilon)\sqrt\eta\,a(h_n)\) is at most four times the corresponding one-sided Gaussian tail by reflection and symmetry. Summing over cells gives the same summable order. Borel–Cantelli and rounding both endpoints down therefore yield eventually
\[
w(h_n)\le(1+\epsilon)(\sqrt{1+\eta}+2\sqrt\eta)a(h_n).
\]
For \(h_{n+1}\le h\le h_n\), use \(w(h)\le w(h_n)\) and \(a(h)\ge a(h_{n+1})\) for large \(n\). The denominator ratio tends to \(\sqrt r\). Send \(r\downarrow1,\eta,\epsilon\downarrow0\) along countable sequences.

For the lower bound take \(\lfloor T/h_n\rfloor\) disjoint increments. For \(x\ge1\) integration of the normal density on \([x,x+1/x]\) gives \(P(Z>x)\ge c e^{-x^2/2}/x\). Thus the probability all increments are below \((1-\epsilon)a(h_n)\) is at most
\[
\exp\{-c_T h_n^{(1-\epsilon)^2-1}/\sqrt{\log(1/h_n)}\},
\]
summable for \(0<\epsilon<1\). Borel–Cantelli and then \(\epsilon\downarrow0\) prove the opposite inequality.
\end{proof}

\begin{corollary}\label{corollary-sharp-modulus-of-continuity}
Brownian paths are almost surely not Hölder continuous of order \(1/2\) on any interval.
\end{corollary}

\begin{proof}
The ratio of the modulus to
\(\sqrt h\) grows like \(\sqrt{2\log(1/h)}\to\infty\), contradicting any finite \(1/2\)-Hölder constant.
\end{proof}

### Law of the iterated logarithm

\begin{theorem}\label{theorem-law-of-the-iterated-logarithm}
Almost surely,
\[
\limsup_{t\to\infty}
\frac{B_t}{\sqrt{2t\log\log t}}=1,
\qquad
\liminf_{t\to\infty}
\frac{B_t}{\sqrt{2t\log\log t}}=-1.
\]
By time inversion, the analogous local statement is
\[
\limsup_{t\downarrow0}
\frac{B_t}{\sqrt{2t\log\log(1/t)}}=1
\]
with liminf \(-1\).
\end{theorem}

\begin{proof}
Put \(a(t)=\sqrt{2t\log\log t}\) for large \(t\). Fix \(\epsilon>0\) and \(1<r<(1+\epsilon)^2\). Reflection bounds the chance that the absolute maximum up to \(r^{n+1}\) exceeds \((1+\epsilon)a(r^n)\) by \(4(n\log r)^{-(1+\epsilon)^2/r}\). This sums, so eventually on each geometric interval \(|B_t|\le(1+\epsilon)a(t)\). Let \(\epsilon\downarrow0\).

For the lower bound fix \(0<\epsilon<1\), now taking \(r\) large enough that \(p=(1-\epsilon)^2/(1-1/r)<1\). Independent increments on \([r^{n-1},r^n]\) have variance \(r^n(1-1/r)\). The Gaussian lower bound above gives probabilities at least \(c_r n^{-p}/\sqrt{\log n}\) of exceeding \((1-\epsilon)a(r^n)\). They sum to infinity. Infinitely often such an increment occurs, while the preceding value divided by \(a(r^n)\) has eventual absolute bound \(2/\sqrt r\) by the upper estimate. Let \(r\) grow and \(\epsilon\) shrink along countable choices. Symmetry gives the liminf. Finally \(sB_{1/s}\) is centered Gaussian with covariance \(s\wedge t\) and tends to zero as \(s\downarrow0\) by the upper estimate. It is therefore Brownian after setting its initial value to zero. Applying the large-time law to this process gives the small-time assertions.
\end{proof}

### Nowhere differentiability

\begin{theorem}\label{theorem-nowhere-differentiability}
With probability one, a Brownian path has no finite derivative at any \(t\ge0\).
\end{theorem}

\begin{proof}
A finite derivative at \(t\in[0,T]\) implies \(|B_s-B_t|\le M|s-t|\) for all sufficiently close \(s\), for some positive integer \(M\). At mesh \(h=2^{-n}\), take the interval containing \(t\) and the next two intervals, allowing the grid to continue beyond \(T\). All four endpoints are within \(3h\) of \(t\), so every one of the three increments is bounded by \(6Mh\) for large \(n\). Each has probability at most \(12M\sqrt h/\sqrt{2\pi}\) of meeting that bound by the maximum normal density. Independence and the union bound over at most \(T/h+1\) starting cells give \(O_{T,M}(\sqrt h)\), summable in \(n\). Borel–Cantelli excludes such a point. Intersect over integer \(M,T\).
\end{proof}

### Quadratic variation

\begin{theorem}\label{theorem-quadratic-variation}
Let
\(\pi_n=\{0=t_{n,0}<\cdots<t_{n,k_n}=T\}\) be deterministic partitions with mesh
\(|\pi_n|\to0\). Then
\[
Q_n(T)=\sum_{j=1}^{k_n}
(B_{t_{n,j}}-B_{t_{n,j-1}})^2
\longrightarrow T
\quad\text{in }L^2.
\]
If additionally \(\sum_n|\pi_n|<\infty\), convergence holds almost surely.
\end{theorem}

\begin{proof}
Independent increments give
\[
\mathbb EQ_n(T)=\sum_j(t_{n,j}-t_{n,j-1})=T.
\]
If \(Z\sim N(0,h)\), then
\(\operatorname{Var}(Z^2)=2h^2\). Thus
\[
\operatorname{Var}(Q_n(T))
=2\sum_j(t_{n,j}-t_{n,j-1})^2
\le2T|\pi_n|\to0.
\]
This proves \(L^2\)-convergence. Chebyshev gives
\[
P(|Q_n(T)-T|>\varepsilon)
\le\frac{2T|\pi_n|}{\varepsilon^2},
\]
and summability plus Borel-Cantelli gives the almost-sure assertion.
\end{proof}

\begin{corollary}\label{corollary-quadratic-variation}
Brownian paths have infinite total variation on every nontrivial interval almost surely.
\end{corollary}

\begin{proof}
For a continuous function of finite total variation \(V\), along any partitions with mesh tending to zero,
\[
\sum_j(\Delta f_j)^2
\le\left(\max_j|\Delta f_j|\right)
\sum_j|\Delta f_j|
\le\left(\max_j|\Delta f_j|\right)V\to0.
\]
Brownian quadratic variation along dyadic partitions converges instead to \(T>0\), a contradiction.
\end{proof}

### \(p\)-variation threshold

\begin{proposition}\label{proposition-p-variation-threshold}
Almost surely, Brownian paths have finite \(p\)-variation on compact intervals for every \(p>2\), and infinite \(p\)-variation for \(1\le p\le2\).
\end{proposition}

\begin{proof}
For \(p>2\) take a Hölder exponent \(1/p<\alpha<1/2\). Each partition sum is at most \(C^p\sum_j|\Delta t_j|^{\alpha p}\le C^p T^{\alpha p}\). Rational exponents suffice simultaneously.

For the endpoint, at every fixed \(s<T\) the local iterated-logarithm law applies to \(B_{s+h}-B_s\). By Fubini almost surely for Lebesgue-almost every \(s\), the ratios \(|B_{s+h}-B_s|^2/h\) are unbounded as \(h\downarrow0\). This event is measurable by restricting to rational \(h\) using continuity. If total 2-variation were finite, let \(V(s)\) be the supremum of squared partition sums up to \(s\). This bounded increasing function is differentiable with finite derivative almost everywhere. Appending one interval shows \(|B_{s+h}-B_s|^2\le V(s+h)-V(s)\), a contradiction. For \(p<2\), boundedness of the path gives \(|\Delta B|^2\le(2\sup|B|)^{2-p}|\Delta B|^p\), so finite \(p\)-variation would imply finite 2-variation. Apply to rational subintervals for the simultaneous assertion.
\end{proof}

Quadratic variation is therefore not ordinary \(2\)-variation as a supremum over partitions. It is a probabilistic limit along refining partitions, and it is exactly the second-order quantity retained by stochastic calculus.

\begin{workedexample}[Variance on a uniform partition]\label{application-38}
On \([0,1]\) with \(n\) equal intervals, the squared increment sum has law \(\chi_n^2/n\), since the normalized increments are independent standard normals. Its mean is one and variance \(2/n\). The supremum over partitions is nevertheless infinite.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-38}
Show the cubic absolute increment sum tends to zero almost surely on dyadic partitions.

\begin{hint}
Factor out the maximum displacement.
\end{hint}

\begin{solution}
The sum is bounded by the maximum absolute increment times the squared increment sum. Uniform continuity on the compact interval sends the first factor to zero. Summable dyadic meshes give almost sure convergence of the second to the interval length.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 2.
- Mörters and Peres, Brownian Motion, Chapter 1, for sample paths.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
