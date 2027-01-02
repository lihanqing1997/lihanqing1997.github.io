---
layout: note-detail
breadcrumb_child_label_en: "22. Goodness-of-fit statistics"
breadcrumb_child_label_fr: "22. Statistiques d'adéquation"
breadcrumb_child_label_zh: "22. 拟合优度统计量"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/two-sample-and-permutation-processes/"
note_next_url: "/notes/empirical-processes/functional-delta-method/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Compute an empirical goodness-of-fit statistic.
{: .note-learning-goal}

Goodness-of-fit statistics measure a distance between an empirical law and a null model. Their null distributions are not separate miracles: they are continuous or quadratic functionals of the empirical distribution process. The process viewpoint also shows exactly why estimating null parameters changes the reference law.

### A fully specified continuous null

Let \(H_0:F=F_0\), where \(F_0\) is continuous. The probability integral transform reduces the empirical process to
\[
\sqrt n\{F_n(F_0^{-1}(u))-u\}\rightsquigarrow B(u),
\qquad0\leq u\leq1,
\]
where \(B\) is a standard Brownian bridge.

\begin{definition}\label{definition-a-fully-specified-continuous-null}
The classical EDF statistics are
\[
D_n=\sqrt n\sup_x|F_n(x)-F_0(x)|,
\]
\[
W_n^2=n\int\{F_n(x)-F_0(x)\}^2\,\mathrm{d}F_0(x),
\]
and
\[
A_n^2=n\int
\frac{\{F_n(x)-F_0(x)\}^2}
{F_0(x)\{1-F_0(x)\}}
\,\mathrm{d}F_0(x).
\]
\end{definition}

Kolmogorov–Smirnov uses the uniform metric. Cramér–von Mises uses unweighted \(L_2(F_0)\). Anderson–Darling magnifies tail discrepancies through the singular weight \(\{u(1-u)\}^{-1}\), so its convergence requires a weighted topology rather than the ordinary supremum-norm continuous-mapping theorem alone.

\begin{theorem}\label{theorem-a-fully-specified-continuous-null}
Under a fully specified continuous null,
\[
D_n\rightsquigarrow\sup_{0\leq u\leq1}|B(u)|,
\qquad
W_n^2\rightsquigarrow\int_0^1B(u)^2\,\mathrm{d}u.
\]
\end{theorem}

\begin{proof}\label{proof-1}
The maps
\[
z\mapsto\|z\|_\infty,
\qquad
z\mapsto\int_0^1z(u)^2\,\mathrm{d}u
\]
are continuous on \(C[0,1]\) under the supremum norm. Apply the continuous-mapping theorem to the uniform empirical-process limit. \(\square\)
\end{proof}

### The two classical limit laws

\begin{proposition}[Kolmogorov distribution]\label{proposition-kolmogorov-distribution}
For \(x>0\),
\[
P\left\{\sup_{0\leq u\leq1}|B(u)|\leq x\right\}
=
1-2\sum_{k=1}^\infty(-1)^{k-1}e^{-2k^2x^2}.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-kolmogorov-distribution}
Let \(W\) be Brownian motion from zero and \(\tau\) its first exit from \((-x,x)\). For any Borel \(A\subset(-x,x)\) consider the bounded sum \(\sum_{k\in\mathbb Z}(-1)^k1\{W_1\in2kx+(-1)^k A\}\). The translated reflected intervals have disjoint interiors. When \(\tau>1\), only the \(k=0\) term can contribute. On \(\tau\le1\), reflection of the path after hitting \(x\) pairs index \(k\) with \(1-k\), and reflection after hitting \(-x\) pairs it with \(-1-k\). The signs reverse and the paths have the same law by the strong Markov property. Thus the sum has expectation \(P(\tau>1,W_1\in A)\).

Take \(A=(-a,a)\) with \(0<a<x\), divide by \(P(W_1\in A)\) and send \(a\) to zero. The normal density ratio gives \(\sum_{k\in\mathbb Z}(-1)^ke^{-2k^2x^2}\) by domination by a summable Gaussian tail. Since \(W_t-tW_1\) is a bridge independent of \(W_1\) by zero Gaussian covariance, its supremum in absolute value differs from that of \(W\) by at most \(a\) on the conditioning event.

At each continuity point of the bridge maximum distribution the ratio thus converges to that CDF. The series is continuous for positive \(x\) by locally uniform convergence. Approximating any positive \(x\) by decreasing continuity points and using right continuity proves equality everywhere. Pairing opposite indices gives the formula.
\end{proof}

The reflection principle applied repeatedly between the two barriers \(\pm x\) gives this alternating image sum. It is distribution-free because the continuous \(F_0\) disappears under the probability integral transform.

\begin{proposition}[Cramér–von Mises expansion]\label{proposition-cramervon-mises-expansion}
If \(Z_1,Z_2,\ldots\) are independent \(N(0,1)\), then
\[
\int_0^1B(u)^2\,\mathrm{d}u
\overset d=
\sum_{k=1}^\infty\frac{Z_k^2}{\pi^2k^2}.
\]
\end{proposition}

\begin{proof}\label{proof-2}
The Brownian-bridge covariance operator on \(L_2[0,1]\) has kernel
\(K(s,t)=s\wedge t-st\). Its eigenfunctions and eigenvalues are
\[
e_k(t)=\sqrt2\sin(\pi kt),
\qquad
\lambda_k=(\pi^2k^2)^{-1}.
\]
The Karhunen–Loève expansion is
\(B=\sum_k\sqrt{\lambda_k}Z_ke_k\) in \(L_2\). Parseval's identity gives the result. \(\square\)
\end{proof}

### Composite parametric nulls

Now let \(H_0:F=F_\theta\) for some \(\theta\in\Theta\subset\mathbb R^p\), and estimate \(\theta\) from the same sample. Suppose
\[
\sqrt n(\hat\theta-\theta_0)
=\mathbb G_n\psi_{\theta_0}+o_p(1)
\]
and \(F_\theta(x)\) is differentiable with derivative
\(\dot F_{\theta_0}(x)\in\mathbb R^p\).

\begin{theorem}[fitted empirical process]\label{theorem-fitted-empirical-process}
Uniformly in \(x\),
\[
\sqrt n\{F_n(x)-F_{\hat\theta}(x)\}
=
\mathbb G_n
\left[
1_{(-\infty,x]}
-\dot F_{\theta_0}(x)^\top\psi_{\theta_0}
\right]
+o_p(1).
\]
Hence the limit is a centered Gaussian process with covariance obtained from the corrected functions inside the brackets.
\end{theorem}

\begin{proof}\label{proof-3}
Add and subtract \(F_{\theta_0}\):
\[
\sqrt n(F_n-F_{\hat\theta})
=\mathbb G_n1_{(-\infty,x]}
-\sqrt n(F_{\hat\theta}-F_{\theta_0}).
\]
Uniform differentiability gives
\[
\sqrt n\{F_{\hat\theta}(x)-F_{\theta_0}(x)\}
=
\dot F_{\theta_0}(x)^\top
\sqrt n(\hat\theta-\theta_0)+o_p(1).
\]
Insert the asymptotic linear representation and combine the two empirical-process terms. \(\square\)
\end{proof}

For an efficient maximum-likelihood estimator,
\[
\psi_{\theta_0}=I_{\theta_0}^{-1}\dot\ell_{\theta_0}.
\]
The correction subtracts the component of the raw bridge explained by movement along the fitted parametric model. Geometrically, it is a projection away from the score tangent space. The null law is therefore model dependent and is not the Kolmogorov distribution.

### Parametric bootstrap calibration

\begin{proposition}\label{proposition-parametric-bootstrap-calibration}
Suppose \(\hat\theta\to_p\theta_0\). For every deterministic sequence \(\theta_n\to\theta_0\), assume that under i.i.d. sampling from \(F_{\theta_n}\) the raw centered empirical CDF process and \(\sqrt n(\hat\theta-\theta_n)\) converge jointly to the same pair \((B,V)\) as at the truth. Assume also a uniform first-order expansion of the fitted CDF there in the supremum norm with derivative converging in operator norm to \(\dot F_{\theta_0}\). Then the following parametric bootstrap reproduces the fitted-process limit for continuous functionals of the scaled difference:

1. draw \(X_1^*,\ldots,X_n^*\) from \(F_{\hat\theta}\);
2. re-estimate \(\hat\theta^*\) in the bootstrap sample;
3. compute the statistic from \(F_n^*-F_{\hat\theta^*}\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-parametric-bootstrap-calibration}
Fix such a sequence of generating parameters. Add and subtract the generating CDF in the scaled difference. The first term is the raw centered process. The second is minus the fitted derivative times the scaled estimation error plus a negligible remainder, so the limit is \(B-\dot F_{\theta_0}V\) by joint convergence and continuity.

Along any subsequence of the actual estimates, take a further subsequence converging almost surely to \(\theta_0\). On each such path the conditional bootstrap experiment is the deterministic experiment just analyzed. Its bounded-Lipschitz distance to the limit therefore tends to zero almost surely on that further subsequence, proving convergence in probability. Apply the continuous mapping theorem for the statistic.
\end{proof}

Re-estimation is essential. Comparing \(F_n^*\) only with the fixed \(F_{\hat\theta}\) would simulate an unprojected bridge and therefore calibrate the wrong null law.

### Pearson chi-square as a finite empirical process

\begin{theorem}\label{theorem-pearson-chi-square-as-a-finite-empirical-process}
Let \(A_1,\ldots,A_k\) partition the sample space, with
\(p_j=P_0(A_j)>0\). Under \(P=P_0\),
\[
X_n^2
=
n\sum_{j=1}^k\frac{\{P_n(A_j)-p_j\}^2}{p_j}
\rightsquigarrow\chi_{k-1}^2.
\]
\end{theorem}

\begin{proof}\label{proof-4}
The multinomial central limit theorem gives
\[
\sqrt n(P_n(A_1)-p_1,\ldots,P_n(A_k)-p_k)^\top
\rightsquigarrow N_k(0,\operatorname{diag}(p)-pp^\top).
\]
After standardizing by \(\operatorname{diag}(p)^{-1/2}\), the covariance is the orthogonal projection onto the \((k-1)\)-dimensional complement of \((\sqrt{p_1},\ldots,\sqrt{p_k})^\top\). The squared Euclidean norm of the projected standard normal is \(\chi_{k-1}^2\). \(\square\)
\end{proof}

Estimating \(r\) regular parameters typically removes \(r\) further tangent directions and changes the degrees of freedom to \(k-1-r\).

### Local alternatives

\begin{proposition}\label{proposition-local-alternatives}
If a sequence of alternatives satisfies
\[
\sqrt n\{F_n^{(0)}(x)-F_0(x)\}\to\Delta(x)
\]
uniformly and the centered empirical fluctuation still converges to the null bridge, then
\[
\sqrt n\{\widehat F_n-F_0\}\rightsquigarrow B\circ F_0+\Delta.
\]
Consequently,
\[
D_n\rightsquigarrow\|B\circ F_0+\Delta\|_\infty,
\qquad
W_n^2\rightsquigarrow
\int(B\circ F_0+\Delta)^2\,\mathrm{d}F_0.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-local-alternatives}
Insert the generating CDF between the empirical and null CDFs. The resulting centered process converges by hypothesis and the deterministic summand converges uniformly. Slutsky gives the process claim. The supremum norm is Lipschitz, and the integral functional is continuous because \(|\int(u^2-v^2)\,\mathrm dF_0|\le\|u-v\|_\infty(\|u\|_\infty+\|v\|_\infty)\). Both conclusions follow by continuous mapping.
\end{proof}

The deterministic drift determines local power. Supremum tests respond to the largest standardized discrepancy, integrated-square tests aggregate diffuse departures, and Anderson–Darling gives greater leverage to tail drift. The choice of functional should therefore reflect the alternatives one wants the test to detect, not only the availability of a tabulated null law.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For observations 0.2 and 0.6 against uniformity, the positive CDF gaps just after jumps are 0.3 and 0.4. The negative gaps just before jumps are 0.2 and 0.1. Maximum absolute gap is 0.4.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace 0.6 by 0.9. Find the new maximum and its side.

\begin{hint}
Check both sides of both jumps.
\end{hint}

\begin{solution}
The positive gaps are 0.3 and 0.1. The negative gaps are 0.2 and 0.4, so the maximum is unchanged but now occurs as a left limit.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapters 17 and 19 on goodness of fit and the empirical process.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
