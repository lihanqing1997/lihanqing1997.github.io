---
layout: note-detail
breadcrumb_child_label_en: "12. Linear Markov decision processes"
breadcrumb_child_label_fr: "12. Processus de décision markoviens linéaires"
breadcrumb_child_label_zh: "12. 线性马尔可夫决策过程"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/exploration-and-regret/"
note_next_url: "/notes/reinforcement-learning/general-function-approximation/"
note_template: unified-v1
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Use a linear transition representation to obtain a least-squares Bellman update and interpret its prediction error.
{: .note-learning-goal}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">Sources and further reading</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#model">Linear transition structure</a></li><li><a href="#regression">Least-squares value iteration</a></li><li><a href="#guarantee">Prediction error and policy loss</a></li><li><a href="#online">Optimism with shared trajectories</a></li></ol></details>
{:/nomarkdown}

### 12.1  Linear transition structure {#model}

Use an \(H\)-stage MDP with finite states, \(A\) actions, and rewards in \([0,1]\). The known features \(\phi(s,a)\in\mathbb R^d\) satisfy \(\|\phi(s,a)\|_2\le1\).

\begin{definition}[Linear MDP]\label{linear-mdp}
For each stage \(h\), assume a vector \(\theta_h\) and a vector of signed measures \(\mu_h\) such that \[r_h(s,a)=\phi(s,a)^\top\theta_h,\qquad P_h(x\mid s,a)=\phi(s,a)^\top\mu_h(x).\] The resulting transition rows must be probability vectors. Assume \(\|\theta_h\|_2\le\sqrt d\) and \(\|\sum_x\mu_h(x)v(x)\|_2\le\sqrt d\|v\|_\infty\) for every bounded \(v\).
\end{definition}

\begin{proposition}[Closure under one-step backups]\label{linear-closure}
For every continuation \(v\), define \(w_h(v)=\theta_h+\sum_x\mu_h(x)v(x)\). Then \[r_h+P_hv=\phi^\top w_h(v),\qquad \|w_h(v)\|_2\le\sqrt d(1+\|v\|_\infty).\] In particular \(Q_h^\pi\) is linear for every Markov policy, and \(Q_h^*\) is linear.
\end{proposition}

\begin{proof}\label{proof-linear-closure}
Substitute the two factorizations and apply the triangle inequality. Set \(v=V_{h+1}^\pi\) or \(V_{h+1}^*\). The maximum defining a state value can be nonlinear in the features while the next action-value backup remains linear.
\end{proof}

\begin{example}[Mixtures of anchors]\label{anchor-model}
Let \(\phi(s,a)\) be a probability vector on \(d\) latent indices. Conditional on index \(j\), use mean reward \(\theta_{hj}\) and transition distribution \(\mu_{hj}\). Marginalizing the index gives the model. One-hot features on state–action pairs recover the tabular case with \(d=SA\).
\end{example}

### 12.2  Least-squares value iteration {#regression}

Least-squares value iteration (LSVI) fits one regression per stage. For each \(h\) take an independent batch of \(n\) transitions. Condition on the design pairs \((s_i,a_i)\), with independent outcomes from their respective kernels. Write \(\phi_i=\phi(s_i,a_i)\) within each stage. Starting at \(\widehat V_{H+1}=0\), solve backward with \(\lambda>0\), \[\begin{aligned}\Lambda_h&=\lambda I+\sum_{i=1}^n\phi_i\phi_i^\top,\\ \widehat w_h&=\Lambda_h^{-1}\sum_{i=1}^n\phi_i[R_i+\widehat V_{h+1}(S_i')],\\ \widehat Q_h(s,a)&=[\phi(s,a)^\top\widehat w_h]_0^{H-h+1},\qquad\widehat V_h(s)=\max_a\widehat Q_h(s,a).\end{aligned}\] Here \([z]_l^u=\min(u,\max(l,z))\). The greedy policy is \(\widehat\pi\). Only the regression coefficients are estimated.
### 12.3  Prediction error and policy loss {#guarantee}

\begin{theorem}[A fixed-design guarantee]\label{lsvi-bound}
Put \(m=|\mathsf X|\), \(L_h=\max_{s,a}\|\phi(s,a)\|_{\Lambda_h^{-1}}\), and \(\beta=H\sqrt{\log(2Hm/\delta)/2}+H\sqrt{\lambda d}\). With probability at least \(1-\delta\), \[\|\widehat Q_h-(r_h+P_h\widehat V_{h+1})\|_\infty\le\beta L_h\quad(\forall h),\qquad \|V_1^*-V_1^{\widehat\pi}\|_\infty\le2\beta\sum_h L_h.\]
\end{theorem}

\begin{proof}\label{proof-lsvi-bound}
Condition on the later batches. Let \(w=w_h(\widehat V_{h+1})\). The centered targets \(\xi_i=R_i+\widehat V_{h+1}(S_i')-\phi_i^\top w\) are independent with ranges of length at most \(H\). For \(x=\phi(s,a)\), \[x^\top(\widehat w_h-w)=\sum_i(x^\top\Lambda_h^{-1}\phi_i)\xi_i-\lambda x^\top\Lambda_h^{-1}w.\] The squared coefficients sum to at most \(x^\top\Lambda_h^{-1}x\). Weighted Hoeffding and a union bound give the first term in \(\beta\). For the second use \(\sqrt\lambda\|w\|_2\le H\sqrt{\lambda d}\). Clipping cannot increase error to a target in the interval.

Taking maxima gives \(\|\widehat V_h-V_h^*\|_\infty\le\beta L_h+\|\widehat V_{h+1}-V_{h+1}^*\|_\infty\). Evaluating at the greedy action gives the same recursion with \(V^{\widehat\pi}\) in place of \(V^*\). Sum backward from zero and apply the triangle inequality.
\end{proof}

If \(\sum_i\phi_i\phi_i^\top\succeq n\kappa I\), then \(L_h\le(\lambda+n\kappa)^{-1/2}\). This condition covers every feature direction. Small empirical loss alone gives no such control.

### 12.4  Optimism with shared trajectories {#online}

Online LSVI with upper confidence bounds (LSVI-UCB) fits from past episodes and uses \[Q_{k,h}(s,a)=\left[\phi^\top\widehat w_{k,h}+\beta_k\|\phi\|_{\Lambda_{k,h}^{-1}}\right]_0^{H-h+1}.\] On an event bounding the untruncated prediction error by this bonus, backward induction gives optimism. The chosen action has Bellman residual at most twice the bonus, as in [Chapter 11](/notes/reinforcement-learning/exploration-and-regret/#optimism). For each stage the sum of squared leverage scores is bounded by the log determinant argument of [Chapter 10](/notes/reinforcement-learning/multi-armed-bandits/#regret) when \(\lambda\ge1\).

There is a dependence issue. The successor \(S'_{i,h}\) at stage \(h\) is also the input state at stage \(h+1\) in the same episode. Conditioning on the fitted continuation can reveal that successor. The independent-batch theorem does not justify the online radius. One approach covers the possible optimistic continuation functions by a finite net and controls the martingale deviations simultaneously on the net.

\begin{workedexample}[A prediction from two anchors]\label{worked-transfer}
Suppose the feature weights at a state-action pair are \((0.25,0.75)\) and the anchor transition laws give expected next values 2 and 6. The mixed expectation is \(0.25(2)+0.75(6)=5\). At reward one and discount 0.8 the Bellman target is \(1+0.8(5)=5\). The convex weights also ensure a valid probability mixture.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-12-1}
What is the bonus for one-hot features?

\begin{hint}
The Gram matrix is diagonal.
\end{hint}

\begin{solution}
Its diagonal entry for \((s,a)\) is \(\lambda+N_h(s,a)\). Therefore the bonus is \(\beta/\sqrt{\lambda+N_h(s,a)}\), which reduces to inverse square-root exploration in a tabular model.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-12-2}
Take \(\Lambda=\operatorname{diag}(101,1)\) and compare the radii at \(e_1,e_2,(e_1+e_2)/\sqrt2\).

\begin{hint}
Use \(x^\top\Lambda^{-1}x\).
\end{hint}

\begin{solution}
In units of \(\beta\), the radii are \(1/\sqrt{101},1,\sqrt{51/101}\). An unobserved component can dominate even a mixed direction.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-12-3}
Does linear realizability of \(Q^*\) imply a linear transition kernel for the same features?

\begin{hint}
Set all rewards to zero.
\end{hint}

\begin{solution}
With zero rewards \(Q^*=0\) belongs to any linear span. Give two different states identical features and different deterministic successors. Their transition rows cannot both equal the same linear combination.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-12-4}
Prove that a sup-norm net of mesh \(\eta\) for continuation values controls the error of a fixed empirical transition row.

\begin{hint}
Both rows are probability measures.
\end{hint}

\begin{solution}
For a net point \(u\) within \(\eta\) of \(v\), \(|(\widehat P-P)(v-u)|\le\widehat P|v-u|+P|v-u|\le2\eta\). Thus the supremum is bounded by the net maximum plus \(2\eta\).
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 7</a></li>
<li><a href="https://arxiv.org/abs/1907.05388">Jin, Yang, Wang and Jordan, Provably Efficient Reinforcement Learning with Linear Function Approximation</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
