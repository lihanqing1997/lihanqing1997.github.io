---
layout: note-detail
breadcrumb_child_label_en: "Research directions and reading"
breadcrumb_child_label_fr: "Pistes de recherche et lectures"
breadcrumb_child_label_zh: "研究方向与阅读"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/matrix-analysis-and-fixed-points/"
note_template: unified-v1
note_kind: reading
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#reading">Reading a research claim</a></li><li><a href="#evaluation">Paired evaluation and proxy rewards</a></li><li><a href="#papers">Selected papers</a></li><li><a href="#projects">Self-study projects</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="research-map"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="how-to-read-a-theorem-or-an-experimental-claim"></span>
{:/nomarkdown}

### R.1  Reading a research claim {#reading}

Identify the estimand, feedback model, policy or value class, and comparison policy. For a theorem, record the quantifiers on the instance, sample and output policy. For an empirical claim, identify the independent sampling unit and the budget consumed by each method.

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

### R.2  Paired evaluation and proxy rewards {#evaluation}

A tutor earns a point whenever an answer contains the expected number. It learns to list several incompatible guesses, including the right one. Did it become a better tutor? Consider 100 held-out questions. The old tutor passes the automated check on 80 and answers 78 correctly under independent grading. The new tutor passes on 95 but answers only 65 correctly. Optimizing the proxy gained 15 passes and lost 13 correct answers. The two measures favor different tutors on the very same questions.

Formally, a reversal occurs if \(J_{\mathrm{proxy}}(\pi_2)>J_{\mathrm{proxy}}(\pi_1)\) while \(J_{\mathrm{task}}(\pi_2)<J_{\mathrm{task}}(\pi_1)\). High correlation on historical policies does not rule out such a pair after optimization. A reward used for training and an outcome used for evaluation need separate definitions.

Specify the target users, task distribution, acceptable failure modes and computation budget. Freeze a test set at the level of independent tasks or users. Pair methods on the same prompts, randomize answer order, retain ties and record missing evaluations. For repeated generations per prompt, first average within each prompt if the estimand weights prompts equally.

For \(m\) independent test prompts with paired score differences \(D_i\), estimate the mean difference by \(\bar D\) and its standard error by \(s_D/\sqrt m\). This estimates prompt-level variability for fixed trained systems under the evaluation design. To assess variation across training runs, repeat training and report the separate sources of uncertainty.

For example, let \(D_i\) be the new tutor’s score minus the old tutor’s on prompt \(i\). In a separate comparison of \(100\) independent prompts, suppose \(\bar D=0.04\) and \(s_D=0.30\). The paired standard error is \(0.30/\sqrt{100}=0.03\). An approximate 95% interval is \(0.04\pm1.96(0.03)=[-0.019,0.099]\). The observed four-point gain is compatible with a small average loss as well as a larger gain. Repeated generations help estimate performance *on those prompts*. Testing more independent prompts addresses variation across tasks.

{::nomarkdown}
<span class="rl-anchor" id="research-directions"></span>
{:/nomarkdown}

### R.3  Selected papers {#papers}

#### Offline assumptions and guarantees {#offline-assumptions-and-guarantees}

<a href="https://arxiv.org/abs/2510.04088">Jiang–Xie (2025), *Offline Reinforcement Learning in Large State Spaces: Algorithms and Guarantees*</a>, organizes the interaction of coverage and function approximation. Read it after the approximation and offline chapters. A useful first task is to write each theorem's assumption set explicitly and compare which assumptions are strengthened when moving from evaluation to optimization.

#### Adaptive datasets {#adaptive-datasets}

<a href="https://proceedings.mlr.press/v283/madhow25a.html">Madhow–Qiao–Yin–Wang (L4DC 2025), *Rates for Offline Reinforcement Learning with Adaptively Collected Data*</a>, studies evaluation and policy optimization when the dataset was collected adaptively. This is a concrete reason to revisit the filtration and confidence-event arguments rather than replace every dataset by an iid transition sample.

#### Average reward and transient coverage {#average-reward-and-transient-coverage}

<a href="https://arxiv.org/abs/2506.20904">Zurek–Zamir–Chen, *Optimal Single-Policy Sample Complexity and Transient Coverage for Average-Reward Offline RL*</a> (NeurIPS 2025; revised April 2026), distinguishes recurrent and transient coverage and studies target-policy-dependent complexity. The conceptual question is why a stationary distribution may overlook transitions needed to reach a rewarding recurrent region. Compare its assumptions with the stronger common minorization used for the complete proof in this note.

#### RL for language-model reasoning {#rl-for-language-model-reasoning}

<a href="https://arxiv.org/abs/2501.12948">DeepSeek-AI, *DeepSeek-R1*</a> (2025; revised January 2026), is a prominent empirical entry point to reinforcement learning for reasoning. Connect sequence generation to trajectory gradients, group/state baselines, sparse terminal rewards, and KL regularization. Questions about verifier reliability, reward exploitation, generalization beyond the training distribution, and computation at evaluation time remain distinct from improving measured training reward. The paper's empirical results are not a theorem that policy optimization produces reliable reasoning in general.

#### Verifying learned policies {#verifying-learned-policies}

<a href="https://ijcai.org/proceedings/2026/883">Marzari–Bartocci–Marchesini (IJCAI 2026), *A Survey on the Verification of Reinforcement Learning Policies*</a>, provides an entry to verification questions beyond expected return. Compare the modeled environment and specification with the guarantee: a one-step bound, a multi-step property, and a probabilistic statement over trajectories require different evidence.

#### World models as a continuing research program {#world-models-as-a-continuing-research-program}

<a href="https://arxiv.org/abs/2301.04104">Hafner and coauthors, *Mastering Diverse Domains through World Models* (DreamerV3)</a>, illustrates how to plan using a learned world model. Read it alongside the model-error identity and belief-state chapter. A productive question is how model errors and representation errors interact with the policy's changing visitation distribution.

{::nomarkdown}
<span class="rl-anchor" id="self-study-projects"></span>
{:/nomarkdown}

### R.4  Self-study projects {#projects}

{::nomarkdown}
<ol class="note-projects">
<li><p><strong>One MDP, four estimators.</strong> On a two-state discounted MDP, compute the exact value by a linear solve, then compare Monte Carlo, TD, and LSTD under a fixed policy. Include a deliberately misspecified one-dimensional feature map.</p><details><summary>Suggested checks</summary><p>Report separately the sampling fluctuation and the limiting approximation bias. Verify the tabular Bellman residual, estimate the LSTD moment matrix, and compare its population solution with the orthogonal projection. Under dependent trajectories, avoid presenting iid error bars as established confidence intervals.</p></details></li>
<li><p><strong>A coverage stress test.</strong> Use the one-state offline counterexample with a small, nonzero behavior probability for the uncertain action. Compare importance sampling, a fitted direct estimate, and pessimistic selection as the sample count changes.</p><details><summary>Suggested checks</summary><p>The probability of never seeing that action in \(n\) independent observations is \((1-p)^n\). Plot performance conditional on this event and overall. Explain why two datasets of equal size can support very different guarantees when their coverage differs.</p></details></li>
<li><p><strong>From contraction to a research assumption.</strong> Reproduce the periodic average-reward counterexample, then replace \(P\) by \(P_\epsilon=(1-\epsilon)P+\epsilon\mathbf1\nu^\top\). Compare relative-value iteration for several \(\epsilon>0\).</p><details><summary>Suggested checks</summary><p>Measure span error, not absolute error under an arbitrary additive normalization. The proved contraction factor is at most \(1-\epsilon\). As \(\epsilon\downarrow0\), the guarantee deteriorates; this makes the role of mixing visible before reading weaker-assumption results.</p></details></li>
</ol>
{:/nomarkdown}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-R-1" markdown="1">

<span class="rl-anchor" id="exercise-43-1"></span>

<span class="rl-anchor" id="exercise-28-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-R-1">Exercise R.1.</a></strong> Use the tutor example to calculate the two changes. Can rescaling the proxy by a positive constant fix the ordering?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Subtract the first score from the second.

</details>

<details markdown="1">
<summary>Solution</summary>

The proxy gains \(0.15\) and correctness loses \(0.13\). A positive rescaling preserves every ranking and cannot reverse this discrepancy.

</details>

</li>

<li id="exercise-R-2" markdown="1">

<span class="rl-anchor" id="exercise-43-2"></span>

<span class="rl-anchor" id="exercise-28-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-R-2">Exercise R.2.</a></strong> Ten prompts have twenty responses each. Why might a standard error based on \(200\) independent responses be too small?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Consider perfect correlation within a prompt.

</details>

<details markdown="1">
<summary>Solution</summary>

If all responses to each prompt agree, there are ten independent values. Treating duplicates as independent can shrink the standard error by roughly \(\sqrt{20}\). Aggregate or resample at the prompt level.

</details>

</li>

<li id="exercise-R-3" markdown="1">

<span class="rl-anchor" id="exercise-43-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-R-3">Exercise R.3.</a></strong> A verifier agrees with humans on \(99\%\) of old outputs. Construct a policy that fails after optimization.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Concentrate the new distribution on the disagreement set.

</details>

<details markdown="1">
<summary>Solution</summary>

Suppose the remaining one percent are wrong answers the verifier always accepts. A policy that generates only those answers obtains perfect verifier reward and zero correctness. Historical average agreement did not control the shifted distribution.

</details>

</li>

<li id="exercise-R-4" markdown="1">

<span class="rl-anchor" id="exercise-43-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-R-4">Exercise R.4.</a></strong> Two systems have the same average score. What information could change a deployment decision?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Consider who bears the errors and how much each attempt costs.

</details>

<details markdown="1">
<summary>Solution</summary>

One system may fail systematically on an underrepresented group or require ten times as many attempts. Compare conditional outcomes and costs at the same budget, and specify acceptable risks before choosing. The mean alone does not identify these quantities.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton–Barto, Reinforcement Learning: An Introduction, second edition</a></li>
<li><a href="https://tor-lattimore.com/downloads/book/book.pdf">Lattimore–Szepesvári, Bandit Algorithms</a></li>
<li><a href="https://arxiv.org/abs/2209.13085">Skalse et al., Defining and characterizing reward hacking</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
