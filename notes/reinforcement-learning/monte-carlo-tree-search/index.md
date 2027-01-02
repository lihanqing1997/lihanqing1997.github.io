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
note_chapter: T1
---
{% capture lesson %}

**Learning goal.** Trace a search backup and identify how error in a leaf estimate affects a root decision.
{: .note-learning-goal}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">Sources and further reading</a></nav>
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

\begin{proposition}[Leaf error on a fixed path]\label{search-bias}
Replacing the true continuation by a prediction with absolute error at most \(\epsilon\) changes the path backup by at most \(\gamma^L\epsilon\). The same bound holds after exact maximization over a fixed set of equal-depth paths with shared immediate rewards between the two evaluations.
\end{proposition}

\begin{proof}\label{proof-search-bias}
Subtract the two returns. For the second claim apply \(|\max_i x_i-\max_i y_i|\le\max_i|x_i-y_i|\). A search procedure that changes its explored set with the predictions introduces a separate selection effect.
\end{proof}

\begin{workedexample}[A backup with a new rollout]\label{worked-transfer}
An edge has visit count four and mean return 0.5. A fifth rollout returns \(-1\) in the edge's own player perspective. Its accumulated value changes from two to one, so the new mean is \(1/5=0.2\). A value supplied from the opponent's perspective would first need a sign change in a two-player zero-sum game.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-T1-1}
<span class="rl-anchor" id="exercise-37-1"></span> At counts \((9,1)\) compute the search distribution at temperatures one and two.

\begin{hint}
Raise counts to the inverse temperature.
\end{hint}

\begin{solution}
At one, normalize \(9,1\) to \((0.9,0.1)\). At two, normalize \(3,1\) to \((0.75,0.25)\). Higher temperature flattens this distribution.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-T1-2}
<span class="rl-anchor" id="exercise-37-2"></span> A two-edge path ends with value \(-1\) for the player to move. Which values enter the two edges?

\begin{hint}
Reverse the player perspective after each move.
\end{hint}

\begin{solution}
The last parent receives \(+1\), and the root receives \(-1\). If a rule grants an extra turn, negate only on an actual change of perspective.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-T1-3}
<span class="rl-anchor" id="exercise-37-3"></span> In a single-agent tree with rewards \(1,2\), leaf value \(4\) and discount \(0.5\), back up to the root.

\begin{hint}
Work from the leaf.
\end{hint}

\begin{solution}
The second edge receives \(2+0.5(4)=4\). The root receives \(1+0.5(4)=3\). Negating either would incorrectly introduce an opponent.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-T1-4}
<span class="rl-anchor" id="exercise-37-4"></span> Why is a policy prior of exactly zero risky for a legal move?

\begin{hint}
Inspect the exploration term.
\end{hint}

\begin{solution}
Its bonus stays zero regardless of the parent visit count. With initial mean zero and competitors above zero, it can remain unvisited. Positive smoothing on legal moves or explicit initial exploration prevents that particular exclusion.
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3><ul>
<li><a href="https://arxiv.org/abs/1712.01815">AlphaZero</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton and Barto, Reinforcement Learning: An Introduction, second edition</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
