---
layout: note-detail
breadcrumb_child_label_en: "19. Poisson and infinitely divisible experiments"
breadcrumb_child_label_fr: "19. Expériences de Poisson et infiniment divisibles"
breadcrumb_child_label_zh: "19. 泊松与无限可分实验"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/shrinkage-and-invariance/"
note_next_url: "/notes/statistical-decision-theory/global-asymptotic-normality/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Calculate the distance between two Poisson counts.
{: .note-learning-goal}

Gaussian limits arise from many small centered contributions. Rare events retain their discreteness and lead instead to Poisson, compound-Poisson, or more general infinitely divisible experiments. Their likelihood ratios have exponential form, but their local geometry is not quadratic.

### Poisson random measures

\begin{definition}\label{definition-poisson-random-measures}
A Poisson random measure
\(N\) on \((S,\mathcal S)\) with \(\sigma\)-finite mean measure \(\mu\), written
\(N\sim\operatorname{PRM}(\mu)\), satisfies:

1. \(N(A)\sim\operatorname{Poisson}\{\mu(A)\}\) when \(\mu(A)<\infty\);
2. counts on disjoint sets are independent.
\end{definition}

\begin{proposition}[Laplace functional]\label{proposition-laplace-functional}
For measurable \(f\geq0\),
\[
E_\mu\exp\left\{-\int f\,\mathrm{d}N\right\}
=
\exp\left\{
-\int(1-e^{-f})\,\mathrm{d}\mu
\right\}.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-laplace-functional}
For a nonnegative simple function \(\sum_j a_j1_{A_j}\) on disjoint finite-intensity sets, independence factors the transform. The Poisson series gives \(E e^{-a_jN(A_j)}=\exp\{\mu(A_j)(e^{-a_j}-1)\}\). Multiply and rewrite the exponent as the integral. For a sigma-finite intensity increase simple functions on finite-mass supports to \(f\). The exponential on the left is bounded by one and converges pointwise. On the right apply monotone convergence to \(1-e^{-f}\), allowing an infinite integral.
\end{proof}

The Laplace functional characterizes the law and plays the role of a moment-generating function for point processes.

### Poisson likelihood ratios

\begin{theorem}\label{theorem-poisson-likelihood-ratios}
Let
\(N\sim\operatorname{PRM}(\mu_0)\), and suppose
\(\mu_\theta\ll\mu_0\) with density \(\lambda_\theta>0\) and
\(\int|\lambda_\theta-1|\,\mathrm{d}\mu_0<\infty\). Then
\[
\log\frac{\mathrm{d}P_{\mu_\theta}}
{\mathrm{d}P_{\mu_0}}(N)
=
\int\log\lambda_\theta\,\mathrm{d}N
-\int(\lambda_\theta-1)\,\mathrm{d}\mu_0.
\]
\end{theorem}

\begin{proof}\label{proof-1}
For a simple function
\(\lambda_\theta=\sum_jc_j1_{A_j}\) on disjoint sets, the counts are independent Poisson variables. The ratio of their mass functions is
\[
\prod_j
c_j^{N(A_j)}
e^{-\mu_0(A_j)(c_j-1)},
\]
whose logarithm is the displayed integral. Approximate a general density by simple functions and use the Poisson Laplace functional to pass to the limit. \(\square\)
\end{proof}

### Hellinger geometry of Poisson laws

\begin{theorem}\label{theorem-hellinger-geometry-of-poisson-laws}
For Poisson random measures with mean measures \(\mu\) and \(\nu\),
\[
\rho(P_\mu,P_\nu)
=
\exp\left\{
-\frac12\int
\left(
\sqrt{\frac{\mathrm{d}\mu}{\mathrm{d}\lambda}}
-
\sqrt{\frac{\mathrm{d}\nu}{\mathrm{d}\lambda}}
\right)^2
\mathrm{d}\lambda
\right\},
\]
where \(\lambda\) dominates \(\mu,\nu\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-hellinger-geometry-of-poisson-laws}
First take finite intensities and use reference measure \(\lambda=\mu+\nu\) with densities \(p,q\). Conditional on \(k\) points the locations have the normalized intensity law. Multiplying by the Poisson count mass gives the symmetric joint density \(e^{-\mu(S)}\prod_i p(x_i)/k!\) on the \(k\)-point component relative to \(\lambda^k\), and likewise for \(q\). The density ratio depends only on the point measure, so ordering loses no affinity. Integrating the square root of the product and summing gives
\[
e^{-(\mu(S)+\nu(S))/2}\sum_{k=0}^\infty\frac{(\int\sqrt{pq}\,\mathrm d\lambda)^k}{k!}
=\exp\{-\tfrac12\int(\sqrt p-\sqrt q)^2\,\mathrm d\lambda\}.
\]
For sigma-finite intensities exhaust the space by sets of finite combined mass. With the average of the two process laws as reference, restricted densities are conditional expectations of the full densities on the increasing observation fields. These densities are bounded by two and converge almost surely by martingale convergence since the fields generate the observations. Dominated convergence gives convergence of affinities. The exponent integrals increase to the full integral. Changing the dominating intensity cancels the common square-root density factor after squaring and integrating.
\end{proof}

Thus the square roots of intensity measures determine the Hellinger geometry. Independent superposition adds intensities, while restrictions to disjoint regions factor the experiment.

### Rare Bernoulli events

\begin{theorem}[law of small numbers]\label{theorem-law-of-small-numbers}
Let
\(X_{n1},\ldots,X_{nn}\) be independent Bernoulli variables with probabilities \(p_{ni}\), and suppose
\[
\max_i p_{ni}\to0,
\qquad
\sum_{i=1}^np_{ni}\to\lambda.
\]
Then
\[
\sum_{i=1}^nX_{ni}\rightsquigarrow\operatorname{Poisson}(\lambda).
\]
\end{theorem}

\begin{proof}\label{proof-2}
The probability-generating function is
\[
\prod_i\{1+p_{ni}(z-1)\}.
\]
Its logarithm equals
\[
(z-1)\sum_ip_{ni}
+O\!\left(\sum_ip_{ni}^2\right).
\]
Since \(\sum_ip_{ni}^2\leq(\max_ip_{ni})\sum_ip_{ni}\to0\), the limit is
\(\exp\{\lambda(z-1)\}\), the Poisson generating function. \(\square\)
\end{proof}

\begin{example}[boundary experiment]\label{example-boundary-experiment}
If
\(X_i\sim\operatorname{Bernoulli}(\theta/n)\), \(\theta\geq0\), then
\[
N_n=\sum_iX_i\rightsquigarrow\operatorname{Poisson}(\theta).
\]
The statistic \(N_n\) is sufficient, so the full binary experiment converges to a Poisson count experiment. The parameter rate is \(n^{-1}\), not \(n^{-1/2}\), and the limit is discrete even though the sample size diverges.
\end{example}

### Marked and compound-Poisson limits

If each rare event carries a mark \(Y\) with law \(F\), the point process converges to a marked Poisson process. Sums of marks have a compound-Poisson law:
\[
S=\sum_{j=1}^NY_j,
\qquad
N\sim\operatorname{Poisson}(\lambda).
\]
Its characteristic function is
\[
Ee^{itS}
=\exp\left\{
\lambda\int(e^{ity}-1)F(\mathrm{d}y)
\right\}.
\]
Change-point likelihoods and threshold estimators often have compound-Poisson local limits because crossing a local boundary changes only finitely many observations asymptotically.

### Infinitely divisible experiments

\begin{definition}\label{definition-infinitely-divisible-experiments}
A distribution is infinitely divisible if, for every \(m\), it is the law of a sum of \(m\) i.i.d. variables. Its characteristic exponent has Lévy–Khintchine form
\[
\log Ee^{itX}
=
itb-\frac12\sigma^2t^2
+\int_{\mathbb R}
\left(e^{itx}-1-itx1_{\{|x|\leq1\}}\right)\nu(\mathrm{d}x),
\]
where \(\nu\) is a Lévy measure.
\end{definition}

The Gaussian component represents accumulated small fluctuations; the Lévy measure represents jumps. Limit experiments with independently scattered infinitely divisible likelihood processes extend both Gaussian and Poisson cases.

### Decision transfer from non-Gaussian limits

Once likelihood-ratio vectors converge to a Poisson or infinitely divisible experiment, the same finite-prior argument used in local asymptotic minimax theory transfers its Bayes risks as lower bounds. The optimal procedure may be discrete, asymmetric, or threshold based; forcing a quadratic Gaussian approximation would give the wrong local risk benchmark.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Rates 1 and 4 have square-root difference one, giving affinity \(e^{-1/2}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Double both exposure times. How does affinity change?

\begin{hint}
Scale each mean before taking square roots.
\end{hint}

\begin{solution}
The new squared difference is two. The affinity is \(e^{-1}\), equal to the product for two independent exposures.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Kingman (1993), *Poisson Processes*, Chapter 3. Compare Laplace transforms of sums over points with likelihoods of the entire process.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
