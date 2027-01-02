---
layout: note-detail
breadcrumb_child_label_en: "8. Residual connections, normalization, and feed-forward layers"
breadcrumb_child_label_fr: "8. Connexions résiduelles, normalisation et couches à propagation avant"
breadcrumb_child_label_zh: "8. 残差连接、归一化与前馈层"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/causal-multi-head-attention/"
note_next_url: "/notes/transformers/from-prompt-to-probabilities/"
note_template: unified-v1
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Trace the two residual updates in a decoder block, identify which operations mix positions, and compute a normalized residual update.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="attention" lab_label="Lab 2 · Attention" %}
{:/nomarkdown}

### Two operations on different axes {#two-operations-on-different-axes}

Write the input as \(X\in\mathbb R^{T\times d}\) with \(T\) token positions and \(d\) features. **Attention lets row \(t\) read features at positions \(j\le t\). The feed-forward map \(\operatorname{FF}\) transforms one row at a time with the same weights at every position.** One common *pre-normalized* decoder block is
\[
B=X+\operatorname{Attn}(\operatorname{Norm}_1(X)),\qquad
Y=B+\operatorname{FF}(\operatorname{Norm}_2(B)).
\]
The intermediate state \(B\) adds the attention update to \(X\). The block output \(Y\) adds the feed-forward update to \(B\). Each such *residual connection* adds two arrays of the same shape, \(T\times d\). “Pre-normalized” means each branch receives a normalized row before computing its update. Two different normalization modules can learn different scales. The original Transformer placed normalization after the residual sums. These equations specify the convention for this lesson. <a href="#source-attn" aria-label="Source 1">[1]</a>

\begin{definition}[[Definition 8.1 (RMS normalization).](#row-normalization){: .note-permalink}]
For a row written as a column \(x\in\mathbb R^d\), scale coordinates \(g\in\mathbb R^d\), and \(\epsilon>0\),
\[
\operatorname{RMSNorm}(x)=g\odot x\big/\sqrt{\epsilon+d^{-1}\sum_{j=1}^d x_j^2}.
\]
For comparison, layer normalization centers the same row by \(\bar x=d^{-1}\sum_j x_j\) and divides each \(x_j-\bar x\) by \(\sqrt{\epsilon+d^{-1}\sum_k(x_k-\bar x)^2}\). Both operate over features at that position. For unit \(g\), ignoring \(\epsilon\), positive rescaling \(x\mapsto cx\) leaves the normalized row fixed. In a residual block the original \(x\) still travels on the skip connection. <a href="#source-rms" aria-label="Source 2">[2]</a>
\end{definition}
{: #row-normalization data-result-number="8.1"}

### Where the last token survives the averaging {#decoder-skip}

Return to \(AB\) with one head and identity value and output projections from <a href="../one-attention-head/#decoder-prefix-mean">chapter 6</a>. For the small decoder use the identity for both normalization maps and zero for the feed-forward branch. This is a choice of simplified model. The pre-normalized equation above describes the more general block. Its two rows now give

\[
X=\begin{pmatrix}1&0\\0&1\end{pmatrix},\qquad O=\begin{pmatrix}1&0\\1/2&1/2\end{pmatrix},\qquad
H=X+O=\begin{pmatrix}2&0\\1/2&3/2\end{pmatrix}.
\]

The last row contains two contributions: \((0,1)\) records which token is current and \((1/2,1/2)\) records context. For \(BA\), the average over the last row's accessible tokens is again \((1/2,1/2)\), but the residual adds \((1,0)\), giving \((3/2,1/2)\). This explains why the small decoder distinguishes these two orders even without explicit position vectors. It also suggests a limitation: rearranging earlier tokens while keeping the final token and prefix counts fixed leaves this particular last row unchanged.

### Why add the input back? {#why-add-the-input-back}

For a residual map \(y=x+F(x)\), write \(J_F(x)\) for the Jacobian of the update \(F\). If the output receives loss gradient \(v=\nabla_y\ell\), the chain rule gives
\[
\nabla_x\ell=(I+J_F(x))^\top v=v+J_F(x)^\top v.
\]
**The original gradient \(v\) has a direct path through the addition.** A small \(J_F(x)\) leaves most of \(v\) intact. If \(J_F(x)=-I\), the two terms cancel exactly.

### Expanding and contracting the feature dimension {#expanding-and-contracting-the-feature-dimension}

For row vectors, a simple feed-forward network is
\[
\operatorname{FF}(b)=\phi(bW_1+b_1)W_2+b_2,\qquad
W_1\in\mathbb R^{d\times m},\quad W_2\in\mathbb R^{m\times d}.
\]
A gated alternative uses \([\operatorname{SiLU}(bW_g)\odot(bW_u)]W_d\), where \(\operatorname{SiLU}(z)=z/(1+e^{-z})\). The two \(m\)-vectors are multiplied coordinatewise, so an input can control both a feature’s magnitude and how much passes through. <a href="#source-glu" aria-label="Source 3">[3]</a>

\begin{example}[[Worked example 8.2 (One complete row after attention).](#numerical-residual){: .note-permalink}]
Let the input be \(x=(1,0)\) and the attention branch return \((0,1)\). Thus \(b=(1,1)\). For hand arithmetic take \(\epsilon=0,g=(1,1)\) on this nonzero row and zero biases. Then \(\operatorname{RMSNorm}(b)=(1,1)\). Choose \(W_1=(1,1)^\top,\ W_2=(1,-1)\) and a ReLU. The hidden scalar is 2, the feed-forward update is \((2,-2)\), and the block returns \((3,-1)\). The second coordinate can decrease even though the intermediate activation was positive.
\end{example}
{: #numerical-residual data-result-number="8.2"}

### Which branch sees the size of a vector? {#normalization-and-the-skip}

To isolate normalization, take the residual map \(y=x+\mathrm{RMSNorm}(x)\) on a nonzero row, with unit gain and \(\epsilon=0\) for this calculation. For \(x=(3,4)\) the root mean square is \(5/\sqrt2\), so the update is \((3\sqrt2/5,4\sqrt2/5)\). If the input becomes \(2x\), both its numerator and its root mean square double. The update stays the same, while the residual contribution doubles:

\[
y(2x)-y(x)=2x+\mathrm{RMSNorm}(x)-[x+\mathrm{RMSNorm}(x)]=x.
\]

Thus scale information can travel through the block even when a branch uses only relative feature magnitudes. At finite \(\epsilon\) the invariance of that branch is approximate. The same calculation uses different numbers for LayerNorm because it first subtracts the feature mean.

### What information does normalization remove? {#normalization-directions}

Suppose two token representations differ by adding the same constant to every feature. Can a sublayer receiving the normalized row distinguish them? For a token row \(x=(x_1,\ldots,x_d)\), layer normalization subtracts the row mean \(\bar x\). RMS normalization keeps it. With unit gain and zero offset the two maps are

\[
\mathrm{LN}(x)=\frac{x-\bar x\mathbf1}{\sqrt{d^{-1}\sum_i(x_i-\bar x)^2+\epsilon}},
\qquad
\mathrm{RMS}(x)=\frac{x}{\sqrt{d^{-1}\sum_i x_i^2+\epsilon}} .
\]

Take \(x=(1,3)\) and \(x'=(3,5)\), with \(\epsilon=0\) for these nonconstant rows. Subtracting the mean gives \((-1,1)\) in both cases, so the LN outputs coincide. RMS gives \((1,3)/\sqrt5\) and \((3,5)/\sqrt{17}\), two different directions. This matters in a pre-normalized block \(x+F(\mathrm{LN}(x))\). If a common offset is added to the row, the branch \(F\) receives exactly the same input while the residual stream carries that offset forward. In a post-normalized block \(\mathrm{LN}(x+F(x))\), the branch sees the original row before normalization.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-feed-forward-count" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-feed-forward-count">Exercise 8.1.</a></strong> For a bias-free block with \(d=8,m=24\), count the parameters in the two-matrix feed-forward network and in the three-matrix gated alternative. What dimension is the same in both outputs?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Count entries in each projection matrix.

</details>

<details markdown="1">
<summary>Solution</summary>

In the plain network \(W_1\) has shape \(8\times24\) and \(W_2\) has shape \(24\times8\). Each contains 192 weights, for a total of \(2dm=384\). In the gated network \(W_g\) and \(W_u\) each map 8 features to 24. Their coordinatewise product still has width 24, and \(W_d\) maps it back to 8. The total is \(3dm=576\). Both outputs have the width \(d=8\) needed for residual addition.

</details>

</li>

<li id="exercise-residual-symmetry" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-residual-symmetry">Exercise 8.2.</a></strong> In the running decoder on \(AB\) and \(BA\), temporarily remove the skip connection. Use the same readout columns \((\log2,0)^\top,(0,\log2)^\top\). What happens to both next-token distributions?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Calculate the last-row average first. Check the two logits before normalizing.

</details>

<details markdown="1">
<summary>Solution</summary>

The average of \((1,0)\) and \((0,1)\) is \((1/2,1/2)\) for either order. Both logits are \((\log2)/2\), and each class receives mass \(\sqrt2\). Dividing by \(2\sqrt2\) gives probabilities \((1/2,1/2)\) for both prefixes. Restoring the skip introduces the current token, causing opposite preferences on \(AB\) and \(BA\). This calculation relies on a single uniformly weighted head and the stated choices of parameters.

</details>

</li>

<li id="exercise-residual-derivative" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-residual-derivative">Exercise 8.3.</a></strong> In one dimension set \(y=x+ax\) and \(\ell=y^2/2\). Compute \(\partial\ell/\partial x\). What happens for \(a=0\), \(a=-1\) and \(a=-2\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the two factors \(\partial\ell/\partial y\) and \(\partial y/\partial x\) separately.

</details>

<details markdown="1">
<summary>Solution</summary>

Since \(y=(1+a)x\), the upstream derivative is \(y\) and the local derivative is \(1+a\). Thus \(\partial_x\ell=y(1+a)=(1+a)^2x\). At \(a=0\) the gradient is \(x\). At \(a=-1\) cancellation makes the output and gradient both zero. At \(a=-2\) the output reverses sign but its derivative also reverses sign, giving gradient \(x\) again. An identity path permits signal flow, yet it cannot guarantee a positive lower bound for the total derivative.

</details>

</li>

<li id="exercise-constant-direction" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-constant-direction">Exercise 8.4.</a></strong> Let \(f(x)=x+F(\mathrm{LN}(x))\) for one row, and let \(F\) be differentiable. Find \(f(x+c\mathbf1)-f(x)\), then the directional derivative along \(\mathbf1\). Does the identity require \(\epsilon=0\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Center the shifted row and check its variance. Then subtract the two residual outputs.

</details>

<details markdown="1">
<summary>Solution</summary>

The mean rises by \(c\), so the centered row and its variance agree exactly. With the same gain, offset and \(\epsilon>0\), the normalized inputs coincide. Hence \(f(x+c\mathbf1)-f(x)=c\mathbf1\), and differentiation at \(c=0\) gives \(Df(x)\mathbf1=\mathbf1\). The argument also works with \(\epsilon=0\) at nonconstant rows. It identifies one direction that passes through this particular residual sublayer exactly.

</details>

</li>

</ol>

<p class="tf-onward">The next chapter joins lookup, attention, the residual stream, and the readout in one prediction you can change. <a href="../from-prompt-to-probabilities/">From a prompt to its next-token probabilities →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-attn"><a href="https://arxiv.org/abs/1706.03762">Vaswani et al. (2017), “Attention is all you need,” §§3.1–3.5</a></li>
<li id="source-rms"><a href="https://arxiv.org/abs/1910.07467">Zhang and Sennrich (2019), RMS normalization</a></li>
<li id="source-glu"><a href="https://arxiv.org/abs/2002.05202">Shazeer (2020), gated feed-forward layers</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture2.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 2 on normalization and expert layers</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
