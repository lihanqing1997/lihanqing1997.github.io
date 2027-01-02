---
layout: note-detail
breadcrumb_child_label_en: "A. Concentration inequalities and martingales"
breadcrumb_child_label_fr: "A. Inégalités de concentration et martingales"
breadcrumb_child_label_zh: "A. 集中不等式与鞅"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/stochastic-games-multi-agent-learning/"
note_next_url: "/notes/reinforcement-learning/stochastic-approximation/"
note_template: unified-v1
note_kind: appendix
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#bounded">Conditional exponential bounds</a></li><li><a href="#bernstein">Variance-sensitive bounds</a></li><li><a href="#self-normalized">Self-normalized vector martingales</a></li></ol></details>
{:/nomarkdown}

### A.1  Conditional exponential bounds {#bounded}

Let \((\mathcal F_t)_{t\ge0}\) be a filtration. A martingale difference \(X_t\) is \(\mathcal F_t\)-measurable with \(\mathbb E[X_t\mid\mathcal F_{t-1}]=0\). Call \(X_t\) conditionally \(\sigma_t\)-sub-Gaussian if \(\sigma_t\) is predictable and \[\mathbb E[e^{uX_t}\mid\mathcal F_{t-1}]\le e^{u^2\sigma_t^2/2}\quad(u\in\mathbb R).\]

\begin{lemma}[[Lemma A.1 (Hoeffding).](#hoeffding-lemma){: .note-permalink}]
Conditional support in a predictable interval of length \(c_t\) suffices with \(\sigma_t=c_t/2\).
\end{lemma}
{: #hoeffding-lemma data-result-number="A.1"}

\begin{proof}
For a fixed conditional law, \(\psi(u)=\log\mathbb E e^{uX_t}\) satisfies \(\psi(0)=\psi'(0)=0\). Its second derivative is the variance under exponential tilting. Every tilted law remains in the same interval, so its variance is at most the mean square distance to the midpoint, at most \(c_t^2/4\). Integrating twice proves the bound.
\end{proof}
{: data-proof-status="proof" #proof-hoeffding-lemma}

\begin{proposition}[[Proposition A.2 (A weighted martingale inequality).](#azuma){: .note-permalink}]
For predictable weights \(w_t\) with \(\sum_{t=1}^nw_t^2\sigma_t^2\le v\) almost surely for a deterministic \(v>0\), \[\mathbb P\left(\sum_{t=1}^nw_tX_t\ge x\right)\le e^{-x^2/(2v)},\quad x>0.\]
\end{proposition}
{: #azuma data-result-number="A.2"}

\begin{proof}
The process \(\exp(u\sum_{t\le k}w_tX_t-u^2\sum_{t\le k}w_t^2\sigma_t^2/2)\) is a nonnegative supermartingale starting at one by the conditional bound. Apply Markov’s inequality with \(u=x/v\). Negating \(X_t\) gives the lower tail.
\end{proof}
{: data-proof-status="proof" #proof-azuma}

For a mean of \(n\) independent variables in \([0,1]\), take \(w_t=1/n,\sigma_t=1/2\). The two-sided failure probability at error \(x\) is at most \(2e^{-2nx^2}\). For a data-dependent count \(N\in\{1,\ldots,T\}\), bound each fixed-count failure by \(\delta/T\) before substituting \(N\).

### A.2  Variance-sensitive bounds {#bernstein}

\begin{proposition}[[Proposition A.3 (Bernstein).](#bernstein-bound){: .note-permalink}]
If \(|X_t|\le b\) and \(\sum_{t\le n}\mathbb E[X_t^2\mid\mathcal F_{t-1}]\le v\) almost surely, then \[\mathbb P\left(\sum_{t\le n}X_t\ge x\right)\le\exp\left(-\frac{x^2}{2(v+bx/3)}\right).\]
\end{proposition}
{: #bernstein-bound data-result-number="A.3"}

\begin{proof}
For \(0<u<3/b\), expand \(e^{uX_t}\). Bound powers of order \(k\ge2\) by \(X_t^2b^{k-2}\) in absolute value and use \(k!\ge2\cdot3^{k-2}\). Thus the conditional log moment generating function is bounded by \(u^2\mathbb E[X_t^2\mid\mathcal F_{t-1}]/[2(1-ub/3)]\). Apply the exponential argument above with \(u=x/(v+bx/3)\) for \(v>0\). If \(v=0\) all increments vanish.
\end{proof}
{: data-proof-status="proof" #proof-bernstein-bound}

### A.3  Self-normalized vector martingales {#self-normalized}

\begin{theorem}[[Theorem A.4 (Anytime ridge confidence).](#ridge-confidence){: .note-permalink}]
For predictable \(x_t\in\mathbb R^d\) and conditionally \(R\)-sub-Gaussian noise \(\varepsilon_t\) with \(R>0\), put \(S_t=\sum_{j<t}x_j\varepsilon_j\) and \(V_t=\lambda I+\sum_{j<t}x_jx_j^\top\), \(\lambda>0\). With probability at least \(1-\delta\), simultaneously for all \(t\ge1\), \[\|S_t\|_{V_t^{-1}}^2\le 2R^2\log\frac{\det(V_t)^{1/2}}{\lambda^{d/2}\delta}.\]
\end{theorem}
{: #ridge-confidence data-result-number="A.4"}

\begin{proof}
For fixed \(u\), exponentiate \(u^\top S_t/R-u^\top(V_t-\lambda I)u/2\). Conditional sub-Gaussianity gives a nonnegative supermartingale. Integrate over \(u\sim N(0,\lambda^{-1}I)\). Completing the square gives the mixture \[M_t=\frac{\lambda^{d/2}}{\det(V_t)^{1/2}}\exp\left(\frac{\|S_t\|_{V_t^{-1}}^2}{2R^2}\right).\] Stop at the first \(M_t\ge1/\delta\) or a fixed finite horizon, whichever comes first. Its expectation is at most one. Hence crossing has probability at most \(\delta\) on every finite horizon and therefore on their union.
\end{proof}
{: data-proof-status="proof" #proof-ridge-confidence}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-A-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-A-1">Exercise A.1.</a></strong> For independent \([0,1]\) data give a confidence radius valid for all positive sample counts.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use failure weights proportional to \(1/n^2\).

</details>

<details markdown="1">
<summary>Solution</summary>

Choosing \(\delta_n=6\delta/(\pi^2n^2)\) gives radius \(\sqrt{\log(\pi^2n^2/(3\delta))/(2n)}\). The union bound sums to \(\delta\).

</details>

</li>

<li id="exercise-A-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-A-2">Exercise A.2.</a></strong> Why does predictability matter for the weighted inequality?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use fair signs.

</details>

<details markdown="1">
<summary>Solution</summary>

If \(X_t\) is a fair sign and \(w_t=X_t\) then \(w_tX_t=1\) always. The sum is \(n\) despite \(\sum w_t^2=n\). The conditional exponential bound fails because the weight uses the current outcome.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Appendix A</a></li>
<li><a href="https://arxiv.org/abs/1102.2670">Abbasi-Yadkori, Pál and Szepesvári, Online Least Squares Estimation with Self-Normalized Processes</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
