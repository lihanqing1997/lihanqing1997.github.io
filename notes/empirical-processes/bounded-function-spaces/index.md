---
layout: note-detail
breadcrumb_child_label_en: "4. Bounded function spaces"
breadcrumb_child_label_fr: "4. Espaces de fonctions bornées"
breadcrumb_child_label_zh: "4. 有界函数空间"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/weak-convergence-in-metric-spaces/"
note_next_url: "/notes/empirical-processes/empirical-measures-and-processes/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Construct a countable dense family of continuous paths and deduce asymptotic tightness from coordinate and oscillation bounds.
{: .note-learning-goal}

The natural state space for a process indexed by an arbitrary set \(T\) is \(\ell^\infty(T)\). Its uniform norm matches simultaneous inference, but the space is nonseparable for any infinite \(T\). Tight limits therefore live on smaller separable sets of uniformly continuous paths.

### The Banach space \(\ell^\infty(T)\)

\begin{definition}\label{definition-the-banach-space-ell-infty-t}
\[
\ell^\infty(T)
=\left\{z:T\to\mathbb R:
\|z\|_T=\sup_{t\in T}|z(t)|\lt\infty\right\}.
\]
It is equipped with the norm \(\|\cdot\|_T\).
\end{definition}

\begin{proposition}[Completeness]\label{proposition-completeness}
The normed space \(\ell^\infty(T)\) is complete.
\end{proposition}

\begin{proof}
Let \(z_n\) be uniformly Cauchy. For each \(t\), the scalar sequence \(z_n(t)\) is Cauchy, so define \(z(t)=\lim_nz_n(t)\). Given \(\varepsilon>0\), choose \(N\) with
\[
\sup_t|z_n(t)-z_m(t)|<\varepsilon
\quad(n,m\ge N).
\]
Letting \(m\to\infty\) gives \(\|z_n-z\|_T\le\varepsilon\). Also \(z\) is bounded because \(z_N\) is bounded and \(\|z-z_N\|_T\lt\infty\). Hence \(z_n\to z\) in \(\ell^\infty(T)\).
\end{proof}

### Evaluation and supremum maps

\begin{proposition}[Lipschitz functionals]\label{proposition-lipschitz-functionals}
For every \(t\in T\), coordinate evaluation
\[
\pi_t(z)=z(t)
\]
has operator norm one. Moreover,
\[
|\|z\|_T-\|w\|_T|\le\|z-w\|_T,
\]
\[
\left|\sup_tz(t)-\sup_tw(t)\right|
\le\|z-w\|_T.
\]
\end{proposition}

\begin{proof}
The coordinate bound
\[
|z(t)-w(t)|\le\|z-w\|_T
\]
gives operator norm at most one. The constant function one has norm one and attains the bound. For the supremum,
\[
z(t)\le w(t)+\|z-w\|_T
\]
for every \(t\); take suprema and repeat with \(z,w\) interchanged. Apply the same argument to absolute values for the norm.
\end{proof}

Thus process convergence in \(\ell^\infty(T)\) immediately yields convergence of supremum statistics. Integral and argmax maps need their own continuity conditions.

### Nonseparability

\begin{proposition}[Nonseparability for uncountable \(T\)]\label{proposition-nonseparability-for-uncountable-t}
In fact, whenever \(T\) is infinite, \(\ell^\infty(T)\) is nonseparable.
\end{proposition}

\begin{proof}
For each subset \(A\subseteq T\), let \(1_A\in\ell^\infty(T)\). If \(A\ne B\), then
\[
\|1_A-1_B\|_T=1.
\]
There are uncountably many such indicators since even a countably infinite subset has uncountably many subsets. A separable metric space cannot contain an uncountable set whose pairwise distances are bounded below by one: disjoint open balls of radius \(1/3\) would each need a distinct point from a countable dense set.
\end{proof}

Nonseparability explains why a coordinatewise measurable process need not be a Borel random element. A tight Borel probability measure on a metric space is concentrated on a separable subset, so any legitimate tight limit effectively occupies a smaller path space.

### Uniformly continuous path spaces

\begin{definition}\label{definition-uniformly-continuous-path-spaces}
For a semimetric \(\rho\) on \(T\), let
\[
UC(T,\rho)
=\left\{z\in\ell^\infty(T):
\lim_{\delta\downarrow0}
\sup_{\rho(s,t)<\delta}
|z(s)-z(t)|=0\right\}.
\]
\end{definition}

\begin{proposition}[Separability under total boundedness]\label{proposition-separability-under-total-boundedness}
If \((T,\rho)\) is totally bounded, then \(UC(T,\rho)\), with the uniform norm, is separable.
\end{proposition}

\begin{proof}
The approximants must themselves be uniformly continuous. Assigning values by nearest net point could create jumps, so we select representatives inside the space.

For \(k,m\ge1\), fix a finite open \(2^{-m}\)-net. Consider functions whose oscillation at distances below \(2^{-m}\) is at most \(1/k\). Record the integer parts of \(k f(t)\) at the net points. For each realized vector choose one representative \(g\) among these functions. There are countably many finite integer vectors and countably many pairs \((k,m)\).

Given \(f\) and \(\varepsilon>0\), take \(3/k<\varepsilon\), then use uniform continuity to choose \(m\) so that \(f\) meets the oscillation condition. For any \(x\), take a net point \(t\) within the mesh. For the representative sharing its vector,
\[
|f(x)-g(x)|\le |f(x)-f(t)|+|f(t)-g(t)|+|g(t)-g(x)|\le 3/k.
\]
The middle term is below \(1/k\) because the recorded integers agree. Taking the supremum proves density.
\end{proof}

### Arzelà-Ascoli geometry

\begin{theorem}[Arzelà-Ascoli criterion]\label{theorem-arzela-ascoli-criterion}
Suppose \((T,\rho)\) is totally bounded. A set \(K\subseteq UC(T,\rho)\) is relatively compact in the uniform norm if and only if it is uniformly bounded and uniformly equicontinuous:
\[
\sup_{z\in K}\|z\|_T\lt\infty
\]
and
\[
\lim_{\delta\downarrow0}
\sup_{z\in K}\sup_{\rho(s,t)<\delta}
|z(s)-z(t)|=0.
\]
\end{theorem}

\begin{proof}
For sufficiency, choose a finite \(\delta\)-net \(t_1,\ldots,t_N\) so the common oscillation is below \(\varepsilon\). Uniform boundedness makes the vectors \((z(t_1),\ldots,z(t_N))\) totally bounded in \(\mathbb R^N\); finitely many representative vectors, together with equicontinuity, form a finite \(3\varepsilon\)-net for \(K\) in sup norm. In detail, use one function in each nonempty cell of a finite partition of the bounded vector range into sets of sup diameter at most \(\varepsilon\). At any index, comparison via a net point costs at most \(\varepsilon\) for each of the two functions and \(\varepsilon\) between their net values. The space \(UC\) is closed in the complete sup-norm space because a uniform limit inherits continuity at each tolerance by approximating it within one third of that tolerance by a uniformly continuous function. Thus total boundedness makes the closure compact. Conversely a compact closure is bounded. For a finite \(\varepsilon/3\)-net in the closure take the minimum of the finitely many continuity radii at tolerance \(\varepsilon/3\). Approximating any member at both indices by the same net function gives oscillation at most \(\varepsilon\).
\end{proof}

This theorem is the deterministic model of empirical-process tightness: control finitely many net coordinates and a common modulus of continuity.

### Asymptotic tightness in \(\ell^\infty(T)\)

\begin{theorem}[Equicontinuity criterion]\label{theorem-equicontinuity-criterion}
Suppose a semimetric \(\rho\) makes \(T\) totally bounded. For processes with bounded paths suppose \(Z_n(t)=O_{P^\star}(1)\) for every fixed \(t\in T\) and suppose
\[
\lim_{\delta\downarrow0}\limsup_n
P^\star\left\{
\sup_{\rho(s,t)<\delta}
|Z_n(s)-Z_n(t)|>\varepsilon
\right\}=0
\]
for every \(\varepsilon>0\). Then \(Z_n\) is asymptotically tight in \(\ell^\infty(T)\).
\end{theorem}

\begin{proof}
Fix \(0<\alpha<1\). We seek a single compact \(K\) such that for every \(r>0\), the outer probability of distance at least \(r\) from \(K\) has limsup at most \(\alpha\). Write \(w_\delta(z)\) for the displayed oscillation. Choose decreasing \(\delta_j\downarrow0\) with
\[
\limsup_n P^\star\{w_{\delta_j}(Z_n)>2^{-j}\}\le\alpha 2^{-j-1},\quad j\ge1.
\]
A finite open \(\delta_1\)-net and coordinate tightness give a common bound \(M\) on all net values except on events of limiting upper outer probability at most \(\alpha/2\), by a finite union bound. On the first oscillation event's complement this bounds the whole norm by \(M+1\).

Let \(F_m\) impose the bound \(M+1\) on the norm and the first \(m\) oscillation bounds. These sets are closed since \(w_\delta\) is 2-Lipschitz in the uniform norm. For each fixed \(m\), the preceding finite union bound gives \(\limsup_n P^\star(Z_n\notin F_m)\le\alpha\). Their intersection \(K\) contains zero and is compact by the preceding criterion.

We must still show \(F_m\) eventually lies in each \(r\)-neighborhood of \(K\). Otherwise choose \(z_m\in F_m\) at distance at least \(r\) along indices tending to infinity. On the countable union of finite \(\delta_j\)-nets, boundedness and diagonal subsequence selection yield coordinatewise convergence. For fixed \(j\), two sufficiently late subsequence members differ by at most \(2^{-j}\) on that finite net and each oscillates by at most \(2^{-j}\) within its mesh. Hence their uniform distance is at most \(3\cdot2^{-j}\). Letting \(j\) grow proves the subsequence uniformly Cauchy. Its limit belongs to every \(F_j\) by closedness and nesting, a contradiction. Use the resulting finite \(m\) for each \(r\) to conclude. This avoids interchanging a countable union with a limsup.
\end{proof}

\begin{counterexample}[One coordinate cannot control a separated component]\label{two-site-tightness}
On \(T=\{0,1\}\) with the discrete metric take \(Z_n(0)=0\), \(Z_n(1)=n\). For \(\delta<1\) the oscillation is zero, and the first coordinate is tight. Yet the norms diverge. Every compact set and its unit neighborhood are bounded, so no such neighborhood contains these paths eventually.
\end{counterexample}

### Gaussian limits

A centered Gaussian process \(G=\{G(t):t\in T\}\) has intrinsic semimetric
\[
\rho_G(s,t)
=\{\mathbb E(G(s)-G(t))^2\}^{1/2}.
\]
If \(G\) is tight in \(\ell^\infty(T)\), then \((T,\rho_G)\) is totally bounded after identifying zero-distance points, and \(G\) has a version with bounded uniformly \(\rho_G\)-continuous sample paths. Entropy and majorizing-measure conditions provide usable sufficient criteria for this bounded continuity.

\begin{workedexample}[A family of random straight lines]\label{random-straight-lines}
Let \(Z_n(t)=A_n+tB_n\) on \([0,1]\), where both coefficient sequences are tight. Fix \(\eta>0\) and take \(M\) with \(P(|A_n|>M)\) and \(P(|B_n|>M)\) below \(\eta/2\) for all \(n\). The map \((a,b)\mapsto(t\mapsto a+bt)\) sends the compact square \([-M,M]^2\) continuously into the uniform norm, since distances are bounded by \(|a-a'|+|b-b'|\). Its compact image carries probability at least \(1-\eta\) by the union bound. The same calculation gives modulus at most \(M\delta\) at mesh \(\delta\) inside this image. No independence between the intercept and slope is needed.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{indicator-space}
For \(T=\mathbb N\), why do the finite-support sequences fail to be dense in the uniform norm?

\begin{hint}
Try approximating the constant function one.
\end{hint}

\begin{solution}
Every finite-support sequence vanishes at some index where the constant sequence equals one. The sup distance is therefore at least one, even if the sequences agree at arbitrarily many initial indices.
\end{solution}
\end{exercise}
\begin{exercise}\label{tent}
On \([0,1]\), set \(z_n(t)=\max(1-n|t-1/n|,0)\). Check pointwise convergence and test uniform equicontinuity.

\begin{hint}
Compare zero and \(1/n\).
\end{hint}

\begin{solution}
At zero all values vanish. For fixed \(t>0\), eventually \(nt>2\), giving zero as well. Yet \(z_n(1/n)=1\) and \(z_n(0)=0\) at distance \(1/n\). Hence no common continuity radius works for tolerance \(1/2\), and this bounded family has no compact closure in the uniform norm.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner, *Weak Convergence and Empirical Processes* (1996), §1.5, particularly Theorems 1.5.4 and 1.5.7 on weak convergence and asymptotic tightness in bounded function spaces. See §1.5 for the Gaussian path criterion used in the closing discussion.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
