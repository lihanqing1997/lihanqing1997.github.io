---
layout: note-detail
breadcrumb_child_label_en: "24. Research directions and independent reading"
breadcrumb_child_label_fr: "24. Directions de recherche et lecture autonome"
breadcrumb_child_label_zh: "24. 研究方向与独立阅读"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/reading-deepseek/"
note_template: unified-v1
note_kind: research
note_chapter: 24
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Read an unfamiliar model report independently, reconstruct a quantitative claim, and specify an experiment that would resolve the most important uncertainty.</p>

{::nomarkdown}
{% include transformers-study-links.html %}
{:/nomarkdown}

### Research map {#research-map}

Take a report's score \(S(M,a;P)\), where \(M\) is the checkpoint, \(a\) the answer procedure, and \(P\) the task distribution. A model comparison such as \(S(M_1,a;P)-S(M_0,a;P)\) holds \(a\) and \(P\) fixed. **Identify what changes in the comparison and what one observation in its denominator represents.** The Qwen and Gemini examples below show what you can recover from a table and which questions require another measurement.

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

### Research directions {#research-directions}

#### Allocation between training and inference {#allocation-between-training-and-inference}

Write \(C_{\mathrm{train}}\) for one-time training compute and \(C_{\mathrm{query}}\) for mean compute per request. The expected total for \(n\) requests is \(C_{\mathrm{total}}=C_{\mathrm{train}}+nC_{\mathrm{query}}\). Suppose a larger training run costs an extra \(\Delta C\) but reaches the same measured quality with \(s>0\) less compute per query. The break-even demand is \(n^*=\Delta C/s\). At \(\Delta C=10^6\) compute units and \(s=50\), this is 20,000 requests. The arithmetic is conditional on equal quality over the deployment distribution. Whether the equality survives a domain shift is an empirical research question. Pair the Chinchilla training analysis with OpenAI’s test-time curves. <a href="#source-scale" aria-label="Source 4">[4]</a> <a href="#source-o1" aria-label="Source 5">[5]</a>

#### Joint structure in a pruned model {#joint-structure-in-a-pruned-model}

Let \(S\) be a set of retained heads in a fixed network, \(L(S)\) its evaluation loss, and \(L_{\mathrm{full}}\) the loss with all heads. Given a head budget \(k\) and tolerance \(\delta\), define the acceptable family
\[
\mathcal A=\{S:|S|=k,\ L(S)\le L_{\mathrm{full}}+\delta\}.
\]
Assume \(\mathcal A\) is nonempty. A head \(j\) is *individually necessary* within this family if \(j\in\bigcap_{S\in\mathcal A}S\). A different constraint is \(\forall S\in\mathcal A,\ S\cap\{a,b\}\ne\varnothing\). The latter can hold while the former fails for both \(a\) and \(b\). The <a href="../causal-multi-head-attention/">two-head loss table</a> illustrates the distinction. **Marginal frequencies additionally require a specified distribution over subsets.** Calling them posterior probabilities would require a probabilistic model and prior. Head importance can also depend on whether weights are refitted after pruning. <a href="#source-prune" aria-label="Source 6">[6]</a>

For a small exact example let \(k=2\) and suppose the acceptable pairs are \(\{a,c\},\{b,c\},\{a,b\}\). The intersection of all three is empty, yet every acceptable set contains \(a\) or \(b\). Draw \(S\) uniformly from these three pairs. The marginal inclusion probabilities are \(P(a\in S)=P(b\in S)=2/3\). Yet \(P(a\notin S,\ b\notin S)=0\): every acceptable pair contains at least one of them. An independence approximation would give \((1-2/3)^2=1/9\) to that same joint event. This calculation separates a property of the acceptable family from a property of a chosen weighting of that family. For an empirical pruning study, specify a nonempty family, report the search coverage and distinguish observed subset frequencies from guarantees about every subset. <a href="../causal-multi-head-attention/#exercise-head-constraint">Exercise 7.3</a> gives the corresponding two-head calculation.

#### Evaluating multimodal systems {#evaluating-multimodal-systems}

For a chart image \(I\) and question text \(q\), write \(Y(I,q)=1\) if the model answers that particular instance correctly. A vision encoder and a language decoder can use clues from either input. How could we tell which supplied the decisive clue?

Hold \(q\) fixed and replace the chart \(I\) by a chart \(I'\) with a different correct answer. We can also hold \(I\) fixed and change \(q\). Score each version against its own gold answer. An aggregate mean of \(Y\) alone cannot tell us which of these changes the model followed. Compare the visual projection architecture with the Gemini evaluation below. <a href="#source-vision" aria-label="Source 7">[7]</a> <a href="#source-gemini" aria-label="Source 3">[3]</a>

Table 7 in §5.2.1 of the original Gemini report lists ChartQA test scores of 80.8% for Ultra and 74.1% for Pro. The two systems answer chart questions from pixels without a separate optical character recognition (OCR) tool to transcribe text. The evaluation is zero-shot, meaning the prompt supplies no worked example to imitate. For this shared protocol, \(S_{\mathrm{Ultra}}-S_{\mathrm{Pro}}=80.8-74.1=6.7\) percentage points. That aggregate does not tell us which individual questions required reading the chart. <a href="#source-gemini">[3]</a>

To design a paired check, make two charts with the same title, axes, labels and question, and change one bar enough to change the correct answer. Let \(C_{i0},C_{i1}\) be correctness on the two versions of chart \(i\). The statistic \(n^{-1}\sum_i C_{i0}C_{i1}\) counts the fraction of pairs answered correctly on both versions. A fixed answer to the question cannot solve both versions when their gold answers differ and the grading tolerances do not overlap. Comparing that statistic with an image-hidden control directly probes reliance on the image under these interventions.

### Reading this note alongside Stanford CME 295 {#stanford-reading}

Afshine Amidi and Shervine Amidi’s Autumn 2026 lectures supply a second route through the material. Pick a lecture for the question you are working on, then try the calculation in the last column before opening its solution. <a href="https://cme295.stanford.edu/syllabus/">Official syllabus, recordings and slides</a> · <a href="https://cme295.stanford.edu/cheatsheet/">Course reference sheet</a>

{::nomarkdown}
{% include_relative _table2.html %}
{:/nomarkdown}

#### Can two hidden positions be filled independently? {#masked-diffusion}

In a masked diffusion language model, a forward process hides tokens in a sequence and a learned reverse process fills them over successive steps. Contrast this with the left-to-right factorization in <a href="../conditional-language-models/">chapter 1</a>. Consider a corpus containing only \(AA\) and \(BB\), equally often. If both slots are masked, each slot on its own is marginally \(A\) with probability \(1/2\). Filling both independently from these correct marginals gives \(AB\) or \(BA\) half the time. If one slot is filled first and the model then uses the correct conditional law for the other, the second slot copies the first, recovering the corpus law.

This small example explains why a denoising model’s masking schedule and reverse sampler belong in a methods comparison. For the LLaDA formulation, trace how the mask rate enters the training objective and how the sampler chooses which predictions become visible on the next step. <a href="#source-diffusion">Nie et al., §§2.2–2.4</a>

### Self-study projects {#self-study-projects}

{::nomarkdown}
<ol class="note-projects">
<li id="project-report">
<p><strong>Brief a new release in one page.</strong> Use Table 5 of the Qwen3 technical report as a first attempt. Read the Qwen3-14B-Base and Qwen3-30B-A3B-Base columns. Record the total and per-token active parameter counts \((P_{\mathrm{total}},P_{\mathrm{active}})\) for each model. Copy the scores for MMLU (a multiple-choice knowledge benchmark across subjects) and MATH (competition mathematics problems), and compute the two score differences in percentage points. Predict whether the same ranking holds on both tasks before opening the worked reading. Then repeat the procedure on an unfamiliar release, recording its date, checkpoint, table number, protocol and one missing comparison. <a href="#source-qwen">[1]</a></p>
<details><summary>Suggested checks</summary><p>Qwen3-14B-Base is dense with about 14B total and 14B active parameters. The MoE entry has about 30B total and 3B active. Using the table's rounded counts, the second has \(30/14\simeq2.14\) times the stored parameter count but \(3/14\simeq0.214\) times the active count. On 5-shot MMLU the MoE score change is \(81.38-81.05=+0.33\) points. On 4-shot chain-of-thought MATH it is \(59.04-62.02=-2.98\) points. “Shot” here counts worked examples included in the evaluation prompt. <a href="#source-qwen">[1]</a></p>
<p>For a benchmark \(b\), let \(\Delta_b\) be its score difference, MoE minus dense. Here \(\Delta_{\mathrm{MMLU}}>0\) and \(\Delta_{\mathrm{MATH}}<0\). The two checkpoints thus change rank across these evaluations. To attribute that reversal to routing, look for a comparison matched on training data, budget, and other architecture choices. To claim faster serving, look for latency or throughput at matched loads. A paired uncertainty estimate would require results on the same individual questions.</p></details>
</li>
<li id="project-dictionary">
<p><strong>Separate learning from conditioning.</strong> Run the <a href="../from-prompt-to-probabilities/#lookup-lab">dictionary experiment</a>. For the initial weights \(\theta_0\) and trained weights \(\hat\theta\), record held-out accuracy and mean loss on the same queries. Then fix \(\hat\theta\), change only the value bound to the queried name, and record the new correct color's conditional probability. Identify the experimental unit in each comparison.</p>
<details><summary>Suggested checks</summary><p>The 16 held-out dictionaries each supply three queries, giving 48 labeled predictions. A fixed-seed reference run goes from \(2/48\) correct at mean loss \(3.0361\) nats to \(48/48\) at about \(0.000106\) nats after 500 updates. This first comparison varies the weights with the evaluation set fixed. Within a dictionary the three queries share the same assignments, so treating all 48 as independent new dictionaries would overstate the number of independent units.</p>
<p>Keep the trained weights \(\hat\theta\), the query <em>wug?</em>, and the other two bindings (dax red, zep blue) fixed. Let \(x_{\mathrm{green}}\) and \(x_{\mathrm{gold}}\) differ only in the value bound to wug. The reference run gives
\[
p_{\hat\theta}(\mathrm{green}\mid x_{\mathrm{green}})\simeq0.99974,\qquad
p_{\hat\theta}(\mathrm{gold}\mid x_{\mathrm{gold}})\simeq0.99989.
\]
The model follows the changed binding at fixed weights. The held-out experiment tests new assignments within this vocabulary. Testing an unseen key or another tokenizer would require a different experiment.</p></details>
</li>
<li id="project-interaction">
<p><strong>Design a four-cell comparison.</strong> Choose two checkpoints and two ways of submitting one answer, such as one draw and majority voting. Specify task sampling, stopping, the answer extractor, tie rule, tool permissions, output-token accounting and grader. For each question \(i\), save its four cell scores \(C_{i,m,a}\), one for each checkpoint \(m\in\{0,1\}\) and answer procedure \(a\in\{0,1\}\). From the rounded OpenAI AIME table, calculate the interaction you would estimate from those item-level outcomes.</p>
<details><summary>Suggested checks</summary><p>Put the newer checkpoint at \(m=1\) and consensus at \(a=1\). On question \(i\), switching to consensus changes the score for checkpoint \(m\) by \(G_{im}=C_{i,m,1}-C_{i,m,0}\). The interaction for that question is \(D_i=G_{i1}-G_{i0}\). The published gains are \(83.3-74.4=8.9\) percentage points for the newer checkpoint and \(56.7-44.6=12.1\) for the older one. Their difference is \(8.9-12.1=-3.2\) points. A paired standard error for randomly sampled independent questions requires the variance of \(D_i\). Four marginal means do not determine it. If your tasks contain variants of a single underlying question, sample or resample those variants as a family. <a href="../reading-openai/#matched-o1">Worked reading of the original table</a>.</p></details>
</li>
<li id="project-transfer">
<p><strong>Read an architecture claim and a training claim side by side.</strong> Use V3 Table 1 and R1-Zero Table 2 from <a href="../reading-deepseek/">chapter 23</a>. Reconstruct one resource total and one change in answer accuracy. For each, name a plausible sentence that would go beyond what the two reported numbers identify, and specify a measurement that could support it.</p>
<details><summary>Suggested checks</summary><p>V3's three stages give \(H_{\mathrm{V3}}=2.788\times10^6\) H800 GPU-hours for its official training run. An estimate for R1 would also need R1-specific training and data-generation measurements.</p>
<p>On AIME, the final R1-Zero checkpoint scores \(71.0\%\) with a single draw and \(86.7\%\) with a 64-draw vote. The gain is \(86.7-71.0=15.7\) percentage points. To compare cost per correct answer, use a common request distribution. For procedure \(a\), divide its mean cost per request by \(P(\mathrm{correct}\mid a)\), assuming this probability is positive. The benchmark gives accuracy for the two procedures. Their generation and selection costs must also be measured.</p></details>
</li>
<li id="project-compute-reproduction"><p><strong>Reproduce a systems claim from operation counts to measured time.</strong> Use <a href="../labs/#cache">lab 5</a> to compute the last row three ways at prefix lengths 4, 8, and 16. Write down how many scores each path evaluates. Predict how a one-query decode and a full prompt pass will differ, then compare against a timed implementation of your choice on the same device.</p><details><summary>Suggested checks</summary><p>At prefix length \(t\), a full causal rerun evaluates \(t(t+1)/2\) allowed query–key pairs. Summing from \(t=1\) through \(T\) gives \(T(T+1)(T+2)/6\) pairs. Cached incremental calls use \(T(T+1)/2\). At \(T=16\) the counts are \(816\) and \(136\). Match dtype, model, hardware, context, warm-up, batching, and which outputs you time. Establish numerical agreement before reporting speed. The Python demonstration exposes the sums and counts. Its wall time cannot estimate a GPU kernel’s speedup.</p></details></li>
</ol>
{:/nomarkdown}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-qwen"><a href="https://arxiv.org/html/2505.09388#S3.T5">Qwen Team (2025), Qwen3 technical report, §3.3, Table 5</a></li>
<li id="source-cards"><a href="https://www.anthropic.com/system-cards">Anthropic, model system cards, including Fable 5.2 and Mythos 5.2 (November 2026)</a></li>
<li id="source-gemini"><a href="https://arxiv.org/abs/2312.11805">Gemini Team (2023), Gemini technical report, §5.2.1, Table 7, ChartQA (test)</a></li>
<li id="source-scale"><a href="https://arxiv.org/abs/2203.15556">Hoffmann et al. (2022), “Training compute-optimal large language models,” §3</a></li>
<li id="source-o1"><a href="https://openai.com/index/learning-to-reason-with-llms/">OpenAI (September 2024), “Learning to reason with LLMs,” Evals</a></li>
<li id="source-prune"><a href="https://arxiv.org/abs/1905.09418">Voita et al. (2019), experiments on attention-head specialization and pruning</a></li>
<li id="source-vision"><a href="https://arxiv.org/abs/2304.08485">Liu et al. (2023), visual instruction tuning, §4 on the projection into language-model inputs</a></li>
<li id="source-stanford"><a href="https://cs336.stanford.edu/">Stanford CS336, Language Modeling from Scratch, assignments on training, systems and evaluation</a></li>
<li id="source-diffusion"><a href="https://arxiv.org/abs/2502.09992">Nie et al. (2025), Large Language Diffusion Models, §2 on masking, training and sampling</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture8.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 8 on discrete and masked diffusion</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
