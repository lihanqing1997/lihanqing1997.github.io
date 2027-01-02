---
layout: note-detail
breadcrumb_child_label_en: "16. Stability and generalization"
breadcrumb_child_label_fr: "16. Stabilité et généralisation"
breadcrumb_child_label_zh: "16. 稳定性与泛化"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/model-selection-and-aggregation/"
note_next_url: "/notes/statistical-learning/boosting/"
note_kind: chapter
note_chapter: 16
---
{% capture lesson %}

**Learning goal.** Check deletion stability of a sample mean.
{: .note-learning-goal}

Stability theory studies how much an algorithm changes when one training point is replaced. Stable algorithms generalize because no single observation can dominate the fitted rule.

### Uniform stability

Uniform stability is an algorithmic condition, not a property of the function class alone.

\begin{definition}\label{definition-uniform-stability}
An algorithm \(A\) has uniform stability \(\beta_n\) with respect to loss \(\ell\) if for any two samples \(S,S'\) differing in one observation,
\[
\sup_z |\ell(A(S),z)-\ell(A(S'),z)|\le\beta_n.
\]
\end{definition}

\begin{remark}\label{remark-uniform-stability}
This definition is deliberately worst-case. Weaker notions such as hypothesis stability or on-average stability can give sharper but more delicate results.
\end{remark}

### Expected generalization gap

Uniform stability directly controls the expected difference between population and empirical risk.

\begin{theorem}\label{theorem-expected-generalization-gap}
If \(A\) has uniform stability \(\beta_n\), then
\[
\left|\mathbb E\{R(A(S))-R_n(A(S))\}\right|\le\beta_n.
\]
\end{theorem}

\begin{proof}
Let \(S^{(i)}\) replace \(Z_i\) by an independent copy \(Z_i'\). By exchangeability,
\[
\mathbb E R(A(S))=\frac1n\sum_i\mathbb E\,\ell(A(S^{(i)}),Z_i).
\]
Compare this with \(n^{-1}\sum_i\mathbb E\,\ell(A(S),Z_i)\). Each term differs by at most \(\beta_n\) by stability.
\end{proof}

### High-probability stability

Stability also gives concentration when the loss is bounded.

\begin{proposition}\label{proposition-high-probability-stability}
If \(0\le\ell\le M\) and \(A\) has stability \(\beta_n\), then the generalization gap concentrates at a scale controlled by \(\beta_n\) and \(M/\sqrt n\).
\end{proposition}

\begin{proof}
Changing one data point changes the generalization gap by at most a constant multiple of \(\beta_n+M/n\). Apply the bounded-differences inequality to the gap and combine it with the expected stability bound.
\end{proof}

### Regularized ERM

Strong convexity is a common route from optimization geometry to stability.

\begin{theorem}\label{theorem-regularized-erm}
For \(L\)-Lipschitz losses and \(\lambda\)-strongly convex regularization, regularized ERM has stability of order \(L^2/(\lambda n)\).
\end{theorem}

\begin{proof}
Compare the two regularized objectives for samples differing in one point. Strong convexity controls the distance between minimizers, while Lipschitzness converts that distance into a difference in losses. Since only one empirical term changes, the factor \(1/n\) appears.
\end{proof}

### Replace-one and remove-one conventions

Two conventions coexist. Replace-one stability compares samples of equal size that differ at one coordinate. Remove-one stability compares \(S\) with \(S\setminus\{Z_i\}\). Their constants differ slightly, but under regularity they encode the same principle. Proofs must state which convention is used because exchangeability identities depend on it.

### A high-probability bound with explicit constants

\begin{theorem}\label{theorem-a-high-probability-bound-with-explicit-constants}
Suppose
\(0\le\ell\le M\) and \(A\) has replace-one uniform stability \(\beta\). Then, with probability at least \(1-\delta\),
\[
R(A(S))-R_n(A(S))
\le \beta+(2n\beta+M)
\sqrt{\frac{\log(1/\delta)}{2n}}.
\]
\end{theorem}

\begin{proof}
Write
\(G(S)=R(A(S))-R_n(A(S))\). Its expectation is at most \(\beta\).
Replacing \(Z_i\) changes the population-risk term by at most \(\beta\).
Among empirical terms, \(n-1\) shared observations each change by at most
\(\beta/n\), while the replaced term changes by at most \(M/n\). Hence
\[
|G(S)-G(S^{(i)})|\le2\beta+M/n.
\]
McDiarmid's inequality gives
\(G-\mathbb EG\le(2n\beta+M)\sqrt{\log(1/\delta)/(2n)}\).
\end{proof}

This classical bound is informative when \(\beta=O(1/n)\), but its
\(\sqrt n\,\beta\) term can be suboptimal. Sharper exponential inequalities for stable algorithms recover rates closer to
\(\beta\log n\log(1/\delta)+M\sqrt{\log(1/\delta)/n}\).

### Average stability and excess risk

\begin{definition}\label{definition-average-stability-and-excess-risk}
The expected leave-one-out stability is
\[
\operatorname{stab}(A)=
\frac1n\sum_{i=1}^n
\mathbb E\left[
\ell(A(S^{(-i)}),Z_i)-\ell(A(S),Z_i)\right].
\]
\end{definition}

\begin{proposition}\label{proposition-average-stability-and-excess-risk}
For ERM under a convex smooth loss, expected average stability often equals the expected optimism
\[
\mathbb E\{R(A(S))-R_n(A(S))\}
\]
up to the convention used for sample size.
\end{proposition}

\begin{proof}
Replace a fresh test point in the population risk by a uniformly selected training index using exchangeability. The fitted rule trained without that index has the same joint law as a rule trained on an independent sample of size \(n-1\) evaluated at a fresh point. Subtract and add its loss at the omitted observation. Averaging produces the leave-one-out difference.
\end{proof}

### Stability of stochastic gradient methods

\begin{theorem}\label{theorem-stability-of-stochastic-gradient-methods}
Suppose each
\(\ell(\cdot,z)\) is convex, \(L\)-Lipschitz, and \(\gamma\)-smooth. Couple two runs of stochastic gradient descent on neighboring datasets with the same sampled indices:
\[
w_{t+1}=w_t-\eta_t\nabla\ell(w_t,Z_{I_t}),
\qquad \eta_t\le2/\gamma.
\]
Then after \(T\) steps,
\[
\sup_z\mathbb E|\ell(w_T,z)-\ell(w_T',z)|
\le\frac{2L^2}{n}\sum_{t=1}^T\eta_t.
\]
\end{theorem}

\begin{proof}
Gradient descent on a convex
\(\gamma\)-smooth function is nonexpansive for \(\eta\le2/\gamma\).
Thus the coupled distance can increase only when the sampled index is the differing example, an event of probability \(1/n\); in that case the increase is at most \(2L\eta_t\). Recursion gives
\(\mathbb E\|w_T-w_T'\|\le(2L/n)\sum_t\eta_t\).
Apply \(L\)-Lipschitzness of the test loss.
\end{proof}

The bound grows with training time. Early stopping is therefore simultaneously an optimization choice and a stability regularizer.

### Strong convexity removes time dependence

\begin{theorem}\label{theorem-strong-convexity-removes-time-dependence}
On a closed convex constraint set assume every example loss is twice continuously differentiable with gradient norm at most \(L\) and Hessian between \(\mu I\) and \(\beta I\), \(\mu>0\). Projected SGD with independent uniform indices, common initialization and \(0\le\eta_t\le1/\beta\) has expected uniform stability at most \(2L^2/(\mu n)\) at every deterministic time.
\end{theorem}

\begin{proof}
Couple the indices and starting point. For a common example the difference of the unprojected updates is \((I-\eta_t H)(w-w')\), where \(H\) is the Hessian averaged along the segment. Its eigenvalues before the update are in \([\mu,\beta]\), so the map contracts by at most \(1-\eta_t\mu\). If the examples differ, insert the common-example update at \(w'\) and pay an extra \(2L\eta_t\) by the gradient bound. Projection is nonexpansive. Conditional on the past the different index is hit with probability \(1/n\). Therefore expected distances obey
\[
d_{t+1}\le(1-\mu\eta_t)d_t+2L\eta_t/n.
\]
Starting from zero, induction bounds every \(d_t\) by \(2L/(\mu n)\). The gradient bound makes every test loss \(L\)-Lipschitz, giving the stated stability.
\end{proof}

### Stability does not imply good approximation

\begin{example}[Counterexample]\label{example-counterexample}
The algorithm that always returns the zero predictor has stability \(0\), yet it may have arbitrarily poor risk. Stability controls the generalization gap
\(R(\widehat f)-R_n(\widehat f)\); it does not control empirical optimization error or approximation error. A complete excess-risk result must combine all three.
\end{example}

### Differential privacy as randomized stability

\begin{proposition}\label{proposition-differential-privacy-as-randomized-stability}
An
\(\varepsilon\)-differentially private algorithm satisfies, for neighboring samples \(S,S'\),
\[
P(A(S)\in B)\le e^\varepsilon P(A(S')\in B)
\]
for every measurable output event \(B\). For bounded losses, this multiplicative distributional stability implies expectation generalization bounds of order \(e^\varepsilon-1\) for the absolute value of the expected gap.
\end{proposition}

\begin{proof}
Translate and rescale the loss to \([0,1]\). Integrate the privacy inequality for the events \(\{\ell(A,z)>u\}\) over \(0<u<1\). Interchanging the samples as well shows the two expected losses differ by at most \(e^\varepsilon-1\). Replace observation \(i\) by an independent copy and evaluate both algorithms at the original observation. The replaced algorithm is independent of that observation and has the same marginal law, so its expected loss is expected population risk. Averaging the other terms gives expected empirical risk. Undoing the rescaling multiplies the bound by the loss range.
\end{proof}

Uniform stability is a pointwise deterministic comparison of losses; differential privacy compares output laws. Neither subsumes the other without extra assumptions, but both formalize limited dependence on one individual observation.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For data in \([0,1]\), deleting \(x_i\) changes the mean by \(|x_i-\bar x_{-i}|/n\le1/n\) for \(n>1\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Bound the resulting change of squared loss on a test label in the same interval.

\begin{hint}
Factor the difference of squares.
\end{hint}

\begin{solution}
For predictions \(a,b\) the absolute difference is \(|a-b||a+b-2y|\le2|a-b|\). Hence the change is at most \(2/n\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bousquet and Elisseeff (2002), *Stability and Generalization*, definitions of removal and replacement stability.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
