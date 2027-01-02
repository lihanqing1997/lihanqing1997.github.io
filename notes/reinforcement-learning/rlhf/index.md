---
layout: note-detail
breadcrumb_child_label_en: "20. Reinforcement learning for language models"
breadcrumb_child_label_fr: "20. Apprentissage par renforcement pour les modèles de langue"
breadcrumb_child_label_zh: "20. 语言模型的强化学习"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/imitation-learning/"
note_next_url: "/notes/reinforcement-learning/monte-carlo-tree-search/"
note_template: unified-v1
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-6">Lab 6</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#language">Token decisions and sequence probabilities</a></li><li><a href="#rlhf">Reinforcement learning from human feedback</a></li><li><a href="#policies">Reference, behavior and current policies</a></li><li><a href="#dpo">Direct preference optimization</a></li><li><a href="#grpo">Group relative policy optimization</a></li><li><a href="#verification">Verifiable rewards and evaluation</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

### 20.1  Token decisions and sequence probabilities {#language}

In reinforcement learning from human feedback (RLHF), the policy learns from a signal based on people’s judgments. For a prompt \(x\), write a response as \(y=(y_1,\ldots,y_T)\), including the stop token when sampled. The state is the prompt and generated prefix, the action is the next token and the transition appends it. The policy probability factorizes as

\[
\pi_\theta(y\mid x)=\prod_{t=1}^T\pi_\theta(y_t\mid x,y_{<t}).
\]

Use an undiscounted finite generation budget with a specified stopping rule. A reward model from [Chapter 19](/notes/reinforcement-learning/imitation-learning/#preferences) may score only the final response.

For example, suppose a model answering “six times seven?” first emits a token for “42” with probability \(0.4\), then a stop token with probability \(0.5\). This particular two-token response has probability \(0.4(0.5)=0.2\). A final correctness score arrives after stopping. A trajectory records both choices, so that final score can provide a learning signal for both token probabilities.

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

### 20.2  Reinforcement learning from human feedback {#rlhf}

Let \(q\) be a frozen reference with support on generated responses. For a fixed prompt, maximize

\[
\mathcal J(\pi)=\mathbb E_\pi r_\phi(x,Y)-\beta D_{\mathrm{KL}}(\pi(\cdot\mid x)\Vert q(\cdot\mid x)),\quad \beta>0.
\]

Over a finite response space, set \(Z=\sum_y q(y\mid x)e^{r_\phi(x,y)/\beta}\). Expanding the KL to \(\pi^*(y\mid x)=q(y\mid x)e^{r_\phi(x,y)/\beta}/Z\) gives \(\mathcal J(\pi)=\beta\log Z-\beta D_{\mathrm{KL}}(\pi\Vert\pi^*)\). This is the Gibbs calculation from [Chapter 17](/notes/reinforcement-learning/trust-regions-and-ppo/#regularization). The optimum is a property of unrestricted distributions. A shared neural model need not realize it at every prompt.

For the two responses in [Chapter 19](/notes/reinforcement-learning/imitation-learning/#preferences), let the reference assign the correct one probability \(1/3\). A gap \(\log4\) at \(\beta=1\) multiplies its odds \(1/2\) by four, producing probability \(2/3\). A biased scorer would tilt the policy just as efficiently in the wrong direction.

\begin{proposition}[[Proposition 20.1 (Sequence KL as a sum of token contributions).](#kl-chain){: .note-permalink}]
For a common finite generation horizon with a stop convention and \(\pi\ll q\), \[D_{\mathrm{KL}}(\pi(\cdot\mid x)\|q(\cdot\mid x))=\mathbb E_{y\sim\pi}\sum_{t=1}^{T(y)}D_{\mathrm{KL}}(\pi(\cdot\mid x,y_{<t})\|q(\cdot\mid x,y_{<t})).\]
\end{proposition}
{: #kl-chain data-result-number="20.1"}

\begin{proof}
Factor both sequence probabilities and take the log ratio. Conditional expectation given each active prefix converts its next-token log ratio to a KL divergence. After a stop, both processes have a deterministic identical continuation, contributing zero.
\end{proof}
{: data-proof-status="proof" #proof-kl-chain}

{::nomarkdown}
<span class="rl-anchor" id="lesson-3"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-4"></span>
{:/nomarkdown}

### 20.3  Reference, behavior and current policies {#policies}

Follow one token through training. The *reference* \(q\) says how likely that token was under the policy we want to stay close to. The *old actor* \(\pi_{\mathrm{old}}\) supplies the probability under which we actually sampled it. These two numbers determine its KL reward contribution. During training the *current actor* \(\pi_\theta\) supplies a third number. Dividing it by the old probability tells PPO how much the sampled action has become more or less likely. The *critic* answers a separate question at that prefix: how much regularized return do we expect from the remaining tokens?

The response log ratio is a sum of token log ratios. On rollouts from the old actor, define

\[
r_t^{\mathrm{batch}}=-\beta\log\frac{\pi_{\mathrm{old}}(y_t\mid s_t)}{q(y_t\mid s_t)}+\mathbf1_{\{t=T\}}r_\phi(x,y).
\]

Its expected sum is the regularized objective at the old policy. Individual log ratios may be negative. When the policy is updated, these frozen rewards support a local policy-gradient step. They do not evaluate the new policy globally.

In the “42, stop” example we need two rows of model output. The row after reading the prompt assigns the probability to “42.” The row after reading the prompt plus “42” assigns the probability to stopping. Align each row with the token *that follows it* before summing log probabilities. This is the token-level version of recording the chosen action at the state where the decision was made.

With context \((x,y_1,y_2)\) the distribution after \(x\) scores \(y_1\), and the distribution after \(y_1\) scores \(y_2\). Using logits at the position already containing the answer token leaks the target. If a sampler changes the distribution by temperature or truncation, its logged probabilities and the target support must be accounted for consistently.

### 20.4  Direct preference optimization {#dpo}

Direct preference optimization (DPO) rearranges the optimum in [the regularized objective](/notes/reinforcement-learning/rlhf/#language). For a fixed prompt, \(r(x,y)=\beta\log\{\pi^*(y\mid x)/q(y\mid x)\}+\beta\log Z(x)\). Taking a difference between two responses removes the unknown normalizer. Replace the optimal policy by a parameterized candidate and define

\[
u_\theta(x,y)=\log\pi_\theta(y\mid x)-\log q(y\mid x),\qquad m=\beta\{u_\theta(x,y_w)-u_\theta(x,y_l)\}.
\]

Under the Bradley–Terry preference model, **direct preference optimization (DPO)** minimizes \(-\log\sigma(m)\) for winner \(y_w\) and loser \(y_l\). Differentiation gives

\[
\nabla L=-\beta\sigma(-m)\{\nabla\log\pi_\theta(y_w\mid x)-\nabla\log\pi_\theta(y_l\mid x)\}.
\]

Pairs already separated by a large positive margin receive little weight. Each response log probability is a sum over generated tokens. Replacing sums by token averages changes the statistical model.

Return to the two replies from [the regularized objective](/notes/reinforcement-learning/rlhf/#language). The reference gives the preferred reply probability \(1/3\), and the candidate gives it \(2/3\), so its policy-to-reference ratio is \(2\). The other reply’s ratio is \((1/3)/(2/3)=1/2\). At \(\beta=1\) the preference margin is \(\log 2-\log(1/2)=\log4\). If we ask the *policy to generate* a reply, it produces the preferred one with probability \(2/3\). If we show *both replies to a judge*, the fitted comparison model gives a win probability of \(\sigma(\log4)=4/5\).

### 20.5  Group relative policy optimization {#grpo}

For **GRPO**, sample \(G\) responses to one prompt from the old actor and assign each a reward \(r_i\). With outcome supervision a single standardized score is often used for all generated tokens in response \(i\). Here we use the population standard deviation within the group and a stabilizer \(\eta>0\).

\[
\bar r=G^{-1}\sum_i r_i,\quad s^2=G^{-1}\sum_i(r_i-\bar r)^2,\quad A_i=\frac{r_i-\bar r}{s+\eta}.
\]

For rewards \((1,0,0,1)\), the mean and standard deviation are both \(0.5\). Ignoring the tiny stabilizer gives \((1,-1,-1,1)\). A group of identical rewards supplies zero relative advantage even if every answer is wrong.

For ratio \(\rho_{it}=\pi_\theta(y_{it}\mid s_{it})/\pi_{\mathrm{old}}(y_{it}\mid s_{it})\), one outcome-based clipped surrogate with a separate reference penalty is

\[
\frac1G\sum_{i=1}^G\frac1{T_i}\sum_{t=1}^{T_i}\{\ell(\rho_{it},A_i)-\beta_{\mathrm{KL}} k_{it}\}.
\]

Here \(\ell\) is the clipped objective from [Chapter 17](/notes/reinforcement-learning/trust-regions-and-ppo/#ppo). For sampled token ratio \(u=q(y_{it}\mid s_{it})/\pi_\theta(y_{it}\mid s_{it})\), a common penalty is \(k=u-1-\log u\). Under current-policy draws at a fixed prefix with common support, \(\mathbb E u=1\), giving the forward KL in expectation. Old-policy draws after multiple updates need not have that property. Length weighting, normalization and penalty choices matter when reproducing results.

\begin{proposition}[[Proposition 20.2 (Effect of including the sampled answer in the mean).](#group-bias){: .note-permalink}]
Condition on a prompt and take \(G\) independent responses from the current policy. Write \(Z_i=\nabla\log\pi_\theta(Y_i\mid x)\), \(r_i=r(x,Y_i)\) and \(\bar r=G^{-1}\sum_i r_i\). For a fixed reward function, before scaling, clipping or token averaging, \[\mathbb E\left[\frac1G\sum_i Z_i(r_i-\bar r)\right]=(1-1/G)\nabla_\theta\mathbb E r_1.\]
\end{proposition}
{: #group-bias data-result-number="20.2"}

\begin{proof}
For \(i\ne j\), \(\mathbb E Z_i r_j=(\mathbb E Z_i)(\mathbb E r_j)=0\). The diagonal term is \(\mathbb E Z_i r_i=\nabla_\theta\mathbb E r_i\). Exactly a fraction \(1/G\) of each diagonal term is subtracted. For \(G>1\) a leave-one-out mean restores the unscaled identity. The random within-group standard deviation does not cancel by the same argument.
\end{proof}
{: data-proof-status="proof" #proof-group-bias}

### 20.6  Verifiable rewards and evaluation {#verification}

A checker for \(6\times7\) can verify a parsed answer of \(42\). It cannot certify the explanation. A parser that accepts any occurrence of the substring “42” rewards irrelevant output. Test adversarial formats, multiple answers, failed parses and equivalent representations. Report single-sample correctness separately from success with multiple attempts.

The statistical distinction is the sampling law. DPO can reuse a fixed set of pairs. GRPO compares newly sampled responses within prompts. PPO-based RLHF can use a fitted critic to assign prefix-specific credit. Verifiable reward describes the source of a score and can be combined with multiple optimizers.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-20-1" markdown="1">

<span class="rl-anchor" id="exercise-34-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-20-1">Exercise 20.1.</a></strong> Two generated tokens have old probabilities \((0.4,0.5)\) and reference probabilities \((0.2,0.5)\). At \(\beta=0.1\) and final score two, find the regularized return.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Add log ratios before multiplying by the penalty.

</details>

<details markdown="1">
<summary>Solution</summary>

The ratio product is two. The return is \(2-0.1\log2\approx1.9307\). The first token contributes the whole penalty even though the reward arrives at the second.

</details>

</li>

<li id="exercise-20-2" markdown="1">

<span class="rl-anchor" id="exercise-34-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-20-2">Exercise 20.2.</a></strong> At the beginning of a PPO batch the actor equals the old actor. Must its KL to the reference vanish?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Identify each denominator.

</details>

<details markdown="1">
<summary>Solution</summary>

The current-to-old ratios all equal one. The reference can be the initial supervised policy from many iterations earlier, so its distribution can differ. Only equality with that reference forces its KL to zero.

</details>

</li>

<li id="exercise-20-3" markdown="1">

<span class="rl-anchor" id="exercise-34-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-20-3">Exercise 20.3.</a></strong> Why can a sampled log ratio be negative even though KL is nonnegative?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Take a token more probable under the reference.

</details>

<details markdown="1">
<summary>Solution</summary>

If its actor probability is \(0.1\) and reference probability is \(0.2\), the log ratio is \(-\log2\). KL averages log ratios under the actor over all outcomes and is nonnegative by Gibbs’ inequality.

</details>

</li>

<li id="exercise-20-4" markdown="1">

<span class="rl-anchor" id="exercise-34-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-20-4">Exercise 20.4.</a></strong> Why does subtracting a prompt-dependent constant from every final reward leave the ideal policy unchanged?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Factor the constant out of the normalization.

</details>

<details markdown="1">
<summary>Solution</summary>

Each unnormalized weight receives the same multiplier \(e^{-c(x)/\beta}\). The normalizer absorbs it. Predicted values shift, so a critic trained on the original rewards may need adjustment.

</details>

</li>

<li id="exercise-20-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-20-5">Exercise 20.5.</a></strong> When the candidate equals the reference, what are the DPO loss and the derivative with respect to the margin?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Evaluate the logistic function at zero.

</details>

<details markdown="1">
<summary>Solution</summary>

Both log ratios vanish. The loss is \(\log2\) and the derivative is \(-1/2\). A zero margin still gives a preference update.

</details>

</li>

<li id="exercise-20-6" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-20-6">Exercise 20.6.</a></strong> For rewards \((1,0,0,0)\) compute population-standardized advantages without a stabilizer.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the mean and variance first.

</details>

<details markdown="1">
<summary>Solution</summary>

The mean is \(1/4\) and variance \(3/16\). The winning advantage is \(\sqrt3\) and each other advantage is \(-1/\sqrt3\). Their sum is zero.

</details>

</li>

<li id="exercise-20-7" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-20-7">Exercise 20.7.</a></strong> A verifier passes each independent attempt with probability \(0.2\). Find success at least once in five tries. Why hold the budget fixed?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the complement event.

</details>

<details markdown="1">
<summary>Solution</summary>

The probability is \(1-0.8^5\approx0.6723\). More attempts alone raise this metric without improving a single draw. With heterogeneous prompts, average the conditional success probabilities rather than plugging in the pooled rate.

</details>

</li>

<li id="exercise-20-8" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-20-8">Exercise 20.8.</a></strong> For binary correctness with independent success probability \(p\), how often does a group of size \(G\) have no within-group signal?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Both all-correct and all-incorrect groups count.

</details>

<details markdown="1">
<summary>Solution</summary>

The probability is \(p^G+(1-p)^G\). At \(p=0.1,G=4\) it is \(0.6562\). The probability of at least one correct response is \(1-(1-p)^G\), which also includes all-correct groups.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://arxiv.org/abs/2203.02155">InstructGPT</a></li>
<li><a href="https://arxiv.org/abs/1706.03741">Preferences</a></li>
<li><a href="https://arxiv.org/abs/2305.18290">DPO</a></li>
<li><a href="https://arxiv.org/abs/2402.03300">DeepSeekMath</a></li>
<li><a href="https://arxiv.org/abs/2501.12948">DeepSeek-R1</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
