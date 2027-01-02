---
layout: note-detail
breadcrumb_child_label_en: "15. Actor–critic methods"
breadcrumb_child_label_fr: "15. Méthodes acteur-critique"
breadcrumb_child_label_zh: "15. 演员–评论家方法"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/policy-gradient-theorem/"
note_next_url: "/notes/reinforcement-learning/policy-gradient-convergence/"
note_template: unified-v1
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-5">Lab 5</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#critic">Actor updates and the critic error</a></li><li><a href="#compatible">Compatible regression</a></li><li><a href="#gae">Generalized advantage estimation</a></li><li><a href="#boundaries">Termination and trajectory boundaries</a></li><li><a href="#timescales">Two time scales</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="which-distribution-does-the-actor-need"></span>
{:/nomarkdown}

### 15.1  Actor updates and the critic error {#critic}

A policy \(\pi_\theta\) is the actor. A value estimate \(v_w\) is the critic. Fix \(\theta\) and write \(z_\theta=\nabla_\theta\log\pi_\theta\), \(\pi=\pi_\theta\), \(d=d_\rho^\pi\) and \((Pe)(s,a)=\sum_xP(x\mid s,a)e(x)\). Let \(\delta_t^v=R_{t+1}+\gamma v(S_{t+1})-v(S_t)\).

For \(J_\rho(\theta)=\rho^\top V^{\pi_\theta}\), the gradient uses discounted occupancy \(d_\rho^{\pi_\theta}\), not an arbitrary replay or stationary distribution. An exact sampling construction is to draw \(T\), independently of a trajectory from \(\rho\), with \(\Pr(T=t)=(1-\gamma)\gamma^t\). Then
\[
\Pr(S_T=s,A_T=a)=\sum_{t\ge0}(1-\gamma)\gamma^t
\Pr(S_t=s,A_t=a)=d_\rho^{\pi_\theta}(s,a).
\]
Equivalently one can weight all trajectory terms by \(\gamma^t\). A continuing-chain actor sampled from the stationary law generally optimizes a different expression unless a correction is supplied.

A TD actor uses \(g_t=z_\theta(S_t,A_t)\delta_t^{\widetilde V}/(1-\gamma)\). If the critic is fixed for this fresh sample, with error \(e=\widetilde V-V^\pi\), then
\[
\mathbb E[g_t]-\nabla J_\rho
=\frac{\gamma}{1-\gamma}\mathbb E_{(S,A)\sim d_\rho^\pi}
[z_\theta(S,A)(P e)(S,A)].
\]
Indeed, \(\mathbb E[\delta^{\widetilde V}\mid s,a]=A^\pi(s,a)+\gamma Pe(s,a)-e(s)\), and \(\sum_a\pi(a\mid s)z(s,a)e(s)=0\). Hence the bias norm is at most \(\gamma L\|e\|_\infty/(1-\gamma)\) when \(\|z\|\le L\). Training and evaluation on a dependent sample require conditioning on the full history; this fixed-critic identity cannot silently treat a fitted random critic as independent.

\begin{example}[[Worked example 15.1 (a critic can be wrong without biasing this actor).](#example-a-critic-can-be-wrong-without-biasing-this-actor){: .note-permalink}]
In a one-state MDP with two actions, let \(\widetilde V=V^\pi+c\). Since \(Pe=c\) for both actions,
\[
\mathbb E[z\,\delta^{\widetilde V}]
=\mathbb E[zA^\pi]+(\gamma-1)c\,\mathbb E[z]
=\mathbb E[zA^\pi].
\]
The actor mean is correct for any constant \(c\), although its variance can change. In multiple states an action-dependent next-state error \(Pe(s,a)\) need not cancel.
\end{example}
{: #example-a-critic-can-be-wrong-without-biasing-this-actor data-result-number="15.1"}

{::nomarkdown}
<span class="rl-anchor" id="compatible-function-approximation"></span>
{:/nomarkdown}

### 15.2  Compatible regression {#compatible}

\begin{proposition}[[Proposition 15.2 (compatible least squares).](#proposition-compatible-least-squares){: .note-permalink}]
Fix \(\theta\), let \(F=\mathbb E_d[zz^\top]\), and choose any minimizer \(w\) of
\(\mathbb E_d[(Q^\pi(s,a)-b(s)-z(s,a)^\top w)^2]\).
Then
\[
Fw=\mathbb E_d[zQ^\pi]=(1-\gamma)\nabla J_\rho.
\]
Thus the fitted advantage gives the exact population gradient, even if its pointwise approximation is imperfect.
\end{proposition}
{: #proposition-compatible-least-squares data-result-number="15.2"}

{::nomarkdown}
<span class="rl-anchor" id="proof-1"></span>
{:/nomarkdown}

\begin{proof}
The loss is the finite quadratic
\[
L(w)=\mathbb E_d[(Q^\pi-b)^2]-2w^\top\mathbb E_d[z(Q^\pi-b)]+w^\top Fw.
\]
Its normal equation is \(Fw=\mathbb E_d[z(Q^\pi-b)]\). The baseline term is zero. If \(u\in\ker F\), then \(u^\top z=0\) \(d\)-almost surely, so \(u^\top\mathbb E_d[z(Q^\pi-b)]=0\). The right-hand side lies in \(\operatorname{range}F\), ensuring that solutions exist even if \(F\) is singular. Therefore
\(\mathbb E_d[z(z^\top w)]=Fw=\mathbb E_d[zQ^\pi]\), as claimed.
\end{proof}
{: #proof-proposition-compatible-least-squares data-proof-status="proof"}

### 15.3  Generalized advantage estimation {#gae}

Let \(\widetilde V=V^\pi+e\), \(\|e\|_\infty\le\varepsilon\), and \(0\le\lambda\le1\). Along an on-policy trajectory set
\[
\delta_t^{\widetilde V}=R_{t+1}+\gamma\widetilde V(S_{t+1})-\widetilde V(S_t),
\qquad
\widehat A_t^\lambda=\sum_{\ell=0}^\infty(\gamma\lambda)^\ell
\delta_{t+\ell}^{\widetilde V}.
\]
Bounded rewards and values make this series absolutely convergent, with a deterministic summable bound. This permits conditional expectation term by term.

\begin{proposition}[[Proposition 15.3 (exact conditional GAE bias).](#proposition-exact-conditional-gae-bias){: .note-permalink}]
For \(\gamma<1\),
\[
\mathbb E[\widehat A_t^\lambda\mid S_t=s,A_t=a]
=A^\pi(s,a)-e(s)+
\gamma(1-\lambda)\sum_{j=1}^\infty(\gamma\lambda)^{j-1}
\mathbb E[e(S_{t+j})\mid s,a].
\]
In particular the target is conditionally unbiased for the advantage if \(e=0\).
\end{proposition}
{: #proposition-exact-conditional-gae-bias data-result-number="15.3"}

\begin{proof}
For the exact value, \(\mathbb E[\delta_t^{V^\pi}\mid s,a]=A^\pi(s,a)\). If \(\ell\ge1\), the tower property through the history before action \(A_{t+\ell}\) gives
\[
\mathbb E[\delta_{t+\ell}^{V^\pi}\mid H_{t+\ell}]
=(T_\pi V^\pi-V^\pi)(S_{t+\ell})=0.
\]
Also \(\delta_{t+\ell}^{\widetilde V}-\delta_{t+\ell}^{V^\pi}
=\gamma e(S_{t+\ell+1})-e(S_{t+\ell})\). For a finite sum through \(n-1\), reindexing yields
\[
\begin{aligned}
\sum_{\ell=0}^{n-1}(\gamma\lambda)^\ell
[\gamma e(S_{t+\ell+1})-e(S_{t+\ell})]
&=-e(S_t)+\gamma(1-\lambda)
\sum_{j=1}^{n-1}(\gamma\lambda)^{j-1}e(S_{t+j})\\
&\quad+\gamma(\gamma\lambda)^{n-1}e(S_{t+n}).
\end{aligned}
\]
The last term has magnitude at most \(\gamma\varepsilon(\gamma\lambda)^{n-1}\to0\). The middle series is absolutely bounded by \(\gamma(1-\lambda)\varepsilon/(1-\gamma\lambda)\). Taking conditional expectations and then \(n\to\infty\) proves the formula (the case \(\gamma\lambda=0\) follows directly from the first TD error).
\end{proof}
{: #proof-proposition-exact-conditional-gae-bias data-proof-status="proof"}

The term \(-e(s)\) is a state baseline and disappears after multiplying by the policy score and averaging actions. If \(\|z\|\le L\), the bias of the normalized occupancy gradient is therefore at most
\[
\frac{L\varepsilon}{1-\gamma}\,
\frac{\gamma(1-\lambda)}{1-\gamma\lambda}.
\]
At \(\lambda=1\), an infinite-horizon return minus any fixed state baseline preserves the gradient mean. Finite rollout truncation leaves a terminal term and must be analyzed separately; \(\lambda=1\) does not remove that error.

In a finite rollout, \(G_t^{(n)}-\widetilde V(S_t)=\sum_{j=0}^{n-1}\gamma^j\delta_{t+j}^{\widetilde V}\). Generalized advantage estimation (GAE) mixes these \(n\)-step estimates.

With \(K\) available steps, give \(n<K\) weight \((1-\lambda)\lambda^{n-1}\) and the last horizon weight \(\lambda^{K-1}\). Residual \(j\) appears in all horizons \(n>j\), whose total weight is \(\lambda^j\). Hence

\[
\widehat A_t=\sum_{j=0}^{K-1}(\gamma\lambda)^j\delta_{t+j}=\delta_t+\gamma\lambda\widehat A_{t+1}.
\]

### 15.4  Termination and trajectory boundaries {#boundaries}

Set \(b_t=0\) at genuine termination and \(b_t=1\) when the continuation value is defined, including time-limit truncation of a continuing task. Set \(c_t=1\) only when the next recorded residual belongs to the same episode and batch. At an external cutoff use the final observation before any reset.

{::nomarkdown}
<section class="rl-alg"><h4>Reverse pass for each environment stream</h4><ol><li>Save old values, rewards, final observations and both masks. Initialize \(a=0\) at the batch end.</li>
<li>For decreasing \(t\), set \(\delta=R_{t+1}+\gamma b_t v(S_{t+1})-v(S_t)\) and \(a\gets\delta+\gamma\lambda c_t a\).</li>
<li>Store \(\widehat A_t=a\) and the critic target \(a+v(S_t)\). Detach these quantities before the actor and critic fits.</li></ol></section>
{:/nomarkdown}

Take rewards \((0,6)\), old values \((2,4)\), \(\gamma=0.9\) and \(\lambda=0.5\). The last move ends the task, so its TD error and advantage both equal \(6-4=2\). One step earlier the error is \(0+0.9(4)-2=1.6\). Carry back \(0.9(0.5)(2)=0.9\) from the final move to get advantage \(1.6+0.9=2.5\). Adding the old values gives critic targets \(4.5\) and \(6\). This entire calculation uses just the two moves from that episode.

{::nomarkdown}
<span class="rl-anchor" id="two-time-scales-what-must-be-established"></span>
{:/nomarkdown}

### 15.5  Two time scales {#timescales}

A typical recursion has a critic step \(\beta_n\) and a slower actor step \(\alpha_n\):
\[
w_{n+1}=w_n+\beta_n\{h(w_n,\theta_n)+M_{n+1}\},\qquad
\theta_{n+1}=\theta_n+\alpha_n\{g(w_n,\theta_n)+N_{n+1}\}.
\]
The usual step requirements are
\(\sum\alpha_n=\sum\beta_n=\infty\),
\(\sum(\alpha_n^2+\beta_n^2)<\infty\), and \(\alpha_n/\beta_n\to0\).
For example, \(\beta_n=n^{-0.6}\), \(\alpha_n=n^{-0.9}\) satisfy them. These conditions alone do not prove convergence.

<p class="note-external-input"><strong>Conditions for two-time-scale convergence.</strong> Two-time-scale stochastic approximation additionally needs appropriate stability of the iterates, regularity of the mean fields, controlled noise, and an attracting critic equilibrium \(w_*(\theta)\); Markov sampling needs its own mixing/Poisson-equation conditions. Under a theorem that establishes
\(\|w_n-w_*(\theta_n)\|\to0\), a locally Lipschitz actor field satisfies, on a compact set,
\[
\|g(w_n,\theta_n)-g(w_*(\theta_n),\theta_n)\|
\le C\|w_n-w_*(\theta_n)\|\longrightarrow0.
\]
This is the precise reduction to the limiting actor field. It does not identify that field with \(\nabla J_\rho\) unless the critic and sampling identities above also hold. Nor does convergence to stationary points imply global optimality for arbitrary neural policies. We use the general tracking theorem as a sourced input, rather than omit its stability hypotheses in a purported short proof.</p>

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-15-1" markdown="1">

<span class="rl-anchor" id="exercise-22-1"></span>

<span class="rl-anchor" id="exercise-16-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-15-1">Exercise 15.1.</a></strong> Why does a replay buffer drawn from a different state law invalidate the exact compatible-gradient conclusion for \(J_\rho\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare the distribution in the regression normal equation with the distribution in the policy-gradient theorem.

</details>

<details markdown="1">
<summary>Solution</summary>

The normal equation then uses the replay-weighted matrix and right-hand side, whereas the gradient theorem uses \(d_\rho^\pi\). Equality requires matching that law or a valid density-ratio correction, in addition to action corrections.

</details>

</li>

<li id="exercise-15-2" markdown="1">

<span class="rl-anchor" id="exercise-22-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-15-2">Exercise 15.2.</a></strong> If the critic overestimates both current and next values by \(2\) in a nonterminal transition, how does the TD error change at \(\gamma=0.9\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compute the error in the difference.

</details>

<details markdown="1">
<summary>Solution</summary>

It changes by \(0.9(2)-2=-0.2\). If this shift is shared by every action at the state, its score product averages to zero. Action-dependent termination can break that symmetry.

</details>

</li>

<li id="exercise-15-3" markdown="1">

<span class="rl-anchor" id="exercise-22-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-15-3">Exercise 15.3.</a></strong> Two equally probable actions lead to states with value errors \(+1\) and \(-1\) respectively. Compute the scalar actor bias from those errors if their scores are \(+1/2\) and \(-1/2\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Average the products of score and successor error.

</details>

<details markdown="1">
<summary>Solution</summary>

The average is \(\gamma[(1/2)(1/2)(1)+(1/2)(-1/2)(-1)]=\gamma/2\). Opposite value errors reinforce each other after multiplication by opposite scores.

</details>

</li>

<li id="exercise-15-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-15-4">Exercise 15.4.</a></strong> For a single TD error (\(\lambda=0\)), identify the conditional advantage bias and the policy-gradient bias.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Set the trace parameter to zero in the bias identity and use the zero-mean score.

</details>

<details markdown="1">
<summary>Solution</summary>

The advantage bias is \(\gamma\mathbb E[e(S_{t+1})\mid s,a]-e(s)\). After score averaging only \(\gamma\mathbb E[z_t e(S_{t+1})]\) remains. The normalized gradient bias is bounded by \(\gamma L\varepsilon/(1-\gamma)\).

</details>

</li>

<li id="exercise-15-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-15-5">Exercise 15.5.</a></strong> For residuals \((1,-2,3)\) and \(\gamma\lambda=0.5\) compute every advantage.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Work from the last index.

</details>

<details markdown="1">
<summary>Solution</summary>

The last is \(3\), then \(-2+1.5=-0.5\), then \(1-0.25=0.75\). The first also equals \(1-1+0.75\) by direct summation.

</details>

</li>

<li id="exercise-15-6" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-15-6">Exercise 15.6.</a></strong> A rollout stops with reward \(1\), current value \(3\), next value \(5\) and \(\gamma=0.9\). Compare truncation and termination.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The trace stops in either case.

</details>

<details markdown="1">
<summary>Solution</summary>

For truncation the last advantage is \(1+4.5-3=2.5\). For termination it is \(1-3=-2\). The target difference is \(4.5\).

</details>

</li>

<li id="exercise-15-7" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-15-7">Exercise 15.7.</a></strong> Prove the finite mixture weights sum to one, including \(\lambda=1\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use a telescoping difference.

</details>

<details markdown="1">
<summary>Solution</summary>

Sum \(\lambda^{n-1}-\lambda^n\) through \(K-1\) to get \(1-\lambda^{K-1}\). The final weight supplies the rest. At one all mass is on the last horizon.

</details>

</li>

<li id="exercise-15-8" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-15-8">Exercise 15.8.</a></strong> If \(\|e\|_\infty\le B\), bound the successor-error contribution for the infinite geometric mixture at \(\lambda<1\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Sum the weighted powers of \(\gamma\).

</details>

<details markdown="1">
<summary>Solution</summary>

The absolute contribution is bounded by \(B(1-\lambda)\sum_{n\ge1}\lambda^{n-1}\gamma^n=B\gamma(1-\lambda)/(1-\gamma\lambda)\). The baseline error is separate and need not shrink.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 9, 11</a></li>
<li><a href="https://doi.org/10.1016/S0167-6911(97)90015-3">Borkar, stochastic approximation with two time scales</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton–Barto, Reinforcement Learning: An Introduction, second edition</a></li>
<li><a href="https://arxiv.org/abs/1506.02438">Schulman and coauthors, generalized advantage estimation</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
