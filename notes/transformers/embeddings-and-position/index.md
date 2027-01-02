---
layout: note-detail
breadcrumb_child_label_en: "5. Token embeddings and position"
breadcrumb_child_label_fr: "5. Plongements de jetons et position"
breadcrumb_child_label_zh: "5. 词元嵌入与位置"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/optimization/"
note_next_url: "/notes/transformers/one-attention-head/"
note_template: unified-v1
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Write an embedding lookup as a matrix product and show how the position difference \(s-t\) enters a rotary attention score.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="attention" lab_label="Lab 2 · Attention" %}
{:/nomarkdown}

### A matrix for token identity {#a-matrix-for-token-identity}

Let \(E\in\mathbb R^{V\times d}\) be the *embedding matrix*, with one row for each of the \(V\) vocabulary IDs and \(d\) features per row. If \(u_i\) is the one-hot column for ID \(i\), its embedding is the column \(e_i=E^\top u_i\).

For a sequence \(x_{1:T}\), stack the transposes as rows of the input matrix \(X\in\mathbb R^{T\times d}\): \(X_{t,:}=e_{x_t}^\top\). A readout matrix \(U\in\mathbb R^{d\times V}\) then gives logits \(XU\in\mathbb R^{T\times V}\), one score per position and candidate token.

In a lookup-only model the logit matrix for all previous-token types is \(EU\), of rank at most \(d\). For \(V=50{,}000,d=512\), this factorization uses \(2Vd=51.2\) million scalar parameters instead of \(V^2=2.5\) billion before biases. The rank argument applies to this linear bigram baseline. A contextual network reuses a token embedding in many different nonlinear contexts.

### Building the two input rows {#decoder-embedding-rows}

For the running decoder take ID 7 (\(A\)) and ID 9 (\(B\)). Read just their two rows from the full embedding table. For arithmetic choose \(e_A=(1,0)^\top\), \(e_B=(0,1)^\top\). The following matrices use local class order \((A,B)\), even if the tokenizer's original IDs are 7 and 9. Let \(S\) be the lookup matrix, with \(S_{ti}=1\) when position \(t\) contains local class \(i\), and zero otherwise. For the two prefixes,

\[
S_{AB}=\begin{pmatrix}1&0\\0&1\end{pmatrix},\quad
S_{BB}=\begin{pmatrix}0&1\\0&1\end{pmatrix},\quad
X_{AB}=S_{AB}E_*,\quad X_{BB}=S_{BB}E_*,
\]

where \(E_*\) stacks the two chosen embeddings as rows. Here \(E_*=I_2\). In \(BB\) both positions read the same row. In \(AB\) the last row also represents \(B\); a lookup at that last position alone therefore cannot distinguish the two prefixes. <a href="../one-attention-head/#decoder-prefix-mean">Chapter 6</a> will construct a last-row vector that can. This decoder uses no explicit position embedding. The rotary construction below studies an additional way to encode order.

If a loss supplies a matrix of input gradients \(G_{tj}=\partial\ell/\partial X_{tj}\), the update direction on the table has a simple interpretation. From \(X_{tj}=\sum_i S_{ti}(E_*)_{ij}\), differentiation gives

\[
\frac{\partial\ell}{\partial(E_*)_{ij}}=\sum_t S_{ti}G_{tj},\qquad \nabla_{E_*}\ell=S^\top G.
\]

**The forward lookup reads one embedding row per position. In the backward pass, every position that used the same row contributes to its gradient.**

### Word order as an input {#word-order-as-an-input}

A collection of embeddings alone records token identities. For a function that sums their rows, \(e_{\mathrm{dogs}}+e_{\mathrm{chase}}+e_{\mathrm{cats}}\) is identical for “dogs chase cats” and “cats chase dogs.” A classic Transformer supplies an absolute position vector \(p_t\), so its initial row becomes \(e_{x_t}^\top+p_t^\top\). Causal masking, introduced in chapter 7, also distinguishes accessible prefixes. A *position encoding* provides an explicit signal for where within them a token occurs. <a href="#source-attn" aria-label="Source 1">[1]</a>

\begin{definition}[[Definition 5.1 (A two-dimensional rotary pair).](#rotary-positions){: .note-permalink}]
A query \(q_t\) specifies what a position seeks. A key \(k_s\) describes a candidate position. Their dot product measures compatibility. For one coordinate pair with angular frequency \(\omega\), let
\[
R_t=\begin{pmatrix}\cos(t\omega)&-\sin(t\omega)\\\sin(t\omega)&\cos(t\omega)\end{pmatrix}.
\]
Rotate \(q_t\) and \(k_s\) before comparing them. The identities \(R_t^\top=R_{-t}\) and \(R_aR_b=R_{a+b}\) yield
\[
(R_tq_t)^\top(R_sk_s)=q_t^\top R_{s-t}k_s .
\]
**The relative offset enters the score even when the unrotated query and key stay fixed.** A full rotary encoding uses several coordinate pairs and frequencies. <a href="#source-rope" aria-label="Source 2">[2]</a>
\end{definition}
{: #rotary-positions data-result-number="5.1"}

Why rotate both vectors? A common rotation \(R\) preserves their dot product: \((Rq)^\top(Rk)=q^\top k\) because \(R^\top R=I\). Giving positions \(t,s\) the respective angles \(t\omega,s\omega\) leaves the phase difference \((s-t)\omega\) in the comparison. For \(q=k=(1,0)^\top\) the rotated vectors are \((\cos t\omega,\sin t\omega)^\top\) and \((\cos s\omega,\sin s\omega)^\top\). The first coordinates contribute \(\cos(t\omega)\cos(s\omega)\) to the dot product. The second contribute \(\sin(t\omega)\sin(s\omega)\). The cosine subtraction identity reduces their sum to \(\cos((s-t)\omega)\). This special case explains the rotation-matrix identity and the cover figure. In the full multi-frequency encoding each coordinate pair contributes its own dot product to the score.

\begin{example}[[Worked example 5.2 (Equal tokens at two offsets).](#quarter-turn){: .note-permalink}]
Let \(q=k=(1,0)^\top\) and \(\omega=\pi/2\). The comparison is 1 for \(s=t\), 0 for \(s=t-1\), and \(-1\) for \(s=t-2\). Shifting both indices by 5 leaves all three values unchanged. This identity describes the positional part of a single dot product. Changing the text can also change \(q\) and \(k\).
\end{example}
{: #quarter-turn data-result-number="5.2"}

<p id="rotary-cover">On the <a href="{{ '/assets/img/note-themes/transformers-rotary-positions.svg' | relative_url }}">cover drawing</a>, each dot marks an integer token position \(t=0,\ldots,12\). Follow the outer blue edge: its angle advances by \(\pi/4\) per token. The inner ochre edge advances by \(\pi/2\). Across a gap of four tokens the blue pair makes half a turn and the ochre pair makes one full turn. For \(q=k=(1,0)^\top\), their contributions to the dot product at that gap are therefore \(\cos\pi=-1\) and \(\cos 2\pi=1\). The two coordinate planes share an axis in the drawing so their phases can be compared.</p>

### How did earlier sequence models carry a word forward? {#recurrent-memory}

To see the problem an attention layer solves, first pass one scalar state along a sentence. Start at \(r_0=0\) and set \(r_t=\lambda r_{t-1}+e(x_t)\), with \(0<\lambda<1\) and a scalar token feature \(e\). Two substitutions give \(r_2=\lambda e(x_1)+e(x_2)\). Continuing yields \(r_t=\sum_{j=1}^t\lambda^{t-j}e(x_j)\). A word ten positions back has coefficient \(\lambda^{10}\), whatever word the sentence ends with. A real recurrent network can learn gates and nonlinear transitions. This linear case isolates what goes wrong when a fixed decay forgets the country before predicting the capital. In <a href="../one-attention-head/">attention</a> the current row compares its query with individual earlier keys. An earlier word can then receive a large weight specifically for the prediction that needs it.

### How does a repeated token tell where it is? {#position-frequency}

Read “the cat chased the bird.” The two occurrences of *the* look up the same embedding row. It makes no difference whether that row was learned from a million occurrences or ten. Frequency affects how often the row receives a training signal. It never supplies the position of this particular occurrence. Position indices \(1\) and \(4\) arrive separately.

Consider one rotary coordinate pair with angular frequency \(\omega\), and hold both unrotated content vectors fixed at \((1,0)^\top\). A query at \(t\) and a key at \(j\) have score proportional to \(\cos((j-t)\omega)\). Shifting both positions by 10 leaves that number unchanged. Shifting only the key by one generally changes it. Actual content vectors can change the score even at a fixed offset.

There is a limit to what one rotating pair distinguishes. With \(\omega=\pi/2\), offsets \(0\) and \(4\) have the same phase. A second pair rotating at \(\pi/4\) has opposite phases at those offsets. The learned dot product can combine the pairs. Distinguishing these two offsets shows what the representation permits. Accurate prediction at lengths beyond training still requires an empirical check.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-order-and-permutation" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-order-and-permutation">Exercise 5.1.</a></strong> For a sequence permutation matrix \(P\), compare \(P(X+H)\) with \(PX+H\), where row \(t\) of \(H\) is its absolute position vector. When are they identical?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Expand \(P(X+H)\). The token rows \(PX\) occur on both sides. Which two position matrices remain to be compared?

</details>

<details markdown="1">
<summary>Solution</summary>

Distribute the permutation to obtain \(P(X+H)=PX+PH\). Subtract \(PX+H\). The difference is \(PH-H\), which vanishes precisely when the permutation leaves the position table invariant. For a swap of rows 1 and 2 with position vectors \(h_1,h_2\), the differences are \(h_2-h_1\) in the first row and \(h_1-h_2\) in the second. Equal vectors make that swap invisible. Distinct position vectors distinguish the two arrangements.

</details>

</li>

<li id="exercise-repeated-lookup" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-repeated-lookup">Exercise 5.2.</a></strong> For the prefix \(BB\), suppose the loss gradients at its two embedding inputs are \((2,-1)\) and \((-1,4)\). Compute the gradient on each row of \(E_*\) through this lookup, with a separate output matrix.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write \(S_{BB}\) and multiply \(S_{BB}^\top G\).

</details>

<details markdown="1">
<summary>Solution</summary>

Column one of \(S_{BB}\) is zero, so the \(A\) row receives \((0,0)\). The two ones in column two select both gradient rows for \(B\), giving \((2,-1)+(-1,4)=(1,3)\). Equivalently, changing the first coordinate of \(e_B\) perturbs both first-coordinate inputs by the same amount, and their directional derivatives add.

</details>

</li>

<li id="exercise-rotary-sign" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-rotary-sign">Exercise 5.3.</a></strong> Take \(q=(1,0)^\top\), \(k=(0,1)^\top\) and \(\omega=\pi/2\). Evaluate \((R_tq)^\top(R_sk)\) at \(t=2,s=1\) and after shifting both positions by three. What happens if only \(s\) changes to 2 in the original pair?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

For a phase difference \(\delta=(s-t)\omega\), compute the first coordinate of \(R(\delta)k\).

</details>

<details markdown="1">
<summary>Solution</summary>

Rotating \((0,1)^\top\) gives \((-\sin\delta,\cos\delta)^\top\). Dotting with \(q\) extracts \(-\sin\delta\). For \((2,1)\) the difference is \(-\pi/2\), giving 1. At \((5,4)\) it is still \(-\pi/2\), giving 1 again. At \((2,2)\) the difference is zero, giving 0. This choice of unequal vectors detects the sign convention in \(s-t\), which a cosine-only example would hide.

</details>

</li>

<li id="exercise-position-intervention" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-position-intervention">Exercise 5.4.</a></strong> At \(\omega=\pi/4\), take \(q=k=(1,0)^\top\). Compute the unscaled rotated dot product for \((t,j)=(5,3),(15,13),(5,1)\). Can this one scalar recover the two absolute positions?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Replace each ordered pair by its signed difference before taking a cosine.

</details>

<details markdown="1">
<summary>Solution</summary>

The three offsets are \(-2,-2,-4\). Their scores are \(\cos(-\pi/2)=0,\ 0,\ \cos(-\pi)=-1\). The first two scores agree because a common shift cancels. Different offsets can also share a cosine. Recovering an absolute position or even every signed offset from this scalar is impossible.

</details>

</li>

</ol>

<p class="tf-onward">Position and content now enter the score. Its scale and the number of competing tokens determine the resulting weight. <a href="../one-attention-head/">One attention head, worked by hand →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-attn"><a href="https://arxiv.org/abs/1706.03762">Vaswani et al. (2017), “Attention is all you need,” §§3.1–3.5</a></li>
<li id="source-rope"><a href="https://arxiv.org/abs/2104.09864">Su et al., RoFormer, §3 on rotary position embeddings</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture2.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 2 on rotary position embeddings</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
