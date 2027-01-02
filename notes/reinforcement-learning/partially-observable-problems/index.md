---
layout: note-detail
breadcrumb_child_label_en: "T2. Partial observability and belief states"
breadcrumb_child_label_fr: "T2. Observabilité partielle et états de croyance"
breadcrumb_child_label_zh: "T2. 部分可观测性与信念状态"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/monte-carlo-tree-search/"
note_next_url: "/notes/reinforcement-learning/linear-quadratic-control/"
note_template: unified-v1
note_kind: topic
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#filtering">Filtering a hidden state</a></li><li><a href="#planning">Dynamic programming on beliefs</a></li><li><a href="#signal">Value of information</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="beliefs-as-controlled-sufficient-statistics"></span>
{:/nomarkdown}

### T2.1  Filtering a hidden state {#filtering}

A partially observable Markov decision process (POMDP) has a latent state \(S_t\). The agent uses the posterior law of \(X_t\) conditional on its observations and previous actions. Include the observed reward in the observation whenever it carries information.

\begin{definition}[[Definition T2.1 (Observation model and belief update).](#definition-observation-model-and-belief-update){: .note-permalink}]
Let the hidden state space \(\mathcal S\), action space \(\mathcal A\), and observation alphabet \(\mathcal Y\) be finite. Use a joint kernel \(K_a(s',y\mid s)\) for next state and observation, with nonnegative entries summing to one for each \((s,a)\). Let the observed reward be a bounded function \(g(a,y)\), so
\(r(s,a)=\sum_{s',y}K_a(s',y\mid s)g(a,y)\).
The observation includes any reward information available to the agent. If a separate reward signal is informative, it must be included in the filtering update rather than silently ignored.

Before action \(A_t\), the available history is \(H_t=(Y_0,A_0,Y_1,\ldots,A_{t-1},Y_t)\), with a specified initial observation law. Define \(b_t(s)=\Pr(S_t=s\mid H_t)\). The policy uses only this observed history and independent randomization. For a candidate belief \(b\), define
\[
p(y\mid b,a)=\sum_{s,s'}b(s)K_a(s',y\mid s),\qquad
\tau(b,a,y)(s')=
\frac{\sum_s b(s)K_a(s',y\mid s)}{p(y\mid b,a)}
\]
when the denominator is positive; choose any probability vector when it is zero.
\end{definition}
{: #definition-observation-model-and-belief-update data-result-number="T2.1"}

The claim is that the posterior after observing \(y\) equals \(\tau(b,a,y)\) and that the law of this next belief depends on past observations only through the current belief \(b\) and action \(a\). This is what allows a planner to use the belief as a state. For a general joint kernel, sum over the previous hidden state in the numerator before normalizing.

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
The agent's randomized action is conditionally independent of the hidden state given its observed history. Therefore
\[
\begin{aligned}
\Pr(S_{t+1}=s',Y_{t+1}=y\mid H_t,A_t=a)
&=\sum_s\Pr(S_t=s\mid H_t,A_t=a)K_a(s',y\mid s)\\
&=\sum_s b_t(s)K_a(s',y\mid s).
\end{aligned}
\]
Summing over \(s'\) gives \(p(y\mid b_t,a)\); division gives Bayes' formula for \(b_{t+1}=\tau(b_t,a,y)\) on every positive-probability observation. Thus
\[
\begin{gathered}
\Pr(b_{t+1}\in B\mid H_t,A_t=a)
=\sum_y p(y\mid b_t,a)\mathbf1_{\{\tau(b_t,a,y)\in B\}},\\
\mathbb E[R_{t+1}\mid H_t,A_t=a]=\sum_s b_t(s)r(s,a).
\end{gathered}
\]
Both quantities depend on the history only through \(b_t\). Values assigned at zero-probability observations are multiplied by zero and have no effect. This proves the controlled Markov property of the belief process.
\end{proof}
{: #proof-definition-observation-model-and-belief-update data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="dynamic-programming-on-the-probability-simplex"></span>
{:/nomarkdown}

### T2.2  Dynamic programming on beliefs {#planning}

Let \(V_n(b)\) be the optimal expected discounted reward for the next \(n\) steps, with \(V_0=0\). Finite-horizon conditioning gives
\[
V_{n+1}(b)=\max_a\left\{\sum_s b(s)r(s,a)+
\gamma\sum_y p(y\mid b,a)V_n(\tau(b,a,y))\right\}.
\]
For bounded functions on the simplex, this operator is a \(\gamma\)-contraction: the continuation weights are nonnegative and sum to one, and the difference of maxima is bounded by the maximum difference. Thus for \(\gamma<1\) it has a unique bounded fixed point, and
\(\|V_\infty-V_n\|_\infty\le R_{\max}\gamma^n/(1-\gamma)\).
The finite-horizon policies achieve the truncated values, and the same uniform tail bound identifies the fixed point with the supremum over infinite observation-history policies.

\begin{theorem}[[Theorem T2.2 (finite-horizon alpha vectors).](#theorem-finite-horizon-alpha-vectors){: .note-permalink}]
For each finite \(n\), there is a finite set \(\Gamma_n\subset\mathbb R^{|\mathcal S|}\) such that
\[
V_n(b)=\max_{\alpha\in\Gamma_n}b^\top\alpha.
\]
In particular \(V_n\) is piecewise linear and convex in the belief.
\end{theorem}
{: #theorem-finite-horizon-alpha-vectors data-result-number="T2.2"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
Take \(\Gamma_0=\{0\}\). Suppose the representation holds at \(n\). For any \(a,y\) with positive observation probability,
\[
p(y\mid b,a)V_n(\tau(b,a,y))
=\max_{\alpha_y\in\Gamma_n}
\sum_{s,s'}b(s)K_a(s',y\mid s)\alpha_y(s').
\]
The equality also holds at zero probability because all summands
\(b(s)K_a(s',y\mid s)\) are then zero. Since the choice of continuation vector may depend on the observed \(y\), each term can be maximized independently. For every action \(a\) and tuple \((\alpha_y)_{y\in\mathcal Y}\in\Gamma_n^{|\mathcal Y|}\), define
\[
\alpha^{a,(\alpha_y)}(s)=r(s,a)+
\gamma\sum_{y,s'}K_a(s',y\mid s)\alpha_y(s').
\]
Substitution into the Bellman formula yields
\[
V_{n+1}(b)=
\max_{a,(\alpha_y)}\sum_s b(s)\alpha^{a,(\alpha_y)}(s).
\]
The collection of these vectors is finite, completing the induction. For \(u\in[0,1]\),
\[
\max_\alpha[ub^\top\alpha+(1-u)c^\top\alpha]
\le u\max_\alpha b^\top\alpha+(1-u)\max_\alpha c^\top\alpha,
\]
which proves convexity. Uniform convergence preserves this inequality for \(V_\infty\), but need not leave a finite alpha-vector representation at infinite horizon.
\end{proof}
{: #proof-theorem-finite-horizon-alpha-vectors data-proof-status="proof"}

The belief space is continuous even when the hidden state space is finite. Alpha-vector sets can grow combinatorially; point-based planning approximates their effect on selected reachable beliefs. A recurrent neural state is not automatically a sufficient statistic: it must retain the distinctions needed to predict controlled future rewards and observations.

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

### T2.3  Value of information {#signal}

A parcel is hidden in one of two equally likely lockers. A correct guess earns \(1\) and a wrong guess earns \(0\). Opening either locker immediately succeeds half the time. Now imagine a sensor that points to the correct locker on 80% of trials whichever locker contains the parcel. Opening the locker it indicates now succeeds on 80% of trials. For this undiscounted guess the information is worth \(0.8-0.5=0.3\) in expected reward, so using the sensor pays off if its cost is below \(0.3\).

For example, after a left signal, the joint mass on “parcel left, signal left” is \(0.5(0.8)=0.4\). The mass on “parcel right, signal left” is \(0.5(0.2)=0.1\). The total probability of this signal is \(0.5\). Dividing the two masses by \(0.5\) gives the new belief \((0.8,0.2)\). A planning rule can use that pair as its input.

With one guess left, a belief \(b=(p,1-p)\) is enough to compare the available plans. “Guess left” earns \(p\) on average, and “guess right” earns \(1-p\). Each plan gives a straight line as \(p\) varies. Choosing the better one gives the upper envelope \(\max(p,1-p)\). With more steps, a plan can also say what to do after each possible sensor reading. Each such plan has a vector of payoffs, one per initial hidden state. Averaging that vector under \(b\) explains the linear pieces in the theorem.

\begin{example}[[Worked example T2.3 (the value of observing).](#example-the-value-of-observing){: .note-permalink}]
The hidden state is \(L\) or \(R\), with belief \(b(L)=p\). A final guess gives reward one if correct, zero otherwise, so
\[
V_{\mathrm{guess}}(p)=\max\{p,1-p\},
\qquad \Gamma=\{(1,0),(0,1)\}.
\]
At an earlier decision with exactly one future guess, compare “observe,” which costs \(c\) and perfectly reveals the state, with “wait,” which gives no information and no reward. Their values are
\[
Q_{\mathrm{observe}}(p)=-c+\gamma,\qquad
Q_{\mathrm{wait}}(p)=\gamma\max\{p,1-p\}.
\]
Observing is preferred precisely when \(c<\gamma\min\{p,1-p\}\). Information has the greatest value near the ambiguous belief \(p=1/2\).
\end{example}
{: #example-the-value-of-observing data-result-number="T2.3"}

\begin{proposition}[[Proposition T2.4 (A free signal).](#signal-gain){: .note-permalink}]
For a fixed decision epoch let \(B'\) be the posterior belief after an optional costless signal about the same latent state. For any convex continuation value \(V\), \(\mathbb E[V(B')\mid b]\ge V(b)\).
\end{proposition}
{: #signal-gain data-result-number="T2.4"}

\begin{proof}
For each latent state the tower property gives \(\mathbb E[B'(x)\mid b]=b(x)\). Apply conditional Jensen. The claim compares decisions at the same time, with no physical state change or discount cost for the signal.
\end{proof}
{: data-proof-status="proof" #proof-signal-gain}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-T2-1" markdown="1">

<span class="rl-anchor" id="exercise-38-1"></span>

<span class="rl-anchor" id="exercise-23-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T2-1">Exercise T2.1.</a></strong> A static hidden bit has prior probability \(1/2\) and a sensor reports the correct bit with probability \(0.8\). Compute the posterior after observing \(L\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write the two joint probabilities of the hidden state and observed sensor report before normalizing.

</details>

<details markdown="1">
<summary>Solution</summary>

Bayes gives \(b'(L)=(0.5\cdot0.8)/(0.5\cdot0.8+0.5\cdot0.2)=0.8\). The posterior probability of \(R\) is \(0.2\).

</details>

</li>

<li id="exercise-T2-2" markdown="1">

<span class="rl-anchor" id="exercise-38-2"></span>

<span class="rl-anchor" id="exercise-23-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T2-2">Exercise T2.2.</a></strong> Why is belief value convex for reward maximization, while analogous cost-minimization diagrams are often concave?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Each fixed policy tree gives a linear function of the initial belief; examine its upper or lower envelope.

</details>

<details markdown="1">
<summary>Solution</summary>

A fixed finite policy tree has value linear in the initial belief. Maximizing over trees gives an upper envelope of linear functions, hence convexity. Minimizing their costs gives a lower envelope, hence concavity.

</details>

</li>

<li id="exercise-T2-3" markdown="1">

<span class="rl-anchor" id="exercise-38-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T2-3">Exercise T2.3.</a></strong> The prior probability of the left locker is \(0.75\). Compute the posterior after a left signal.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare the two joint masses.

</details>

<details markdown="1">
<summary>Solution</summary>

Compare two explanations for a left signal. “Parcel left and sensor correct” has probability \(0.75(0.8)=0.60\). “Parcel right and sensor wrong” has probability \(0.25(0.2)=0.05\). Among trials with a left signal, the share from the first explanation is \(0.60/(0.60+0.05)=12/13\). The stronger prior makes that same signal more convincing than with even prior odds.

</details>

</li>

<li id="exercise-T2-4" markdown="1">

<span class="rl-anchor" id="exercise-38-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T2-4">Exercise T2.4.</a></strong> With that prior and a free signal, what is the improvement in success probability?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Maximize the two joint masses separately for each signal.

</details>

<details markdown="1">
<summary>Solution</summary>

A left signal contributes \(0.6\) for choosing left. A right signal contributes \(\max(0.15,0.2)=0.2\) for choosing right. Total success \(0.8\) improves on \(0.75\) by only \(0.05\).

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://doi.org/10.1287/opre.21.5.1071">Smallwood–Sondik, finite-horizon partially observable control</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
