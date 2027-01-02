---
layout: note-detail
breadcrumb_child_label_en: "20. Benchmark estimands and paired uncertainty"
breadcrumb_child_label_fr: "20. Quantités cibles et incertitude des comparaisons appariées"
breadcrumb_child_label_zh: "20. 基准评测的目标量与配对不确定性"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/retrieval-and-tools/"
note_next_url: "/notes/transformers/reading-openai/"
note_template: unified-v1
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Define the target of a benchmark score, calculate pass@\(k\) for \(k\) sampled answers, and estimate uncertainty in a paired comparison.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="evaluate" lab_label="Lab 6 · Paired evaluation" %}
{:/nomarkdown}

A report says a system solved 70% of a benchmark. Let \(C_i=1\) if the system's *returned answer* to question \(i\) passes, and \(C_i=0\) otherwise. If it answered each of \(n\) questions once, its reported fraction could be \(\bar C=n^{-1}\sum_{i=1}^n C_i=0.70\).

Now suppose the model generates several candidates per question. Does \(C_i\) grade the answer a judge selected or count a success whenever any candidate passes? The *estimand* is the quantity we want the score to estimate. To define it we need both an answer procedure and a distribution over questions.

### Which random variables enter the score? {#which-random-variables-enter-the-score}

Let \(M\) denote the model, \(X\sim P\) a random task, and \(U\) the randomness in the answer procedure \(a\). Write \(C(M,X,U,a)\in\{0,1\}\) for judged correctness of the answer actually submitted. Its population mean \(\mu(M,a;P)\) is
\[
\mu(M,a;P)=\mathbb E_{X\sim P}\,\mathbb E_U[C(M,X,U,a)\mid X].
\]
Tools, prompts, time limits and grading rules are part of \(a\). A fixed published suite also has a finite-suite mean. Repeated generations on its questions estimate decoding variation. Inferring variation across *new questions* needs an assumption about how the suite represents the target population.

\begin{definition}[[Definition 20.1 (Estimating pass@\(k\) from sampled completions).](#pass-k){: .note-permalink}]
Fix a problem \(x\) and write \(p_x\) for the single-completion success probability. Generate \(n\ge k\) independent draws from this same law and count the successes \(c\). Among all size-\(k\) subsets, the fraction containing a success is
\[
\widehat{\mathrm{pass@}k}=1-\frac{\binom{n-c}{k}}{\binom nk},
\]
with a zero numerator if \(n-c<k\). Each subset of \(k\) independent draws has success probability \(1-(1-p_x)^k\). Taking expectations over subsets proves unbiasedness for that per-problem quantity. Average the estimates over problems. For \(n=5,c=2,k=2\), the estimate is \(1-3/10=0.7\). <a href="#source-pass" aria-label="Source 1">[1]</a>
\end{definition}
{: #pass-k data-result-number="20.1"}

### Count subsets before averaging over problems {#five-completions}

Label five sampled completions \(1,\dots,5\). Suppose 1 and 2 are correct and 3, 4, 5 are wrong. Among the ten unordered pairs, exactly \((3,4),(3,5),(4,5)\) fail together. Seven pairs contain a correct answer. This gives \(7/10\) without pretending to know the true \(p_x\). In contrast, inserting the empirical success rate \(2/5\) into \(1-(1-p_x)^2\) gives \(0.64\). That second calculation samples indices *with* replacement and allows one observed completion to be chosen twice.

For i.i.d. sampled completions each distinct pair has probability \(1-(1-p_x)^2\) of containing a success before the data are drawn. The expectation of their average is therefore that same quantity, even though pairs drawn from the same five observations overlap. **A per-problem pass@2 of \(0.7\) means that 70% of the pairs in this example contain a correct candidate.** Converting it into the accuracy of a returned answer requires a selection rule from <a href="../inference-time-reasoning/#candidate-versus-selection">chapter 16</a>.

### Comparing systems question by question {#comparing-systems-question-by-question}

On question \(i\), let \(C_{Ai},C_{Bi}\) be the correctness indicators for systems A and B. The paired difference \(D_i=C_{Ai}-C_{Bi}\) is \(+1\) for an A-only success, \(-1\) for a B-only success, and zero for agreement. Average within-question differences to get \(\bar D=n^{-1}\sum_i D_i\). If questions are independent draws from the target population, an estimated standard error is \(s_D/\sqrt n\), where \(s_D^2=\sum_i(D_i-\bar D)^2/(n-1)\). For correlated variants of a shared problem, resample problem families together. **If only aggregate scores are published, you generally cannot reconstruct \(s_D\) because you do not know the overlap of successes.**

\begin{example}[[Worked example 20.2 (Two gains with the same headline).](#discordant-pairs){: .note-permalink}]
On 100 questions, suppose 12 are solved by A alone and 7 by B alone. The other 81 agree. Then
\[
\bar D=(12-7)/100=0.05,\qquad
s_D^2=(19-100\cdot0.05^2)/99\simeq0.1894 .
\]
The standard error is approximately \(0.0435\), and an illustrative normal interval is \(0.05\pm0.085\). If 5 are solved by A alone and zero by B alone, the same five-point difference has a much smaller standard error, about \(0.0219\). For sparse discordance use an appropriate paired exact test or inspect the underlying item counts when making a claim.
\end{example}
{: #discordant-pairs data-result-number="20.2"}

### Four systems on the same question {#estimating-an-interaction}

The company chapters compare both model checkpoints and answer procedures. To prepare, let \(C_{i,m,a}\) be the score on question \(i\) for checkpoint \(m\in\{0,1\}\) and procedure \(a\in\{0,1\}\). Average repeated draws within the question and cell if they are available. In this four-cell design, use \(D_i\) for the within-question difference of differences:

\[
D_i=(C_{i,1,1}-C_{i,1,0})-(C_{i,0,1}-C_{i,0,0}).
\]

Here \(\bar D=n^{-1}\sum_i D_i\) estimates the change in the procedural gain when moving from checkpoint 0 to checkpoint 1. If questions are independent draws from a target population, \(s_D/\sqrt n\) gives an estimated standard error for this paired mean under independent question-level evaluations. With just four aggregate cell means we can compute \(\bar D\) for common question weights. We still need within-question outcomes or equivalent covariance information to compute \(s_D\). This is the distinction you will encounter in the <a href="../reading-openai/#matched-o1">OpenAI comparison</a>.

### Should the next dollar buy another question or another answer? {#allocate-evaluation}

A new evaluation question costs \(c_0\) units to prepare, and each generated answer costs \(c_1\). Suppose we care about average single-draw accuracy on a population of questions. Let \(p_X\) be the success probability on a sampled question, \(A=\operatorname{Var}(p_X)>0\), and \(B=\mathbb E[p_X(1-p_X)]>0\). With \(n\) independently sampled questions and \(r\) conditionally independent answers per question, the average has variance \((A+B/r)/n\). Sampling new questions reduces both terms. Extra answers on existing questions reduce the second.

With budget \(C\), write \(n=C/(c_0+c_1r)\) temporarily ignoring integer constraints. Multiplying the variance by \(C\) gives
\[
A c_0+B c_1+A c_1r+B c_0/r .
\]
The last two terms are minimized at \(r^*=\sqrt{Bc_0/(Ac_1)}\). The second derivative \(2Bc_0/r^3>0\) verifies a minimum. Require \(r\ge1\) and compare feasible integer allocations. When most variability is across problems, spending on repetitions has a small return. For an estimand defined on a fixed suite, the across-question term and the design question change.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-unmatched-budgets" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-unmatched-budgets">Exercise 20.1.</a></strong> A report compares A with a verifier selecting from 16 attempts and B with one attempt. Express the observed difference as the sum of a matched one-attempt model contrast and an inference-procedure contrast. Identify the missing measurement.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Add and subtract model A’s one-attempt score on the same tasks.

</details>

<details markdown="1">
<summary>Solution</summary>

Let \(a_1\) return one sampled response and \(a_{16}\) select among sixteen using the specified verifier. Hold task weights and grading fixed. Add zero as \(-S(A,a_1)+S(A,a_1)\):

\[
S(A,a_{16})-S(B,a_1)=[S(A,a_{16})-S(A,a_1)]+[S(A,a_1)-S(B,a_1)].
\]

The first bracket changes only the answer procedure on A; the second compares models at one attempt. The missing measurement is A with \(a_1\). The alternate decomposition through B at sixteen attempts requires \(S(B,a_{16})\). To estimate the interaction and ask whether the two models benefit equally, all four cells are needed.

</details>

</li>

<li id="exercise-paired-uncertainty" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-paired-uncertainty">Exercise 20.2.</a></strong> Two models each solve 70 of the same 100 questions. In one dataset they agree everywhere. In another they both solve 50, and each solves 20 that the other misses. Calculate the paired mean difference and its usual estimated standard error in each dataset.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

For \(D=C_A-C_B\), agreements have \(D=0\) and disagreements have \(D=\pm1\).

</details>

<details markdown="1">
<summary>Solution</summary>

The marginal scores give \(\bar D=0\) in both cases. In the first dataset every observed difference is zero, giving estimated standard error zero. In the second \(\sum_iD_i^2=40\), so \(s_D^2=40/99\) and \(\mathrm{SE}(\bar D)=\sqrt{40/(99\cdot100)}\simeq0.0636\). Identical aggregate scores can hide substantial disagreement. A zero sample estimate in the first dataset alone does not prove equality on new questions.

</details>

</li>

<li id="exercise-repeats-versus-tasks" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-repeats-versus-tasks">Exercise 20.3.</a></strong> A suite samples \(n\) independent questions and obtains \(r\) conditionally i.i.d. binary answers per question with success probability \(p_X\). Derive the variance of the grand mean when all questions use the same \(r\). Which part can more samples on the same questions reduce?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

For question \(i\), average its \(r\) draws to obtain \(\bar C_i\). In \(\operatorname{Var}(\bar C_i)\), which term measures variation of \(p_{X_i}\) across questions and which measures variation given \(X_i\)?

</details>

<details markdown="1">
<summary>Solution</summary>

For the question-specific average \(\bar C_i\), its conditional mean is \(p_{X_i}\) and its conditional variance is \(p_{X_i}(1-p_{X_i})/r\). Thus

\[
\operatorname{Var}(\bar C)=\frac{\operatorname{Var}(p_X)}{n}+\frac{\mathbb E[p_X(1-p_X)]}{nr}.
\]

As \(r\) increases only the second term shrinks. More questions reduce both under this sampling model. If the target is the fixed published suite rather than a population of new questions, condition on those questions; the between-question sampling term then has a different interpretation.

</details>

</li>

<li id="exercise-spending-the-budget" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-spending-the-budget">Exercise 20.4.</a></strong> Half of the target problems have \(p=0.2\) and half \(p=0.8\). A new question costs nine draws to prepare. With a budget of 1,300 draw-equivalents, compare one, four, and eleven answers per question as designs for estimating population single-draw accuracy.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Find the between-question variance and the average conditional variance. Count how many complete questions the budget buys at each repetition count.

</details>

<details markdown="1">
<summary>Solution</summary>

The mean is \(0.5\), \(A=0.09\), and \(B=0.16\). Taking \(c_0=9,c_1=1\) gives \(r^*=\sqrt{0.16(9)/0.09}=4\). The budgets allow \(130,100,65\) questions. The respective variances are \(0.25/130\simeq0.001923\), \(0.13/100=0.001300\), and \((0.09+0.16/11)/65\simeq0.001608\). Four answers have the smallest variance here. The calculation assumes representative tasks and independent attempts conditional on a task.

</details>

</li>

</ol>

<p class="tf-onward">The company reports publish some quantities in this design and omit others. Start by reconstructing exactly what an aggregate score identifies. <a href="../reading-openai/">Reading OpenAI’s reasoning evaluations →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-pass"><a href="https://arxiv.org/abs/2107.03374">Chen et al. (2021), evaluating language models trained on code, §2.1 and Appendix A</a></li>
<li id="source-o1"><a href="https://openai.com/index/learning-to-reason-with-llms/">OpenAI (September 2024), “Learning to reason with LLMs,” Evals</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture7.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 7 on evaluation design</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
