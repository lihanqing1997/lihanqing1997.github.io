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

Let \(S=(Z_1,\ldots,Z_n)\) consist of i.i.d. observations and let \(Z\) be an independent test observation with the same law. Write \(R(h)=E_Z\ell(h,Z)\) and \(R_n(h)=n^{-1}\sum_i\ell(h,Z_i)\). Assume the displayed expectations exist and are finite. Until the randomized examples, take the learning rule to be deterministic.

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

\begin{proof}\label{proof-1}
Let \(S^{(i)}\) replace \(Z_i\) by an independent copy \(Z_i'\). By exchangeability,
\[
\mathbb E R(A(S))=\frac1n\sum_i\mathbb E\,\ell(A(S^{(i)}),Z_i).
\]
Compare this with \(n^{-1}\sum_i\mathbb E\,\ell(A(S),Z_i)\). Each term differs by at most \(\beta_n\) by stability.
\end{proof}

### High-probability stability

Stability also gives concentration when the loss is bounded.

\begin{proposition}\label{proposition-high-probability-stability}
If \(0\le\ell\le M\) and \(A\) has replace-one stability \(\beta_n\), then for \(0<\delta<1\), with probability at least \(1-\delta\),
\[
|R(A(S))-R_n(A(S))|
\le \beta_n+(2n\beta_n+M)\sqrt{\frac{\log(2/\delta)}{2n}}.
\]
\end{proposition}

\begin{proof}\label{proof-2}
Write \(G=R(A(S))-R_n(A(S))\). A replacement changes population risk by at most \(\beta_n\), the \(n-1\) common empirical terms by at most \((n-1)\beta_n/n\) in total, and the remaining term by at most \(M/n\). Thus the bounded difference for each coordinate is at most \(c=2\beta_n+M/n\). McDiarmid's inequality for the independent observations gives \(P(|G-EG|>t)\le 2\exp(-2t^2/(nc^2))\) when \(c>0\). Set the right side equal to \(\delta\) and use \(|EG|\le\beta_n\). When \(c=0\) the loss is identically zero.
\end{proof}

### Regularized ERM

Strong convexity is a common route from optimization geometry to stability.

\begin{theorem}\label{theorem-regularized-erm}
On a common convex domain suppose the losses are convex and \(L\)-Lipschitz, and \(r\) is \(\lambda\)-strongly convex with \(\lambda>0\). Suppose \(F_S(w)=R_n(w)+r(w)\) has a minimizer for each sample. Then this minimizer has replace-one stability at most \(2L^2/(\lambda n)\).
\end{theorem}

\begin{proof}\label{proof-3}
Let \(w,w'\) minimize \(F_S,F_{S'}\) for samples differing at \(i\). Convex losses make both objectives \(\lambda\)-strongly convex. Put \(d=\|w-w'\|\). By minimality and strong convexity,
\[
F_S(w)\le F_S((1-t)w+tw')\le(1-t)F_S(w)+tF_S(w')-\tfrac{\lambda}{2} t(1-t)d^2
\]
for \(0<t<1\). Divide the rearranged inequality by \(t\) and let \(t\downarrow0\), giving \(F_S(w')-F_S(w)\ge\lambda d^2/2\). Apply the same bound with the samples interchanged. Adding cancels the regularizer and the common observations, leaving
\[
\lambda d^2\le\frac{\ell(w',Z_i)-\ell(w,Z_i)+\ell(w,Z_i')-\ell(w',Z_i')}{n}
\le\frac{2Ld}{n}.
\]
If \(d=0\) the losses agree. Otherwise divide by \(d\) and use Lipschitz continuity once more at any test point to obtain \(Ld\le2L^2/(\lambda n)\).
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

\begin{proof}\label{proof-4}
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
Let \(a_m=E R(A(S_m))\) for an independent sample of size \(m\), and \(G_n=E[R(A(S))-R_n(A(S))]\). For \(n\ge2\) the removal convention above gives
\[
\operatorname{stab}(A)=G_n+a_{n-1}-a_n.
\]
With independent replacement in place of deletion, the corresponding average is exactly \(G_n\).
\end{proposition}

\begin{proof}\label{proof-5}
For each \(i\), \(S^{(-i)}\) has the law of an i.i.d. sample of size \(n-1\) and is independent of \(Z_i\). Thus \(E\ell(A(S^{(-i)}),Z_i)=a_{n-1}\). The other losses average to \(E R_n(A(S))\). Subtracting and adding \(a_n\) yields the formula. For independent replacement the training sample is still independent of \(Z_i\) but has size \(n\), so the first term is \(a_n\).

For example, with squared loss and the sample mean of i.i.d. observations of variance \(v>0\), an independent test point has expected squared prediction error \(a_m=v+v/m\). The difference \(a_{n-1}-a_n=v/(n(n-1))\) is strictly positive. Even a smooth convex loss need not give equality under deletion.
\end{proof}

### Stability of stochastic gradient methods

\begin{theorem}\label{theorem-stability-of-stochastic-gradient-methods}
Assume each loss on \(\mathbb R^d\) is convex, \(L\)-Lipschitz and has \(\gamma\)-Lipschitz gradient, with \(\gamma>0\). Start at the same \(w_0\) and use the same independent uniform indices and deterministic step sizes in two runs on samples differing at one index. For \(t=1,\ldots,T\) use
\[
w_t=w_{t-1}-\eta_t\nabla\ell(w_{t-1},Z_{I_t}),
\qquad 0\le\eta_t\le2/\gamma.
\]
Then
\[
\sup_z\mathbb E|\ell(w_T,z)-\ell(w_T',z)|
\le\frac{2L^2}{n}\sum_{t=1}^T\eta_t.
\]
\end{theorem}

\begin{proof}\label{proof-6}
For a common loss \(f\), write \(d=x-y\) and \(g=\nabla f(x)-\nabla f(y)\). The convex function \(H(u)=f(u)-\langle\nabla f(y),u\rangle\) has minimum at \(y\). The smoothness bound \(H(x+v)\le H(x)+\langle g,v\rangle+\gamma\|v\|^2/2\) follows by integrating the gradient along the segment. Put \(v=-g/\gamma\). Since \(H(y)\le H(x+v)\), this gives \(H(x)-H(y)\ge\|g\|^2/(2\gamma)\). Add the corresponding inequality with \(x,y\) exchanged to obtain \(\langle d,g\rangle\ge\|g\|^2/\gamma\). Hence
\[
\|d-\eta_t g\|^2\le\|d\|^2+\eta_t(\eta_t-2/\gamma)\|g\|^2\le\|d\|^2.
\]

A common index therefore cannot increase the distance. At the differing index, insert the update using the first example at both iterates. Changing the second gradient then costs at most \(2L\eta_t\) since both gradients have norm at most \(L\). Conditional on all earlier updates this case has probability \(1/n\). Starting from distance zero and adding the expected increments gives \(E\|w_T-w'_T\|\le(2L/n)\sum_t\eta_t\). Every test loss is \(L\)-Lipschitz, so the bound holds uniformly in the test point.
\end{proof}

The bound grows with training time. Early stopping is therefore simultaneously an optimization choice and a stability regularizer.

### Strong convexity removes time dependence

\begin{theorem}\label{theorem-strong-convexity-removes-time-dependence}
On a closed convex constraint set assume every example loss is twice continuously differentiable with gradient norm at most \(L\) and Hessian between \(\mu I\) and \(\beta I\), \(\mu>0\). Projected SGD with independent uniform indices, common initialization and \(0\le\eta_t\le1/\beta\) has expected uniform stability at most \(2L^2/(\mu n)\) at every deterministic time.
\end{theorem}

\begin{proof}\label{proof-7}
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

\begin{proof}\label{proof-of-proposition-differential-privacy-as-randomized-stability}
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
