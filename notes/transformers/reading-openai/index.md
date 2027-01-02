---
layout: note-detail
breadcrumb_child_label_en: "21. Reading OpenAI’s reasoning evaluations"
breadcrumb_child_label_fr: "21. Lire les évaluations du raisonnement d’OpenAI"
breadcrumb_child_label_zh: "21. 解读 OpenAI 的推理评测"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/benchmark-estimands/"
note_next_url: "/notes/transformers/reading-anthropic/"
note_template: unified-v1
note_kind: chapter
note_chapter: 21
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Read an OpenAI results table, reconstruct two matched comparisons, and distinguish evidence about inference from evidence about training.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="evaluate" lab_label="Lab 6 · Paired evaluation" %}
{:/nomarkdown}

A product such as ChatGPT can expose several models. Let \(m\) identify a *checkpoint* (a saved set of model weights), \(a\) an answer procedure, and \(S_{m,a}\) its reported benchmark score. **An evaluation measures a checkpoint \(m\) under a particular procedure \(a\).**

To compare two checkpoints, hold \(a\) fixed and read down one column. To compare two procedures, hold \(m\) fixed and read across one row. The AIME table below comes from Appendix A of OpenAI's first o1 report. <a href="#source-o1">[1]</a>

### Identify the unit in the denominator {#identify-the-unit-in-the-denominator}

OpenAI's September 2024 o1 report gives three rounded scores on the 2024 American Invitational Mathematics Examination (AIME). For one sampled answer (\(k=1\)), it reports 74%. Selecting the most frequent answer from \(k=64\) gives 83%. Having a learned scorer rank \(k=1000\) candidates gives 93%.

Each procedure submits one answer. For \(k=64\), the agreed-on answer can be wrong even if a minority of the 64 answers are correct. The table uses the report's more precise scores for the first two procedures. <a href="#source-o1" aria-label="Source 1">[1]</a>

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

Entries are transcribed from the report’s evaluation table. The reported percentages average over evaluations, so multiplying by 15 need not return an integer number of solved problems on one run. <a href="#source-o1" aria-label="Source 1">[1]</a>

### What do pass@1 and consensus count? {#pass-one-and-consensus}

For one problem let the correct answer be \(y=9\) and the five sampled answers be \((7,7,7,9,9)\). Their correctness indicators are \((C_1,\ldots,C_5)=(0,0,0,1,1)\). A uniformly selected draw succeeds with probability \(\sum_j C_j/5=2/5\). Consensus returns the most frequent answer, 7, and scores zero. Oracle coverage is \(\max_j C_j=1\) because 9 appeared at least once.

For a suite of \(n\) equally weighted problems, with \(r\) sampled answers \(\hat y_{ij}\) per problem and gold answer \(y_i\), the single-sample accuracy can be estimated by

\[
\widehat S_1=\frac1n\sum_{i=1}^n\frac1r\sum_{j=1}^r\mathbf1\{\hat y_{ij}=y_i\}.
\]

Using \(r\) samples to estimate this mean leaves the target a one-draw success probability. For consensus, first choose the modal answer \(\tilde y_i=\operatorname{mode}_j(\hat y_{ij})\) using the specified tie rule, *then* score it. The consensus score is \(\widehat S_{\mathrm{cons}}=n^{-1}\sum_i\mathbf 1\{\tilde y_i=y_i\}\). Appendix A calls the two AIME columns pass@1 and cons@64. Work out which comparisons keep that column fixed before reading example 21.1's interpretation. <a href="#source-o1">[1]</a>

\begin{example}[[Worked example 21.1 (A two-by-two comparison).](#matched-o1){: .note-permalink}]
Label the rows \(m=0\) (o1-preview), \(m=1\) (o1), and the columns \(a=0\) (one sample), \(a=1\) (64-sample consensus). Express \(S_{m,a}\) as a percentage. Changing checkpoints within each column gives
\[
S_{1,0}-S_{0,0}=74.4-44.6=29.8,\qquad
S_{1,1}-S_{0,1}=83.3-56.7=26.6.
\]
Now change the procedure within each row. Its gain is \(\Delta_m=S_{m,1}-S_{m,0}\), in percentage points:
\[
\Delta_0=56.7-44.6=12.1,\qquad \Delta_1=83.3-74.4=8.9,\qquad \Delta_1-\Delta_0=-3.2.
\]
**For these reported settings the absolute consensus gain is smaller for o1.** To quantify uncertainty in this interaction we would need joint results on the same problems. To compare compute efficiency we would also need resource measurements such as generated token counts.
\end{example}
{: #matched-o1 data-result-number="21.1"}

### Why attribution requires another experiment {#why-attribution-requires-another-experiment}

The report associates increased RL training compute and increased test-time compute with stronger results. The model-label contrast above changes the entire checkpoint. Assigning its 29.8 points to a particular reward, architecture, or data change would require a controlled intervention or an ablation. Similarly, “one sample” fixes the number of sampled solutions while permitting different reasoning lengths. For a compute-matched comparison, measure \(S_m(B)\) for both models at common budgets \(B\), including the cost of any selector. <a href="#source-o1" aria-label="Source 1">[1]</a>

### A second report with a different grading rule {#a-second-report-with-a-different-grading-rule}

The November 2026 GPT-6.2 system card describes constructed conversations paired with requirements and rubrics in its Targeted Cases evaluation. Here the score concerns compliance with a specified behavioral requirement, whereas AIME has an exact mathematical answer. For a test conversation \(X\) and a generated answer \(Y\), let \(g(X,Y)\) be the rubric's score. Its average estimates \(\mathbb E[g(X,Y)]\) under the evaluation's sampling scheme. Changing the rubric changes \(g\) and can alter an older checkpoint’s measured score while its weights stay fixed. The card specifies which version of the Model Spec its graders use. Read that version alongside the comparison. <a href="#source-newopen" aria-label="Source 2">[2]</a>

Section 4.1.1.1 tests two behaviors. A compliance case asks whether an answer satisfies a particular written requirement. A steerability case asks whether an allowed instruction successfully overrides a default behavior. Let \(w\) be the fraction of steerability cases in a target evaluation, with the remainder compliance cases. For GPT-6.2 Astra versus GPT-6 Astra, compliance changes from 90.2% to 87.8% and steerability from 54.9% to 66.9%. Holding the weights within each category fixed, the change in percentage points is

\[
\Delta(w)=(1-w)(87.8-90.2)+w(66.9-54.9)=-2.4+14.4w.
\]

The sign reverses at \(w=1/6\) using the rounded scores. A claim that one checkpoint did better on this pair of behaviors therefore needs a weighting rule. The source distinguishes cases from generated responses: there were 738 compliance cases with two responses each and 87 steerability cases with ten responses each, evaluated without external tools. Exercise 21.3 uses these denominators. <a href="#source-newopen">[2]</a>

### What can we infer from two published percentages alone? {#unknown-pairing}

Suppose an illustrative report gives \(60\%\) and \(70\%\) accuracy for two systems on the same 100 questions, with one binary verdict per system per question. These are invented numbers for an exercise in reading reports. The ten-point difference is determined. How many previously correct answers did the newer system lose?

Let \(h\) count questions both answered correctly. Then the numbers of gains, losses, and joint failures are \(70-h,\ 60-h,\ h-30\). Nonnegativity forces \(30\le h\le60\). At \(h=60\), the newer system gains ten and loses none. At \(h=30\), it gains forty and loses thirty. Both tables reproduce the same published accuracies. A change in mean accuracy can hide substantial turnover in which questions a system solves.

For question-level differences \(D_i\in\{-1,0,1\}\), \(D_i^2\) is one exactly at a disagreement. To estimate a paired standard error across independently sampled questions, we need their disagreement rate in addition to the means. The AIME scores above include sampling and selection procedures. Applying the binary-table argument there would first require specifying one paired observation per question.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-matched-model-claims" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-matched-model-claims">Exercise 21.1.</a></strong> Someone subtracts \(44.6\) from \(83.3\) and calls the result “the gain from the improved model.” Decompose the difference in two ways using the table.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The diagonal contrast is \(S_{1,1}-S_{0,0}\). Add and subtract the intermediate score \(S_{1,0}\), then try \(S_{0,1}\) instead. Which comparison is matched in each bracket?

</details>

<details markdown="1">
<summary>Solution</summary>

Moving from o1-preview/single to o1/consensus changes two factors. First hold the procedure at one sample, then change it on o1:

\[
83.3-44.6=(74.4-44.6)+(83.3-74.4)=29.8+8.9=38.7.
\]

Alternatively first change the procedure on o1-preview:

\[
83.3-44.6=(56.7-44.6)+(83.3-56.7)=12.1+26.6=38.7.
\]

All values are percentage points. The model contrast differs by \(29.8-26.6=3.2\) points between procedures. A table with both columns lets us see this interaction. It still omits the per-response lengths and the paired problem-level outcomes needed for compute and sampling-uncertainty comparisons.

</details>

</li>

<li id="exercise-consensus-oracle" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-consensus-oracle">Exercise 21.2.</a></strong> The o1 narrative reports about 83% with consensus over 64 answers and about 93% with a learned scorer over 1,000. What comparison would isolate the selector effect on these problems? Give a paired estimator for that comparison.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Specify one candidate set per problem; both selectors must receive exactly that set.

</details>

<details markdown="1">
<summary>Solution</summary>

Fix the checkpoint, task sample, generation settings and candidate count \(k\). Generate \(k\) candidates for each problem once. Let \(C_{i,R}\) and \(C_{i,V}\) indicate whether the reranker's and the vote's selected candidate is correct. Estimate the selector contrast by \(n^{-1}\sum_i(C_{i,R}-C_{i,V})\). Count generation and selection costs separately if efficiency is part of the question. The reported ten-point gap changes both selector and candidate count, so it supplies neither within-count contrast. Repeating this design at two \(k\) values would also expose a selector-by-budget interaction.

</details>

</li>

<li id="exercise-case-weighting" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-case-weighting">Exercise 21.3.</a></strong> In the system-card example, calculate the contrast once giving each case equal weight and once pooling all generated responses. Explain why the signs differ.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compliance contributes \(738\) cases or \(2\times738\) responses. Steerability contributes \(87\) cases or \(10\times87\) responses. Use the appropriate \(w\).

</details>

<details markdown="1">
<summary>Solution</summary>

Equal case weighting gives \(w=87/825\simeq0.1055\) and \(\Delta\simeq-2.4+14.4(0.1055)=-0.88\) points. Pooling responses gives \(w=870/(1476+870)\simeq0.3708\) and \(\Delta\simeq+2.94\) points. The ten draws per steerability case increase its weight under pooling. These are two reconstructions from rounded category scores. Neither procedure measures how often such cases occur in ordinary use without an external usage distribution.

</details>

</li>

<li id="exercise-range-of-paired-se" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-range-of-paired-se">Exercise 21.4.</a></strong> For these hypothetical 100 independent questions, what are the smallest and largest possible estimated standard errors of the mean improvement over the target population?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Let \(d\) be the fraction of disagreements. Express the sample variance of the paired differences using \(d\) and the known mean \(0.10\).

</details>

<details markdown="1">
<summary>Solution</summary>

The disagreement fraction ranges from \(10/100\) to \(70/100\). Since \(\sum_iD_i^2=100d\), the usual squared standard error is \((d-0.1^2)/99\). Its square root ranges from \(0.0302\) to \(0.0835\), or 3.02 to 8.35 percentage points. The sample mean is identical in both cases. For those 100 fixed observed verdict pairs, the descriptive ten-point gain itself is known.

</details>

</li>

</ol>

<p class="tf-onward">A numerical answer usually has an external key. An evaluator that judges two written responses introduces another source of variation. <a href="../reading-anthropic/">Reading Anthropic on feedback and agents →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-o1"><a href="https://openai.com/index/learning-to-reason-with-llms/">OpenAI (September 2024), “Learning to reason with LLMs,” Evals and Appendix A, AIME (2024)</a></li>
<li id="source-newopen"><a href="https://deploymentsafety.openai.com/gpt-6-2-astra-sol/targeted-cases">OpenAI (November 2026), GPT-6.2 system card, §4.1.1, Targeted Cases</a></li>
<li id="source-gpt4"><a href="https://arxiv.org/abs/2303.08774">OpenAI (2023), GPT-4 technical report, §2 on scope</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
