---
layout: note-detail
breadcrumb_child_label_en: "C. Convex optimization and duality"
breadcrumb_child_label_fr: "C. Optimisation convexe et dualité"
breadcrumb_child_label_zh: "C. 凸优化与对偶性"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/stochastic-approximation/"
note_next_url: "/notes/reinforcement-learning/information-theoretic-lower-bounds/"
note_template: unified-v1
note_kind: appendix
note_chapter: C
---
{% capture lesson %}

**Learning goal.** Derive the dual of a constrained optimization problem and relate entropy regularization to the log partition function.
{: .note-learning-goal}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">Sources and further reading</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#duality">Linear programming duality</a></li><li><a href="#entropy">Entropy and the log partition function</a></li><li><a href="#mirror">Mirror ascent</a></li><li><a href="#quadratic">A local quadratic constraint</a></li></ol></details>
{:/nomarkdown}

### C.1  Linear programming duality {#duality}

For matrices and vectors of compatible dimensions, consider \[p^*=\sup_{x\ge0,\,Bx=b}c^\top x,\qquad d^*=\inf_{B^\top y\ge c}b^\top y.\] The equality multiplier \(y\) is unrestricted. The Lagrangian \(b^\top y+(c-B^\top y)^\top x\) has a finite supremum over \(x\ge0\) precisely when \(B^\top y\ge c\).

\begin{proposition}[Duality gap]\label{lp-gap}
For feasible \(x,y\), \(b^\top y-c^\top x=\sum_i x_i((B^\top y)_i-c_i)\ge0\). The gap vanishes exactly when every positive \(x_i\) has a tight dual inequality.
\end{proposition}

\begin{proof}\label{proof-lp-gap}
Substitute \(b=Bx\) and use nonnegativity term by term. A zero gap certifies optimality of both vectors. In [Chapter 3](/notes/reinforcement-learning/occupancy-measures-and-duality/#duality), Bellman verification constructs such a pair explicitly.
\end{proof}

The finite-dimensional strong duality theorem states that a feasible linear program with finite optimum has an optimal dual solution with the same value. For discounted occupancy constraints, summing all flow equations yields unit total mass, so normalized nonnegative occupancies form a compact polytope.

### C.2  Entropy and the log partition function {#entropy}

For a strictly positive distribution \(q\) and \(\eta>0\), let \(\psi(z)=\eta^{-1}\log\sum_a q_a e^{\eta z_a}\). Define \(p_z(a)=q_a e^{\eta(z_a-\psi(z))}\). Then \[\psi(z)-\langle p,z\rangle+\eta^{-1}D(p\|q)=\eta^{-1}D(p\|p_z)\ge0.\] Expanding the right side proves equality. Jensen’s inequality for \(-\log\) gives nonnegativity of KL, with equality only for equal distributions. Hence \(\psi\) is the maximum regularized linear score.

Differentiating the finite sum gives \(\nabla\psi=p_z\), \(\nabla^2\psi=\eta(\operatorname{diag}p_z-p_zp_z^\top)\). Each quadratic form is \(\eta\) times a variance. Adding a constant to every coordinate changes \(\psi\) by that constant and leaves its gradient fixed.

### C.3  Mirror ascent {#mirror}

\begin{lemma}[Three-point identity]\label{three-point}
Let \(q^+(a)\propto q(a)e^{\eta z_a}\). For any distribution \(p\), \[\eta\langle p-q^+,z\rangle=D(p\|q)-D(p\|q^+)-D(q^+\|q).\]
\end{lemma}

\begin{proof}\label{proof-three-point}
Subtract the divergences to obtain \(\langle p-q^+,\log(q^+/q)\rangle\). The normalizer is constant across actions and \(\sum_a(p_a-q_a^+)=0\).
\end{proof}

### C.4  A local quadratic constraint {#quadratic}

For \(F\succ0\), \(g\ne0\) and \(d>0\), the maximizer of \(g^\top u\) subject to \(u^\top Fu\le2d\) is \(u^*=\sqrt{2d/(g^\top F^{-1}g)}\,F^{-1}g\). Apply Cauchy–Schwarz to \(F^{-1/2}g\) and \(F^{1/2}u\). For singular positive semidefinite \(F\) and \(g\) in its range, the same argument on the range gives the minimum-norm solution using \(F^\dagger\). A nonzero null-space component of \(g\) makes the problem unbounded.

\begin{workedexample}[Pricing a one-step resource constraint]\label{worked-transfer}
An action costs two and pays six, while idling costs and pays zero. For action probability \(p\) and expected budget one, maximize \(6p\) under \(2p\le1\). The best probability is \(1/2\) and return three. At dual price three the Lagrangian \(6p+3(1-2p)\) equals three for every \(p\), certifying optimality.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-C-1}
When is the KL-regularized optimum unchanged from its reference?

\begin{hint}
Compare action ratios.
\end{hint}

\begin{solution}
For full-support \(q\), \(p_z=q\) requires \(e^{\eta z_a}\) to be constant over actions. This is also sufficient.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-C-2}
Why does a budget constraint on a maximization problem enter as \(-\lambda(c^\top x-b)\) with \(\lambda\ge0\)?

\begin{hint}
Evaluate this term at a feasible point.
\end{hint}

\begin{solution}
Since \(c^\top x\le b\), the term is nonnegative there. Maximizing the Lagrangian over the relaxed domain thus supplies an upper bound. Taking the infimum over nonnegative multipliers tightens it.
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3><ul>
<li><a href="https://web.stanford.edu/~boyd/cvxbook/">Boyd and Vandenberghe, Convex Optimization, Chapters 3–5</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
