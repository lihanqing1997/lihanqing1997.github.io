---
layout: note-detail
breadcrumb_child_label_en: "17. Sampling, sequence probabilities, and speculative decoding"
breadcrumb_child_label_fr: "17. Échantillonnage, probabilités des séquences et décodage spéculatif"
breadcrumb_child_label_zh: "17. 采样、序列概率与推测解码"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/inference-time-reasoning/"
note_next_url: "/notes/transformers/serving-and-cache/"
note_template: unified-v1
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Transform a vector of logits into a sampling distribution and show why greedy decoding can miss the most probable sequence.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="cache" lab_label="Lab 5 · Caching" %}
{:/nomarkdown}

At a fixed prefix \(x_{1:t}\), the model gives each candidate \(v\) a logit \(z_v\) and a probability \(p_\theta(v\mid x_{1:t})\). A *decoding rule* takes those scores and selects the next token \(x_{t+1}\). The model is then evaluated on the longer prefix \(x_{1:t+1}\). How does a choice made at one position affect the chances of an entire sequence?

### Temperature acts on log odds {#temperature-acts-on-log-odds}

Keep the prefix fixed and denote the sampling probability at temperature \(\tau>0\) by \(p_\tau(v)\). Rescaling the logits gives \(p_\tau(v)=e^{z_v/\tau}/\sum_u e^{z_u/\tau}\). For two tokens \(v,u\),
\[
\log\frac{p_\tau(v)}{p_\tau(u)}=\frac{z_v-z_u}{\tau}.
\]
The ordering is unchanged for finite \(\tau>0\). **Lowering \(\tau\) increases the odds of the higher-logit token.** If the maximum is unique, its probability tends to one as \(\tau\downarrow0\). At \(\tau\to\infty\), all finite-logit tokens become equiprobable. An interface that calls greedy decoding “temperature zero” implements a limiting rule.

Let \(p(v)\) be the probabilities just before truncation. Order the candidates so that \(p(v_1)\ge p(v_2)\ge\cdots\), breaking ties by a fixed rule. For a threshold \(0<q\le1\), take \(k\) to be the first index with \(\sum_{j=1}^k p(v_j)\ge q\). The *nucleus* is the retained set \(N_q=\{v_1,\ldots,v_k\}\).

The retained mass is \(Z_q=\sum_{u\in N_q}p(u)\). The sampler draws token \(v\) with probability \(p(v)/Z_q\) if \(v\in N_q\), and zero otherwise. A token can disappear from the sampling distribution even though its model probability is positive.

\begin{example}[[Worked example 17.1 (Temperature followed by a cutoff).](#nucleus-sampling){: .note-permalink}]
Start with masses \((4,2,1)\), equivalently logits \((\log4,\log2,0)\). Temperature 1 gives probabilities \((4,2,1)/7\). At temperature \(1/2\), the new masses are \((16,4,1)\), so the first token has probability \(16/21\). For nucleus threshold \(0.9\), the smallest descending prefix with cumulative probability at least \(0.9\) contains the first two tokens. Renormalizing gives \((0.8,0.2,0)\). A top-\(k\) rule instead fixes the number of retained tokens. State the order of temperature and truncation when reporting a decoding procedure. <a href="#source-nucleus" aria-label="Source 1">[1]</a>
\end{example}
{: #nucleus-sampling data-result-number="17.1"}

### A local maximum can lead to a weaker continuation {#a-local-maximum-can-lead-to-a-weaker-continuation}

Suppose the first-token probabilities are \(P(A)=0.6\) and \(P(B)=0.4\). Greedy decoding takes \(A\). At the second position, however, the best conditional probability is \(\max_v P(v\mid A)=0.51\) after \(A\) and \(\max_v P(v\mid B)=0.95\) after \(B\). The best two-token paths have probabilities
\[
\max_v P(A,v)=0.6(0.51)=0.306,\qquad \max_v P(B,v)=0.4(0.95)=0.38.
\]
**The most probable first token can begin a less probable sequence.** Looking ahead one step reverses the preferred first choice in this example.

### Two draws from the miniature decoder {#temperature-on-a-path}

The <a href="../from-prompt-to-probabilities/#two-token-decoder">uniform-head decoder</a> uses the current token plus the prefix average. Starting from \(AB\), its \(B:A\) odds are \(2:1\). At temperature \(\tau=1/2\) the odds are squared to \(4:1\), hence the probability of drawing \(B\) becomes \(4/5\). If \(B\) is drawn, the prefix is now \(ABB\) and its final state is \((1/3,5/3)\). Its untempered \(B:A\) odds are \(2^{4/3}\); the same temperature squares them to \(2^{8/3}\). Therefore

\[
P_{\tau=1/2}(B,B\mid AB)=\frac45\,\frac{2^{8/3}}{1+2^{8/3}}.
\]

The second denominator belongs to the prefix \(ABB\). Had \(A\) been drawn first, that denominator would be evaluated at \(ABA\). This explains why applying temperature at every step generally differs from raising the probabilities of complete paths to a power and normalizing once.

### Stopping and reproducibility {#stopping-and-reproducibility}

Let \(T_E\) be the first position at which the end token \(E\) is drawn, with \(T_E=\infty\) if it is never drawn. With a cap of \(m\) generated tokens, the sampler stops after \(\min(T_E,m)\) draws. Thus the observed stopping position depends on both the model and the cap. Sampling temperature, stopping rules, chat template, checkpoint, and seed all affect a reproducibility claim. Holding sampling fixed across methods is especially important when a benchmark evaluates just one answer per prompt.

### Can a cheaper model propose the next token without biasing the draw? {#speculative-correction}

At a fixed prefix let \(p\) be the target next-token distribution and \(q\) the cheaper draft distribution on the same vocabulary. Draw \(v\sim q\). Accept it with probability \(\min(1,p_v/q_v)\) for \(q_v>0\). A proposed \(v\) is accepted with joint probability \(\min(p_v,q_v)\). The missing target mass at \(v\) is \((p_v-q_v)_+=\max(p_v-q_v,0)\).

\begin{proposition}[[Proposition 17.2 (One-token speculative correction).](#exact-draft-law){: .note-permalink}]
On a rejection, draw a replacement in proportion to \((p_v-q_v)_+\). The returned token then has law \(p\). The rejection probability equals the total variation distance \(\frac12\sum_v|p_v-q_v|\).
\end{proposition}
{: #exact-draft-law data-result-number="17.2"}

\begin{proof}
Put \(r=1-\sum_v\min(p_v,q_v)\). Both distributions sum to one, so \(r=\sum_v(p_v-q_v)_+=\frac12\sum_v|p_v-q_v|\). If \(r>0\), the output mass is \(\min(p_v,q_v)+r(p_v-q_v)_+/r=p_v\). If \(r=0\), every token is accepted and the distributions coincide.
\end{proof}
{: #proof-speculative-correction data-proof-status="proof"}

For \(p=(0.2,0.5,0.3)\) and \(q=(0.6,0.3,0.1)\), the accepted masses are \((0.2,0.3,0.1)\). Rejection occurs with probability \(0.4\). The correction splits equally between the last two tokens. Several draft tokens can be verified in a parallel target-model pass, discarding later proposals after the first rejection. Whether this saves time depends on acceptance, hardware, and the draft cost. <a href="#source-speculative">Leviathan et al., Algorithm 1</a>

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-temperature-from-odds" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-temperature-from-odds">Exercise 17.1.</a></strong> A binary model has baseline odds \(9:1\). Which temperature produces odds \(3:1\)? What happens if you then impose top-1 sampling?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Solve \(9^{1/\tau}=3\).

</details>

<details markdown="1">
<summary>Solution</summary>

For two positive masses the log odds divide by \(\tau\). To reduce odds 9 to 3, solve \(\log9/\tau=\log3\), giving \(\tau=2\). The resulting probabilities are \(3/(1+3)=3/4\) and \(1/4\). A top-1 rule retains only the first token and divides its old mass by the retained mass \(3/4\), yielding \((1,0)\). The first transformation changes the ratio of two positive probabilities. The second removes a candidate from the sampling support.

</details>

</li>

<li id="exercise-order-truncation" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-order-truncation">Exercise 17.2.</a></strong> Start from probabilities \((0.6,0.3,0.1)\). Compare nucleus threshold \(0.75\) followed by temperature \(1/2\) with temperature \(1/2\) followed by the same nucleus threshold.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Temperature \(1/2\) squares the masses. Check the cumulative probability of the first token after squaring and normalizing.

</details>

<details markdown="1">
<summary>Solution</summary>

Nucleus first retains the first two tokens since \(0.6<0.75\le0.9\). Their odds are \(2:1\), which become \(4:1\) after temperature, giving \((0.8,0.2,0)\). Temperature first instead gives masses \((0.36,0.09,0.01)\) with sum \(0.46\). The first probability is \(36/46\simeq0.783\), already above threshold. The nucleus is then a singleton and the sampling law is \((1,0,0)\).

</details>

</li>

<li id="exercise-end-marker" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-end-marker">Exercise 17.3.</a></strong> After each generated word a toy model emits an end marker with probability \(1/4\), independently of earlier stop decisions. Starting just after the first word, how likely is it to continue for at least three more words? What happens to that event if a controller caps the whole response at three words?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Let \(W\) be the total word count including the first word. The event is \(W\ge4\). How many consecutive decisions to continue are needed?

</details>

<details markdown="1">
<summary>Solution</summary>

Each continuation has conditional probability \(3/4\), so the likelihood of at least three more words is \((3/4)^3=27/64\). This event requires four total words including the initial word. A three-word cap makes its probability zero for the served output. Observed length frequencies therefore reflect both model stopping probabilities and the serving rule.

</details>

</li>

<li id="exercise-draft-support" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-draft-support">Exercise 17.4.</a></strong> Suppose \(p=(0.4,0.4,0.2)\) and \(q=(0.5,0.5,0)\). Can the corrected sampler return the third token? Explain exactly how often it does so. What would redrawing from \(q\) on a rejection do?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Account for the accepted mass and the residual mass at each of the three tokens.

</details>

<details markdown="1">
<summary>Solution</summary>

Each proposed token is accepted with probability \(0.4/0.5=0.8\), contributing \(0.4\) to each of the first two classes. All residual mass is on class 3, so every rejection returns class 3. Its probability is \(0.2\), exactly the target value. Drawing from \(q\) again can never return that class and therefore cannot implement \(p\).

</details>

</li>

</ol>

<p class="tf-onward">A fast sampler still needs target-model scores. How can the server compute them without rebuilding every old row? <a href="../serving-and-cache/">Prefill, KV caching, and efficient attention →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-nucleus"><a href="https://arxiv.org/abs/1904.09751">Holtzman et al. (2020), nucleus sampling</a></li>
<li id="source-gpt3"><a href="https://arxiv.org/abs/2005.14165">Brown et al. (2020), “Language models are few-shot learners,” §2</a></li>
<li id="source-speculative"><a href="https://arxiv.org/abs/2211.17192">Leviathan, Kalman and Matias (2023), speculative decoding, Algorithm 1 and Appendix A</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture5.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 5 on speculative decoding</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
