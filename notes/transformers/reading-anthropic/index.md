---
layout: note-detail
breadcrumb_child_label_en: "22. Reading Anthropic on feedback and agents"
breadcrumb_child_label_fr: "22. Lire les travaux d’Anthropic sur la rétroaction et les agents"
breadcrumb_child_label_zh: "22. 解读 Anthropic 的反馈与智能体研究"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/reading-openai/"
note_next_url: "/notes/transformers/reading-deepseek/"
note_template: unified-v1
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Distinguish learning from AI feedback from changes to the software running Claude, and design a comparison that measures each contribution.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="evaluate" lab_label="Lab 6 · Paired evaluation" %}
{:/nomarkdown}

An *AI judge* can enter at different points in an experiment. It might supply a preference label \(y_w\succ y_l\) while building a training set. A reward model fitted to those labels might then supply a score \(r(x,y)\) during training. A grader used after training can supply a test outcome \(C\in\{0,1\}\). Which of those observations can affect the trained weights?

Follow a training prompt through Figure 1 of the Constitutional AI paper. Later, follow one test task through repeated runs in the Claude 4 system card. <a href="#source-cai">[1]</a> <a href="#source-claude4">[4]</a>

### How a written principle becomes a learning signal {#how-a-written-principle-becomes-a-learning-signal}

The Constitutional AI paper describes an experiment with two phases. First sample an initial response \(y_0\) for prompt \(x\), use a principle \(c\) to generate a critique \(u\), then generate a revision \(y_1\). **The SFT target is the revised answer \(y_1\).** Second, obtain AI comparisons between pairs of candidate responses, fit a preference model, and use its predicted preferences as a reward for reinforcement learning. The policy then samples responses and updates their probabilities using that reward, as in chapter 15. When reading a later Claude card, look for that release’s own description of its post-training procedure. <a href="#source-cai" aria-label="Source 1">[1]</a> <a href="#source-cards" aria-label="Source 3">[3]</a>

\begin{definition}[[Definition 22.1 (A conditional view of supervised revision).](#revision-distribution){: .note-permalink}]
For fixed \(x,c\), let \(q_0(y_0\mid x)\) generate an initial answer, \(k(u\mid x,y_0,c)\) a critique, and \(s(y_1\mid x,y_0,u,c)\) a revision. The induced distribution of targets is
\[
q_{\mathrm{rev}}(y_1\mid x,c)=\sum_{y_0,u}q_0(y_0\mid x)\,k(u\mid x,y_0,c)\,s(y_1\mid x,y_0,u,c).
\]
Sampling a revision approximates training on this distribution. In the preference phase, a label chooses between two candidates. A comparison therefore conveys relative information even when neither answer is supplied as the demonstration to imitate.
\end{definition}
{: #revision-distribution data-result-number="22.1"}

In a numerical illustration, let \(E_0\) mean that the initial answer contains an error and \(E_1\) that the revision contains one. Suppose \(P(E_0)=0.30\). Revision corrects 80% of initially wrong answers, so \(P(E_1\mid E_0)=0.20\), and introduces an error with probability \(P(E_1\mid E_0^c)=0.05\). The revised error rate is
\[
P(E_1)=0.30(0.20)+0.70(0.05)=0.095.
\]
Keeping \(y_1\) gives the student a demonstration at every token. A binary judgment \(y_1\succ y_0\) tells it which complete answer was preferred. The rates above illustrate that distinction. In the paper's RL stage, AI comparisons for harmlessness and human comparisons for helpfulness inform a preference model. <a href="#source-cai">[1]</a>

### Where a product intervention lives {#where-a-product-intervention-lives}

Anthropic’s April 2026 Managed Agents account describes the session history, the loop that calls Claude and routes tool requests, and the environment in which actions execute. In the authors’ example, the software inserted context resets to address a behavior observed in one model, and they reconsidered the resets with a different model. This raises a testable question. If the controller changes from \(h=0\) to \(h=1\), is its effect on success the same for both checkpoints \(m=0,1\)? <a href="#source-agents" aria-label="Source 2">[2]</a>

\begin{example}[[Worked example 22.2 (A crossed design for an agent evaluation).](#harness-factorial){: .note-permalink}]
Let \(S_{mh}\) denote success probability with checkpoint \(m\in\{0,1\}\) and controller \(h\in\{0,1\}\), at fixed task, tool access and time budget. Suppose checkpoint 0 gives \(S_{00}=0.50\) and \(S_{01}=0.60\) under the two controllers. For checkpoint 1, take \(S_{10}=0.70\) and \(S_{11}=0.72\). Then
\[
S_{11}-S_{00}=0.22,\qquad
(S_{11}-S_{10})-(S_{01}-S_{00})=0.02-0.10=-0.08 .
\]
The new controller helps by 10 points with the older checkpoint and 2 with the newer one. The numbers illustrate experimental design and are not Anthropic measurements. **Paired tasks across all four cells allow uncertainty to be estimated from within-task contrasts.**
\end{example}
{: #harness-factorial data-result-number="22.2"}

### Read a system card at the level of its protocol {#read-a-system-card-at-the-level-of-its-protocol}

In §7.3.1 of the Claude 4 system card the test set contains \(n=42\) selected SWE-bench Verified tasks, each estimated to require over an hour of human software-engineering work. Over \(R=10\) runs a grader checks each proposed solution. The stated criterion is a mean pass rate \(\hat p>0.50\). How can the report give a number such as “16.6 tasks solved” when each run solves a whole number of tasks? <a href="#source-claude4">[4]</a>

Let \(C_{ir}=1\) if run \(r\) solves task \(i\), and zero otherwise. The count \(K_r=\sum_{i=1}^{42} C_{ir}\) is an integer on every run. Its ten-run mean \(\bar K=\frac1{10}\sum_{r=1}^{10}K_r\) can be fractional. Dividing by 42 gives the mean pass rate \(\hat p=\bar K/42\):
\[
\hat p_{\mathrm{Opus}}=16.6/42\simeq0.395,\qquad
\hat p_{\mathrm{Sonnet}}=15.4/42\simeq0.367.
\]
The gap is \(100(16.6-15.4)/42\simeq2.86\) percentage points. Both rates are below the specified 50% threshold.

These 42 tasks form a selected hard subset. A claim about all software tasks requires information about selection. A paired standard error across tasks requires the 42 task-level differences or an equivalent summary of their variation. <a href="#source-claude4">[4]</a>

For a second reading, apply the same calculation to a result in the November 2026 Fable 5.2 and Mythos 5.2 system card. Record its checkpoint, tasks, tools, stopping rule and grader. Check whether a timeout receives zero or is excluded. Excluding it changes \(P(\mathrm{success})\) to \(P(\mathrm{success}\mid\mathrm{finished})\) when success requires finishing. <a href="#source-cards">[3]</a>

### Would a judge still choose the same answer if it appeared second? {#judge-order}

To check an AI preference judge, present the same two answers in both orders. Translate both verdicts back to answer identities. Suppose the judge picks answer \(A\) on \(70\%\) of prompts when \(A\) is shown first and on \(50\%\) when it is shown second. With a fair random presentation order, the estimated preference for \(A\) is \(0.5(0.70+0.50)=0.60\). The 20-point difference measures order sensitivity for this set of answers and this judge. It says nothing by itself about which answer a human would prefer.

Record both verdicts for each prompt. If a judge always chooses the first answer, random order gives each answer half the wins even though *every* doubled judgment changes identity under a swap. A judge that always chooses the same answer for each prompt can have the same aggregate win rate and no swaps at all. Report the paired flip rate as well as the randomized-order mean. Use independently adjudicated prompts to study agreement with the intended preference standard. <a href="#source-judge">Zheng et al., §3</a>

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-judge-errors" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-judge-errors">Exercise 22.1.</a></strong> An automatic preference judge agrees with a human preference 90% of the time, with a symmetric error rate independent of which answer the human picks. Humans prefer A with probability \(p=0.7\). What proportion of AI labels favor A?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Let \(H\) be the human choice and \(J\) the judge's label. Split the event \(J=A\) according to \(H=A\) or \(H=B\).

</details>

<details markdown="1">
<summary>Solution</summary>

Let \(H\) be the human winner and \(J\) the judge's label. An AI vote for A can arise in two disjoint ways. A human chooses A and the judge agrees, with probability \(p(0.9)\), or the human chooses B and the judge reverses the choice, with probability \((1-p)(0.1)\). Hence

\[
P(J=A)=0.1+0.8p=0.66,\qquad P(J=A)-0.5=0.8(p-0.5).
\]

Human preferences are pulled toward an apparent tie. Inverting the formula gives \((0.66-0.1)/0.8=0.7\) only if the two conditional error rates really are both \(0.1\). Overall agreement alone cannot justify that inversion.

</details>

</li>

<li id="exercise-claude-timeout" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-claude-timeout">Exercise 22.2.</a></strong> In a separate illustrative 100-task evaluation, a system finishes 80 tasks and solves 48. Another finishes all 100 and solves 55. Rank them by solve rate per attempted task and per finished task. What does this teach you to look up in a system card?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the same numerator for each system twice and change only the denominator.

</details>

<details markdown="1">
<summary>Solution</summary>

Across attempted tasks the rates are \(48/100=48\%\) and \(55/100=55\%\), favoring the second system. Among finished tasks they are \(48/80=60\%\) and \(55/100=55\%\), favoring the first. Completion selects a different set of tasks for each system. For deployment with a hard timeout, count a timeout as a failure if the user receives no solution. To interpret a reported rate, locate both the stop rule and the treatment of unfinished runs.

</details>

</li>

<li id="exercise-judge-asymmetry" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-judge-asymmetry">Exercise 22.3.</a></strong> Suppose human preferences favor A 70% of the time and a judge agrees with humans on 90% of all comparisons. Can the AI preference share be determined from those two facts? Construct two different confusion tables using 100 comparisons.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Allocate all ten disagreements to human-A cases, then allocate them all to human-B cases.

</details>

<details markdown="1">
<summary>Solution</summary>

Use the human label \(H\) and judge label \(J\) from exercise 22.1. Of 100 comparisons, 70 have \(H=A\) and 30 have \(H=B\). Let \(n_{A\to B}\) and \(n_{B\to A}\) count the two directions of disagreement. The reported agreement supplies only their sum:
\[
n_{A\to B}+n_{B\to A}=10,\qquad \#\{J=A\}=70-n_{A\to B}+n_{B\to A}.
\]
The counts \((10,0)\) give 60 judge votes for A. The counts \((0,10)\) give 80. Both have 90 agreements. The expected 66 votes in exercise 22.1 used the additional assumption of equal conditional error rates.

</details>

</li>

<li id="exercise-order-flips" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-order-flips">Exercise 22.4.</a></strong> Across 100 paired prompts, 45 choose \(A\) in both orders, 15 choose \(B\) in both, 30 choose the first answer in both, and 10 choose the second answer in both. Find \(A\)’s two order-specific win rates, its randomized-order win rate, and the flip rate.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The last two groups change answer identity when order is swapped.

</details>

<details markdown="1">
<summary>Solution</summary>

When \(A\) is first it wins \(45+30=75\) times. When it is second it wins \(45+10=55\) times. Randomizing order gives \((0.75+0.55)/2=0.65\). The fraction that flip is \((30+10)/100=0.40\). The 20-point signed order effect allows 40% individual flips because the two flip directions partly cancel.

</details>

</li>

</ol>

<p class="tf-onward">When a judge or verifier selects training examples, its decisions can change the distribution the next model learns from. <a href="../reading-deepseek/">Reading DeepSeek-V3 and DeepSeek-R1 together →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-cai"><a href="https://arxiv.org/abs/2212.08073">Bai et al. (2022), Constitutional AI, §1.2 and Figure 1, supervised and RL phases</a></li>
<li id="source-agents"><a href="https://www.anthropic.com/research/managed-agents">Anthropic Engineering (April 2026), “Scaling Managed Agents,” sections on session, harness and sandbox</a></li>
<li id="source-cards"><a href="https://www.anthropic.com/system-cards">Anthropic, model system cards, including Fable 5.2 and Mythos 5.2 (November 2026)</a></li>
<li id="source-claude4"><a href="https://assets.claude.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf#page=106">Anthropic (2025), Claude 4 system card, §7.3.1, selected SWE-bench Verified tasks and ten-run threshold</a></li>
<li id="source-judge"><a href="https://arxiv.org/abs/2306.05685">Zheng et al. (2023), Judging LLM-as-a-Judge, §3 on position bias</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture7.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 7 on judge biases and protocols</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
