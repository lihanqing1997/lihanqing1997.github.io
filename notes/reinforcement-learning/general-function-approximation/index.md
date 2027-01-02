---
layout: note-detail
breadcrumb_child_label_en: "13. General function approximation and Bellman rank"
breadcrumb_child_label_fr: "13. Approximation générale et rang de Bellman"
breadcrumb_child_label_zh: "13. 一般函数逼近与贝尔曼秩"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/linear-mdps/"
note_next_url: "/notes/reinforcement-learning/policy-gradient-theorem/"
note_template: unified-v1
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#residuals">Bellman errors under policy-induced distributions</a></li><li><a href="#rank">Bellman rank</a></li><li><a href="#elimination">Optimistic elimination</a></li><li><a href="#pac">A finite-sample bound</a></li></ol></details>
{:/nomarkdown}

### 13.1  Bellman errors under policy-induced distributions {#residuals}

Consider a finite class \(\mathcal F\) of \(M\) candidate action-value sequences \(f=(f_1,\ldots,f_H)\). Assume deterministic start \(s_1\), \(A\) actions, rewards in \([0,1]\), \(0\le f_h\le H-h+1\), \(f_{H+1}=0\) and \(Q^*\in\mathcal F\). Let \(v_{f,h}=\max_a f_h(\cdot,a)\) and fix a greedy policy \(\pi_f\) using deterministic tie breaking.

\begin{definition}[[Definition 13.1 (Average Bellman error).](#v-error){: .note-permalink}]
Roll in with \(\pi_g\) for the first \(h-1\) actions, use \(\pi_f\) at stage \(h\), then observe \(R_h,S_{h+1}\). Define \[E_h(g,f)=\mathbb E[v_{f,h}(S_h)-R_h-v_{f,h+1}(S_{h+1})].\] Here \(R_h\) denotes the reward of stage \(h\). Only the distribution of \(S_h\) depends on \(g\).
\end{definition}
{: #v-error data-result-number="13.1"}

\begin{lemma}[[Lemma 13.2 (Optimism and a detectable error).](#telescoping){: .note-permalink}]
For all \(g\), \(E_h(g,Q^*)=0\). Also \[v_{f,1}(s_1)-J(\pi_f)=\sum_{h=1}^HE_h(f,f).\] Thus an optimistic \(f\) whose policy loses more than \(\epsilon\) has a diagonal error exceeding \(\epsilon/H\) at some stage.
\end{lemma}
{: #telescoping data-result-number="13.2"}

\begin{proof}
The optimal Bellman equation gives zero conditional mean at every state for \(Q^*\). On the diagonal each stage is evaluated under the same policy \(\pi_f\). The continuation terms telescope to the zero terminal value.
\end{proof}
{: data-proof-status="proof" #proof-telescoping}

### 13.2  Bellman rank {#rank}

\begin{definition}[[Definition 13.3 (V-type Bellman factorization).](#bellman-rank){: .note-permalink}]
Suppose \(E_h(g,f)=u_h(g)^\top w_h(f)\) with vectors in \(\mathbb R^d\), \(\|u_h(g)\|_2\le1\) and \(\|w_h(f)\|_2\le B\). The least common dimension under these norm bounds measures the rank of the family of error matrices.
\end{definition}
{: #bellman-rank data-result-number="13.3"}

For \(S\) states, take \(u_h(g)\) to be the state distribution at \(h\) and \(w_h(f)\) the vector of conditional mean residuals. This gives \(d=S\), \(B=H\sqrt S\). If all state distributions are mixtures of \(d\) fixed distributions, take the mixing weights and the mean residual under each component. The dimension can then be much smaller than the state count.

For a Q-type error one uses \(\pi_g\) through the action at \(h\) and evaluates \(f_h(S_h,A_h)-R_h-v_{f,h+1}(S_{h+1})\). This changes both the row distribution and how the errors can be estimated. The following analysis uses the V-type error.

### 13.3  Optimistic elimination {#elimination}

For a chosen \(g,h\), draw independent episodes following \(\pi_g\) up to stage \(h-1\), then select \(A_h\) uniformly. The same observations estimate an entire row. For each \(f\) average \[Z_f=A\,\mathbf1\{A_h=\pi_{f,h}(S_h)\}\,[v_{f,h}(S_h)-R_h-v_{f,h+1}(S_{h+1})].\] Cancelling the sampling probability gives \(\mathbb E Z_f=E_h(g,f)\) and \(|Z_f|\le AH\).

**Algorithm.** Start with every candidate. In each round select a survivor \(g\) maximizing \(v_{g,1}(s_1)\). Estimate its rows for all stages. If every estimated diagonal error is at most \(\epsilon/(2H)\), return \(\pi_g\). Otherwise choose a violating stage and retain only candidates with \(|\widehat E_h(g,f)|\le\alpha\).

### 13.4  A finite-sample bound {#pac}

\begin{theorem}[[Theorem 13.4 (Elimination under bounded rank).](#rank-pac){: .note-permalink}]
Let \(b=\epsilon/(4H)\), \(B>0\), \(\lambda=b^2/(2B^2)\), and choose a positive integer \(L\) such that \[L\log 2>d\log(1+L/(d\lambda)).\] Such an \(L\) exists by logarithmic growth. Set \(\alpha=b/\sqrt{8L}\) and \(T=HL+1\). Using a fresh batch of \[n=\left\lceil\frac{2A^2H^2}{\alpha^2}\log\frac{2MHT}{\delta}\right\rceil\] episodes per stage and round, the algorithm returns an \(\epsilon\)-optimal policy within \(nHT\) episodes with probability at least \(1-\delta\).
\end{theorem}
{: #rank-pac data-result-number="13.4"}

\begin{proof}
Condition on all previous rounds. Hoeffding and a union bound over \(MHT\) entries give absolute errors at most \(\alpha\) throughout the first \(T\) rounds. Hence \(Q^*\) survives. The selected \(g\) is optimistic and, at stopping, each true diagonal error is at most \(2b+\alpha\le\epsilon/H\). The telescoping lemma proves accuracy.

Fix a stage. If there were \(L\) eliminations at this stage, write \(u_i=u_h(g_i)\) and \(w_i=w_h(g_i)\) for the corresponding selected candidates. A violation gives \(u_i^\top w_i>b\). Survival gives \(|u_j^\top w_i|\le2\alpha\) for \(j<i\). Thus for \(G_i=\lambda I+\sum_{j<i}u_ju_j^\top\), \[\|w_i\|_{G_i}^2\le\lambda B^2+4L\alpha^2=b^2,\qquad \|u_i\|_{G_i^{-1}}^2>1.\] The second inequality is Cauchy–Schwarz. Every update more than doubles the determinant, yet the trace bound gives \[2^L<\frac{\det G_{L+1}}{\det G_1}\le(1+L/(d\lambda))^d,\] a contradiction. Summing the count over stages proves termination.
\end{proof}
{: data-proof-status="proof" #proof-rank-pac}

The bound pays for uniform random actions and separate batches at every stage. Its purpose is to isolate the role of rank. Realizability preserves an optimal candidate, while factorization bounds how many informative roll-in distributions can be encountered.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-13-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-13-1">Exercise 13.1.</a></strong> Why does the importance weight use only one action?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare the experiment to the definition of \(E_h(g,f)\).

</details>

<details markdown="1">
<summary>Solution</summary>

Both distributions follow \(\pi_g\) until \(S_h\). Only \(A_h\) is sampled differently. The reward and transition kernels agree conditional on the chosen action.

</details>

</li>

<li id="exercise-13-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-13-2">Exercise 13.2.</a></strong> Construct a rank-one factorization at the initial stage.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The starting law is fixed.

</details>

<details markdown="1">
<summary>Solution</summary>

Every row is identical. Take \(u_1(g)=1\) and \(w_1(f)\) equal to the common entry of column \(f\), bounded by \(H\).

</details>

</li>

<li id="exercise-13-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-13-3">Exercise 13.3.</a></strong> What fails without realizability if all candidate diagonal errors happen to be zero?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Consider a one-step problem and a wrong estimate of the unchosen action.

</details>

<details markdown="1">
<summary>Solution</summary>

A singleton candidate with predictions \((0.5,0)\) and true means \((0.5,1)\) has zero error on its greedy action but loses \(0.5\). The selected prediction need no longer be optimistic.

</details>

</li>

<li id="exercise-13-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-13-4">Exercise 13.4.</a></strong> Prove a variance bound sharper than the range bound used above.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Square the indicator.

</details>

<details markdown="1">
<summary>Solution</summary>

Conditional on a state, the match probability is \(1/A\). The squared residual is at most \(H^2\). Thus \(\mathbb E Z_f^2\le AH^2\), permitting a Bernstein bound with a leading linear dependence on \(A\).

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 8</a></li>
<li><a href="https://proceedings.mlr.press/v70/jiang17c.html">Jiang, Krishnamurthy, Agarwal, Langford and Schapire, Contextual Decision Processes with Low Bellman Rank Are PAC-Learnable</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
