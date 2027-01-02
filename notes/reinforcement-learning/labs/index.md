---
layout: note-detail
breadcrumb_child_label_en: "Computational labs"
breadcrumb_child_label_fr: "Travaux pratiques"
breadcrumb_child_label_zh: "计算实验"
note_back_url: "/notes/reinforcement-learning/"
note_template: unified-v1
note_kind: labs
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

<div class="rl-labs" markdown="1">

<p class="note-learning-goal"><strong>Six experiments in NumPy.</strong> Each lab starts with a prediction you can check. The same download contains all six reference implementations, including the simulators and neural network gradients. No GPU, datasets or accounts are needed.</p>

<a download href="rl_labs.py"><strong>Download rl_labs.py</strong></a> · <a href="https://github.com/lihanqing1997/lihanqing1997.github.io/blob/master/notes/reinforcement-learning/labs/rl_labs.py">Read the Python source</a>

Use Python 3.9 or later and NumPy 1.22 or later. From the folder containing the download, the last command below runs the random-walk experiment (lab 2) on ten seeds and writes its measurements to <code>walk.csv</code>. Each row identifies a <code>seed</code>, a <code>method</code>, a checkpoint (<code>step</code>), and a named <code>metric</code> with its <code>value</code>. In this lab a step is a completed episode and the metric is prediction error. The other labs label their own measurements. Omit the lab number to run all six.

{::nomarkdown}
<pre><code>python -m pip install "numpy&gt;=1.22"
python rl_labs.py --help
python rl_labs.py 2 --runs 10 &gt; walk.csv</code></pre>
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Labs"><a href="#lab-1">1 · Gridworld</a><a href="#lab-2">2 · Random walk</a><a href="#lab-3">3 · Cliff walking</a><a href="#lab-4">4 · DQN</a><a href="#lab-5">5 · Policy gradients</a><a href="#lab-6">6 · Preferences</a></nav>
{:/nomarkdown}

<details markdown="1">
<summary>How to compare runs and plot a learning curve</summary>

The seed identifies one run. A checkpoint is a measurement from that same run. Pair methods by seed and form a mean and standard error across independent runs at a fixed checkpoint. For lab 2, save the file above and run this optional plotting example in Python with Matplotlib installed.

{::nomarkdown}
<pre><code>import csv
from collections import defaultdict
import numpy as np
import matplotlib.pyplot as plt

curves = defaultdict(lambda: defaultdict(list))
with open("walk.csv", newline="") as f:
    for row in csv.DictReader(f):
        curves[row["method"]][int(row["step"])].append(float(row["value"]))

for method, data in curves.items():
    x = sorted(data)
    y = np.array([data[t] for t in x])
    mean = y.mean(axis=1)
    se = y.std(axis=1, ddof=1) / np.sqrt(y.shape[1])
    line, = plt.plot(x, mean, label=method)
    plt.fill_between(x, mean-se, mean+se, color=line.get_color(), alpha=.13)
plt.xlabel("Episodes")
plt.ylabel("RMSE")
plt.legend()
plt.show()</code></pre>
{:/nomarkdown}

The shaded bands are pointwise ± one standard error across runs. For a paired comparison, compute the standard error of the within-seed differences. Overlap of the two bands is a different question.

</details>

<section id="lab-1" markdown="1">

### 1. Gridworld and the speed of planning

<p class="rl-related"><a href="/notes/reinforcement-learning/bellman-optimality-equations/">Chapter 2</a></p>

Reproduce the four-by-five grid in <a href="/notes/reinforcement-learning/bellman-optimality-equations/">Chapter 2</a>. The goal is at the top right, the wall is in the second row and third column, and the start is at the bottom left. An invalid move leaves the agent in place. Only entering the goal pays one.

<strong>Experiment.</strong> Trace a shortest path from the lower-left cell to the goal. Before running the program, predict on which sweep the reward first reaches the start and how many times it is discounted. In the CSV, find the first positive <code>lower left value</code> for value iteration. Compare its final value to policy iteration’s. To understand the work each method did, also identify what one row of each method required computing. Then move the wall and update the shortest-distance check for your new grid.

{::nomarkdown}
<pre><code>python rl_labs.py 1 --seed 7 &gt; lab1-1.csv</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Reference results and interpretation</summary>

The shortest path needs seven moves, so the value is \(0.9^6=0.531441\). The value first appears on sweep seven. Both methods agree on the whole final table. Policy iteration solves a linear system per round, so its round count alone does not measure computational effort.

</details>

</section>

<section id="lab-2" markdown="1">

### 2. Random walk and credit assignment

<p class="rl-related"><a href="/notes/reinforcement-learning/temporal-difference-learning/">Chapter 6</a> · <a href="/notes/reinforcement-learning/stochastic-approximation/">Appendix B</a></p>

Use the same five nonterminal states as the interactive walk in <a href="/notes/reinforcement-learning/temporal-difference-learning/">Chapter 6</a>. A fair coin chooses the direction. Compute root mean squared error against a linear solve after each episode. All three estimators see the same random paths within a run.

<strong>Experiment.</strong> First set the trace to zero. On each seed and episode, TD(λ) should then reproduce TD(0). For the next two commands, compare <code>TD(lambda)</code> errors at the same seed and episode across the two files. Subtract the errors at episode 10, average the differences across seeds, and repeat at episode 100. A negative difference favors the method whose error you placed first. Explain why a changing value table can separate online TD(1) from every-visit MC even on identical paths.

{::nomarkdown}
<pre><code>python rl_labs.py 2 --trace 0 --runs 3 &gt; lab2-1.csv
python rl_labs.py 2 --trace 0.7 --runs 30 &gt; lab2-2.csv
python rl_labs.py 2 --trace 1 --runs 30 &gt; lab2-3.csv</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Reference results and interpretation</summary>

At zero trace the two TD tables agree after every episode, a property checked in the code. At the default trace, seed 7 gives final errors of about \(0.075\), \(0.039\) and \(0.029\) for TD(0), MC and TD(λ). On seed 8, TD(0) wins instead. The changing table during an episode breaks the fixed-value identity. The browser and Python use different random generators.

</details>

</section>

<section id="lab-3" markdown="1">

### 3. Cliff walking under exploration

<p class="rl-related"><a href="/notes/reinforcement-learning/temporal-difference-learning/">Chapter 6</a> · <a href="/notes/reinforcement-learning/q-learning/">Chapter 7</a></p>

The bottom edge of a four-by-twelve grid contains the start and goal with ten cliff cells between them. Each ordinary move costs one. A fall costs 100 and returns the agent to the start. Episodes are capped at 1,000 moves. Compare SARSA, Q-learning and Double Q-learning.

<strong>Experiment.</strong> Ask two questions of each seed. While the agent was still exploring, what did it earn per trip? Average its <code>behavior return (cap 1000)</code> over episodes 401–500. To see how the learned route performs, read the <code>greedy return (cap 1000)</code> at episode 500 with exploration switched off. A short route can score well on the second measure yet expose training trips to costly falls beside the cliff. Compare the two settings of \(\varepsilon\), and inspect the action path if the greedy trip hits the cap.

{::nomarkdown}
<pre><code>python rl_labs.py 3 --epsilon 0.1 --runs 3 &gt; lab3-1.csv
python rl_labs.py 3 --epsilon 0.02 --runs 3 &gt; lab3-2.csv</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Reference results and interpretation</summary>

The best safe route with exploration disabled takes 13 moves. On seeds 7–9, Q-learning’s final greedy returns were all \(-13\), yet its mean exploratory returns over the last 100 episodes were about \(-53,-42,-54\). SARSA’s corresponding training means were \(-21,-24,-43\). Its greedy policy reached the cap on two seeds. Tie-breaking, finite training and constant steps can leave a loop. A capped score is a diagnostic, not proof of convergence.

</details>

</section>

<section id="lab-4" markdown="1">

### 4. DQN on a cart and pole

<p class="rl-related"><a href="/notes/reinforcement-learning/function-approximation/">Chapter 8</a> · <a href="/notes/reinforcement-learning/deep-q-networks/">Chapter 18</a></p>

The included simulator uses a frictionless cart and a uniform pole. Two pushes are available, and each step pays one. Failure occurs beyond 2.4 position units or 12 degrees. A 200-step cutoff resets the simulator but preserves the final bootstrap. A two-hidden-layer ReLU network learns with an explicit backward pass and Adam.

<strong>Experiment.</strong> For each seed, plot <code>mean test length</code> against environment steps. Compare the default curve first with <code>--copy 1</code> to see what happens when the target is refreshed every optimizer step. Then compare the default with <code>--recent</code> to see what happens when batches use the most recent transitions. Compare at the same step and seed. A pole that balances for 200 steps already hits the evaluation ceiling, so compare intermediate checkpoints as well as the final one.

{::nomarkdown}
<pre><code>python rl_labs.py 4 --runs 3 &gt; lab4-1.csv
python rl_labs.py 4 --copy 1 --runs 3 &gt; lab4-2.csv
python rl_labs.py 4 --recent --runs 3 &gt; lab4-3.csv</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Reference results and interpretation</summary>

With the default interval of 100 optimizer updates, example final means over 12 starting states were \(199.25\), \(197.58\) and \(176.33\) steps for seeds 7–9. Training can vary by machine and numerical library. The recent-window version uses the last 64 transitions, so it changes temporal correlation and data age together. The evaluation horizon limits the reported score to 200.

</details>

</section>

<section id="lab-5" markdown="1">

### 5. REINFORCE, actor–critic and PPO

<p class="rl-related"><a href="/notes/reinforcement-learning/policy-gradient-theorem/">Chapter 14</a> · <a href="/notes/reinforcement-learning/actor-critic-methods/">Chapter 15</a> · <a href="/notes/reinforcement-learning/policy-gradient-convergence/">Chapter 16</a> · <a href="/notes/reinforcement-learning/trust-regions-and-ppo/">Chapter 17</a></p>

A two-step policy first chooses a branch. On the left, action zero earns one. On the right, action one earns two. Other choices pay zero. With Bernoulli probabilities \(p_0,p_1,p_2\) for action one, the exact objective is \((1-p_0)(1-p_1)+2p_0p_2\).

<strong>Experiment.</strong> At zero logits every action has probability \(1/2\). Draw the two decisions as a small tree and sum the probabilities of the two paying paths times their rewards. Differentiate this expected return and check it by perturbing each logit a little in both directions. Then plot the reported <code>exact expected return</code> at matched rollout counts for each method. Try one PPO epoch in the source and compare it with the default six. This changes how many updates reuse each batch. Track when clipping makes a sampled term flat.

{::nomarkdown}
<pre><code>python rl_labs.py 5 --runs 10 &gt; lab5-1.csv
python rl_labs.py 5 --clip 0.05 --runs 10 &gt; lab5-2.csv</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Reference results and interpretation</summary>

All methods start at \(0.75\). The exact initial logit derivatives are \((1/8,-1/8,1/4)\). Apply the chain rule with \(p(1-p)=1/4\). The supremum is two. PPO reuses each batch for six epochs, so matching rollout counts does not match gradient evaluations. Change one parameter at a time to attribute differences.

</details>

</section>

<section id="lab-6" markdown="1">

### 6. A two-token language model and preference learning

<p class="rl-related"><a href="/notes/reinforcement-learning/trust-regions-and-ppo/">Chapter 17</a> · <a href="/notes/reinforcement-learning/imitation-learning/">Chapter 19</a> · <a href="/notes/reinforcement-learning/rlhf/">Chapter 20</a></p>

For each addition prompt modulo four, a tiny conditional model emits “answer” or “result”, then a digit from 0 to 3 conditional on the first token and prompt. A table of logits represents each conditional distribution. Offline DPO sees matched pairs with the same first token. GRPO samples groups and checks the digit. It uses two clipped epochs and no reference penalty.

<strong>Experiment.</strong> Begin with <code>--group 1</code>. For its sole response, subtracting the group mean from its reward gives what number? Predict the GRPO accuracy curve before running the command. At group size eight, inspect <code>constant group fraction</code> alongside <code>exact in-prompt accuracy</code> to see how often the group supplied any relative signal. For DPO, write the two response probabilities as products to see why their common first token cancels. Finally change the verifier to reward “result” and still evaluate arithmetic correctness. The gap between those scores tests what the model learned.

{::nomarkdown}
<pre><code>python rl_labs.py 6 --group 1 &gt; lab6-1.csv
python rl_labs.py 6 --group 8 --runs 3 &gt; lab6-2.csv
python rl_labs.py 6 --beta 0.3 &gt; lab6-3.csv</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Reference results and interpretation</summary>

All initial digit probabilities are \(1/4\). With one response per prompt every centered reward is zero, so GRPO stays at \(0.25\). At group size eight, seed 7 finishes near \(0.979\) and DPO near \(0.910\). The methods use different amounts and kinds of supervision. These are exact probabilities on the 16 training prompts, so neither result measures generalization or ranks large language models.

</details>

</section>

<p class="rl-next">For the cart dynamics, see <a href="https://coneural.org/florian/papers/05_cart_pole.pdf">Florian’s derivation</a>. Compare the <a href="https://gymnasium.farama.org/environments/classic_control/cart_pole/">CartPole task description</a>. This implementation has its own evaluation protocol.</p>

<a href="/notes/reinforcement-learning/">Return to the chapters</a>

</div>

{% endcapture %}
{% include note-markdown.html %}
