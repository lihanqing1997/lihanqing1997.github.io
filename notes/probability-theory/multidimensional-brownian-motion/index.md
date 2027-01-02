---
layout: note-detail
breadcrumb_child_label_en: "43. Multidimensional Brownian motion"
breadcrumb_child_label_fr: "43. Mouvement brownien multidimensionnel"
breadcrumb_child_label_zh: "43. 多维布朗运动"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/donsker-theorem-brownian-bridge/"
note_next_url: "/notes/probability-theory/brownian-motion-pdes/"
note_kind: chapter
note_chapter: 43
---
{% capture lesson %}

**Learning goal.** Use radial harmonic functions to distinguish hitting a ball from hitting its center.
{: .note-learning-goal}

Multidimensional Brownian motion is simultaneously a vector of independent one-dimensional Brownian motions and an isotropic diffusion. Linear transformations generate correlated Brownian motions; radial functions reveal the dimension-dependent transition from recurrence to transience.

### Definition and covariance structure

\begin{definition}\label{definition-definition-and-covariance-structure}
A standard
\(d\)-dimensional Brownian motion \(B_t\) satisfies
\(B_0=0\), has continuous paths and independent increments, and
\[
B_t-B_s\sim N_d(0,(t-s)I_d),
\qquad0\le s<t.
\]
Equivalently, its coordinates are independent standard one-dimensional Brownian motions.
\end{definition}

\begin{proof}[Proof of equivalence.]
Independent coordinate Brownian motions clearly produce the stated vector increment law. Conversely, every increment vector has diagonal covariance and is jointly Gaussian, so its coordinates are independent. Applying this to all finite collections of disjoint time increments gives independent coordinate processes.
\end{proof}

\begin{proposition}\label{proposition-definition-and-covariance-structure}
\[
\mathbb E[B_sB_t^\top]=(s\wedge t)I_d.
\]
For every \(u\in\mathbb R^d\),
\(u^\top B_t\) is a one-dimensional Brownian motion with variance parameter
\(\|u\|^2\):
\[
\operatorname{Var}(u^\top B_t)=t\|u\|^2.
\]
\end{proposition}

\begin{proof}
For \(s\le t\) write \(B_t=B_s+(B_t-B_s)\). The centered independent increment contributes zero cross expectation, leaving \(E B_s B_s^\top=sI_d\). Transposition covers the reverse order. A linear projection preserves continuous paths and independent Gaussian increments. On a length \(h\) interval its variance is \(u^\top(hI_d)u=h\|u\|^2\). At \(u=0\) this means the degenerate zero process.
\end{proof}

### Orthogonal and linear transformations

\begin{theorem}\label{theorem-orthogonal-and-linear-transformations}
If \(Q\) is orthogonal, then
\(QB\) is standard \(d\)-dimensional Brownian motion. If
\(A\in\mathbb R^{m\times d}\), then \(X_t=AB_t+\mu t\) has Gaussian independent increments with
\[
\mathbb E(X_t-X_s)=\mu(t-s),
\qquad
\operatorname{Cov}(X_t-X_s)
=(t-s)AA^\top.
\]
\end{theorem}

\begin{proof}
Linear maps preserve continuity, Gaussianity, and independence of increments. Covariances transform as
\[
A\{(t-s)I_d\}A^\top=(t-s)AA^\top.
\]
For orthogonal \(Q\), this is \((t-s)I_d\), so the law is unchanged.
\end{proof}

### Radial martingales and Bessel processes

\begin{proposition}\label{proposition-radial-martingales-and-bessel-processes}
\[
\|B_t\|^2-dt
\]
is a martingale. Away from zero, the radial process
\(R_t=\|B_t\|\) satisfies formally
\[
\mathrm{d}R_t
=
\mathrm{d}\beta_t+\frac{d-1}{2R_t}\,\mathrm{d} t,
\]
where \(\beta\) is a one-dimensional Brownian motion. This is the
\(d\)-dimensional Bessel process.
\end{proposition}

\begin{proof}
Summing the coordinate martingales
\((B_t^i)^2-t\) gives the first statement. For the second, apply multidimensional Ito to
\(r(x)=\|x\|\):
\[
\nabla r(x)=\frac x{\|x\|},
\qquad
\Delta r(x)=\frac{d-1}{\|x\|}.
\]
The stochastic term
\(\int(B_s/\|B_s\|)^\top\mathrm{d}B_s\) has bracket \(t\) before hitting zero and is therefore Brownian after localization.
\end{proof}

### Harmonic functions and hitting probabilities

\begin{theorem}\label{theorem-harmonic-functions-and-hitting-probabilities}
Let \(d\ge3\),
\(0<r<\|x\|<R\), and let
\(\tau_r,\tau_R\) be the first hitting times of the spheres of radii \(r,R\). Then
\[
P_x(\tau_r<\tau_R)
=
\frac{\|x\|^{2-d}-R^{2-d}}
{r^{2-d}-R^{2-d}}.
\]
Letting \(R\to\infty\),
\[
P_x(\tau_r<\infty)
=\left(\frac r{\|x\|}\right)^{d-2}<1.
\]
\end{theorem}

\begin{proof}
The radial function
\(h(x)=\|x\|^{2-d}\) satisfies \(\Delta h=0\) away from zero. Therefore
\(h(B_{t\wedge\tau_r\wedge\tau_R})\) is a bounded martingale. Optional stopping gives
\[
\|x\|^{2-d}
=r^{2-d}p+R^{2-d}(1-p),
\]
where \(p=P_x(\tau_r<\tau_R)\). Solve for \(p\), then let \(R\to\infty\).
\end{proof}

\begin{theorem}[dimension dichotomy]\label{theorem-dimension-dichotomy}
Brownian motion is recurrent in dimensions \(d=1,2\) and transient in dimensions
\(d\ge3\). More precisely, for \(d\ge3\) every bounded ball is eventually left forever almost surely.
\end{theorem}

\begin{proof}
Chapter 40 gives the one-dimensional assertion. Every finite sphere enclosing the start is reached almost surely, since one coordinate alone eventually reaches that radius. In \(d\ge3\), after first reaching radius \(R>r\) the strong Markov property and the preceding formula give probability \((r/R)^{d-2}\) of ever returning to radius \(r\). Visiting the ball at arbitrarily late times requires this return for every such \(R\). Its probability is bounded by the displayed quantity for each \(R\), hence zero. Intersect over positive integer \(r\) to cover all bounded balls.

In the plane \(\Delta\log\|x\|=0\) away from zero by radial differentiation. Stop the resulting bounded harmonic martingale on exiting the annulus. Its exit time is finite by the coordinate argument. For \(r<\|x\|<R\), the equation \(\log\|x\|=p\log r+(1-p)\log R\) gives \(p=\log(R/\|x\|)/\log(R/r)\to1\). Thus any fixed disk is reached almost surely from outside. Apply this after every integer time, using the Markov property and a smaller disk inside the desired one. Taking countably many rational centers and radii gives simultaneous visits arbitrarily late to every open disk. This concerns neighborhoods, not hitting individual planar points.
\end{proof}

### Exit from a ball

\begin{proposition}\label{proposition-exit-from-a-ball}
If
\(\tau_R=\inf\{t:\|B_t\|=R\}\) and \(\|x\|<R\), then
\[
\mathbb E_x\tau_R=\frac{R^2-\|x\|^2}{d}.
\]
\end{proposition}

\begin{proof}
Stop the martingale
\(\|B_t\|^2-dt\) at \(\tau_R\wedge n\). The stopped position is bounded by \(R\), and monotone convergence handles the times:
\[
\mathbb E_x\|B_{\tau_R}\|^2-d\mathbb E_x\tau_R
=\|x\|^2.
\]
Since \(\|B_{\tau_R}\|=R\), solve for the expectation.
\end{proof}

\begin{workedexample}[Three-dimensional return]\label{application-43}
Starting at radius six in dimension three, the chance of ever reaching radius two is \(2/6=1/3\). For radius \(r\downarrow0\) the bound \(r/6\) tends to zero, excluding a hit of the origin.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-43}
Why does planar recurrence still permit zero probability of hitting the origin from a nonzero start?

\begin{hint}
Fix the outer radius before shrinking the inner radius.
\end{hint}

\begin{solution}
For fixed \(R>\|x\|\), hitting zero before exiting requires reaching every smaller positive radius. The annulus probability \(\log(R/\|x\|)/\log(R/r)\) tends to zero as \(r\downarrow0\). A path hitting zero at finite time is bounded up to that time, so it would do so before leaving some integer-radius disk. This is a countable union of null events.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 2.
- Mörters and Peres, Brownian Motion, Chapter 3, for recurrence and transience.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
