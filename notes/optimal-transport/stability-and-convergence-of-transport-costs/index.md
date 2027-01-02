---
layout: note-detail
breadcrumb_child_label_en: "5. Existence and stability of optimal plans"
breadcrumb_child_label_fr: "5. Existence et stabilité des plans optimaux"
breadcrumb_child_label_zh: "5. 最优传输计划的存在性与稳定性"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/wasserstein-distances/"
note_next_url: "/notes/optimal-transport/one-dimensional-transport/"
note_template: unified-v1
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Use the direct method and recognize the separate lower-bound and recovery steps in stability.</p>

The Kantorovich relaxation is useful because minimizers survive limiting operations. The proof is a clean instance of the direct method: compactness of feasible plans supplies a limit, closed marginal constraints preserve feasibility, and lower semicontinuity keeps the limiting cost below the liminf of the minimizing costs.

### Lower semicontinuity of integral costs {#lower-semicontinuity-of-integral-costs}

\begin{lemma}[[Lemma 5.1 (Portmanteau lemma for costs).](#lemma-portmanteau-lemma-for-costs){: .note-permalink aria-label="Link to lemma 5.1"}]
Let \(Z\) be Polish, \(\eta_n\Rightarrow\eta\), and let \(f:Z\to(-\infty,\infty]\) be lower semicontinuous and bounded below. Then
\[
\int_Z f\,\mathrm{d}\eta
\le\liminf_{n\to\infty}\int_Z f\,\mathrm{d}\eta_n.
\]
\end{lemma}
{: #lemma-portmanteau-lemma-for-costs data-result-number="5.1"}

\begin{proof}
Subtract a finite lower bound so that \(f\ge0\). Define
\[
f_k(z)=\min\left\{k,\inf_w\bigl(f(w)+k\,d(z,w)\bigr)\right\}.
\]
If \(f\equiv\infty\), then \(f_k\equiv k\); otherwise the infimum is finite and the triangle inequality implies \(|f_k(z)-f_k(z')|\le k d(z,z')\). Thus \(f_k\in C_b(Z)\), and
\[
0\le f_k(z)\le f_{k+1}(z)\le f(z).
\]
To prove \(f_k(z)\uparrow f(z)\), suppose its limit is \(a<f(z)\). Choose \(b\) with \(a<b<f(z)\). For all large \(k>b\), the cap is inactive and some \(w_k\) satisfies
\[
f(w_k)+k\,d(z,w_k)<b,\qquad d(z,w_k)<b/k\to0,\qquad f(w_k)<b.
\]
Lower semicontinuity would give \(f(z)\le\liminf_k f(w_k)\le b\), a contradiction. For fixed \(k\), weak convergence gives
\[
\int f_k\,\mathrm{d}\eta
=\lim_n\int f_k\,\mathrm{d}\eta_n
\le\liminf_n\int f\,\mathrm{d}\eta_n.
\]
Taking the supremum in \(k\), monotone convergence yields
\[
\int f\,\mathrm{d}\eta
=\sup_k\int f_k\,\mathrm{d}\eta
\le\liminf_n\int f\,\mathrm{d}\eta_n.
\]
Adding back the lower bound proves the original claim.
\end{proof}
{: #proof-1 data-proof-status="proof"}

### Existence by the direct method {#existence-by-the-direct-method}

\begin{theorem}[[Theorem 5.2 (Existence theorem).](#theorem-existence-theorem){: .note-permalink aria-label="Link to theorem 5.2"}]
Let \(X,Y\) be Polish, \(\mu\in\mathcal P(X)\), \(\nu\in\mathcal P(Y)\), and \(c:X\times Y\to(-\infty,\infty]\) be lower semicontinuous and bounded below. If at least one \(\pi_0\in\Pi(\mu,\nu)\) has finite cost, then the Kantorovich problem admits an optimal plan.
\end{theorem}
{: #theorem-existence-theorem data-result-number="5.2"}

\begin{proof}
Let \(m\) be a finite lower bound for \(c\). The finite-cost feasible plan ensures
\[
m\le K:=K_c(\mu,\nu)\le\int c\,\mathrm{d}\pi_0<\infty.
\]
By the definition of infimum choose \(\pi_n\in\Pi(\mu,\nu)\) with
\[
K\le\int c\,\mathrm{d}\pi_n\le K+n^{-1}.
\]
The compactness theorem in <a href="{{ '/notes/optimal-transport/transport-plans-and-couplings/' | relative_url }}">Measures, pushforwards, and couplings</a> gives a subsequence \(\pi_{n_k}\Rightarrow\pi\in\Pi(\mu,\nu)\). Feasibility gives the first inequality below; the preceding Portmanteau lemma gives the second:
\[
K\le\int c\,\mathrm{d}\pi
\le\liminf_k\int c\,\mathrm{d}\pi_{n_k}
\le\lim_k(K+n_k^{-1})=K.
\]
Thus \(\int c\,\mathrm{d}\pi=K\), so \(\pi\) is an optimal plan.
\end{proof}
{: #proof-2 data-proof-status="proof"}

Nothing in this argument implies uniqueness or determinism. Those are geometric properties of the cost and the marginals, not consequences of compactness.

### Stability when the marginals vary {#stability-when-the-marginals-vary}

\begin{theorem}[[Theorem 5.3 (Stability theorem).](#theorem-stability-theorem){: .note-permalink aria-label="Link to theorem 5.3"}]
Suppose \(\mu_n\Rightarrow\mu\), \(\nu_n\Rightarrow\nu\), and \(\pi_n\in\Pi(\mu_n,\nu_n)\). Then \((\pi_n)\) is tight. Every weak limit point \(\pi\) belongs to \(\Pi(\mu,\nu)\). If \(\pi_{n_k}\Rightarrow\pi\) and \(c\) is lower semicontinuous and bounded below, then
\[
\int c\,\mathrm{d}\pi\le\liminf_{k\to\infty}\int c\,\mathrm{d}\pi_{n_k}.
\]
\end{theorem}
{: #theorem-stability-theorem data-result-number="5.3"}

\begin{proof}
Weakly convergent probability sequences on Polish spaces are uniformly tight. Given \(\varepsilon>0\), choose compact \(K_X,K_Y\) with
\[
\sup_n\mu_n(K_X^c)\le\varepsilon/2,\qquad
\sup_n\nu_n(K_Y^c)\le\varepsilon/2.
\]
For every \(n\),
\[
\pi_n((K_X\times K_Y)^c)
\le\pi_n(K_X^c\times Y)+\pi_n(X\times K_Y^c)
=\mu_n(K_X^c)+\nu_n(K_Y^c)\le\varepsilon.
\]
This proves tightness. If \(\pi_{n_k}\Rightarrow\pi\), then for \(f\in C_b(X)\),
\[
\int f\,\mathrm{d}(\operatorname{pr}_X)_\#\pi
=\lim_k\int f(x)\,\mathrm{d}\pi_{n_k}
=\lim_k\int f\,\mathrm{d}\mu_{n_k}
=\int f\,\mathrm{d}\mu.
\]
Hence the first marginal is \(\mu\); testing \(g(y)\), \(g\in C_b(Y)\), identifies the second as \(\nu\). The cost bound applies along this same convergent subsequence:
\[
\int c\,\mathrm{d}\pi\le\liminf_{k\to\infty}\int c\,\mathrm{d}\pi_{n_k}.
\]
It follows from Portmanteau because \(c\) is lower semicontinuous and bounded below.
\end{proof}
{: #proof-3 data-proof-status="proof"}

### Convergence of optimal values {#convergence-of-optimal-values}

The preceding theorem gives the lower-bound half. To identify the limit as optimal, one also needs recovery plans whose costs approach that of a prescribed limiting plan.

\begin{theorem}[[Theorem 5.4 (Continuity for bounded continuous costs).](#theorem-continuity-for-bounded-continuous-costs){: .note-permalink aria-label="Link to theorem 5.4"}]
If \(c\in C_b(X\times Y)\), \(\mu_n\Rightarrow\mu\), and \(\nu_n\Rightarrow\nu\), then
\[
K_c(\mu_n,\nu_n)\longrightarrow K_c(\mu,\nu).
\]
Moreover, every weak limit of optimal plans for \((\mu_n,\nu_n)\) is optimal for \((\mu,\nu)\).
\end{theorem}
{: #theorem-continuity-for-bounded-continuous-costs data-result-number="5.4"}

\begin{proof}
Write \(K_n=K_c(\mu_n,\nu_n)\), \(K=K_c(\mu,\nu)\). All these values are finite and attained by the existence theorem.

**Lower bound.** Choose \(n_k\) with \(K_{n_k}\to\liminf_nK_n\), and optimizers \(\pi_{n_k}\). Stability gives a further subsequence converging to \(\bar\pi\in\Pi(\mu,\nu)\). Since \(c\in C_b\),
\[
K\le\int c\,\mathrm{d}\bar\pi
=\lim_k\int c\,\mathrm{d}\pi_{n_k}
=\liminf_nK_n.
\]

**Recovery coupling.** Fix an optimizer \(\pi\in\Pi(\mu,\nu)\). Skorokhod representation gives couplings \(\alpha_n\in\Pi(\mu,\mu_n)\), \(\beta_n\in\Pi(\nu,\nu_n)\) with
\[
\alpha_n\{d_X(x,x')>r\}\to0,\qquad
\beta_n\{d_Y(y,y')>r\}\to0\quad(r>0).
\]
Disintegrate \(\alpha_n=\mu(\mathrm{d}x)A_n(x,\mathrm{d}x')\), \(\beta_n=\nu(\mathrm{d}y)B_n(y,\mathrm{d}y')\), and set
\[
\lambda_n=\pi(\mathrm{d}x,\mathrm{d}y)A_n(x,\mathrm{d}x')B_n(y,\mathrm{d}y'),
\qquad \widetilde\pi_n=(x',y')_\#\lambda_n.
\]
For Borel \(E\subset X\),
\[
\widetilde\pi_n(E\times Y)
=\int A_n(x,E)\,\mathrm{d}\pi(x,y)
=\int A_n(x,E)\,\mathrm{d}\mu(x)=\mu_n(E).
\]
The analogous calculation gives \(\nu_n\), so \(\widetilde\pi_n\) is feasible.

**Convergence of recovery costs.** Put \(z=(x,y)\), \(z'=(x',y')\) and \(d_Z=d_X+d_Y\). The union bound gives
\[
\lambda_n\{d_Z(z,z')>r\}
\le\alpha_n\{d_X>r/2\}+\beta_n\{d_Y>r/2\}\to0.
\]
Choose compact \(H\subset X\times Y\) with \(\pi(H^c)<\delta\). Continuity and compactness imply that some \(r>0\) satisfies
\[
z\in H,\ d_Z(z,z')<r\quad\Longrightarrow\quad |c(z')-c(z)|<\delta.
\]
To see the uniform radius, otherwise take \(z_j\in H\), \(d_Z(z_j,z_j')\to0\), \(|c(z_j')-c(z_j)|\ge\delta\); a convergent subsequence in \(H\) contradicts continuity. With \(M=\|c\|_\infty\),
\[
\int|c(z')-c(z)|\,\mathrm{d}\lambda_n
\le\delta+2M\bigl[\pi(H^c)+\lambda_n\{d_Z\ge r\}\bigr].
\]
First take \(\limsup_n\), then \(\delta\downarrow0\), to obtain convergence to zero. Hence
\[
\limsup_nK_n\le\lim_n\int c\,\mathrm{d}\widetilde\pi_n
=\int c\,\mathrm{d}\pi=K.
\]
Combined with the lower bound, \(K_n\to K\). Finally, if optimizers \(\pi_{n_k}\Rightarrow\pi_*\), then
\[
\pi_*\in\Pi(\mu,\nu),\qquad
\int c\,\mathrm{d}\pi_* =\lim_k\int c\,\mathrm{d}\pi_{n_k}=\lim_kK_{n_k}=K,
\]
which proves optimality of every limit.
\end{proof}
{: #proof-4 data-proof-status="proof"}

### Unbounded costs and moment control {#unbounded-costs-and-moment-control}

\begin{proposition}[[Proposition 5.5 (Unbounded costs and moment control).](#proposition-unbounded-costs-and-moment-control){: .note-permalink aria-label="Link to proposition 5.5"}]
Let \(X=Y=\mathbb R^d\), \(p\ge1\), and suppose \(\mu_n\to\mu\), \(\nu_n\to\nu\) in \(W_p\). If \(c\) is continuous and
\[
|c(x,y)|\le C(1+|x|^p+|y|^p),
\]
then \(K_c(\mu_n,\nu_n)\to K_c(\mu,\nu)\), and limit points of optimal plans are optimal.
\end{proposition}
{: #proposition-unbounded-costs-and-moment-control data-result-number="5.5"}

\begin{proof}
Include \(\mu,\nu\) in the marginal families and write \(\mathcal G\) for all couplings of the corresponding pairs. Put \(A=|x|^p\), \(B=|y|^p\). The topology theorem gives
\[
\tau(M):=\sup_n\left[\int_{\{A>M\}}A\,\mathrm{d}\mu_n+\int_{\{B>M\}}B\,\mathrm{d}\nu_n\right]\longrightarrow0,
\quad D:=\sup_{\pi\in\mathcal G}\int(A+B)\,\mathrm{d}\pi<\infty.
\]
For any event \(E\) and \(\pi\in\mathcal G\), splitting each term at \(M\) gives
\[
\int_E(A+B)\,\mathrm{d}\pi
\le2M\pi(E)+\tau(M).
\]
For \(E=\{A+B>R\}\), Markov gives \(\pi(E)\le D/R\); hence
\[
\sup_{\pi\in\mathcal G}\int_{\{A+B>R\}}(A+B)\,\mathrm{d}\pi
\le2MD/R+\tau(M).
\]
Taking \(R\to\infty\) first, then \(M\to\infty\), proves uniform integrability over all couplings, without independence.

Set \(c_L=\max(-L,\min(c,L))\in C_b\). The growth assumption gives
\[
|c-c_L|\le C(1+A+B)\mathbf1_{\{C(1+A+B)>L\}},\qquad
\epsilon_L:=\sup_{\pi\in\mathcal G}\int|c-c_L|\,\mathrm{d}\pi\to0.
\]
The elementary inequality \(|\inf F-\inf G|\le\sup|F-G|\) yields
\[
|K_c(\mu_n,\nu_n)-K_c(\mu,\nu)|
\le2\epsilon_L+|K_{c_L}(\mu_n,\nu_n)-K_{c_L}(\mu,\nu)|.
\]
For fixed \(L\), the last term tends to zero by the bounded-cost theorem; letting \(L\to\infty\) proves the claim about values.

If \(\pi_{n_k}\Rightarrow\pi\), stability identifies its marginals, and
\[
\left|\int c\,\mathrm{d}\pi_{n_k}-\int c\,\mathrm{d}\pi\right|
\le2\epsilon_L+\left|\int c_L\,\mathrm{d}\pi_{n_k}-\int c_L\,\mathrm{d}\pi\right|.
\]
The same ordered limits prove convergence of costs. For fixed marginals this also shows the cost functional is continuous on the compact coupling set, so a minimizer exists despite the signed unbounded cost. For optimal \(\pi_{n_k}\), the limit cost equals \(\lim_kK_c(\mu_{n_k},\nu_{n_k})=K_c(\mu,\nu)\), proving optimality.
\end{proof}
{: #proof-5 data-proof-status="proof"}

### Failure without the hypotheses {#failure-without-the-hypotheses}

\begin{example}[[Example 5.6 (Moment escape).](#example-moment-escape){: .note-permalink aria-label="Link to example 5.6"}]
Let \(\mu_n=(1-n^{-1})\delta_0+n^{-1}\delta_n\) and \(\mu=\delta_0\). Then \(\mu_n\Rightarrow\mu\), but
\[
W_1(\mu_n,\mu)=\int|x|\,\mathrm{d}\mu_n(x)=1.
\]
Weak convergence alone does not control an unbounded transport cost: a vanishing amount of mass may travel an unbounded distance.
\end{example}
{: #example-moment-escape data-result-number="5.6"}

\begin{example}[[Example 5.7 (Loss of lower semicontinuity).](#example-loss-of-lower-semicontinuity){: .note-permalink aria-label="Link to example 5.7"}]
On \(\mathbb R^2\), define \(c(0,0)=1\) and \(c(x,y)=0\) elsewhere. For \(\pi_n=\delta_{(1/n,0)}\Rightarrow\delta_{(0,0)}=\pi\), the costs satisfy \(\int c\,\mathrm{d}\pi_n=0\) but \(\int c\,\mathrm{d}\pi=1\). A discontinuous upward jump can destroy existence by allowing minimizing sequences to approach a more expensive limit.
\end{example}
{: #example-loss-of-lower-semicontinuity data-result-number="5.7"}

### Exercises {#exercises}

<p class="note-exercise-topic">existence and recovery plans</p>

<ol class="note-exercises" markdown="1">

<li id="exercise-5-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-5-1">Exercise 5.1.</a></strong> Which part of the existence proof fails if the cost has an upward jump at the limiting point?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Locate the inequality that compares the cost at a weak limit with the lower limit of the costs.

</details>

<details markdown="1">
<summary>Solution</summary>

Portmanteau no longer gives the required lower bound on the limiting cost. The feasible plans may still be compact.

</details>

</li>

<li id="exercise-5-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-5-2">Exercise 5.2.</a></strong> If \(\mu_n\to\mu\) and \(\nu_n\to\nu\) in \(W_p\), bound \(|W_p(\mu_n,\nu_n)-W_p(\mu,\nu)|\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Apply the triangle inequality in both directions, with the limiting measures as intermediate points.

</details>

<details markdown="1">
<summary>Solution</summary>

Apply the triangle inequality in both directions. The bound is \(W_p(\mu_n,\mu)+W_p(\nu_n,\nu)\).

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<p><a href="https://cvgmt.sns.it/paper/195/">Ambrosio–Gigli, <em>A user's guide to optimal transport</em>, §§1–2</a>, for direct-method existence and stability. The <a href="{{ '/notes/probability-theory/weak-convergence-tightness/' | relative_url }}">weak convergence note</a> supplies Portmanteau and Prokhorov.</p>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
