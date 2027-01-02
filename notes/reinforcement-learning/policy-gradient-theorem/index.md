---
layout: note-detail
breadcrumb_child_label_en: "14. Policy gradient methods"
breadcrumb_child_label_fr: "14. Méthodes du gradient de politique"
breadcrumb_child_label_zh: "14. 策略梯度方法"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/general-function-approximation/"
note_next_url: "/notes/reinforcement-learning/actor-critic-methods/"
note_template: unified-v1
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Derive the policy gradient and explain which baseline terms leave its expectation unchanged.
{: .note-learning-goal}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<script src="/notes/reinforcement-learning/explore.js" defer></script>
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-5">Lab 5</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">Sources and further reading</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#gradient">The policy gradient theorem</a></li><li><a href="#likelihood">Differentiation of a finite trajectory law</a></li><li><a href="#reinforce">REINFORCE and reward-to-go</a></li><li><a href="#baselines">Variance and baselines</a></li><li><a href="#softmax">A Bernoulli policy</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="a-differentiable-policy-family"></span>
{:/nomarkdown}

### 14.1  The policy gradient theorem {#gradient}

\begin{definition}[Policy family and score]\label{definition-policy-family-and-score}
Keep the finite discounted MDP and a fixed initial distribution \(\rho\). Let \(\theta\in U\subset\mathbb R^p\), with \(U\) open, and let each \(\pi_\theta(a\mid s)>0\) be continuously differentiable. The environment and \(\rho\) do not depend on \(\theta\). Write
\[
z_\theta(s,a)=\nabla_\theta\log\pi_\theta(a\mid s),\qquad
J(\theta)=\rho^\top V_\theta,\qquad d_\theta=d_\rho^{\pi_\theta}.
\]
Here \(d_\theta\) is the normalized *state-action* occupancy. On a sufficiently small compact neighborhood of any parameter, finiteness and positivity give a uniform bound \(\|z_\theta(s,a)\|\le L\). This is a local assumption; a softmax score need not be bounded for arbitrary feature families on infinite spaces.
\end{definition}

\begin{theorem}[policy gradient]\label{theorem-policy-gradient}
\[
\nabla J(\theta)=\frac1{1-\gamma}
\sum_{s,a}d_\theta(s,a)z_\theta(s,a)Q_\theta(s,a).
\]
The formula accounts for the dependence of the state distribution on the policy; it does not assume that distribution is fixed.
\end{theorem}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}\label{proof-theorem-policy-gradient}
Put \(P_\theta=P_{\pi_\theta}\), \(r_\theta=r_{\pi_\theta}\). Since \(\|\gamma P_\theta\|_\infty<1\),
\[
V_\theta=(I-\gamma P_\theta)^{-1}r_\theta .
\]
The inverse is continuously differentiable wherever its determinant is nonzero (for example, by the adjugate formula). For each coordinate \(j\), differentiating the finite identity \(V_\theta=r_\theta+\gamma P_\theta V_\theta\) gives
\[
(I-\gamma P_\theta)\partial_j V_\theta
=\partial_j r_\theta+\gamma(\partial_jP_\theta)V_\theta
=g_j,\qquad
g_j(s)=\sum_a\partial_j\pi_\theta(a\mid s)Q_\theta(s,a).
\]
Consequently,
\[
\begin{aligned}
\partial_jJ
&=\rho^\top\sum_{t=0}^\infty\gamma^tP_\theta^t g_j\\
&=\frac1{1-\gamma}\sum_s d_{\rho,S}^{\pi_\theta}(s)
\sum_a\pi_\theta(a\mid s)z_{\theta,j}(s,a)Q_\theta(s,a).
\end{aligned}
\]
The matrix series converges in operator norm, and
\(\sum_t\gamma^t\|\rho^\top P_\theta^t g_j\|\le\|g_j\|_\infty/(1-\gamma)\).
Thus the multiplication and summation are justified. Finally
\(d_\theta(s,a)=d_{\rho,S}^{\pi_\theta}(s)\pi_\theta(a\mid s)\).
\end{proof}

{::nomarkdown}
<span class="rl-anchor" id="why-the-likelihood-ratio-derivation-is-legitimate"></span>
{:/nomarkdown}

### 14.2  Differentiation of a finite trajectory law {#likelihood}

Define \(J_H=\mathbb E_\theta\sum_{t=0}^{H-1}\gamma^tR_{t+1}\). A finite state-action path has policy factor \(\prod_{k=0}^{H-1}\pi_\theta(a_k\mid s_k)\); the environment factors have zero derivative. If rewards have a non-discrete law, integrate them first conditional on the finite path. The resulting finite sum can be differentiated term by term.

The derivative of the finite-horizon objective can be computed by summing, for each reward, the scores of the actions up to that reward. For bounded scores the discounted gradients converge to the infinite-horizon gradient.

\begin{proof}\label{proof-2}
With \(z_k=z_\theta(S_k,A_k)\), finite differentiation yields
\[
\nabla J_H=\mathbb E_\theta\left[
\sum_{t=0}^{H-1}\gamma^tR_{t+1}\sum_{k=0}^{H-1}z_k\right]
=\sum_{t=0}^{H-1}\sum_{k=0}^{t}\gamma^t\mathbb E_\theta[R_{t+1}z_k].
\]
For \(k>t\), \(R_{t+1}\) is measurable before action \(A_k\), and
\[
\mathbb E_\theta[z_k\mid H_k]
=\sum_a\pi_\theta(a\mid S_k)\nabla\log\pi_\theta(a\mid S_k)
=\nabla\sum_a\pi_\theta(a\mid S_k)=0.
\]
Uniformly on the compact parameter neighborhood,
\[
\sum_{t=H}^\infty\sum_{k=0}^t
\|\gamma^t\mathbb E_\theta[R_{t+1}z_k]\|
\le LR_{\max}\sum_{t=H}^\infty(t+1)\gamma^t\longrightarrow0.
\]
Hence \(\nabla J_H\) converges uniformly to a continuous function \(g\), while \(J_H\to J\) uniformly by the return-tail bound. On any line segment contained in the neighborhood,
\[
J_H(\theta+h)-J_H(\theta)=\int_0^1\nabla J_H(\theta+uh)^\top h\,\mathrm{d}u
\ \longrightarrow\ \int_0^1g(\theta+uh)^\top h\,\mathrm{d}u .
\]
Continuity of \(g\) now gives \(J(\theta+h)-J(\theta)=g(\theta)^\top h+o(\|h\|)\). Thus \(g=\nabla J\). Absolute summability of the double series permits reordering:
\[
\begin{aligned}
\nabla J
&=\sum_{k=0}^\infty\gamma^k
\mathbb E_\theta\left[z_k\sum_{t=k}^\infty\gamma^{t-k}R_{t+1}\right]\\
&=\sum_{k=0}^\infty\gamma^k\mathbb E_\theta[z_kQ_\theta(S_k,A_k)]
=\frac{\mathbb E_{d_\theta}[z_\theta Q_\theta]}{1-\gamma}.
\end{aligned}
\]
The conditional-return limit is valid in \(L^1\), since its tail is bounded by \(R_{\max}\gamma^{H-k}/(1-\gamma)\).
\end{proof}

### 14.3  REINFORCE and reward-to-go {#reinforce}

A single trajectory gives two unbiased estimators for the finite-horizon gradient. Put \(G_t=\sum_{j=t}^{H-1}\gamma^{j-t}R_{j+1}\) and \(z_t=z_\theta(S_t,A_t)\). The two estimators are \[\widehat g_{\mathrm{full}}=G_0\sum_{t=0}^{H-1}z_t,\qquad \widehat g_{\mathrm{rtg}}=\sum_{t=0}^{H-1}\gamma^t z_t G_t.\] Their difference has expectation zero because the rewards preceding \(A_t\) are measurable given \(H_t\) and \(\mathbb E[z_t\mid H_t]=0\). REINFORCE performs stochastic ascent \(\theta\gets\theta+\alpha\widehat g\).

The outer \(\gamma^t\) puts the return back on the initial clock. Dropping it generally changes the expected update for a discounted start-state objective.

\begin{workedexample}[reward-to-go and variance]\label{example-a-variance-counterexample}
Take two time steps. The first action is fixed, \(R_1=-\gamma\); the second action is Bernoulli with probability \(p=\sigma(\theta)\), but \(R_2=1\) for both actions. The total discounted return is identically zero. At \(p=1/2\), the second-action score \(Z=A-1/2\) has variance \(1/4\). Thus
\[
\widehat g_{\mathrm{full}}=Z(R_1+\gamma R_2)=0,\qquad
\widehat g_{\mathrm{to\ go}}=\gamma ZR_2=\gamma Z,
\]
\[
\mathbb E\widehat g_{\mathrm{full}}=\mathbb E\widehat g_{\mathrm{to\ go}}=0,
\qquad
\operatorname{Var}(\widehat g_{\mathrm{to\ go}})=\gamma^2/4>
\operatorname{Var}(\widehat g_{\mathrm{full}})=0
\]
when \(\gamma>0\). Removing irrelevant random terms often helps in practice, but covariance with retained terms matters.
\end{workedexample}

{::nomarkdown}
<span class="rl-anchor" id="exercise-19-4"></span>
{:/nomarkdown}

### 14.4  Variance and baselines {#baselines}

At a fixed state \(s\), let \(A\sim\pi_\theta(\cdot\mid s)\), \(Z=\nabla\log\pi_\theta(A\mid s)\), and let \(Y\) be an integrable return target with \(\mathbb E[Y\mid s,A]=Q^\pi(s,A)\). Assume \(\mathbb E[\|Z\|^2Y^2\mid s]<\infty\). The variance criterion below is the trace of the conditional covariance, \(\mathbb E\|X-\mathbb E X\|^2\).

\begin{proposition}[optimal scalar state baseline]\label{proposition-optimal-scalar-state-baseline}
For every finite \(b=b(s)\), \(\mathbb E[Z(Y-b)\mid s]=\mathbb E[ZY\mid s]\). If \(c(s)=\mathbb E[\|Z\|^2\mid s]>0\), the variance-minimizing baseline is
\[
b_*(s)=\frac{\mathbb E[\|Z\|^2Y\mid s]}{\mathbb E[\|Z\|^2\mid s]}.
\]
If \(c(s)=0\), then \(Z=0\) almost surely and every baseline is equivalent.
\end{proposition}

\begin{proof}\label{proof-proposition-optimal-scalar-state-baseline}
Normalization of the policy gives \(\mathbb E[Z\mid s]=\sum_a\nabla\pi_\theta(a\mid s)=0\). The mean is therefore independent of \(b\). Subtracting its squared norm from the second moment does not change the minimizer. Expand
\[
\mathbb E[\|Z\|^2(Y-b)^2\mid s]
=\mathbb E[\|Z\|^2Y^2\mid s]
-2b\,\mathbb E[\|Z\|^2Y\mid s]+b^2c(s).
\]
Completing the square gives \(M(b)=M(b_*)+c(s)(b-b_*)^2\). This proves both optimality and the exact variance penalty for a non-optimal baseline.
\end{proof}

In general \(b_*\ne V^\pi(s)\): the optimal baseline weights actions by squared score length. A baseline fitted using the very same action/return can also become action dependent. To preserve the displayed conditional argument, treat the fitted baseline as fixed using independent data, or condition on training data independent of the current action sample. An action-dependent \(b(s,a)\) requires the correction
\[
Z(Y-b(s,A))+\sum_a\pi_\theta(a\mid s)z_\theta(s,a)b(s,a),
\]
whose expectation is \(\mathbb E[ZY\mid s]\); simply subtracting \(Zb(s,A)\) is generally biased.

\begin{workedexample}[a zero-variance baseline]\label{example-the-best-baseline-is-not-the-value}
In a one-step Bernoulli bandit with reward \(Y=A\), let \(p=1/4\). The logit score is \(Z=A-p\), so
\[
V=p=\tfrac14,\qquad b_*=
\frac{p(1-p)^2}{p(1-p)^2+(1-p)p^2}=1-p=\tfrac34.
\]
With \(b=b_*\), both action outcomes give \(Z(Y-b)=p(1-p)=3/16\). The gradient estimator has zero variance; using the value baseline does not attain this.
\end{workedexample}

The minimizing baseline above concerns one score term. For an entire trajectory the variance also includes cross-time covariances. If a baseline is learned on the same data, the zero-mean argument requires conditional independence from the sampled action given the history, or a separate justification.

{::nomarkdown}
<span class="rl-anchor" id="exercise-19-3"></span>
{:/nomarkdown}

### 14.5  A Bernoulli policy {#softmax}

Write \(F=\mathbb E_{d_\theta}[z_\theta z_\theta^\top]\) for the Fisher information under the discounted occupancy.

\begin{workedexample}[one-state softmax]\label{example-one-state-softmax}
Actions have rewards \(0,1\), both return to the same state, and \(p=\pi_\theta(1)=1/(1+e^{-\theta})\). Then
\[
J=\frac p{1-\gamma},\quad z(1)=1-p,\quad z(0)=-p,\quad F=p(1-p).
\]
Since \(Q(1)-Q(0)=1\),
\[
\frac{\mathbb E[zQ]}{1-\gamma}
=\frac{p(1-p)(Q(1)-Q(0))}{1-\gamma}
=\frac{p(1-p)}{1-\gamma}=\frac{\mathrm{d}J}{\mathrm{d}\theta}.
\]
The natural-gradient direction is \(1/(1-\gamma)\), although the ordinary gradient vanishes as \(p\to0\) or \(1\).
\end{workedexample}

The interactive calculation below uses the one-step variant with rewards \(1,5\). Its expected reward is \(1+4p\) and the derivative with respect to the logit is \(4p(1-p)\).

{::nomarkdown}
<div class="rl-interactive" data-model="gradient"></div>
{:/nomarkdown}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-14-1}
<span class="rl-anchor" id="exercise-19-1"></span> Show that any state baseline \(b(s)\) can replace \(Q\) by \(Q-b\) in the theorem.

\begin{hint}
Condition on the state and differentiate the normalization of its action probabilities.
\end{hint}

\begin{solution}
\(\sum_a\pi(a\mid s)z(s,a)b(s)=b(s)\nabla\sum_a\pi(a\mid s)=0\) at every state. On the finite state space any finite baseline is integrable.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-14-2}
<span class="rl-anchor" id="exercise-19-2"></span> Bound the gradient error caused by truncating at horizon \(H\).

\begin{hint}
Bound the omitted double sum and evaluate the tail of a geometrically weighted arithmetic sequence.
\end{hint}

\begin{solution}
The proof gives \[\|\nabla J-\nabla J_H\|\le LR_{\max}\gamma^H\left[\frac{H+1}{1-\gamma}+\frac{\gamma}{(1-\gamma)^2}\right].\] Obtain the sum by writing \(t=H+j\) and using \(\sum_jj\gamma^j=\gamma/(1-\gamma)^2\).
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-14-3}
For a single Bernoulli action with logit parameter and \(p=1/4\), action one earns \(5\) and action zero earns \(1\). What are the possible gradient samples and their mean?

\begin{hint}
Use the score \(A-p\).
\end{hint}

\begin{solution}
The samples are \((3/4)5=3.75\) and \(-1/4\). Their weighted mean is \((1/4)3.75-(3/4)0.25=0.75\), matching \(4p(1-p)\).
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-14-4}
Why does drawing the largest-probability action at every step spoil the argument?

\begin{hint}
Check the conditional score mean under the actual sampler.
\end{hint}

\begin{solution}
With \(p=0.7\), always choosing one yields a score of \(0.3\) every time. It no longer averages to zero. An action with positive target probability is never sampled, so even ordinary importance weighting cannot recover its contribution.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-14-5}
Suppose a random reward \(U\) arrives before an independent fair Bernoulli action. How much variance does the term \(U(A-1/2)\) have when \(\mathbb E U^2=16\)?

\begin{hint}
Use independence and the zero mean of the score.
\end{hint}

\begin{solution}
Its mean is zero and its second moment is \(16(1/4)=4\). Removing it deletes a zero-mean term with positive variance. The total variance change also depends on covariance with the retained terms.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-14-6}
If all actions have the same score norm at a state, show that \(b_*=V^\pi(s)\).

\begin{hint}
Cancel the common squared-score factor in the optimal-baseline ratio.
\end{hint}

\begin{solution}
When \(\|Z\|^2=c>0\) almost surely, the common factor cancels: \(b_*=\mathbb E[Y\mid s]=\sum_a\pi(a\mid s)Q^\pi(s,a)=V^\pi(s)\).
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-14-7}
A programmer uses the same one-sample return as its own baseline. Is the update unbiased?

\begin{hint}
Evaluate the actual product before taking expectations.
\end{hint}

\begin{solution}
The product is \(z(G-G)=0\) on every draw. A baseline estimated using that action need not be conditionally independent of it. Fitting on independent data or leaving that trajectory out avoids this particular dependence.
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 9</a></li>
<li><a href="https://doi.org/10.1007/BF00992696">Williams, Simple Statistical Gradient-Following Algorithms for Connectionist Reinforcement Learning</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton and Barto, Reinforcement Learning: An Introduction, second edition</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
