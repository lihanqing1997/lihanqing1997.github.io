---
layout: note-detail
breadcrumb_child_label_en: "6. Variational formulas for information"
breadcrumb_child_label_fr: "6. Formules variationnelles pour l'information"
breadcrumb_child_label_zh: "6. 信息的变分公式"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/fano-inequality-inverse-bounds/"
note_next_url: "/notes/information-theory/asymptotic-equipartition-property/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Evaluate a variational witness.
{: .note-learning-goal}

Information quantities are convex dual objects. Variational formulas turn entropy and relative entropy into optimization principles, useful for large deviations and exponential bounds.

### Donsker-Varadhan formula

\begin{theorem}\label{theorem-donsker-varadhan-formula}
For probability measures \(P\ll Q\) on a finite space,
\[
D(P\|Q)=\sup_f\left\{\mathbb E_P f-\log \mathbb E_Q e^f\right\},
\]
where the supremum ranges over all real functions \(f\). If the supports agree, the optimizer on that support is \(f=\log(\mathrm{d}P/\mathrm{d}Q)+c\). Otherwise the supremum over finite critics need not be attained.
\end{theorem}

\begin{proof}\label{proof-of-theorem-donsker-varadhan-formula}
Let \(Z=Qe^f\) and \(Q_f=e^f Q/Z\). Expanding gives \(D(P\|Q)-(Pf-\log Z)=D(P\|Q_f)\ge0\). Equality requires \(P=Q_f\). If \(P\) vanishes on part of the support of \(Q\), take \(f_m=\log(dP/dQ)\) wherever \(P>0\) and \(-m\) on the remaining support. Then \(Pf_m=D(P\|Q)\) and \(Qe^{f_m}\to1\). This proves the supremum even when there is no finite optimizer.
\end{proof}

### Entropy duality

\begin{corollary}\label{corollary-entropy-duality}
The preceding identity is equivalent to
\[
\log \mathbb E_Q e^f=\sup_P\{\mathbb E_P f-D(P\|Q)\}.
\]
Thus log-moment generating functions and relative entropy are convex conjugates.
\end{corollary}

<span id="proof-by-gibbs-inequality"></span>

\begin{proof}\label{proof-1}
For any \(f\), define \(Q_f(x)=e^{f(x)}Q(x)/\mathbb E_Qe^f\). Gibbs inequality gives \(D(P\|Q_f)\ge0\), or
\[
D(P\|Q)\ge \mathbb E_P f-\log\mathbb E_Qe^f.
\]
Equality holds when \(Q_f=P\).

Here the function is fixed and the law varies. The tilted probability \(Q_f\) is admissible and makes the gap exactly zero, so taking the supremum over laws attains the asserted value.
\end{proof}

### Information projection

\begin{remark}\label{remark-information-projection}
Minimizing \(D(P\|Q)\) over a convex constraint set gives an information projection. This is the geometric core behind maximum entropy distributions and Sanov conditional limit theorems.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Gibbs variational principle

\begin{theorem}\label{theorem-gibbs-variational-principle}
For a reference probability \(Q\) and measurable \(f\) with \(Qe^f<\infty\),
\[
\log Qe^f=
\sup_{P\ll Q}\{Pf-D(P\|Q)\}.
\]
The optimizer is
\[
\frac{\mathrm{d}P_f}{\mathrm{d}Q}
=\frac{e^f}{Qe^f}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
\[
D(P\|P_f)
=D(P\|Q)-Pf+\log Qe^f\ge0.
\]
Rearrangement gives the upper bound; \(P=P_f\) attains equality.
\end{proof}

### Dual formula for KL divergence

\begin{corollary}\label{corollary-dual-formula-for-kl-divergence}
\[
D(P\|Q)=
\sup_f\{Pf-\log Qe^f\},
\]
where the supremum ranges over bounded measurable \(f\), or a larger integrable class when justified.
\end{corollary}

\begin{proof}\label{proof-3}
The Gibbs principle gives
\(Pf-\log Qe^f\le D(P\|Q)\). For
\(f=\log(\mathrm{d}P/\mathrm{d}Q)\), truncation if needed, equality is approached or attained.
\end{proof}

### Mutual information as a variational divergence

\begin{proposition}\label{proposition-mutual-information-as-a-variational-divergence}
\[
I(X;Y)=
\inf_{Q_Y}\mathbb E_XD(P_{Y\mid X}\|Q_Y),
\]
and the unique minimizer on the relevant support is \(Q_Y=P_Y\).
\end{proposition}

\begin{proof}\label{proof-4}
For every \(Q_Y\),
\[
\mathbb E_XD(P_{Y\mid X}\|Q_Y)
=I(X;Y)+D(P_Y\|Q_Y)
\]
by adding and subtracting \(\log p_Y(Y)\). Minimize the nonnegative second term.
\end{proof}

### Donsker-Varadhan neural lower bounds

\begin{corollary}\label{corollary-donsker-varadhan-neural-lower-bounds}
For every critic \(f(x,y)\),
\[
I(X;Y)\ge
\mathbb E_{P_{XY}}f(X,Y)
-\log\mathbb E_{P_XP_Y}e^{f(X,Y)}.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-donsker-varadhan-neural-lower-bounds}
Take \(P=P_{XY}\) and \(Q=P_XP_Y\) in the variational bound. On finite alphabets positive joint mass forces both marginals positive. Each real critic yields a value no larger than the supremum, and the joint-to-product divergence equals mutual information.
\end{proof}

Optimizing a restricted critic class gives a lower bound, not generally the exact information. Estimating the log moment from finite samples can have high variance and bias, especially when true information is large because the optimal density ratio is heavy-tailed.

### Fenchel representation of \(f\)-divergences

\begin{theorem}\label{theorem-fenchel-representation-of-f-divergences}
Let
\(D_f(P\|Q)=Q f(\mathrm{d}P/\mathrm{d}Q)\) for convex \(f\) with \(f(1)=0\). If \(f^*\) is the convex conjugate, then
\[
D_f(P\|Q)\ge
\sup_T\{PT-Qf^*(T)\},
\]
with equality under standard regularity when the function class contains
\(T=f'(\mathrm{d}P/\mathrm{d}Q)\).
\end{theorem}

\begin{proof}\label{proof-5}
Fenchel-Young gives
\(ut\le f(u)+f^*(t)\). Set
\(u=\mathrm{d}P/\mathrm{d}Q\), \(t=T\), integrate under \(Q\), and rearrange. Equality is the pointwise equality condition \(T\in\partial f(u)\).
\end{proof}

### Log-partition derivatives

\begin{proposition}\label{proposition-log-partition-derivatives}
Let
\[
A(\lambda)=\log Qe^{\lambda f},
\qquad
\frac{\mathrm{d}Q_\lambda}{\mathrm{d}Q}
=e^{\lambda f-A(\lambda)}.
\]
Then
\[
A'(\lambda)=Q_\lambda f,\qquad
A''(\lambda)=\operatorname{Var}_{Q_\lambda}(f)\ge0.
\]
\end{proposition}

\begin{proof}\label{proof-6}
Differentiate under the integral. The first derivative divides the weighted first moment by the normalizing integral. Differentiating again gives weighted second moment minus squared weighted mean.
\end{proof}

This convexity is the basis of Chernoff bounds, exponential families, thermodynamic integration, and entropic risk.

### Entropic risk and robust expectations

\begin{theorem}\label{theorem-entropic-risk-and-robust-expectations}
For \(\eta>0\),
\[
\frac1\eta\log Qe^{\eta f}
=
\sup_P\left\{
Pf-\frac1\eta D(P\|Q)\right\}.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-entropic-risk-and-robust-expectations}
Put \(g=\eta f\) in entropy duality. For bounded \(f\) the tilted law is defined since \(0<Qe^{\eta f}<\infty\). Division by positive \(\eta\) preserves the supremum and gives the displayed formula with optimizer proportional to \(e^{\eta f}Q\).
\end{proof}

The left side is an entropic risk measure; the right side is a distributionally robust expectation penalized by KL distance. The optimizer exponentially tilts toward high-loss outcomes.

### Variational characterization of channel capacity

\begin{theorem}\label{theorem-variational-characterization-of-channel-capacity}
For a finite-alphabet channel \(W(\mathrm{d}y\mid x)\),
\[
C=\sup_{P_X}I(X;Y)
=\inf_{Q_Y}\sup_xD\{W(\cdot\mid x)\|Q_Y\}.
\]
This is the information-radius formula.
\end{theorem}

\begin{proof}\label{proof-7}
For any input \(p\) with output \(q_p\) expand the log ratio through \(q_p\). This gives \(\sum p_xD(W_x\|q)=I(p,W)+D(q_p\|q)\). The maximum over rows thus bounds capacity from above for any \(q\).

On finite alphabets \(I=H(q_p)-\sum p_xH(W_x)\) is continuous on the compact simplex. Let \(p_*\) maximize it. Its output \(q_*\) is positive on every reachable letter. Otherwise adding mass \(t\) on a row reaching a missing letter gains a positive multiple of \(t\log(1/t)\) in entropy while changes on the existing support and in conditional entropy are \(O(t)\). Differentiate the entropy expression at \(p_*\) toward a point mass at \(x\). The derivative is \(-\sum_y(W_x-q_*)\log q_* -H(W_x)+\sum p_{*i}H(W_i)=D(W_x\|q_*)-C\). It must be nonpositive for every row. Taking \(q=q_*\) achieves the matching upper bound.
\end{proof}

### Variational formulas require domains

Extended values matter. If \(P\not\ll Q\), KL is infinite and critics can diverge on a \(P\)-positive, \(Q\)-null set. Interchanging supremum, expectation, and differentiation requires measurability and integrability. A formal variational expression is not a computational guarantee until these domains and approximation errors are controlled.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With \(P=(3/4,1/4)\) and uniform \(Q\), the witness \(f=\log(P/Q)\) satisfies \(E_Qe^f=1\). Its variational value equals \(D(P\|Q)\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Add a constant \(c\) to the witness. What changes?

\begin{hint}
Track the logarithmic normalizer.
\end{hint}

\begin{solution}
The linear expectation increases by \(c\) and the log normalizer also increases by \(c\). Their difference is unchanged.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 2 on entropy, divergence, mutual information and testing bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
