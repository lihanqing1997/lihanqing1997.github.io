---
layout: note-detail
breadcrumb_child_label_en: "7. Causal masking, multiple heads, and cross-attention"
breadcrumb_child_label_fr: "7. Masquage causal, têtes multiples et attention croisée"
breadcrumb_child_label_zh: "7. 因果掩码、多头注意力与交叉注意力"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/one-attention-head/"
note_next_url: "/notes/transformers/a-decoder-block/"
note_template: unified-v1
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Construct a causal attention matrix, combine multiple heads, and use a two-head intervention to measure redundancy.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="attention" lab_label="Lab 2 · Attention" %}
{:/nomarkdown}

### An information constraint encoded as a matrix {#an-information-constraint-encoded-as-a-matrix}

Here *causal* means that a prediction uses only the present and earlier positions in sequence order. During training the input array contains later tokens because several losses are computed at once. **The vector at position \(t\) predicts \(x_{t+1}\), so its computation may depend only on \(x_{1:t}\).** Chapter 2 used a binary permission \(C_{tj}=\mathbf 1\{j\le t\}\). Here we add a *score mask* \(M_{tj}\) to each score \(s_{tj}\) before softmax:
\[
M_{tj}=\begin{cases}0,& j\le t,\\-\infty,& j>t.\end{cases}
\]
For a forbidden position, \(e^{s_{tj}+M_{tj}}=0\). The denominator therefore sums only over allowed positions. Every row has at least its diagonal available.

\begin{example}[[Worked example 7.1 (Three prefix averages).](#triangular-mean){: .note-permalink}]
For three positions with all unmasked scores zero, the attention matrix and scalar output for \(v=(2,8,5)^\top\) are
\[
A=\begin{pmatrix}1&0&0\\1/2&1/2&0\\1/3&1/3&1/3\end{pmatrix},\qquad
Av=(2,5,5)^\top .
\]
If the last value changes from 5 to 50, the first two outputs stay fixed and the third becomes 20. This counterfactual is a direct test of an implementation’s causal mask.
\end{example}
{: #triangular-mean data-result-number="7.1"}

### Combining heads {#combining-heads}

For a fixed query \(t\), one head uses the same position weights \(a_{tj}\) in every output coordinate. What if one feature needs the prefix average and another should emphasize the current token?

Return to the prefix \(AB\) at \(t=2\). Give head 1 the uniform weights \(a^{(1)}_{2,:}=(1/2,1/2)\), and head 2 scores \((0,\log 3)\), so \(a^{(2)}_{2,:}=(1/4,3/4)\). Both heads use the same value rows \((1,0)\) and \((0,1)\). Their last-row outputs are \(o_1=(1/2,1/2)\) and \(o_2=(1/4,3/4)\), where the subscript now identifies the head. Concatenating \([o_1\mid o_2]\) gives four features. The output matrix \(W_O\) maps them back to the model width of two.

\begin{definition}[[Definition 7.2 (Multi-head self-attention).](#head-output){: .note-permalink}]
Head \(r\) has its own \(Q_r,K_r,V_r\) projected from \(X\). For \(H\) heads of value width \(d_v\), write
\[
O_r=\operatorname{softmax}_{\mathrm{row}}(Q_rK_r^\top/\sqrt{d_k}+M)V_r,\qquad
Y=[O_1|\cdots|O_H]W_O .
\]
Here \(O_r\in\mathbb R^{T\times d_v}\) and \(W_O\in\mathbb R^{Hd_v\times d}\). Split \(W_O\) into row blocks \(W_{O,r}\). Then \(Y=\sum_{r=1}^H O_rW_{O,r}\). This identity shows where a head can be removed experimentally: set its summand to zero. <a href="#source-attn" aria-label="Source 1">[1]</a>
\end{definition}
{: #head-output data-result-number="7.2"}

### When removing either head looks harmless {#when-removing-either-head-looks-harmless}

For a frozen model, a fixed test set, and all other heads kept, let \(L(S)\) denote the mean loss with the subset \(S\subseteq\{A,B\}\) retained. Suppose
\[
L(AB)=0.20,\quad L(A)=0.21,\quad L(B)=0.22,\quad L(\varnothing)=0.80 .
\]
Removing head \(A\) costs \(L(B)-L(AB)=0.02\) and removing \(B\) costs \(L(A)-L(AB)=0.01\). Removing both costs \(L(\varnothing)-L(AB)=0.60\). The excess over their additive prediction is \(0.60-0.02-0.01=0.57\). These are illustrative losses. **With an acceptable threshold \(L\le0.25\), every acceptable subset in this experiment retains at least one of the two heads.** Retraining after removal or varying the other heads defines a new experiment. For empirical head-pruning evidence, see Voita et al. <a href="#source-prune" aria-label="Source 2">[2]</a>

### Why the mask goes inside the softmax {#masking-before-normalizing}

On a three-position extension of the running decoder, all scores are zero. At position 2, normalizing all three masses gives \((1/3,1/3,1/3)\). Multiplying these weights by the causal mask afterward leaves \((1/3,1/3,0)\) with sum \(2/3\). To obtain a proper weighted mean we must renormalize the allowed entries:

\[
a_{tj}=\frac{\mathbf1\{j\le t\}\exp s_{tj}}{\sum_{i\le t}\exp s_{ti}}.
\]

So row 2 is \((1/2,1/2,0)\), exactly as for the two-token prefix. Masking before softmax is one way to implement this formula. In <a href="../a-decoder-block/#decoder-skip">the next chapter</a> we return to one head and carry its output back into the residual stream.

### Which words can a translator see? {#three-attention-patterns}

Suppose the complete English source is “the cat sleeps.” We want its French translation “le chat dort.” When predicting *chat*, the model may read *sleeps*, which is already in the supplied source. Reading *dort* would reveal part of the answer. The distinction is easiest to see by asking where each row gets its query and its keys.

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

For cross-attention, let \(H_y\) hold \(m\) target-prefix rows and \(H_x\) hold \(n\) encoded source rows. Form \(Q=H_y W_Q,\ K=H_xW_K,\ V=H_xW_V\). The score matrix \(QK^\top\) has shape \(m\times n\). For one target row, source masses \((1,3,1)\) and scalar values \((0,2,0)\) give output \((0+6+0)/5=1.2\). Each target row can read all three English tokens, including the last one. The French prefix was built causally before it supplied the query. Decoder-only translation can instead place the English sentence before the French answer in one causal sequence. <a href="#source-attn">Vaswani et al., §3.2.3</a> · <a href="#source-bert">Devlin et al., §3</a>

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-causal-induction" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-causal-induction">Exercise 7.1.</a></strong> Suppose every block uses a causal mask, each feed-forward layer and normalization applies separately at each position, and the initial row depends only on its own token and position. Prove by induction that the final row at position \(t\) is a function of \(x_{1:t}\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Let \(D_\ell(t)\) be the input positions that can influence row \(t\) after \(\ell\) blocks. Start with \(D_0(t)\), then ask which earlier rows position \(t\) may read.

</details>

<details markdown="1">
<summary>Solution</summary>

Fix weights and position labels. Let \(D_\ell(t)\) be the set of input positions whose tokens can influence row \(t\) at depth \(\ell\). The initial lookup gives \(D_0(t)\subseteq\{t\}\). Assume \(D_\ell(j)\subseteq\{1,\ldots,j\}\) for every \(j\). A query at \(t\) reads keys and values only from \(j\le t\). Its score normalization also sums only over those positions. Consequently

\[
D_{\ell+1}(t)\subseteq\bigcup_{j\le t}D_\ell(j)\subseteq\bigcup_{j\le t}\{1,\ldots,j\}=\{1,\ldots,t\}.
\]

Adding the old row, normalizing its features, and transforming it positionwise leave this inclusion valid. Induction gives it for every block. If a normalization used statistics across future positions, that last step would fail.

</details>

</li>

<li id="exercise-head-difference" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-head-difference">Exercise 7.2.</a></strong> For the two heads in this chapter, choose \(W_O\) so that the final two-dimensional row equals \(o_2-o_1\). Compute that row on \(AB\) and again on \(BB\) with both sets of weights held fixed.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The first two rows of \(W_O\) multiply head 1; the next two multiply head 2.

</details>

<details markdown="1">
<summary>Solution</summary>

Stack \(-I_2\) above \(I_2\) to form a \(4\times2\) matrix. The projected row on \(AB\) is \((1/4,3/4)-(1/2,1/2)=(-1/4,1/4)\). On \(BB\) every value is \((0,1)\), so both weighted means are \((0,1)\) and their difference is zero. The output projection may subtract information. Its final entries need not be probabilities.

</details>

</li>

<li id="exercise-head-constraint" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-head-constraint">Exercise 7.3.</a></strong> In the two-head loss table, assign uniform probability to the acceptable subsets at threshold \(0.25\). Compute each head's inclusion probability and the probability of retaining neither. What would independent draws with the same marginals predict?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

List all four subsets and retain only those below the threshold.

</details>

<details markdown="1">
<summary>Solution</summary>

The acceptable subsets are \(\{A\}\), \(\{B\}\) and \(\{A,B\}\). Each has probability \(1/3\) under the specified law. Hence \(P(A\text{ kept})=P(B\text{ kept})=2/3\), while \(P(\text{neither})=0\). Independence at those marginals would give \((1-2/3)^2=1/9\) to an unacceptable subset. The joint exclusion event exposes the constraint that either single-head inclusion probability misses. These frequencies depend on the chosen distribution over subsets.

</details>

</li>

<li id="exercise-rectangular-attention" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-rectangular-attention">Exercise 7.4.</a></strong> Take three real source tokens and two real target input positions. Count the permissible score entries for one head in encoder self-attention, target self-attention, and cross-attention. Which count changes if a fourth source token is appended?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Mark source–source, target–target and target–source pairs separately. Only one of the three grids is triangular.

</details>

<details markdown="1">
<summary>Solution</summary>

The counts are \(3^2=9,\ 1+2=3,\ 2\cdot3=6\). With four source tokens they become \(16,3,8\). A target query can read the new source token at either target position. The target–target dependency still uses the same two-position triangle.

</details>

</li>

</ol>

<p class="tf-onward">After a head chooses its inputs, the block must decide how much of its update to add to the current representation. <a href="../a-decoder-block/">Residual connections, normalization, and feed-forward layers →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-attn"><a href="https://arxiv.org/abs/1706.03762">Vaswani et al. (2017), “Attention is all you need,” §§3.1–3.5</a></li>
<li id="source-prune"><a href="https://arxiv.org/abs/1905.09418">Voita et al. (2019), experiments on attention-head specialization and pruning</a></li>
<li id="source-bert"><a href="https://arxiv.org/abs/1810.04805">Devlin et al. (2019), BERT, §3 on bidirectional masked-language modeling</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture2.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 2 on encoder and decoder model families</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
