---
layout: note-detail
breadcrumb_child_label_en: "31. Entropic VI and mirror descent"
breadcrumb_child_label_fr: "31. VI entropique et descente miroir"
breadcrumb_child_label_zh: "31. 熵正则 VI 与镜像下降"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/optimization-error-statistical-error/"
note_kind: chapter
note_chapter: 31
---
{% capture lesson %}

**Learning goal.** Read an entropy penalty as a temperature.
{: .note-learning-goal}

Entropy supplies a mirror geometry directly on probability measures. In
finite dimensions it produces exponentiated gradients; in variational
inference it produces Gibbs tilts and KL-proximal updates of densities.

### The Gibbs variational principle

\begin{theorem}[Log-partition duality]\label{theorem-log-partition-duality}
Let \(\mu\)
be a probability measure and let \(h\) satisfy
\(0<\int e^h\,\mathrm{d}\mu<\infty\). Then
\[
\log\int e^h\,\mathrm{d}\mu
=
\sup_{q\ll\mu}
\left\{\int h\,\mathrm{d}q-\operatorname{KL}(q\|\mu)\right\}.
\]
The unique maximizing probability measure has density
\[
\frac{\mathrm{d}q^\star}{\mathrm{d}\mu}
=\frac{e^h}{\int e^h\,\mathrm{d}\mu}.
\]
\end{theorem}

\begin{proof}
Define \(q^\star\) by the
displayed density. For any \(q\ll\mu\),
\[
\operatorname{KL}(q\|q^\star)
=\operatorname{KL}(q\|\mu)-\int h\,\mathrm{d}q
+\log\int e^h\,\mathrm{d}\mu.
\]
Rearrangement and nonnegativity of KL prove the upper bound. Equality holds
precisely when \(q=q^\star\).
\end{proof}

This identity is simultaneously the conjugacy of negative entropy, the
normalization of an exponential family, and the exact coordinate update in
mean-field variational inference.

### A KL-proximal step over densities

\begin{theorem}[Functional mirror update]\label{theorem-functional-mirror-update}
Let
\(q_k\) be a probability density and let \(g\) be an integrable functional
gradient. The solution of
\[
q_{k+1}
=\operatorname*{arg\,min}_{q}
\left\{
\eta\int g\,q\,\mathrm{d}\mu
+\operatorname{KL}(q\|q_k)
\right\}
\]
over probability densities is
\[
q_{k+1}(z)
=\frac{q_k(z)e^{-\eta g(z)}}
{\int q_k(u)e^{-\eta g(u)}\,\mathrm{d}\mu(u)}.
\]
\end{theorem}

\begin{proof}
Apply the Gibbs variational
principle with base measure \(q_k\,\mathrm{d}\mu\) and
\(h=-\eta g\), or differentiate the Lagrangian including the normalization
constraint. In either case,
\(\log(q_{k+1}/q_k)=-\eta g-\text{constant}\), and normalization determines
the constant.
\end{proof}

In the finite simplex this becomes
\[
q_{k+1,i}
=\frac{q_{k,i}e^{-\eta g_i}}
{\sum_jq_{k,j}e^{-\eta g_j}}.
\]
The update cannot create mass outside the support of \(q_k\); support choice is
therefore part of the algorithmic model.

### Coordinate variational inference as exact KL projection

For a mean-field density \(q(z)=q_j(z_j)q_{-j}(z_{-j})\), maximizing the
ELBO over \(q_j\) gives
\[
q_j^+(z_j)
\propto
\exp\{\mathbb E_{q_{-j}}\log p(x,z_j,Z_{-j})\}.
\]
This is a Gibbs update with a reference measure on the \(j\)-th factor. It is
also an exact Bregman projection in KL geometry, rather than a small
first-order step. Natural-gradient VI instead restricts \(q\) to a smooth
parametric family and uses the Fisher metric on its parameters.

### Entropic regularization and zero-temperature limits

\begin{proposition}[Soft minimum]\label{proposition-soft-minimum}
For real numbers
\(a_1,\ldots,a_m\) and \(\tau>0\),
\[
-\tau\log\sum_{i=1}^me^{-a_i/\tau}
\le\min_i a_i
\le-\tau\log\sum_{i=1}^me^{-a_i/\tau}
+\tau\log m.
\]
The entropy-regularized minimizer on the simplex is
\(q_i^\star\propto e^{-a_i/\tau}\).
\end{proposition}

\begin{proof}
If \(a_\star=\min_i a_i\),
then
\[
e^{-a_\star/\tau}
\le\sum_i e^{-a_i/\tau}
\le m e^{-a_\star/\tau}.
\]
Take \(-\tau\log\) and reverse the inequalities appropriately. The Gibbs
variational principle gives the optimizer.
\end{proof}

As \(\tau\downarrow0\), Gibbs mass concentrates on minimizers and the
regularized value approaches the hard minimum. The bias is controlled by
\(\tau\log m\), while positive temperature improves smoothness and numerical
stability.

These same identities recur in
<a href="{{ '/notes/bayesian-statistics/entropic-variational-inference/' | relative_url }}">entropic variational inference</a>,
<a href="{{ '/notes/optimal-transport/entropic-regularization/' | relative_url }}">entropic optimal transport</a>,
and
<a href="{{ '/notes/reinforcement-learning/entropy-regularized-reinforcement-learning/' | relative_url }}">entropy-regularized reinforcement learning</a>.
The objects differ, but the KL-proximal geometry is the same.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Minimizing expected loss plus \(T\) times KL to a uniform base gives odds \(e^{1/T}\) for losses 0 and 1. At \(T=1/\log3\) the better state gets mass \(3/4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find its mass after doubling temperature.

\begin{hint}
Take the square root of the odds.
\end{hint}

\begin{solution}
The odds become \(\sqrt3\), so the mass is \(\sqrt3/(1+\sqrt3)\), closer to one half.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bubeck, *Convex Optimization: Algorithms and Complexity*, chapter on mirror descent. Compare the entropy potential with a quadratic potential.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
