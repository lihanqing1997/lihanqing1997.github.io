---
layout: note-detail
breadcrumb_child_label_en: "4. Sampling models and sample complexity"
breadcrumb_child_label_fr: "4. Modèles d’échantillonnage et complexité en échantillons"
breadcrumb_child_label_zh: "4. 采样模型与样本复杂度"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/occupancy-measures-and-duality/"
note_next_url: "/notes/reinforcement-learning/model-based-reinforcement-learning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Identify what the learner observes and state a sample complexity guarantee in terms of accuracy and confidence.
{: .note-learning-goal}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<script src="/notes/reinforcement-learning/explore.js" defer></script>
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">Sources and further reading</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#experiment">The statistical experiment</a></li><li><a href="#risk">Accuracy, confidence and regret</a></li><li><a href="#testing">One decision as a statistical test</a></li><li><a href="#example">A decision threshold</a></li></ol></details>
{:/nomarkdown}

### 4.1  The statistical experiment {#experiment}

Let \(M\) range over a class \(\mathcal M\) of MDPs. A learning rule maps data \(D\) and possibly independent randomization to a policy \(\widehat\pi\) or a value estimate \(\widehat Q\). Its risk depends on the law of \(D\). In the following models the environment uses the same kernel \(K\).

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

Independent simulator draws from a single pair do not imply independence of the chosen queries. Conditional on the past and the current query, the next draw has distribution \(K\). In an episode even the available state is random.

### 4.2  Accuracy, confidence and regret {#risk}

\begin{definition}[Minimax sample complexity]\label{pac}
Fix a sampling model and loss \(L_M\). For \(0<\delta<1\), define \[N^*(\epsilon,\delta)=\inf\{n:\exists\,\mathcal A,\ \sup_{M\in\mathcal M}\mathbb P_M(L_M(\mathcal A(D_n))>\epsilon)\le\delta\}.\] The budget counts transitions unless stated otherwise. A guarantee of this form is called probably approximately correct (PAC).
\end{definition}

Three losses are \(\|\widehat Q-Q_M^*\|_\infty\) for estimation, \(\|V_M^*-V_M^{\widehat\pi}\|_\infty\) for uniform planning, and \(J_{\rho,M}^*-J_{\rho,M}(\widehat\pi)\) for planning from \(\rho\). The last is bounded by the second. No reverse bound holds if some states are unreachable from \(\rho\).

An online algorithm incurs pseudo-regret \(\mathcal R_K=\sum_{k=1}^K[J_\rho^*-J_\rho(\pi_k)]\). Conditional on the policies, drawing a uniform index \(I\) independently yields \(\mathbb E_I[J_\rho^*-J_\rho(\pi_I)]=\mathcal R_K/K\). A bound for the last policy needs further assumptions.

### 4.3  One decision as a statistical test {#testing}

Consider a one-step MDP. Action 0 gives \(1/2\) and action 1 gives a Bernoulli reward of mean \(p\). If \(\widehat p\) is the empirical mean of \(n\) independent samples of action 1, choose that action when \(\widehat p\ge1/2\).

\begin{proposition}[Achievability]\label{one-step-upper}
Uniformly over \(p\in[0,1]\), the probability of loss exceeding \(\epsilon\) is at most \(\exp(-2n\epsilon^2)\).
\end{proposition}

\begin{proof}\label{proof-one-step-upper}
With \(|p-1/2|\le\epsilon\) either action suffices. Otherwise a wrong decision requires a one-sided deviation of at least \(\epsilon\) in the appropriate direction. Apply [Hoeffding’s inequality](/notes/reinforcement-learning/concentration-inequalities/#bounded).
\end{proof}

\begin{theorem}[Necessity]\label{testing-lower}
Let \(0<\epsilon\le1/12\) and \(0<\delta<1/2\). Any \((\epsilon,\delta)\)-correct algorithm, even with adaptive queries and a randomized output policy, needs \[n\ge \frac{\mathrm{kl}(1-\delta,\delta)}{192\epsilon^2},\] where \(\mathrm{kl}\) is binary relative entropy.
\end{theorem}

\begin{proof}\label{proof-testing-lower}
Use \(p_\pm=1/2\pm3\epsilon\). If \(q\) is the returned probability of action 1, its loss is \(3\epsilon(1-q)\) under \(+\) and \(3\epsilon q\) under \(-\). Thus \(E=\{q>1/2\}\) has probabilities at least \(1-\delta\) and at most \(\delta\), respectively. By the [adaptive chain rule](/notes/reinforcement-learning/information-theoretic-lower-bounds/#adaptive) and data processing, \[\mathrm{kl}(1-\delta,\delta)\le \mathbb E_+[N_1]\mathrm{kl}(p_+,p_-)\le n\frac{(6\epsilon)^2}{p_-(1-p_-)}\le192n\epsilon^2.\] Here \(N_1\) counts informative queries. The second inequality uses \(\log x\le x-1\) and the last uses \(p_-\in[1/4,1/2]\).
\end{proof}

### 4.4  A decision threshold {#example}

A delivery pays \(4\) now. Charging costs \(1\) now and permits a single attempt next period, paying \(8\) with probability \(p\) and \(0\) otherwise. Both options then terminate. Their expected returns are \(4\) and \(-1+8\gamma p\). Charging is optimal when \(8\gamma p\ge5\).

{::nomarkdown}
<div class="rl-interactive" data-model="robot"></div>
{:/nomarkdown}

At \(\gamma=0.9\) the threshold is \(25/36\). If only charging reveals a Bernoulli outcome, the relevant effective sample size for a fixed design is the number of attempts. An adaptive stopping rule requires a bound valid at the stopping time.

\begin{workedexample}[Sampling a rare state]\label{worked-transfer}
If each independent episode reaches a state with probability 0.02, after 50 episodes the probability of no visit is \(0.98^{50}\approx0.364\). With a generative model able to query that state directly, 50 queries yield 50 observations there. An episode budget and a state-specific sample budget answer different questions.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-4-1}
For \(p=0.8\), find the break-even discount. What happens at equality?

\begin{hint}
Set the two expected returns equal.
\end{hint}

\begin{solution}
Solve \(-1+6.4\gamma=4\), giving \(\gamma=5/6.4=0.78125\). At that value every mixture of the two actions has expected return four, although their variances differ.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-4-2}
A policy charges with probability \(q\). With \(p=0.8\) and \(\gamma=0.9\), how does mean return change as the robot increases \(q\)? Find \(J'(q)\).

\begin{hint}
Average over the first decision.
\end{hint}

\begin{solution}
\(J(q)=4(1-q)+4.76q\). Thus \(J'(q)=0.76\). Shifting ten percentage points toward charging adds \(0.076\) expected reward per shift.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-4-3}
In the delivery example, does one return of \(-1\) contradict an expected return of \(4.76\)?

\begin{hint}
Distinguish a draw from its mean.
\end{hint}

\begin{solution}
Failure occurs with probability \(0.2\). The possible returns are \(-1\) and \(6.2\). Their weighted mean is \(0.2(-1)+0.8(6.2)=4.76\). A single failed delivery is compatible with this model.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-4-4}
Suppose success depends on unrecorded battery age, which also affects the dispatcher’s choice. Can we use the charged shifts to predict the result of forcing every robot to charge?

\begin{hint}
Compare the age distributions.
\end{hint}

\begin{solution}
Suppose the dispatcher tended to charge new batteries, which succeed more often. Then the charging records mostly describe new batteries. Sending the whole fleet to charge would also send older batteries, potentially lowering the mean. To estimate the fleet-wide mean from observed ages, we would need charged robots in each relevant age group and comparable success chances within each group. We could then estimate each group’s mean and average using the fleet’s age proportions. Random assignment of charging across the fleet would make the charged shifts representative directly.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-4-5}
Compute the one-sided sufficient budget at \(\epsilon=0.05,\delta=0.05\) for the one-step problem.

\begin{hint}
Invert the exponential inequality.
\end{hint}

\begin{solution}
Take \(n\ge\log(20)/(2\cdot0.05^2)=599.146\ldots\), hence 600 informative samples suffice. Repeated samples from the known deterministic action contribute no information.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-4-6}
Construct a sequence with bounded total regret but a suboptimal final policy at each fixed budget \(K\).

\begin{hint}
The sequence may depend on the budget.
\end{hint}

\begin{solution}
Use an optimal policy for \(K-1\) episodes and a policy with gap one in the last. Regret is one and the final gap is one. The uniform mixture has gap \(1/K\).
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 2</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton and Barto, Reinforcement Learning: An Introduction, second edition</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
