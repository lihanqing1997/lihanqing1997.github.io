---
layout: note-detail
breadcrumb_child_label_en: "T1. Monte Carlo tree search and self-play"
breadcrumb_child_label_fr: "T1. Recherche arborescente de Monte-Carlo et autojeu"
breadcrumb_child_label_zh: "T1. 蒙特卡洛树搜索与自我对弈"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/rlhf/"
note_next_url: "/notes/reinforcement-learning/partially-observable-problems/"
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
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#search">Search statistics and selection</a></li><li><a href="#backup">Action selection and backup</a></li><li><a href="#self-play">AlphaZero and self-play</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

### T1.1  Search statistics and selection {#search}

Monte Carlo tree search (MCTS) uses simulations at a given root state. Each simulation follows a selection rule until a leaf, expands an edge if appropriate, evaluates the leaf by a rollout or a value function, and backs the resulting return up the visited path.

For each edge keep a visit count \(N\), total value \(W\) and mean \(Q=W/N\) for visited edges. In single-agent UCT, a typical selection score is \(Q+c\sqrt{\log N_{\mathrm{parent}}/N}\) after trying unvisited actions. A policy prior \(P(s,a)\) can direct exploration. One common PUCT rule selects the largest

\[
Q(s,a)+cP(s,a)\frac{\sqrt{\sum_b N(s,b)}}{1+N(s,a)}.
\]

For unvisited edges choose a defined initial \(Q\), here zero. Break an all-zero first tie by the prior. This score allocates simulations. The real move can be chosen by visit counts.

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

### T1.2  Action selection and backup {#backup}

Two legal moves have already received \(9\) simulations and \(1\) simulation. The first has the higher mean, \(0.6\) versus \(0.4\). How should we spend simulation number eleven? With priors \(0.6,0.4\) and \(c=1\), the first move gets a bonus \(0.6\sqrt{10}/10\approx0.190\), bringing its score to \(0.790\). The second gets \(0.4\sqrt{10}/2\approx0.632\), bringing it to \(1.032\). Search tries the second move because so little of the budget has gone there. This decision commits one simulation, while the eventual real move remains open.

Suppose that simulation ends one move below the root, at a position worth \(+0.8\) to the opponent. The player at the root must record \(-0.8\) for making the move. Its old sum was \(1(0.4)=0.4\). With the new sum \(0.4-0.8=-0.4\) and count \(2\), its mean becomes \(-0.2\). In a single-agent task the point of view stays the same throughout a path. There we back up \(r+\gamma v\).

For a single-agent discounted problem, if a path has rewards \(r_1,\ldots,r_L\) and leaf prediction \(v_L\), its root backup is \(\sum_{j=1}^L\gamma^{j-1}r_j+\gamma^L v_L\). With alternating players and values relative to the player to move, the successor value enters with the opposite sign.

{::nomarkdown}
<span class="rl-anchor" id="lesson-3"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-4"></span>
{:/nomarkdown}

### T1.3  AlphaZero and self-play {#self-play}

A shared network outputs a prior \(p_\theta\) and value \(v_\theta\). Search improves the move distribution at visited positions. Save the search distribution \(\pi_{\mathrm{search}}(a\mid s)\propto N(s,a)^{1/\tau}\) at positive temperature and the final outcome \(z\) from the perspective of the player at \(s\). A typical training loss is

\[
(z-v_\theta(s))^2-\sum_a\pi_{\mathrm{search}}(a\mid s)\log p_\theta(a\mid s)+c_{\mathrm{reg}}\|\theta\|^2.
\]

The value target comes from the game result. The policy target summarizes a search, even when the played move was only one sample. Future searches reuse the learned predictions. This loop needs a transition mechanism and a way to evaluate terminal positions.

The sampling policy changes after each simulation. Deeper search changes the continuation policy and frontier as well. Returns along an edge need not form an iid sample from a fixed policy. Compare algorithms at equal simulation budgets and report the evaluation rule separately from training-time exploration.

\begin{proposition}[[Proposition T1.1 (Leaf error on a fixed path).](#search-bias){: .note-permalink}]
Replacing the true continuation by a prediction with absolute error at most \(\epsilon\) changes the path backup by at most \(\gamma^L\epsilon\). The same bound holds after exact maximization over a fixed set of equal-depth paths with shared immediate rewards between the two evaluations.
\end{proposition}
{: #search-bias data-result-number="T1.1"}

\begin{proof}
Subtract the two returns. For the second claim apply \(|\max_i x_i-\max_i y_i|\le\max_i|x_i-y_i|\). A search procedure that changes its explored set with the predictions introduces a separate selection effect.
\end{proof}
{: data-proof-status="proof" #proof-search-bias}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-T1-1" markdown="1">

<span class="rl-anchor" id="exercise-37-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T1-1">Exercise T1.1.</a></strong> At counts \((9,1)\) compute the search distribution at temperatures one and two.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Raise counts to the inverse temperature.

</details>

<details markdown="1">
<summary>Solution</summary>

At one, normalize \(9,1\) to \((0.9,0.1)\). At two, normalize \(3,1\) to \((0.75,0.25)\). Higher temperature flattens this distribution.

</details>

</li>

<li id="exercise-T1-2" markdown="1">

<span class="rl-anchor" id="exercise-37-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T1-2">Exercise T1.2.</a></strong> A two-edge path ends with value \(-1\) for the player to move. Which values enter the two edges?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Reverse the player perspective after each move.

</details>

<details markdown="1">
<summary>Solution</summary>

The last parent receives \(+1\), and the root receives \(-1\). If a rule grants an extra turn, negate only on an actual change of perspective.

</details>

</li>

<li id="exercise-T1-3" markdown="1">

<span class="rl-anchor" id="exercise-37-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T1-3">Exercise T1.3.</a></strong> In a single-agent tree with rewards \(1,2\), leaf value \(4\) and discount \(0.5\), back up to the root.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Work from the leaf.

</details>

<details markdown="1">
<summary>Solution</summary>

The second edge receives \(2+0.5(4)=4\). The root receives \(1+0.5(4)=3\). Negating either would incorrectly introduce an opponent.

</details>

</li>

<li id="exercise-T1-4" markdown="1">

<span class="rl-anchor" id="exercise-37-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-T1-4">Exercise T1.4.</a></strong> Why is a policy prior of exactly zero risky for a legal move?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Inspect the exploration term.

</details>

<details markdown="1">
<summary>Solution</summary>

Its bonus stays zero regardless of the parent visit count. With initial mean zero and competitors above zero, it can remain unvisited. Positive smoothing on legal moves or explicit initial exploration prevents that particular exclusion.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://arxiv.org/abs/1712.01815">AlphaZero</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton and Barto, Reinforcement Learning: An Introduction, second edition</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
