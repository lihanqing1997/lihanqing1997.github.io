---
layout: note-detail
breadcrumb_child_label_en: "6. Monte Carlo and temporal-difference learning"
breadcrumb_child_label_fr: "6. Méthodes de Monte-Carlo et différences temporelles"
breadcrumb_child_label_zh: "6. 蒙特卡洛与时序差分学习"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/model-based-reinforcement-learning/"
note_next_url: "/notes/reinforcement-learning/q-learning/"
note_template: unified-v1
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<script src="/notes/reinforcement-learning/explore.js" defer></script>
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-2">Lab 2</a><a href="/notes/reinforcement-learning/labs/#lab-3">Lab 3</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#monte-carlo">Estimation from complete trajectories</a></li><li><a href="#td">Temporal differences</a></li><li><a href="#convergence">Almost sure convergence</a></li><li><a href="#traces">Multistep returns and eligibility traces</a></li></ol></details>
{:/nomarkdown}

### 6.1  Estimation from complete trajectories {#monte-carlo}

Fix a stationary policy \(\pi\). The return at \(t\) is \(G_t=\sum_{j\ge0}\gamma^jR_{t+j+1}\), with rewards set to zero after termination. A Monte Carlo (MC) estimate averages observed returns. In an episode ending at \(T\), let \(\tau\) be the first visit to state \(s\). For \(\mathbb P(\tau<T)>0\), the strong Markov property gives \(\mathbb E[G_\tau\mid\tau<T]=V^\pi(s)\) provided the state includes any relevant clock.

Fix a state \(A\). If episode \(i\) contains \(N_i\) visits and sum of associated returns \(Y_i\), the every-visit estimate is \(\sum_iY_i/\sum_iN_i\). For independent identically distributed episodes with \(0<\mathbb E N_i<\infty\) and bounded returns, conditioning on each visit gives \(\mathbb E Y_i=V^\pi(A)\mathbb E N_i\). The strong law applied twice proves consistency. The finite-sample ratio need not be unbiased.

For independent trajectories starting at \(s\), put \(B=R_{\max}/(1-\gamma)\) and \(G_i^{(H)}=\sum_{t=0}^{H-1}\gamma^tR_{i,t+1}\).

\begin{proposition}[[Proposition 6.1 (truncation and confidence).](#proposition-truncation-and-confidence){: .note-permalink}]
Use only \(H\) rewards of each episode and set \(\widehat V_{n,H}=n^{-1}\sum_iG_i^{(H)}\). For \(0<\delta<1\), with probability at least \(1-\delta\),
\[
|\widehat V_{n,H}(s)-V^\pi(s)|
\le B\gamma^H+B\sqrt{\frac{2\log(2/\delta)}n}.
\]
\end{proposition}
{: #proposition-truncation-and-confidence data-result-number="6.1"}

\begin{proof}
Let \(m_H=\mathbb E_s^\pi G^{(H)}\). The deterministic tail bound gives
\[
|m_H-V^\pi(s)|\le\mathbb E|G^{(H)}-G|\le B\gamma^H.
\]
The independent variables \(G_i^{(H)}\) lie in \([-B,B]\), an interval of length \(2B\). Hoeffding's inequality gives
\[
\mathbb P(|\widehat V_{n,H}-m_H|>u)
\le2\exp\left(-\frac{2nu^2}{(2B)^2}\right).
\]
Set \(u=B\sqrt{2\log(2/\delta)/n}\). On the complementary event,
\[
|\widehat V_{n,H}-V^\pi(s)|
\le|\widehat V_{n,H}-m_H|+|m_H-V^\pi(s)|\le u+B\gamma^H.
\]
For all states simultaneously, allocate failure probability \(\delta/|\mathsf S|\) to each state and take a union bound.
\end{proof}
{: #proof-proposition-truncation-and-confidence data-proof-status="proof"}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-3"></span>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="condition-on-the-information-actually-available"></span>
{:/nomarkdown}

### 6.2  Temporal differences {#td}

**Temporal-difference learning (TD)** updates an estimate using the reward and a current estimate of continuation value. The difference between this one-step target and the value at the present state is the TD error.

Fix a stationary policy \(\pi\) in the finite bounded-reward model. Let \(\mathcal F_t\) contain the trajectory through \(S_t\), before drawing \(A_t\), and the current vector \(V_t\). All estimates and step sizes used at time \(t\) are \(\mathcal F_t\)-measurable. Define
\[
\delta_t=R_{t+1}+\gamma V_t(S_{t+1})-V_t(S_t),\qquad
V_{t+1}(s)=V_t(s)+a_t(s)\delta_t,
\]
where \(a_t(s)=0\) unless \(S_t=s\). The action is drawn from \(\pi(\cdot\mid S_t)\), so
\[
\begin{aligned}
\mathbb E[\delta_t\mid\mathcal F_t]
&=\sum_a\pi(a\mid S_t)
\left[r(S_t,a)+\gamma\sum_{s'}P(s'\mid S_t,a)V_t(s')\right]-V_t(S_t)\\
&=(T^\pi V_t)(S_t)-V_t(S_t).
\end{aligned}
\]
Conditioning only on \(S_t\) would still leave the data-dependent \(V_t\) random. The full-history conditioning is what makes the following noise a martingale difference:
\[
M_{t+1}=R_{t+1}+\gamma V_t(S_{t+1})-(T^\pi V_t)(S_t),
\qquad \mathbb E[M_{t+1}\mid\mathcal F_t]=0.
\]

{::nomarkdown}
<section class="rl-alg"><h4>Tabular TD(0) for a fixed policy</h4><ol><li>Initialize a table and a visit count for every nonterminal state. Start a trajectory under \(\pi\).</li>
<li>At \(s\), draw \(a\) from \(\pi(\cdot\mid s)\) and observe \((r,s',d)\), where \(d\) indicates true termination.</li>
<li>Form \(y=r\) if terminal and \(y=r+\gamma V(s')\) otherwise. Increment \(N(s)\) and set \(V(s)\gets V(s)+\alpha_{s,N(s)}(y-V(s))\).</li>
<li>Continue from \(s'\) or reset after termination. At a data cutoff with a valid continuation state, retain its bootstrap value.</li></ol></section>
{:/nomarkdown}

Define \(M_{t+1}=\delta_t-\mathbb E[\delta_t\mid\mathcal F_t]\). The noise has zero conditional mean at every iterate. The TD error itself has zero conditional mean when \(V_t=V^\pi\).

{::nomarkdown}
<span class="rl-anchor" id="exercise-11-3"></span>
{:/nomarkdown}

\begin{example}[[Example 6.2 (Target mean squared error).](#target-mse){: .note-permalink}]
Start in \(A\), move to \(B\) with reward zero, then receive \(2\) or \(10\) with equal probabilities and terminate. At \(\gamma=0.9\), \(V^\pi(B)=6\) and \(V^\pi(A)=5.4\). With a frozen estimate \(v\) at \(B\), the MC target is \(1.8\) or \(9\), while the TD target is \(0.9v\). Their mean squared errors for \(V^\pi(A)\) are \[\mathrm{MSE}_{\mathrm{MC}}=0.9^2\cdot16=12.96,\qquad \mathrm{MSE}_{\mathrm{TD}}=0.81(v-6)^2.\] A random estimate of \(v\) introduces an additional source of variance.
\end{example}
{: #target-mse data-result-number="6.2"}

{::nomarkdown}
<span class="rl-anchor" id="apply-the-theorem-to-tabular-td"></span>
{:/nomarkdown}

### 6.3  Almost sure convergence {#convergence}

At the \(k\)th visit to \(s\), let \(a_t(s)=\alpha_{s,k}\in(0,1]\) be deterministic in \((s,k)\) with \(\sum_k\alpha_{s,k}=\infty\) and \(\sum_k\alpha_{s,k}^2<\infty\). The underlying stochastic approximation theorem is proved in [Appendix B](/notes/reinforcement-learning/stochastic-approximation/#asynchronous).

\begin{theorem}[[Theorem 6.3 (on-policy TD convergence).](#theorem-on-policy-td-convergence){: .note-permalink}]
Assume bounded rewards, finite states and actions, \(0\le\gamma<1\), every state visited infinitely often almost surely, and the local step-size conditions just stated. Then tabular TD converges to \(V^\pi\) almost surely.
\end{theorem}
{: #theorem-on-policy-td-convergence data-result-number="6.3"}

{::nomarkdown}
<span class="rl-anchor" id="proof-2"></span>
{:/nomarkdown}

\begin{proof}
Choose a deterministic
\[
B=\max\{\|V_0\|_\infty,R_{\max}/(1-\gamma)\}.
\]
If \(\|V_t\|_\infty\le B\), the sampled target obeys
\[
|R_{t+1}+\gamma V_t(S_{t+1})|\le R_{\max}+\gamma B\le B.
\]
The update is a convex combination of the old coordinate and this target, so induction gives \(\|V_t\|_\infty\le B\) for all \(t\). Also \(|T^\pi V_t(s)|\le B\), so \(|M_{t+1}|\le2B\) and the conditional second moment is at most \(4B^2\). The history-conditioned calculation above proves zero conditional mean. Finally,
\[
\|T^\pi V-T^\pi W\|_\infty\le\gamma\|V-W\|_\infty,\qquad
T^\pi V^\pi=V^\pi.
\]
Use \(F=T^\pi\), selected coordinate \(S_t\), and set noise at unselected coordinates to zero. Every hypothesis of the stochastic contraction theorem is now verified.
\end{proof}
{: #proof-theorem-on-policy-td-convergence data-proof-status="proof"}

Irreducibility of a finite policy chain is one sufficient way to obtain infinite visitation; aperiodicity is not needed for this proof. The step-size conditions concern the visits to each coordinate, not just a single global sum. Constant steps do not satisfy the theorem and generally leave persistent noise.

\begin{example}[[Worked example 6.4 (deterministic TD still has gradual convergence).](#example-deterministic-td-still-has-gradual-convergence){: .note-permalink}]
In one state with reward \(1\), \(\gamma=1/2\), \(V_0=0\), and local step \(\alpha_k=1/k\), the first estimates are
\[
V_1=1,\qquad V_2=1+\tfrac12(1-\tfrac12)=\tfrac54,\qquad
V_3=\tfrac54+\tfrac13(1-\tfrac58)=\tfrac{11}8.
\]
The true value is \(2\). If \(e_k=2-V_k\), then
\[
e_k=(1-\alpha_k/2)e_{k-1},\qquad
0\le e_k\le2\exp\left(-\tfrac12\sum_{j=1}^k\alpha_j\right)\to0.
\]
Noise is absent here; diminishing steps alone make the recursion slower than exact value iteration.
\end{example}
{: #example-deterministic-td-still-has-gradual-convergence data-result-number="6.4"}

{::nomarkdown}
<div class="rl-interactive" data-model="walk"></div>
{:/nomarkdown}

### 6.4  Multistep returns and eligibility traces {#traces}

\begin{definition}[[Definition 6.5 (Multistep and lambda returns).](#definition-multistep-and-lambda-returns){: .note-permalink}]
Fix a bounded value vector \(V\) throughout the calculation, and assume bounded rewards and \(\gamma<1\). Define
\[
G_t^{(n)}=\sum_{k=0}^{n-1}\gamma^kR_{t+k+1}+\gamma^nV(S_{t+n}),\qquad
G_t^\lambda=(1-\lambda)\sum_{n=1}^\infty\lambda^{n-1}G_t^{(n)}
\]
for \(0\le\lambda<1\). At \(\lambda=0\), interpret the weights as unit mass at \(n=1\).
\end{definition}
{: #definition-multistep-and-lambda-returns data-result-number="6.5"}

\begin{proposition}[[Proposition 6.6 (controlled Monte Carlo limit).](#proposition-controlled-monte-carlo-limit){: .note-permalink}]
Let \(C=\|V\|_\infty+R_{\max}/(1-\gamma)\). Then
\[
|G_t^{(n)}-G_t|\le C\gamma^n,\qquad
|G_t^\lambda-G_t|\le
C\frac{\gamma(1-\lambda)}{1-\gamma\lambda}.
\]
Consequently \(G_t^\lambda\to G_t\) uniformly over paths, and hence in \(L^1\), as \(\lambda\uparrow1\).
\end{proposition}
{: #proposition-controlled-monte-carlo-limit data-result-number="6.6"}

\begin{proof}
Subtract the infinite return, leaving a bootstrap term and a discounted reward tail:
\[
G_t^{(n)}-G_t
=\gamma^nV(S_{t+n})-\sum_{k=n}^\infty\gamma^kR_{t+k+1}.
\]
Their absolute values sum to at most \(C\gamma^n\). The lambda weights are nonnegative and sum to one, so
\[
\begin{aligned}
|G_t^\lambda-G_t|
&\le(1-\lambda)\sum_{n\ge1}\lambda^{n-1}|G_t^{(n)}-G_t|\\
&\le C(1-\lambda)\sum_{n\ge1}\lambda^{n-1}\gamma^n
=C\frac{\gamma(1-\lambda)}{1-\gamma\lambda}.
\end{aligned}
\]
The denominator tends to \(1-\gamma>0\). The deterministic upper bound proves both pathwise and \(L^1\) convergence, without an unspecified Abelian-limit argument.
\end{proof}
{: #proof-proposition-controlled-monte-carlo-limit data-proof-status="proof"}

\begin{proposition}[[Proposition 6.7 (lambda resolvent).](#proposition-lambda-resolvent){: .note-permalink}]
For a fixed stationary policy,
\[
T_\lambda^\pi V=(1-\lambda)\sum_{n\ge1}\lambda^{n-1}(T^\pi)^nV
=V+(I-\gamma\lambda P_\pi)^{-1}(T^\pi V-V).
\]
Its fixed point is \(V^\pi\), and its sup-norm Lipschitz constant is at most
\(\kappa_\lambda=\gamma(1-\lambda)/(1-\gamma\lambda)<1\).
\end{proposition}
{: #proposition-lambda-resolvent data-result-number="6.7"}

\begin{proof}
Induction on \(n\) gives
\[
(T^\pi)^nV-V
=\sum_{k=0}^{n-1}\gamma^kP_\pi^k(T^\pi V-V).
\]
The weighted double sum of norms is bounded by
\[
(1-\lambda)\sum_{n\ge1}\lambda^{n-1}
\sum_{k=0}^{n-1}\gamma^k\|T^\pi V-V\|_\infty
\le\frac{\|T^\pi V-V\|_\infty}{1-\gamma}.
\]
Thus rearrangement is justified by absolute convergence. For a fixed \(k\),
\((1-\lambda)\sum_{n=k+1}^\infty\lambda^{n-1}=\lambda^k\). Hence
\[
T_\lambda^\pi V-V
=\sum_{k\ge0}(\gamma\lambda)^kP_\pi^k(T^\pi V-V).
\]
This is the resolvent formula. Taking differences cancels rewards:
\[
T_\lambda^\pi V-T_\lambda^\pi W
=(1-\lambda)\sum_{n\ge1}\lambda^{n-1}\gamma^nP_\pi^n(V-W).
\]
Its norm is at most \(\kappa_\lambda\|V-W\|_\infty\). Substituting \(V^\pi\) in the resolvent yields a fixed point; contraction proves uniqueness.
\end{proof}
{: #proof-proposition-lambda-resolvent data-proof-status="proof"}

\begin{proposition}[[Proposition 6.8 (TD-error expansion).](#proposition-td-error-expansion){: .note-permalink}]
For fixed \(V\), put \(\delta_t=R_{t+1}+\gamma V(S_{t+1})-V(S_t)\). Then
\[
G_t^\lambda-V(S_t)=\sum_{k=0}^\infty(\gamma\lambda)^k\delta_{t+k}.
\]
\end{proposition}
{: #proposition-td-error-expansion data-result-number="6.8"}

\begin{proof}
For each finite \(n\), expand and cancel the intermediate value terms:
\[
\begin{aligned}
\sum_{k=0}^{n-1}\gamma^k\delta_{t+k}
&=\sum_{k=0}^{n-1}\gamma^kR_{t+k+1}
+\sum_{k=0}^{n-1}\gamma^{k+1}V(S_{t+k+1})
-\sum_{k=0}^{n-1}\gamma^kV(S_{t+k})\\
&=G_t^{(n)}-V(S_t).
\end{aligned}
\]
Since \(|\delta_t|\le D:=R_{\max}+(1+\gamma)\|V\|_\infty\), the weighted sum of absolute terms is at most \(D/(1-\gamma)\). Weight by \((1-\lambda)\lambda^{n-1}\), rearrange the absolutely convergent double sum, and use the same weight identity:
\[
(1-\lambda)\sum_{n\ge1}\lambda^{n-1}\sum_{k=0}^{n-1}\gamma^k\delta_{t+k}
=\sum_{k\ge0}(\gamma\lambda)^k\delta_{t+k}.
\]
\end{proof}
{: #proof-proposition-td-error-expansion data-proof-status="proof"}

\begin{theorem}[[Theorem 6.9 (offline forward–backward equivalence).](#theorem-offline-forwardbackward-equivalence){: .note-permalink}]
For a finite episode ending at time \(H\), take terminal value zero and extend rewards and values by zero thereafter. Hold \(V\) fixed during the episode. Let features be \(\phi_t=\phi(S_t)\) and \(z_{-1}=0,\ z_t=\gamma\lambda z_{t-1}+\phi_t\). With a common step \(\alpha\), the total forward and backward updates agree:
\[
\alpha\sum_{t=0}^{H-1}[G_t^\lambda-V(S_t)]\phi_t
=\alpha\sum_{k=0}^{H-1}\delta_k z_k.
\]
\end{theorem}
{: #theorem-offline-forwardbackward-equivalence data-result-number="6.9"}

\begin{proof}
The preceding identity terminates at \(H-1\) because all later TD errors are zero. Expanding the trace recursively gives
\[
z_k=\sum_{t=0}^k(\gamma\lambda)^{k-t}\phi_t.
\]
All sums are finite, so their order can be exchanged directly:
\[
\begin{aligned}
\sum_{t=0}^{H-1}[G_t^\lambda-V(S_t)]\phi_t
&=\sum_{t=0}^{H-1}\sum_{k=t}^{H-1}
(\gamma\lambda)^{k-t}\delta_k\phi_t\\
&=\sum_{k=0}^{H-1}\delta_k
\sum_{t=0}^k(\gamma\lambda)^{k-t}\phi_t
=\sum_{k=0}^{H-1}\delta_kz_k.
\end{aligned}
\]
If \(V\) changes within the episode, the telescoping calculation no longer uses one fixed function; ordinary online accumulating traces are then not exactly this offline forward view. True-online TD uses a corrected trace to obtain a corresponding online identity.
\end{proof}
{: #proof-theorem-offline-forwardbackward-equivalence data-proof-status="proof"}

\begin{example}[[Worked example 6.10 (two rewards and two credits).](#example-two-rewards-and-two-credits){: .note-permalink}]
Let an episode have rewards \(R_1=0,R_2=1\), terminal state at time 2, \(V=0\), and \(\gamma=\lambda=1/2\). Then \(\delta_0=0,\delta_1=1\), and
\[
G_0^\lambda=(\gamma\lambda)\delta_1=\tfrac14,\qquad G_1^\lambda=1.
\]
For distinct state indicators \(e_0,e_1\), the last trace is \(z_1=\tfrac14e_0+e_1\). The backward update \(\alpha\delta_1z_1\) therefore assigns exactly the same credits as the two forward errors.
\end{example}
{: #example-two-rewards-and-two-credits data-result-number="6.10"}

At \(\lambda=1\) in a finite episode, define the forward target by the full return. The telescoping sum is finite, so the offline identity also holds at this endpoint. Updating the weights during the rollout no longer keeps the forward targets fixed.

{::nomarkdown}
<span class="rl-anchor" id="exercise-9-2"></span>
{:/nomarkdown}

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-6-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-1">Exercise 6.1.</a></strong> Three episodes have \((Y_i,N_i)=(6,2),(0,0),(9,1)\). Compare pooling visits with averaging the means of nonempty episodes.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Identify the weight assigned to each episode.

</details>

<details markdown="1">
<summary>Solution</summary>

Pooling gives \((6+9)/(2+1)=5\). Equal weighting gives \((3+9)/2=6\). The second statistic gives one vote per nonempty episode, even if the number of visits is informative.

</details>

</li>

<li id="exercise-6-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-2">Exercise 6.2.</a></strong> For iid episodes with finite second moments derive an asymptotic standard error for the pooled estimator \(\hat v\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Write the centered ratio using \(Y_i-vN_i\).

</details>

<details markdown="1">
<summary>Solution</summary>

With \(m\) episodes, \(\sqrt m(\hat v-v)=\sqrt m\,\overline{(Y-vN)}/\bar N\). The central limit theorem and Slutsky’s theorem give variance \(\operatorname{Var}(Y-vN)/(\mathbb E N)^2\). Use the sample standard deviation of \(Y_i-\hat vN_i\) divided by \(\sqrt m\,\bar N\). Keep zero-visit episodes in this calculation.

</details>

</li>

<li id="exercise-6-3" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-3">Exercise 6.3.</a></strong> If rewards lie in \([0,1]\), improve the sampling constant.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the length of the smaller interval containing each return in Hoeffding’s inequality.

</details>

<details markdown="1">
<summary>Solution</summary>

Returns lie in \([0,B]\), an interval of length \(B\). Hoeffding gives \(B\sqrt{\log(2/\delta)/(2n)}\), half the previous radius. Truncation is unchanged.

</details>

</li>

<li id="exercise-6-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-4">Exercise 6.4.</a></strong> For \(\gamma=1/2,R_{\max}=1\), choose \(H,n\) making the stated bound at most \(0.1\) with confidence \(0.95\), allocating half to each error.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Allocate the tolerance between the geometric truncation term and the sampling term, then solve each inequality.

</details>

<details markdown="1">
<summary>Solution</summary>

Here \(B=2\). Require \(2(1/2)^H\le0.05\), so \(H=6\). Require \(2\sqrt{2\log40/n}\le0.05\), so \(n\ge3200\log40\); \(n=11805\) suffices.

</details>

</li>

<li id="exercise-6-5" markdown="1">

<span class="rl-anchor" id="exercise-11-1"></span>

<span class="rl-anchor" id="exercise-9-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-5">Exercise 6.5.</a></strong> For \(\alpha_k=k^{-p}\), which exponents satisfy both step-size requirements?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Apply the power-series convergence criterion separately to the steps and their squares.

</details>

<details markdown="1">
<summary>Solution</summary>

The series \(\sum k^{-p}\) diverges for \(p\le1\), while \(\sum k^{-2p}\) converges for \(2p>1\). Thus \(1/2<p\le1\).

</details>

</li>

<li id="exercise-6-6" markdown="1">

<span class="rl-anchor" id="exercise-11-4"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-6">Exercise 6.6.</a></strong> For the random final reward above, which frozen estimates \(v\) at \(B\) give TD smaller target MSE than MC?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Compare squared bias with \(12.96\).

</details>

<details markdown="1">
<summary>Solution</summary>

The inequality is \(0.9^2(v-6)^2<12.96\). Taking square roots gives \(|v-6|<4\), hence \(2<v<10\). This comparison conditions on the table and concerns one target, not the final estimator.

</details>

</li>

<li id="exercise-6-7" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-7">Exercise 6.7.</a></strong> Compute \(\kappa_\lambda\) at \(\gamma=0.9\) for \(\lambda=0,1/2,0.9\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Substitute each trace parameter into the contraction coefficient before comparing the values.

</details>

<details markdown="1">
<summary>Solution</summary>

The values are \(0.9\), \(0.45/0.55=9/11\), and \(0.09/0.19=9/19\). Longer expected backups contract more strongly, although sampled returns can have more noise.

</details>

</li>

<li id="exercise-6-8" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-8">Exercise 6.8.</a></strong> In Worked example 6.10 with rewards \(0,1\), replace \(\lambda\) by 1. What are the forward credits?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Use the Monte Carlo endpoint and the finite trace recursion.

</details>

<details markdown="1">
<summary>Solution</summary>

Define the endpoint by the Monte Carlo return. The credits are \(G_0=1/2\) and \(G_1=1\); the trace is \(z_1=(1/2)e_0+e_1\). The finite-episode identity remains valid at \(\lambda=1\).

</details>

</li>

<li id="exercise-6-9" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-9">Exercise 6.9.</a></strong> For a three-step episode give the weights of the one-, two- and three-step targets when \(\lambda=0.8\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Collect the entire remaining tail at termination.

</details>

<details markdown="1">
<summary>Solution</summary>

They are \(1-\lambda=0.2\), \((1-\lambda)\lambda=0.16\) and \(\lambda^2=0.64\). The last weight includes all longer targets, which equal the completed return.

</details>

</li>

<li id="exercise-6-10" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-6-10">Exercise 6.10.</a></strong> Two consecutive visits to \(A\) start with zero trace. Compute its accumulating trace after the second visit at \(\gamma=0.9,\lambda=0.8\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The first unit has decayed once.

</details>

<details markdown="1">
<summary>Solution</summary>

The first visit gives one, the second gives \(0.72+1=1.72\). Replacing the trace by one on every visit would implement a different weighting.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 3</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton and Barto, Reinforcement Learning: An Introduction, second edition</a></li>
<li><a href="/notes/probability-theory/strong-law-of-large-numbers/">strong law</a></li>
<li><a href="/notes/probability-theory/doob-inequalities-martingale-convergence/">nonnegative supermartingale convergence theorem</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
