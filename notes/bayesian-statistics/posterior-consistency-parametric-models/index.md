---
layout: note-detail
breadcrumb_child_label_en: "16. Posterior consistency in parametric models"
breadcrumb_child_label_fr: "16. Consistance postérieure dans les modèles paramétriques"
breadcrumb_child_label_zh: "16. 参数模型中的后验一致性"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/variational-bayes-kl-projections/"
note_next_url: "/notes/bayesian-statistics/local-asymptotic-normality-laplace-approximation/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Test whether the prior can reach the truth.
{: .note-learning-goal}

Posterior consistency means that the posterior eventually concentrates near the data-generating parameter. In parametric models, the key ingredients are identifiability, prior mass near the truth, and likelihood separation away from it.

### Consistency neighborhoods

A topology on the parameter or model space determines what it means to learn the truth.

\begin{definition}\label{definition-consistency-neighborhoods}
For data \(X^{(n)}\sim P_{\theta_0}^{(n)}\), the posterior is consistent at \(\theta_0\) if for every neighborhood \(U\) of \(\theta_0\),
\[
\Pi(U^c\mid X^{(n)})\to0
\]
in \(P_{\theta_0}^{(n)}\)-probability or almost surely.
\end{definition}

\begin{definition}\label{definition-consistency-neighborhoods-2}
A prior has Kullback-Leibler support at \(\theta_0\) if every set \(\{\theta:K(P_{\theta_0},P_\theta)<\varepsilon\}\) has positive prior mass.
\end{definition}

### Likelihood separation

Away from the truth, likelihood ratios should decay exponentially.

\begin{proposition}\label{proposition-likelihood-separation}
In an iid dominated model, if \(K(P_{\theta_0},P_\theta)>0\), then
\[
\frac1n\log\frac{p_\theta^{(n)}(X^{(n)})}{p_{\theta_0}^{(n)}(X^{(n)})}
\to -K(P_{\theta_0},P_\theta)
\]
almost surely under \(P_{\theta_0}\).
\end{proposition}

\begin{proof}
The left side is the empirical average of \(\log\{p_\theta(X_i)/p_{\theta_0}(X_i)\}\). The strong law of large numbers gives its expectation, which is \(-K(P_{\theta_0},P_\theta)\).
\end{proof}

### Finite-cover consistency argument

Compactness can turn pointwise likelihood separation into uniform separation.

\begin{theorem}\label{theorem-finite-cover-consistency-argument}
If every closed set away from \(\theta_0\) can be covered by finitely many likelihood-separated neighborhoods, and the prior puts positive mass in every KL neighborhood of \(\theta_0\), then the posterior is consistent at \(\theta_0\).
\end{theorem}

\begin{proof}
The posterior numerator over the bad set is bounded by a finite sum of exponentially small likelihood ratios. The denominator is bounded below by the likelihood integrated over a KL neighborhood, which decays no faster than \(\exp\{-n\varepsilon\}\) with high probability. Choosing the separation larger than \(\varepsilon\) forces the posterior bad mass to vanish.
\end{proof}

### Nonidentifiability

If two parameters generate the same distribution, consistency can only hold for equivalence classes.

\begin{remark}\label{remark-nonidentifiability}
Bayesian consistency is a statement about the sampling distributions supported by the prior. If the map \(\theta\mapsto P_\theta\) is not injective, the posterior may concentrate on the set of observationally equivalent parameters rather than on a single point.
\end{remark}

### Kullback-Leibler neighborhoods

\begin{definition}\label{definition-kullback-leibler-neighborhoods}
For iid data from \(P_{\theta_0}\), a Kullback-Leibler neighborhood is
\[
B_{\mathrm{KL}}(\theta_0,\varepsilon)
=\left\{
\theta:
K(P_{\theta_0},P_\theta)<\varepsilon,\quad
V(P_{\theta_0},P_\theta)<\varepsilon
\right\},
\]
where
\[
K(P_0,P)=E_0\log\frac{p_0}{p},
\qquad
V(P_0,P)=E_0\left(
\log\frac{p_0}{p}-K(P_0,P)
\right)^2.
\]
\end{definition}

The KL condition keeps the likelihood from being exponentially too small near truth; the variance condition controls fluctuations of its log.

### A compact-parametric consistency theorem

\begin{theorem}\label{theorem-a-compact-parametric-consistency-theorem}
Let \(\Theta\) be compact, let
\(\theta\mapsto p_\theta(x)\) be suitably continuous, and suppose:

1. \(P_{\theta_0}\) is identifiable;
2. the prior assigns positive mass to every neighborhood of \(\theta_0\);
3. for every neighborhood \(U\) of \(\theta_0\), there exist tests \(\phi_n\) such that \[ P_{\theta_0}^{n}\phi_n\to0, \qquad \sup_{\theta\in U^c}P_\theta^n(1-\phi_n) \le e^{-c_Un}. \]

Then
\[
\Pi(U^c\mid X_{1:n})\xrightarrow{P_{\theta_0}}0
\]
for every neighborhood \(U\).
\end{theorem}

\begin{proof}
Write the posterior numerator outside \(U\) as
\[
N_n=\int_{U^c}
\prod_{i=1}^n\frac{p_\theta(X_i)}{p_{\theta_0}(X_i)}
\Pi(\mathrm{d}\theta).
\]
Multiplying by \(1-\phi_n\) and taking \(P_{\theta_0}\)-expectation, Fubini and change of measure give
\[
E_{\theta_0}\{(1-\phi_n)N_n\}
=\int_{U^c}P_\theta^n(1-\phi_n)\Pi(\mathrm{d}\theta)
\le e^{-c_Un}.
\]
The test contribution \(\phi_n\) vanishes under truth. A positive-prior KL neighborhood gives, with high probability, a denominator lower bound \(e^{-o(n)}\). Therefore the posterior ratio outside \(U\) vanishes.
\end{proof}

### Tests from likelihood separation

\begin{proposition}\label{proposition-tests-from-likelihood-separation}
For i.i.d. observations in a dominated model continuous in Hellinger distance on compact \(\Theta\), if Hellinger distance satisfies
\[
\inf_{\theta\in U^c}
h(P_{\theta_0},P_\theta)>0,
\]
then exponentially consistent tests of \(\theta_0\) against \(U^c\) exist.
\end{proposition}

\begin{proof}
The image of the compact parameter set under a Hellinger-continuous model is compact in total variation, by Cauchy–Schwarz applied to the difference of square roots times their sum. Hellinger separation gives a positive total variation gap \(d\) since \((\sqrt p-\sqrt q)^2\le|p-q|\). For each alternative pick a set whose probability exceeds its null probability by more than \(d/2\), using its complement if needed.

This gap remains above \(d/4\) within total variation \(d/4\) of the alternative. Total boundedness gives finitely many such balls centered in the alternative set. Reject if any corresponding empirical frequency exceeds its null mean by \(d/8\). Hoeffding bounds the null error by the number of balls times \(e^{-2n(d/8)^2}\), and the miss probability by the same exponential using the covering ball.
\end{proof}

### Bernoulli consistency directly

\begin{example}\label{example-bernoulli-consistency-directly}
Let
\[
X_i\sim\operatorname{Bernoulli}(p_0),
\qquad p\sim\operatorname{Beta}(a,b),
\quad a,b>0.
\]
Then
\[
p\mid X_{1:n}
\sim\operatorname{Beta}(a+S_n,b+n-S_n).
\]
Its mean converges almost surely to \(p_0\), because
\[
\frac{a+S_n}{a+b+n}\to p_0,
\]
and its variance is \(O(n^{-1})\). Chebyshev's inequality therefore gives
\[
\Pi(|p-p_0|>\varepsilon\mid X_{1:n})
\to0
\quad\text{almost surely}.
\]
\end{example}

### Consistency of distributions versus parameters

\begin{proposition}\label{proposition-consistency-of-distributions-versus-parameters}
If the model is nonidentifiable, define
\[
[\theta_0]=\{\theta:P_\theta=P_{\theta_0}\}.
\]
No posterior based only on observations can consistently distinguish points within \([\theta_0]\), but it may consistently concentrate on every open set containing \([\theta_0]\).
\end{proposition}

\begin{proof}
Likelihoods are identical throughout the equivalence class, so posterior density ratios within it equal prior density ratios. Tests can separate the equivalence class from distributions at positive statistical distance, but no test has power exceeding size between identical laws.
\end{proof}

### Doob and model-wide consistency

\begin{remark}\label{remark-doob-and-model-wide-consistency}
Doob's theorem gives posterior consistency for \(\Pi\)-almost every parameter under broad identifiability assumptions. Its exceptional set can contain scientifically important fixed truths and depends on the prior. A frequentist consistency theorem instead fixes every \(\theta_0\) in a specified class and verifies prior mass plus testing conditions there. The two statements should not be conflated.
\end{remark}

### Prior support failure

\begin{proposition}\label{proposition-prior-support-failure}
If an open neighborhood \(U\) of \(\theta_0\) has prior probability zero, then
\[
\Pi(U\mid X_{1:n})=0
\]
for every sample and every \(n\).
\end{proposition}

\begin{proof}
The posterior is absolutely continuous with respect to the prior whenever it is defined. Prior-null sets remain posterior-null.
\end{proof}

Data reweight prior support; they do not create support that the model excluded. In misspecified models, consistency is instead toward a Kullback-Leibler minimizing set, treated on page 20.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A prior restricted to Bernoulli probabilities below 0.4 assigns zero mass to a small neighborhood of 0.7. Multiplication by any finite likelihood keeps that mass zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does positive density at every point except exactly 0.7 preclude consistency there?

\begin{hint}
Compare points and neighborhoods.
\end{hint}

\begin{solution}
No. Every open interval around 0.7 can still have positive prior mass. For Bernoulli probabilities near 0.7, KL is continuous, so sufficiently small intervals also give KL support. Tests remain a separate requirement.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapters 7 and 10. Compare the local likelihood expansion with the extra concentration step in posterior convergence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
