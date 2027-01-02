---
layout: note-detail
breadcrumb_child_label_en: "20. Sequential empirical processes"
breadcrumb_child_label_fr: "20. Processus empiriques séquentiels"
breadcrumb_child_label_zh: "20. 序贯经验过程"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/bootstrap-empirical-processes/"
note_next_url: "/notes/empirical-processes/two-sample-and-permutation-processes/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Read temporal dependence from common summands.
{: .note-learning-goal}

A sequential empirical process records every partial sample, not only the terminal empirical measure. Its extra time coordinate turns a Brownian bridge in the function index into a Brownian motion in time and supplies the natural limit theory for cumulative-sum and change-point statistics.

### The Kiefer–Müller process

\begin{definition}\label{definition-the-kiefermuller-process}
For \(0\leq t\leq1\) and \(f\in\mathcal F\), define
\[
\alpha_n(t,f)
=
\frac1{\sqrt n}\sum_{i=1}^{\lfloor nt\rfloor}
\{f(X_i)-Pf\}.
\]
A \(P\)-Kiefer–Müller process \(\mathbb K_P\) is centered Gaussian with covariance
\[
\operatorname{Cov}\{\mathbb K_P(s,f),\mathbb K_P(t,g)\}
=(s\wedge t)\{P(fg)-Pf\,Pg\}.
\]
\end{definition}

For fixed \(f\), \(t\mapsto\mathbb K_P(t,f)\) is Brownian motion with variance parameter
\(\operatorname{Var}_P f\). At \(t=1\), \(f\mapsto\mathbb K_P(1,f)\) is the \(P\)-Brownian bridge. The term “bridge” here refers to centering functions by \(P\), not tying the time coordinate to zero at \(t=1\).

\begin{theorem}[sequential Donsker theorem]\label{theorem-sequential-donsker-theorem}
For i.i.d. observations with law \(P\), if \(\mathcal F\) is a measurable \(P\)-Donsker class with square-integrable envelope, then
\[
\alpha_n\rightsquigarrow\mathbb K_P
\qquad\text{in }\ell^\infty([0,1]\times\mathcal F).
\]
\end{theorem}

\begin{proof}[Application of the sequential limit theorem.]
The sequential extension of the empirical central limit theorem is the external process result in van der Vaart and Wellner (1996), Theorem 2.12.1. The sample is i.i.d., the class is measurable and Donsker, and the centered functions have the square-integrable envelope \(F+PF\). The sequential process of the theorem at time \(t\) is the first \(\lfloor nt\rfloor\) centered observations divided by \(\sqrt n\), exactly the process used here.

At times \(s,t\) there are \(\lfloor n\min(s,t)\rfloor\) common summands. The others contribute zero covariance by independence. Dividing the common count by \(n\) and taking the limit gives \((s\wedge t)(Pfg-PfPg)\), identifying the Gaussian law furnished by the theorem. A Donsker assumption by itself need not supply an entropy integral, so a product-class entropy proof would require extra hypotheses.
\end{proof}

### Tying down the time coordinate

\begin{definition}\label{definition-tying-down-the-time-coordinate}
The CUSUM or tied-down process is
\[
\mathbb U_n(t,f)
=
\alpha_n(t,f)-\frac{\lfloor nt\rfloor}{n}\alpha_n(1,f).
\]
\end{definition}

\begin{corollary}\label{corollary-tying-down-the-time-coordinate}
Under the sequential Donsker theorem,
\[
\mathbb U_n\rightsquigarrow
\mathbb U_P(t,f)
=\mathbb K_P(t,f)-t\mathbb K_P(1,f),
\]
whose covariance is
\[
\operatorname{Cov}\{\mathbb U_P(s,f),\mathbb U_P(t,g)\}
=(s\wedge t-st)\{P(fg)-Pf\,Pg\}.
\]
\end{corollary}

\begin{proof}
The map
\(z\mapsto\{z(t,f)-tz(1,f)\}\) is continuous in the supremum norm, and
\(\sup_t|\lfloor nt\rfloor/n-t|\leq1/n\). The rounding error in the process norm is at most \(\|\alpha_n(1,\cdot)\|_\infty/n=o_P(1)\) by tightness. The continuous mapping theorem followed by Slutsky's lemma gives the stated limit. Factoring out \(P(fg)-Pf\,Pg\) from the four covariance terms leaves \((s\wedge t)-ts-st+st=(s\wedge t)-st\).
\end{proof}

\begin{example}[mean change]\label{example-mean-change}
For \(f(x)=x\), \(EX^2<\infty\), and variance \(\sigma^2>0\),
\[
\frac1{\sigma}\sup_{0\leq t\leq1}|\mathbb U_n(t,f)|
\rightsquigarrow
\sup_{0\leq t\leq1}|B(t)|,
\]
where \(B\) is a standard Brownian bridge. A large value indicates that an early partial-sample mean differs from the full-sample mean.
\end{example}

### Local change-point alternatives

\begin{proposition}\label{proposition-local-change-point-alternatives}
Fix \(0<\tau<1\) and an integrable \(f\). Suppose the first \(\lfloor n\tau\rfloor\) observations have law \(P\), while the others have law \(P_n\) satisfying
\[
\sqrt n(P_n-P)f\to\Delta(f).
\]
Then the mean of the tied-down process at this \(f\) converges uniformly in \(t\) to the deterministic drift
\[
d_\tau(t)\Delta(f),
\qquad
d_\tau(t)=
\begin{cases}
-t(1-\tau),&t\leq\tau,\\
-\tau(1-t),&t>\tau,
\end{cases}
\]
up to the sign convention used for the post-change contrast.
\end{proposition}

\begin{proof}[Derivation.]
Write \(k=\lfloor nt\rfloor\), \(j=\lfloor n\tau\rfloor\). Only the post-change summands have nonzero means after subtracting \(Pf\). There are \((k-j)_+\) such summands up to time \(t\) and \(n-j\) in the full sample. Thus
\[
E\mathbb U_n(t,f)=\left\{\frac{(k-j)_+}{n}-\frac kn\left(1-\frac jn\right)\right\}\sqrt n(P_n-P)f.
\]
Rounding changes the bracket by at most \(4/n\) since the positive part is 1-Lipschitz. Its limit is \((t-\tau)_+-t(1-\tau)\), giving the two displayed branches. The scalar on the right converges by assumption. This proves uniform convergence of the means. A distributional approximation also requires a limit theorem for the centered triangular array.
\end{proof}

### Sequential distribution functions

\begin{example}\label{example-sequential-distribution-functions}
With
\(f_x=1_{(-\infty,x]}\), the process
\[
\alpha_n(t,x)
=\frac1{\sqrt n}\sum_{i\leq\lfloor nt\rfloor}
\{1(X_i\leq x)-F(x)\}
\]
converges to a Gaussian process with covariance
\[
(s\wedge t)\{F(x\wedge y)-F(x)F(y)\}.
\]
Suprema over both \(t\) and \(x\) test for an unknown-time change in the entire distribution rather than only its mean.
\end{example}

### Dependence and monitoring

For time series, the covariance kernel changes to the long-run covariance
\[
\Gamma(f,g)=\sum_{k\in\mathbb Z}
\operatorname{Cov}\{f(X_0),g(X_k)\},
\]
and independence-based symmetrization is no longer valid without modification. Mixing, martingale, physical-dependence, or block-bootstrap methods must establish the functional central limit theorem. Online monitoring also extends the time range beyond one and requires a boundary function chosen to control repeated false alarms.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For a coordinate with variance four, sequential values at times 0.25 and 0.75 have limiting covariance \(4\min(0.25,0.75)=1\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What is the tied-down covariance?

\begin{hint}
Subtract \(t\) times the endpoint.
\end{hint}

\begin{solution}
Expansion gives \(4(\min(s,t)-st)\). At these times it equals \(4(0.25-0.1875)=0.25\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §2.12 on sequential empirical processes.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
