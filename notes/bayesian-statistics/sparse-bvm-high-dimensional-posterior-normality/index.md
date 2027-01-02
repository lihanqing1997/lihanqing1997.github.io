---
layout: note-detail
breadcrumb_child_label_en: "35. Sparse BvM and high-dimensional posterior normality"
breadcrumb_child_label_fr: "35. BvM parcimonieux et normalité postérieure en grande dimension"
breadcrumb_child_label_zh: "35. 稀疏 BvM 与高维后验正态性"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/sparse-priors-and-shrinkage/"
note_next_url: "/notes/bayesian-statistics/sparse-bvm-literature-map/"
note_kind: chapter
note_chapter: 35
---
{% capture lesson %}

**Learning goal.** Transfer a Gaussian approximation across support selection.
{: .note-learning-goal}

### What has to be approximated? {#oracle-posterior-normality}

Sparse BvM theory tries to recover the fixed-dimensional BvM theorem after the posterior has learned a low-dimensional active set. The target is usually an oracle Gaussian law on the true or selected coordinates.

\begin{definition}\label{definition-oracle-posterior-normality}
Let \(S_0\) be the true support with \(|S_0|=s_0\). An oracle sparse BvM statement has the form
\[
\left\|\mathcal L_\Pi\left(\sqrt n(\beta_{S_0}-\hat\beta_{S_0}),\beta_{S_0^c}\mid X^{(n)}\right)-N(0,I_{S_0}^{-1})\otimes\delta_0\right\|_{\mathrm{TV}}\to0.
\]
\end{definition}

\begin{theorem}\label{theorem-oracle-posterior-normality}
Let \(Q\) be the posterior law of the displayed pair, \(Q_0\) its law conditional on support \(S_0\) of posterior weight \(w>0\), and \(G\) the Gaussian product target. With total variation defined as a supremum over events,
\[
\|Q-G\|_{\rm TV}\le(1-w)+w\|Q_0-G\|_{\rm TV}.
\]
\end{theorem}

\begin{proof}\label{proof-1}
If \(w=1\) there is equality. Otherwise condition on the support event and its complement to write \(Q=wQ_0+(1-w)Q_1\). Subtract \(wG+(1-w)G\) and use the triangle inequality on any event. The difference of two probabilities is at most one, giving the bound after taking the supremum.
\end{proof}

### Dimension growth

\begin{remark}\label{remark-dimension-growth}
The phrase sparse BvM hides the most delicate point: \(s_0\) may grow. Gaussian approximation, determinant terms, and local prior flatness must remain uniform over dimensions increasing with \(n\).
\end{remark}

### Uniform LAN on sparse sets

\begin{definition}\label{definition-uniform-lan-on-sparse-sets}
Sparse LAN means that uniformly over supports \(|S|\le Cs_0\) and bounded \(h\in\mathbb R^S\),
\[
\ell_n(\beta_0+h/\sqrt n)-\ell_n(\beta_0)
=h^\top\Delta_{n,S}-{1\over2}h^\top I_S h+r_n(S,h),
\]
with \(\sup |r_n(S,h)|\to0\) in probability on the posterior local set.
\end{definition}

\begin{proposition}\label{proposition-uniform-lan-on-sparse-sets}
If at most \(s\le p\) coordinates vary and each support has probability at most \(\delta\) of violating a specified likelihood bound, the probability of any violation is at most \((ep/s)^s\delta\) for \(s\ge1\).
\end{proposition}

\begin{proof}\label{proof-2}
Let \(x=s/p\le1\). Since \(x^j\ge x^s\) for \(j\le s\), the number of supports times \(x^s\) is bounded by \((1+x)^p\le e^s\). Divide by \(x^s\) and apply the union bound. This cost applies to a simultaneous guarantee, even if the individual events are dependent.
\end{proof}

### Oracle posterior normality {#oracle-posterior-normality-1}

\begin{theorem}[oracle sparse BvM]\label{theorem-oracle-sparse-bvm}
Assume the posterior weight of \(S_0\) tends to one in sampling probability. On that support put \(h=\sqrt n(\beta_{S_0}-\beta_{0,S_0})\), \(I=I_{S_0}\succ0\), and \(G_n=N_{s_0}(I^{-1}\Delta_n,I^{-1})\). Suppose there are sets \(B_n\) on which the following errors tend uniformly to zero in probability:

- the difference of the log likelihood ratio from \(h^\top\Delta_n-h^\top I h/2\),
- the log ratio of the positive slab density at the perturbed parameter to its value at the truth.

Assume both \(G_n(B_n^c)\) and the conditional posterior probability of \(B_n^c\) vanish in probability. These are localization conditions, also when \(s_0\) grows. With \(\widehat\beta_{S_0}=\beta_{0,S_0}+I^{-1}\Delta_n/\sqrt n\), the centered joint posterior in the opening definition converges in total variation to the stated product target.
\end{theorem}

\begin{proof}\label{proof-3}
On \(B_n\), completing the square gives the unnormalized posterior density as a constant independent of \(h\) times the Gaussian density times \(e^{r_n(h)}\). Let \(\eta_n=\sup_{B_n}|r_n|\), bounded by the sum of the two uniform errors. Conditioning both laws on \(B_n\) divides that last factor by its conditional Gaussian average, between \(e^{-\eta_n}\) and \(e^{\eta_n}\). Thus the density ratio differs from one by at most \(e^{2\eta_n}-1\). Integrating over any event gives the same bound on the conditional total variation.

Conditioning a law on a set of positive mass costs at most its outside probability, by the opening decomposition. Both restrictions are defined with probability tending to one. Removing them adds the two vanishing tails. Translate by \(-I^{-1}\Delta_n\), append the inactive zeros and apply the first bound to remove conditioning on \(S_0\). None of these operations requires fixed dimension.
\end{proof}

**Why local curvature alone fails.** Suppose \(Y_i\) are independent \(N(\beta^2,1)\) variables, \(\beta_0=1\), and the prior has an even continuous density positive near both roots. The score at one is \(2(Y_i-1)\), so information is four. Yet the likelihood is even and the posterior assigns exactly half its mass to negative values. A Gaussian approximation centered near one with variance \(1/(4n)\) assigns vanishing mass there. The negative half-line therefore witnesses a discrepancy of at least \(1/2-o(1)\).

### Uniform sparse LAN remainder

\begin{proposition}\label{proposition-uniform-sparse-lan-remainder}
Suppose third derivatives of the log likelihood satisfy, along each local segment in every \(s\)-sparse direction,
\[
\left|
\nabla^3\ell_n(\beta)[u,u,u]
\right|
\le Cn\|u\|_2^3.
\]
For local radius
\[
\|h\|_2\lesssim\sqrt{s\log p},
\qquad
\beta=\beta_0+h/\sqrt n,
\]
the Taylor remainder is bounded by
\[
C\frac{(s\log p)^{3/2}}{\sqrt n}.
\]
This gives a vanishing cubic remainder under the rate below. To obtain the stated quadratic expansion with deterministic information, also require the maximum over the relevant supports of
\(\|-\nabla_S^2\ell_n(\beta_0)/n-I_S\|_{\rm op}\,s\log p=o_P(1)\).
The cubic rate is
\[
\frac{(s\log p)^3}{n}\to0.
\]
\end{proposition}

\begin{proof}\label{proof-4}
Third-order Taylor remainder is at most
\[
Cn\left\|\frac h{\sqrt n}\right\|_2^3
=C\frac{\|h\|_2^3}{\sqrt n}.
\]
Substitute the sparse posterior radius. For the Hessian replacement the absolute quadratic error is at most half the operator norm discrepancy times \(\|h\|_2^2\). The additional hypothesis sends this term to zero separately.
\end{proof}

Sharper self-concordance, design structure, or norm-specific arguments can weaken this condition. It should be derived from the actual likelihood rather than quoted as universal.

### Mixture over plausible supports

\begin{theorem}[mixture BvM form]\label{theorem-mixture-bvm-form}
If exact support recovery fails but posterior mass concentrates on a collection
\(\mathcal S_n\) of small supports and a uniform BvM theorem holds on each, then the posterior can be approximated by
\[
\sum_{S\in\mathcal S_n}
\widehat w_S
N_S\left(
\widehat\beta_S,\,
\frac1nI_S^{-1}
\right),
\]
with point masses at zero outside \(S\), rather than by one full Gaussian.
\end{theorem}

\begin{proof}\label{proof-of-theorem-mixture-bvm-form}
Take \(\widehat w_S=\Pi(S\mid X)/\Pi(\mathcal S_n\mid X)\) on the collection whenever its mass is positive. Conditioning costs at most the omitted mass by the opening bound. On each event, the difference between the two conditional mixtures is a weighted average of component differences. Its absolute value is bounded by the largest component total variation error because the weights sum to one. Both bounds tend to zero in probability.
\end{proof}

This mixture can remain non-Gaussian for coordinates whose inclusion probabilities do not converge to zero or one. Marginal credible intervals may contain an atom at zero plus a continuous component; replacing them by one normal interval discards model uncertainty.

### Low-dimensional functional BvM without selection

\begin{theorem}[functional approximation by local shifts]\label{theorem-functional-template}
Write \(H_n=\sqrt n(a^\top\beta-\widehat\psi)\) and \(q_n\) for an unnormalized posterior density relative to a dominating measure \(\mu_n\). Fix \(v>0\). Suppose for each fixed real \(t\) near zero a set \(A_{n,t}\) and a nonnegative shifted kernel \(q_{n,t}\) satisfy
\[
e^{tH_n}q_n=e^{t^2v/2+r_{n,t}}q_{n,t}\quad\text{on }A_{n,t},
\qquad \sup_{A_{n,t}}|r_{n,t}|=o_P(1).
\]
Assume \(\int_{A_{n,t}}q_{n,t}\,\mathrm{d}\mu_n/\int q_n\,\mathrm{d}\mu_n\to1\) in probability and \(E_\Pi[e^{tH_n}1_{A_{n,t}^c}\mid X]=o_P(1)\). Then the posterior law of \(H_n\) tends weakly in probability to \(N(0,v)\).
\end{theorem}

\begin{proof}\label{proof-5}
Integrate the identity and bound the last exponential error above and below by the exponential of plus or minus its supremum norm. The shifted mass ratio and the tail assumption give moment generating function convergence to \(e^{t^2v/2}\). From every subsequence extract one with almost sure convergence at all rational points in the interval by diagonal selection. Along it the transforms at two opposite nonzero rational points bound the exponential tails by Markov's inequality, giving tightness.

For any rational strictly between them, those same bounds give uniform integrability of its exponential by domination in both tails. Every weak limit thus has the Gaussian transform on this dense set and by continuity on the smaller interval. Uniqueness of moment generating functions identifies the limit. The subsequence criterion gives convergence in probability.
\end{proof}

In the Gaussian score approximation, completing the square shifts the local parameter by \(tI^{-1}a\) and gives \(v=a^\top I^{-1}a\). In a sparse model such translation can change the support. The shifted mass condition must then be verified for the actual prior and support mixture. Contraction in probability alone does not control exponentially weighted tails.
### Prior flatness on sparse neighborhoods

\begin{definition}\label{definition-prior-flatness-on-sparse-neighborhoods}
A local slab-flatness requirement is
\[
\sup_{\substack{S\in\mathcal S_n\\
\|h\|\le M_n}}
\left|
\log
\frac{g_S(\beta_{0,S}+h/\sqrt n)}
{g_S(\beta_{0,S})}
\right|
=o(1).
\]
It prevents the prior from contributing a first-order score on posterior local scales.
\end{definition}

Strong continuous shrinkage can violate flatness near nonzero coefficients, while diffuse slabs can hurt model selection through a large Occam penalty. Sparse BvM therefore demands a careful balance between enough local flatness for Gaussian shape and enough concentration for support learning.

### Dimension, sparsity, and target hierarchy

Claims increase in strength:

1. prediction or \(\ell^2\) contraction;
2. posterior dimension control;
3. support recovery;
4. Gaussianity conditional on one support;
5. oracle full-vector BvM;
6. uniform BvM over a sparse class.

A theorem at one level does not imply the next. In particular, minimax contraction at
\(\sqrt{s\log p/n}\) permits uncertainty among many supports and does not justify oracle covariance.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With oracle weight 0.96 and conditional total variation error 0.03, the overall error is bounded by \(0.04+0.96(0.03)=0.0688\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can exact conditional normality compensate for a fixed 0.1 probability of excluding an active variable?

\begin{hint}
Consider a point mass at zero.
\end{hint}

\begin{solution}
The coordinate is zero on exclusion. A nonsingular normal gives that point mass zero, so the total variation distance is at least 0.1 even with perfect conditional fits.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Castillo, Schmidt-Hieber and van der Vaart (2015), *Bayesian linear regression with sparse priors*, §2. Check the design and signal conditions for each target before adapting the Gaussian argument.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
