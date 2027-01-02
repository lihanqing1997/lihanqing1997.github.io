---
layout: note-detail
breadcrumb_child_label_en: "6. Empirical distribution functions"
breadcrumb_child_label_fr: "6. Fonctions de répartition empiriques"
breadcrumb_child_label_zh: "6. 经验分布函数"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/empirical-measures-and-processes/"
note_next_url: "/notes/empirical-processes/empirical-measures-and-gc/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Construct a simultaneous CDF band.
{: .note-learning-goal}

The one-dimensional empirical distribution function is the complete prototype of empirical-process theory. Monotonicity yields an elementary uniform law; indicator covariances yield a Brownian bridge; continuous functionals of that bridge produce classical goodness-of-fit limits.

### Distribution functions and their empirical versions

\begin{definition}\label{definition-distribution-functions-and-their-empirical-versions}
For real i.i.d. observations with distribution function \(F\),
\[
F_n(t)=\frac1n\sum_{i=1}^n1_{\{X_i\le t\}},
\qquad
\alpha_n(t)=\sqrt n\{F_n(t)-F(t)\}.
\]
Thus \(\alpha_n=\mathbb G_n\) on the indicator class
\[
\mathcal F_0=\{1_{(-\infty,t]}:t\in\mathbb R\}.
\]
\end{definition}

\begin{proposition}[Finite-sample moments]\label{proposition-finite-sample-moments}
For \(s,t\in\mathbb R\),
\[
\mathbb E\alpha_n(t)=0,
\]
\[
\operatorname{Cov}\{\alpha_n(s),\alpha_n(t)\}
=F(s\wedge t)-F(s)F(t).
\]
\end{proposition}

\begin{proof}
Apply the empirical-process covariance formula to
\[
f_s=1_{(-\infty,s]},\qquad f_t=1_{(-\infty,t]}.
\]
Their product is \(f_{s\wedge t}\), so
\[
P(f_sf_t)-Pf_sPf_t
=F(s\wedge t)-F(s)F(t).
\]
\end{proof}

### Glivenko-Cantelli theorem for the EDF

\begin{theorem}[Glivenko-Cantelli theorem]\label{theorem-glivenko-cantelli-theorem}
For every distribution function \(F\),
\[
\|F_n-F\|_\infty
=\sup_{t\in\mathbb R}|F_n(t)-F(t)|
\to0
\quad\text{almost surely}.
\]
\end{theorem}

\begin{proof}
Fix \(m\ge1\). Choose points
\[
-\infty=t_0\le t_1\le\cdots\le t_m=\infty
\]
so that each increment \(F(t_j-)-F(t_{j-1})\le1/m\); generalized quantiles provide such a grid even when \(F\) has atoms, with atom endpoints included separately. For \(t_{j-1}\le t<t_j\), monotonicity gives
\[
F_n(t_{j-1})-F(t_j-)
\le F_n(t)-F(t)
\le F_n(t_j-)-F(t_{j-1}).
\]
Therefore
\[
\|F_n-F\|_\infty
\le
\max_j|F_n(t_j)-F(t_j)|
+\max_j|F_n(t_j-)-F(t_j-)|
+\frac1m.
\]
For fixed \(m\), the finitely many empirical probabilities converge almost surely by the strong law. Hence the limsup is at most \(1/m\); let \(m\to\infty\).
\end{proof}

### Distribution-free exponential bound

\begin{theorem}[External result. Dvoretzky-Kiefer-Wolfowitz inequality]\label{theorem-dvoretzky-kiefer-wolfowitz-inequality}
For every \(n\), every distribution function \(F\), and every \(\varepsilon>0\),
\[
P\{\|F_n-F\|_\infty>\varepsilon\}
\le2e^{-2n\varepsilon^2}.
\]
\end{theorem}

**Imported result.** Massart (1990), *The tight constant in the Dvoretzky–Kiefer–Wolfowitz inequality*, pp. 1269–1283, two-sided inequality. The sharp boundary-crossing probability is imported here. The sample is independent and identically distributed. To see why the uniform result covers atoms too, generate observations by applying the quantile of \(F\) to independent uniforms. The supremum over thresholds of \(F\) only visits the subset \(F(\mathbb R)\) of uniform probability levels. Bounding it by the uniform supremum gives the displayed inequality. Setting its right side to \(\alpha\) gives the radius below.

The constant two is sharp. The inequality yields the finite-sample confidence band
\[
F_n(t)\pm
\sqrt{\frac{\log(2/\alpha)}{2n}},
\]
clipped to \([0,1]\), with simultaneous coverage at least \(1-\alpha\). Its proof uses the ordering structure of half-lines and is stronger than a naive union bound over all \(t\).

### Brownian bridge

\begin{definition}\label{definition-brownian-bridge}
If \(W\) is standard Brownian motion on \([0,1]\), then
\[
B(u)=W(u)-uW(1)
\]
is a standard Brownian bridge.
\end{definition}

\begin{proposition}[Bridge covariance and pinning]\label{proposition-bridge-covariance-and-pinning}
\[
B(0)=B(1)=0
\]
and
\[
\operatorname{Cov}\{B(u),B(v)\}
=u\wedge v-uv.
\]
\end{proposition}

\begin{proof}
The endpoint identities are immediate. Using \(\operatorname{Cov}\{W(u),W(v)\}=u\wedge v\),
\[
\begin{aligned}
\operatorname{Cov}\{B(u),B(v)\}
&=u\wedge v-vu-u v+uv\\
&=u\wedge v-uv.
\end{aligned}
\]
\end{proof}

### Donsker theorem for the EDF

\begin{theorem}[Classical Donsker theorem]\label{theorem-classical-donsker-theorem}
In \(\ell^\infty(\mathbb R)\),
\[
\alpha_n\rightsquigarrow B_F,
\qquad
B_F(t)=B\{F(t)\}.
\]
The limit is centered Gaussian with covariance
\[
F(s\wedge t)-F(s)F(t).
\]
\end{theorem}

\begin{proof}
Take independent uniform \(U_i\) and set \(X_i=F^{-1}(U_i)\) using the left quantile. Right continuity gives \(\{X_i\le t\}=\{U_i\le F(t)\}\) for \(0<U_i<1\), including at jumps. Hence the empirical process is the uniform empirical process composed with \(F\). The map \(z\mapsto z\circ F\) contracts the supremum norm. Apply the [uniform empirical bridge proof](/notes/probability-theory/donsker-theorem-brownian-bridge/#theorem-empirical-donsker-theorem) and the continuous mapping theorem. Substitution into the bridge covariance gives \(\min(F(s),F(t))-F(s)F(t)\), as required.
\end{proof}

### Probability integral transform

\begin{proposition}[Continuous case]\label{proposition-continuous-case}
If \(F\) is continuous and \(X\sim F\), then \(U=F(X)\sim U[0,1]\). Moreover,
\[
\sup_t|\alpha_n(t)|
=\sup_{0\le u\le1}
\left|\sqrt n\{G_n(u)-u\}\right|,
\]
where \(G_n\) is the empirical distribution of \(U_1,\ldots,U_n\).
\end{proposition}

\begin{proof}
For a generalized inverse \(F^{-1}\),
\[
P\{F(X)\le u\}=u
\]
under continuity, and threshold events correspond through \(t=F^{-1}(u)\). Flat portions do not change either supremum because no observations or probability mass lie inside them.
\end{proof}

When \(F\) has atoms, \(F(X)\) is not uniform and \(B\circ F\) has jumps in its index representation. A randomized transform
\[
U=F(X-)+V\{F(X)-F(X-)\},
\qquad V\sim U[0,1],
\]
restores uniformity.

### Kolmogorov-Smirnov and Cramer-von Mises limits

\begin{corollary}\label{corollary-kolmogorov-smirnov-and-cramer-von-mises-limits}
Under a fully specified continuous \(F\),
\[
\sqrt n\sup_t|F_n(t)-F(t)|
\rightsquigarrow\sup_{0\le u\le1}|B(u)|,
\]
and
\[
n\int\{F_n(t)-F(t)\}^2\,\mathrm{d}F(t)
\rightsquigarrow\int_0^1B(u)^2\,\mathrm{d}u.
\]
\end{corollary}

\begin{proof}
The supremum map is Lipschitz on \(\ell^\infty\). The integral-square map is continuous on uniformly bounded sets under uniform convergence:
\[
\left|\int z_n^2-\int z^2\right|
\le\|z_n-z\|_\infty
(\|z_n\|_\infty+\|z\|_\infty).
\]
Apply continuous mapping to the Donsker theorem.
\end{proof}

If parameters of \(F_\theta\) are estimated, the limit is the bridge minus a score projection and is no longer distribution-free. That composite-null correction is treated with goodness-of-fit and bootstrap processes later in the note.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At \(n=200\) and confidence 0.95 the DKW half-width is \(\sqrt{\log(40)/400}\approx0.096\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Using the 95% DKW band above, how many observations guarantee width at most 0.1 before clipping?

\begin{hint}
The full width is twice the radius.
\end{hint}

\begin{solution}
Requiring radius at most 0.05 gives \(n\ge\log(40)/(2\cdot0.05^2)\approx737.78\). Round up to 738.
\end{solution}
\end{exercise}
\begin{exercise}\label{exercise-bridge-time-change}
Let \(B\) be a standard Brownian bridge. For a CDF \(F\) with a jump of size \(p\) at \(a\), compute the covariance of \(B(F(s))\) and \(B(F(t))\) and the variance of the jump of \(B\circ F\) at \(a\).

\begin{hint}
Use \(\operatorname{Cov}(B(u),B(v))=\min(u,v)-uv\) at the two CDF levels on either side of the atom.
\end{hint}

\begin{solution}
Monotonicity of \(F\) gives covariance \(F(\min(s,t))-F(s)F(t)\). Write \(u=F(a-)\) and \(v=F(a)=u+p\). By continuity of the bridge its jump after the time change is \(B(v)-B(u)\). Expanding the variance gives
\[
v(1-v)+u(1-u)-2u(1-v)=(v-u)-(v-u)^2=p(1-p).
\]
This agrees with the variance of the centered indicator of the atom, including zero variance when the whole law is concentrated there.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §2.1 on the empirical distribution function and its Gaussian limit.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
