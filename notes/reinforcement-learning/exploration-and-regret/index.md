---
layout: note-detail
breadcrumb_child_label_en: "11. Exploration in tabular MDPs"
breadcrumb_child_label_fr: "11. Exploration dans les processus de décision tabulaires"
breadcrumb_child_label_zh: "11. 表格型马尔可夫决策过程中的探索"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/multi-armed-bandits/"
note_next_url: "/notes/reinforcement-learning/linear-mdps/"
note_template: unified-v1
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#exploration">Episodic regret</a></li><li><a href="#confidence">Simultaneous confidence for a random number of visits</a></li><li><a href="#optimism">Optimistic backward induction</a></li><li><a href="#regret">Regret along the realized trajectory</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="episodic-regret"></span>
{:/nomarkdown}

### 11.1  Episodic regret {#exploration}

This chapter uses an undiscounted horizon \(H\), stages \(h=1,\ldots,H\), \(S\) states, \(A\) actions, rewards in \([0,1]\), and stage-dependent kernels \(P_h\). Episodes start at a fixed state \(s_1\); \(K\) episodes contain \(T=KH\) transitions. Before episode \(k\), the learner chooses a policy \(\pi_k\) using previous data. Its pseudo-regret is
\[
\operatorname{Reg}_K=\sum_{k=1}^K
[V_1^*(s_1)-V_1^{\pi_k}(s_1)].
\]
Each summand compares *expected total episode returns*, not an optimal value with a single immediate reward. Exploration is difficult because actions determine which future states become observable.

\begin{example}[[Worked example 11.1 (why immediate optimism is insufficient).](#example-why-immediate-optimism-is-insufficient){: .note-permalink}]
At stage one, action “safe” gives reward \(1/2\) and terminates. Action “test” gives zero and reaches a second-stage state with an unknown reward in \([0,1]\). A bonus applied only to the immediate reward of “test” can miss the uncertainty of its successor value. Backward optimism propagates the second-stage upper confidence value into
\(\widehat Q_1(\text{test})=0+\widehat V_2\), allowing exploration when that value exceeds \(1/2\).
\end{example}
{: #example-why-immediate-optimism-is-insufficient data-result-number="11.1"}

{::nomarkdown}
<span class="rl-anchor" id="a-concrete-confidence-event"></span>
{:/nomarkdown}

### 11.2  Simultaneous confidence for a random number of visits {#confidence}

Index a model row by \(x=(h,s,a)\), so there are \(D=HSA\) rows. The \(n\) outcomes of any fixed row can be represented by the first \(n\) draws of its independent environment stream. Let \(\widehat r_{x,n}\), \(\widehat P_{x,n}\) be their means. For confidence \(\delta\in(0,1)\), put
\[
\begin{gathered}
L=\log\frac{2D(S+1)K}{\delta},\\
u_n=\sqrt{\frac{L}{2n}}\ (n\ge1),\\
\beta_r(n)=\min(1,u_n),\quad \beta_P(n)=\min(2,Su_n).
\end{gathered}
\]
For \(n=0\), choose any empirical probability vector and mean in \([0,1]\), and set \(\beta_r(0)=1,\beta_P(0)=2\). Applying Hoeffding to the reward and each next-state indicator and union-bounding over rows and \(1\le n\le K\) proves an event \(\mathcal E\) of probability at least \(1-\delta\) on which
\[
|\widehat r_{x,n}-r_x|\le\beta_r(n),\qquad
\|\widehat P_{x,n}-P_x\|_1\le\beta_P(n)
\]
for all counts. The coordinate union gives \(Su_n\); the deterministic distance between two probability vectors is at most two. This construction is conservative but valid under adaptive visitation.

{::nomarkdown}
<span class="rl-anchor" id="optimistic-backward-induction"></span>
{:/nomarkdown}

### 11.3  Optimistic backward induction {#optimism}

This is a tabular upper confidence bound value iteration (UCBVI) algorithm. The exploration bonus bounds the error of a one-step prediction with bounded continuation.

At the start of episode \(k\), freeze the row counts \(N_{k,h}(s,a)\) and empirical model. Write
\[
b_{k,h}(s,a)=\beta_r(N_{k,h}(s,a))
+(H-h)\beta_P(N_{k,h}(s,a)).
\]
Starting with \(\widehat V_{k,H+1}=0\), define
\[
\begin{aligned}
U_{k,h}(s,a)&=\widehat r_{k,h}(s,a)+b_{k,h}(s,a)\\
&\quad + \widehat P_{k,h}\widehat V_{k,h+1}(s,a),\\
\widehat Q_{k,h}(s,a)&=\min\{H-h+1,U_{k,h}(s,a)\},\\
\widehat V_{k,h}(s)&=\max_a\widehat Q_{k,h}(s,a),
\end{aligned}
\]
and let \(\pi_{k,h}\) choose a maximizing action. All these values lie in \([0,H-h+1]\).

On the simultaneous confidence event, each of these estimates is an *upper bound* on the corresponding optimal state value. The cap is safe because even a perfect policy can earn at most one per remaining stage. The proof starts at the last stage and carries that upper bound one step back at a time.

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
On \(\mathcal E\), for every vector \(v\in[0,H-h]^S\), including a vector chosen from the same data,
\[
|(\widehat r-r)+(\widehat P-P)v|
\le\beta_r+(H-h)\beta_P=b_{k,h}.
\]
Assume \(\widehat V_{k,h+1}\ge V_{h+1}^*\). Positivity of \(\widehat P\) gives
\[
\widehat r+\widehat P\widehat V_{k,h+1}+b
\ge\widehat r+\widehat PV_{h+1}^*+b
\ge r+PV_{h+1}^*=Q_h^*.
\]
Since \(Q_h^*\le H-h+1\), clipping preserves this inequality. Maximizing and inducting from \(H+1\) proves \(\widehat V_{k,h}\ge V_h^*\). The bound is uniform over \(v\), so no unjustified independence between the fitted value and fitted transition appears.
\end{proof}
{: #proof-example-why-immediate-optimism-is-insufficient data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="the-pathwise-regret-decomposition"></span>
{:/nomarkdown}

### 11.4  Regret along the realized trajectory {#regret}

\begin{proposition}[[Proposition 11.2 (bonus plus martingale bound).](#proposition-bonus-plus-martingale-bound){: .note-permalink}]
With probability at least \(1-2\delta\),
\[
\operatorname{Reg}_K
\le 2\sum_{k,h}b_{k,h}(S_{k,h},A_{k,h})
+H\sqrt{2KH\log(1/\delta)}.
\]
\end{proposition}
{: #proposition-bonus-plus-martingale-bound data-result-number="11.2"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
Fix the pre-episode data and put
\(\Delta_{k,h}(s)=\widehat V_{k,h}(s)-V_h^{\pi_k}(s)\).
On \(\mathcal E\), \(0\le\Delta_{k,h}\le H-h+1\). At the chosen action define
\[
e_{k,h}(s)=\widehat V_{k,h}(s)
-r_h(s,\pi_{k,h}(s))-P_h\widehat V_{k,h+1}(s,\pi_{k,h}(s)).
\]
The clipped update is no larger than its unclipped expression, so \(e_{k,h}\le2b_{k,h}\) on \(\mathcal E\). Subtracting the policy Bellman equation yields
\[
\Delta_{k,h}(S_{k,h})
=e_{k,h}(S_{k,h})+\Delta_{k,h+1}(S_{k,h+1})+M_{k,h},
\]
where
\[
M_{k,h}=P_h\Delta_{k,h+1}(S_{k,h},A_{k,h})
-\Delta_{k,h+1}(S_{k,h+1}).
\]
Conditional on all data up to the chosen action, \(\mathbb E[M_{k,h}\mid\mathcal F_{k,h}]=0\). Even outside \(\mathcal E\), \(\Delta_{k,h+1}\) lies in \([-(H-h),H-h]\), since both values are in \([0,H-h]\). For a bound valid without conditioning on \(\mathcal E\), use the conditional range length \(2(H-h)\): the centered variable has that same range length. Conditional Hoeffding's lemma gives
\[
\mathbb E[e^{\lambda M_{k,h}}\mid\mathcal F_{k,h}]
\le e^{\lambda^2 H^2/2}.
\]
Iterating this bound and applying Markov's inequality with
\(\lambda=\sqrt{2\log(1/\delta)/(KH^3)}\) gives
\(\sum_{k,h}M_{k,h}\le H\sqrt{2KH\log(1/\delta)}\)
with probability at least \(1-\delta\). This martingale statement is unconditional; intersect it with \(\mathcal E\).
Finally sum the recurrence over \(h\), use \(\Delta_{k,H+1}=0\), and note
\(V_1^*-V_1^{\pi_k}\le\Delta_{k,1}\). Summing episodes proves the result.
\end{proof}
{: #proof-proposition-bonus-plus-martingale-bound data-proof-status="proof"}

For a visible rate, let \(C=1+2HS\). Since \(L>\log2\), the above bonuses satisfy
\(b_{k,h}\le C\sqrt{2L/\max(1,N_{k,h})}\), including at count zero. A stage-specific row is visited at most once in an episode. If its final count is \(n_x\), then
\[
\sum_{j=0}^{n_x-1}\frac1{\sqrt{\max(1,j)}}\le1+2\sqrt{n_x}.
\]
Consequently, Cauchy–Schwarz and \(\sum_xn_x=KH\) give
\[
\sum_{k,h}b_{k,h}(S_{k,h},A_{k,h})
\le C\sqrt{2L}\,[HSA+2\sqrt{HSA\cdot KH}].
\]
This proves sublinear regret in \(K\) for fixed \(H,S,A\). This rate can be improved because coordinatewise transition confidence loses state factors, and a range bound loses variance information. Variance-aware UCBVI and its lower-bound comparisons refine exactly these steps.

For fixed \(H,S,A\), the leading dependence on the number of episodes is \(\widetilde O(\sqrt K)\). A bound of this kind separates the statistical error at visited pairs from the martingale term relating a realized path to its conditional law. Replacing coordinatewise estimates by variance-sensitive bounds can substantially improve the dependence on \(S\) and \(H\).

\begin{corollary}[[Corollary 11.3 (Suboptimal episodes).](#episode-count){: .note-permalink}]
On any event on which \(\operatorname{Reg}_K\le B_K\), at most \(B_K/\epsilon\) episodes have start-state suboptimality exceeding \(\epsilon\). A uniform random choice from the executed policies has conditional expected gap at most \(B_K/K\).
\end{corollary}
{: #episode-count data-result-number="11.3"}

\begin{proof}
The sum of all nonnegative gaps dominates \(\epsilon\) times the count. Averaging all gaps gives the second assertion.
\end{proof}
{: data-proof-status="proof" #proof-episode-count}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-11-1" markdown="1">

<span class="rl-anchor" id="exercise-29-1"></span>

<span class="rl-anchor" id="exercise-19-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-11-1">Exercise 11.1.</a></strong> Where would the count argument fail if one used a single stage-independent row count frozen for the whole episode?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Count how often a single model row can be revisited before the frozen count is refreshed.

</details>

<details markdown="1">
<summary>Solution</summary>

The same row could be visited up to \(H\) times before its count is updated. The sequence of denominators is then not simply \(0,1,\ldots,n_x-1\). One needs an additional within-episode count argument or a delayed-update bound. Stage-specific rows avoid this issue here.

</details>

</li>

<li id="exercise-11-2" markdown="1">

<span class="rl-anchor" id="exercise-29-2"></span>

<span class="rl-anchor" id="exercise-19-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-11-2">Exercise 11.2.</a></strong> Why not condition all martingale calculations on the confidence event \(\mathcal E\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Ask whether the confidence event is measurable before the next transition.

</details>

<details markdown="1">
<summary>Solution</summary>

The event depends on future observations. Conditioning on it can destroy the zero conditional mean of \(M_{k,h}\). Prove the concentration statement under the original law, then intersect the two high-probability events by a union bound.

</details>

</li>

<li id="exercise-11-3" markdown="1">

<span class="rl-anchor" id="exercise-29-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-11-3">Exercise 11.3.</a></strong> A regret bound of \(200\) holds for \(10{,}000\) episodes. Bound the fraction with gap above \(0.5\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare with the total gap budget.

</details>

<details markdown="1">
<summary>Solution</summary>

At most \(200/0.5=400\) episodes can exceed the threshold. Dividing by \(10{,}000\) gives an upper bound of \(0.04\) for a uniform draw on that event.

</details>

</li>

<li id="exercise-11-4" markdown="1">

<span class="rl-anchor" id="exercise-29-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-11-4">Exercise 11.4.</a></strong> Construct a sequence with vanishing average gap but infinitely many unit gaps.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Make poor episodes increasingly sparse.

</details>

<details markdown="1">
<summary>Solution</summary>

Use gap one at powers of two and zero elsewhere. By episode \(K\) there are at most \(1+\log_2K\) poor episodes, so their fraction vanishes, although the individual gaps do not converge to zero.

</details>

</li>

<li id="exercise-11-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-11-5">Exercise 11.5.</a></strong> Why can the confidence event be used for the data-dependent continuation \(\widehat V_{k,h+1}\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Check which norm controls the transition errors.

</details>

<details markdown="1">
<summary>Solution</summary>

The \(\ell_1\) event bounds \(|(\widehat P-P)v|\le\|\widehat P-P\|_1\|v\|_\infty\) for all \(v\) simultaneously. Hence the fitted continuation is covered. A concentration inequality proved only for a single fixed \(v\) lacks that property.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 6</a></li>
<li><a href="https://proceedings.mlr.press/v70/azar17a.html">Azar–Osband–Munos, minimax regret bounds and UCBVI</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
