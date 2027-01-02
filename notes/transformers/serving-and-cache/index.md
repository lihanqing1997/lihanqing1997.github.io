---
layout: note-detail
breadcrumb_child_label_en: "18. Prefill, KV caching, and efficient attention"
breadcrumb_child_label_fr: "18. Préremplissage, cache clés-valeurs et calcul efficace de l’attention"
breadcrumb_child_label_zh: "18. 预填充、键值缓存与高效注意力"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/decoding/"
note_next_url: "/notes/transformers/retrieval-and-tools/"
note_template: unified-v1
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Calculate the key–value cache size \(M_{\mathrm{KV}}\) in bytes and separate first-token latency from the time per additional token.
{: .note-learning-goal}

{::nomarkdown}
{% include transformers-study-links.html lab="cache" lab_label="Lab 5 · Caching" experiment="cache-explorer" experiment_label="Size the cache" %}
{:/nomarkdown}

A decoder has processed the prompt \(x_{1:T}\) and now receives \(x_{T+1}\). At a given layer, let \(k_j,v_j\) be the *key* and *value* at position \(j\). At fixed weights, a deterministic causal decoder gives the same \(k_j,v_j\) on both prefixes for every \(j\le T\), provided the position IDs and masks on the shared prefix agree.

The *key–value cache* stores these pairs \((k_j,v_j)\) at each layer. **The new query \(q_{T+1}\) must still decide how much weight to give each old value \(v_j\).**

### Why the old rows can be reused {#why-the-old-rows-can-be-reused}

At layer \(\ell\) of a deterministic causal decoder, appending token \(T+1\) leaves the representations of the prefix \(1{:}T\) unchanged. This follows by the causal induction in <a href="../causal-multi-head-attention/#exercise-causal-induction">chapter 7</a>, with fixed weights and consistent position IDs. In one head suppress the layer index and write \(q=q_{T+1}\). Append the new pair \((k_{T+1},v_{T+1})\) to the cache. Its output is
\[
o_{T+1}=\frac{\sum_{j=1}^{T+1}e^{q^\top k_j/\sqrt{d_k}}v_j}
{\sum_{j=1}^{T+1}e^{q^\top k_j/\sqrt{d_k}}}.
\]
Past queries are unnecessary for this new row. Its weights still depend on all accessible keys. A cache for one prefix cannot simply be reused for an edited prefix after the first differing position.

### One cached step, with actual rows {#one-cached-step}

Take the miniature decoder on the prefix \(AB\). Its final prompt row has already supplied the probabilities for the first generated token. Suppose that token is \(B\). In this single layer, \(k_1=k_2=0\), \(v_1=(1,0)\), and \(v_2=(0,1)\). The new row has \(q_3=k_3=0\) and \(v_3=(0,1)\). All three accessible scores are now zero, so

\[
o_3=\tfrac13[(1,0)+(0,1)+(0,1)]=(1/3,2/3),\qquad h_3=o_3+(0,1)=(1/3,5/3).
\]

This agrees with rerunning <a href="../from-prompt-to-probabilities/#exercise-capacity-of-the-decoder">the entire \(ABB\) prefix</a>. We reused the first two keys and values, but none of the row-2 attention weights. Those weights sum over two positions, whereas row 3 has a new denominator over three. With nonzero score projections even the relative weighting of two old keys can change for the new query.

Now append another token. At this point the cache contains three keys and three values per head. A fourth query compares against four keys including its own. For \(m\) emitted tokens the initial prompt computation supplies the first token's distribution, so only \(m-1\) additional decoder calls are needed to obtain the other \(m-1\) distributions when stopping at that horizon.

\begin{definition}[KV cache size for conventional attention]\label{kv-memory}
For batch size \(B\), \(L\) layers, \(T\) cached tokens per sequence, \(H_{\mathrm{kv}}\) key–value heads, key and value widths both \(d_h\), and \(b\) bytes per scalar, the uncompressed payload is
\[
M_{\mathrm{KV}}=2BLTH_{\mathrm{kv}}d_h b\quad\text{bytes}.
\]
The factor 2 counts keys and values. This excludes model weights, allocator overhead, and temporary activations. With grouped-query attention, several query heads share a key–value head. <a href="#source-gqa" aria-label="Source 1">[1]</a>
\end{definition}

\begin{workedexample}[Halving or multiplying a resource]\label{cache-bytes}
For one sequence (\(B=1\)), take \(L=32\) layers, \(T=4096\) cached positions, and \(H_{\mathrm{kv}}=8\) key–value heads. Each head has width \(d_h=128\), and each scalar occupies \(b=2\) bytes. Then \(M_{\mathrm{KV}}=536{,}870{,}912\) bytes \(=512\) MiB. Doubling the context length \(T\) doubles \(M_{\mathrm{KV}}\). Holding \(T=4096\) and changing \(H_{\mathrm{kv}}\) from 8 to 32 instead multiplies \(M_{\mathrm{KV}}\) by four, giving 2 GiB. This counts a conventional cache. Latent-attention designs such as DeepSeek’s retain a different representation. <a href="#source-v3" aria-label="Source 3">[3]</a>
\end{workedexample}

### Prefill, decode, and two measures of speed {#prefill-decode-and-two-measures-of-speed}

During *prefill* the prompt is known. Many rows can be processed concurrently. Dense attention forms \(T(T+1)/2\) causal score pairs per head. At a decode step, the next token depends on the previous draw. With a cache it needs only one new query row and roughly \(T\) comparisons per head. It must still read the old keys and values. FlashAttention reorganizes the dense computation into blocks to reduce memory traffic while preserving the attention operation up to floating-point order. <a href="#source-flash" aria-label="Source 2">[2]</a>

Let \(a\) be the time to the first generated token and \(d\) the mean time per subsequent token, both in seconds. The completion time for \(m\ge1\) tokens is approximately \(t(m)=a+(m-1)d\). Reducing \(a\) saves the same time per request. Reducing \(d\) by 0.01 seconds saves about \((m-1)0.01\) seconds, so long outputs benefit most. Batching can raise the number of tokens served per second while individual requests wait longer.

### Precision changes the byte count {#precision-changes-the-byte-count}

Storing \(N\) weights in \(b_w\) bits ideally uses \(Nb_w/8\) bytes. A seven-billion-weight model uses 14 GB at 16 bits and 3.5 GB at 4 bits in this idealized count. An affine quantizer approximates a scalar weight by \(w\simeq s(q-z_0)\), with scale \(s\), integer code \(q\), and zero point \(z_0\). Actual formats also store scales and may keep some arrays at higher precision. **Quantizing weights alone leaves the KV-cache formula unchanged.** To evaluate the trade-off, measure accuracy, memory, and latency at the same sequence length and batch size.

### How can we normalize attention before seeing the last key? {#online-softmax}

For one new query, a block of keys supplies scores \(s_j\) and values \(v_j\). For that block keep the maximum score \(m\), the scaled mass \(z=\sum_j e^{s_j-m}\), and the scaled value sum \(u=\sum_j e^{s_j-m}v_j\). For a block containing at least one unmasked score, with all unmasked scores finite, its attention output is \(u/z\). If a later block contains a larger score, both previous sums must be rescaled.

\begin{proposition}[Merging two attention blocks]\label{merging-softmax-blocks}
Let \((m_1,z_1,u_1)\) and \((m_2,z_2,u_2)\) summarize two disjoint blocks for the same query, each with at least one unmasked entry and all unmasked scores finite. Masked entries contribute zero mass. At the common maximum \(m=\max(m_1,m_2)\), their combined summaries satisfy
\[
z=e^{m_1-m}z_1+e^{m_2-m}z_2,\qquad
u=e^{m_1-m}u_1+e^{m_2-m}u_2 .
\]
\end{proposition}

\begin{proof}\label{proof-online-softmax}
Within block \(b\), each \(e^{s_j-m_b}\) multiplied by \(e^{m_b-m}\) becomes \(e^{s_j-m}\). Sum over both blocks, once with and once without the factor \(v_j\). The resulting \(u/z\) is ordinary softmax attention across their union.
\end{proof}

For scores \((0,\log 3)\) and values \((2,10)\), the two singleton summaries are \((0,1,2)\) and \((\log3,1,10)\). The first block is rescaled by \(1/3\), giving \((2/3+10)/(1/3+1)=8\). Averaging the two block outputs would give \(6\). This identity underlies tiled exact attention. Tiling avoids storing every pairwise score in main GPU memory. Every allowed query–key pair still contributes. <a href="#source-flash">Dao et al., §3</a>

### How can shared keys support different searches? {#shared-kv-heads}

For \(H_q=8\) query heads and \(H_{\mathrm{kv}}=2\) key–value heads, let queries 1–4 use the first key–value bank and queries 5–8 use the second. Every query still computes its own softmax because its \(q\) can differ. Only two banks of past keys and values are stored. The endpoints \(H_{\mathrm{kv}}=H_q\) and \(H_{\mathrm{kv}}=1\) give multi-head and multi-query attention. The intermediate case is grouped-query attention. <a href="#source-gqa">Ainslie et al., §2</a>

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<script type="module" src="../study.js"></script>
{:/nomarkdown}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-prefill-versus-decode}
Server A needs \(0.8\) s for the first token and \(0.02\) s per later token. Server B needs \(0.2\) s and \(0.04\) s respectively. At what response length do their completion times agree?

\begin{hint}
Equate the two affine functions of \(m-1\).
\end{hint}

\begin{solution}
Write \(t_A=0.8+0.02(m-1)\) and \(t_B=0.2+0.04(m-1)\). The first-token difference is \(0.6\) seconds in B's favor, while each later token saves \(0.02\) seconds on A. Equality requires \(0.02(m-1)=0.6\), so \(m-1=30\) and \(m=31\). Both take \(1.4\) seconds there. A single-token response favors B, whereas for \(m=101\) the times are \(2.8\) and \(4.2\) seconds. The model assumes constant average subsequent-token times and excludes queueing variation.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-cache-budget}
One device has exactly 2 GiB available for cache payload after reserving space for everything else. Use the dimensions in example 18.2. How many equally long 4,096-token sequences fit? What if context length doubles and \(H_{\mathrm{kv}}\) halves simultaneously?

\begin{hint}
First find bytes per sequence, then inspect the product \(TH_{\mathrm{kv}}\).
\end{hint}

\begin{solution}
At one sequence the stated cache uses 512 MiB; 2 GiB is 2,048 MiB. The largest integer batch size is therefore 4. Doubling \(T\) and halving \(H_{\mathrm{kv}}\) leaves the product \(TH_{\mathrm{kv}}\) constant, so the ideal cache payload per sequence and this batch bound are unchanged. The number of query-to-position comparisons can still increase. Memory capacity alone gives no guarantee about latency.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-prefix-edit}
Two requests start with \(A,B,A\) and \(A,B,B\). At which positions can their conventional per-layer keys and values safely be shared without examining numerical coincidences? What extra condition is needed if position IDs differ?

\begin{hint}
For each position \(j\), compare the two histories \(x_{1:j}\) and their position IDs. Which cached pairs \((k_j,v_j)\) have identical inputs at every layer?
\end{hint}

\begin{solution}
Write the two prefixes as \(x=(A,B,A)\) and \(x'=(A,B,B)\). They satisfy \(x_{1:2}=x'_{1:2}\) but \(x_3\ne x'_3\). With fixed weights, the same causal mask and the same position IDs, the keys \(k_1,k_2\) and values \(v_1,v_2\) agree at each layer. The pair \((k_3,v_3)\) requires a new computation. If the position IDs differ, identical tokens can produce different position-dependent keys. Sharing then requires agreement of the effective position encodings or a justified transformation between them.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-average-of-blocks}
A program averages per-block attention outputs with equal weights. Block 1 has scores \((0,0)\) and values \((3,3)\). Block 2 has score \(\log4\) and value \(0\). Find its error and the correct block weights.

\begin{hint}
Use the total unnormalized softmax mass in each block.
\end{hint}

\begin{solution}
The block outputs are \(3\) and \(0\), so the program returns \(1.5\). The block masses are \(2\) and \(4\), giving weights \(1/3\) and \(2/3\). Exact attention returns \(1\), so the error is \(+0.5\). Even equal block lengths would not generally make their masses equal.
\end{solution}
\end{exercise}
\begin{exercise}\label{exercise-masked-block}
Design a neutral summary for a fully masked block. How should it merge with one active block or with another fully masked block? What happens if the entire row is masked?

\begin{hint}
Branch on whether the mass is zero before computing any difference of maxima.
\end{hint}

\begin{solution}
Store an empty flag and zero mass and value sum. No finite maximum is needed in that state. If either input is empty, return the other summary without rescaling. Thus two empty inputs return an empty summary and an active input is unchanged. This is the correct identity because the omitted block contributes zero to both sums at any finite common maximum.

If every block is empty, the total mass is zero, so no probability distribution is defined by softmax. Handle that case before division according to the model's masking convention, for example by returning a zero output if specified. This rule avoids both \((-\infty)-(-\infty)\) and \(0/0\).
\end{solution}
\end{exercise}
\end{exercises}

<p class="tf-onward">Serving determines the cost of a model call. A retrieval or tool-using system may make several calls before returning one answer. <a href="../retrieval-and-tools/">Retrieval, tool calls, and the agent loop →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-gqa"><a href="https://arxiv.org/abs/2305.13245">Ainslie et al. (2023), grouped-query attention, §2</a></li>
<li id="source-flash"><a href="https://arxiv.org/abs/2205.14135">Dao et al. (2022), FlashAttention, §§2–3</a></li>
<li id="source-v3"><a href="https://arxiv.org/abs/2412.19437">DeepSeek-AI (2024), DeepSeek-V3 technical report, §§2–5 and Table 1</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture5.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 5 on KV caching and FlashAttention</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
