---
layout: note-detail
breadcrumb_child_label_en: "18. Deep reinforcement learning"
breadcrumb_child_label_fr: "18. Apprentissage par renforcement profond"
breadcrumb_child_label_zh: "18. 深度强化学习"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/trust-regions-and-ppo/"
note_next_url: "/notes/reinforcement-learning/imitation-learning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Compute a deep Q-learning target and explain how replay, target networks and double estimation change the update.
{: .note-learning-goal}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-4">Lab 4</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">Sources and further reading</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#dqn">Deep Q-networks</a></li><li><a href="#double">Double DQN, dueling networks and replay</a></li><li><a href="#distribution">Distributional policy evaluation</a></li><li><a href="#continuous">Deterministic actors and twin critics</a></li><li><a href="#sac">Soft actor–critic</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-3"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-4"></span>
{:/nomarkdown}

### 18.1  Deep Q-networks {#dqn}

Let \(Q_w(s,\cdot)\in\mathbb R^m\) be a neural network with \(m\) actions, \(Q_{\bar w}\) a periodically refreshed target, and \(\mathcal B\) a replay distribution over transitions \((S,A,R,S',D)\). Here \(D=1\) at true termination. A deep Q-network (DQN) minimizes a regression objective with the next-state target held fixed.

\[
Y=R+\gamma(1-D)\max_b Q_{\bar w}(S',b),\qquad L(w)=\tfrac12\mathbb E_{\mathcal B}(Q_w(S,A)-Y)^2.
\]

During one fit the target is a constant for differentiation. By the chain rule,

\[
\nabla L(w)=\mathbb E_{\mathcal B}[(Q_w(S,A)-Y)\nabla_w Q_w(S,A)].
\]

The output for the recorded action receives the direct derivative. Shared hidden layers can still change other outputs. This is the same sharing mechanism as in [Chapter 8](/notes/reinforcement-learning/function-approximation/#projection), now with features that also learn.

**Algorithm.** Initialize \(\bar w=w\). Store transitions from an exploratory behavior policy. At each optimizer step sample a replay minibatch, compute the targets with \(\bar w\), and update \(w\) by the empirical gradient above. Every \(C\) optimizer steps copy \(w\) into \(\bar w\). With soft updates use \(\bar w\gets(1-\kappa)\bar w+\kappa w\) at every step instead.

**Replay** changes which transitions enter a minibatch. Consecutive frames are often redundant. Mixing frames from many episodes can help, but sampling a stored transition twice supplies no new environmental evidence. **Target copies** change how quickly labels move. A long interval leaves stale targets. An interval of one removes the lag while retaining the stopped gradient.

A time limit in a continuing task is a data cutoff. Bootstrap from the actual final observation. If the deadline defines the task, include remaining time in the state and use zero continuation when it expires.

For a minibatch of size \(b\), gather the selected outputs from the \(b\times m\) tensor to a length-\(b\) vector. Form a detached target of the same shape. Broadcasting a \(b\times1\) vector against a length-\(b\) vector silently creates \(b^2\) residuals.

### 18.2  Double DQN, dueling networks and replay {#double}

Double DQN selects a maximizing action with the online weights and evaluates it with the target weights. Put \(d=D\) for a single record.

\[
b^*=\arg\max_bQ_w(s',b),\qquad Y=r+\gamma(1-d)Q_{\bar w}(s',b^*).
\]

If evaluation noise is conditionally mean zero given the selected action, the expected readout equals the expected true value of that selected action. This may be below the true maximum when selection errs. Online and target networks share training history, so the conditional centering is an idealization.

The dueling parameterization separates a scalar \(v\) from \(m\) centered action scores \(u\).

\[
Q(s,a)=v(s)+u(s,a)-\frac1m\sum_{b=1}^m u(s,b).
\]

The action mean of \(Q\) equals \(v\). This makes the scalar interpretable as a uniform-action mean. It need not equal the value of a greedy policy. Adding the same constant to all raw \(u\) outputs changes nothing.

For instance, a state output of \(4\) and raw action outputs \((1,3)\) give a mean raw output of \(2\). Centering them produces adjustments \((-1,+1)\), hence final predictions \((3,5)\). The network can improve both predictions together by changing its state output or change the gap through its action outputs.

With priorities \(p_i=|\delta_i|+\eta\) for \(\eta>0\), draw stored index \(i\) with probability \(q_i=p_i^\alpha/\sum_jp_j^\alpha\). For a buffer of size \(N\), the weighted update \((Nq_i)^{-\beta}g_i\) has the uniform-buffer mean at \(\beta=1\), since

\[
\sum_i q_i\frac{g_i}{Nq_i}=\frac1N\sum_i g_i.
\]

At \(\beta<1\) the correction is partial. This calculation conditions on the buffer and priorities. It does not correct an off-policy trajectory distribution. Extremely noisy rewards can also produce persistently high priorities.

### 18.3  Distributional policy evaluation {#distribution}

Let \(Z(s,a)\) denote the law of the return conditional on starting with \((s,a)\) and following a fixed policy. Its distributional Bellman equation is

\[
Z(s,a)\overset{d}{=}R+\gamma Z(S',A'),\qquad A'\sim\pi(\cdot\mid S').
\]

Draw the continuation from its conditional law after the transition. Taking expectations recovers the familiar Bellman equation. In categorical control choose the next action by mean return, shift and discount each support atom, then project the mass back onto a fixed grid.

\begin{proposition}[Wasserstein contraction]\label{distributional-contraction}
For finite state and action sets, \(0\le\gamma<1\), \(1\le p<\infty\) and rewards with finite conditional \(p\)th moments, the distributional policy operator is a \(\gamma\)-contraction in \(\max_{s,a} W_p(Z(s,a),U(s,a))\) on collections of laws with finite \(p\)th moments. Here \(W_p^p\) is the infimum of \(\mathbb E|X-Y|^p\) over couplings.
\end{proposition}

\begin{proof}\label{proof-distributional-contraction}
Minkowski bounds each backup norm by the reward norm plus \(\gamma\) times the largest continuation norm, so the operator stays in the stated space. Couple both backups with the same \((R,S',A')\). Conditional on the successor pair, take an optimal coupling of its two continuation laws. The immediate rewards cancel and the remaining difference is scaled by \(\gamma\).

Conditioning and averaging gives an expected \(p\)th power difference of at most \(\gamma^p\max_{s,a} W_p^p(Z(s,a),U(s,a))\). Infimize over backup couplings, take the root, and maximize over initial pairs. On a general index set use a supremum, uniform moment bounds and measurable couplings, for example common conditional quantiles for real-valued laws. Changing the greedy action between backups invalidates the common-action step.
\end{proof}

For categorical prediction, distribute an atom between adjacent grid points in proportion to the distances to the opposite endpoints. Clip out-of-range atoms to the nearest endpoint.

On the grid \((0,2,4)\), a shifted atom at \(3\) splits evenly between \(2\) and \(4\). Its mean is preserved. An atom at \(7\) collapses to \(4\), losing three units. Support selection has become a source of approximation bias.

### 18.4  Deterministic actors and twin critics {#continuous}

With a deterministic actor \(\mu_\theta\), replay states drawn from \(\nu\) and a frozen critic \(Q_w\), the empirical objective is \(J_\nu=\mathbb E_\nu Q_w(S,\mu_\theta(S))\). The chain rule gives

\[
\nabla_\theta J_\nu=\mathbb E_\nu[D_\theta\mu_\theta(S)^\top\nabla_a Q_w(S,a)|_{a=\mu_\theta(S)}].
\]

This derivative is exact for the fixed surrogate. The start-state performance gradient in [Chapter 14](/notes/reinforcement-learning/policy-gradient-theorem/#gradient) uses a particular occupancy and the true continuation values. Replay and critic error can change the direction.

**Deep deterministic policy gradient (DDPG)** adds noise for data collection and fits a critic to \(y=r+\gamma(1-d)Q_{\bar w}(s',\mu_{\bar\theta}(s'))\). Bars denote slowly updated copies. A greedy actor can learn to chase narrow, spurious peaks in this critic.

Twin Delayed DDPG (TD3) fits two critics to the same target. When evaluating the next torque, perturb the target actor’s proposal slightly and clip it to the action range. This smooths out narrow spikes in the predicted return. Take the smaller of the critics’ predictions at that torque, and update the actor less often than the critics. With \(\xi\) a clipped Gaussian perturbation and \(a'=\operatorname{clip}_{\mathcal A}(\mu_{\bar\theta}(s')+\xi)\), the critic target is

\[
y=r+\gamma(1-d)\min_{i=1,2}Q_{\bar w_i}(s',a').
\]

Follow one nonterminal replay row with reward \(1\) and discount \(0.9\). At the smoothed next action, suppose the two target critics predict \(7\) and \(4\). TD3 uses \(1+0.9\min(7,4)=4.6\). Reading \(7\) alone would give \(7.3\). A large optimistic error in one critic can therefore be screened out by the other. The minimum can also be too low. In fact,  \(\min(X,Y)=(X+Y-|X-Y|)/2\), so disagreement lowers its mean even when both critics are unbiased.

### 18.5  Soft actor–critic {#sac}

For a continuous action density, soft actor–critic (SAC) uses an entropy bonus with temperature \(\tau>0\). Its target is \[y=r+\gamma(1-d)\left[\min_{j=1,2}Q_{\bar w_j}(s',a')-\tau\log\pi_\theta(a'\mid s')\right],\qquad a'\sim\pi_\theta(\cdot\mid s').\] For normalized actions \(a=\tanh u\) with \(u\sim p_\theta(\cdot\mid s)\), the Jacobian gives \(\log\pi_\theta(a\mid s)=\log p_\theta(u\mid s)-\sum_j\log(1-a_j^2)\).

With a reparameterized sample \(a=a_\theta(s,\xi)\) from the actor and frozen critics, minimize the following objective over replay states and independent noise.

\[
\mathbb E_{s\sim\nu,\epsilon}\left[\tau\log\pi_\theta(a\mid s)-\min_i Q_{w_i}(s,a)\right],\quad a=f_\theta(s,\epsilon).
\]

For one normalized action, take \(u=m_\theta(s)+\sigma_\theta(s)\epsilon\), \(\epsilon\sim N(0,1)\), and \(a=\tanh u\). Since \(\mathrm{d}a/\mathrm{d}u=1-a^2\), the log density is \(\log p_U(u\mid s)-\log(1-a^2)\). For torque \(2a\) subtract another \(\log2\). Sum corrections over independent coordinates. Continuous entropy depends on the action units.

\begin{workedexample}[Separating selection from evaluation]\label{worked-transfer}
Suppose the online network values two next actions at \((5,4)\) and the target network at \((2,6)\). At reward one and discount 0.9, ordinary DQN uses \(1+0.9(6)=6.4\). Double DQN selects the first action online and evaluates it with the target network, giving \(1+0.9(2)=2.8\). The two targets agree only when the online choice also maximizes the target values, assuming a positive discount and a nonterminal transition.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-18-1}
<span class="rl-anchor" id="exercise-17-1"></span> A minibatch has \(32\) rows and four actions. What shape should the prediction and target arrays have after selecting actions?

\begin{hint}
There is only one observed reward per row.
\end{hint}

\begin{solution}
The raw network output has shape \((32,4)\). Gathering one column per row gives \((32,)\). Use the same shape for targets. Combining \((32,1)\) with \((32,)\) can silently broadcast to \((32,32)\).
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-2}
<span class="rl-anchor" id="exercise-17-2"></span> At a time cutoff \(R=2\), \(\gamma=0.9\) and the maximum continuation is \(5\). Compare the two possible masks.

\begin{hint}
Determine whether the task itself ended.
\end{hint}

\begin{solution}
For truncation alone the target is \(2+0.9(5)=6.5\). For true termination it is \(2\). Treating the cutoff as terminal loses \(4.5\) on this sample.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-3}
<span class="rl-anchor" id="exercise-17-3"></span> For a linear selected output \(w^\top x\), let \(x=(1,-2)^\top\), \(Y=4\), \(Q=1\) and step \(0.1\). Find the one-row weight change.

\begin{hint}
Use the negative gradient of the half-squared loss.
\end{hint}

\begin{solution}
The change is \(0.1(4-1)x=(0.3,-0.6)^\top\). The prediction rises by \(x^\top\Delta w=1.5\), so the new prediction is \(2.5\).
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-4}
<span class="rl-anchor" id="exercise-17-4"></span> Why can a low replay loss coexist with a poor greedy policy?

\begin{hint}
Construct an action absent from the buffer.
\end{hint}

\begin{solution}
A terminal action paying one is fitted exactly. An unseen action paying zero is assigned value ten. The replay loss is zero and the greedy policy always picks the unseen action. Target copying cannot supply missing observations.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-5}
When do the two DQN targets agree despite different output vectors?

\begin{hint}
Compare the selected indices.
\end{hint}

\begin{solution}
Agreement holds if the online maximizer also maximizes the target network, including ties, or if the continuation is masked. The two networks need not agree on the numerical scale.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-6}
For \(v=4\) and \(u=(1,2,6)\) find \(Q\).

\begin{hint}
Subtract the mean before adding the scalar.
\end{hint}

\begin{solution}
The raw action mean is three, so \(Q=(2,3,7)\). Its mean is four and its maximum is seven. The centering leaves action rankings unchanged.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-7}
Two samples have probabilities \(0.8,0.2\) and scalar gradients \(1,5\). Compare full correction with no correction.

\begin{hint}
Compute the mean under the actual draw probabilities.
\end{hint}

\begin{solution}
The raw mean is \(1.8\). With weights \(1/1.6\) and \(1/0.4\), the expected update is \(0.5+2.5=3\), the uniform average. The rare sample can now make a large individual contribution.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-8}
Project equal masses at \(1\) and \(3\) onto \((0,2,4)\). Compare the first two moments.

\begin{hint}
Split each mass across its neighbors.
\end{hint}

\begin{solution}
The result is \((1/4,1/2,1/4)\). The mean stays two. The second moment changes from \((1+9)/2=5\) to \(0+2+4=6\). Preserving the mean does not preserve the distribution.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-9}
Let \(Q(a)=-(a-1)^2\) and \(\mu_\theta=\tanh\theta\). Compute the actor derivative at zero.

\begin{hint}
Differentiate the critic and the action separately.
\end{hint}

\begin{solution}
At \(\theta=0\) the action is zero, \(Q'(0)=2\) and the derivative of \(\tanh\) is one. The product is two, so ascent increases the action.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-10}
Two unbiased critics independently return \(3\) or \(5\) with equal probability. Find the expected minimum.

\begin{hint}
Both must be high for the minimum to be high.
\end{hint}

\begin{solution}
The minimum is \(5\) with probability \(1/4\) and \(3\) otherwise. Its mean is \(3.5\), below the common mean \(4\) by half a unit.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-11}
At normalized action \(0.8\), how large is the log-Jacobian correction to the Gaussian log density?

\begin{hint}
Evaluate \(-\log(1-a^2)\).
\end{hint}

\begin{solution}
It is \(-\log(0.36)\approx1.022\) nats. Omitting it changes both the reported entropy and its parameter derivative.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-18-12}
Hold the online scalar weight at \(10\) with initial target zero and \(\kappa=0.1\). Find the target after two steps and after \(k\) steps.

\begin{hint}
The remaining distance shrinks geometrically.
\end{hint}

\begin{solution}
The first two targets are \(1\) and \(1.9\). The difference from ten is multiplied by \(0.9\) each step, giving \(10(1-0.9^k)\). The lag damps rapid changes but also delays new information.
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3><ul>
<li><a href="https://proceedings.mlr.press/v70/bellemare17a.html">Bellemare, Dabney and Munos, A Distributional Perspective on Reinforcement Learning</a></li>
<li><a href="https://arxiv.org/abs/1312.5602">DQN</a></li>
<li><a href="https://www.nature.com/articles/nature14236">Mnih et al., Human-level control through deep reinforcement learning</a></li>
<li><a href="https://arxiv.org/abs/1509.06461">Double DQN</a></li>
<li><a href="https://arxiv.org/abs/1511.06581">Dueling networks</a></li>
<li><a href="https://arxiv.org/abs/1511.05952">Prioritized replay</a></li>
<li><a href="https://arxiv.org/abs/1710.02298">Rainbow</a></li>
<li><a href="https://arxiv.org/abs/1509.02971">DDPG</a></li>
<li><a href="https://arxiv.org/abs/1802.09477">TD3</a></li>
<li><a href="https://arxiv.org/abs/1812.05905">SAC</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
