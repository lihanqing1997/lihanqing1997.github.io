---
layout: note-detail
breadcrumb_child_label_en: "6. One attention head, worked by hand"
breadcrumb_child_label_fr: "6. Une tête d’attention, calculée à la main"
breadcrumb_child_label_zh: "6. 手算一个注意力头"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/embeddings-and-position/"
note_next_url: "/notes/transformers/causal-multi-head-attention/"
note_template: unified-v1
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Compute an attention score \(s_{tj}\), its normalized weight \(a_{tj}\), and the head output \(o_t\). Predict how changing one score moves the output.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="attention" lab_label="Lab 2 · Attention" experiment="attention-mass" experiment_label="Move an attention weight" %}
{:/nomarkdown}

### Selecting information by content {#selecting-information-by-content}

Suppose the prefix contains a color for *dax* and a color for *wug*. Changing the question from “dax?” to “wug?” should change which color is retrieved. A fixed average cannot do that.

Let \(a_{tj}\) be the *attention weight* that the querying position \(t\) assigns to position \(j\), and \(v_j\) the *value vector* stored there. The head output \(o_t\) averages the accessible \(v_j\) using weights that depend on the question.

Let \(X\in\mathbb R^{T\times d}\) contain one row per token. For learned matrices \(W_Q,W_K\in\mathbb R^{d\times d_k}\) and \(W_V\in\mathbb R^{d\times d_v}\), set \(Q=XW_Q,\ K=XW_K,\ V_m=XW_V\). Read their rows as columns. The *query* \(q_t\) at position \(t\) says what to look for. At candidate position \(j\), the *key* \(k_j\) supplies the features to match, and the *value* \(v_j\) supplies the features to transmit. <a href="#source-attn" aria-label="Source 1">[1]</a>

\begin{definition}[[Definition 6.1 (Scaled dot-product attention at one position).](#scaled-attention){: .note-permalink}]
Let \(I_t\) be the nonempty set of positions visible from \(t\). Compute the match score \(s_{tj}\), normalize it to an attention weight \(a_{tj}\), and form the weighted output \(o_t\):
\[
s_{tj}=\frac{q_t^\top k_j}{\sqrt{d_k}},\qquad
a_{tj}=\frac{e^{s_{tj}}}{\sum_{i\in I_t} e^{s_{ti}}},\qquad
o_t=\sum_{j\in I_t}a_{tj}v_j .
\]
For each query, \(\sum_{j\in I_t}a_{tj}=1\): the weights form a probability distribution over *positions*. The output \(o_t\in\mathbb R^{d_v}\) is a feature vector. Later layers use it to predict a distribution over *vocabulary items*.

If the coordinate products of a query and key were independent with mean zero and variance one, the unscaled sum would have variance \(d_k\). Division by \(\sqrt{d_k}\) gives unit variance in that reference calculation.
\end{definition}
{: #scaled-attention data-result-number="6.1"}

### One head on the two-token prefix {#decoder-prefix-mean}

Use the two rows \(X=I_2\) from <a href="../embeddings-and-position/#decoder-embedding-rows">the \(AB\) lookup</a>. Choose \(W_Q=W_K=0\) and \(W_V=I_2\). These choices keep the numbers simple. The position-2 query has zero dot product with both keys, so the two allowed scores are \((0,0)\). Exponentiation produces masses \((1,1)\), and normalization gives attention weights \((1/2,1/2)\). Position 1 can read only itself. The complete output before the residual addition is

\[
O=\underbrace{\begin{pmatrix}1&0\\1/2&1/2\end{pmatrix}}_{\text{positions weighting positions}}
\underbrace{\begin{pmatrix}1&0\\0&1\end{pmatrix}}_{\text{value features}}
=\begin{pmatrix}1&0\\1/2&1/2\end{pmatrix}.
\]

With prefix \(BB\) both values equal \((0,1)\), so the last output becomes \((0,1)\) even though the weights are still \((1/2,1/2)\). We have built a context-sensitive feature using only an average. For lookup by name, the weights themselves must respond to the query. The next two examples first vary those weights and then construct the projections that implement a lookup.

### Three positions, every arithmetic step {#three-positions-every-arithmetic-step}

\begin{example}[[Worked example 6.2 (Following a query through one head).](#three-position-head){: .note-permalink}]
Take \(I_3=\{1,2,3\}\), \(d_k=d_v=2\), and \(q_3=(\sqrt2,0)^\top\). Suppose the projected rows are
\[
K=\begin{pmatrix}\log 2&0\\\log 3&1\\0&-1\end{pmatrix},\qquad
V_m=\begin{pmatrix}1&0\\0&2\\2&1\end{pmatrix}.
\]
Only the first key coordinate contributes. The scaled scores are \((\log 2,\log 3,0)\). Exponentiating gives \((2,3,1)\) and summing gives 6. Hence
\[
a_{3,:}=(1/3,1/2,1/6),\qquad
o_3=\tfrac13\binom10+\tfrac12\binom02+\tfrac16\binom21
=\binom{2/3}{7/6}.
\]
Position 2 receives weight \(a_{32}=1/2\). Its value is \(v_2=(0,2)^\top\), so its contribution is \(a_{32}v_2=(0,1)^\top\). Why does a position with half the weight contribute nothing to the first coordinate? **The attention weight \(a_{32}\) scales what the value vector \(v_2\) actually contains.**
\end{example}
{: #three-position-head data-result-number="6.2"}

<form id="attention-calculator" aria-label="One-head calculation">
<label for="attention-mass">Unnormalized weight of position 2, \(e^{s_{32}}\)</label>
<input id="attention-mass" type="range" min="1" max="8" step="0.5" value="3">
<output id="attention-mass-value" for="attention-mass">3</output>
<p aria-live="polite"><span id="attention-result">Attention weights (0.333, 0.500, 0.167). Output (0.667, 1.167).</span></p>
</form>

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

{::nomarkdown}
<details><summary>Where do the blue curves come from?</summary>
<p>Give the three values unnormalized masses \((2,br,r^2)\), with \(b,r>0\). Equivalently, the scores are \((\log 2,\log b+\log r,2\log r)\). The output is
\[
o_b(r)=\frac{2v_1+br\,v_2+r^2v_3}{2+br+r^2}.
\]
For each fixed \(b\), increasing \(r\) traces one blue curve from \(v_1\) toward \(v_3\). The dark blue curve uses \(b=3\). The slider fixes \(r=1\) and varies \(b\). Its initial output is the crossing of the dark blue and ochre lines.</p>
</details>
{:/nomarkdown}

{::nomarkdown}
<script src="../head-calculator.js" defer></script>
{:/nomarkdown}

### Constructing queries, keys, and values from actual rows {#constructing-queries-keys-and-values-from-actual-rows}

The previous example began after projection. Build the projections explicitly for a simplified dictionary. Give a token six coordinates in three pairs: a binding key (dax or wug), a binding value (red or blue), and the requested key. For “dax=red, wug=blue, wug?” write
\[
X=\begin{pmatrix}
1&0&1&0&0&0\\
0&1&0&1&0&0\\
0&0&0&0&0&1
\end{pmatrix}.
\]
Let \(I\) be the \(2\times2\) identity and \(0\) a \(2\times2\) zero matrix. A set of \(6\times2\) projections that implements a lookup is
\[
W_K=\begin{pmatrix}I\\0\\0\end{pmatrix},\qquad
W_V=\begin{pmatrix}0\\I\\0\end{pmatrix},\qquad
W_Q=\sqrt2\log4\begin{pmatrix}0\\0\\I\end{pmatrix}.
\]
At the last row \(q_3=\sqrt2\log4\,(0,1)^\top\). The keys are \((1,0)^\top,(0,1)^\top,0\), so the scaled scores are \((0,\log4,0)\). The values are \((1,0)^\top,(0,1)^\top,0\). Therefore
\[
a_{3,:}=(1,4,1)/6,\qquad o_3=(1/6,4/6)^\top .
\]
The blue component is larger because the query matches the *name* wug and reads its *value* blue. Change only the query to “dax?” and the output becomes \((4/6,1/6)^\top\). Restore the wug query and change its binding to “wug=red”: the weights stay \((1,4,1)/6\), but the output becomes \((5/6,0)^\top\). In a trained network these projections and features can be learned. This construction exhibits one solution whose arithmetic we can inspect.

### What a larger score actually changes {#what-a-larger-score-actually-changes}

Fix one query \(t\) and abbreviate \(s_i=s_{ti}\) and \(a_i=a_{ti}\). The normalizer is \(Z=\sum_{k\in I_t}e^{s_k}\). Doubling \(e^{s_j}\) adds \(e^{s_j}\) to \(Z\), so even the weights at other positions change when more than one position is visible. Hold the value vectors fixed. The quotient rule gives

\[
\frac{\partial(e^{s_i}/Z)}{\partial s_j}
=\frac{\mathbf1\{i=j\}e^{s_i} Z-e^{s_i}e^{s_j}}{Z^2}.
\]

The second term subtracts a share \(a_i a_j\) from every position. Those subtractions add up to \(a_j\), exactly the amount added by the first term at position \(j\). Thus the weight derivatives sum to zero as required by a probability distribution.

Hold all value vectors fixed and vary \(s_{tj}\) alone. Suppress the query index and differentiate the normalized weights:
\[
\frac{\partial a_i}{\partial s_j}=a_i(\mathbf1\{i=j\}-a_j),\qquad
\frac{\partial o}{\partial s_j}=\sum_i v_i a_i(\mathbf1\{i=j\}-a_j)=a_j(v_j-o).
\]
Thus raising the score moves the output toward \(v_j\). At the worked values, the derivative for score 2 is \((-1/3,5/12)^\top\). A larger score reduces the first coordinate while increasing the second. This is a partial derivative in score space. Changing a learned key or an input may affect several scores or values simultaneously.

### What makes a useful key more attractive on the next update? {#backward-through-attention}

Let a scalar loss send a gradient \(g=\nabla_o\ell\) to the output \(o=\sum_j a_jv_j\) of one query. Treat \(q,k_j,v_j\) as separate inputs for this derivative and sum only over allowed keys. If an upstream weight contributes to several of these inputs, its gradient adds the corresponding paths.

\begin{proposition}[[Proposition 6.3 (Gradient of one attention row).](#attention-backward){: .note-permalink}]
For \(s_j=q^\top k_j/\sqrt{d_k}\) and \(a=\operatorname{softmax}(s)\), put \(b_j=a_j g^\top(v_j-o)\). Then
\[
\nabla_{v_j}\ell=a_j g,\qquad \nabla_{k_j}\ell=b_j q/\sqrt{d_k},\qquad
\nabla_q\ell=\sum_j b_j k_j/\sqrt{d_k}.
\]
\end{proposition}
{: #attention-backward data-result-number="6.3"}

\begin{proof}
Holding the scores fixed, a change \(\mathrm dv_j\) contributes \(a_j\,\mathrm dv_j\) to \(o\). Holding the values fixed, the softmax derivative gives \(\partial o/\partial s_j=a_j(v_j-o)\), so the derivative of the loss with respect to \(s_j\) is \(b_j\). Finally \(\mathrm ds_j=(k_j^\top\mathrm dq+q^\top\mathrm dk_j)/\sqrt{d_k}\). Substitution in \(\mathrm d\ell=g^\top\mathrm do\) gives the three gradients.
\end{proof}
{: #proof-attention-backward data-proof-status="proof"}

For scalar values \(0,2\), equal weights and loss \(\ell=(o-2)^2/2\), the current output is \(o=1\) and \(g=-1\). The two score derivatives are \(+1/2,-1/2\). A descent step on the scores raises the second relative to the first. If both values were identical, the score derivatives would vanish. The value gradients could still change what each key carries.

### How large must a score be to retrieve one token? {#score-scale}

The factor \(1/\sqrt{d_k}\) has a statistical motivation. For this calculation alone, suppose the \(d_k\) pairs of query and key coordinates are independent across coordinates, with \(q_i,k_i\) independent, centered, and of unit variance within each pair. Then \(\mathbb E[q_i k_i]=0\) and \(\operatorname{Var}(q_i k_i)=1\). Summing gives \(\operatorname{Var}(q^\top k)=d_k\). Division by \(\sqrt{d_k}\) keeps the score variance at one as the width grows. Trained queries and keys need not obey this initialization model.

Now fix the scaled scores. Suppose exactly one useful key has score \(s\), and \(n\) distractors each have score zero. Its attention weight is
\[
a=\frac{e^s}{e^s+n},\qquad \log\frac{a}{1-a}=s-\log n .
\]
At \(s=\log 9\), one distractor leaves \(90\%\) of the mass on the useful key. Nine distractors leave only half. Doubling the distractor count costs \(\log 2\) in log odds, even though no key became a better match. In a lookup task with distinct correct and incorrect values, changing the number of distractors is a direct test of a learned score gap.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-double-position-two" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-double-position-two">Exercise 6.1.</a></strong> Double the unnormalized weight of position 2 from 3 to 6. Compute the new output before moving the slider.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The other masses remain 2 and 1. Recompute their common denominator.

</details>

<details markdown="1">
<summary>Solution</summary>

The masses are \((2,6,1)\) with sum 9. Multiply each value by its new weight before adding:

\[
o'=\tfrac29(1,0)^\top+\tfrac69(0,2)^\top+\tfrac19(2,1)^\top=(4/9,13/9)^\top.
\]

A geometric check uses the old total mass 6. Adding three units at \(v_2\) gives \(o'=(6o+3v_2)/9=(2/3)o+(1/3)v_2\). The point must lie one third of the way from the old point toward \(v_2\).

</details>

</li>

<li id="exercise-constant-values" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-constant-values">Exercise 6.2.</a></strong> Suppose \(v_1=v_2=v_3=v\). Can this head transmit a different output by changing the query alone?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the sum of the normalized weights.

</details>

<details markdown="1">
<summary>Solution</summary>

Write the output as \(o=\sum_j a_jv\). Factor out the common vector and use \(\sum_j a_j=1\) to obtain \(o=v\). For two different queries with weights \(a\) and \(a'\), their output difference is \(\sum_j(a'_j-a_j)v=(1-1)v=0\). The derivative formula checks this locally: \(a_j(v_j-o)=0\) for every score. Distinct attention maps can therefore transmit exactly the same vector.

</details>

</li>

<li id="exercise-key-perturbation" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-key-perturbation">Exercise 6.3.</a></strong> In example 6.2, increase the first coordinate of key 2 by \(\varepsilon\) and hold the query and all values fixed. Find \(\mathrm do_3/\mathrm d\varepsilon\) at zero. Would perturbing only the second key coordinate do the same?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

First find \(\mathrm ds_{32}/\mathrm d\varepsilon\). Then apply the chain rule to the head output \(o_3\) using \(\partial o_3/\partial s_{32}\).

</details>

<details markdown="1">
<summary>Solution</summary>

Here \(q_3=(\sqrt2,0)^\top\) and \(d_k=2\), so adding \((\varepsilon,0)^\top\) to \(k_2\) adds exactly \(\varepsilon\) to \(s_{32}\). At zero,

\[
\frac{\mathrm do_3}{\mathrm d\varepsilon}=a_{32}(v_2-o_3)=\tfrac12\big((0,2)^\top-(2/3,7/6)^\top\big)=(-1/3,5/12)^\top.
\]

A perturbation \((0,\varepsilon)^\top\) has zero dot product with this query. In that direction the score, all weights, and the output stay fixed for every \(\varepsilon\).

</details>

</li>

<li id="exercise-longer-prompt" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-longer-prompt">Exercise 6.4.</a></strong> A head must put at least \(90\%\) of its weight on a matching key. Each of 99 distractors has score zero. How large must the matching score be? What changes if every score, including the distractors’, is raised by 5?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

A weight of 90% gives odds of 9 to 1 against all distractors combined.

</details>

<details markdown="1">
<summary>Solution</summary>

The useful key needs \(e^s/99\ge9\), hence \(s\ge\log 891\simeq6.792\). Adding 5 to every score multiplies every mass by \(e^5\), which cancels on normalization. The required *gap* above the distractor score stays \(\log891\).

</details>

</li>

</ol>

<p class="tf-onward">Which keys can compete at all depends on the task. A translator and a next-token decoder see different evidence. <a href="../causal-multi-head-attention/">Causal masking, multiple heads, and cross-attention →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-attn"><a href="https://arxiv.org/abs/1706.03762">Vaswani et al. (2017), “Attention is all you need,” §§3.1–3.5</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture1.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 1 on scaled dot-product attention</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
