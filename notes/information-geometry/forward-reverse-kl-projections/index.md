---
layout: note-detail
breadcrumb_child_label_en: "19. Forward and reverse KL projections"
breadcrumb_child_label_fr: "19. Projections KL directe et inverse"
breadcrumb_child_label_zh: "19. Forward 与反向 KL 投影"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/kl-divergence-canonical-example/"
note_next_url: "/notes/information-geometry/f-divergences-information-monotonicity/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Compare two KL projections.
{: .note-learning-goal}

Forward and reverse KL projections solve different variational problems. Their geometric behavior is best understood through dual affine structures.

### Two projection problems

The order of KL arguments changes the projection.

\begin{definition}\label{definition-two-projection-problems}
For a set \(\mathcal M\) of distributions and a distribution \(P\), the forward KL projection is
\[
\operatorname*{argmin}_{Q\in\mathcal M}D(P\|Q),
\]
while the reverse KL projection is
\[
\operatorname*{argmin}_{Q\in\mathcal M}D(Q\|P).
\]
\end{definition}

\begin{remark}\label{remark-two-projection-problems}
The terminology is not universal. What matters is always the order of the two KL arguments.
\end{remark}

### First-order condition

Projection is characterized by orthogonality of the divergence gradient to feasible directions.

\begin{proposition}\label{proposition-first-order-condition}
If \(Q_{\hat\theta}\) minimizes \(D(P\|Q_\theta)\) over a smooth model, then
\[
\partial_i D(P\|Q_\theta)|_{\hat\theta}=0.
\]
Equivalently, \(\int \partial_i\log q_{\hat\theta}\,\mathrm{d}P=\int \partial_i\log q_{\hat\theta}\,\mathrm{d}Q_{\hat\theta}=0\) when the model is normalized.
\end{proposition}

\begin{proof}\label{proof-1}
Differentiate \(D(P\|Q_\theta)=\int\log p\,\mathrm{d}P-\int\log q_\theta\,\mathrm{d}P\). At an interior minimum the derivative vanishes. The second equality uses the score mean-zero identity under \(Q_{\hat\theta}\).
\end{proof}

### Mode seeking and mass covering

The asymmetry has visible consequences in approximation.

\begin{proposition}\label{proposition-mode-seeking-and-mass-covering}
If \(\mathcal M\) is a restricted unimodal family approximating a multimodal \(P\), minimizing \(D(Q\|P)\) penalizes placing mass where \(P\) is small, while minimizing \(D(P\|Q)\) penalizes failing to cover mass of \(P\).
\end{proposition}

\begin{proof}\label{proof-2}
Reverse KL integrates \(\log(Q/P)\) under \(Q\), so regions where \(Q>0\) and \(P\) is tiny are expensive; it can avoid a mode by putting little \(Q\)-mass there. Forward KL integrates \(\log(P/Q)\) under \(P\), so regions with \(P>0\) and tiny \(Q\) are expensive; it must cover the support carrying \(P\)-mass.
\end{proof}

### Pythagorean identities

In flat geometries, KL projections satisfy exact additive identities.

\begin{remark}\label{remark-pythagorean-identities}
Projection onto an exponential family and projection onto a mixture family use dual geodesics. Orthogonality under the Fisher metric gives generalized Pythagorean theorems for KL divergence.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Fixing the terminology

For a target law \(P\) and model \(\mathcal Q\), define
\[
Q_{\mathrm I}\in\arg\min_{Q\in\mathcal Q}D(Q\|P),
\qquad
Q_{\mathrm M}\in\arg\min_{Q\in\mathcal Q}D(P\|Q).
\]
We call these the I-projection and M-projection, respectively. The terms
“forward” and “reverse” KL are used inconsistently across statistics and
machine learning, so formulas rather than names should carry the meaning.

### Moment matching for an exponential family

\begin{theorem}\label{theorem-moment-matching-for-an-exponential-family}
Let
\(q_\theta(x)=\exp\{\theta^\top T(x)-\psi(\theta)\}h(x)\) be minimal and
regular. If \(P|T|<\infty\), any interior minimizer of
\(D(P\|Q_\theta)\) satisfies
\[
E_{Q_\theta}T=E_PT.
\]
Strict convexity of \(\psi\) makes it unique when the target moment lies in the
interior mean-parameter space.
\end{theorem}

\begin{proof}\label{proof-3}
Terms independent of \(\theta\)
drop out:
\[
D(P\|Q_\theta)
=\text{constant}-\theta^\top E_PT+\psi(\theta).
\]
Its gradient is \(\nabla\psi(\theta)-E_PT\), and its Hessian is
\(\operatorname{Cov}_{Q_\theta}(T)\succ0\) by minimality.
\end{proof}

### Support behavior and mode selection

If \(D(P\|Q)<\infty\), \(Q\) must be positive wherever \(P\) is positive;
missing target mass is infinitely penalized. By contrast,
\(D(Q\|P)\) only integrates where \(Q\) puts mass. In constrained unimodal
families approximating a separated mixture, this can favor one high-density
mode. The familiar “mass-covering” versus “mode-seeking” language is therefore
a support-weighting tendency, not a theorem that applies to every model class.

\begin{example}[Gaussian projection]\label{example-gaussian-projection}
Among
all nonsingular Gaussians \(Q=N(m,S)\), minimizing \(D(P\|Q)\) yields
\[
m=E_PX,\qquad S=\operatorname{Cov}_P(X),
\]
provided the moments exist. Minimizing \(D(Q\|P)\) has no such universal moment
formula and depends on the detailed shape of \(\log p\).
\end{example}

### Pythagorean inequalities

\begin{theorem}\label{theorem-pythagorean-inequalities}
If \(\mathcal C\) is convex in
mixture coordinates and \(Q^*=\arg\min_{Q\in\mathcal C}D(Q\|P)\), then under
existence and differentiability,
\[
D(Q\|P)\ge D(Q\|Q^*)+D(Q^*\|P),
\qquad Q\in\mathcal C.
\]
Equality holds when \(\mathcal C\) is affine in the corresponding dual
geometry.
\end{theorem}

\begin{proof}\label{proof-of-theorem-pythagorean-inequalities}
In positive mixture coordinates differentiate along \(Q_t=Q^*+t(Q-Q^*)\) at \(t=0\) from the right. Feasibility and minimality imply \(\int(q-q^*)\log(q^*/p)\ge0\), since the constant part integrates to zero. Subtract the two terms on the right of the claimed inequality from the left and expand their logarithms. The remainder is exactly this integral. The argument requires finite divergences and differentiation under the integral along this segment, automatic for strictly positive finite probability vectors.
\end{proof}

This inequality is a Bregman projection result. Reversing KL also reverses
which convexity structure supplies the clean identity. Nonconvex variational
families may have multiple local projections, so neither uniqueness nor an
exact Pythagorean theorem is automatic.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For target \((0.2,0.3,0.5)\) restricted to candidates supported on the first two cells, target-to-candidate KL is infinite for every candidate. The reverse direction has a finite optimum.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the reverse minimizer.

\begin{hint}
Normalize the target on the allowed support.
\end{hint}

\begin{solution}
Dividing the first two masses by 0.5 gives \((0.4,0.6)\). The reverse objective is KL to this normalized law plus \(\log2\), minimized at that law.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Csiszár (1967), *Information-type measures of difference of probability distributions and indirect observations*. Follow the convexity step under merging of categories.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
