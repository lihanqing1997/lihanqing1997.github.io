---
layout: note-detail
breadcrumb_child_label_en: "10. Multi-armed and linear bandits"
breadcrumb_child_label_fr: "10. Bandits à plusieurs bras et bandits linéaires"
breadcrumb_child_label_zh: "10. 多臂老虎机与线性老虎机"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/offline-reinforcement-learning/"
note_next_url: "/notes/reinforcement-learning/exploration-and-regret/"
note_template: unified-v1
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<script src="/notes/reinforcement-learning/explore.js" defer></script>
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#bandits">Stochastic bandits</a></li><li><a href="#ucb">Upper confidence bounds</a></li><li><a href="#necessity">Change of measure</a></li><li><a href="#linear">Linear contextual bandits</a></li><li><a href="#regret">Regret from the design matrix</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="reward-streams-and-the-regret-convention"></span>
{:/nomarkdown}

### 10.1  Stochastic bandits {#bandits}

\begin{definition}[[Definition 10.1 (Stochastic bandit and pseudo-regret).](#definition-stochastic-bandit-and-pseudo-regret){: .note-permalink}]
There are \(K\) arms. Arm \(a\) has an iid stream \(X_{a,1},X_{a,2},\ldots\in[0,1]\), with mean \(\mu_a\); all streams are independent. At round \(t\), the algorithm chooses \(A_t\) from past observations and fresh internal randomness, then observes the next unused sample from that arm. Write
\[
N_a(T)=\sum_{t=1}^T\mathbf1_{\{A_t=a\}},\quad
\mu_*=\max_a\mu_a,\quad \Delta_a=\mu_*-\mu_a.
\]
The expected pseudo-regret is
\[
\mathcal R_T=\mathbb E\sum_{t=1}^T(\mu_*-\mu_{A_t})
=\sum_a\Delta_a\,\mathbb E N_a(T).
\]
It also equals \(T\mu_*-\mathbb E\sum_t X_t\), by conditional expectation. The realized reward difference fluctuates and is not the same random variable as the pseudo-regret sum.
\end{definition}
{: #definition-stochastic-bandit-and-pseudo-regret data-result-number="10.1"}

{::nomarkdown}
<span class="rl-anchor" id="ucb-with-a-valid-adaptive-count-argument"></span>
{:/nomarkdown}

### 10.2  Upper confidence bounds {#ucb}

Pull every arm once. For \(t>K\), let \(n_a=N_a(t-1)\) and choose a maximizing arm for
\[
U_a(t)=\widehat\mu_{a,n_a}+\sqrt{\frac{2\log t}{n_a}},
\qquad \widehat\mu_{a,n}=\frac1n\sum_{j=1}^nX_{a,j}.
\]
The external concentration input is Hoeffding's inequality for a *fixed* sample count:
\(\Pr(\widehat\mu_{a,n}-\mu_a\ge x)\le e^{-2nx^2}\), and the same for the lower tail. It cannot be applied by pretending the adaptively selected \(n_a\) is deterministic.

\begin{theorem}[[Theorem 10.2 (logarithmic UCB bound).](#theorem-logarithmic-ucb-bound){: .note-permalink}]
For \(T\ge K\) and each arm with \(\Delta_a>0\),
\[
\mathbb E N_a(T)\le \left\lceil\frac{8\log T}{\Delta_a^2}\right\rceil+4,
\quad
\mathcal R_T\le
\sum_{a:\Delta_a>0}\Delta_a
\left(\left\lceil\frac{8\log T}{\Delta_a^2}\right\rceil+4\right).
\]
\end{theorem}
{: #theorem-logarithmic-ucb-bound data-result-number="10.2"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
Fix an optimal arm \(a_*\). At round \(t\), define the event \(E_t\) that for every integer \(1\le n\le t\),
\[
\widehat\mu_{a,n}\le\mu_a+\sqrt{2\log t/n},
\qquad
\widehat\mu_{a_*,n}\ge\mu_*-\sqrt{2\log t/n}.
\]
A union bound over the *fixed-count* inequalities gives
\[
\Pr(E_t^c)\le 2t\exp(-4\log t)=2t^{-3}.
\]
This event controls the eventual random counts without conditioning on them. Put
\(L=\lceil8\log T/\Delta_a^2\rceil+1\).
If \(n_a\ge L\), \(t\le T\), and \(E_t\) holds, then
\[
U_a(t)\le\mu_a+2\sqrt{2\log t/n_a}
<\mu_a+\Delta_a=\mu_*\le U_{a_*}(t).
\]
Thus arm \(a\) cannot be selected. Pathwise,
\[
N_a(T)\le L+\sum_{t=K+1}^T\mathbf1_{E_t^c}.
\]
Taking expectations and using
\(\sum_{t=1}^\infty t^{-3}\le1+\int_1^\infty x^{-3}\,\mathrm{d}x=3/2\)
proves \(\mathbb EN_a(T)\le L+3\). Sum over arms to obtain regret.
\end{proof}
{: #proof-theorem-logarithmic-ucb-bound data-proof-status="proof"}

The gap-dependent bound becomes large when gaps are small. Splitting arms at a threshold \(\delta>0\) gives
\[
\mathcal R_T\le T\delta+\sum_{\Delta_a>\delta}
(8\log T/\Delta_a+5\Delta_a)
\le T\delta+\frac{8K\log T}{\delta}+5K.
\]
Choosing \(\delta=\sqrt{8K\log T/T}\) when it is at most one yields
\(\mathcal R_T\le2\sqrt{8KT\log T}+5K\).
This simple proof has a logarithmic overhead relative to sharp minimax results.

An \(\varepsilon\)-greedy alternative pulls a uniformly random arm with probability \(\varepsilon\) and a current empirical maximizer otherwise. For fixed \(\varepsilon>0\), its exploration component alone incurs expected regret \(\varepsilon\sum_a\Delta_a/K\) per round when gaps are nonzero.

{::nomarkdown}
<div class="rl-interactive" data-model="bandit"></div>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="exercise-27-3"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="why-suboptimal-arms-must-be-sampled"></span>
{:/nomarkdown}

### 10.3  Change of measure {#necessity}

For Bernoulli means in \((0,1)\), define
\(\operatorname{kl}(p,q)=p\log(p/q)+(1-p)\log[(1-p)/(1-q)]\).
Call an algorithm uniformly efficient if its expected regret is \(o(T^\alpha)\) for every \(\alpha>0\) on every such fixed instance.

\begin{theorem}[[Theorem 10.3 (Bernoulli information lower bound).](#theorem-bernoulli-information-lower-bound){: .note-permalink}]
For any uniformly efficient algorithm, on an instance with a unique best arm and \(0<\mu_a<\mu_*<1\),
\[
\liminf_{T\to\infty}\frac{\mathbb E N_a(T)}{\log T}
\ge\frac1{\operatorname{kl}(\mu_a,\mu_*)}.
\]
\end{theorem}
{: #theorem-bernoulli-information-lower-bound data-result-number="10.3"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
Change only arm \(a\)'s mean to \(q>\mu_*\); denote the original and changed history laws by \(P_T,Q_T\). The algorithm's conditional action probabilities are the same functions of history under both laws, so they cancel in the likelihood ratio. The chain rule, conditioning on the chosen action at every round, gives
\[
\mathrm{KL}(P_T\|Q_T)
=\mathbb E_{P_T}\sum_{t=1}^T\mathbf1_{\{A_t=a\}}
\log\frac{p_{\mu_a}(X_t)}{p_q(X_t)}
=\mathbb E_{P_T}N_a(T)\operatorname{kl}(\mu_a,q).
\]
Let \(E_T=\{N_a(T)<T/2\}\), \(p_T=P_T(E_T)\), \(q_T=Q_T(E_T)\). For any \(0<\alpha<1\), efficiency and the positive gaps imply
\[
P_T(E_T^c)\le2\mathbb E_PN_a(T)/T=o(T^{\alpha-1}),
\quad
q_T\le2\mathbb E_Q[T-N_a(T)]/T=o(T^{\alpha-1}).
\]
Thus \(p_T\to1\). The log-sum inequality applied separately on \(E_T\) and its complement gives
\[
\mathrm{KL}(P_T\|Q_T)\ge\operatorname{kl}(p_T,q_T)
\ge p_T\log(1/q_T)-\log2.
\]
The last inequality uses binary entropy at most \(\log2\) and the nonnegative term \(-(1-p_T)\log(1-q_T)\). Since eventually \(q_T\le T^{\alpha-1}\),
\[
\liminf_T\frac{\mathbb E_PN_a(T)\operatorname{kl}(\mu_a,q)}{\log T}
\ge1-\alpha.
\]
First let \(\alpha\downarrow0\) for fixed \(q\); then let \(q\downarrow\mu_*\), using continuity of the Bernoulli divergence. This order of limits proves the result.
\end{proof}
{: #proof-theorem-bernoulli-information-lower-bound data-proof-status="proof"}

For Bernoulli rewards and independent \(\mathrm{Beta}(\alpha_a,\beta_a)\) priors, observing \(s_a\) successes and \(f_a\) failures gives posterior \(\mathrm{Beta}(\alpha_a+s_a,\beta_a+f_a)\). Thompson sampling draws one mean per arm from this joint posterior and chooses the largest draw. Conditional on the data, each arm is selected with its posterior probability of being optimal, with a common tie rule.

\begin{example}[[Worked example 10.4 (posterior and confidence calculations).](#example-posterior-and-confidence-calculations){: .note-permalink}]
For a Bernoulli arm with a \(\mathrm{Beta}(1,1)\) prior, one success and two failures give
\[
p(\mu\mid X)\propto \mu(1-\mu)^2,\qquad
\mu\mid X\sim\mathrm{Beta}(2,3),\qquad \mathbb E[\mu\mid X]=2/5.
\]
This posterior mean differs from the empirical mean \(1/3\). A Thompson step draws from this posterior; a UCB step uses \(1/3+\sqrt{2\log t/3}\), which can exceed one without invalidating optimism.
\end{example}
{: #example-posterior-and-confidence-calculations data-result-number="10.4"}

### 10.4  Linear contextual bandits {#linear}

Let \(x_t(a)\) encode the current context and candidate action, and let \(x_t=x_t(A_t)\) be chosen before observing \(Y_t=x_t^\top\theta_*+\varepsilon_t\). Assume the error is conditionally centered given the past, current context and choice. With penalty \(\lambda>0\) the ridge minimizer from rounds before \(t\) solves

\[
V_t\widehat\theta_t=b_t,\qquad V_t=\lambda I+\sum_{i<t}x_ix_i^\top,\qquad b_t=\sum_{i<t}x_iY_i.
\]

Subtraction gives \(V_t(\widehat\theta_t-\theta_*)=\sum_{i<t}x_i\varepsilon_i-\lambda\theta_*\). The sum has predictable multipliers. Conditioning on the entire final design can disclose earlier rewards through later actions, so a fixed-design Gaussian interval needs justification.

Suppose \(\|\widehat\theta_t-\theta_*\|_{V_t}\le\beta_t\), with \(\|u\|_V^2=u^\top Vu\). Cauchy–Schwarz gives

\[
\sup_{\|\theta-\widehat\theta_t\|_{V_t}\le\beta_t}x^\top\theta=x^\top\widehat\theta_t+\beta_t\sqrt{x^\top V_t^{-1}x}.
\]

For \(x\ne0\) equality holds in direction \(V_t^{-1}x\). With conditionally \(R\)-sub-Gaussian errors, predictable features and \(\|\theta_*\|_2\le S\), a self-normalized martingale inequality from the reading below supplies a simultaneous radius for \(0<\delta<1\) in dimension \(d\),

\[
\beta_t=R\sqrt{2\log\frac{\det(V_t)^{1/2}}{\lambda^{d/2}\delta}}+\sqrt{\lambda}S.
\]

For a feature \(x_t(a)\in\mathbb R^d\) define the optimistic index \(U_t(a)=x_t(a)^\top\widehat\theta_t+\beta_t\|x_t(a)\|_{V_t^{-1}}\). LinUCB selects a maximizer. The radius above is proved in [Appendix A](/notes/reinforcement-learning/concentration-inequalities/#self-normalized).

For \(V=\operatorname{diag}(100,4)\), estimates \((0.7,0.5)\), unit coordinate actions and \(\beta=1\), scores are \(0.8\) and \(1\). The second action wins on uncertainty. With \(\beta=0.25\) its score drops to \(0.625\) and the first wins.

### 10.5  Regret from the design matrix {#regret}

\begin{theorem}[[Theorem 10.5 (LinUCB).](#linear-regret){: .note-permalink}]
Assume \(\|x_t(a)\|_2\le1\), \(\lambda\ge1\) and the simultaneous confidence event. Let \(a_t^*\) maximize \(x_t(a)^\top\theta_*\). The sum of conditional mean gaps is bounded by \[\sum_{t=1}^T (x_t(a_t^*)-x_t)^\top\theta_*\le2\beta_T\sqrt{2Td\log(1+T/(\lambda d))}.\]
\end{theorem}
{: #linear-regret data-result-number="10.5"}

\begin{proof}
Optimism bounds the optimal mean by \(U_t(a_t^*)\le U_t(A_t)\). The chosen index exceeds its mean by at most \(2\beta_t\sqrt{u_t}\), where \(u_t=x_t^\top V_t^{-1}x_t\le1\). The [matrix determinant lemma](/notes/reinforcement-learning/matrix-analysis-and-fixed-points/#potential) gives \(\sum_t\log(1+u_t)=\log[\det(V_{T+1})/\det(V_1)]\). Use \(u\le2\log(1+u)\) on \([0,1]\), bound the determinant by the arithmetic mean of eigenvalues raised to \(d\), and apply Cauchy–Schwarz to \(\sum_t\sqrt{u_t}\).
\end{proof}
{: data-proof-status="proof" #proof-linear-regret}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-10-1" markdown="1">

<span class="rl-anchor" id="exercise-27-1"></span>

<span class="rl-anchor" id="exercise-18-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-10-1">Exercise 10.1.</a></strong> Explain why conditioning on \(N_a(t-1)=n\) does not justify a fixed-\(n\) Hoeffding bound.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The event specifying a pull count depends on earlier rewards; compare it with a union over fixed counts.

</details>

<details markdown="1">
<summary>Solution</summary>

That event depends on earlier rewards. Conditional on it, the first \(n\) samples need not retain their original iid distribution. Instead, bound each fixed-count deviation under the original stream law and take a union over all possible counts, as in the proof.

</details>

</li>

<li id="exercise-10-2" markdown="1">

<span class="rl-anchor" id="exercise-27-2"></span>

<span class="rl-anchor" id="exercise-18-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-10-2">Exercise 10.2.</a></strong> For means \(0.4,0.6\), express the leading information lower bound on regret.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Evaluate the Bernoulli divergence, then multiply the sample lower bound by the suboptimality gap.

</details>

<details markdown="1">
<summary>Solution</summary>

Only the first arm is suboptimal, with gap \(0.2\). Therefore \(\liminf_T\mathcal R_T/\log T\ge0.2/\operatorname{kl}(0.4,0.6)\), where \(\operatorname{kl}(0.4,0.6)=0.2\log(3/2)\); the ratio equals \(1/\log(3/2)\approx2.466\).

</details>

</li>

<li id="exercise-10-3" markdown="1">

<span class="rl-anchor" id="exercise-27-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-10-3">Exercise 10.3.</a></strong> An arm with gap \(0.08\) is pulled \(125\) times. What is its pseudo-regret contribution? Can realized reward beat the best fixed mean times the horizon?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Separate the mean gap from noise.

</details>

<details markdown="1">
<summary>Solution</summary>

The contribution is \(125(0.08)=10\). Realized rewards can fluctuate upward and exceed the benchmark on a particular run. Pseudo-regret uses mean gaps and stays nonnegative.

</details>

</li>

<li id="exercise-10-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-10-4">Exercise 10.4.</a></strong> Why can a single context vector repeated for all actions fail?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write both terms of the index.

</details>

<details markdown="1">
<summary>Solution</summary>

Identical features give identical predicted means and identical bonuses. Include action indicators or interactions so that the model can represent different conditional rewards.

</details>

</li>

<li id="exercise-10-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-10-5">Exercise 10.5.</a></strong> With \(V=I\), \(b=0\), \(x=(1,1)^\top\) and reward one, find the updated ridge estimate.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The updated matrix has diagonal two and off-diagonal one.

</details>

<details markdown="1">
<summary>Solution</summary>

The new right-hand side is \((1,1)^\top\). Equal coordinates \(q\) solve \(3q=1\), giving \((1/3,1/3)^\top\). The fitted reward along \(x\) is \(2/3\).

</details>

</li>

<li id="exercise-10-6" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-10-6">Exercise 10.6.</a></strong> A policy assigns every rural job to a van. Is the rural bicycle mean identified from these logs without a structural model?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Change only an unobserved reward law.

</details>

<details markdown="1">
<summary>Solution</summary>

Any rural bicycle probability in \([0,1]\) gives the same observation law. A linear model could transport information only by imposing assumptions linking observed contexts to the missing action.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 5</a></li>
<li><a href="https://people.eecs.berkeley.edu/~russell/classes/cs294/s11/readings/Auer%2Bal:2002.pdf">Auer–Cesa-Bianchi–Fischer, finite-time bandit analysis</a></li>
<li><a href="https://tor-lattimore.com/downloads/book/book.pdf">Lattimore–Szepesvári, Bandit Algorithms</a></li>
<li><a href="https://arxiv.org/abs/1003.0146">LinUCB</a></li>
<li><a href="https://arxiv.org/abs/1102.2670">Abbasi-Yadkori et al., Online least squares estimation with self-normalized processes</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
