---
layout: note-detail
breadcrumb_child_label_en: "3. Learned features and backpropagation"
breadcrumb_child_label_fr: "3. Représentations apprises et rétropropagation"
breadcrumb_child_label_zh: "3. 特征学习与反向传播"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/tokenization-and-targets/"
note_next_url: "/notes/transformers/optimization/"
note_template: unified-v1
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Trace one categorical loss \(\ell\) backward to the gradient \(\nabla_{e_i}\ell\) of a token embedding \(e_i\), then follow a numerical update.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="attention" lab_label="Lab 2 · Attention" %}
{:/nomarkdown}

How can an error at the output change a token's stored *embedding* \(e_i\)? Start with one scalar loss \(\ell\) for the observed next token. **The same loss \(\ell\) can update both the readout weights \(U\) and the earlier weights \(W\) that construct its features.** To find \(\nabla_{e_i}\ell\), we will trace the calculation backward. All vectors on this page are columns.

### Building a feature from an embedding {#building-a-feature-from-an-embedding}

Let \(e_i\in\mathbb R^d\) be the column vector looked up for token \(i\). A simple network constructs \(a=We_i+b\), \(h=\phi(a)\), and \(z=Uh+c\), where \(W\in\mathbb R^{m\times d}\) and \(U\in\mathbb R^{V\times m}\). Here \(V\) is the number of vocabulary classes, \(d\) the embedding width, and \(m\) the number of hidden features. The preactivation \(a\) is the affine score vector. The *activation function* \(\phi\) acts on each coordinate to give a feature \(h_k=\phi(a_k)\). One choice for \(\phi\) is the rectified linear unit (ReLU). For \(\operatorname{ReLU}(a)=\max(a,0)\), use derivative zero at zero as a computational convention. Without a nonlinearity, the two linear maps compose to a single affine map. <a href="#source-book" aria-label="Source 1">[1]</a>

\begin{definition}[[Definition 3.1 (Categorical negative log likelihood).](#token-loss){: .note-permalink}]
For observed class \(y\), let \(p=\operatorname{softmax}(z)\) and let \(u_y\) be its *one-hot target vector*: entry \(y\) is one and all other entries are zero. Then
\[
\ell=-\log p_y=\log\sum_v e^{z_v}-z_y,\qquad
\frac{\partial\ell}{\partial z_j}=\frac{e^{z_j}}{\sum_v e^{z_v}}-\mathbf1\{j=y\}=p_j-(u_y)_j .
\]
Evaluation can subtract \(\max_j z_j\) from all logits before exponentiating, because the common factor cancels.
\end{definition}
{: #token-loss data-result-number="3.1"}

### Backpropagation for one weight {#readout-coordinate}

Hold the hidden vector \(h\) fixed for a moment. The score for class \(j\) is \(z_j=\sum_{k=1}^m U_{jk}h_k+c_j\). If we increase the one entry \(U_{ab}\) by a small amount, only score \(a\) changes, at rate \(h_b\). With \(\delta_j=\partial\ell/\partial z_j=p_j-\mathbf1\{j=y\}\), the chain rule gives

\[
\frac{\partial z_j}{\partial U_{ab}}=\mathbf1\{j=a\}h_b,\qquad
\frac{\partial \ell}{\partial U_{ab}}=\sum_{j=1}^V\delta_j\mathbf1\{j=a\}h_b=\delta_a h_b.
\]

Here \(a\) in the subscript \(U_{ab}\) indexes a class. Stacking these scalar derivatives puts the class index along rows and the feature index along columns, so \(\nabla_U\ell=\delta_z h^\top\) has shape \(V\times m\).

Collect the class errors in \(\delta_z=(\delta_1,\ldots,\delta_V)^\top=p-u_y\). Now hold \(U\) fixed and change one feature \(h_b\). Every class whose \(U_{jb}\) is nonzero can respond:

\[
\frac{\partial\ell}{\partial h_b}=\sum_{j=1}^V\delta_j U_{jb},\qquad \nabla_h\ell=U^\top\delta_z.
\]

For the preceding stage \(h_b=\phi(a_b)\), the derivative picks up the single multiplier \(\phi'(a_b)\). With ReLU, \(a_b<0\) gives \(\phi'(a_b)=0\), so \(\partial\ell/\partial a_b=0\) even if \(\partial\ell/\partial h_b\ne0\). **A feature can receive a strong output signal and still pass no gradient through that particular inactive branch.**

### Reverse the graph one map at a time {#reverse-the-graph-one-map-at-a-time}

Write \(\delta_z=p-u_y\). From \(\mathrm{d}\ell=\delta_z^\top\mathrm{d}z\) and \(\mathrm{d}z=(\mathrm{d}U)h+U\,\mathrm{d}h+\mathrm{d}c\), collect the coefficients of each differential:
\[
\nabla_U\ell=\delta_z h^\top,\quad \nabla_c\ell=\delta_z,\quad
\delta_h=U^\top\delta_z.
\]
Continue through the coordinatewise activation and the input layer:
\[
\delta_a=\delta_h\odot\phi'(a),\qquad
\nabla_W\ell=\delta_a e_i^\top,\qquad
\nabla_{e_i}\ell=W^\top\delta_a .
\]
With an untied lookup table, unused rows receive no gradient through this input lookup. If one row appears several times in a sequence, those contributions add. With input/output weight tying there is also a gradient through the readout.

\begin{example}[[Worked example 3.2 (From prediction error to an embedding update).](#one-backward-pass){: .note-permalink}]
Take one scalar embedding \(e_i=1\), \(W=1\), \(b=c=0\), and output weights \(U=(\log 3,0)^\top\). Thus \(h=1\), \(p=(3/4,1/4)^\top\). If the observed class is the second, \(\delta_z=(3/4,-3/4)^\top\). Hence
\[
\partial_{e_i}\ell=(3/4)\log 3,\qquad e_i^{\mathrm{new}}=1-\eta(3/4)\log 3 .
\]
Holding the other parameters fixed and taking a small positive step decreases the first logit. Probability moves toward the observed second class. In a full update, \(U,W,b,c\) would also move.
\end{example}
{: #one-backward-pass data-result-number="3.2"}

### The two-token decoder, viewed from its output {#decoder-readout-gradient}

Use \(A=\mathtt{low}\) and \(B=\mathtt{er}\) for the two possible classes. Take the observed prefix \((A,B)\) and an illustrative next target \(B\). The miniature decoder in <a href="../from-prompt-to-probabilities/#two-token-decoder">chapter 9</a> will produce \(h=(1/2,3/2)^\top\) for this prefix. For now take \(h\) as given. Keep \(U=(\log 2)I_2\) fixed, set both output biases to zero, and allow the bias \(c_B\) to change. The initial odds and derivative are

\[
\frac{p_B}{p_A}=\exp\!\left[(3/2-1/2)\log 2\right]=2,\qquad
p=(1/3,2/3)^\top,\qquad \frac{\partial\ell}{\partial c_B}=\frac23-1=-\frac13.
\]

Descent therefore increases \(c_B\). The observed label determines the sign. Had the next target been \(A\), \(p\) before the update would be the same, but the derivative for \(c_B\) would be \(+2/3\). <a href="../optimization/#decoder-first-step">Chapter 4</a> takes the step. Chapters 5–9 will derive the feature vector itself.

### Why can one training example change a different prediction? {#update-transfer}

Freeze the network that produces a feature vector \(h\) and fit just one binary readout \(p(h)=\sigma(w^\top h)\), where \(\sigma(u)=1/(1+e^{-u})\). For an observed label \(y\in\{0,1\}\), the readout gradient is \((p(h)-y)h\). If the step size is \(\eta\), a second prefix with feature vector \(u\) experiences the following *exact* change in its log odds:

\[
u^\top(w_{\mathrm{new}}-w)=\eta\{y-p(h)\}\,u^\top h .
\]

For \(h=(1,1)^\top,\ y=1,\ p(h)=1/2\) and \(\eta=0.2\), the update is \((0.1,0.1)^\top\). A second prefix with \(u=(2,0)^\top\) gains \(0.2\) in log odds. One with \(u=(1,-1)^\top\) sees no change. Generalization in this example has a direction that we can measure before fitting. If we also update the embedding network, the features themselves move and additional terms enter.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-softmax-shift" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-softmax-shift">Exercise 3.1.</a></strong> Show that a common increase in all logits gives zero directional derivative of the loss. Use it to check the gradient above.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The common-shift direction is the all-ones vector \(\mathbf 1\). What is \(\mathbf 1^\top\delta_z\) when \(\delta_z=p-u_y\)?

</details>

<details markdown="1">
<summary>Solution</summary>

Put \(z(s)=z+s\mathbf1\). By the chain rule along this line,

\[
\frac{\mathrm d}{\mathrm ds}\ell(z(s))=\sum_j (p_j(s)-\mathbf1\{j=y\})=1-1=0.
\]

There is also a finite-change check. Every mass in softmax gets multiplied by \(e^s\), so the factor cancels in \(p_y(s)\). Thus the loss is constant along the whole line. If a computed vector of logit derivatives has a nonzero sum, it fails this check even before a numerical gradient test.

</details>

</li>

<li id="exercise-entry-gradient" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-entry-gradient">Exercise 3.2.</a></strong> At the decoder readout above, let all four entries of \(U\) vary. Find the \(2\times2\) gradient and predict the effect of perturbing \(U_{B,2}\) alone by a small positive \(\varepsilon\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write one column for each feature. The target is \(B\), so the error vector has signs \((+,-)\).

</details>

<details markdown="1">
<summary>Solution</summary>

The error is \((1/3,-1/3)^\top\) and the feature row is \((1/2,3/2)\). Their outer product is

\[
\nabla_U\ell=\begin{pmatrix}1/6&1/2\\-1/6&-1/2\end{pmatrix}.
\]

A perturbation of \(U_{B,2}\) increases \(z_B\) by \((3/2)\varepsilon\) while leaving \(z_A\) fixed. The loss changes by \(-\varepsilon/2+O(\varepsilon^2)\). The negative sign agrees with increasing the odds of the observed class.

</details>

</li>

<li id="exercise-inactive-path" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-inactive-path">Exercise 3.3.</a></strong> In the scalar network of example 3.2 change the hidden bias from 0 to \(-2\), so \(a=-1\). For target class 2, which of \(e_i,W,U,c\) receive a nonzero data gradient on this example?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Work from \(h=\max(a,0)\) toward the logits first, then carry the error backward.

</details>

<details markdown="1">
<summary>Solution</summary>

The hidden activation is zero. With both output biases initially zero, the logits are \((0,0)\) and \(\delta_z=(1/2,-1/2)^\top\). The output bias gradient equals this vector. The output weight gradient is \(\delta_z h^\top=0\). Although \(U^\top\delta_z\) may be nonzero, \(\phi'(-1)=0\) sets \(\delta_a=0\). Both \(W\) and \(e_i\) therefore have zero data gradient. An optimizer with weight decay could still move a parameter that has zero data gradient.

</details>

</li>

<li id="exercise-unobserved-prefix" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-unobserved-prefix">Exercise 3.4.</a></strong> Two evaluation prefixes have features \(u=h\) and \(v=-h\), with \(\|h\|=1\). Start at \(w=0\), observe \(y=1\) at \(h\), and take a step of size \(0.4\). Find both new probabilities. Does seeing a positive label make the model more confident everywhere?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

First compute the change in the weight vector, then take the two inner products.

</details>

<details markdown="1">
<summary>Solution</summary>

The starting probability is \(1/2\), so the new weight is \(0.4(1-1/2)h=0.2h\). The logits are \(0.2\) and \(-0.2\). The corresponding probabilities are about \(0.550\) and \(0.450\). The same update transfers in opposite directions because the two prefixes point in opposite feature directions.

</details>

</li>

</ol>

<p class="tf-onward">Real batches combine many of these gradients. Their weights and the order of operations matter. <a href="../optimization/">Minibatches, AdamW, and validation loss →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-book"><a href="https://www.deeplearningbook.org/contents/mlp.html">Goodfellow, Bengio and Courville (2016), Deep Learning, ch. 6, especially §6.5</a></li>
<li id="source-attn"><a href="https://arxiv.org/abs/1706.03762">Vaswani et al. (2017), “Attention is all you need,” §§3.1–3.5</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
