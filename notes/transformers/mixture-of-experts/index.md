---
layout: note-detail
breadcrumb_child_label_en: "12. Sparse routing and mixture-of-experts models"
breadcrumb_child_label_fr: "12. Routage parcimonieux et mélanges d’experts"
breadcrumb_child_label_zh: "12. 稀疏路由与混合专家模型"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/scaling-laws/"
note_next_url: "/notes/transformers/instruction-tuning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Follow one token through a sparse expert layer and distinguish the costs associated with active weights, total weights, and routing.</p>

{::nomarkdown}
{% include transformers-study-links.html %}
{:/nomarkdown}

A dense feed-forward layer applies one function to every token vector \(x\). Suppose we can store \(E\) functions \(f_1,\ldots,f_E\) but can evaluate only \(k=2\) for a given \(x\). Which two should we use?

A *mixture-of-experts* (MoE) layer learns a routing score \(s_e\) for each expert \(e\). The scores choose a set \(I(x)\) of experts, whose returned vectors \(f_e(x)\) are combined. Two tokens in the same sentence can choose different sets.

### Replacing the feed-forward sublayer {#replacing-the-feed-forward-sublayer}

Recall the rowwise feed-forward map in <a href="../a-decoder-block/">chapter 8</a>. Keep the attention sublayer and replace one feed-forward map by \(E\) alternatives \(f_1,\ldots,f_E:\mathbb R^d\to\mathbb R^d\). Each \(f_e\) is an *expert*, a trainable feed-forward network. Write the token vector \(x\in\mathbb R^d\) as a column. A *router* with weight matrix \(W_r\in\mathbb R^{E\times d}\) computes \(s=W_rx\). Entry \(s_e\) is the score for sending this token to expert \(e\). Different tokens in one sentence can use different experts. <a href="#source-moe" aria-label="Source 1">[1]</a>

\begin{definition}[[Definition 12.1 (A top-\(k\) expert layer).](#top-k-routing){: .note-permalink}]
Let \(I(x)\) contain the indices with the \(k\) highest scores. Under normalization within the selected set, the *gate weight* \(g_e(x)\) multiplies expert \(e\)'s output. The resulting layer output is \(F(x)\):
\[
g_e(x)=\frac{e^{s_e}}{\sum_{j\in I(x)}e^{s_j}}\quad(e\in I(x)),\qquad
F(x)=\sum_{e\in I(x)}g_e(x)f_e(x).
\]
Actual architectures can use different scores, gate normalization, and always-active shared experts. This is an average of *hidden vectors*. The final vocabulary probabilities come after later layers and a separate softmax.
\end{definition}
{: #top-k-routing data-result-number="12.1"}

\begin{example}[[Worked example 12.2 (Two of three experts).](#routing-arithmetic){: .note-permalink}]
Let the exponentiated router scores be \((4,2,1)\), \(k=2\), \(f_1(x)=(3,0)\), \(f_2(x)=(0,3)\). Here \(I(x)=\{1,2\}\) and \((g_1,g_2)=(4/6,2/6)\). The first expert contributes \((2/3)(3,0)=(2,0)\) and the second contributes \((1/3)(0,3)=(0,1)\). Adding the two vectors gives \(F(x)=(2,1)\). The third expert’s weights can be stored even though this token triggers no evaluation of \(f_3\). If every token selects the same two experts, the unused capacity contributes little and the busiest devices can dominate latency.
\end{example}
{: #routing-arithmetic data-result-number="12.2"}

### What does a selected router score learn? {#differentiate-selected-router}

Consider a region of score space on which the selected indices stay the same, with no tie at the boundary. Hold expert outputs fixed. For \(j\) in the selected set, differentiating the normalized sum gives

\[
\frac{\partial F}{\partial s_j}=\sum_{e\in I} f_e(x)g_e(\mathbf1\{e=j\}-g_j)=g_j\big(f_j(x)-F(x)\big).
\]

This has the same form as the <a href="../one-attention-head/#what-a-larger-score-actually-changes">attention derivative</a>. A larger score moves the layer output toward that expert. In the numerical example \(F=(2,1)\) and \(g_1=2/3\), so the direction is \((2/3,-2/3)\). If the loss gradient on \(F\) is \(u\), the scalar score gradient is the dot product of \(u\) with that direction.

If \(j\notin I(x)\) and a small change to \(s_j\) leaves \(I(x)\) fixed, then \(\partial F/\partial s_j=0\). In the top-1 case, even the selected expert \(e\) has constant gate \(g_e=e^{s_e}/e^{s_e}=1\) under this rule. At a score crossing the chosen expert can change, so the local derivative need not describe the change across the crossing. Other routing rules keep the gate from a full softmax or add a separate load-balancing loss.

### Counting capacity and compute {#counting-capacity-and-compute}

Suppose all experts have \(P_e\) weights and all remaining components together have \(P_s\) weights used by every token. A simplified count gives
\[
P_{\mathrm{total}}=P_s+EP_e,\qquad P_{\mathrm{active}}=P_s+kP_e .
\]
For \(P_s=2\) billion, \(E=8,k=2,P_e=1\) billion, the model stores 10 billion parameters and uses 4 billion per token under this accounting. Serving still incurs attention, moving each token to its selected experts, and loading the weights. **Each token uses only \(k\) routed experts, but a batch of tokens can use many more.** DeepSeek-V3 gives a real case in <a href="../reading-deepseek/">chapter 23</a>. <a href="#source-v3" aria-label="Source 2">[2]</a>

### Can a balanced router still overload an expert? {#capacity-overflow}

Four tokens arrive together. Each independently chooses expert 1 or 2 with equal probability, and each expert has capacity for exactly two tokens in this batch. Both expected loads are two. How often does a token actually exceed capacity?

If \(N\sim\mathrm{Binomial}(4,1/2)\) goes to expert 1, the loads are \(N\) and \(4-N\). The total excess above capacity is \((N-2)_++(2-N)_+=|N-2|\), with \(a_+=\max(a,0)\). The five possible values of \(N\) have probabilities \((1,4,6,4,1)/16\). Thus \(P(\text{any excess})=10/16\) and \(\mathbb E|N-2|=12/16\) token per batch. Perfectly balanced expected usage coexists with frequent overflow. A real implementation must specify whether excess tokens wait, take an alternative route, or skip expert processing.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-batch-expert-coverage" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-batch-expert-coverage">Exercise 12.1.</a></strong> For four tokens independently choosing one of eight equiprobable experts, compute the expected number of distinct experts used.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

For each expert, introduce an indicator for receiving at least one token.

</details>

<details markdown="1">
<summary>Solution</summary>

For expert \(e\) define \(I_e=1\) if at least one of the four tokens chooses it. Each token misses \(e\) with probability \(7/8\), and their choices are independent, so \(P(I_e=1)=1-(7/8)^4\). Sum indicators rather than enumerating ordered assignments:

\[
\mathbb E\!\left[\sum_{e=1}^8 I_e\right]=8\big[1-(7/8)^4\big]\simeq3.31.
\]

This is below 4 because some tokens collide. Linearity permits dependent indicators across experts. Independence *across tokens* was used to raise \(7/8\) to the fourth power.

</details>

</li>

<li id="exercise-routing-boundary" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-routing-boundary">Exercise 12.2.</a></strong> A token has exponentiated scores \((4,2,1)\) with \(k=2\). Give the third expert output \((0,-3)\). Raise only its mass to 3, holding the expert outputs in example 12.2 fixed. Find the new output and explain why a local derivative at mass 1 misses this change.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Find the selected indices again before renormalizing.

</details>

<details markdown="1">
<summary>Solution</summary>

At masses \((4,2,3)\) the selected indices are 1 and 3, with gates \(4/7\) and \(3/7\). Expert 1 contributes \((4/7)(3,0)=(12/7,0)\). Expert 3 contributes \((3/7)(0,-3)=(0,-9/7)\). Their sum is \((12/7,-9/7)\). Starting at mass 1, small changes to the third score do not affect either selected mass. Increasing it past 2 crosses a routing boundary and changes the function being evaluated.

</details>

</li>

<li id="exercise-expert-hotspot" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-expert-hotspot">Exercise 12.3.</a></strong> Two devices hold one expert each. In a 100-token batch each token chooses one expert. Each device can process ten tokens per time unit and both start together. Compare a 50/50 split with a 90/10 split, ignoring communication.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the finishing time of each device. The batch finishes when the slower device finishes.

</details>

<details markdown="1">
<summary>Solution</summary>

Let \(n_1,n_2\) be the token counts on the two devices. Their finishing times are \(n_1/10\) and \(n_2/10\), so the batch time is \(t(n_1,n_2)=\max(n_1,n_2)/10\). The two splits give \(t(50,50)=5\) and \(t(90,10)=9\). Both evaluate \(n_1+n_2=100\) token–expert pairs. The \(9/5=1.8\) time ratio arises from the busiest device.

</details>

</li>

<li id="exercise-correlated-routing" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-correlated-routing">Exercise 12.4.</a></strong> Keep the two experts and the marginal \(1/2\) assignment probabilities above. Now suppose all four tokens in each batch share the same topic and always choose the same expert. How do mean load and expected excess change?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Enumerate the two possible load vectors before averaging.

</details>

<details markdown="1">
<summary>Solution</summary>

The load vectors are \((4,0)\) and \((0,4)\), equally likely. Each expert still averages two tokens, but every batch exceeds capacity by two. Expected excess rises from \(0.75\) to \(2\). Recording only long-run expert shares would hide this difference in batch-level routing dependence.

</details>

</li>

</ol>

<p class="tf-onward">Pretraining determines a base model. The next chapter asks which parts of a conversation should teach it how to answer. <a href="../instruction-tuning/">Instruction tuning, response masks, and LoRA →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-moe"><a href="https://arxiv.org/abs/2101.03961">Fedus, Zoph and Shazeer, Switch Transformers, §2</a></li>
<li id="source-v3"><a href="https://arxiv.org/abs/2412.19437">DeepSeek-AI (2024), DeepSeek-V3 technical report, §§2–5 and Table 1</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/slides/fall26-cme295-lecture2.pdf">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 2 on mixtures of experts</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
