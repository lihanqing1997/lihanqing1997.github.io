---
layout: note-detail
breadcrumb_child_label_en: "20. Strong converses and error exponents"
breadcrumb_child_label_fr: "20. Réciproques fortes et exposants d'erreur"
breadcrumb_child_label_zh: "20. 强逆定理与误差指数"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/channel-coding-converse/"
note_next_url: "/notes/information-theory/continuous-alphabets-differential-entropy/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Identify a strong converse by counting.
{: .note-learning-goal}

First-order coding theorems separate possible from impossible rates. Strong converses and error exponents refine that boundary.

### Strong converse

\begin{definition}\label{definition-strong-converse}
A channel has a strong converse if every code sequence with rate strictly above capacity has error probability tending to one, not merely bounded away from zero.
\end{definition}

### DMC strong converse

\begin{theorem}\label{theorem-dmc-strong-converse}
Finite-alphabet discrete memoryless channels satisfy the strong converse: if \(\liminf n^{-1}\log M_n>C\), then the average probability of decoding error tends to one.
\end{theorem}

### Error exponent

\begin{definition}\label{definition-error-exponent}
For rates below capacity, the reliability function is the best achievable exponential decay rate
\[
E(R)=\sup\liminf_{n\to\infty}-\frac1n\log P_e^{(n)}.
\]
Random-coding and sphere-packing bounds give lower and upper bounds on \(E(R)\).
\end{definition}

### Change-of-measure idea

\begin{proof}
Strong converses compare the true channel output law with auxiliary output laws under which too many messages cannot be separated. Error exponents sharpen the same comparison by retaining exponential constants instead of only first-order rates.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Error above the capacity of a discrete memoryless channel {#strong-converse-1}

\begin{theorem}\label{theorem-strong-converse}
For a finite-alphabet DMC, if
\[
\liminf_{n\to\infty}\frac1n\log M_n>C,
\]
then the average decoding error satisfies
\(P_e^{(n)}\to1\).
\end{theorem}

\begin{proof}[Proof outline.]
Reduce a general code to a large constant-composition subcode, losing only polynomial size. For each codeword type \(P_X\), conditional type counting shows that a decoding region capturing nonvanishing channel probability must contain roughly
\(e^{nH(Y\mid X)}\) outputs, while the aggregate output space of the corresponding types has size roughly \(e^{nH(Y)}\). Disjoint decoding regions therefore number at most
\(e^{nI(P_X,W)+o(n)}\le e^{nC+o(n)}\). At a larger rate, the total correctly decoded mass vanishes.
\end{proof}

### Reliability function

\begin{definition}\label{definition-reliability-function}
The reliability function is
\[
E(R)=\limsup_{n\to\infty}
-\frac1n\log P_e^*(n,\lceil e^{nR}\rceil),
\qquad0<R<C.
\]
\end{definition}

Random-coding and expurgated exponents give achievability lower bounds on \(E(R)\); sphere-packing gives a converse upper bound. Exact reliability is known only for special channels and rate regimes.

### Random-coding exponent

\begin{theorem}\label{theorem-random-coding-exponent}
\[
E(R)\ge
E_r(R)=
\max_{P_X}\max_{0\le\rho\le1}
\{E_0(\rho,P_X)-\rho R\}.
\]
\end{theorem}

Near capacity, \(E_r(R)\) meets the sphere-packing exponent for many symmetric channels. At low rates, expurgating poor codewords can improve it.

### Expurgated exponent

\begin{theorem}\label{theorem-expurgated-exponent}
Pairwise Bhattacharyya analysis and expurgation yield
\[
E(R)\ge E_{\mathrm{ex}}(R),
\]
where one representation is
\[
E_{\mathrm{ex}}(R)=
\max_{P_X}\sup_{\rho\ge1}
\{E_x(\rho,P_X)-\rho R\},
\]
with
\[
E_x(\rho,P_X)=
-\rho\log\sum_{x,x'}P_X(x)P_X(x')
\left[\sum_y\sqrt{W(y\mid x)W(y\mid x')}\right]^{1/\rho}.
\]
\end{theorem}

\begin{proof}[Proof outline.]
Bound pairwise maximum-likelihood error by the Bhattacharyya coefficient. Average an appropriate power of the sum of pairwise coefficients over a random code. At least half the codewords have no more than twice the average pairwise burden; expurgate the rest and optimize the moment parameter \(\rho\).
\end{proof}

### Sphere-packing exponent

\begin{theorem}\label{theorem-sphere-packing-exponent}
A converse exponent is
\[
E(R)\le E_{\mathrm{sp}}(R)
=\max_{P_X}
\min_{V:I(P_X,V)\le R}
D(V\|W\mid P_X)
\]
under the appropriate constant-composition and rate conventions.
\end{theorem}

\begin{proof}[Proof outline.]
Replace the true channel \(W\) by an auxiliary channel \(V\) whose mutual information is below code rate. The strong converse under \(V\) forces nontrivial error. Change of measure from \(V^n\) to \(W^n\) costs conditional divergence
\(D(V\|W\mid P_X)\), yielding a lower bound on \(W\)-error probability with the stated exponent. Optimize the auxiliary channel.
\end{proof}

### Above-capacity success exponent

\begin{definition}\label{definition-above-capacity-success-exponent}
For \(R>C\), the strong-converse exponent measures decay of correct probability:
\[
E_{\mathrm{sc}}(R)=
\liminf-\frac1n\log(1-P_e^*).
\]
\end{definition}

Arimoto and Dueck-Körner formulas characterize this exponent through Rényi-information quantities or auxiliary channels. Thus the transition at capacity has exponential structure on both sides: error decays below capacity, correct probability decays above it.

### Moderate deviations

\begin{theorem}\label{theorem-moderate-deviations}
If rates approach capacity as
\(R_n=C-\rho_n\), where \(\rho_n\to0\) and
\(\sqrt n\,\rho_n\to\infty\), then under regularity
\[
-\log P_e^*(n,R_n)
\sim\frac{n\rho_n^2}{2V},
\]
with channel dispersion \(V\).
\end{theorem}

Moderate deviations interpolate between fixed-gap error exponents and the \(n^{-1/2}\) normal-approximation regime.

### Zero-error capacity

\begin{definition}\label{definition-zero-error-capacity}
Zero-error capacity requires disjoint output supports for every pair of codewords:
\[
C_0=\sup_n\frac1n\log\alpha(G^{\boxtimes n}),
\]
where \(G\) is the confusability graph, \(\alpha\) its independence number, and \(\boxtimes\) the strong graph product.
\end{definition}

Zero-error capacity can be strictly below Shannon capacity and is governed by graph structure rather than small-probability typicality. It illustrates how changing the error criterion changes the operational theorem.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A noiseless binary channel used \(n\) times can decode at most \(2^n\) of \(2^{2n}\) equiprobable messages correctly under deterministic coding. Success is at most \(2^{-n}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Use \(2^{n+1}\) messages. Does this bound force error to one?

\begin{hint}
Examine the rate gap.
\end{hint}

\begin{solution}
Success is at most one half. The rate is \(1+1/n\), so the asymptotic gap above capacity vanishes. The fixed-gap conclusion is unavailable.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 7 on channel capacity and coding.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
