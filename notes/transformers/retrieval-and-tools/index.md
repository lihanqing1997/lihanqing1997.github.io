---
layout: note-detail
breadcrumb_child_label_en: "19. Retrieval, tool calls, and the agent loop"
breadcrumb_child_label_fr: "19. Recherche documentaire, appels d’outils et boucle de l’agent"
breadcrumb_child_label_zh: "19. 检索、工具调用与智能体循环"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/serving-and-cache/"
note_next_url: "/notes/transformers/benchmark-estimands/"
note_template: unified-v1
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Trace a request through retrieval, model generation, and tool execution, and decompose a system’s error into measurable conditional rates.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="evaluate" lab_label="Lab 6 · Paired evaluation" %}
{:/nomarkdown}

Fix the decoder weights \(\theta\) and a user question \(x\). One assistant answers directly from \(p_\theta(y\mid x)\). Another retrieves a passage \(d\) and answers from \(p_\theta(y\mid x,d)\). Even with the same weights, supplying a different input can change the answer.

Before the search runs, the passage itself may be uncertain. How do we obtain the probability of an answer \(y\) when we know the question but do not yet know which passage the system will return?

### Conditioning on retrieved material {#conditioning-on-retrieved-material}

In *retrieval-augmented generation* (RAG), a program searches a collection of documents and gives the generator passages as additional input. The retrieval system maps a question \(x\) to passages \(d\) from a corpus. One construction marginalizes over passages:
\[
p(y\mid x)\approx\sum_{d\in \mathcal D_k(x)}\tilde p_\eta(d\mid x)\,p_\theta(y\mid x,d).
\]
Here \(\mathcal D_k(x)\) is the set of \(k\) retrieved passages and \(\tilde p_\eta(d\mid x)\) is the retrieval weight for passage \(d\), normalized so the weights sum to one on this set. Another common system concatenates the returned passages and calls \(p_\theta(y\mid x,d_1,\ldots,d_k)\) once. These are different conditioning mechanisms. **Updating the external corpus can change an answer even when the model weights \(\theta\) stay fixed.** <a href="#source-rag" aria-label="Source 1">[1]</a>

\begin{example}[[Worked example 19.1 (Finding evidence and using it).](#retrieval-decomposition){: .note-permalink}]
Let \(H\) be the event that the retrieved context contains the needed evidence and \(C\) a correct answer. Suppose \(P(H)=0.7\), \(P(C\mid H)=0.9\), and \(P(C\mid H^c)=0.2\). Conditioning on whether retrieval succeeds gives
\[
P(C)=P(H)P(C\mid H)+P(H^c)P(C\mid H^c)=0.7(0.9)+0.3(0.2)=0.69 .
\]
Raising retrieval success to 0.8 with both conditional rates fixed would yield 0.76. This is a conditional projection. A different retriever might change the quality of the retrieved contexts within \(H\), so its achieved improvement needs measurement.
\end{example}
{: #retrieval-decomposition data-result-number="19.1"}

### One missing document as a latent variable {#retrieval-as-a-random-variable}

Let a retriever draw one passage \(D\) before asking the model to answer. For a fixed question \(x\) it returns \(d_1\) with probability \(0.7\) and \(d_2\) with probability \(0.3\). Suppose \(P(Y=a\mid x,d_1)=0.9\) and \(P(Y=a\mid x,d_2)=0.2\). Before observing the passage the answer probability is \(0.7(0.9)+0.3(0.2)=0.69\). If we learn that this call returned \(d_2\), the relevant probability becomes \(0.2\). This calculation averages over a real source of randomness in the specified procedure.

If another system always concatenates both passages, the model receives a different input. Neither \(0.69\) nor the two individual conditional probabilities determine \(P(Y=a\mid x,d_1,d_2)\). To estimate that quantity, run the model with both passages present. Their evidence can complement or contradict each other.

For a calculator call, let \(A_t\) be the expression selected at step \(t\) and \(O_t\) the returned number. If the calculator computes a deterministic function \(f\), then \(O_t=f(A_t)\). Knowing \(f\) is exact resolves the arithmetic *given* \(A_t\). We still need to know whether the model selected the expression the question called for.

### A calculator call, step by step {#a-calculator-call-step-by-step}

For “What is \(137\times29\)?”, suppose the model emits a structured calculator request with expression \(137\times29\). An external program returns \(3973\), and the application appends that observation to the conversation. The next model call conditions on the observation and writes the answer. Let \(H_t\) be the conversation history before the call. In the general case the tool can also be random. The selected action, returned observation, and updated history are
\[
A_t\sim\pi_\theta(\cdot\mid H_t),\quad O_t\sim P_{\mathrm{tool}}(\cdot\mid A_t),\quad
H_{t+1}=(H_t,A_t,O_t).
\]
The model can choose the wrong expression, the environment can return an error, or the final response can mistranscribe the returned value. Logging the action, observation, and final answer identifies different failure stages. A controller runs this loop, supplies context, and decides when the task is finished. <a href="#source-agents" aria-label="Source 2">[2]</a>

### Extending the input beyond text {#extending-the-input-beyond-text}

A simple visual-language interface maps image patches through a vision encoder and a learned projection \(W\). If patch features form \(Z\in\mathbb R^{m\times d_v}\), then \(ZW\in\mathbb R^{m\times d}\) can be concatenated with \(T\) text embeddings of width \(d\). The language model conditions on \(m+T\) input positions in this construction. Model families differ in how they encode and fuse modalities. This projection model is documented in visual instruction tuning. <a href="#source-vision" aria-label="Source 3">[3]</a>

### Which questions are worth a retrieval call? {#when-to-retrieve}

Suppose a direct answer and a retrieval-assisted answer can both be tested on each question. Let \(s_0(x)\) and \(s_1(x)\) be their success probabilities, \(c(x)\) the extra cost of retrieval, and \(\lambda>0\) the price of one cost unit measured in expected correct answers. For the same question, the extra expected success must pay for the call. Comparing the two utilities gives
\[
\text{retrieve at }x\quad\Longleftrightarrow\quad s_1(x)-s_0(x)>\lambda c(x).
\]
A question the model finds difficult is a good candidate only when the available documents can actually help.

For a worked example, let routine and specialist questions be equally common. Direct success is \(0.9\) and \(0.3\), respectively. Retrieval gives \(0.92\) and \(0.65\) and costs \(0.08\) in utility in each case. Retrieve only for specialist questions. Expected utility is then \((0.90+0.65-0.08)/2=0.735\), compared with \(0.60\) for direct answers throughout and \(0.705\) for always retrieving. To estimate the conditional gains, evaluate both procedures on common questions or randomize tool access within question type.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-conditional-tool-success" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-conditional-tool-success">Exercise 19.1.</a></strong> Suppose correct tool selection, correct arguments given that selection, and a faithful final answer given both occur at rates \(0.9,0.8,0.95\). What is the probability all three succeed? Would that number alone determine overall answer accuracy?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Apply the conditional chain rule. Consider whether an answer could be correct by coincidence on another path.

</details>

<details markdown="1">
<summary>Solution</summary>

Let \(S\) denote correct tool selection, \(A\) correct arguments and \(F\) faithful transcription on the fully correct path. The three reported numbers are \(P(S)\), \(P(A\mid S)\) and \(P(F\mid S,A)\). Multiplying the conditional factors gives \(P(S,A,F)=0.9(0.8)(0.95)=0.684\). This is an application of the chain rule.

Write \(G=S\cap A\cap F\) for the fully correct tool path and \(C\) for a correct final answer. If \(P(C\mid G)=1\) and \(q=P(C\mid G^c)\), then \(P(C)=0.684+0.316q\). Without \(q\) the compatible accuracy ranges from \(0.684\) to 1. For example, a model might solve the problem mentally following a failed tool call.

</details>

</li>

<li id="exercise-retriever-reversal" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-retriever-reversal">Exercise 19.2.</a></strong> A new retriever raises \(P(H)\) from \(0.7\) to \(0.8\) but lowers \(P(C\mid H)\) from \(0.9\) to \(0.8\) by returning more distracting text along with the evidence. Keep \(P(C\mid H^c)=0.2\). Compare overall accuracy to example 19.1.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write the law of total probability for the old and new retrievers separately.

</details>

<details markdown="1">
<summary>Solution</summary>

The original accuracy is \(0.7(0.9)+0.3(0.2)=0.69\). With the new retriever it is \(0.8(0.8)+0.2(0.2)=0.68\). Evidence availability increased, but success conditional on having evidence fell. With the new hit rate fixed at 0.8, breaking even would require \(0.8q+0.2(0.2)=0.69\), or \(q=0.8125\). Measuring only retrieval recall would miss the loss on the downstream task.

</details>

</li>

<li id="exercise-loop-cost" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-loop-cost">Exercise 19.3.</a></strong> A calculator call succeeds independently with probability \(0.8\). Permit one retry after failure and stop after the first success. Compute the probability of obtaining a result and the expected number of calls. What if a formatting error forces a retry to repeat the same failure?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

A second call is made only after the first fails. Check separately where independence enters.

</details>

<details markdown="1">
<summary>Solution</summary>

A first-call failure has probability \(0.2\), so the expected call count is \(1+0.2=1.2\). Under independent failures the chance of no result is \(0.2^2=0.04\), giving success probability \(0.96\). With perfectly repeated failures the expected count is still 1.2 but success stays at \(0.8\). A retry rule changes cost even when it supplies no new chance of success.

</details>

</li>

<li id="exercise-tool-selection" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-tool-selection">Exercise 19.4.</a></strong> In the system above, deployed logs show \(65\%\) accuracy among questions sent to retrieval and \(90\%\) among questions answered directly. Does subtracting the observed rates estimate the effect of retrieval on specialist questions? Compute that effect and the overall change relative to answering every question directly.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

List the type of question in each logged group, then compare potential procedures within one type.

</details>

<details markdown="1">
<summary>Solution</summary>

All retrieved questions are specialist and all direct questions are routine. The observed difference \(0.65-0.90=-0.25\) mixes two procedure choices with two difficulty levels. On specialist questions the gain is \(0.65-0.30=0.35\). The deployment accuracy rises from \(0.60\) to \((0.90+0.65)/2=0.775\), a gain of \(0.175\). Its increase in utility is smaller by \(0.5(0.08)=0.04\).

</details>

</li>

</ol>

<p class="tf-onward">A tool policy changes which questions enter each group. The evaluation chapter specifies the unit before comparing systems. <a href="../benchmark-estimands/">Benchmark estimands and paired uncertainty →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-rag"><a href="https://arxiv.org/abs/2005.11401">Lewis et al. (2020), retrieval-augmented generation, §2</a></li>
<li id="source-agents"><a href="https://www.anthropic.com/engineering/managed-agents">Anthropic Engineering (April 2026), “Scaling Managed Agents,” sections on session, harness and sandbox</a></li>
<li id="source-vision"><a href="https://arxiv.org/abs/2304.08485">Liu et al. (2023), visual instruction tuning, §4 on the projection into language-model inputs</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/syllabus/">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 6 on tool use and retrieval</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
