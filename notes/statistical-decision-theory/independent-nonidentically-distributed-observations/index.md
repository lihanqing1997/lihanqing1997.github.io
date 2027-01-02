---
layout: note-detail
breadcrumb_child_label_en: "26. Independent non-identically distributed observations"
breadcrumb_child_label_fr: "26. Observations indépendantes non identiquement distribuées"
breadcrumb_child_label_zh: "26. 独立但非同分布观测"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/approximation-by-exponential-families/"
note_next_url: "/notes/statistical-decision-theory/lower-bounds/"
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

**Learning goal.** Aggregate unequal information contributions.
{: .note-learning-goal}

Independent product experiments are not necessarily identically distributed. Different instruments, covariates, exposure times, or noise levels contribute unequal information. Hellinger tensorization and triangular-array central limit theorems replace the single-distribution i.i.d. argument.

### Triangular product experiments

\begin{definition}\label{definition-triangular-product-experiments}
A triangular product experiment has
\[
P_{n,\theta}
=
\bigotimes_{i=1}^{m_n}P_{ni,\theta}.
\]
Relative to \(\theta_0\),
\[
\log\frac{\mathrm{d}P_{n,\theta}}
{\mathrm{d}P_{n,\theta_0}}
=
\sum_{i=1}^{m_n}
\log\frac{\mathrm{d}P_{ni,\theta}}
{\mathrm{d}P_{ni,\theta_0}}.
\]
\end{definition}

Independence gives additive log likelihoods, additive KL divergences, and multiplicative Hellinger affinities. It does not guarantee a Gaussian limit: one must ensure no component remains macroscopically influential.

### Infinitesimal arrays

\begin{definition}\label{definition-infinitesimal-arrays}
For a fixed parameter pair
\((\theta,\theta')\), the product array is Hellinger infinitesimal if
\[
\max_{1\leq i\leq m_n}
H^2(P_{ni,\theta},P_{ni,\theta'})
\longrightarrow0.
\]
\end{definition}

This prevents one observation from separating the hypotheses by itself. A bound on the sum of Hellinger distances alone need not identify a unique limit. We next give sufficient conditions for Gaussian likelihood fluctuations.
### Componentwise quadratic mean expansions

Suppose each component has a local square-root expansion
\[
\sqrt{\frac{\mathrm{d}P_{ni,\theta_0+t}}
{\mathrm{d}P_{ni,\theta_0}}}
=
1+\frac12t^\top\dot\ell_{ni}+r_{ni}(t)
\quad\text{in }L_2(P_{ni,\theta_0}),
\]
with
\[
E_{\theta_0}\dot\ell_{ni}=0,
\qquad
I_{ni}=E_{\theta_0}
(\dot\ell_{ni}\dot\ell_{ni}^\top).
\]
Let
\[
I_n=\sum_{i=1}^{m_n}I_{ni}.
\]

\begin{theorem}[triangular LAN]\label{theorem-triangular-lan}
Assume \(I_n\) is nonsingular and choose local shifts
\[
t_n=I_n^{-1/2}h.
\]
Suppose:

1. for every fixed \(h\), the shifts are admissible, the shifted laws are absolutely continuous with respect to the null component laws, and \(\sum_i E_0 r_{ni}(t_n)^2\to0\);
2. for every \(\varepsilon>0\),     \[     \sum_{i=1}^{m_n}     E_{\theta_0}\!\left[       \|I_n^{-1/2}\dot\ell_{ni}\|^2       1\{\|I_n^{-1/2}\dot\ell_{ni}\|>\varepsilon\}     \right]\to0;     \]
3. the components within each row are independent. The normalization below follows from the definition of \(I_n\): \[     I_n^{-1/2}     \left(\sum_iI_{ni}\right)     I_n^{-1/2}=I_p.     \]

Then
\[
\log\frac{\mathrm{d}P_{n,\theta_0+I_n^{-1/2}h}}
{\mathrm{d}P_{n,\theta_0}}
=
h^\top\Delta_n-\frac12\|h\|^2+o_p(1),
\]
where
\[
\Delta_n
=
\sum_i I_n^{-1/2}\dot\ell_{ni}
\rightsquigarrow N_p(0,I_p).
\]
\end{theorem}

\begin{proof}
Fix \(h\) and abbreviate \(a_i=t_n^\top\dot\ell_{ni}\), \(r_i=r_{ni}(t_n)\), \(s_i=a_i/2+r_i\). The scores are centered and \(\sum_i E_0 a_i^2=\|h\|^2\). Cauchy–Schwarz transfers the displayed Lindeberg condition to every projection \(a_i\). The triangular-array central limit theorem and Cramér–Wold therefore give the stated vector limit.

For any \(\delta>0\), the union bound gives \(P_0(\max_i |a_i|>\delta)\le\delta^{-2}\sum_i E_0[a_i^2 1_{\{|a_i|>\delta\}}]\to0\). The sum of the discarded squares tends to zero in mean. The retained sum of squares has variance at most \(\delta^2\sum_i E_0 a_i^2\) by independence. Apply Chebyshev and then send \(\delta\) to zero. This proves \(\sum_i a_i^2\to\|h\|^2\) in probability.

The remainder assumption implies \(\sum_i r_i^2=o_P(1)\) by Markov, hence also \(\max_i|s_i|=o_P(1)\). Cauchy–Schwarz for the cross terms shows \(\sum_i s_i^2=\|h\|^2/4+o_P(1)\) and \(\sum_i E_0s_i^2=\|h\|^2/4+o(1)\). Moreover the variance of \(\sum_i(r_i-E_0r_i)\) is bounded by \(\sum_i E_0r_i^2\to0\). Since \(E_0(1+s_i)^2=1\), we have \(2E_0r_i=-E_0s_i^2\).

On the event \(\max_i |s_i|\le1/2\), Taylor expansion gives
\[
2\sum_i\log(1+s_i)=h^\top\Delta_n+2\sum_i r_i-\sum_i s_i^2+R_n,
\qquad |R_n|\le C\max_i|s_i|\sum_i s_i^2.
\]
The event has probability tending to one and the error vanishes. The centered remainders vanish as above. The mean term and the negative squared term each contribute \(-\|h\|^2/4\), giving the claimed drift.
\end{proof}

### Heteroscedastic normal regression

\begin{example}\label{example-heteroscedastic-normal-regression}
Let
\[
Y_{ni}=x_{ni}^\top\beta+\varepsilon_{ni},
\qquad
\varepsilon_{ni}\sim N(0,\sigma_{ni}^2)
\]
independently, with known variances. The score and information are
\[
\dot\ell_{ni}
=\frac{x_{ni}\varepsilon_{ni}}{\sigma_{ni}^2},
\qquad
I_n=\sum_i\frac{x_{ni}x_{ni}^\top}{\sigma_{ni}^2}.
\]
If
\[
\max_i
\left\|
I_n^{-1/2}\frac{x_{ni}}{\sigma_{ni}}
\right\|\to0,
\]
no design point dominates, and LAN holds at rate \(I_n^{1/2}\). The efficient estimator is weighted least squares.
\end{example}

### Information accumulation at unequal rates

Different parameter directions can accumulate information at different rates. A matrix normalization \(r_n\), not a scalar \(\sqrt n\), is then natural:
\[
r_n^{-\top}I_nr_n^{-1}\to I.
\]
Weak identification appears when one eigenvalue of \(I_n\) grows slowly or remains bounded; the corresponding local scale is wider and may have a nonstandard limit.

### Gaussian versus jump limits

For infinitesimal independent likelihood increments, the possible limits are governed by a Lévy–Khintchine decomposition. A Lindeberg condition removes jumps and yields LAN. If rare increments retain finite total intensity, a Poisson or compound-Poisson component survives. Thus “independent and numerous” is not enough for Gaussianity; the tail allocation of likelihood information determines the limit experiment.

### Decision consequences

Once the triangular experiment converges to a Gaussian shift with information \(I\), the same local asymptotic minimax and convolution theorems apply. The proof depends only on likelihood-ratio convergence, not on identical distributions. What changes is the construction and estimation of the accumulated information matrix.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Independent normals with common mean and variances 1 and 4 contribute precisions 1 and \(1/4\). Their precision-weighted mean has variance \(4/5\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if observation \(i\) has variance \(i^2\)?

\begin{hint}
Test the information series.
\end{hint}

\begin{solution}
Total information is \(\sum_{i\le n}i^{-2}\), bounded by \(1+\int_1^\infty x^{-2}\mathrm dx=2\). The weighted mean has variance at least \(1/2\), so its normal error cannot concentrate at zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 7 on likelihood expansions. Identify which steps require identical distributions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
