---
layout: note-detail
breadcrumb_child_label_en: "D. Information-theoretic lower bounds"
breadcrumb_child_label_fr: "D. Bornes inférieures informationnelles"
breadcrumb_child_label_zh: "D. 信息论下界"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/convex-optimization-and-duality/"
note_next_url: "/notes/reinforcement-learning/matrix-analysis-and-fixed-points/"
note_template: unified-v1
note_kind: appendix
note_chapter: D
---
{% capture lesson %}

**Learning goal.** Reduce a learning problem to a binary test and track how observations accumulate information.
{: .note-learning-goal}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">Sources and further reading</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#testing">Binary testing and relative entropy</a></li><li><a href="#adaptive">Adaptive data collection</a></li><li><a href="#construction">A two-point lower bound</a></li><li><a href="#many">Many alternatives</a></li></ol></details>
{:/nomarkdown}

### D.1  Binary testing and relative entropy {#testing}

Let \(P\ll Q\) and \(D(P\|Q)=\mathbb E_P\log(\mathrm{d}P/\mathrm{d}Q)\). Write \(\mathrm{kl}(p,q)\) for this quantity between Bernoulli laws. For an event \(E\), applying Jensen to \(x\log x\) on \(E\) and its complement gives \[D(P\|Q)\ge\mathrm{kl}(P(E),Q(E)).\] With \(P(E)\ge1-\delta\) and \(Q(E)\le\delta<1/2\), the right side is at least \((1-2\delta)\log((1-\delta)/\delta)\) by monotonicity in the two arguments.

### D.2  Adaptive data collection {#adaptive}

\begin{theorem}[Adaptive chain rule]\label{change-measure}
Use the same algorithm in two experiments with observation kernels \(P_x\) and \(Q_x\) at query \(x\). Assume a common initial law, a finite query set, \(P_x\ll Q_x\) and a fixed budget \(n\). If \(N_x\) counts queries of \(x\), the full transcript laws satisfy \[D(\mathbb P\|\mathbb Q)=\sum_x\mathbb E_{\mathbb P}N_x\, D(P_x\|Q_x).\]
\end{theorem}

\begin{proof}\label{proof-change-measure}
Factor each transcript density into alternating conditional query and observation factors. Conditional on a common observed history, the algorithm uses the same query kernel in both experiments. These factors cancel. Conditional on the current query \(x\) and history, the expected log likelihood increment under \(\mathbb P\) is \(D(P_x\|Q_x)\). Sum over times and regroup by query. A randomized terminal decision with the same conditional rule contributes zero.
\end{proof}

### D.3  A two-point lower bound {#construction}

Suppose the two estimands are separated by more than \(2\epsilon\) in a metric. An estimator within \(\epsilon\) in both experiments with probability at least \(1-\delta\) induces a test by choosing the nearer estimand. Combining the two displays bounds the required number of informative observations. In particular for \(p,q\in(0,1)\), \[\mathrm{kl}(p,q)\le\frac{(p-q)^2}{q(1-q)},\] by applying \(\log x\le x-1\) to each term. The denominator matters for nearly absorbing states in [Chapter 5](/notes/reinforcement-learning/model-based-reinforcement-learning/#hard-instance).

### D.4  Many alternatives {#many}

Let \(U\) be uniform on \(m\ge2\) hypotheses and \(X\mid U=i\sim P_i\). For any estimator \(\widehat U(X)\), Fano’s inequality gives \[\mathbb P(\widehat U\ne U)\ge1-\frac{I(U;X)+\log2}{\log m}.\]

\begin{proof}\label{proof-2}
Let \(E\) be the error indicator. Then \(H(U\mid X)\le H(E\mid X)+H(U\mid E,X)\le\log2+\mathbb P(E=1)\log(m-1)\). Use \(H(U)=\log m\) and the mutual information identity. The notation \(I(U;X)\) denotes mutual information between the random index and the data.
\end{proof}

For \(\bar P=m^{-1}\sum_iP_i\), expanding the log ratios gives \(m^{-1}\sum_iD(P_i\|Q)=I(U;X)+D(\bar P\|Q)\). Thus any common comparison law gives an upper bound on the information.

\begin{workedexample}[An indistinguishable observation history]\label{worked-transfer}
Two equally likely environments produce identical observations for the logged action. At deployment their unique optimal actions differ and each wrong choice costs 0.4. If the rule chooses the first action with probability \(q\) in both environments, average regret is \([0.4(1-q)+0.4q]/2=0.2\). More data from the same uninformative action cannot lower this bound.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-D-1}
If the two models differ only on an action with zero probability of being queried, how small can the maximum testing error be?

\begin{hint}
Use the equality for transcript laws.
\end{hint}

\begin{solution}
Their KL divergence is zero, so their laws are identical. The two errors sum to one, and a fair coin achieves the minimax error \(1/2\).
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-D-2}
How does the Bernoulli KL upper bound change when \(q\) decreases toward zero and \(p=2q\)?

\begin{hint}
Substitute before taking the limit.
\end{hint}

\begin{solution}
It becomes \(q/(1-q)\), of order \(q\). A bound proportional to \((p-q)^2\) with an absolute constant would have order \(q^2\) and fail near the boundary.
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 5 and Appendix B (lower-bound examples)</a></li>
<li><a href="https://doi.org/10.1002/047174882X">Cover and Thomas, Elements of Information Theory</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
