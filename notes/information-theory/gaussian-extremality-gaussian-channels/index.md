---
layout: note-detail
breadcrumb_child_label_en: "22. Gaussian extremality and Gaussian channels"
breadcrumb_child_label_fr: "22. Extrémalité gaussienne et canaux gaussiens"
breadcrumb_child_label_zh: "22. 高斯极值性与高斯信道"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/continuous-alphabets-differential-entropy/"
note_next_url: "/notes/information-theory/rate-distortion-function/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Evaluate a Gaussian capacity formula.
{: .note-learning-goal}

Gaussian distributions are extremal for entropy under covariance constraints. This extremality yields the capacity of additive Gaussian channels.

### Maximum entropy at fixed covariance

\begin{theorem}\label{theorem-maximum-entropy-at-fixed-covariance}
If \(X\in\mathbb R^d\) has a density and positive definite covariance \(\Sigma\), then
\[
h(X)\le \frac12\log\big((2\pi e)^d\det\Sigma\big),
\]
with equality if and only if \(X\) is Gaussian with covariance \(\Sigma\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-maximum-entropy-at-fixed-covariance}
Let \(G\) be Gaussian with the same mean and covariance. The negative log density of \(G\) is a constant plus half the squared Mahalanobis distance. Under either law that quadratic has expectation \(\operatorname{tr}(\Sigma^{-1}\Sigma)=d\). Thus \(D(P_X\|G)=h(G)-h(X)\ge0\). Substitution of the Gaussian normalizer gives the displayed value, and equality in Gibbs requires identical laws.
\end{proof}

### AWGN capacity

\begin{theorem}\label{theorem-awgn-capacity}
For the additive channel \(Y=X+Z\), where \(Z\sim N(0,N)\) is independent noise and \(\mathbb E X^2\le P\), the capacity per use is
\[
C=\frac12\log\left(1+\frac PN\right).
\]
\end{theorem}

<span id="proof-by-entropy-bound"></span>

\begin{proof}\label{proof-1}
For any input satisfying the power constraint,
\[
I(X;Y)=h(Y)-h(Z)\le \frac12\log(2\pi e(P+N))-\frac12\log(2\pi eN).
\]
Equality is attained by Gaussian \(X\sim N(0,P)\), independent of \(Z\).

Here \(N>0\). Independence gives \(\operatorname{Var}(Y)=\operatorname{Var}(X)+N\le P+N\). The choice \(X\sim N(0,P)\) independent of the noise meets the power bound and makes \(Y\) Gaussian, so every inequality is attained. At \(P=0\) use the constant input.
\end{proof}

### Role of Gaussianity

\begin{remark}\label{remark-role-of-gaussianity}
The theorem is not saying Gaussian noise is easiest; it says that once the noise is Gaussian and the input power is fixed, Gaussian input maximizes output entropy and therefore mutual information.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Gaussian maximum-entropy theorem

\begin{theorem}\label{theorem-gaussian-maximum-entropy-theorem}
Among all distributions on
\(\mathbb R^d\) with mean \(\mu\) and covariance \(\Sigma\succ0\),
\[
h(X)\le\frac12\log\{(2\pi e)^d\det\Sigma\},
\]
with equality exactly for \(N_d(\mu,\Sigma)\).
\end{theorem}

\begin{proof}\label{proof-2}
Let \(G\) have the matching Gaussian law. Nonnegativity of KL gives
\[
0\le D(P_X\|P_G)
=-h(X)-\mathbb E\log g(X).
\]
The Gaussian log density is a constant plus a quadratic form, whose expectation depends only on the common mean and covariance. Hence
\(-\mathbb E\log g(X)=h(G)\). Equality in KL forces \(X\sim G\).
\end{proof}

### Scalar AWGN capacity

\begin{theorem}\label{theorem-scalar-awgn-capacity}
For
\[
Y=X+Z,\qquad Z\sim N(0,N),
\]
independent of \(X\), under power constraint
\(\mathbb EX^2\le P\),
\[
C=\frac12\log\left(1+\frac PN\right)
\]
nats per channel use, achieved by \(X\sim N(0,P)\).
\end{theorem}

\begin{proof}\label{proof-3}
\[
I(X;Y)=h(Y)-h(Z).
\]
Since \(\operatorname{Var}(Y)\le P+N\), Gaussian extremality gives
\(h(Y)\le\tfrac12\log\{2\pi e(P+N)\}\). Subtract
\(h(Z)=\tfrac12\log(2\pi eN)\). Gaussian \(X\) makes \(Y\) Gaussian with variance \(P+N\), attaining equality.
\end{proof}

### Parallel Gaussian channels and water filling

\begin{theorem}\label{theorem-parallel-gaussian-channels-and-water-filling}
For independent subchannels
\(Y_i=X_i+Z_i\), \(Z_i\sim N(0,N_i)\), with
\(\sum_iP_i\le P\), capacity is
\[
C=\max_{P_i\ge0,\sum P_i\le P}
\frac12\sum_i\log\left(1+\frac{P_i}{N_i}\right),
\]
and the optimizer is
\[
P_i=(\nu-N_i)_+
\]
for a water level \(\nu\) satisfying the power constraint.
\end{theorem}

\begin{proof}\label{proof-4}
Independent Gaussian inputs are optimal by vector Gaussian extremality and diagonal noise covariance. KKT stationarity for active coordinates gives
\[
\frac1{2(N_i+P_i)}=\lambda,
\]
so \(P_i=\nu-N_i\) with \(\nu=1/(2\lambda)\). Complementary slackness sets negative values to zero.
\end{proof}

### Vector Gaussian channel

\begin{theorem}\label{theorem-vector-gaussian-channel}
For
\(Y=HX+Z\), \(Z\sim N(0,\Sigma_Z)\), and covariance constraint
\(\operatorname{tr}\Sigma_X\le P\),
\[
C=
\max_{\Sigma_X\succeq0,\operatorname{tr}\Sigma_X\le P}
\frac12\log\det\left(
I+\Sigma_Z^{-1/2}H\Sigma_XH^\top
\Sigma_Z^{-1/2}\right).
\]
\end{theorem}

\begin{proof}\label{proof-5}
Assume \(\Sigma_Z\) positive definite and independent noise. At fixed input covariance \(S\), \(h(Y\mid X)=h(Z)\) and output covariance is \(\Sigma_Z+HSH^\top\). The Gaussian entropy bound therefore gives half the log ratio of this determinant to \(\det\Sigma_Z\). Factor \(\Sigma_Z^{1/2}\) on both sides to get the displayed determinant. A centered Gaussian input of covariance \(S\) attains this bound, including singular \(S\) since the noise is nonsingular. The feasible covariance set is closed and bounded, so continuity gives a maximum.
\end{proof}

### Gaussian rate-distortion preview

\begin{proposition}\label{proposition-gaussian-rate-distortion-preview}
For
\(X\sim N(0,\sigma^2)\) and squared-error distortion,
\[
R(D)=
\frac12\log\frac{\sigma^2}{D},
\quad0<D<\sigma^2,
\]
and \(R(D)=0\) for \(D\ge\sigma^2\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-gaussian-rate-distortion-preview}
For a feasible reconstruction write \(E=X-\widehat X\). Then \(h(X\mid\widehat X)=h(E\mid\widehat X)\le h(E)\le\frac12\log(2\pi eD)\) by the second-moment bound. Subtract from \(h(X)\) for the converse. For equality take independent Gaussians \(\widehat X\sim N(0,\sigma^2-D)\) and \(E\sim N(0,D)\), and set \(X=\widehat X+E\). This joint law has the required source marginal and its conditional reconstruction law is feasible. For \(D\ge\sigma^2\) the constant zero costs no information.
\end{proof}

The optimal test channel is Gaussian and can be represented backward as
\(X=\widehat X+Z_D\), with \(Z_D\sim N(0,D)\) independent of
\(\widehat X\sim N(0,\sigma^2-D)\).

### Worst additive noise lemma

\begin{theorem}\label{theorem-worst-additive-noise-lemma}
Under covariance constraints, Gaussian noise minimizes mutual information \(I(X;X+Z)\) for Gaussian \(X\) among independent noises with the same covariance.
\end{theorem}

\begin{proof}\label{proof-6}
Center the noise by translation and let \(G\) be independent Gaussian noise of the same nonsingular covariance. Assume densities and finite entropies. The matched-moment calculation above gives \(h(G)-h(Z)=D(P_Z\|P_G)\) and \(h(X+G)-h(X+Z)=D(P_{X+Z}\|P_{X+G})\), since \(X\) is Gaussian. Adding an independent copy of \(X\) is a common kernel, so the second divergence cannot exceed the first. Rearranging gives \(I(X;X+Z)\ge I(X;X+G)\).
\end{proof}

### Gaussian extremality has hypotheses

Gaussian laws maximize entropy under covariance, not under every constraint. Peak-amplitude constraints, discreteness, sparsity, or nonlinear channel laws can produce non-Gaussian capacity-achieving inputs. In an amplitude-constrained Gaussian channel, the optimal input is discrete with finitely many mass points.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For signal power three and unit Gaussian noise variance the real scalar channel capacity is \(\log_2(1+3)/2=1\) bit per use.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What power gives two bits with the same noise?

\begin{hint}
Invert the logarithm.
\end{hint}

\begin{solution}
We require \(1+P=2^4=16\), hence \(P=15\). Doubling rate requires more than doubling power.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapters 8–9 on differential entropy and Gaussian channels.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
