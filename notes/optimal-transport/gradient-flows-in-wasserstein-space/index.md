---
layout: note-detail
breadcrumb_child_label_en: "17. Wasserstein gradient flows and the JKO scheme"
breadcrumb_child_label_fr: "17. Flots de gradient de Wasserstein et schéma JKO"
breadcrumb_child_label_zh: "17. 瓦瑟斯坦梯度流与 JKO 格式"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/displacement-convexity/"
note_next_url: "/notes/optimal-transport/diffusion-and-interaction-equations/"
note_template: unified-v1
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Derive a JKO step, its energy estimate, and the distinction between an EVI theorem and a formal PDE.</p>

A gradient flow moves in the direction of steepest energy decrease. In Wasserstein space, the motion is a continuity equation whose velocity is the negative gradient of the first variation. The Jordan--Kinderlehrer--Otto scheme constructs this flow through repeated variational minimization.

### Implicit Euler in a metric space {#implicit-euler-in-a-metric-space}

For a smooth function \(F\) on \(\mathbb R^d\), implicit Euler for \(\dot x=-\nabla F(x)\) is
\[
x_{k+1}\in\operatorname*{arg\,min}_x
\left\{F(x)+\frac{|x-x_k|^2}{2\tau}\right\}.
\]
The optimality condition \(\nabla F(x_{k+1})+(x_{k+1}-x_k)/\tau=0\) is the backward Euler equation. Replacing Euclidean distance by \(W_2\) gives a definition that requires no linear structure on measures.

### The JKO minimizing movement {#the-jko-minimizing-movement}

\begin{definition}[[Definition 17.1 (The JKO minimizing movement).](#definition-the-jko-minimizing-movement){: .note-permalink aria-label="Link to definition 17.1"}]
Starting from \(\mu_\tau^0\in\mathcal P_2\) with finite energy, set
\[
\mu_\tau^{k+1}\in\operatorname*{arg\,min}_{\mu\in\mathcal P_2}
\left\{\mathcal F(\mu)+\frac{W_2^2(\mu,\mu_\tau^k)}{2\tau}\right\}.
\]
Write \(\bar\mu_\tau(0)=\mu_\tau^0\) and \(\bar\mu_\tau(t)=\mu_\tau^k\) on \(((k-1)\tau,k\tau]\). The step trades energy reduction against transport effort.
\end{definition}
{: #definition-the-jko-minimizing-movement data-result-number="17.1"}

\begin{theorem}[[Theorem 17.2 (One-step existence: a sufficient weak-topology criterion).](#theorem-one-step-existence-a-sufficient-weak-topology-criterion){: .note-permalink aria-label="Link to theorem 17.2"}]
Suppose \(\mathcal F\) is proper, bounded below, and sequentially lower semicontinuous under weak convergence of probability measures in \(\mathcal P_2(\mathbb R^d)\). If the old iterate has finite energy, every step has a minimizer.
\end{theorem}
{: #theorem-one-step-existence-a-sufficient-weak-topology-criterion data-result-number="17.2"}

\begin{proof}
Write \(\eta\) for the old iterate and \(b=\inf\mathcal F> -\infty\). For a minimizing sequence \(\mu_j\), discard finitely many terms so
\[
\mathcal F(\mu_j)+\frac{W_2^2(\mu_j,\eta)}{2\tau}\le\mathcal F(\eta)+1.
\]
Thus \(W_2^2(\mu_j,\eta)\le2\tau(\mathcal F(\eta)+1-b)\). Integrate \(|x|^2\le2|x-y|^2+2|y|^2\) against an optimal coupling to obtain
\[
\int|x|^2\,\mathrm{d}\mu_j
\le2W_2^2(\mu_j,\eta)+2\int|y|^2\,\mathrm{d}\eta
\le4\tau(\mathcal F(\eta)+1-b)+2\int|y|^2\,\mathrm{d}\eta=:M.
\]
In particular \(\mu_j(|x|>R)\le M/R^2\). Markov and Prokhorov yield a weakly convergent subsequence \(\mu_j\Rightarrow\mu\); Portmanteau gives \(\int|x|^2\,\mathrm{d}\mu<\infty\). Optimal couplings of \(\mu_j,\eta\) are tight, so the cost liminf inequality gives \(W_2^2(\mu,\eta)\le\liminf_jW_2^2(\mu_j,\eta)\). Let \(J(\mu)=\mathcal F(\mu)+W_2^2(\mu,\eta)/(2\tau)\). Since \(\mathcal F\ge b\), adding the two lower bounds is legitimate and gives
\[
\inf J\le J(\mu)
\le\liminf_j\mathcal F(\mu_j)+\liminf_j\frac{W_2^2(\mu_j,\eta)}{2\tau}
\le\liminf_jJ(\mu_j)=\inf J.
\]
Thus \(\mu\) attains the infimum. Weak convergence, rather than unproved \(W_2\)-compactness, is what this argument uses.
\end{proof}
{: #proof-1 data-proof-status="proof"}

This is a sufficient criterion, not the most general JKO theorem. Entropy on all of \(\mathbb R^d\) is not bounded below; it needs a separate lower-bound argument or a confining potential. Another valid route assumes compact penalized sublevels in \(W_2\) and \(W_2\)-lower semicontinuity. A mere second-moment bound cannot replace that compactness assumption.

### Discrete energy estimates {#discrete-energy-estimates}

\begin{proposition}[[Proposition 17.3 (Energy dissipation).](#proposition-energy-dissipation){: .note-permalink aria-label="Link to proposition 17.3"}]
Each JKO step satisfies
\[
\mathcal F(\mu_\tau^{k+1})
+\frac{1}{2\tau}W_2^2(\mu_\tau^{k+1},\mu_\tau^k)
\le\mathcal F(\mu_\tau^k).
\]
Hence, for \(N\tau\le T\),
\[
\sum_{k=0}^{N-1}\frac{W_2^2(\mu_\tau^{k+1},\mu_\tau^k)}{\tau}
\le2\{\mathcal F(\mu_\tau^0)-\inf\mathcal F\}.
\]
\end{proposition}
{: #proposition-energy-dissipation data-result-number="17.3"}

\begin{proof}
The old iterate is an admissible competitor, so minimality and \(W_2(\mu_\tau^k,\mu_\tau^k)=0\) give
\[
\mathcal F(\mu_\tau^{k+1})+\frac{W_2^2(\mu_\tau^{k+1},\mu_\tau^k)}{2\tau}
\le\mathcal F(\mu_\tau^k)+0.
\]
Rearrange and sum from \(k=0\) to \(N-1\):
\[
\begin{aligned}
\sum_{k=0}^{N-1}\frac{W_2^2(\mu_\tau^{k+1},\mu_\tau^k)}{2\tau}
&\le\sum_{k=0}^{N-1}\bigl(\mathcal F(\mu_\tau^k)-\mathcal F(\mu_\tau^{k+1})\bigr)\\
&=\mathcal F(\mu_\tau^0)-\mathcal F(\mu_\tau^N)
\le\mathcal F(\mu_\tau^0)-\inf\mathcal F.
\end{aligned}
\]
Multiplying by two proves the dissipation estimate.
\end{proof}
{: #proof-2 data-proof-status="proof"}

\begin{corollary}[[Corollary 17.4 (Temporal modulus).](#corollary-temporal-modulus){: .note-permalink aria-label="Link to corollary 17.4"}]
For grid times \(s=m\tau<n\tau=t\),
\[
W_2(\mu_\tau^m,\mu_\tau^n)
\le\sum_{k=m}^{n-1}W_2(\mu_\tau^k,\mu_\tau^{k+1})
\le C\sqrt{t-s+\tau}.
\]
More precisely, writing \(C^2=2(\mathcal F(\mu_\tau^0)-\inf\mathcal F)\),
\[
\sum_{k=m}^{n-1}W_2(\mu_\tau^k,\mu_\tau^{k+1})
\le\sqrt{(n-m)\tau}\left(\sum_{k=m}^{n-1}\frac{W_2^2(\mu_\tau^k,\mu_\tau^{k+1})}{\tau}\right)^{1/2}
\le C\sqrt{t-s}.
\]
For arbitrary times of the piecewise constant interpolation, rounding to grid times changes \(t-s\) by at most \(\tau\), yielding the stated relaxed bound.
\end{corollary}
{: #corollary-temporal-modulus data-result-number="17.4"}

### Euler equation of one step {#euler-equation-of-one-step}

\begin{proposition}[[Proposition 17.5 (First-order condition (smooth setting)).](#proposition-first-order-condition-smooth-setting){: .note-permalink aria-label="Link to proposition 17.5"}]
Assume the energy has the directional expansion
\[
\mathcal F((\operatorname{id}+h\xi)_\#\mu)=\mathcal F(\mu)+h\int\nabla(\delta\mathcal F/\delta\rho)\cdot\xi\,\mathrm{d}\mu+o(|h|)
\]
for every \(\xi\in C_c^\infty(\mathbb R^d;\mathbb R^d)\), with the displayed gradient locally integrable against \(\mu\). Suppose \(\mu_\tau^{k+1}=\rho\,\mathrm{d}x\), \(\mathcal F\) has first variation \(\delta\mathcal F/\delta\rho\), and \(T\) is the optimal map from \(\mu_\tau^{k+1}\) to \(\mu_\tau^k\). Then
\[
\frac{T(x)-x}{\tau}
=
\nabla\!\left(\frac{\delta\mathcal F}{\delta\rho}(x)\right)
\quad\text{for }\mu_\tau^{k+1}\text{-almost every }x.
\]
\end{proposition}
{: #proposition-first-order-condition-smooth-setting data-result-number="17.5"}

\begin{proof}
Write \(\mu=\mu_\tau^{k+1}\), \(\eta=\mu_\tau^k\), and \(\mu_h=(\operatorname{id}+h\xi)_\#\mu\). The coupling \((x+h\xi(x),T(x))_\#\mu\) gives the exact upper bound
\[
\frac12W_2^2(\mu_h,\eta)-\frac12W_2^2(\mu,\eta)
\le h\int(x-T(x))\cdot\xi(x)\,\mathrm{d}\mu+\frac{h^2}{2}\int|\xi|^2\,\mathrm{d}\mu.
\]
Minimality and the assumed energy expansion imply
\[
0\le\mathcal F(\mu_h)+\frac{W_2^2(\mu_h,\eta)}{2\tau}-\mathcal F(\mu)-\frac{W_2^2(\mu,\eta)}{2\tau}
\le h A+o(|h|),
\]
where \(A=\int[\nabla(\delta\mathcal F/\delta\rho)+(x-T(x))/\tau]\cdot\xi\,\mathrm{d}\mu\). Write the remainder as \(r(h)\) with \(r(h)/|h|\to0\). The inequality \(hA+r(h)\ge0\) gives
\[
A\ge-r(h)/h\quad(h>0),\qquad A\le-r(h)/h\quad(h<0).
\]
Taking the respective one-sided limits yields \(A\ge0\) and \(A\le0\), hence \(A=0\). Thus the locally integrable vector field
\[
G=\nabla(\delta\mathcal F/\delta\rho)+(\operatorname{id}-T)/\tau
\]
satisfies \(\int G\cdot\xi\,\mathrm{d}\mu=0\) for all smooth compactly supported vector fields. Each component of the locally finite signed measure \(G\mu\) annihilates all test functions, hence is zero. Therefore \(G=0\) \(\mu\)-almost everywhere, which is the asserted identity. This proof uses an upper bound for transport cost and both signs of the perturbation; an upper bound alone does not establish differentiability of that cost.
\end{proof}
{: #proof-3 data-proof-status="proof"}

### Metric slope and energy dissipation {#metric-slope-and-energy-dissipation}

\begin{definition}[[Definition 17.6 (Metric slope and energy dissipation).](#definition-metric-slope-and-energy-dissipation){: .note-permalink aria-label="Link to definition 17.6"}]
The descending metric slope is
\[
|\partial\mathcal F|(\mu)
=\limsup_{\nu\to\mu}
\frac{(\mathcal F(\mu)-\mathcal F(\nu))_+}{W_2(\mu,\nu)}.
\]
A curve of maximal slope satisfies the energy-dissipation inequality
\[
\mathcal F(\mu_T)
+\frac12\int_0^T|\dot\mu_t|^2\,\mathrm{d}t
+\frac12\int_0^T|\partial\mathcal F|(\mu_t)^2\,\mathrm{d}t
\le\mathcal F(\mu_0).
\]
\end{definition}
{: #definition-metric-slope-and-energy-dissipation data-result-number="17.6"}

For sufficiently regular displacement-convex functionals, the inequality is an equality, and the minimal velocity satisfies
\[
v_t=-\nabla\!\left(\frac{\delta\mathcal F}{\delta\rho_t}\right),
\qquad
\partial_t\rho_t
=\nabla\cdot\left(
\rho_t\nabla\frac{\delta\mathcal F}{\delta\rho_t}
\right).
\]

### Passage to continuous time {#passage-to-continuous-time}

The discrete action estimate gives temporal control but not spatial \(W_2\)-compactness. To obtain a curve of maximal slope one also needs a topology with compact sublevels, lower semicontinuity of the slope, and a chain-rule property (a strong upper gradient). General minimizing-movement theory makes these hypotheses precise; see <a href="https://doi.org/10.1007/978-3-7643-8722-8">Ambrosio–Gigli–Savaré, Chapters 2–4 and 11</a>. Ordinary geodesic convexity in a general metric space should not be silently substituted for all of them.

\begin{theorem}[[Theorem 17.7 (A concrete evolution theorem (external result)).](#theorem-a-concrete-evolution-theorem-external-result){: .note-permalink aria-label="Link to theorem 17.7"}]
Let \(V\in C^2(\mathbb R^d)\) satisfy \(\lambda I\le D^2V\le L I\), with \(0<\lambda\le L<\infty\), and define
\[
\mathcal F(\rho\,\mathrm{d}x)=\int\rho\log\rho\,\mathrm{d}x+\int V\rho\,\mathrm{d}x,
\]
extended by \(+\infty\) off densities. For \(\mu_0\in\mathcal P_2\) of finite energy, JKO interpolants converge locally uniformly in \(W_2\) as \(\tau\downarrow0\) to the unique \(EVI_\lambda\) flow. Its densities solve \(\partial_t\rho=\Delta\rho+\nabla\cdot(\rho\nabla V)\) weakly.
\end{theorem}
{: #theorem-a-concrete-evolution-theorem-external-result data-result-number="17.7" data-result-status="external"}

\begin{remark}[[Remark 17.8 (used and hypotheses).](#remark-used-and-hypotheses){: .note-permalink aria-label="Link to remark 17.8"}]
This is the JKO/EVI convergence theorem for entropy plus a uniformly convex potential, from <a href="https://doi.org/10.1007/978-3-7643-8722-8">Ambrosio–Gigli–Savaré, Chapter 11</a>. The Hessian bounds give quadratic confinement, a globally Lipschitz drift, and \(\lambda\)-convexity along generalized geodesics. Writing \(\mathcal F=\operatorname{KL}(\cdot\|Z^{-1}e^{-V}\mathrm{d}x)-\log Z\) gives properness and the needed lower bound. Finite initial energy and second moment are included in the statement. The theorem supplies convergence and identification of the weak PDE; the discrete action estimate by itself supplies neither. The following solvable case proves a continuous-time limit directly.
\end{remark}
{: #remark-used-and-hypotheses data-result-number="17.8"}

\begin{proposition}[[Proposition 17.9 (A complete JKO limit for Gaussian heat flow).](#proposition-a-complete-jko-limit-for-gaussian-heat-flow){: .note-permalink aria-label="Link to proposition 17.9"}]
For entropy alone, starting from \(N(0,s_0^2I_d)\), \(s_0>0\), each step is \(N(0,s_k^2I_d)\), where
\[
s_{k+1}=\frac{s_k+\sqrt{s_k^2+4\tau}}2.
\]
The interpolants converge uniformly in \(W_2\) on every bounded time interval to \(N(0,(s_0^2+2t)I_d)\), the heat flow.
\end{proposition}
{: #proposition-a-complete-jko-limit-for-gaussian-heat-flow data-result-number="17.9"}

\begin{proof}
For any competitor of mean \(m\) and \(d\sigma^2=\int|x-m|^2\,\mathrm{d}\mu\), write \(g(x)=(2\pi\sigma^2)^{-d/2}\exp(-|x-m|^2/(2\sigma^2))\). For a density \(\rho\),
\[
\begin{aligned}
0\le H(\mu\mid g\,\mathrm{d}x)
&=\int\rho\log\rho\,\mathrm{d}x-\int\log g\,\mathrm{d}\mu\\
&=\operatorname{Ent}(\mu)+\tfrac d2\log(2\pi\sigma^2)+\frac{d\sigma^2}{2\sigma^2}.
\end{aligned}
\]
Thus
\[
\operatorname{Ent}(\mu)\ge-\frac d2\log(2\pi e\sigma^2).
\]
For every coupling with \(Y\sim N(0,s_k^2I_d)\), Cauchy–Schwarz gives
\(\mathbb E[(X-m)\cdot Y]\le d\sigma s_k\), so
\[
W_2^2(\mu,N(0,s_k^2I_d))\ge |m|^2+d(\sigma-s_k)^2.
\]
Indeed,
\[
\mathbb E|X-Y|^2=|m|^2+d\sigma^2+ds_k^2-2\mathbb E[(X-m)\cdot Y]
\ge|m|^2+d(\sigma-s_k)^2.
\]
For \(X=\sigma Z,Y=s_kZ\), \(Z\sim N(0,I_d)\), both entropy and transport bounds are equalities. Measures without densities have infinite entropy; the bounds also exclude a minimizing sequence with \(\sigma\to0\) or \(\sigma\to\infty\). Thus minimization over all \(\mathcal P_2\) reduces to \(m=0\) and the strictly convex scalar function \(-d\log\sigma+d(\sigma-s_k)^2/(2\tau)\). Its derivatives are
\[
f'(\sigma)=-d/\sigma+d(\sigma-s_k)/\tau,\qquad
f''(\sigma)=d/\sigma^2+d/\tau>0.
\]
The equation \(f'(\sigma)=0\) is \(\sigma^2-s_k\sigma-\tau=0\). Its unique positive root is the stated recurrence.

The recurrence gives \(s_{k+1}-s_k=\tau/s_{k+1}>0\) and
\[
s_{k+1}^2-s_k^2=(s_{k+1}-s_k)(2s_{k+1}-(s_{k+1}-s_k))
=2\tau-\tau^2/s_{k+1}^2.
\]
Summing from zero to \(k-1\), and using \(s_{j+1}\ge s_0\), gives
\[
s_{k+1}^2-s_k^2=2\tau-\frac{\tau^2}{s_{k+1}^2},\qquad
0\le s_0^2+2k\tau-s_k^2\le\frac{k\tau^2}{s_0^2}.
\]
If \(t\in((k-1)\tau,k\tau]\subset[0,T+\tau]\), then
\[
|s_k^2-(s_0^2+2t)|\le\frac{(T+\tau)\tau}{s_0^2}+2\tau.
\]
The Gaussian distance is \(\sqrt d\,|s_k-\sqrt{s_0^2+2t}|\), at most \(\sqrt d/(2s_0)\) times this bound. It tends uniformly to zero. Finally, the density with variance \(a(t)=s_0^2+2t\) satisfies
\(\partial_t\rho=(-d/a+|x|^2/a^2)\rho=\Delta\rho\), by direct differentiation.
\end{proof}
{: #proof-4 data-proof-status="proof"}

### Evolution variational inequalities {#evolution-variational-inequalities}

\begin{definition}[[Definition 17.10 (Evolution variational inequalities).](#definition-evolution-variational-inequalities){: .note-permalink aria-label="Link to definition 17.10"}]
An \(EVI_\lambda\) gradient flow satisfies, for every comparison measure \(\nu\),
\[
\frac12\frac{\mathrm{d}}{\mathrm{d}t}W_2^2(\mu_t,\nu)
+\frac{\lambda}{2}W_2^2(\mu_t,\nu)
\le\mathcal F(\nu)-\mathcal F(\mu_t)
\]
for almost every \(t>0\).
\end{definition}
{: #definition-evolution-variational-inequalities data-result-number="17.10"}

\begin{theorem}[[Theorem 17.11 (Contraction and uniqueness).](#theorem-contraction-and-uniqueness){: .note-permalink aria-label="Link to theorem 17.11"}]
If two curves \(\mu_t,\nu_t\) solve the same \(EVI_\lambda\) flow, then
\[
W_2(\mu_t,\nu_t)\le e^{-\lambda t}W_2(\mu_0,\nu_0).
\]
In particular, the flow is unique and depends continuously on its initial law.
\end{theorem}
{: #theorem-contraction-and-uniqueness data-result-number="17.11"}

\begin{proof}
Work on \([a,b]\subset(0,\infty)\), where the EVI curves are locally absolutely continuous and their energies locally integrable. Set \(D(t,s)=\tfrac12W_2^2(\mu_t,\nu_s)\). For a fixed comparison time, each EVI holds almost everywhere in the other time. Fubini and the two EVI inequalities give, for almost every \((t,s)\),
\[
\partial_tD(t,s)+\lambda D(t,s)\le\mathcal F(\nu_s)-\mathcal F(\mu_t),\qquad
\partial_sD(t,s)+\lambda D(t,s)\le\mathcal F(\mu_t)-\mathcal F(\nu_s).
\]
On a compact time rectangle the distances are bounded by some \(M\). The inequality
\[
|D(t+h,s)-D(t,s)|
\le\tfrac12\bigl[W_2(\mu_{t+h},\nu_s)+W_2(\mu_t,\nu_s)\bigr]W_2(\mu_{t+h},\mu_t)
\]
therefore yields \(|\partial_tD(t,s)|\le M|\dot\mu_t|\) almost everywhere, and likewise \(|\partial_sD(t,s)|\le M|\dot\nu_s|\). These bounds are integrable on the rectangle. Adding the inequalities is therefore valid also in distributions:
\[
(\partial_t+\partial_s)D+2\lambda D\le0.
\]
Use coordinates \(t=r+q\), \(s=r-q\). For almost every \(q\), the function \(r\mapsto D(r+q,r-q)\) is absolutely continuous and obeys \(\partial_rD\le-2\lambda D\). Writing \(G_q(r)=D(r+q,r-q)\), the chain rule for the linear change of variables gives \(G_q'=(\partial_t+\partial_s)D\). Hence
\[
\frac{\mathrm{d}}{\mathrm{d}r}\bigl(e^{2\lambda r}G_q(r)\bigr)
=e^{2\lambda r}(G_q'+2\lambda G_q)\le0
\quad\text{a.e.}
\]
Integration gives
\[
D(b+q,b-q)\le e^{-2\lambda(b-a)}D(a+q,a-q)
\]
whenever the points remain in the time domain. Choose admissible \(q_j\to0\); continuity of the curves gives the same inequality on the diagonal. Let \(a\downarrow0\), use continuity at the initial laws, and take square roots. This justifies using moving comparisons without assuming their exceptional time sets agree on the diagonal.
\end{proof}
{: #proof-5 data-proof-status="proof"}

### Exercises {#exercises}

<p class="note-exercise-topic">implicit steps and contraction</p>

<ol class="note-exercises" markdown="1">

<li id="exercise-17-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-1">Exercise 17.1.</a></strong> For \(\mathcal F(\mu)=\tfrac12\int|x|^2\,\mathrm{d}\mu\), compute one JKO step from an arbitrary \(\mu_k\in\mathcal P_2\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Complete the square in the joint cost of an old particle position and a proposed new position.

</details>

<details markdown="1">
<summary>Solution</summary>

Minimize \(|x|^2/2+|x-y|^2/(2\tau)\) for each old point \(y\). The minimizer is \(x=y/(1+\tau)\), so \(\mu_{k+1}=(\operatorname{id}/(1+\tau))_\#\mu_k\).

</details>

</li>

<li id="exercise-17-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-17-2">Exercise 17.2.</a></strong> For this energy, compare the discrete contraction factor after \(k\) steps with the continuous flow.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Iterate the single-step scaling factor and compare its logarithm with the continuous-time exponent.

</details>

<details markdown="1">
<summary>Solution</summary>

The factor is \((1+\tau)^{-k}\), tending to \(e^{-t}\) when \(k\tau\to t\). This agrees with the \(EVI_1\) contraction rate.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<p><a href="https://doi.org/10.1007/978-3-7643-8722-8">Ambrosio–Gigli–Savaré, Chapters 2–4 and 11</a>, for minimizing-movement convergence and EVI theory; <a href="https://cvgmt.sns.it/paper/2813/">Santambrogio, <em>Optimal transport for applied mathematicians</em>, Chapter 8</a>, for the PDE route.</p>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
