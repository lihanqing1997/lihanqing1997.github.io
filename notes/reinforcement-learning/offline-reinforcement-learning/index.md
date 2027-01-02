---
layout: note-detail
breadcrumb_child_label_en: "9. Offline reinforcement learning"
breadcrumb_child_label_fr: "9. Apprentissage par renforcement hors ligne"
breadcrumb_child_label_zh: "9. 离线强化学习"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/function-approximation/"
note_next_url: "/notes/reinforcement-learning/multi-armed-bandits/"
note_template: unified-v1
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#coverage">Identifiability and coverage</a></li><li><a href="#evaluation">Off-policy evaluation</a></li><li><a href="#dr">Doubly robust estimation</a></li><li><a href="#fitted-q">Fitted Q-iteration with independent batches</a></li><li><a href="#pessimism">Pessimistic policy selection</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="a-fixed-dataset-changes-the-statistical-question"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="an-indistinguishable-pair-of-mdps"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="example-a-pessimistic-choice"></span>
{:/nomarkdown}

### 9.1  Identifiability and coverage {#coverage}

A fixed log is generated under a behavior policy \(\mu\). A target policy \(\pi\) may assign mass to actions absent from the log. The first question is whether the data law identifies its value.

\begin{theorem}[[Theorem 9.1 (a coverage obstruction).](#theorem-a-coverage-obstruction){: .note-permalink}]
For any offline algorithm returning a fixed Markov policy, there are two one-state discounted MDPs with identical dataset laws such that its expected suboptimality is at least \(1/[4(1-\gamma)]\) in one of them, regardless of the number of observations.
\end{theorem}
{: #theorem-a-coverage-obstruction data-result-number="9.1"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
Both actions return to the only state. The behavior always chooses \(a\), whose reward is \(1/2\). In model \(M_0\), action \(b\) has reward \(0\); in \(M_1\), it has reward \(1\). All rewards are deterministic. Every dataset, of any size, consists only of observed action \(a\) and reward \(1/2\), so its law is identical in the two models.
For a returned stationary policy, let \(q\in[0,1]\) be its probability of \(b\), including algorithmic randomness. The law of \(q\) is the same in both models. Direct evaluation gives
\[
J_0^*-J_0(\pi)=\frac{q}{2(1-\gamma)},\qquad
J_1^*-J_1(\pi)=\frac{1-q}{2(1-\gamma)}.
\]
Taking expectations and adding yields \(1/[2(1-\gamma)]\); their maximum is at least half that sum. For a returned time-dependent Markov policy, replace \(q\) by its normalized discounted frequency of action \(b\); the same calculation applies if the policy cannot learn from new deployment rewards. Allowing such new information is an online/adaptive-deployment problem, outside the fixed-policy offline claim.
\end{proof}
{: #proof-theorem-a-coverage-obstruction data-proof-status="proof"}

\begin{proposition}[[Proposition 9.2 (coverage transfer).](#proposition-coverage-transfer){: .note-permalink}]
For state-action laws \(\nu,\xi\) with \(\xi\ll\nu\) and \(\|\mathrm{d}\xi/\mathrm{d}\nu\|_\infty\le C\),
\[
\|e\|_{L_2(\xi)}\le\sqrt C\,\|e\|_{L_2(\nu)},\qquad
\mathbb E_\xi|e|\le\sqrt C\,\|e\|_{L_2(\nu)}.
\]
\end{proposition}
{: #proposition-coverage-transfer data-result-number="9.2"}

\begin{proof}
Let \(w=\mathrm{d}\xi/\mathrm{d}\nu\). Since \(0\le w\le C\),
\[
\int e^2\,\mathrm{d}\xi=\int we^2\,\mathrm{d}\nu
\le C\int e^2\,\mathrm{d}\nu.
\]
Take square roots. Cauchy–Schwarz under the probability law \(\xi\) gives
\[
\int|e|\,\mathrm{d}\xi
\le\left(\int e^2\,\mathrm{d}\xi\right)^{1/2}
\left(\int1\,\mathrm{d}\xi\right)^{1/2}.
\]
For control, the needed \(\xi\)'s are occupancies induced by the relevant policies or sequences of policies; specifying only a convenient training distribution is insufficient.
\end{proof}
{: #proof-proposition-coverage-transfer data-proof-status="proof"}

\begin{example}[[Worked example 9.3 (small training error, large policy error).](#example-small-training-error-large-policy-error){: .note-permalink}]
Consider a one-step problem with two actions, rewards \(r(a)=0,r(b)=1\), and data law \(\nu(a)=1\). Let \(Q(a)=0,Q(b)=-M\) for \(M>0\). Then
\[
\|Q-Q^*\|_{L_2(\nu)}=0,
\]
but the greedy policy chooses \(a\) and loses reward \(1\). The missing action has zero data mass, so no finite coverage coefficient transfers the training norm to the optimal action distribution.
\end{example}
{: #example-small-training-error-large-policy-error data-result-number="9.3"}

### 9.2  Off-policy evaluation {#evaluation}

\begin{definition}[[Definition 9.4 (Importance ratios and overlap).](#definition-importance-ratios-and-overlap){: .note-permalink}]
Use stages \(t=0,\ldots,H-1\), discount \(0\le\gamma\le1\), target policy \(\pi_t\), and known behavior policy \(\mu_t\). Initial laws and environment kernels are identical. Assume overlap:
\(\pi_t(a\mid s)>0\Rightarrow\mu_t(a\mid s)>0\) on target-reachable histories. Under behavior data define
\[
\rho_t=\frac{\pi_t(A_t\mid S_t)}{\mu_t(A_t\mid S_t)},\quad
W_t=\prod_{j=0}^t\rho_j,\quad W_{-1}=1.
\]
Policies may be history dependent if the ratios use those same histories. We display Markov notation for readability.
\end{definition}
{: #definition-importance-ratios-and-overlap data-result-number="9.4"}

\begin{proposition}[[Proposition 9.5 (per-decision importance sampling).](#proposition-per-decision-importance-sampling){: .note-permalink}]
For integrable \(f_t\) measurable through \((S_t,A_t,R_{t+1},S_{t+1})\),
\[
\mathbb E_\mu[W_tf_t]=\mathbb E_\pi[f_t],\qquad
J_\pi=\mathbb E_\mu\sum_{t=0}^{H-1}\gamma^tW_tR_{t+1}.
\]
\end{proposition}
{: #proposition-per-decision-importance-sampling data-result-number="9.5"}

\begin{proof}
For a finite prefix, its probability/kernel product under \(\mu\) has factors
\[
\rho_{\mathrm{init}}(s_0)
\prod_{j=0}^{t}\mu_j(a_j\mid s_j)
K_j(\mathrm{d}r_{j+1},s_{j+1}\mid s_j,a_j).
\]
Multiplying by \(W_t\) cancels each behavior action factor and replaces it by \(\pi_j(a_j\mid s_j)\). Overlap ensures that every target-positive path is represented. Summing states/actions and integrating rewards therefore yields the target expectation, first for nonnegative \(f_t\), then for integrable signed \(f_t\) by positive and negative parts. Taking \(f_t=R_{t+1}\) and summing the finite horizon proves the value identity. In particular \(\mathbb E_\mu W_t=1\).
\end{proof}
{: #proof-proposition-per-decision-importance-sampling data-proof-status="proof"}

For bounded rewards and \(\gamma<1\), the infinite-horizon extension is justified in \(L^1\), even without uniformly bounded ratios:
\[
\sum_{t=0}^\infty\mathbb E_\mu|\gamma^tW_tR_{t+1}|
\le\sum_{t=0}^\infty\gamma^tR_{\max}\mathbb E_\mu W_t
=\frac{R_{\max}}{1-\gamma}<\infty.
\]
Finite variance is a separate requirement: \(\mathbb E W_t^2\) can grow exponentially. Self-normalizing weights may reduce instability but generally sacrifices finite-sample unbiasedness.

### 9.3  Doubly robust estimation {#dr}

Choose fixed approximations \(\widehat Q_t\), set
\(\widehat V_t(s)=\sum_a\pi_t(a\mid s)\widehat Q_t(s,a)\), and \(\widehat V_H=0\). Define
\[
\widehat J_{\mathrm{DR}}=\widehat V_0(S_0)+
\sum_{t=0}^{H-1}\gamma^t W_t
[R_{t+1}+\gamma\widehat V_{t+1}(S_{t+1})-\widehat Q_t(S_t,A_t)].
\]

Why “doubly robust”? The mean equals the target value if the path weights are correct, even when the value predictions are imperfect. It also equals the target if the predictions are exact, with integrable correction terms whose weights are known before the next outcome. In the first argument intermediate predicted values cancel across time. In the second each prediction error has conditional mean zero.

\begin{proof}
With true weights, the change-of-measure identity and action averaging give
\[
\begin{aligned}
\mathbb E_\mu\widehat J_{\mathrm{DR}}
&=\mathbb E_\pi\widehat V_0(S_0)+
\sum_{t=0}^{H-1}\gamma^t
\mathbb E_\pi[R_{t+1}+\gamma\widehat V_{t+1}(S_{t+1})
-\widehat V_t(S_t)]\\
&=J_\pi+\gamma^H\mathbb E_\pi\widehat V_H(S_H)=J_\pi.
\end{aligned}
\]
Every intermediate value term cancels with the adjacent time step. Alternatively, if \(\widehat Q_t=Q_t^\pi\), the bracket has conditional mean zero given the history through \(A_t\):
\[
\mathbb E_\mu[R_{t+1}+\gamma V_{t+1}^\pi(S_{t+1})
-Q_t^\pi(S_t,A_t)\mid\mathcal F_t]=0.
\]
It remains zero after multiplication by any integrable \(\mathcal F_t\)-measurable weight (with the product integrable). Therefore exact \(Q^\pi\) yields unbiasedness even for misspecified predictable weights, provided the initial value is also exact. These are the two separate robustness statements. They do not imply unbiasedness when both components are wrong.
\end{proof}
{: #proof-4 data-proof-status="proof"}

For a contextual bandit let \(q(s,a)=\mathbb E[R\mid s,a]\), and use a positive fitted propensity \(\widehat\mu\). With fixed fitted functions, the conditional DR bias at state \(s\) is exactly
\[
\begin{aligned}
&\sum_a\pi(a\mid s)\widehat q(s,a)
+\sum_a\mu(a\mid s)\frac{\pi(a\mid s)}{\widehat\mu(a\mid s)}
[q(s,a)-\widehat q(s,a)]
-\sum_a\pi(a\mid s)q(s,a)\\
&=\sum_a\pi(a\mid s)
\frac{\widehat\mu(a\mid s)-\mu(a\mid s)}{\widehat\mu(a\mid s)}
[\widehat q(s,a)-q(s,a)].
\end{aligned}
\]
This algebra explains the product of nuisance errors. Cauchy–Schwarz bounds its averaged magnitude by the product of the corresponding \(L^2\) norms, with the inverse propensity included in the first factor.

Cross-fitting trains nuisance functions on other independent episodes and evaluates each held-out episode with those fixed functions. Conditional on training data, the preceding identities apply. Splitting transitions from one dependent trajectory does not create independent folds. Likewise, selecting the target policy on evaluation data requires additional uniform or held-out analysis. A classical iid central limit theorem needs a finite second moment; weights having mean one alone do not ensure it.

\begin{example}[[Worked example 9.6 (rare behavior actions).](#example-rare-behavior-actions){: .note-permalink}]
In a one-step problem, the target always takes action \(b\), the behavior takes it with probability \(0.1\), and its deterministic reward is one. The importance-sampling estimate is \(10\) with probability \(0.1\) and \(0\) otherwise. Thus
\[
\mathbb E\widehat J_{\mathrm{IS}}=1,\qquad
\operatorname{Var}(\widehat J_{\mathrm{IS}})=0.1(10)^2-1=9.
\]
For \(n\) independent episodes the mean has variance \(9/n\). With exact \(\widehat q(b)=1\), the DR correction is zero and its estimate is identically one.
\end{example}
{: #example-rare-behavior-actions data-result-number="9.6"}

{::nomarkdown}
<span class="rl-anchor" id="what-function-approximation-must-control"></span>
{:/nomarkdown}

### 9.4  Fitted Q-iteration with independent batches {#fitted-q}

Use \(H\) stages, reward in \([0,1]\) and \(n\) independent tuples \((S,A,R,S')\) per stage with \((S,A)\sim\nu_h\) and the true conditional kernel. Assume independent batches across stages. Use classes \(\mathcal F_h\) of at most \(M\) functions taking values in \([0,H-h+1]\). Set \(\widehat V_{H+1}=0\) and work backward, \[\widehat Q_h\in\arg\min_{f\in\mathcal F_h}\sum_{i=1}^n(f(S_i,A_i)-R_i-\widehat V_{h+1}(S_i'))^2,\qquad \widehat V_h=\max_a\widehat Q_h(\cdot,a).\]

\begin{theorem}[[Theorem 9.7 (A finite-class guarantee).](#fitted-q-bound){: .note-permalink}]
Assume Bellman completeness. Suppose stage occupancies \(d_h^\pi\) from the specified initial law satisfy \(d_h^\pi\le C\nu_h\) for every deterministic Markov policy. For the greedy \(\widehat\pi\), with probability at least \(1-\delta\), \[J^*-J(\widehat\pi)\le 2H^2\sqrt{\frac{10C\log(HM/\delta)}{n}}.\]
\end{theorem}
{: #fitted-q-bound data-result-number="9.7"}

\begin{proof}
Condition on later batches. The conditional mean of \(Y=R+\widehat V_{h+1}(S')\) is \(g=r_h+P_h\widehat V_{h+1}\in\mathcal F_h\). For \(u=f-g\), the excess squared loss \(Z=(f-Y)^2-(g-Y)^2\) has mean \(m=\mathbb E_{\nu_h}u^2\). Since \(Z=u(f+g-2Y)\), \(\mathbb E Z^2\le4H^2m\) and \(|Z-m|\le2H^2\).

Applying Bernstein to the event \(\bar Z\le0\) for \(m>0\) gives probability at most \(\exp[-nm/(10H^2)]\). Taking a union over stages and functions bounds the selected residual \(e_h=\widehat Q_h-g\) by \(\|e_h\|_{L_2(\nu_h)}\le H\sqrt{10\log(HM/\delta)/n}\).

For any \(\pi\), telescoping \(\widehat V_h(S_h)-R_h-\widehat V_{h+1}(S_{h+1})\) gives \(\mathbb E\widehat V_1-J(\pi)\ge\sum_h\mathbb E_{d_h^\pi}e_h\), with equality for \(\widehat\pi\). Subtract at \(\pi^*\) and \(\widehat\pi\) and transfer each residual using \(\sqrt C\). This gives the claimed bound.
\end{proof}
{: data-proof-status="proof" #proof-fitted-q-bound}

This proof uses a fresh regression sample for each random target. With a shared log, one must justify uniform control of the targets or exploit the dependence structure.

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="pessimism-and-a-comparator-specific-guarantee"></span>
{:/nomarkdown}

### 9.5  Pessimistic policy selection {#pessimism}

Suppose a policy class \(\Pi\) has simultaneous confidence bounds, on one event \(\mathcal E\) of probability at least \(1-\delta\):
\[
|\widehat J(\pi)-J(\pi)|\le b(\pi)\qquad\text{for every }\pi\in\Pi.
\]
The functions and the selected policy may be data dependent; simultaneity is what makes selection valid. Put \(\underline J(\pi)=\widehat J(\pi)-b(\pi)\), and choose \(\widehat\pi\) satisfying
\(\underline J(\widehat\pi)\ge\sup_{\pi\in\Pi}\underline J(\pi)-\eta\).

\begin{proposition}[[Proposition 9.8 (pessimistic policy selection).](#proposition-pessimistic-policy-selection){: .note-permalink}]
On \(\mathcal E\), for every comparator \(\pi\in\Pi\),
\[
J(\pi)-J(\widehat\pi)\le2b(\pi)+\eta.
\]
\end{proposition}
{: #proposition-pessimistic-policy-selection data-result-number="9.8"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
On the common confidence event,
\[
\begin{aligned}
J(\widehat\pi)
&\ge\underline J(\widehat\pi)
\ge\underline J(\pi)-\eta\\
&=\widehat J(\pi)-b(\pi)-\eta
\ge J(\pi)-2b(\pi)-\eta.
\end{aligned}
\]
Rearrange. The bound depends on the uncertainty of the chosen comparator, not directly on \(b(\widehat\pi)\). Simultaneous validity is still needed even if some policies have very large or vacuous bounds.
\end{proof}
{: #proof-proposition-pessimistic-policy-selection data-proof-status="proof"}

A model-based version uses a confidence set \(\mathcal M\) containing the true model and \(\underline J(\pi)=\inf_{M\in\mathcal M}J_M(\pi)\). The same proof replaces \(2b(\pi)\) by \(J(\pi)-\inf_{M\in\mathcal M}J_M(\pi)\). To make this algorithm concrete, one must specify a statistically valid model set and solve or approximate the resulting optimization; writing an infimum alone is not an efficient algorithm.

A discrete-action conservative Q-learning penalty adds a multiple of \(\mathbb E_s[\log\sum_a\exp Q(s,a)-\mathbb E_{a\sim b(\cdot\mid s)}Q(s,a)]\) to a Bellman regression loss. Its derivative with respect to a logit-like value is \(\operatorname{softmax}(Q)_a-b(a\mid s)\). Descent pushes down actions with high implied mass relative to their data frequency. This surrogate does not by itself give the finite-class confidence intervals below.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-9-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-9-1">Exercise 9.1.</a></strong> Derive the bias from clipping a nonnegative one-step weight \(W\) at \(c\), when \(|R|\le R_{\max}\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Subtract the unclipped estimator and isolate the positive excess of the weight over the clipping threshold.

</details>

<details markdown="1">
<summary>Solution</summary>

\(\mathbb E[\min(W,c)R]-J=-\mathbb E[(W-c)_+R]\). Hence the absolute bias is at most \(R_{\max}\mathbb E[(W-c)_+]\). It is downward for nonnegative rewards, but has no fixed sign for signed rewards.

</details>

</li>

<li id="exercise-9-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-9-2">Exercise 9.2.</a></strong> If behavior takes the target action with probability \(p\) independently at every stage, what is \(\mathbb E W_{H-1}^2\) for a deterministic target action sequence?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

List the probability and the weight of the sole action sequence that agrees with the target.

</details>

<details markdown="1">
<summary>Solution</summary>

The sequence occurs with probability \(p^H\), and its weight is \(p^{-H}\); other paths have weight zero. Thus \(\mathbb EW_{H-1}^2=p^{-H}\), exposing exponential horizon dependence despite \(\mathbb EW_{H-1}=1\).

</details>

</li>

<li id="exercise-9-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-9-3">Exercise 9.3.</a></strong> Suppose the evaluation density ratio relative to training is at most \(9\). Bound evaluation RMSE by training RMSE.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Insert the ratio into the second moment.

</details>

<details markdown="1">
<summary>Solution</summary>

For error \(e\), \(\mathbb E_{\mathrm{eval}}e^2=\mathbb E_{\mathrm{train}}[we^2]\le9\mathbb E_{\mathrm{train}}e^2\). Taking square roots gives a factor of three. Missing support can make the ratio infinite.

</details>

</li>

<li id="exercise-9-4" markdown="1">

<span class="rl-anchor" id="exercise-31-1"></span>

<span class="rl-anchor" id="exercise-21-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-9-4">Exercise 9.4.</a></strong> Under the same confidence event, derive a lower bound on improvement over a known baseline policy \(\pi_b\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare a lower confidence value for the selected policy with an upper confidence value for the baseline.

</details>

<details markdown="1">
<summary>Solution</summary>

\(J(\widehat\pi)-J(\pi_b)\ge\underline J(\widehat\pi)-[\widehat J(\pi_b)+b(\pi_b)]\). A positive right-hand side certifies improvement; merely maximizing a lower bound does not automatically certify improvement over the true baseline value.

</details>

</li>

<li id="exercise-9-5" markdown="1">

<span class="rl-anchor" id="exercise-31-2"></span>

<span class="rl-anchor" id="exercise-21-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-9-5">Exercise 9.5.</a></strong> If \(b(\pi)\le B\sqrt{C(\pi;\nu)/n}\), how large must \(n\) be for the theorem to give comparator loss at most \(\varepsilon\), with exact optimization?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Insert the proposed radius into the comparator guarantee and solve for the sample count.

</details>

<details markdown="1">
<summary>Solution</summary>

It suffices that \(2B\sqrt{C(\pi;\nu)/n}\le\varepsilon\), or \(n\ge4B^2C(\pi;\nu)/\varepsilon^2\). This deduction is conditional on a valid simultaneous radius; it is not a derivation of that radius.

</details>

</li>

<li id="exercise-9-6" markdown="1">

<span class="rl-anchor" id="exercise-31-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-9-6">Exercise 9.6.</a></strong> With \(100\) fixed candidates and desired failure probability \(0.05\), what per-policy error suffices?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use a union bound.

</details>

<details markdown="1">
<summary>Solution</summary>

Choose \(0.05/100=0.0005\). Summing the individual failure bounds gives at most \(0.05\) without an independence assumption across candidates.

</details>

</li>

<li id="exercise-9-7" markdown="1">

<span class="rl-anchor" id="exercise-31-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-9-7">Exercise 9.7.</a></strong> For equal Q-values and behavior probabilities \((0.9,0.1)\) compute the conservative penalty gradient.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The softmax is uniform.

</details>

<details markdown="1">
<summary>Solution</summary>

The gradient is \((0.5,0.5)-(0.9,0.1)=(-0.4,0.4)\). A descent step raises the frequent action relative to the rare one. The gradient sums to zero, reflecting invariance to a common shift.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 4</a></li>
<li><a href="https://arxiv.org/abs/2510.04088">Jiang–Xie, Offline Reinforcement Learning in Large State Spaces: Algorithms and Guarantees (2025)</a></li>
<li><a href="https://arxiv.org/abs/2006.04779">CQL</a></li>
<li><a href="https://proceedings.mlr.press/v48/jiang16.html">Jiang–Li, doubly robust off-policy value evaluation</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
