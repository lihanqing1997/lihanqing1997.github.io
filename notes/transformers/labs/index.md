---
layout: note-detail
breadcrumb_child_label_en: "Computational labs"
breadcrumb_child_label_fr: "Travaux pratiques"
breadcrumb_child_label_zh: "计算实验"
note_back_url: "/notes/transformers/"
note_template: unified-v1
note_kind: labs
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="../study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

<div class="tf-labs" markdown="1">

<p class="note-learning-goal"><strong>Six experiments in Python.</strong> Change one part of a small language model or its evaluation, predict what will move, and compare your calculation with the program’s output. All six experiments run locally with the Python 3.8+ standard library.</p>

<a download href="transformer_labs.py"><strong>Download transformer_labs.py</strong></a> · <a href="https://github.com/lihanqing1997/lihanqing1997.github.io/blob/master/notes/transformers/labs/transformer_labs.py">Read the source</a>

From the folder containing the download, run <code>python3 transformer_labs.py --help</code>. The first five experiments are deterministic. The sixth samples tasks and answers with a seed you can change.

{::nomarkdown}
<nav class="tf-links" aria-label="Experiments"><a href="#pack">1. Packing</a><a href="#attention">2. Attention</a><a href="#allocation">3. Scaling</a><a href="#preference">4. Preferences</a><a href="#cache">5. Caching</a><a href="#evaluate">6. Evaluation</a></nav>
{:/nomarkdown}

<section id="pack" markdown="1">

### 1. Can the model see the previous document?

Pack the independent documents \(B,A,E\) and \(B,C,E\) in one row. At a start token, the toy model gives \(C\) probability \(1/2\) in isolation and \(0.9\) if it can see an earlier \(A\). After either content token it gives the end marker probability \(0.8\). Before running, list the four genuine predictions. Which command changes a prefix, and which adds a fifth target? <a href="../tokenization-and-targets/#packed-documents">Packing two documents</a>

{::nomarkdown}
<pre><code>python3 transformer_labs.py pack
python3 transformer_labs.py pack --allow-cross-context
python3 transformer_labs.py pack --score-boundary</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Compare with the calculation</summary>

With independent contexts the four observed probabilities are \((0.5,0.8,0.5,0.8)\). Their mean negative log is \(0.458145\) nats. Letting the second start read the first document changes only the third number to \(0.9\) and lowers the mean to \(0.311199\). Scoring the boundary alone adds \(P(B\mid E)=0.25\) and divides by five, giving \(0.643775\). For a fourth run enable both switches and locate each change by row number.

</details>

</section>

<section id="attention" markdown="1">

### 2. Train a head, then lengthen its input

A query needs the value attached to one matching key. Assign that key a trainable score \(s\), give each of \(n\) distractors score zero, and let each position carry a distinct answer label. The probability of the correct label in this pointer model is \(a=e^s/(e^s+n)\). The loss \(-\log a\) has derivative \(a-1\). Predict the initial derivative at \(s=0,n=1\). What will happen if eight extra distractors appear after training? <a href="../one-attention-head/#score-scale">Attention mass and distractors</a>

{::nomarkdown}
<pre><code>python3 transformer_labs.py attention --steps 0
python3 transformer_labs.py attention
python3 transformer_labs.py attention --distractors 9 --test-distractors 1</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Compare with the calculation</summary>

The analytic derivative and a centered finite difference both give \(-0.5\). Twenty steps of size \(0.5\) give \(s=2.218998\). At the fitted weights the correct mass is \(0.901943\) for one distractor and \(0.505443\) for nine. Moving the matching key to the last position gives the same mass. Training with nine distractors instead produces a larger score gap at the same step count. To train \(Q,K,V\) and a separate vocabulary readout together, use the <a href="../from-prompt-to-probabilities/#train-lookup">browser dictionary decoder</a>.

</details>

</section>

<section id="allocation" markdown="1">

### 3. Spend the same compute twice

Use reference units for model size \(N\) and training tokens \(D\). Hold \(ND=K\) and suppose the fitted loss is \(1.2+N^{-\alpha}+D^{-\beta}\). At the default \(K=64,\ \alpha=\beta=1/3\), predict which of \((4,16),(8,8),(16,4)\) minimizes loss. How large is the difference? <a href="../scaling-laws/#flat-optimum">The shape of the optimum</a>

{::nomarkdown}
<pre><code>python3 transformer_labs.py allocation
python3 transformer_labs.py allocation --alpha 0.5
python3 transformer_labs.py allocation --budget 256</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Compare with the calculation</summary>

The symmetric optimum is \((8,8)\) at \(2.200000\) nats. Either neighbor gives \(2.226811\). Substituting \(D=K/N\) and setting the derivative with respect to \(\log N\) to zero gives \(N^*=[(\alpha/\beta)K^\beta]^{1/(\alpha+\beta)}\). With \(\alpha=0.5\) the optimum becomes approximately \((8.586,7.454)\). These are predictions of the chosen loss function. Testing whether it describes an actual model requires losses from independent training runs.

</details>

</section>

<section id="preference" markdown="1">

### 4. Fit a policy to disagreeing raters

Each comparison is between two answers to the same prompt. The fraction preferring the first is \(w\), the reference log odds are \(u_0\), and the fitted policy log odds are \(u\). Train by descending the observed comparison loss, with gradient \(\beta[\sigma(\beta(u-u_0))-w]\). Before running, predict which probability should equal the observed \(w\). <a href="../preference-learning/#conflicting-raters">Rater and policy probabilities</a>

{::nomarkdown}
<pre><code>python3 transformer_labs.py preference
python3 transformer_labs.py preference --reference 0.25 --preferred 0.75
python3 transformer_labs.py preference --preferred 1 --steps 1000</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Compare with the calculation</summary>

At the default \(w=0.7,\ \beta=2,\ u_0=0\), the policy selects the first answer with probability \(0.604356\). Substituting the fitted log odds back into the rater model yields \(0.700000\). The second run gives policy probability \(0.366025\) despite \(75\%\) rater preference. In the unanimous case, increasing the number of gradient steps keeps pushing the policy log odds upward. Compare the two finite-parameter optima with <a href="/notes/reinforcement-learning/dpo-and-grpo/">the RL note’s derivation of DPO and GRPO</a>.

</details>

</section>

<section id="cache" markdown="1">

### 5. Compute the same attention row three ways

Read scalars \(x_j\in\{-1,1\}\). One head uses \(q_t=sx_t,\ k_j=x_j,\ v_j=2+x_j\). Compare a full rerun of all prefix rows after each new token, appending keys and values and computing only the last row, and evaluating that last row in tiles. Predict which methods change the answer, the number of score pairs, or the largest exponential evaluated. <a href="../serving-and-cache/#online-softmax">Merging blocks of scores</a>

{::nomarkdown}
<pre><code>python3 transformer_labs.py cache
python3 transformer_labs.py cache --length 16 --tile 1 --scale 800</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Compare with the calculation</summary>

The fourth row is \(2.761594\) by all three paths at default settings. Full reruns evaluate \(1+3+6+10=20\) pairs and incremental evaluation needs \(1+2+3+4=10\). Tiling changes storage and reduction order. It evaluates the same pairs as the cached last row. Even at score \(800\), subtracting the running maximum keeps exponentials at most one. Compare the reported error with floating-point precision. The program counts work in a single head. Measuring GPU time and memory bandwidth requires running a kernel on the target hardware.

</details>

</section>

<section id="evaluate" markdown="1">

### 6. Evaluate generators and selection rules on the same questions

Sample equally likely hard and easy questions. On the two types, A succeeds with probabilities \((0.15,0.75)\) and B with \((0.25,0.85)\). Both answer the same questions. Their sampled answers are independent conditional on type. For this experiment each question has just two answer classes. Compare a first draw, oracle coverage, and majority voting. Vary the number of draws and the seed. <a href="../benchmark-estimands/">Benchmark estimands</a>

{::nomarkdown}
<pre><code>python3 transformer_labs.py evaluate --draws 1
python3 transformer_labs.py evaluate --draws 3 --seed 7
python3 transformer_labs.py evaluate --draws 3 --seed 8</code></pre>
{:/nomarkdown}

<details markdown="1">
<summary>Compare with the calculation</summary>

At one draw the three rules agree on every question. With three, B’s population oracle coverage is \([1-0.75^3+1-0.15^3]/2=0.787375\). Its population first-draw success is \(0.55\). At seed 7 with 200 questions the observed B scores are \(0.570,0.820,0.540\) in table order. The paired SE uses the sample standard deviation of per-question B–A differences divided by \(\sqrt{200}\). Try increasing the number of questions at a fixed draw count. The estimates approach their respective targets, including the distinction between finding and selecting a correct answer.

</details>

</section>

<p class="tf-onward">Use the same calculations to evaluate a published claim in the <a href="../research-and-reading/#self-study-projects">independent reading projects</a>.</p>

</div>

{% endcapture %}
{% include note-markdown.html %}
