---
layout: note-detail
breadcrumb_child_label_en: "26. Unbalanced optimal transport"
breadcrumb_child_label_fr: "26. Transport optimal non équilibré"
breadcrumb_child_label_zh: "26. 非平衡最优传输"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/regularity-of-optimal-maps-and-general-costs/"
note_next_url: "/notes/optimal-transport/multi-marginal-and-martingale-transport/"
note_template: unified-v1
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Separate arbitrary marginal penalties from the specific Hellinger–Kantorovich geometry and track normalization constants.</p>

Classical transport requires equal total mass and preserves every particle. Unbalanced transport permits mass to be created, removed, or attenuated, charging separately for spatial motion and variation of mass. The resulting geometry combines Wasserstein and Fisher--Rao structures.

### Relaxing the marginal constraints {#relaxing-the-marginal-constraints}

\begin{definition}[[Definition 26.1 (Relaxing the marginal constraints).](#definition-relaxing-the-marginal-constraints){: .note-permalink aria-label="Link to definition 26.1"}]
Let \(\mu,\nu\) be finite nonnegative measures, not necessarily of equal mass. For divergences \(D_1,D_2\) on positive measures, define
\[
\operatorname{UOT}(\mu,\nu)
=
\inf_{\pi\in\mathcal M_+(X\times Y)}
\left\{
\int c\,\mathrm{d}\pi
+\tau_1D_1(\pi_X\,\|\,\mu)
+\tau_2D_2(\pi_Y\,\|\,\nu)
\right\}.
\]
The marginals of \(\pi\) need not equal \(\mu,\nu\); the divergences penalize their mismatch.
\end{definition}
{: #definition-relaxing-the-marginal-constraints data-result-number="26.1"}

Transported mass is represented by \(\pi\). Source mass not used by \(\pi_X\) may be destroyed, and missing target mass relative to \(\pi_Y\) may be created. The parameters \(\tau_1,\tau_2\) determine whether it is cheaper to move mass or modify it.

For finite measures, use the generalized relative entropy
\[
\operatorname{KL}(\alpha\|\mu)=\int(r\log r-r+1)\,\mathrm{d}\mu,
\qquad r=\frac{\mathrm{d}\alpha}{\mathrm{d}\mu},
\]
and \(+\infty\) if \(\alpha\not\ll\mu\), with \(0\log0=0\). The mass-correction terms matter when masses differ. For the static duality below, assume a compact space, finite continuous nonnegative cost, and \(\tau_i>0\).

### KL-penalized unbalanced transport {#kl-penalized-unbalanced-transport}

\begin{theorem}[[Theorem 26.2 (Dual formulation (general compact-space theorem)).](#theorem-dual-formulation-general-compact-space-theorem){: .note-permalink aria-label="Link to theorem 26.2"}]
For \(D_i=\operatorname{KL}\),
\[
\operatorname{UOT}(\mu,\nu)
=
\sup_{\varphi+\psi\le c}
\left[
-\tau_1\int\{e^{-\varphi/\tau_1}-1\}\,\mathrm{d}\mu
-\tau_2\int\{e^{-\psi/\tau_2}-1\}\,\mathrm{d}\nu
\right].
\]
\end{theorem}
{: #theorem-dual-formulation-general-compact-space-theorem data-result-number="26.2"}

\begin{proof}[Proof in the finite positive-weight case.]
The compact-space theorem is the external entropy-transport duality result of <a href="https://arxiv.org/abs/1508.07941">Liero–Mielke–Savaré</a>. Here let \(a_i,b_j>0\), \(c_{ij}\ge0\), and \(\tau_1,\tau_2>0\). For \(P\ge0\), write \(r_i=\sum_jP_{ij}\), \(s_j=\sum_iP_{ij}\), and
\[
J(P)=\sum_{ij}c_{ij}P_{ij}+\tau_1\sum_i\left[r_i\log(r_i/a_i)-r_i+a_i\right]
+\tau_2\sum_j\left[s_j\log(s_j/b_j)-s_j+b_j\right].
\]

**Existence.** Put \(M=\sum_{ij}P_{ij}\), \(A=\sum_ia_i\), and \(h(t)=t\log t-t+1\). Jensen with probability weights \(a_i/A\) gives
\[
\sum_i a_ih(r_i/a_i)
\ge A h\left(\sum_i\frac{a_i}{A}\frac{r_i}{a_i}\right)
=A h(M/A)=M\log(M/A)-M+A\longrightarrow\infty
\]
as \(M\to\infty\). All other objective terms are nonnegative, so sublevels have bounded \(M\), hence bounded entries \(0\le P_{ij}\le M\). The extension \(0\log0=0\) makes \(J\) continuous on the closed orthant. Its sublevels are compact, and the finite competitor \(P=0\) gives attainment.

**Positive marginal masses.** Suppose a minimizer has \(r_i=0\), and perturb by \(P_h=P+hE_{ij}\), \(h>0\). The row entropy increment divided by \(h\) is
\[
\frac{[h\log(h/a_i)-h+a_i]-a_i}{h}=\log(h/a_i)-1\to-\infty.
\]
If \(s_j>0\), the column increment divided by \(h\) tends to \(\log(s_j/b_j)\); if \(s_j=0\), it is \(\log(h/b_j)-1\to-\infty\). The cost increment divided by \(h\) is the finite \(c_{ij}\). Thus \((J(P_h)-J(P))/h\to-\infty\), contradicting minimality. The same argument for an empty column proves all \(r_i,s_j>0\).

**Potentials and contact.** Differentiating at this minimizer gives
\[
D_{ij}=\partial_{P_{ij}}J=c_{ij}+\tau_1\log(r_i/a_i)+\tau_2\log(s_j/b_j).
\]
The feasible perturbation \(P+hE_{ij}\) implies \(D_{ij}\ge0\); when \(P_{ij}>0\), both signs of small \(h\) are feasible, hence \(D_{ij}=0\). Define
\[
\varphi_i=-\tau_1\log(r_i/a_i),\qquad\psi_j=-\tau_2\log(s_j/b_j).
\]
Then \(c_{ij}-\varphi_i-\psi_j=D_{ij}\ge0\) and \(P_{ij}D_{ij}=0\), so
\[
\sum_{ij}c_{ij}P_{ij}=\sum_{ij}(\varphi_i+\psi_j)P_{ij}
=\sum_i\varphi_ir_i+\sum_j\psi_js_j.
\]
Substitution cancels the logarithmic terms and gives
\[
\begin{aligned}
J(P)&=\tau_1\sum_i(a_i-r_i)+\tau_2\sum_j(b_j-s_j)\\
&=-\tau_1\sum_i a_i(e^{-\varphi_i/\tau_1}-1)
-\tau_2\sum_j b_j(e^{-\psi_j/\tau_2}-1).
\end{aligned}
\]

**Weak duality for every competitor.** Scalar Fenchel inequality for \(h\) gives, for \(r\ge0\), \(a>0\),
\[
\tau a h(r/a)+\varphi r+\tau a(e^{-\varphi/\tau}-1)\ge0.
\]
Sum this over the two marginals of any \(Q\ge0\), with any feasible \(\varphi_i+\psi_j\le c_{ij}\). Then
\[
J(Q)\ge\sum_{ij}(c_{ij}-\varphi_i-\psi_j)Q_{ij}
-\tau_1\sum_i a_i(e^{-\varphi_i/\tau_1}-1)-\tau_2\sum_j b_j(e^{-\psi_j/\tau_2}-1)
\ge\text{dual value}.
\]
The constructed pair attains equality at the minimizing \(P\), proving finite-dimensional strong duality.
\end{proof}
{: #proof-1 data-proof-status="qualified-proof"}

Unlike balanced dual potentials, \(\varphi,\psi\) cannot be shifted by opposite constants without changing the objective: the total transported mass is itself an optimized quantity.

### Entropic scaling for unequal mass {#entropic-scaling-for-unequal-mass}

Using counting-measure entropy for the discrete coupling, with parameter \(\varepsilon\) again gives a Gibbs plan \(P=\operatorname{diag}(u)K\operatorname{diag}(v)\). For discrete KL marginal penalties, generalized Sinkhorn updates take the form
\[
u\leftarrow\left(a\oslash Kv\right)^{\tau_1/(\tau_1+\varepsilon)},
\qquad
v\leftarrow\left(b\oslash K^\top u\right)^{\tau_2/(\tau_2+\varepsilon)}.
\]
Exponents below one perform only a partial marginal correction. As \(\tau_i\to\infty\), the exponents approach one and balanced Sinkhorn is recovered.

### The continuity equation with reaction {#the-continuity-equation-with-reaction}

\begin{definition}[[Definition 26.3 (The continuity equation with reaction).](#definition-the-continuity-equation-with-reaction){: .note-permalink aria-label="Link to definition 26.3"}]
A dynamic unbalanced path consists of a measure curve \(\mu_t\), a velocity \(v_t\), and a reaction rate \(\alpha_t\) satisfying
\[
\partial_t\mu_t+\nabla\cdot(v_t\mu_t)=\alpha_t\mu_t.
\]
In one common normalization, its action is
\[
\mathcal A_\delta(\mu,v,\alpha)
=
\int_0^1\int
\{|v_t|^2+\delta^2|\alpha_t|^2\}
\,\mathrm{d}\mu_t\,\mathrm{d}t.
\]
\end{definition}
{: #definition-the-continuity-equation-with-reaction data-result-number="26.3"}

The left side moves existing mass; the right side changes its amplitude. The parameter \(\delta\) sets the relative price of reaction. On \(\mathbb R^d\) with Euclidean ground distance, minimizing this action defines the Hellinger--Kantorovich or Wasserstein--Fisher--Rao metric, with constants depending on normalization.

### Pure growth and Fisher--Rao geometry {#pure-growth-and-fisher-rao-geometry}

\begin{proposition}[[Proposition 26.4 (Scalar mass distance).](#proposition-scalar-mass-distance){: .note-permalink aria-label="Link to proposition 26.4"}]
If all mass stays at one point and only its amount changes from \(m_0\) to \(m_1\), the minimal action is
\[
4\delta^2(\sqrt{m_1}-\sqrt{m_0})^2.
\]
\end{proposition}
{: #proposition-scalar-mass-distance data-result-number="26.4"}

\begin{proof}[Proof, including zero endpoints.]
For an admissible absolutely continuous mass path, \(m'=\alpha m\) and \(\int\alpha^2m<\infty\). To avoid dividing by zero, set \(r_\eta=\sqrt{m+\eta}\), \(\eta>0\). Then
\[
|r_\eta'|^2=\frac{\alpha^2m^2}{4(m+\eta)}\le\frac14\alpha^2m.
\]
The functions \(r_\eta\) converge uniformly to \(r=\sqrt m\), since their difference is at most \(\sqrt\eta\). Because \(m\) is absolutely continuous, it is bounded on \([0,1]\). For \(0<\eta\le1\),
\[
\|r_\eta\|_{L^2}^2\le\|m\|_\infty+1,\qquad
\|r_\eta'\|_{L^2}^2\le\tfrac14\int_0^1\alpha^2m.
\]
Thus a sequence \(\eta_k\downarrow0\) has a weakly convergent \(H^1\) subsequence. Uniform convergence \(r_{\eta_k}\to\sqrt m\) identifies its weak limit as \(r=\sqrt m\). Lower semicontinuity gives
\[
4\int_0^1|r'|^2\le4\liminf_k\int_0^1|r_{\eta_k}'|^2\le\int_0^1\alpha^2m.
\] Cauchy–Schwarz therefore yields
\[
\delta^2\int_0^1\alpha^2m\,\mathrm{d}t\ge4\delta^2\int_0^1|r'|^2\,\mathrm{d}t
\ge4\delta^2|r(1)-r(0)|^2.
\]
For attainment, choose \(r(t)=(1-t)\sqrt{m_0}+t\sqrt{m_1}\), \(m=r^2\), and \(\alpha=2r'/r\) wherever \(r>0\). Put \(\alpha=0\) on the zero set; apart from irrelevant endpoints, that set is either empty or the whole interval. Then \(m'=\alpha m\) almost everywhere and \(\alpha^2m=4|r'|^2\) almost everywhere, and the achieved action is
\[
\delta^2\int_0^1\alpha^2m\,\mathrm{d}t
=4\delta^2\int_0^1|\sqrt{m_1}-\sqrt{m_0}|^2\,\mathrm{d}t
=4\delta^2(\sqrt{m_1}-\sqrt{m_0})^2.
\]
This remains valid when either endpoint is zero; the definition of \(\alpha\) at a time endpoint does not affect the equation or integral.
\end{proof}
{: #proof-2 data-proof-status="qualified-proof"}

### Cone geometry and Dirac measures {#cone-geometry-and-dirac-measures}

\begin{theorem}[[Theorem 26.5 (Dirac formula (cone theorem)).](#theorem-dirac-formula-cone-theorem){: .note-permalink aria-label="Link to theorem 26.5"}]
On \(\mathbb R^d\) in the normalization above,
\[
\operatorname{HK}_\delta^2(a\delta_x,b\delta_y)
=
4\delta^2\left[
a+b-2\sqrt{ab}\,
\cos_+\!\left(\frac{d(x,y)}{2\delta}\right)
\right],
\]
where \(\cos_+(r)=\cos(\min\{r,\pi/2\})\).
\end{theorem}
{: #theorem-dirac-formula-cone-theorem data-result-number="26.5"}

The square root of mass is a radial coordinate on a metric cone over \(X\). Nearby Dirac masses are partly transported; beyond the cutoff angle it is cheaper to annihilate at \(x\) and recreate at \(y\). This gives a precise geometric meaning to the transport--reaction tradeoff.

### Dynamic Hellinger--Kantorovich formula {#dynamic-hellinger-kantorovich-formula}

\begin{theorem}[[Theorem 26.6 (Dynamic representation (external cone-lifting theorem)).](#theorem-dynamic-representation-external-cone-lifting-theorem){: .note-permalink aria-label="Link to theorem 26.6"}]
For finite nonnegative measures on \(\mathbb R^d\), the squared Hellinger--Kantorovich distance is the infimum of \(\mathcal A_\delta\) over all reaction--continuity triples connecting the endpoint measures. Minimizers exist under standard compactness assumptions, and the distance metrizes weak convergence together with convergence of total mass on bounded spaces.
\end{theorem}
{: #theorem-dynamic-representation-external-cone-lifting-theorem data-result-number="26.6" data-result-status="external"}

\begin{remark}[[Remark 26.7 (External theorem and normalization).](#remark-external-theorem-and-normalization){: .note-permalink aria-label="Link to remark 26.7"}]
The general equality is the cone-lifting and dynamic representation theorem of <a href="https://arxiv.org/abs/1508.07941">Liero–Mielke–Savaré</a>. It supplies the lift of every finite-action reaction–continuity curve and the converse projection, a substantial existence result. With reaction coefficient \(\delta^2\), the radial coordinate is \(2\delta\sqrt m\), and the cone angle is \(d(x,y)/(2\delta)\) with transport cut off at \(\pi/2\). These choices give the displayed Dirac formula and reduce at \(x=y\) to the scalar action just proved. A geometric description of a lift alone would not prove the converse or equality of the two infima.
\end{remark}
{: #remark-external-theorem-and-normalization data-result-number="26.7" data-result-status="external"}

### Unbalanced barycenters {#unbalanced-barycenters}

An unbalanced barycenter minimizes
\[
\nu\longmapsto\sum_i\lambda_i\operatorname{HK}_\delta^2(\nu,\mu_i)
\]
or an analogous static UOT objective. It can average measures with different total mass and can suppress features present in only a few inputs rather than transporting mass over a long distance to accommodate them.

### Gradient flows with mass variation {#gradient-flows-with-mass-variation}

The formal tangent norm now contains transport and reaction:
\[
\|(\nabla\phi,\alpha)\|_\mu^2
=\int(|\nabla\phi|^2+\delta^2\alpha^2)\,\mathrm{d}\mu.
\]
Gradient flows combine spatial drift with a reaction term. For a first variation \(F=\delta\mathcal E/\delta\rho\), one obtains, up to normalization,
\[
\partial_t\rho
=\nabla\cdot(\rho\nabla F)-\delta^{-2}\rho F.
\]
The first term transports mass down the energy gradient; the second creates or destroys it according to the sign of \(F\).

### Balanced and pure-reaction limits {#balanced-and-pure-reaction-limits}

As reaction becomes infinitely expensive, the dynamic constraint approaches mass conservation and the geometry tends toward Wasserstein distance on equal-mass measures. If spatial motion becomes infinitely expensive, only Fisher--Rao change remains. The static KL-penalized objective with arbitrary ground cost is not automatically this dynamic HK metric: the exact correspondence uses a specific logarithmic-cosine ground cost. Unbalanced transport is therefore not a small variant of classical transport but a geometry interpolating two distinct mechanisms.

### Exercises {#exercises}

<p class="note-exercise-topic">moving mass or changing it</p>

<ol class="note-exercises" markdown="1">

<li id="exercise-26-1" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-26-1">Exercise 26.1.</a></strong> With only reaction, find the optimal mass path from mass 1 to mass 4 at a fixed point.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Transform the mass variable so that the reaction action becomes a quadratic kinetic energy.

</details>

<details markdown="1">
<summary>Solution</summary>

The square root of mass interpolates linearly: \(m_t=(1+t)^2\). The action is \(4\delta^2\).

</details>

</li>

<li id="exercise-26-2" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-26-2">Exercise 26.2.</a></strong> In the HK Dirac formula, what happens once \(d(x,y)\ge\pi\delta\)?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Inspect the truncated angular term and compare transporting mass with destroying and recreating it.

</details>

<details markdown="1">
<summary>Solution</summary>

The truncated cosine vanishes. Squared distance is \(4\delta^2(a+b)\); increasing separation further does not change it, because annihilation and recreation are cheaper.

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<p><a href="https://arxiv.org/abs/1508.07941">Liero–Mielke–Savaré, <em>Optimal entropy-transport problems and a new Hellinger–Kantorovich distance</em></a>, for the static/dynamic correspondence and cone-lifting theorem.</p>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
