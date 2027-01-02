---
layout: note-detail
breadcrumb_child_label_en: "2. Tokenization and shifted targets"
breadcrumb_child_label_fr: "2. Tokenisation et cibles décalées"
breadcrumb_child_label_zh: "2. 分词与错位预测目标"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/conditional-language-models/"
note_next_url: "/notes/transformers/learning-features/"
note_template: unified-v1
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Turn a string into token IDs and construct each target \(y_t=x_{t+1}\), its visible prefix, and its loss mask.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="pack" lab_label="Lab 1 · Packed targets" experiment="mask-explorer" experiment_label="Inspect the mask" %}
{:/nomarkdown}

### What does the model receive when you type a word? {#a-tokenizer-fixes-the-sample-space}

Suppose you type *lower*. A tokenizer breaks text into pieces called *tokens* and looks up each piece in a fixed vocabulary. Suppose its pieces for this word are <code>low</code> and <code>er</code>, with vocabulary IDs 7 and 9. The input sequence is then \((x_1,x_2)=(7,9)\). There are two positions because there are two pieces. The subscript in \(x_2=9\) tells us *where* we are in this text. The number 9 tells us *which piece* occurs there.

The *embedding matrix* \(W_{\mathrm{emb}}\) is a table with one row per vocabulary ID. Take two-dimensional rows \(W_{\mathrm{emb}}[7,:]=(0.3,-0.2)\) and \(W_{\mathrm{emb}}[9,:]=(0.8,0.1)\). The text *lower* supplies row 7 followed by row 9. If a different tokenizer assigns <code>er</code> the ID 7, the lookup returns the vector learned for <code>low</code>. This is why the tokenizer and the model must agree on the ID map.

Why split a word at all? A finite vocabulary can reuse <code>low</code> in *lower* and <code>er</code> in other words. If the whole word <code>the</code> has its own ID, encoding it takes one position. For *lower* in our vocabulary it takes two. Which pieces become vocabulary entries depends partly on their frequency in the training text.

Token count can change while the text is preserved. If \(\operatorname{enc}(s)\) is the list of IDs for a string \(s\), a lossless tokenizer satisfies \(\operatorname{dec}(\operatorname{enc}(s))=s\), including spaces.

\begin{definition}[[Definition 2.1 (A byte-pair merge).](#merge-rule){: .note-permalink}]
Start with elementary symbols. A learned ordered merge rule replaces adjacent occurrences of a particular pair \((a,b)\) with the symbol \(ab\). In basic byte-pair encoding (BPE), count each adjacent pair in the current segmentation. The next merge takes a pair with highest count \(n(a,b)\). At prediction time the learned rules and their ranks are fixed. Byte-level implementations start from bytes, often with additional pretokenization conventions. <a href="#source-bpe" aria-label="Source 1">[1]</a>
\end{definition}
{: #merge-rule data-result-number="2.1"}

Here is one way a merge rule can be learned. In a toy training corpus the word <code>low</code> occurs three times and <code>lot</code> twice. Count adjacent pairs inside each word, starting from single letters. The counts are \(n(l,o)=3+2=5\), \(n(o,w)=3\), and \(n(o,t)=2\). Merging the most common pair saves one token on each of five occurrences. After forming <code>lo</code>, the new candidate pairs are \((lo,w)\) with count 3 and \((lo,t)\) with count 2. The example below follows an already chosen list of rules, which is what happens when a trained tokenizer reads new text.

\begin{example}[[Worked example 2.2 (One word at two resolutions).](#toy-merges){: .note-permalink}]
Use characters as initial symbols and the ordered rules \((l,o)\mapsto lo\), \((lo,w)\mapsto low\), \((e,r)\mapsto er\). Then
\[
[l,o,w,e,r]\longrightarrow[lo,w,e,r]\longrightarrow[low,e,r]\longrightarrow[low,er].
\]
If \(\mathrm{id}(low)=7\), \(\mathrm{id}(er)=9\), the network receives the integers \([7,9]\). Their numerical magnitudes carry no linguistic meaning. Renaming all IDs by a permutation and permuting the corresponding embedding and output rows preserves the model.
\end{example}
{: #toy-merges data-result-number="2.2"}

### How does a document supply its own training answers? {#the-shift-that-creates-supervision}

Keep the document *lower*. Add a beginning token \(B\) and an end token \(E\), and number positions in this *marked* sequence: \(x_{1:4}=(B,7,9,E)\). At position \(t\), the model sees the prefix \(x_{1:t}\). The *target* is the next observed token \(y_t=x_{t+1}\).

Cover everything after \(B\). The first target is \(y_1=7\). Uncover 7 and the next target is \(y_2=9\). **The same document supplies both the prefix \(x_{1:t}\) used to make a prediction and the target \(y_t\) used to score it.**

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

Read the two columns downward. The input is \(x_{1:3}=(B,7,9)\) and the target is \(y_{1:3}=(7,9,E)\). This one-position offset is the *shift*. Each row contributes its own loss,
\[
\ell_t=-\log p_\theta(y_t\mid x_{1:t}).
\]
During training, row 2 receives the observed 7 even if the model's first guess was wrong. This is *teacher forcing*. During generation, the model's sampled token becomes part of the next prefix.

### How can the model compute all three predictions together? {#reading-a-causal-mask}

Token 9 plays two roles: \(y_2=9\) is the answer for row 2 and \(x_3=9\) is the input at row 3. How can we compute both rows together without showing row 2 its answer?

*Attention* lets row \(t\) read other input positions \(j\). The *causal mask* \(C_{tj}\) records permission: \(C_{tj}=1\) lets row \(t\) read \(x_j\), and \(C_{tj}=0\) blocks it. The columns below correspond to \((B,7,9)\).

\[
C_{tj}=\mathbf 1\{j\le t\},\qquad
C=\begin{pmatrix}1&0&0\\1&1&0\\1&1&1\end{pmatrix}.
\]

The second row is \((1,1,0)\). Its prediction is therefore \(p_\theta(\,\cdot\mid B,7)\). The training code reads the target 9 separately and scores the prediction by \(-\log p_\theta(9\mid B,7)\).

{::nomarkdown}
<details><summary>Check yourself: if we replace 9 by a different token, which prediction stays the same?</summary><p>Replace 9 by \(r\) while holding the parameters \(\theta\) fixed. Row 2 still sees \((B,7)\), so its prediction \(p_\theta(\cdot\mid B,7)\) stays fixed. Its loss now scores the new target: \(\ell_2=-\log p_\theta(r\mid B,7)\). At row 3 the <em>prefix</em> also changes, from \((B,7,9)\) to \((B,7,r)\), so the predicted distribution can change there.</p></details>
{:/nomarkdown}

### Which positions enter the average? {#which-positions-enter-the-average}

Train on two documents, *lower* and *low*. With our tokenizer their marked sequences are \((B,7,9,E)\) and \((B,7,E)\). A batch is a group of examples processed together. To put both examples in one rectangular array, fill the shorter row’s empty slot with a placeholder \(P\), called *padding*.

{::nomarkdown}
{% include_relative _table2.html %}
{:/nomarkdown}

For document \(i\) at position \(t\), let \(m_{it}\in\{0,1\}\) be the *loss mask* and \(y_{it}\) its target. In the shorter document, the observed ending has \(y_{22}=E\) and \(m_{22}=1\). The padding slot has \(y_{23}=P\) and \(m_{23}=0\). Average the loss only over the \(M=\sum_{i,t}m_{it}\) observed targets:

\[
\widehat L=-\frac{1}{M}\sum_{(i,t):\,m_{it}=1}\log p_\theta(y_{it}\mid x_{i,1:t}),
\qquad M=\sum_{i,t}m_{it}=3+2=5.
\]

**The loss mask \(m_{it}\) selects which predictions to grade. The attention mask \(C_{tj}\) determines which inputs row \(t\) can read.** Padding positions can also be blocked as attention inputs.

### What exactly crosses a document boundary? {#packed-documents}

Put two marked documents on one row, \((B,A,E,B,C,E)\), where \(B\) starts a document and \(E\) ends it. At the second \(B\), the next-token target is \(C\). A triangular attention mask alone lets that row read the preceding \(A\). A model can then learn a dependence on a document that will be absent when we present the second document on its own.

To reproduce two separate forward passes, give position \(t\) a document label \(d_t\). Allow a key at position \(j\) when \(j\le t\) and \(d_j=d_t\). Reset the position IDs to the same values as in the separate runs whenever the position encoding requires it. For the loss, keep the shifted prediction \(t\to t+1\) only when both positions belong to the same document. Writing \(C_{tj}=\mathbf1\{j\le t\}\mathbf1\{d_j=d_t\}\) gives a block-triangular mask. In the example the scored transitions are \(B\to A,\ A\to E,\ B\to C,\ C\to E\). Both endings count. The transition \(E\to B\) crosses a boundary.

These choices answer two different questions. The attention mask says which inputs reach a prediction. The loss mask says whether that prediction contributes a term to the objective. A deliberately continuous training stream defines a different objective. The equivalence above concerns independently presented documents.

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<script type="module" src="../study.js"></script>
{:/nomarkdown}

### How much probability did the model assign to the text? {#measuring-surprise}

Suppose a model assigns probabilities \(1/2\) and \(1/4\) to two successive observed tokens. By the chain rule their joint probability is \(p=(1/2)(1/4)=1/8\). Taking the negative base-two logarithm converts multiplication to addition. The first token contributes 1 bit of *surprisal*, the second contributes 2 bits, and the pair contributes \(S=-\log_2 p=3\) bits. A smaller assigned probability means more surprise.

Divide by the number \(T\) of scored tokens to get mean surprisal. Raising 2 to this mean gives *per-token perplexity*. Here \(\mathrm{PPL}=2^{3/2}=\sqrt{8}\). Its reciprocal \(1/\sqrt{8}\) is the geometric mean of the two assigned probabilities. If a model assigned probability \(1/k\) to every observed next token, its perplexity would be exactly \(k\).

A different tokenizer can give the same text a different \(T\). To compare scores per unit of original text, use its byte length \(N\), measured in the same encoding for both models. One byte is eight binary digits. An ASCII letter occupies one byte in UTF-8. The two summaries of the same total surprisal are

\[
\mathrm{PPL}=2^{S/T},\qquad \text{bits per byte}=S/N.
\]

In <a href="../learning-features/#decoder-readout-gradient">the two-token decoder calculation</a>, we will keep only two ordinary vocabulary entries. We will call ID 7 (\(\mathtt{low}\)) class \(A\) and ID 9 (\(\mathtt{er}\)) class \(B\), and ask for the next ordinary class after that pair. There \(B\) is a class label. The beginning marker used on this page is omitted from that reduced experiment. Conditioning on a two-choice vocabulary keeps every softmax small enough to compute by hand.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-perplexity-units" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-perplexity-units">Exercise 2.1.</a></strong> Two tokenizers encode the same eight-byte string in two and four tokens. Suppose each model assigns its encoded string probability \(1/16\) along its canonical tokenization, using the same boundary convention. Compute per-token perplexity and bits per byte.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Perplexity is \(\exp(-\log p/T)\). Bits per byte divides the base-two negative log probability by the byte length.

</details>

<details markdown="1">
<summary>Solution</summary>

Both models assign \(p=1/16\), so total surprisal is \(S=-\log_2 p=4\) bits in each case. The token counts differ, \(T_A=2\) and \(T_B=4\). Thus
\[
\mathrm{PPL}_A=2^{S/T_A}=2^{4/2}=4,\qquad
\mathrm{PPL}_B=2^{S/T_B}=2^{4/4}=2.
\]
The exponents are the mean surprisals, respectively 2 and 1 bits per token.

One possible allocation of conditional probabilities illustrates the result: \((1/4)^2=(1/2)^4=1/16\). The exercise fixes only the products, so the individual probabilities need not in fact be equal. The common byte denominator gives \(4/8=0.5\) bits per byte. A per-token comparison alone would suggest an advantage even though the two encoded sequences received identical likelihoods.

</details>

</li>

<li id="exercise-padding-by-hand" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-padding-by-hand">Exercise 2.2.</a></strong> Use \(A\) for <code>low</code>, \(D\) for <code>er</code>, \(B\) for the start and \(E\) for the end. In a batch containing \(\,(B,A,D,E)\,\) and \(\,(B,A,E)\,\), suppose every scored target has probability \(1/2\), except \(D\) after \((B,A)\), which has probability \(1/4\). Compute mean loss in bits. Why can the same prefix be scored against two different targets?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Count the three targets in the first document and the two in the second. Score the observed target at each position.

</details>

<details markdown="1">
<summary>Solution</summary>

The first row contributes \(1+2+1=4\) bits, the second \(1+1=2\) bits. The denominator is the number of scored targets, \(3+2=5\), hence the mean is \(6/5=1.2\) bits. Both documents share \((B,A)\), so they receive the same predicted distribution at that position. One observes \(D\) and the other observes \(E\). A distribution can assign \(1/4\) to \(D\) and \(1/2\) to \(E\) simultaneously. The empty padding slot contributes to neither sum.

</details>

</li>

<li id="exercise-packed-boundary" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-packed-boundary">Exercise 2.3.</a></strong> A training program packs \((B,A,E,\ B,D,E)\) and grades every adjacent pair under an ordinary causal mask. Which target would you remove, and which prediction would still be wrong as an independent-document experiment even after that removal?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Inspect the last token of the first document and the first input of the second separately.

</details>

<details markdown="1">
<summary>Solution</summary>

Shifting all six entries produces five targets \((A,E,B,D,E)\). Remove the third target, the second document's supplied start symbol. Four targets remain, matching two predictions per document when encoded separately. But at the second \(B\) the ordinary mask still permits access to the first three positions, so the network can calculate \(p(D\mid B,A,E,B)\) where the intended quantity is \(p(D\mid B)\). Block cross-document attention throughout the network and use the same within-document position convention as when processing each document alone. The two interventions control different arguments of the loss.

</details>

</li>

<li id="exercise-boundary-leak" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-boundary-leak">Exercise 2.4.</a></strong> A training set always packs an \(A\)-document immediately before a \(C\)-document. A model assigns \(P(C\mid B)=1/2\) in isolation and \(P(C\mid A,E,B)=0.9\) across the boundary. You drop the \(E\to B\) loss and leave triangular attention alone. By how much can the loss on \(C\) improve spuriously?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare the two conditionals at the second start token. Both protocols still score that token’s prediction.

</details>

<details markdown="1">
<summary>Solution</summary>

The target is \(C\) in each case. Seeing the earlier document lowers the loss on \(C\) from \(-\log(1/2)\) to \(-\log(0.9)\). The apparent gain is \(\log(0.9/0.5)=\log(1.8)\), about \(0.588\) nats. Dropping the boundary target removes the cost of predicting \(B\). It does nothing to the information available at \(B\) when predicting \(C\). Blocking earlier-document keys restores the isolated conditional for this example.

</details>

</li>

</ol>

<p class="tf-onward">With the inputs and targets aligned, we can follow one prediction error back to a weight. <a href="../learning-features/">Learned features and backpropagation →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-bpe"><a href="https://arxiv.org/abs/1508.07909">Sennrich, Haddow and Birch (2016), subword units and Algorithm 1</a></li>
<li id="source-gpt3"><a href="https://arxiv.org/abs/2005.14165">Brown et al. (2020), “Language models are few-shot learners,” §2</a></li>
<li id="source-stanford"><a href="https://cs336.stanford.edu/">Stanford CS336, Language Modeling from Scratch, assignments on training, systems and evaluation</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture1.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 1 on tokenization</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
