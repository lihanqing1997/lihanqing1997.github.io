---
layout: note-detail
breadcrumb_child_label_en: "27. Entropy power inequality"
breadcrumb_child_label_fr: "27. Inégalité de puissance entropique"
breadcrumb_child_label_zh: "27. 熵功率不等式"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/source-channel-separation/"
note_next_url: "/notes/information-theory/entropy-fisher-information/"
note_kind: chapter
note_chapter: 27
---
{% capture lesson %}

**Learning goal.** Evaluate entropy power for independent Gaussians.
{: .note-learning-goal}

The entropy power inequality is the continuous counterpart of a volume-growth statement. It is one of the deepest structural inequalities in classical information theory.

### Entropy power

\begin{definition}\label{definition-entropy-power}
For \(X\in\mathbb R^d\) with differential entropy \(h(X)\), define entropy power
\[
N(X)=\frac1{2\pi e}\exp\left(\frac{2}{d}h(X)\right).
\]
For a Gaussian vector with covariance \(\sigma^2 I_d\), \(N(X)=\sigma^2\).
\end{definition}

### Entropy power inequality

\begin{theorem}\label{theorem-entropy-power-inequality}
If \(X\) and \(Y\) are independent \(\mathbb R^d\)-valued random vectors with densities, finite differential entropies and finite second moments, then
\[
N(X+Y)\ge N(X)+N(Y).
\]
Equality holds in the scalar nondegenerate case when \(X\) and \(Y\) are Gaussian.
\end{theorem}

\begin{proof}\label{proof-of-theorem-entropy-power-inequality}
The [normalized proof below](#proof-through-heat-flow) applies under these finite-moment assumptions. Use the two inputs divided by the square roots of their respective entropy-power shares as in the equivalence calculation. Their weighted sum is \(X+Y\) and both scaled powers equal the sum of the original powers. For independent scalar Gaussians entropy power equals variance, which adds.
\end{proof}

### Brunn-Minkowski analogy

\begin{remark}\label{remark-brunn-minkowski-analogy}
The inequality resembles \(|A+B|^{1/d}\ge |A|^{1/d}+|B|^{1/d}\) for sets after translating volume into entropy power. This is why EPI is often viewed as a probabilistic Brunn-Minkowski theorem.
\end{remark}

### Consequences

\begin{corollary}\label{corollary-consequences}
For Gaussian noise \(Z\) independent of \(X\), EPI gives \(I(X;X+Z)\ge(d/2)\log(1+N(X)/N(Z))\). This bound is attained for Gaussian input with covariance proportional to the noise covariance.
\end{corollary}

\begin{proof}\label{proof-of-corollary-consequences}
Independence gives \(h(X+Z\mid X)=h(Z)\), so the information equals \((d/2)\log[N(X+Z)/N(Z)]\). Insert the EPI lower bound in the numerator. For proportional Gaussian covariances each entropy power is the determinant to power \(1/d\), and factoring out the common covariance gives equality.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Normalization by Gaussian variance {#entropy-power-1}

\begin{definition}\label{definition-entropy-power-2}
For an absolutely continuous
\(X\in\mathbb R^d\), its entropy power is
\[
N(X)=\frac1{2\pi e}
\exp\left\{\frac{2}{d}h(X)\right\}.
\]
If \(X\sim N(0,\sigma^2I_d)\), then \(N(X)=\sigma^2\).
\end{definition}

### Superadditivity for independent summands {#entropy-power-inequality-1}

\begin{theorem}\label{theorem-entropy-power-inequality-2}
If \(X,Y\in\mathbb R^d\) are independent with densities, finite entropies and finite second moments, then
\[
N(X+Y)\ge N(X)+N(Y).
\]
Equality holds for Gaussian \(X,Y\) with proportional covariance matrices.
\end{theorem}

\begin{proof}\label{proof-of-theorem-entropy-power-inequality-2}
The next proposition proves the equivalence with the normalized form, whose independent proof follows it. For Gaussian covariances \(\Sigma\) and \(c\Sigma\) the three powers are \((\det\Sigma)^{1/d}\), \(c(\det\Sigma)^{1/d}\) and \((1+c)(\det\Sigma)^{1/d}\), so the bound is exact.
\end{proof}

### Equivalent normalized form

\begin{proposition}\label{proposition-equivalent-normalized-form}
For every
\(0\le\lambda\le1\),
\[
h(\sqrt\lambda X+\sqrt{1-\lambda}Y)
\ge\lambda h(X)+(1-\lambda)h(Y)
\]
for independent vectors as above. This normalized form is equivalent to EPI through rescaling.
\end{proposition}

\begin{proof}\label{proof-1}
Under EPI, \(N(\sqrt\lambda X+\sqrt{1-\lambda}Y)\ge\lambda N(X)+(1-\lambda)N(Y)\). Taking logs and applying concavity of the logarithm gives the normalized entropy bound. Conversely apply the normalized bound proved in the heat-flow section to \(X/\sqrt\lambda\) and \(Y/\sqrt{1-\lambda}\) with \(\lambda=N(X)/(N(X)+N(Y))\). Both scaled entropy powers equal \(N(X)+N(Y)\), so the output power is at least this sum. This proves equivalence without assuming the desired direction in the heat-flow argument.
\end{proof}

### Proof through heat flow

\begin{proof}\label{proof-2}
Let \(a=\sqrt\lambda\), \(b=\sqrt{1-\lambda}\) and add independent standard Gaussian noises with variance parameter \(t>0\) to obtain \(X_t,Y_t\). Set \(S_t=aX_t+bY_t\), which is \(S=aX+bY\) smoothed at the same variance because \(a^2+b^2=1\). Differentiating the convolution gives \(E[\rho_{X_t}(X_t)\mid S_t]=a\rho_{S_t}(S_t)\) and the corresponding identity with \(b\) for \(Y_t\).

Indeed integration by parts against a smooth test function of the sum differentiates its argument with factor \(a\) or \(b\). Thus the score of \(S_t\) is the conditional mean of \(a\rho_{X_t}+b\rho_{Y_t}\). Jensen, independence and zero score means yield \(J(S_t)\le a^2J(X_t)+b^2J(Y_t)\).

By [de Bruijn's identity](/notes/information-theory/entropy-fisher-information/#theorem-de-bruijn-identity), the derivative of \(h(S_t)-a^2h(X_t)-b^2h(Y_t)\) is nonpositive. For any of these initial variables \(U\), conditioning on \(U\) gives \(h(U_t)\ge h(\sqrt t Z)\), and the Gaussian covariance upper bound gives a difference at most \(\frac12\log\det(I+\operatorname{Cov}(U)/t)\to0\). Hence the deficit tends to zero at infinity and is nonnegative for every \(t>0\).

As \(t\downarrow0\), conditioning on the noise gives \(h(U_t)\ge h(U)\). The opposite upper limit follows from lower semicontinuity of divergence to a standard Gaussian under weak convergence, since the cross entropy converges by second moments. Here lower semicontinuity follows by taking the supremum of the continuous affine functionals \(P f-\log G e^f\) over bounded continuous \(f\) in the entropy variational formula. The sum has finite entropy by conditioning on one summand and by the covariance bound. Thus passage to zero gives the normalized inequality. Endpoint weights give equality directly.
\end{proof}

### Stam's Fisher-information inequality

\begin{theorem}\label{theorem-stam-s-fisher-information-inequality}
For independent scalar \(X,Y\),
\[
\frac1{J(X+Y)}
\ge\frac1{J(X)}+\frac1{J(Y)}.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Let scores be
\(\rho_X=X\)-density log derivatives. The convolution score identity gives
\[
\rho_{X+Y}(X+Y)=
\mathbb E\{\rho_X(X)\mid X+Y\}
=\mathbb E\{\rho_Y(Y)\mid X+Y\}.
\]
For constants \(a+b=1\),
\[
\rho_{X+Y}(X+Y)=
\mathbb E\{a\rho_X(X)+b\rho_Y(Y)\mid X+Y\}.
\]
Conditional Jensen, independence, and zero score means give
\(J(X+Y)\le a^2J(X)+b^2J(Y)\). Minimize over \(a\), obtaining the reciprocal sum.
\end{proof}

### Gaussian maximum entropy from EPI

\begin{theorem}\label{theorem-gaussian-maximum-entropy-from-epi}
If \(X_1,X_2,\ldots\) are iid copies of a scalar \(X\) with variance \(\sigma^2\), then
\[
h\left(\frac{X_1+\cdots+X_n}{\sqrt n}\right)
\]
is nondecreasing along powers of two and bounded above by
\(\tfrac12\log(2\pi e\sigma^2)\).
\end{theorem}

\begin{proof}\label{proof-4}
Apply EPI to two independent normalized sums of size \(n\):
\[
N\left(\frac{S_n+S_n'}{\sqrt{2n}}\right)
\ge\frac12N(S_n/\sqrt n)+
\frac12N(S_n'/\sqrt n),
\]
so entropy power does not decrease. Variance stays \(\sigma^2\), and Gaussian maximum entropy gives the upper bound. Under regularity, the entropic central limit theorem strengthens this to convergence.
\end{proof}

### Vector covariance consequence

\begin{proposition}\label{proposition-vector-covariance-consequence}
Since
\(N(X)\le\{\det\operatorname{Cov}(X)\}^{1/d}\) by Gaussian extremality, EPI links entropy growth under convolution to determinant inequalities for covariance. Equality throughout requires Gaussian summands with proportional covariance.
\end{proposition}

\begin{proof}\label{proof-of-proposition-vector-covariance-consequence}
For independent vectors of positive definite covariances \(A,B\), the covariance of their sum is \(A+B\). Apply Gaussian extremality to the sum, then EPI, to get \(\det(A+B)^{1/d}\ge N(X+Y)\ge N(X)+N(Y)\). Choosing Gaussian summands gives the determinant inequality. For equality throughout the determinant comparison both individual entropy bounds must be tight, hence the laws Gaussian. Diagonalize \(A^{-1/2}BA^{-1/2}\) with eigenvalues \(r_i\). Jensen for the strictly convex \(t\mapsto\log(1+e^t)\) at \(\log r_i\) gives \(\prod(1+r_i)^{1/d}\ge1+\prod r_i^{1/d}\), with equality only when the \(r_i\) coincide. That is exactly proportionality.
\end{proof}

### Conditional EPI

A conditional EPI requires a conditional independence structure. If
\(X\perp\!\!\!\perp Y\mid U\), one can derive conditional entropy-power inequalities with care over averaging and exponentiation. Simply conditioning an unconditional EPI is invalid when conditional dependence remains.

### Why EPI is stronger than variance addition

Variance always adds for independent centered variables:
\(\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)\).
Entropy power is at most variance, with equality only for Gaussian laws. EPI says convolution increases the Gaussian-equivalent spread by at least the sum of the individual entropy powers, a statement sensitive to the whole density rather than only second moments.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In one dimension the Gaussian entropy formula gives \(N(X)=\sigma^2\). For independent centered normals of variances two and five the sum has entropy power seven.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the second summand by the first itself.

\begin{hint}
Track dependence.
\end{hint}

\begin{solution}
With variance two for \(X\), \(2X\) has variance eight. The independent-addition identity yielding four no longer applies.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 17 on information inequalities and Gaussian smoothing.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
