---
layout: note-detail
breadcrumb_child_label_en: "9. From a prompt to its next-token probabilities"
breadcrumb_child_label_fr: "9. D’une invite aux probabilités du prochain jeton"
breadcrumb_child_label_zh: "9. 从提示到下一词元的概率"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/a-decoder-block/"
note_next_url: "/notes/transformers/pretraining-data/"
note_template: unified-v1
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Compute a complete toy next-token prediction and train a small causal decoder on new key–value assignments in your browser.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="attention" lab_label="Lab 2 · Attention" experiment="decoder-trace" experiment_label="Step through the decoder" %}
{:/nomarkdown}

### A complete forward pass {#a-complete-forward-pass}

For a prefix \(x_{1:T}\), let \(H^{(0)}\in\mathbb R^{T\times d}\) be its embedding rows. Each decoder block updates all \(T\) rows. After \(L\) blocks the last position supplies a hidden vector \(h_T\), and the readout gives logits \(z\) and probabilities \(p\):
\[
H^{(\ell+1)}=\operatorname{Block}_{\ell}(H^{(\ell)}),\quad
z=U^\top h_T+b,\quad p=\operatorname{softmax}(z).
\]
Here \(h_T\) is the final column vector at position \(T\), optionally after a final normalization, and \(U\in\mathbb R^{d\times V}\). During training, row \(t\) can score its own observed next token \(x_{t+1}\). During generation, draw \(x_{T+1}\sim p_\theta(\cdot\mid x_{1:T})\) and use the extended prefix \(x_{1:T+1}\) for the following prediction. An encoder–decoder model for translation instead lets its decoder attend to a separate encoded source. An encoder-only masked model such as BERT trains with a different visibility pattern. <a href="#source-attn" aria-label="Source 1">[1]</a> <a href="#source-bert" aria-label="Source 2">[2]</a>

\begin{example}[[Worked example 9.1 (From two input IDs to a probability).](#two-token-decoder){: .note-permalink}]
Let the two-token vocabulary be \((A,B)\), with embedding rows \(e_A=(1,0), e_B=(0,1)\). Take one unnormalized residual block with one head, \(W_Q=W_K=0,\ W_V=W_O=I\), a zero feed-forward branch, and no positional or final normalization. On the prefix \((A,B)\) the last row receives the mean \((1/2,1/2)\). Adding its residual gives \(h_2=(1/2,3/2)^\top\). For readout columns \(w_A=(\log 2,0)^\top,\ w_B=(0,\log 2)^\top\),
\[
e^{z_A}=2^{1/2},\quad e^{z_B}=2^{3/2},\quad
p(A\mid A,B)=1/3,\qquad p(B\mid A,B)=2/3.
\]
With prefix \((B,B)\), the last input token is unchanged but \(h_2=(0,2)^\top\) and \(p(B\mid B,B)=4/5\). The output head is the same regression in both calculations.
\end{example}
{: #two-token-decoder data-result-number="9.1"}

### Check a prediction and update one shared bias {#trace-decoder}

Read the computation in sequence. The inputs are two ordinary tokens \(x_1,x_2\in\{A,B\}\). Look up their embeddings \(e_{x_1},e_{x_2}\). The last row receives the attention output \(o=(e_{x_1}+e_{x_2})/2\), then adds its own embedding to give \(h=e_{x_2}+o\). Write \(h=(h^{[1]},h^{[2]})^\top\), where the bracketed indices are feature coordinates within this last position. The class probabilities are \(p_A,p_B\) and the observed target is \(y\). The readout and loss are

\[
z_A=h^{[1]}\log2,\quad z_B=h^{[2]}\log2+c_B,\quad
\ell=\log(e^{z_A}+e^{z_B})-z_y,\quad
\partial_{c_B}\ell=p_B-\mathbf1\{y=B\}.
\]

Start at \(c_B=0\) and prefix \(AB\). Predict what will happen if you replace the first token by \(B\). Then restore \(AB\), leave the target at \(B\), and apply one step of size \(0.3\). **Changing a token recomputes the state using the current bias. Taking a step changes the shared bias used on every subsequent prefix.**

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<script src="../decoder-trace.js" defer></script>
{:/nomarkdown}

{::nomarkdown}
<details id="decoder-embedding-update"><summary>Carry the same loss back to both embedding rows</summary>
<p>Return to \(AB\), target \(B\) and zero bias. Now freeze the readout and allow only the two input embeddings to move. The last state is \(h=\tfrac12 e_A+\tfrac32 e_B\) as a column. The factor \(3/2\) includes one full copy of the current token on the skip connection and half a copy through attention. With readout \(W_{\mathrm{out}}=(\log2)I_2\), the hidden-state gradient and the two input gradients are

\[
g_h=W_{\mathrm{out}}(p-u_B)=\tfrac{\log2}{3}(1,-1)^\top,\quad
g_{e_A}=\tfrac12 g_h,\quad g_{e_B}=\tfrac32 g_h.
\]

Update each input row by \(e_i'=e_i-\eta g_{e_i}\). Substituting both rows into the last state gives \(h'=h-\tfrac52\eta g_h\), since \((1/2)^2+(3/2)^2=5/2\). Its \(B:A\) log odds become

\[
z'_B-z'_A=\log2+\tfrac53\,\eta(\log2)^2.
\]

For positive \(\eta\) this increases the probability of the observed class. The identity here holds exactly because the chosen query and key projections keep the attention coefficients fixed and the readout is linear. The other calculation above changes only the bias. They are two different parameter updates on the same observed loss.</p>
</details>
{:/nomarkdown}

### Train a decoder to read a dictionary {#train-a-decoder-to-read-a-dictionary}

Each prompt contains three binding tokens, one for each key (*dax*, *wug*, *zep*), followed by a query. For example, *wug=green* is one token. Write the three assigned colors as \((c_1,c_2,c_3)\in\{0,1,2,3\}^3\). The four color indices are local labels for four answer tokens in the full vocabulary.

There are \(4^3=64\) dictionaries. Hold out those satisfying \(c_1+c_2+c_3\equiv0\pmod4\). For each pair \((c_1,c_2)\) exactly one \(c_3\) satisfies the condition, giving \(4^2=16\) held-out dictionaries and \(64-16=48\) training dictionaries. Each key still appears with every color in training.

Let \(x_{1:4}\) be a prompt ending in a query, and \(y\) the color bound to that key. The embeddings, causal attention head, residual feed-forward network, and readout are all trained using \(\ell=-\log p_\theta(y\mid x_{1:4})\). The order of the three binding tokens is randomized, and this model has no explicit position embeddings.

After training, keep the learned weights \(\hat\theta\) fixed. Change the queried binding to a new color \(y'\) and call the edited prompt \(x'_{1:4}\). Does the model give \(y'\) a higher probability under \(p_{\hat\theta}(\cdot\mid x'_{1:4})\) than it did on the original prompt? The browser experiment uses a fixed random seed and evaluates this dictionary task.

{::nomarkdown}
{% include_relative _component2.html %}
{:/nomarkdown}

<noscript>

The worked calculation above can be followed by hand. Enable JavaScript to train the model here.

</noscript>

{::nomarkdown}
<script type="module" src="../lookup-lab.js"></script>
{:/nomarkdown}

The <a href="../lookup-model.js">model source</a> implements the forward and backward calculations. The readout assigns probability \(p_{\hat\theta}(v\mid x_{1:4})\) to each of 19 tokens. The display shows the four color probabilities and pools the rest as “other tokens.” A uniform guess restricted to the four colors has accuracy \(1/4\).

Locate the binding rows, query row, and readout in the <a href="../lookup-model.js">lab implementation</a>. In the hand calculation the scores at position 2 were \(s_{21}=s_{22}=0\), and both attention weights were \(1/2\). In the dictionary, the query is at position 4. Its score \(s_{4j}\) can change with the requested name, favoring the binding at row \(j\).

To test conditioning, hold \(\hat\theta\) fixed and edit only the queried binding. To test learning, hold the evaluation prompts fixed and compare probabilities before and after updating \(\theta\).

{::nomarkdown}
{% include_relative _table1.html %}
{:/nomarkdown}

### Did the model learn during this prompt? {#frozen-context-test}

In the dictionary experiment above, train the decoder once and leave its weights fixed. Keep the question “wug?” Change only the binding from *wug=green* to *wug=gold*. The correct answer changes with that single input token. If the model follows the edit, its output is sensitive to the binding even though the optimizer took no step. Training learned a rule across dictionaries. Prediction applies that rule to the dictionary on the screen.

We can ask a sharper question than whether the most probable color flips. Let \(h_g,h_o\) be the hidden vectors for the green and gold prompts, and \(u_g,u_o\) the corresponding readout columns. The difference in green-to-gold log odds between prompts is
\[
\Delta=(u_g-u_o)^\top(h_g-h_o).
\]
The vocabulary-wide softmax denominators cancel within each prompt. The fixed readout bias, if present, cancels between prompts. If \(\Delta>0\), the edit moved the odds in the expected direction even if some third token leads on both prompts. Use all held-out dictionaries to estimate how often the rule works. One edited pair establishes sensitivity on that pair.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-loss-of-the-toy-model" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-loss-of-the-toy-model">Exercise 9.1.</a></strong> For the hand-built two-token decoder, the training target after \((A,B)\) is \(B\). Compute the loss and both logit derivatives. Which direction does gradient descent move each logit if they can be adjusted independently?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use \(\nabla_z\ell=p-u_B\) from chapter 3.

</details>

<details markdown="1">
<summary>Solution</summary>

The residual gives logit odds \(p_B/p_A=2\), hence \(p_A=1/3,p_B=2/3\). For target \(B\) the loss is \(\log(3/2)\). In coordinates the derivative is \((p_A-0,p_B-1)=(1/3,-1/3)\). A descent step on independent logits lowers \(z_A\) and raises \(z_B\), so it increases the winning log odds \(z_B-z_A\). In the calculator only \(c_B\) is trainable. With step size \(0.3\) it increases by \(0.1\), and the new odds are \(2e^{0.1}:1\).

</details>

</li>

<li id="exercise-capacity-of-the-decoder" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-capacity-of-the-decoder">Exercise 9.2.</a></strong> Extend the same uniformly weighted head to three input tokens. Compute \(p(B)\) for \(ABB\) and \(BAB\) with zero bias. Could this decoder answer “what was the first token?” correctly on both prefixes from its last state?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

If the token embeddings are \(e_{x_1},e_{x_2},e_{x_3}\), write the last state as \(h=e_{x_3}+(e_{x_1}+e_{x_2}+e_{x_3})/3\). Which terms change when \(ABB\) becomes \(BAB\)?

</details>

<details markdown="1">
<summary>Solution</summary>

Both strings contain one \(A\) and two \(B\)s and end in \(B\). Thus \(o=(1/3,2/3)\) and \(h=(1/3,5/3)\) in both cases. Their \(B:A\) odds are \(2^{5/3-1/3}=2^{4/3}\) and \(p(B)=2^{4/3}/(1+2^{4/3})\). Since the last states coincide, every deterministic readout of those states gives the same answer. Their first tokens differ. A feature sensitive to within-prefix order would be needed to solve both.

</details>

</li>

<li id="exercise-readout-lab" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-readout-lab">Exercise 9.3.</a></strong> In the dictionary lab, suppose on a held-out query the assigned color is green. Two checkpoints give green probabilities \(0.45\) and \(0.55\) and both rank it first. Compute the loss improvement. Describe a change to the prompt that tests binding use with training held fixed.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Score the observed color using the full vocabulary distribution. Then hold the queried name fixed and change only its stored value.

</details>

<details markdown="1">
<summary>Solution</summary>

Let \(\ell_{\mathrm{old}}\) and \(\ell_{\mathrm{new}}\) be the two losses on the observed green token. Subtracting their negative log probabilities gives \(\ell_{\mathrm{old}}-\ell_{\mathrm{new}}=\log(0.55/0.45)\), about \(0.201\) nats. Both predictions count as one correct under top-1 accuracy. With the same weights and query *wug?*, change the binding from *wug=green* to *wug=gold* while leaving the other bindings fixed. A successful conditional lookup shifts probability toward gold and picks the newly assigned value. Check this across multiple held-out assignments before summarizing generalization.

</details>

</li>

<li id="exercise-permuting-bindings" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-permuting-bindings">Exercise 9.4.</a></strong> The browser decoder has one layer, no position encoding, and a final query that can see every binding. Permute the three binding tokens while leaving the query last. Prove that its answer probabilities stay the same at fixed weights, even before training. Would exchanging the colors assigned to two keys be the same test?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Follow one fixed query through the sum of weighted values. A permutation moves each key together with its own value.

</details>

<details markdown="1">
<summary>Solution</summary>

Permuting binding rows permutes their score masses and value vectors together. Their denominator is a sum, and their weighted numerator is a sum of the same terms in a different order. The query’s own term and residual stay fixed. The downstream feed-forward map and readout therefore see the same input, up to floating-point order. Exchanging assigned colors changes binding token identities. The multiset of key–color pairs can then change, and a learned lookup rule should follow that change.

</details>

</li>

</ol>

<p class="tf-onward">The dictionary lab defines which prompts count as held out. At corpus scale that choice determines what validation loss measures. <a href="../pretraining-data/">Data mixtures, duplication, and leakage →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-attn"><a href="https://arxiv.org/abs/1706.03762">Vaswani et al. (2017), “Attention is all you need,” §§3.1–3.5</a></li>
<li id="source-bert"><a href="https://arxiv.org/abs/1810.04805">Devlin et al. (2019), BERT, §3 on masked language models</a></li>
<li id="source-stanford"><a href="https://cs336.stanford.edu/">Stanford CS336, Language Modeling from Scratch, assignments on training, systems and evaluation</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture1.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 1 on the end-to-end example</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
