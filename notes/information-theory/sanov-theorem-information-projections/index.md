---
layout: note-detail
breadcrumb_child_label_en: "10. Sanov theorem and information projections"
breadcrumb_child_label_fr: "10. Théorème de Sanov et projections d'information"
breadcrumb_child_label_zh: "10. Sanov 定理与信息投影"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/method-of-types/"
note_next_url: "/notes/information-theory/information-spectrum/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Locate a binary information projection.
{: .note-learning-goal}

Sanov theorem turns relative entropy into the rate function for empirical measures. The theorem belongs to large deviations, but its geometry is central to information theory.

### Empirical-measure deviations

\begin{theorem}\label{theorem-empirical-measure-deviations}
Let \(X_1,\ldots,X_n\sim P\) iid on a finite alphabet and let \(\widehat P_n\) be the empirical law. For a set \(\Gamma\) of probability measures,
\[
P(\widehat P_n\in\Gamma)\approx \exp\{-n\inf_{Q\in\Gamma}D(Q\|P)\},
\]
with the usual interior and closure qualifications for exact lower and upper bounds.
\end{theorem}

\begin{proof}\label{proof-of-theorem-empirical-measure-deviations}
For any admissible type \(q\), the preceding type estimate bounds its probability between \((n+1)^{-|\mathcal X|}e^{-nD(q\|P)}\) and \(e^{-nD(q\|P)}\). Summing over at most \((n+1)^{|\mathcal X|}\) types gives an upper log limit bounded by \(-\inf_{\overline\Gamma}D\). For each \(q\) in the relative interior of \(\Gamma\) in the probability simplex with finite divergence, round counts within the support of \(P\) to approximate \(q\) with error at most \(|\mathcal X|/n\).

These types belong to \(\Gamma\) eventually and divergence is continuous on that face. Use just their probability for the lower log limit and optimize to obtain \(-\inf_{\Gamma^\circ}D\). The exponents agree if the two infima coincide. An isolated irrational distribution need never be a type.
\end{proof}

### Information projection

\begin{definition}\label{definition-information-projection}
An information projection of \(P\) onto a constraint set \(\Gamma\) is a minimizer
\[
Q^\star\in\operatorname*{argmin}_{Q\in\Gamma}D(Q\|P).
\]
It is the most likely empirical law among those satisfying the constraint.
\end{definition}

### Proof from types

\begin{proof}\label{proof-1}
Group sequences by type. The number of possible types is polynomial in \(n\), while the probability of a type class is exponential with rate \(-D(Q\|P)\). Polynomial factors vanish on the \(n^{-1}\log\) scale, so the largest admissible type controls the probability.
\end{proof}

### Conditional limit principle

\begin{remark}\label{remark-conditional-limit-principle}
Conditioned on the rare event \(\widehat P_n\in\Gamma\), empirical laws concentrate near the information projection when it is unique. This is the finite-alphabet form of maximum entropy under constraints.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Sanov's theorem

\begin{theorem}\label{theorem-sanov-s-theorem}
Let \(X_i\) be iid with law \(P\) on a finite alphabet and let \(\widehat P_n\) be the empirical law. For a set \(\Gamma\) of probability measures,
\[
-\inf_{Q\in\Gamma^\circ}D(Q\|P)
\le\liminf_{n\to\infty}\frac1n
\log P(\widehat P_n\in\Gamma)
\]
\[
\le\limsup_{n\to\infty}\frac1n
\log P(\widehat P_n\in\Gamma)
\le-\inf_{Q\in\overline\Gamma}D(Q\|P).
\]
\end{theorem}

\begin{proof}\label{proof-2}
For the upper bound, sum
\(P^n(T_Q)\le e^{-nD(Q\|P)}\) over polynomially many types in
\(\overline\Gamma\). For the lower bound, choose
\(Q\in\Gamma^\circ\) with divergence close to the infimum and approximate \(Q\) by \(n\)-types \(Q_n\in\Gamma^\circ\). The lower type bound gives
\[
P(\widehat P_n=Q_n)\ge
(n+1)^{-m}e^{-nD(Q_n\|P)}.
\]
Continuity of KL on the relevant support completes the limit.
\end{proof}

### Cramér's theorem by contraction

\begin{corollary}\label{corollary-cramer-s-theorem-by-contraction}
For a real function \(f\) on the alphabet,
\[
P\left(\frac1n\sum_if(X_i)\in B\right)
\]
has rate
\[
I(z)=\inf_{Q:Qf=z}D(Q\|P).
\]
\end{corollary}

\begin{proof}\label{proof-3}
The sample mean is the continuous map
\(Q\mapsto Qf\) applied to the empirical measure. Apply the contraction principle to Sanov's large-deviation principle.
\end{proof}

### Minimizing relative entropy over a constraint set {#information-projection-1}

\begin{definition}\label{definition-information-projection-2}
The information projection of \(P\) onto a set \(\mathcal C\) is
\[
Q^*\in\arg\min_{Q\in\mathcal C}D(Q\|P).
\]
\end{definition}

Conditioned on the rare event \(\widehat P_n\in\mathcal C\), empirical distributions concentrate near \(Q^*\) when the minimizer is unique. This is the Gibbs conditioning principle: the least unlikely way to satisfy a constraint dominates.

### Exponential-family form under moment constraints

\begin{theorem}\label{theorem-exponential-family-form-under-moment-constraints}
Minimize \(D(Q\|P)\) subject to
\(Qf_j=c_j\), \(j=1,\ldots,k\), and \(Q1=1\). At an interior optimum,
\[
Q_\lambda(x)=
P(x)\exp\left\{
\sum_{j=1}^k\lambda_jf_j(x)-A(\lambda)\right\},
\]
where \(A(\lambda)\) normalizes the mass and \(\lambda\) is chosen to satisfy the constraints.
\end{theorem}

\begin{proof}\label{proof-4}
Form the Lagrangian
\[
\sum_xq(x)\log\frac{q(x)}{p(x)}
-\sum_j\lambda_j\left\{\sum_xq(x)f_j(x)-c_j\right\}
-\nu\left\{\sum_xq(x)-1\right\}.
\]
Stationarity in \(q(x)\) gives
\(\log\{q(x)/p(x)\}+1-\sum_j\lambda_jf_j(x)-\nu=0\). Exponentiate and normalize.
\end{proof}

### Pythagorean inequality

\begin{theorem}\label{theorem-pythagorean-inequality}
If \(\mathcal C\) is convex and
\(Q^*\) is the I-projection of \(P\) onto \(\mathcal C\), then for every
\(Q\in\mathcal C\),
\[
D(Q\|P)\ge D(Q\|Q^*)+D(Q^*\|P).
\]
Equality holds for affine constraint sets under regularity.
\end{theorem}

\begin{proof}\label{proof-5}
Consider
\(Q_t=(1-t)Q^*+tQ\). Optimality makes the right derivative of
\(D(Q_t\|P)\) at zero nonnegative. Computing the derivative yields
\[
\sum_x\{Q(x)-Q^*(x)\}
\log\frac{Q^*(x)}{P(x)}\ge0.
\]
Expand
\(D(Q\|P)-D(Q\|Q^*)-D(Q^*\|P)\); it equals this inner product.
\end{proof}

### Maximum entropy as reverse projection

On a finite alphabet with uniform \(U\),
\[
D(Q\|U)=\log|\mathcal X|-H(Q).
\]
Thus maximizing entropy under constraints is equivalent to projecting the uniform law in KL. With a nonuniform reference \(P\), relative-entropy projection is the corresponding minimum-discrimination update.

### Rare-event conditional law

\begin{proposition}\label{proposition-rare-event-conditional-law}
Suppose a closed constraint set \(\mathcal C\) has a unique finite-divergence I-projection \(Q^*\) and \(n^{-1}\log P(\widehat P_n\in\mathcal C)\to-D(Q^*\|P)\), as when the interior infimum agrees. For each fixed \(k\) the conditional law of the first \(k\) symbols given \(\widehat P_n\in\mathcal C\) converges to \((Q^*)^{\otimes k}\).
\end{proposition}

\begin{proof}\label{proof-6}
Outside any open neighborhood of \(Q^*\) the closed constraint set is compact and the divergence infimum is strictly larger by uniqueness and lower semicontinuity. The type upper bound on that set divided by the assumed probability of the conditioning event tends to zero exponentially. Thus the conditional type converges in probability to \(Q^*\).

Given a type, all strings of that type have equal probability. Their first \(k\) coordinates are draws without replacement. Couple to draws with replacement by using the same sampled indices unless an index repeats. The chance of repetition is at most \(k(k-1)/(2n)\). The replacement law is the product of the type with itself \(k\) times. Each of its atom probabilities is a bounded continuous polynomial, so conditional expectations converge to the corresponding product probabilities at \(Q^*\).
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(P=\mathrm{Bernoulli}(1/4)\) the derivative in \(q\) of \(D(\mathrm{Bernoulli}(q)\|P)\) is \(\log(3q/(1-q))\). It is positive on \([1/2,1)\), so the constrained minimizer is \(1/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Project onto \([0,1/3]\) instead.

\begin{hint}
Check whether the original law is feasible.
\end{hint}

\begin{solution}
The parameter \(1/4\) belongs to this interval and has zero divergence. Gibbs' inequality gives unique minimality.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 11 on types, large deviations and testing.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
