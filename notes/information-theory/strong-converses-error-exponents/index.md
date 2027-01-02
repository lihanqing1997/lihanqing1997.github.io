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

\begin{proof}\label{proof-of-theorem-dmc-strong-converse}
Take a gap \(a>0\) with \(\log M_n\ge n(C+2a)\) eventually. The auxiliary-output calculation in the [strong converse below](#theorem-strong-converse) bounds success by a constant divided by \(na^2\) plus \(e^{-na}\). Both terms tend to zero. This is why a fixed positive rate gap suffices.
\end{proof}

### Error exponent

\begin{definition}\label{definition-error-exponent}
For rates below capacity, the reliability function is the best achievable exponential decay rate
\[
E(R)=\sup\liminf_{n\to\infty}-\frac1n\log P_e^{(n)}.
\]
Random-coding and sphere-packing bounds give lower and upper bounds on \(E(R)\).
\end{definition}

### Change-of-measure idea

\begin{proof}\label{proof-1}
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

\begin{proof}\label{proof-2}
Choose a capacity output \(q\). Every row has divergence to \(q\) at most \(C\) and all reachable letters have positive \(q\) by Chapter 17. For each codeword the log likelihood ratio to \(q^n\) is a sum of independent variables with total mean at most \(nC\) and variance at most \(nB\) for a common finite \(B\), since there are finitely many positive channel entries.

If \(\log M_n\ge n(C+2a)\), Chebyshev bounds the probability above \(n(C+a)\) by \(B/(na^2)\). On the lower part, correct decoding for message \(m\) has probability at most \(e^{n(C+a)}q^n(D_m)\). Sum over disjoint decoding regions and divide by \(M_n\). Success is at most \(B/(na^2)+e^{-na}\) and tends to zero.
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

\begin{proof}\label{proof-of-theorem-random-coding-exponent}
For each fixed input law and \(\rho\) in the displayed interval the random-coding calculation in Chapter 18 constructs codes with \(P_e\le\exp[-n(E_0-\rho R)]\) at rate tending to \(R\). Take negative normalized logarithms, then the lower limit. The reliability function is a supremum over code sequences, so we may optimize that lower bound over both parameters.
\end{proof}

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

\begin{proof}\label{proof-3}
Generate \(2M\) independent words from \(P_X^n\). For a given word \(i\) and rival \(j\), the probability of favoring \(j\) is at most their Bhattacharyya coefficient \(B_{ij}\) since on the error region the true likelihood is at most the geometric mean. For \(\rho\ge1\) the union bound is at most \((\sum_{j\ne i} B_{ij}^{1/\rho})^\rho\).

The mean of the inner sum over codebooks and messages equals \((2M-1)e^{-nE_x/\rho}\) by independence and memorylessness. Choose a book with message average at most that mean. At least \(M\) messages have sum at most twice this value. Keep them and delete the others. Removal cannot worsen the bound. Raise to \(\rho\), take negative normalized logs with \(M=\lceil e^{nR}\rceil\), and let \(n\) grow for each fixed \(\rho\). Optimizing gives the result.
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
for \(R>0\) and positive finite channel entries. More generally the same bound applies under the strict feasibility condition in the proof.
\end{theorem}

\begin{proof}\label{proof-4}
Assume finite alphabets, \(R>0\), and take any sequence of codes of lower limiting rate at least \(R\). At least a fraction \((n+1)^{-|\mathcal X|}\) of its words have the same type \(P_n\). Restrict to those messages. This costs \(o(1)\) in rate, and full average error is at least their conditional average times that fraction. Along a subsequence let \(P_n\to P\).

Fix \(V\) supported rowwise on \(W\) with \(I(P,V)<R\). Under \(V\) the subcode's mutual information is at most \(nI(P_n,V)\) by memorylessness, concavity and the common type. Fano bounds its average error below by a positive constant eventually. For each such word the log likelihood ratio of \(V^n\) to \(W^n\) has mean \(nD(V\|W\mid P_n)\) and variance \(O(n)\) under \(V\), uniformly by finiteness. Remove the tail exceeding this mean by \(n\epsilon\). Chebyshev loses \(o(1)\) probability. On what remains the error under \(W\) is at least a positive constant times \(e^{-n(D(V\|W\mid P_n)+\epsilon)}\). The polynomial fraction does not affect the exponent.

Let \(\epsilon\downarrow0\) and optimize over \(V\). For the displayed non-strict constraint assume a strictly feasible finite-divergence channel at every input law, as for positive \(W\) by taking identical rows. Mix a boundary optimizer with that channel and use continuity on supported rows to approach the boundary from below. At zero-weight rows choose \(V=W\) if needed. Maximizing over \(P\) removes the dependence on the subsequence. Without this strict feasibility the argument gives the strict-constraint infimum.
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
\(\sqrt n\,\rho_n\to\infty\), then for a finite DMC with positive minimum dispersion \(V\) over capacity-achieving inputs, measuring rate in nats and minimizing average error at rate at least \(R_n\),
\[
-\log P_e^*(n,R_n)
\sim\frac{n\rho_n^2}{2V},
\]
with channel dispersion \(V\).
\end{theorem}

\begin{proof}[Application of external deviation bounds.]\label{proof-of-theorem-moderate-deviations}
Invoke [Altuğ and Wagner, Theorems 2.1 and 2.2](https://arxiv.org/pdf/1208.1924). The two moderate-deviation bounds require positive minimum dispersion and gap \(\rho_n\) tending to zero more slowly than \(1/\sqrt n\), precisely the two limits here. Their achievable maximal error also bounds the optimal average error above. Their converse applies to every sequence attaining the required rate, in particular optimal average-error codes. Together they sandwich \(\log P_e^*/(n\rho_n^2)\) between bounds converging to \(-1/(2V)\). Negate and multiply by \(n\rho_n^2\).
\end{proof}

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
