---
layout: note-detail
breadcrumb_child_label_en: "21. Stable and infinitely divisible laws"
breadcrumb_child_label_fr: "21. Lois stables et infiniment divisibles"
breadcrumb_child_label_zh: "21. 稳定律与无限可分律"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/poisson-convergence-processes/"
note_next_url: "/notes/probability-theory/filtrations-stopping-times/"
note_kind: chapter
note_chapter: 21
---
{% capture lesson %}

**Learning goal.** Construct an infinitely divisible law from jumps and track the effect of the truncation convention.
{: .note-learning-goal}

Infinitely divisible laws are precisely the possible weak limits of sums from infinitesimal independent arrays. Stable laws are the self-similar fixed points of such summation. Together they extend Gaussian limit theory to jump limits and heavy tails, and they provide the one-time marginals of Levy processes.

### Convolution roots and examples

\begin{definition}\label{definition-convolution-roots-and-examples}
A probability law \(\mu\) on \(\mathbb R^d\) is *infinitely divisible* if, for every \(n\ge1\), there is a law \(\mu_n\) such that
\[
\mu=\mu_n^{*n}.
\]
Equivalently, a random vector \(X\sim\mu\) can, for every \(n\), be represented in distribution as a sum of \(n\) i.i.d. random vectors.
\end{definition}

\begin{example}\label{example-convolution-roots-and-examples}
Gaussian laws are infinitely divisible because
\[
N_d(m,\Sigma)
=
\mathcal L\!\left(\sum_{k=1}^nY_k\right),
\qquad
Y_k\stackrel{\mathrm{i.i.d.}}{\sim}
N_d(m/n,\Sigma/n).
\]
Poisson laws are infinitely divisible by additivity of independent Poisson variables.
\end{example}

\begin{proposition}[compound Poisson law]\label{proposition-compound-poisson-law}
Let
\(N\sim\operatorname{Poisson}(\lambda)\), let \(Y_j\) be i.i.d. with law \(Q\), independent of \(N\), and put
\(X=\sum_{j=1}^NY_j\). Then
\[
\mathbb Ee^{it^\top X}
=\exp\left\{\lambda\int_{\mathbb R^d}
(e^{it^\top x}-1)Q(\mathrm{d} x)\right\},
\]
and the law of \(X\) is infinitely divisible.
\end{proposition}

\begin{proof}
Conditional on \(N\),
\[
\mathbb E[e^{it^\top X}\mid N]
=\varphi_Q(t)^N.
\]
Taking expectation and using the Poisson generating function gives
\[
\mathbb E\varphi_Q(t)^N
=\exp\{\lambda(\varphi_Q(t)-1)\}.
\]
Dividing \(\lambda\) by \(n\) produces an \(n\)th convolution root.
\end{proof}

### The Levy-Khintchine representation

\begin{definition}\label{definition-the-levy-khintchine-representation}
A measure \(\nu\) on
\(\mathbb R^d\setminus\{0\}\) is a Levy measure if
\[
\int_{\mathbb R^d}(1\wedge\|x\|^2)\nu(\mathrm{d} x)<\infty.
\]
It may have infinite mass near zero, but only enough small-jump mass for the truncated second moment to remain finite.
\end{definition}

\begin{theorem}[Levy-Khintchine]\label{theorem-levy-khintchine}
A law on
\(\mathbb R^d\) is infinitely divisible if and only if its characteristic function is
\[
\varphi(t)=e^{\psi(t)},
\]
where
\[
\psi(t)
=it^\top b-\frac12t^\top At
+\int_{\mathbb R^d}
\left(e^{it^\top x}-1-it^\top x\,1_{\{\|x\|\le1\}}\right)
\nu(\mathrm{d} x). \tag{LK}
\]
Here \(b\in\mathbb R^d\), \(A\) is symmetric nonnegative definite, and \(\nu\) is a Levy measure. For the fixed truncation \(x1_{\{\|x\|\le1\}}\), the triplet \((b,A,\nu)\) is unique.
\end{theorem}
{: data-result-status="external"}

\begin{proof}[Construction and the classification theorem.]
**Construction.** Restrict \(\nu\) to \(\epsilon<\|x\|\le R\). Its mass is finite by the integrability condition. The integral is the exponent of a compound Poisson sum with this intensity and normalized jump law, translated by minus the integral of \(x\) over the retained unit ball (zero intensity gives the zero sum). Add an independent Gaussian with mean \(b\) and covariance \(A\). For \(\|t\|\le M\) the integrand is bounded by \(M^2\|x\|^2/2\) inside the unit ball and two outside. Dominated convergence therefore gives a limit exponent continuous at zero. Lévy continuity supplies its law. Repeating with the triplet divided by any integer \(m\ge1\) gives a law whose \(m\)-fold convolution has the original transform, proving divisibility.

**Classification input.** For necessity and uniqueness we use Sato, *Lévy Processes and Infinitely Divisible Distributions*, Theorem 8.1. Its classification of infinitely divisible Euclidean probability laws, beyond the construction here, gives precisely one drift, positive semidefinite Gaussian matrix and measure with no mass at zero and finite integral of \(1\wedge\|x\|^2\) for the displayed truncation. The law in the reverse direction is infinitely divisible on \(\mathbb R^d\), so the theorem applies directly. No moment assumption on the law is needed.
\end{proof}

The three terms have distinct probabilistic meanings: \(b\) is deterministic drift, \(A\) is continuous Gaussian fluctuation, and \(\nu\) records jump intensity by size and direction. Changing the truncation convention changes \(b\), but not \(A\), \(\nu\), or the law.

### Limits of infinitesimal arrays

\begin{theorem}\label{theorem-limits-of-infinitesimal-arrays}
Every weak limit of row sums of an infinitesimal row-wise independent triangular array is infinitely divisible. Conversely, every infinitely divisible law arises as such a limit.
\end{theorem}
{: data-result-status="external"}

\begin{proof}[Limit theorem and proof of the converse.]
For necessity use the infinitesimal-array limit theorem (Kallenberg, *Foundations of Modern Probability*, 2nd ed., Corollary 15.27, limit laws for null arrays). Its classification input is that for rows of independent summands with maximal probability of exceeding any fixed positive radius tending to zero, every weak limit of their sums is infinitely divisible. Here independence is required within each row only. The maximal probability condition is exactly infinitesimality. Identically distributed blocks cannot be assumed for a heterogeneous row.

For the converse use the triplet above. In row \(n\) take \(n\) independent variables with exponent \(\psi/n\). Multiplying their transforms gives \(e^\psi\) exactly. Each entry converges in law to zero by the continuity theorem since its transform tends to one. All entries have the same law within each row, so the maximum tail probability tends to zero at each positive radius by Portmanteau.
\end{proof}

### Stable laws

\begin{definition}\label{definition-stable-laws}
A nondegenerate law is stable if, for independent copies \(X_1,X_2\) and every \(a,b>0\), there exist \(c>0\) and \(d\in\mathbb R\) such that
\[
aX_1+bX_2\stackrel d=cX+d.
\]
It is strictly stable if \(d\) can always be chosen as zero.
\end{definition}

\begin{theorem}[one-dimensional parameterization]\label{theorem-one-dimensional-parameterization}
A nondegenerate stable law has an index \(\alpha\in(0,2]\), scale \(\sigma>0\), skewness \(\beta\in[-1,1]\), and location \(\mu\in\mathbb R\). In a standard parameterization, for \(\alpha\ne1\),
\[
\varphi(t)
=
\exp\!\left\{
i\mu t-\sigma^\alpha|t|^\alpha
\left(1-i\beta\,\operatorname{sgn}(t)
\tan\frac{\pi\alpha}{2}\right)
\right\},
\]
while for \(\alpha=1\),
\[
\varphi(t)
=
\exp\!\left\{
i\mu t-\sigma|t|
\left(1+i\beta\frac2\pi\operatorname{sgn}(t)\log|t|\right)
\right\}.
\]
For i.i.d. copies, \(X_1+\cdots+X_n\) has the same stable shape after scaling by \(n^{1/\alpha}\), with a location adjustment when necessary.
\end{theorem}
{: data-result-status="external"}

\begin{proof}[Classification and its consequences.]
The classification of stable laws is an external input here (Sato, Chapter 3, §14, stable distributions). In dimension one a nondegenerate stable law has the two displayed characteristic forms, with the logarithm at index one interpreted by continuity at zero. At index two the skewness parameter is immaterial. We verify the scaling consequence, including the exceptional shift.

Write \(c=n^{1/\alpha}\). Independence gives exponent \(n\psi(t)\) for the sum. For \(\alpha\ne1\), \(c^\alpha=n\) and the sign is unchanged, so \(n\psi(t)-\psi(ct)=i(n-c)\mu t\). Thus the sum has law \(cX+(n-c)\mu\). At \(\alpha=1\), substituting \(\log|nt|=\log n+\log|t|\) leaves \(n\psi(t)-\psi(nt)=it(2/\pi)\beta\sigma n\log n\). This gives the required extra translation by uniqueness of transforms.
\end{proof}

\begin{example}[Examples]\label{example-examples}
The Gaussian law is stable with
\(\alpha=2\). The standard Cauchy law has \(\alpha=1\), \(\beta=0\), and characteristic function \(e^{-|t|}\). A one-sided Levy distribution has \(\alpha=1/2\) and maximal positive skewness. Except in a few cases, stable densities have no elementary closed form even though their characteristic functions are explicit.
\end{example}

### Domains of attraction and regular variation

\begin{theorem}[generalized central limit theorem]\label{theorem-generalized-central-limit-theorem}
If there exist constants \(a_n>0\), \(b_n\in\mathbb R\) such that
\[
\frac{X_1+\cdots+X_n-b_n}{a_n}\Rightarrow Z
\]
for i.i.d. \(X_i\) and a nondegenerate \(Z\), then \(Z\) is stable. Conversely, every stable law occurs as such a limit.
\end{theorem}

\begin{proof}
Split a sum of \(mn\) observations into \(m\) independent blocks of size \(n\). Any weak limit of the normalized full sum must agree, after the induced scaling and centering, with a sum of \(m\) independent copies of the block limit. To justify that scaling step, use convergence of types (Feller, Vol. II, Chapter XVII): if \(Y_n\Rightarrow Y\) and \(c_nY_n+d_n\Rightarrow W\), with \(c_n>0\) and both limits nondegenerate, then \(W\) is a positive affine image of \(Y\). Here \(Y_n\) is the sum of the independently normalized blocks and \(c_n=a_n/a_{mn}\), \(d_n=(mb_n-b_{mn})/a_{mn}\). Its limit is the sum of \(m\) independent copies of \(Z\), nondegenerate because a transform of modulus less than one somewhere retains this property under powers. Hence every integer convolution power has the same type. For unequal weights, use the equivalent convolution-power criterion for stability (Sato, §13). Conversely, sums of i.i.d. stable variables reproduce the same law under their defining normalization.
\end{proof}

\begin{proposition}[heavy-tail domain of attraction]\label{proposition-heavy-tail-domain-of-attraction}
Suppose, for some \(\alpha\in(0,2)\) and slowly varying \(L\),
\[
\frac{P(X>x)}{x^{-\alpha}L(x)}\to c_+,\qquad \frac{P(X<-x)}{x^{-\alpha}L(x)}\to c_-,
\]
with \(c_++c_->0\). Choose \(a_n\) so that
\(nP(|X|>a_n)\to1\), and take \(b_n=nE[X1_{\{|X|\le a_n\}}]\). Then
\[
\frac{S_n-b_n}{a_n}\Rightarrow Z_\alpha
\]
for an \(\alpha\)-stable law whose skewness is determined by
\(c_+\) and \(c_-\).
\end{proposition}
{: data-result-status="external"}

\begin{proof}[Verification of the domain-of-attraction criterion.]
Use the stable domain-of-attraction criterion (Feller, Vol. II, Chapter XVII, §5). For i.i.d. real summands with two-sided tail regularly varying with exponent \(-\alpha\), \(0<\alpha<2\), and convergent right-tail proportion, it gives the stable limit at unit total tail scaling with truncated centering, up to location. This general classification is used as a prerequisite. Adding the two hypotheses gives \(P(|X|>x)\sim(c_++c_-)x^{-\alpha}L(x)\). Dividing gives limiting right-tail share \(p=c_+/(c_++c_-)\). For fixed \(y>0\), slow variation now gives \(nP(X>a_n y)\to p y^{-\alpha}\) and left-tail analogue \((1-p)y^{-\alpha}\). These determine skewness \(2p-1\), while the specified centering fixes the drift convention.
\end{proof}

\begin{remark}\label{remark-domains-of-attraction-and-regular-variation}
For a non-Gaussian
\(\alpha\)-stable variable,
\[
\mathbb E|X|^p<\infty\quad\Longleftrightarrow\quad0<p<\alpha.
\]
Thus variance is infinite whenever \(\alpha<2\), and the mean is absent when \(\alpha\le1\) even when a symmetric principal value exists. The normalization \(n^{1/\alpha}\), modified by a slowly varying factor, replaces \(\sqrt n\).
\end{remark}

### Levy processes

\begin{theorem}\label{theorem-levy-processes}
A stochastic process
\((L_t)_{t\ge0}\) with stationary independent increments, \(L_0=0\), and stochastic continuity satisfies
\[
\mathbb Ee^{iu^\top L_t}=e^{t\psi(u)}
\]
for a Levy-Khintchine exponent \(\psi\). Conversely, every Levy triplet defines such a process with a cadlag modification.
\end{theorem}
{: data-result-status="external"}

\begin{proof}[Characteristic functions and the existence theorem.]
Split \([0,1]\) into \(n\) equal intervals. The increments are independent copies, proving infinite divisibility at time one. Its transform is \(e^\psi\) by (LK). The time \(1/n\) transform divided by \(e^{\psi/n}\) is continuous in frequency, has \(n\)-th power one, and equals one at zero. Connectedness forces it to be one everywhere. Multiplication gives the result at rational times and stochastic continuity extends it to all times by convergence of bounded continuous tests.

Conversely the triplet scaled by \(t\) gives laws with transforms \(e^{t\psi}\). They form a convolution semigroup by multiplication and converge to the point mass at zero as \(t\downarrow0\). Independent increments drawn with these interval laws are consistent under deleting times because adjacent increments add by convolution. Kolmogorov extension gives a process, and the small-time limit gives stochastic continuity. For path regularization use the càdlàg modification theorem for stochastically continuous independent-increment processes (Sato, Chapter 2, Lévy process construction). The constructed process starts at zero and meets these hypotheses.
\end{proof}

Brownian motion corresponds to a purely Gaussian triplet; a Poisson process to a finite jump measure; and a stable Levy process to a homogeneous jump measure. This decomposition is the jump-process analogue of separating drift, quadratic variation, and compensated noise in stochastic calculus.

\begin{workedexample}[A compensated unit jump]\label{application-21}
For jump measure \(\lambda\delta_1\), zero Gaussian part and zero drift, the exponent is \(\lambda(e^{it}-1-it)\). This gives \(N-\lambda\) for \(N\sim\mathrm{Poisson}(\lambda)\), since the unit jump lies inside the compensation region.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-21}
What drift represents \(2N\) under the same cutoff? What if the cutoff includes two?

\begin{hint}
Compare the two characteristic exponents.
\end{hint}

\begin{solution}
The exponent must be \(\lambda(e^{2it}-1)\). With cutoff one and jump measure \(\lambda\delta_2\) there is no compensation, so the drift is zero. Including two subtracts \(2it\lambda\), which must be offset by drift \(2\lambda\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Sato, *Lévy Processes and Infinitely Divisible Distributions*, Chapter 2.
- Sato, Lévy Processes and Infinitely Divisible Distributions, Chapter 3, for stable laws.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
