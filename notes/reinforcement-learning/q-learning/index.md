---
layout: note-detail
breadcrumb_child_label_en: "7. Model-free control"
breadcrumb_child_label_fr: "7. Contrôle sans modèle"
breadcrumb_child_label_zh: "7. 无模型控制"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/temporal-difference-learning/"
note_next_url: "/notes/reinforcement-learning/function-approximation/"
note_template: unified-v1
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-3">Lab 3</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#q-learning">The optimal action-value operator</a></li><li><a href="#updates">Behavior, sampling and convergence</a></li><li><a href="#sarsa">SARSA and expected SARSA</a></li><li><a href="#double">Maximization bias and Double Q-learning</a></li><li><a href="#multistep">Off-policy multistep targets</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="the-action-value-optimality-operator"></span>
{:/nomarkdown}

### 7.1  The optimal action-value operator {#q-learning}

The behavior policy determines which \((S_t,A_t)\) are sampled. The target determines which continuation appears in the backup. A control algorithm seeks an optimal policy with no transition matrix as input.

For a vector on admissible state-action pairs, define
\[
(\mathcal TQ)(s,a)=r(s,a)+\gamma\sum_{s'}P(s'\mid s,a)\max_bQ(s',b).
\]
Its unique fixed point is \(Q^*\). The maximum inequality proves
\[
\begin{aligned}
|(\mathcal TQ-\mathcal TU)(s,a)|
&\le\gamma\sum_{s'}P(s'\mid s,a)
\left|\max_bQ(s',b)-\max_bU(s',b)\right|\\
&\le\gamma\|Q-U\|_\infty.
\end{aligned}
\]
Thus the [stochastic contraction theorem in Appendix B](/notes/reinforcement-learning/stochastic-approximation/#asynchronous) can act on state-action coordinates.

{::nomarkdown}
<span class="rl-anchor" id="behavior-information-and-the-update"></span>
{:/nomarkdown}

### 7.2  Behavior, sampling and convergence {#updates}

Let \(\mathcal F_t\) contain the observed history, \(Q_t\), and the already chosen action \(A_t\). The behavior policy can depend on the past. The environment still samples from \(K(\cdot\mid S_t,A_t)\). Update only \((S_t,A_t)\):
\[
Q_{t+1}(S_t,A_t)
=(1-\alpha_t)Q_t(S_t,A_t)
+\alpha_t\left[R_{t+1}+\gamma\max_bQ_t(S_{t+1},b)\right].
\]
Since \(Q_t,S_t,A_t\) are measurable at time \(t\),
\[
\mathbb E[R_{t+1}+\gamma\max_bQ_t(S_{t+1},b)\mid\mathcal F_t]
=(\mathcal TQ_t)(S_t,A_t).
\]
No next-action likelihood ratio is needed: the next action is maximized inside the target, not sampled from the behavior policy.

\begin{theorem}[[Theorem 7.1 (bounded tabular convergence).](#theorem-bounded-tabular-convergence){: .note-permalink}]
Assume a finite discounted MDP with \(|R_{t+1}|\le R_{\max}\); every state-action pair is sampled infinitely often almost surely; and the step on its \(k\)-th visit is a deterministic \(\alpha_{s,a,k}\in(0,1]\) with divergent sum and square-summable squares. Then \(Q_t\to Q^*\) almost surely.
\end{theorem}
{: #theorem-bounded-tabular-convergence data-result-number="7.1"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
Take \(B=\max\{\|Q_0\|_\infty,R_{\max}/(1-\gamma)\}\). If \(\|Q_t\|_\infty\le B\), then
\[
\left|R_{t+1}+\gamma\max_bQ_t(S_{t+1},b)\right|
\le R_{\max}+\gamma B\le B.
\]
Every updated coordinate is a convex combination of two numbers in \([-B,B]\). Hence \(\|Q_t\|_\infty\le B\) by induction. Define
\[
M_{t+1}=R_{t+1}+\gamma\max_bQ_t(S_{t+1},b)-(\mathcal TQ_t)(S_t,A_t).
\]
The conditional-mean identity implies \(\mathbb E[M_{t+1}\mid\mathcal F_t]=0\). Both target and its conditional mean lie in \([-B,B]\), so
\[
|M_{t+1}|\le2B,\qquad
\mathbb E[M_{t+1}^2\mid\mathcal F_t]\le4B^2.
\]
Apply the stochastic-contraction theorem from TD with \(F=\mathcal T\), selected coordinate \((S_t,A_t)\), and zero noise at unselected coordinates. Boundedness, noise moments, contraction, local steps, and infinite coordinate coverage have all been checked.
\end{proof}
{: #proof-theorem-bounded-tabular-convergence data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="sarsa-and-expected-sarsa"></span>
{:/nomarkdown}

### 7.3  SARSA and expected SARSA {#sarsa}

Write \((T_Q^\pi Q)(s,a)=r(s,a)+\gamma\sum_{x,b}P(x\mid s,a)\pi(b\mid x)Q(x,b)\). A SARSA observation is the tuple \((S_t,A_t,R_{t+1},S_{t+1},A_{t+1})\).

For a fixed policy \(\pi\), SARSA replaces the maximum by \(Q_t(S_{t+1},A_{t+1})\), where the next action is drawn from \(\pi\). Expected SARSA uses its conditional mean:
\[
Y_t^{\mathrm{ES}}=R_{t+1}+\gamma\sum_b\pi(b\mid S_{t+1})Q_t(S_{t+1},b).
\]
With fixed \(\pi\), the mean operator is \(T_Q^\pi\), whose fixed point is \(Q^\pi\). Control with an evolving policy additionally requires control of that evolving mean operator. Greedy-in-the-limit with infinite exploration is a condition on both approximation to greediness and visitation; neither condition follows from the other.

\begin{proposition}[[Proposition 7.2 (conditional variance for expected SARSA).](#proposition-conditional-variance-for-expected-sarsa){: .note-permalink}]
For a fixed \(Q_t\) and policy, replacing the sampled next action by its conditional average preserves the mean target and cannot increase its conditional variance.
\end{proposition}
{: #proposition-conditional-variance-for-expected-sarsa data-result-number="7.2"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
Let \(\mathcal G_t=\sigma(\mathcal F_t,R_{t+1},S_{t+1})\), and let \(Y_t=R_{t+1}+\gamma Q_t(S_{t+1},A_{t+1})\). Then
\[
\mathbb E[Y_t\mid\mathcal G_t]=Y_t^{\mathrm{ES}}.
\]
The tower property preserves the mean conditional on \(\mathcal F_t\). The conditional variance decomposition gives
\[
\operatorname{Var}(Y_t\mid\mathcal F_t)
=\operatorname{Var}(Y_t^{\mathrm{ES}}\mid\mathcal F_t)
+\mathbb E[\operatorname{Var}(Y_t\mid\mathcal G_t)\mid\mathcal F_t]
\ge\operatorname{Var}(Y_t^{\mathrm{ES}}\mid\mathcal F_t).
\]
This is a genuine conditional-expectation variance reduction with its conditioning fields specified.
\end{proof}
{: #proof-proposition-conditional-variance-for-expected-sarsa data-proof-status="proof"}

For tabular control, use the same assignment \(Q(s,a)\gets Q(s,a)+\alpha[Y-Q(s,a)]\) with each method’s target \(Y\). At true termination use \(Y=R\). For SARSA the sampled successor action must be the action actually taken on the next step.

\begin{example}[[Example 7.3 (Behavior and greedy continuation).](#cliff){: .note-permalink}]
Let \(r=-1,\gamma=0.9\) and next-state action values be \((5,-15)\). If behavior chooses the second action with probability \(0.1\), Q-learning uses \(3.5\). Expected SARSA uses \(-1+0.9(0.9\cdot5-0.1\cdot15)=1.7\). SARSA uses \(3.5\) or \(-14.5\).
\end{example}
{: #cliff data-result-number="7.3"}

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="maximization-bias-and-double-estimation"></span>
{:/nomarkdown}

### 7.4  Maximization bias and Double Q-learning {#double}

\begin{proposition}[[Proposition 7.4 (Maximization bias and double estimation).](#proposition-maximization-bias-and-double-estimation){: .note-permalink}]
If \(\widehat q_a=q_a+\epsilon_a\) are integrable and \(\mathbb E\epsilon_a=0\), then \(\mathbb E\max_a\widehat q_a\ge\max_aq_a\).
\end{proposition}
{: #proposition-maximization-bias-and-double-estimation data-result-number="7.4"}

{::nomarkdown}
<span class="rl-anchor" id="proof-3"></span>
{:/nomarkdown}

\begin{proof}
Choose \(a^*\in\arg\max_aq_a\). Pointwise, \(\max_a\widehat q_a\ge\widehat q_{a^*}\), so
\[
\mathbb E\max_a\widehat q_a\ge\mathbb E\widehat q_{a^*}=q_{a^*}=\max_aq_a.
\]
For an independent evaluation vector \(\widetilde q\) with \(\mathbb E\widetilde q_a=q_a\), and selector \(\hat a\) determined only by \(\widehat q\),
\[
\mathbb E[\widetilde q_{\hat a}\mid\widehat q]=q_{\hat a},
\qquad \mathbb E\widetilde q_{\hat a}=\mathbb E q_{\hat a}\le\max_aq_a.
\]
Independent selection and evaluation remove this upward same-noise bias, but can introduce loss by selecting the wrong action. Online double-Q estimates are not generally independent, so this identity is an explanatory idealization, not a blanket finite-sample guarantee.
\end{proof}
{: #proof-proposition-maximization-bias-and-double-estimation data-proof-status="proof"}

\begin{example}[[Worked example 7.5 (two noisy tied actions).](#example-two-noisy-tied-actions){: .note-permalink}]
Let \(q_1=q_2=0\), and let the estimation errors be independent fair signs. Their maximum is \(-1\) with probability \(1/4\), and \(1\) with probability \(3/4\). Therefore
\[
\mathbb E\max(\widehat q_1,\widehat q_2)=-\tfrac14+\tfrac34=\tfrac12.
\]
Evaluating the selected action with an independent fair-sign estimate gives mean zero. In a discounted target, the upward contribution from this example is \(\gamma/2\).
\end{example}
{: #example-two-noisy-tied-actions data-result-number="7.5"}

Suppose two noisy estimates of the same two actions are \(Q^A=(7,4)\) and \(Q^B=(3,6)\). Using \(A\) to select and evaluate gives \(7\). Using \(A\) to select and \(B\) to evaluate gives \(3\). This separates selection from evaluation, although one realized answer can still be far from the truth.

**Double Q-learning** flips a fair coin at each update. When updating \(A\), choose \(b^*\in\arg\max_b Q^A(s',b)\) and use \(r+\gamma Q^B(s',b^*)\). When updating \(B\), swap the roles. Use a behavior rule such as exploration around the maximizer of \(Q^A+Q^B\). Shared experience can correlate the two tables. Independence is an illustrative bias calculation, not a property guaranteed by the coin flip.

### 7.5  Off-policy multistep targets {#multistep}

For fixed target \(\pi\) and behavior \(\mu\) with \(\pi(\cdot\mid s)\ll\mu(\cdot\mid s)\), define \(w_j=\pi(A_j\mid S_j)/\mu(A_j\mid S_j)\) and \(W_k=\prod_{j=1}^kw_j\), with \(W_0=1\). Conditional on the initial pair, an unbiased sample of \((T_Q^\pi)^nQ\) for fixed \(Q\) is \[\sum_{k=0}^{n-1}\gamma^kW_k R_{k+1}+\gamma^n W_n Q(S_n,A_n).\]

\begin{proof}
The law of the initial pair is fixed. For each successive action the factor \(w_j\) changes its conditional law to \(\pi\). All environment factors cancel. Each summand therefore has its target-policy expectation. Iterating the Bellman equation \(n\) times proves the formula.
\end{proof}
{: data-proof-status="proof" #proof-example-two-noisy-tied-actions}

Importance ratios \(\rho_t=\pi(A_t\mid S_t)/\mu(A_t\mid S_t)\) correct the target policy, but their products can have large variance. Retrace and V-trace truncate some coefficients. Their fixed points depend on which ratios are clipped: clipping trace propagation need not introduce the same bias as clipping the policy correction in the TD residual. Specify the entire operator before claiming either exactness or bias. The unweighted on-policy proof above does not establish an off-policy theorem.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-7-1" markdown="1">

<span class="rl-anchor" id="exercise-12-1"></span>

<span class="rl-anchor" id="exercise-10-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-7-1">Exercise 7.1.</a></strong> In a one-state two-action problem, can Q-learning identify both values if one action is never sampled?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare two environments that agree on all sampled actions and differ on the unsampled one.

</details>

<details markdown="1">
<summary>Solution</summary>

No. Its untouched Q entry retains its initialization and may dominate the max target. Two reward models agreeing on the sampled action but differing on the other generate identical data, yet can have different optimal policies.

</details>

</li>

<li id="exercise-7-2" markdown="1">

<span class="rl-anchor" id="exercise-12-2"></span>

<span class="rl-anchor" id="exercise-10-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-7-2">Exercise 7.2.</a></strong> For fixed \(\pi\), bound the mean-target difference between the max backup and the expected-SARSA backup if \(\pi\) puts mass at least \(1-\epsilon\) on greedy actions and \(\|Q\|_\infty\le B\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Separate the probability mass on maximizing actions from the remaining mass.

</details>

<details markdown="1">
<summary>Solution</summary>

At each state, \(0\le\max_bQ(s,b)-\sum_b\pi(b\mid s)Q(s,b)\le2B\epsilon\). Multiplying by \(\gamma\) and averaging over the transition gives a bound \(2\gamma B\epsilon\).

</details>

</li>

<li id="exercise-7-3" markdown="1">

<span class="rl-anchor" id="exercise-12-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-7-3">Exercise 7.3.</a></strong> Use the two displayed tables, \(r=1\) and \(\gamma=0.5\). Find both Double Q targets.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The selecting table is the table being updated.

</details>

<details markdown="1">
<summary>Solution</summary>

When updating \(A\), select the first action and evaluate it at \(3\), giving \(2.5\). When updating \(B\), select the second and evaluate it at \(4\), giving \(3\). The other table stays unchanged on each update.

</details>

</li>

<li id="exercise-7-4" markdown="1">

<span class="rl-anchor" id="exercise-12-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-7-4">Exercise 7.4.</a></strong> Compute the SARSA target variance in the two-action example conditional on the observed transition and current table.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the two-point variance formula.

</details>

<details markdown="1">
<summary>Solution</summary>

The two values differ by \(18\). The conditional variance is \(0.9\cdot0.1\cdot18^2=29.16\). Expected SARSA removes this part of the variance, while the environment may still be random.

</details>

</li>

<li id="exercise-7-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-7-5">Exercise 7.5.</a></strong> When does an unweighted two-step behavior backup followed by a maximum have the optimal two-step mean?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Condition on the intermediate state.

</details>

<details markdown="1">
<summary>Solution</summary>

Its mean is \(T_Q^\mu\mathcal T Q\). Equality with \(\mathcal T^2 Q\) holds for \(\gamma>0\) at a given initial pair exactly when \(\mu\) is supported on maximizers of \((\mathcal T Q)(x,\cdot)\) at every successor of positive probability. The expected nonnegative gap then vanishes. At \(\gamma=0\) the continuation has zero weight.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 2–3</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton–Barto, Reinforcement Learning: An Introduction, second edition</a></li>
<li><a href="https://doi.org/10.1007/BF00992698">Watkins–Dayan, Q-learning (1992)</a></li>
<li><a href="https://arxiv.org/abs/1606.02647">Munos et al., Safe and efficient off-policy reinforcement learning</a></li>
<li><a href="https://proceedings.mlr.press/v80/espeholt18a.html">Espeholt et al., IMPALA</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
