---
layout: note-detail
breadcrumb_child_label_en: "E. Matrix analysis and fixed points"
breadcrumb_child_label_fr: "E. Analyse matricielle et points fixes"
breadcrumb_child_label_zh: "E. 矩阵分析与不动点"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/information-theoretic-lower-bounds/"
note_next_url: "/notes/reinforcement-learning/research-directions-and-reading/"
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
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#contractions">Contractions on a complete metric space</a></li><li><a href="#resolvent">Stochastic matrices and resolvents</a></li><li><a href="#potential">Elliptical potential</a></li><li><a href="#projection">Weighted projection</a></li></ol></details>
{:/nomarkdown}

### E.1  Contractions on a complete metric space {#contractions}

\begin{theorem}[[Theorem E.1 (Banach).](#theorem-banach){: .note-permalink}]
Let \((\mathcal X,d)\) be a nonempty complete metric space and \(F:\mathcal X\to\mathcal X\) satisfy \(d(Fx,Fy)\le\gamma d(x,y)\), \(0\le\gamma<1\). Then \(F\) has a unique fixed point \(x^*\), and for \(x_n=F^nx_0\),
\[
d(x_n,x^*)\le\gamma^nd(x_0,x^*),\qquad
d(x_n,x^*)\le\frac{\gamma^n}{1-\gamma}d(x_1,x_0).
\]
\end{theorem}
{: #theorem-banach data-result-number="E.1"}

\begin{proof}
Induction gives \(d(x_{k+1},x_k)\le\gamma^kd(x_1,x_0)\). For any \(m>n\),
\[
d(x_m,x_n)\le\sum_{k=n}^{m-1}d(x_{k+1},x_k)
\le\frac{\gamma^n}{1-\gamma}d(x_1,x_0).
\]
The upper bound tends to zero uniformly in \(m>n\), so \((x_n)\) is Cauchy. Completeness supplies \(x_n\to x^*\). Rather than assuming the limit is fixed, calculate
\[
d(Fx^*,x^*)\le d(Fx^*,Fx_n)+d(x_{n+1},x^*)
\le\gamma d(x^*,x_n)+d(x_{n+1},x^*)\longrightarrow0.
\]
Thus \(Fx^*=x^*\). If \(Fy=y\),
\[
d(y,x^*)=d(Fy,Fx^*)\le\gamma d(y,x^*),
\quad(1-\gamma)d(y,x^*)\le0,
\]
which forces \(y=x^*\). Repeated contraction against \(x^*\) gives the first rate. Letting \(m\to\infty\) in the Cauchy bound gives the second. When \(\gamma=0\), the map is constant and all iterates after the first equal \(x^*\).
\end{proof}
{: #proof-theorem-banach data-proof-status="proof"}

### E.2  Stochastic matrices and resolvents {#resolvent}

For a row-stochastic matrix \(P\), \(|Px|\le P|x|\le\|x\|_\infty\mathbf1\). Equality holds for constant vectors, so \(\|P\|_{\infty\to\infty}=1\). For \(0\le\gamma<1\), \[D=(I-\gamma P)^{-1}=\sum_{t\ge0}\gamma^tP^t,\qquad D\mathbf1=(1-\gamma)^{-1}\mathbf1.\] The series converges in operator norm. Multiplying its partial sum by \(I-\gamma P\) leaves \(I-\gamma^{n+1}P^{n+1}\), which tends to \(I\). Nonnegative entries imply order preservation.

If \(\mu^\top P=\mu^\top\), Jensen gives \(\sum_s\mu_s(Px)_s^2\le\sum_s\mu_s(Px^2)_s=\sum_s\mu_s x_s^2\). Thus \(P\) is nonexpansive in the invariant weighted norm when \(\mu\) is strictly positive.

### E.3  Elliptical potential {#potential}

\begin{lemma}[[Lemma E.2 (Rank-one determinant update).](#determinant){: .note-permalink}]
Let \(V_1=\lambda I_d\) with \(\lambda>0\), \(V_{t+1}=V_t+x_tx_t^\top\), \(\|x_t\|_2\le1\) and \(u_t=x_t^\top V_t^{-1}x_t\). Then \[\sum_{t=1}^T\min(1,u_t)\le2\log\frac{\det V_{T+1}}{\det V_1}\le2d\log\left(1+\frac{T}{d\lambda}\right).\]
\end{lemma}
{: #determinant data-result-number="E.2"}

\begin{proof}
Whiten the update with \(V_t^{-1/2}\). The matrix \(I+yy^\top\), \(y=V_t^{-1/2}x_t\), has determinant \(1+\|y\|^2\). Therefore \(\det V_{t+1}/\det V_t=1+u_t\). Sum \(\min(1,u)\le2\log(1+u)\) and bound the determinant by \((\operatorname{tr}V_{T+1}/d)^d\) using the arithmetic–geometric mean inequality.
\end{proof}
{: data-proof-status="proof" #proof-determinant}

### E.4  Weighted projection {#projection}

For \(D\succ0\) and full-column-rank \(\Phi\), minimizing \(\|v-\Phi w\|_D^2\) gives \(\Phi^\top D\Phi w=\Phi^\top Dv\). Thus \(\Pi=\Phi(\Phi^\top D\Phi)^{-1}\Phi^\top D\) satisfies \(\Pi^2=\Pi\), \(\Pi^\top D=D\Pi\). Orthogonality of the residual implies \(\|v\|_D^2=\|\Pi v\|_D^2+\|v-\Pi v\|_D^2\). This is the projection used in [Chapter 8](/notes/reinforcement-learning/function-approximation/#projection).

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-E-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-E-1">Exercise E.1.</a></strong> Give a nonexpansive map with no fixed point, and another with many fixed points.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Try a translation of the real line and the identity map.

</details>

<details markdown="1">
<summary>Solution</summary>

On \(\mathbb R\), \(F(x)=x+1\) has none and \(F(x)=x\) has every point fixed. Both have Lipschitz constant one. The strict inequality \(\gamma<1\) is essential.

</details>

</li>

<li id="exercise-E-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-E-2">Exercise E.2.</a></strong> Why can Euclidean distance increase under a stochastic matrix?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Send every row to the same coordinate.

</details>

<details markdown="1">
<summary>Solution</summary>

For the matrix with two rows \((1,0)\), the vector \((1,0)^\top\) maps to \((1,1)^\top\). Its Euclidean norm grows from \(1\) to \(\sqrt2\), although its maximum absolute entry stays one.

</details>

</li>

<li id="exercise-E-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-E-3">Exercise E.3.</a></strong> Show that \(\|(I-\gamma P)^{-1}\|_\infty=1/(1-\gamma)\) exactly.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute row sums.

</details>

<details markdown="1">
<summary>Solution</summary>

The resolvent is nonnegative and every row sums to the geometric series. The maximum absolute row sum therefore attains the claimed upper bound.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton–Barto, Reinforcement Learning: An Introduction, second edition</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
