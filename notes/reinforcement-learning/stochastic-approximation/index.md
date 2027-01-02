---
layout: note-detail
breadcrumb_child_label_en: "B. Stochastic approximation"
breadcrumb_child_label_fr: "B. Approximation stochastique"
breadcrumb_child_label_zh: "B. 随机逼近"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/concentration-inequalities/"
note_next_url: "/notes/reinforcement-learning/convex-optimization-and-duality/"
note_template: unified-v1
note_kind: appendix
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-2">Lab 2</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#recursions">Stochastic recursions</a></li><li><a href="#drift">A scalar drift argument</a></li><li><a href="#asynchronous">Stochastic approximation of a contraction</a></li><li><a href="#applications">State and state–action updates</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

### B.1  Stochastic recursions {#recursions}

For observations \(Y_k=\mu+\xi_k\) with independent centered noise of variance \(\sigma^2\), consider \(x_k=x_{k-1}+a_k(Y_k-x_{k-1})\). With \(a_k=1/k\) this is exactly the sample mean. A small constant step instead remembers recent observations more heavily.

Write \(e_k=x_k-\mu\). Expanding one square conditional on the past gives

\[
\mathbb E[e_k^2\mid\mathcal F_{k-1}]=(1-a_k)^2 e_{k-1}^2+a_k^2\sigma^2.
\]

For \(a_k=a\in(0,1]\) and deterministic initialization the mean error is \((1-a)^ke_0\). Summing the geometric variance series gives

\[
\mathbb E e_k^2=(1-a)^{2k}e_0^2+\frac{a\sigma^2}{2-a}\{1-(1-a)^{2k}\}.
\]

At \(a=0.1\), the limiting variance is \(\sigma^2/19\). A moving target may justify this finite memory. Estimation of a fixed mean often benefits from diminishing steps.

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

### B.2  A scalar drift argument {#drift}

For the recursion \(x_{k+1}=x_k+a_k(h(x_k)+M_{k+1})\), write \(x^*\) for the target root of \(h\) and \(e_k=x_k-x^*\).

In Robbins–Monro form the increment divided by the step is \(h(x_k)+M_{k+1}\), with zero conditional mean for \(M_{k+1}\). Suppose \(e=x-x^*\), \(e h(x)\le-c e^2\) for \(c>0\), \(|h(x)|\le L|e|\) and the conditional noise variance is bounded by \(C\). For deterministic positive steps eventually satisfying \(a_kL^2\le c\),

\[
\mathbb E[e_{k+1}^2\mid\mathcal F_k]\le(1-ca_k)e_k^2+Ca_k^2.
\]

With square-integrable initialization and \(\sum a_k^2<\infty\), add \(C\sum_{j\ge k}a_j^2\) to the squared error. The resulting nonnegative process is eventually a supermartingale, so it converges almost surely. Summing expectations shows \(\sum a_ke_k^2\) is finite almost surely. If \(\sum a_k=\infty\), the limiting squared error can only be zero.

{::nomarkdown}
<span class="rl-anchor" id="lesson-3"></span>
{:/nomarkdown}

### B.3  Stochastic approximation of a contraction {#asynchronous}

\begin{theorem}[[Theorem B.1 (bounded asynchronous stochastic contraction).](#theorem-bounded-asynchronous-stochastic-contraction){: .note-permalink}]
Let \(F:\mathbb R^d\to\mathbb R^d\) be a sup-norm \(\gamma\)-contraction with fixed point \(x^*\). At time \(n\), an \(\mathcal F_n\)-measurable coordinate \(i_n\) is updated:
\[
X_{n+1}(i)=X_n(i)+a_n(i)[F(X_n)(i)-X_n(i)+M_{n+1}(i)].
\]
Here \(a_n(i)=\mathbf1_{\{i_n=i\}}\alpha_{i,N_n(i)+1}\), where \(N_n(i)\) counts updates of \(i\) before time \(n\). Assume every coordinate is updated infinitely often almost surely; the deterministic local step sequences satisfy
\[
0<\alpha_{i,k}\le1,\qquad \sum_k\alpha_{i,k}=\infty,\qquad
\sum_k\alpha_{i,k}^2<\infty;
\]
the noise satisfies
\[
\mathbb E[M_{n+1}(i)\mid\mathcal F_n]=0,\qquad
\mathbb E[M_{n+1}(i)^2\mid\mathcal F_n]\le C;
\]
and \(\sup_n\|X_n\|_\infty<\infty\) almost surely. Then \(X_n\to x^*\) almost surely.
\end{theorem}
{: #theorem-bounded-asynchronous-stochastic-contraction data-result-number="B.1"}

\begin{proof}
**1. Filter out the noise.** For each coordinate, define \(Z_0(i)=0\) and
\[
Z_{n+1}(i)=(1-a_n(i))Z_n(i)+a_n(i)M_{n+1}(i).
\]
Suppress \(i\) for the next calculation. Since \(a_n,Z_n\) are measurable at time \(n\), the cross term has conditional mean zero. Thus
\[
\begin{aligned}
\mathbb E[Z_{n+1}^2\mid\mathcal F_n]
&=(1-a_n)^2Z_n^2+a_n^2\mathbb E[M_{n+1}^2\mid\mathcal F_n]\\
&\le Z_n^2-a_nZ_n^2+Ca_n^2,
\end{aligned}
\]
using \((1-a)^2\le1-a\) for \(0\le a\le1\). Add the remaining deterministic local squared-step budget:
\[
U_n=Z_n^2+C\sum_{k>N_n(i)}\alpha_{i,k}^2.
\]
Updating coordinate \(i\) removes exactly \(Ca_n^2\) from this tail; otherwise both tail and coordinate are unchanged. Therefore
\[
\mathbb E[U_{n+1}\mid\mathcal F_n]\le U_n-a_nZ_n^2.
\]
The nonnegative supermartingale \(U_n\) has finite initial expectation and converges almost surely. Taking expectations, summing to \(m-1\), and then using monotone convergence gives
\[
\mathbb E\sum_{n=0}^{\infty}a_nZ_n^2\le\mathbb E U_0<\infty.
\]
Hence this nonnegative series is finite almost surely. Infinite visitation implies \(N_n(i)\to\infty\), so the squared-step tail tends to zero and \(Z_n^2\) has an almost-sure limit. A positive limit would force \(\sum_n a_nZ_n^2=\infty\), since \(\sum_n a_n=\sum_k\alpha_{i,k}=\infty\). Thus \(Z_n(i)\to0\). There are finitely many coordinates, so \(\|Z_n\|_\infty\to0\) on one common probability-one event.

**2. Control the remaining deterministic error.** Set \(E_n=X_n-x^*-Z_n\). Subtract the two recursions:
\[
E_{n+1}(i)=(1-a_n(i))E_n(i)+a_n(i)[F(X_n)(i)-F(x^*)(i)].
\]
On the probability-one event above, \(L=\limsup_n\|E_n\|_\infty<\infty\), by boundedness of \(X_n\) and convergence of \(Z_n\). Fix \(\epsilon>0\). For some finite \(N\), all \(n\ge N\) have \(\|E_n\|_\infty\le L+\epsilon\) and \(\|Z_n\|_\infty\le\epsilon\). Consequently
\[
|E_{n+1}(i)|
\le(1-a_n(i))|E_n(i)|+a_n(i)\gamma(L+2\epsilon).
\]
Iterating this scalar inequality yields
\[
|E_n(i)|\le q_{N,n}(i)|E_N(i)|+
[1-q_{N,n}(i)]\gamma(L+2\epsilon),
\quad q_{N,n}(i)=\prod_{t=N}^{n-1}(1-a_t(i)).
\]
If one factor is zero, the product is zero thereafter; otherwise
\[
0\le q_{N,n}(i)\le\exp\left(-\sum_{t=N}^{n-1}a_t(i)\right)\longrightarrow0.
\]
Take \(n\to\infty\), then the maximum over finitely many coordinates:
\[
L\le\gamma(L+2\epsilon).
\]
Finally let \(\epsilon\downarrow0\). Since \(\gamma<1\), \(L=0\), so \(E_n\to0\). Together with \(Z_n\to0\), this proves \(X_n\to x^*\).
\end{proof}
{: #proof-theorem-bounded-asynchronous-stochastic-contraction data-proof-status="proof"}

### B.4  State and state–action updates {#applications}

In [TD prediction](/notes/reinforcement-learning/temporal-difference-learning/#convergence) the coordinate is \(S_t\) and the map is \(T^\pi\). Condition before drawing the action. In [Q-learning](/notes/reinforcement-learning/q-learning/#q-learning) the coordinate is \((S_t,A_t)\) and the map is \(\mathcal T\). Condition after the action and before observing the outcome. These choices make the updated coordinate measurable while retaining the correct conditional mean of the target.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-B-1" markdown="1">

<span class="rl-anchor" id="exercise-14-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-B-1">Exercise B.1.</a></strong> At \(a=0.2\) how many observations have the same variance as the limiting constant-step estimate of an iid mean?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Equate \(\sigma^2/n\) to the limiting variance.

</details>

<details markdown="1">
<summary>Solution</summary>

Solving \(1/n=0.2/1.8\) gives \(n=9\). Equal variance does not imply identical weights or identical transient bias.

</details>

</li>

<li id="exercise-B-2" markdown="1">

<span class="rl-anchor" id="exercise-14-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-B-2">Exercise B.2.</a></strong> A state is visited at global times \(2^j\), \(j\ge1\). Does the global step \(1/t\) suffice for the usual local step condition?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Sum only over actual visits.

</details>

<details markdown="1">
<summary>Solution</summary>

The total is \(\sum_{j\ge1}2^{-j}=1\). Even infinite visits supply finite adjustment. Using \(1/j\) on visit \(j\) restores a divergent sum with square-summable squares.

</details>

</li>

<li id="exercise-B-3" markdown="1">

<span class="rl-anchor" id="exercise-14-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-B-3">Exercise B.3.</a></strong> Why can a persistent conditional bias change the answer? Take \(h(x)=\mu-x\) and mean perturbation \(b\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Solve for zero expected increment.

</details>

<details markdown="1">
<summary>Solution</summary>

The actual drift is \(\mu+b-x\). Its unique stable zero is \(\mu+b\). Smaller steps suppress fluctuations but the displacement \(b\) remains.

</details>

</li>

<li id="exercise-B-4" markdown="1">

<span class="rl-anchor" id="exercise-14-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-B-4">Exercise B.4.</a></strong> Let \(h(x)=x\) and start at one with no noise and steps \(1/k\) for \(k\ge1\). Does square summability rescue the iteration?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Multiply the successive factors.

</details>

<details markdown="1">
<summary>Solution</summary>

After \(n\) updates \(x_n=\prod_{k=1}^n(1+1/k)=n+1\). The root is repelling. Step-size conditions alone cannot establish convergence.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton and Barto, Reinforcement Learning: An Introduction, second edition</a></li>
<li><a href="/notes/probability-theory/doob-inequalities-martingale-convergence/">nonnegative supermartingale convergence theorem</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
