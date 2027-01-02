---
layout: note-detail
breadcrumb_child_label_en: "23. Reading DeepSeek-V3 and DeepSeek-R1 together"
breadcrumb_child_label_fr: "23. Lire conjointement DeepSeek-V3 et DeepSeek-R1"
breadcrumb_child_label_zh: "23. 对照阅读 DeepSeek-V3 与 DeepSeek-R1"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/reading-anthropic/"
note_next_url: "/notes/transformers/research-and-reading/"
note_template: unified-v1
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Reconcile total and active parameter counts, interpret a reported training cost, and trace the distinct pipelines for R1-Zero, R1, and distilled students.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="preference" lab_label="Lab 4 · Preferences" %}
{:/nomarkdown}

Read the DeepSeek-V3 and R1 reports side by side. In V3, distinguish the stored parameter count \(P_{\mathrm{total}}\), the number active for one token \(P_{\mathrm{active}}\), and the key–value cache size \(M_{\mathrm{KV}}\) for a given sequence length. In R1, ask what earns reward during training and how an answer is chosen at evaluation. A parameter count, a memory requirement, and a benchmark score have different units. <a href="#source-v3">[1]</a> <a href="#source-r1">[2]</a>

### V3 answers an architecture and systems question {#v3-answers-an-architecture-and-systems-question}

DeepSeek-V3 reports \(P_{\mathrm{total}}=671\) billion parameters and \(P_{\mathrm{active}}=37\) billion per token. Its sparse expert layers route tokens to subsets of the available expert weights. It also uses *multi-head latent attention* (MLA) to reduce the representation retained for previous tokens. **Expert routing controls which feed-forward parameters are applied. Attention caching controls which past-token states are stored for future queries.** These address different costs. <a href="#source-v3" aria-label="Source 1">[1]</a>

\begin{example}[[Worked example 23.1 (Two denominators for resource claims).](#v3-resources){: .note-permalink}]
The active share is \(P_{\mathrm{active}}/P_{\mathrm{total}}=37/671\simeq5.51\%\). In a hypothetical uncompressed two-byte-per-parameter representation, all weights occupy about \(671\times10^9\times2=1.342\) TB in decimal units, independent of which experts one token visits. This calculation omits caches and other allocations. The fraction \(5.51\%\) gives neither a measured latency ratio nor a proportional reduction in end-to-end cost.

Table 1 reports time on H800 graphics processors. One *GPU-hour* is one processor running for one hour. The three stages use 2,664, 119, and 5 thousand GPU-hours for pretraining, context extension, and post-training respectively. Their total is
\[
H=(2664+119+5)\times1000=2{,}788{,}000\ \text{GPU-hours}.
\]
At the authors' assumed price \(c_{\mathrm{hour}}=2\) US dollars per GPU-hour, the implied cost is \(c_{\mathrm{hour}}H=5{,}576{,}000\) US dollars. Wall-clock hours would also depend on how many processors ran at once. These figures cover the official V3 training stages. The authors exclude earlier research and ablations, and this table gives no cost for the separate R1 pipeline. <a href="#source-v3">[1]</a>
\end{example}
{: #v3-resources data-result-number="23.1"}

### How a low-dimensional cache can serve many heads {#how-a-low-dimensional-cache-can-serve-many-heads}

For the content part of a simplified latent-attention layer, compress the hidden vector \(h_s\) at position \(s\) into a shared latent vector \(c_s=W_Dh_s\in\mathbb R^r\). For head \(j\) reconstruct a content key \(k_{js}=U_j^Kc_s\) and value \(v_{js}=U_j^Vc_s\). Let \(q_{jt}\) be that head's query at position \(t\), and \(a_{jts}\) its attention weight on position \(s\). Then
\[
q_{jt}^\top k_{js}=\big((U_j^K)^\top q_{jt}\big)^\top c_s,\qquad
\sum_s a_{jts}v_{js}=U_j^V\!\left(\sum_s a_{jts}c_s\right).
\]
The first identity moves the key up-projection onto the query. The second moves the value up-projection outside the weighted sum. Both permit reuse of \(c_s\) across heads. A conventional content cache with \(H\) heads of width \(d_h\) would store \(2Hd_h\) scalars per past position. Here the shared content latent uses \(r\). V3 also handles rotary positional information with a distinct key component. Its full memory accounting includes that extra component, precision, layers, and batch size. <a href="#source-v3" aria-label="Source 1">[1]</a>

For V3's main decoder, §2.1.1 and §4.2.1 give a content latent of width \(r=512\) and a positional key of width \(d_{\mathrm{pos}}=64\). Each cached position therefore needs \(r+d_{\mathrm{pos}}=576\) scalars per layer. The 1,536-dimensional compressed query belongs to the current computation.

With \(L=61\) layers, \(B\) sequences of \(T\) positions, and a hypothetical \(b=2\) bytes per cached scalar, the ideal payload is
\[
M_{\mathrm{KV}}=BTL(r+d_{\mathrm{pos}})b=BT\cdot70{,}272\ \text{bytes}.
\]
Thus one additional position in one sequence uses 70,272 bytes. Cache precision, layout and temporary buffers affect the measured allocation. The cache size \(M_{\mathrm{KV}}\) is measured in bytes. The 5.51% figure is the dimensionless ratio \(P_{\mathrm{active}}/P_{\mathrm{total}}\). <a href="#source-v3">[1]</a>

### R1 changes the way a pretrained model is trained {#r1-changes-the-way-a-pretrained-model-is-trained}

Let \(\theta_{\mathrm{base}}\) denote the V3-Base weights. R1-Zero starts from \(\theta_{\mathrm{base}}\) and applies reasoning-oriented reinforcement learning directly.

For R1, supervised cold-start examples and reasoning-focused RL first produce a policy that generates candidate solutions. Rejection sampling helps construct a new supervised dataset \(\mathcal D\). The authors then fine-tune *V3-Base* on the collected examples and apply a final RL phase across additional tasks. The sampled solutions enter \(\mathcal D\), while the supervised update starts again at \(\theta_{\mathrm{base}}\). <a href="#source-r1" aria-label="Source 2">[2]</a>

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

Let \(q(y\mid x)\) be the teacher's response law at prompt \(x\). With a deterministic acceptance event \(A=\{\text{verifier accepts }Y\}\), the distribution of retained responses is \(q(y\mid x,A)=q(y\mid x)\mathbf1_A(y)/P_q(A\mid x)\) when \(P_q(A\mid x)>0\). **Filtering changes the teacher distribution a student fits.** A fallible verifier can retain fluent mistakes. Read the report’s descriptions of how samples are selected before interpreting a distillation result. <a href="#source-r1" aria-label="Source 2">[2]</a>

### Two improvements on the same AIME problems {#training-or-more-samples}

Read Figure 2 of the original R1 report alongside Table 2. Figure 2 tracks single-draw AIME 2024 accuracy: pass@1 rises from 15.6% to 71.0% along the R1-Zero training trajectory. Repeated samples on each problem estimate that one-draw probability. Table 2 gives the final checkpoint's 64-sample consensus score, 86.7%. Which subtraction holds the answer rule fixed, and which holds the checkpoint fixed? <a href="#source-r1">[2]</a>

Write \(S_{m,a}\) for the AIME score (in percent) with checkpoint \(m\) and answer rule \(a\). Use \(m=0\) for the starting checkpoint and \(m=1\) for the final checkpoint. As in chapter 21, use \(a=0\) for one draw and \(a=1\) for the 64-sample vote. The two comparisons hold different quantities fixed:
\[
\begin{aligned}
S_{1,0}-S_{0,0}&=71.0-15.6=55.4 \quad\text{(training trajectory)},\\
S_{1,1}-S_{1,0}&=86.7-71.0=15.7 \quad\text{(answer rule)}.
\end{aligned}
\]
Both differences are in percentage points. Did training also increase the benefit of voting? That interaction requires the missing score \(S_{0,1}\) for consensus at the starting checkpoint under the same protocol. A compute comparison also needs generated lengths and selection costs. Neither measured contrast by itself isolates the effect of one training design choice.

### Transfer the calculation to a later release {#transfer-the-calculation-to-a-later-release}

For V4-Pro, the April 2026 preview reports \((P_{\mathrm{total}},P_{\mathrm{active}})=(1600,49)\) billion and describes changes for long-context inference. Its activated fraction is about \(49/1600=3.06\%\). The smaller fraction accompanies a larger active count than V3’s 37 billion. To compare long-context efficiency, ask for matched prompt lengths, cache precision, batch sizes, and measured latency or memory. <a href="#source-v4" aria-label="Source 4">[4]</a>

### Which problems survive rejection sampling? {#accepted-prompt-mix}

Filtering teacher solutions changes the distribution of prompts as well as the quality of the answers. Let a candidate prompt \(X=x\) be proposed with probability \(w_x\), and let \(a_x=P(\text{accept}\mid X=x)\) for one sampled solution. If every prompt gets one attempt and all accepted solutions are pooled, a random retained solution comes from \(x\) with probability
\[
P(X=x\mid\text{accept})=\frac{w_xa_x}{\sum_z w_z a_z}.
\]
For an equally weighted easy and hard type with acceptance rates \(0.9\) and \(0.1\), nine tenths of retained examples are easy. Training on that pool gives the easy type nine times the prompt weight of the hard type, before any token-length weighting.

Another collection design chooses a prompt first and retries until one solution is accepted. Provided each \(a_x>0\) and attempts are conditionally independent, retaining one example per assigned prompt preserves its original prompt distribution. The expected number of generations for that prompt becomes \(1/a_x\). These are illustrative collection designs. To attribute an effect to a particular R1 stage we would need its actual prompt selection, attempt budgets, and filtering records.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-accepted-cost" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-accepted-cost">Exercise 23.1.</a></strong> A teacher can generate 200 candidate solutions per hour and an exact verifier accepts each with probability \(0.25\). If acceptance falls to \(0.10\) on a harder prompt distribution, what happens to expected generation time per accepted solution?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Start with candidates per accepted solution for independent trials.

</details>

<details markdown="1">
<summary>Solution</summary>

For i.i.d. candidate acceptance with probability \(p>0\), let \(N\) count candidates up to and including the first acceptance. Then \(P(N>k)=(1-p)^k\) and

\[
\mathbb E[N]=\sum_{k=0}^{\infty}(1-p)^k=1/p.
\]

At 200 candidates per hour this gives \(4/200=0.02\) hours (1.2 minutes) at \(p=0.25\) and \(10/200=0.05\) hours (3 minutes) at \(p=0.10\). The ratio is \(2.5\) under fixed throughput.

If instead one first chooses a prompt with acceptance \(p_X\) and keeps sampling that same prompt until it passes, the expected number is \(\mathbb E[1/p_X]\) for positive rates. A mean rate of \(0.10\) across heterogeneous prompts alone does not determine that time. The experiment must specify whether each retry keeps or redraws the prompt.

</details>

</li>

<li id="exercise-v3-latent-cache" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-v3-latent-cache">Exercise 23.2.</a></strong> At 4,096 positions in a single sequence, compute the ideal two-byte KV payload for the main V3 decoder under the latent-cache convention above. Which measured claim would require timing on real hardware?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Multiply the per-position bytes by the sequence length and divide by \(2^{20}\) for MiB.

</details>

<details markdown="1">
<summary>Solution</summary>

Each position requires \(61(576)(2)=70{,}272\) bytes across the 61 main layers. At 4,096 positions this is \(287{,}834{,}112\) bytes, or \(274.5\) MiB. Doubling the number of such sequences doubles the payload. To claim a speedup from this compression one would need elapsed times under matched hardware, batch size, prompt length, output length and precision. Byte counts capture neither reconstruction cost nor the achieved memory bandwidth.

</details>

</li>

<li id="exercise-filtered-teacher" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-filtered-teacher">Exercise 23.3.</a></strong> A teacher is correct on 40% of attempts at one prompt. Its verifier accepts 90% of correct attempts and 10% of wrong ones. If accepted solutions become demonstration targets, what fraction of targets are wrong? What observation could estimate this fraction in practice?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Let \(C\) mean a correct answer and \(A\) mean acceptance. Compute \(P(A\cap C^c)\) and \(P(A\cap C)\) before using \(P(C^c\mid A)\).

</details>

<details markdown="1">
<summary>Solution</summary>

Per candidate the accepted-correct mass is \(0.4(0.9)=0.36\) and the accepted-wrong mass is \(0.6(0.1)=0.06\). Write \(C\) for correctness and \(A\) for acceptance. The total accepted mass is \(P(A)=0.36+0.06=0.42\). The fraction wrong among accepted answers is \(P(C^c\mid A)=0.06/0.42=1/7\). Training on retained outputs therefore exposes the student to some incorrect demonstrations even with high verifier sensitivity. To estimate their fraction, independently grade a random sample of retained solutions with a trustworthy answer key or expert review.

</details>

</li>

<li id="exercise-capped-teacher" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-capped-teacher">Exercise 23.4.</a></strong> Give each easy or hard prompt at most two attempts, stop on success, and retain at most one solution per prompt. For the equal mixture and rates above, compute the hard share among retained solutions and the mean number of calls per proposed prompt.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the probability of at least one acceptance within each prompt type before applying Bayes’ rule.

</details>

<details markdown="1">
<summary>Solution</summary>

The retention probabilities are \(1-0.1^2=0.99\) for easy prompts and \(1-0.9^2=0.19\) for hard ones. The hard share is \(0.19/(0.99+0.19)\simeq0.161\). The second call is made after a first failure, so mean calls are \([1+0.1+1+0.9]/2=1.5\). The cap increases hard-task representation relative to one attempt while still underrepresenting the original \(50\%\) share.

</details>

</li>

</ol>

<p class="tf-onward">Bring one real table and one alternative explanation to the final chapter. The projects turn them into a reproducible comparison. <a href="../research-and-reading/">Research directions and independent reading →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-v3"><a href="https://arxiv.org/html/2412.19437v2">DeepSeek-AI (2024), DeepSeek-V3 technical report, §§2–5 and Table 1</a></li>
<li id="source-r1"><a href="https://arxiv.org/html/2501.12948v1">DeepSeek-AI (2025), DeepSeek-R1 (original report), §§2.2–2.4, Figure 2 and Table 2</a></li>
<li id="source-grpo"><a href="https://arxiv.org/abs/2402.03300">Shao et al. (2024), DeepSeekMath, §4 on group-relative policy optimization</a></li>
<li id="source-v4"><a href="https://deepseek.com/en/news/v4-preview/">DeepSeek (April 2026), V4 preview, model sizes and long-context design</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
