---
layout: note-detail
breadcrumb_child_label_en: "47. Semimartingales"
breadcrumb_child_label_fr: "47. Semimartingales"
breadcrumb_child_label_zh: "47. 半鞅"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/quadratic-variation-covariation/"
note_next_url: "/notes/probability-theory/stochastic-integration-brownian-motion/"
note_kind: chapter
note_chapter: 47
---
{% capture lesson %}

**Learning goal.** Separate drift and martingale terms and account for simultaneous jumps in a bracket.
{: .note-learning-goal}

Semimartingales combine local-martingale noise with finite-variation motion. They include diffusions, counting processes, jump processes, and deterministic finite-variation signals, and they form the maximal natural class stable under predictable stochastic integration.

### Decomposition and special semimartingales

\begin{definition}\label{definition-decomposition-and-special-semimartingales}
An adapted cadlag process \(X\) is a semimartingale if locally in time it admits a decomposition
\[
X_t=X_0+M_t+A_t,
\]
where \(M\) is a local martingale starting at zero and \(A\) is adapted with finite variation on compact intervals.
\end{definition}

\begin{definition}\label{definition-decomposition-and-special-semimartingales-2}
A semimartingale is special if the finite-variation term can be chosen predictable. Its canonical decomposition
\[
X=X_0+M+A
\]
with \(A_0=0\), \(A\) predictable, is unique.
\end{definition}

\begin{proof}[Proof of uniqueness.]
If
\(M+A=M'+A'\), then
\(N=M-M'=A'-A\) is both a local martingale and predictable finite variation. Use the predictable finite-variation sign decomposition: \(N=H\cdot V\), where \(V\) is its predictable total variation and \(H\) is predictable with \(|H|=1\) almost everywhere for \(\mathrm{d}V\). To see the predictable choice, take the ratios of increments of \(N,V\) on \(((t-1/n)^+,t]\), using zero for a zero denominator. These are predictable since \(N,V\) are predictable and delayed adapted càdlàg processes are predictable. The one-sided differentiation theorem for finite measures gives the pathwise signed density at variation-almost every point, including atoms. Use the bounded limsup as \(H\). Thus \(H\cdot N=V\) by pathwise integration. The bounded predictable transform of a local martingale is a local martingale (stochastic integration theorem, Protter, Chapter II). A nonnegative local martingale starting at zero is a supermartingale of expectation at most zero. Consequently \(V=0\) at every rational time almost surely, hence identically by right continuity. This forces \(N=0\). Predictability is essential, as the compensated Poisson example shows.
\end{proof}

### Canonical examples

\begin{example}[Examples]\label{example-examples}
- If \(B\) is Brownian motion and     \(b,\sigma\) are adapted with suitable integrability, then     \[     X_t=X_0+\int_0^tb_s\,\mathrm{d} s     +\int_0^t\sigma_s\,\mathrm{d}B_s     \]     is a continuous semimartingale.
- If \(N_t\) is a Poisson process of rate \(\lambda\), then     \[     N_t=(N_t-\lambda t)+\lambda t     \]     is its martingale-plus-compensator decomposition.
- Every adapted finite-variation process is a semimartingale with zero local-martingale part.
\end{example}

\begin{proposition}\label{proposition-canonical-examples}
If
\(X=M+A\) is a cadlag semimartingale, then
\[
[X]_t=[M]^c_t+\sum_{0<s\le t}(\Delta X_s)^2,
\]
where \([M]^c\) is the continuous part of the local-martingale quadratic variation.
\end{proposition}

\begin{proof}
Work on a fixed finite horizon. We use the càdlàg martingale bracket construction from Protter, Chapter II: squared partition sums of a local martingale converge in probability to \([M]\) and \(\Delta[M]=(\Delta M)^2\). The continuous case was proved in Chapter 46. We now account for every finite-variation term.

Write \(A\) as its continuous remainder plus its jump sum, which is absolutely convergent since \(\sum|\Delta A|\le\operatorname{Var}(A)\). The continuous remainder has vanishing squared sums, so its cross sums vanish by Cauchy–Schwarz and tightness of the martingale squared sums. For finitely many retained jumps, sufficiently fine partitions separate them. The increment of \(M\) across the cell containing each jump converges to its jump by existence of left limits and right continuity, with cells open on the left. Thus cross sums converge to the finite sum of jump products. The omitted cross terms are bounded by \(2\sup|M|\) times the omitted absolute jump sum, vanishing pathwise as more jumps are kept. Chapter 46 likewise gives \([A]_t=\sum_{s\le t}(\Delta A_s)^2\). Expanding the square now combines \((\Delta M)^2+2\Delta M\Delta A+(\Delta A)^2\) at each jump, giving the claim.
\end{proof}

### Stability properties

\begin{theorem}\label{theorem-stability-properties}
The class of semimartingales is closed under:

- addition and scalar multiplication;
- stopping at stopping times;
- equivalent changes of probability measure;
- stochastic integration by integrable predictable integrands;
- \(C^2\) transformations, through Ito's formula.
\end{theorem}

\begin{proof}
The first two claims follow by applying the operation separately to the local-martingale and finite-variation parts. For equivalent laws, convergence in probability of elementary integrals is preserved because events whose probabilities tend to zero under one law have vanishing probabilities under the other by absolute continuity of the integral of its density. Apply the good-integrator characterization below. Integration maps \(M+A\) to
\(H\mathbin{\cdot}M+H\mathbin{\cdot}A\), again a local martingale plus finite variation. Ito's formula explicitly decomposes \(f(X)\) into stochastic-integral, finite-variation, and jump-correction terms.
\end{proof}

### Good integrators

\begin{definition}\label{definition-good-integrators}
For bounded predictable simple
\[
H_t=\sum_{k=0}^{m-1}H_k1_{(t_k,t_{k+1}]}(t),
\qquad H_k\in\mathcal F_{t_k},
\]
define
\[
(H\mathbin{\cdot}X)_T
=\sum_kH_k(X_{t_{k+1}}-X_{t_k}).
\]
A cadlag adapted \(X\) is a good integrator if
\(H^n\mathbin{\cdot}X\to0\) in probability whenever
\(\|H^n\|_\infty\to0\).
\end{definition}

\begin{theorem}[Bichteler-Dellacherie]\label{theorem-bichteler-dellacherie}
A cadlag adapted process is a good integrator if and only if it is a semimartingale.
\end{theorem}
{: data-result-status="external"}

\begin{proof}[The general theorem and proof for a locally square-integrable martingale part.]
The general characterization, including the construction of a decomposition from continuity on elementary integrands, is the Bichteler–Dellacherie theorem (Protter, *Stochastic Integration and Differential Equations*, 2nd ed., Chapter III, Theorem 43). We use that external result for the converse and the general jump case. Its input is a càdlàg adapted process with the usual filtration conditions, and continuity at zero in probability for bounded elementary predictable integrands tending uniformly to zero on each finite horizon. These are exactly the hypotheses of the good-integrator direction here.

For the forward implication with locally square-integrable martingale part, fix a horizon \(T\). The finite-variation integral is bounded by \(\|H^n\|_\infty\operatorname{Var}_T(A)\), tending to zero almost surely. Stop \(M\) at a localizing time \(\tau\) making it square integrable. Orthogonality of the stopped increments gives
\[
E|(H^n\cdot M^\tau)_T|^2\le\|H^n\|_\infty^2 E|M^\tau_T-M_0|^2\to0.
\]
The unstopped integral differs only if \(\tau<T\). Taking the index limit first, then increasing the localizing times, proves convergence in probability. Localization to square integrability is automatic for a continuous local martingale starting at zero, but cannot simply be assumed for arbitrary unbounded jumps.
\end{proof}

### Processes outside the class

\begin{remark}\label{remark-processes-outside-the-class}
Fractional Brownian motion with Hurst parameter \(H\ne1/2\) is generally not a semimartingale. For \(H>1/2\), paths are regular enough for Young or rough-path integration but do not have martingale quadratic variation; for \(H<1/2\), rougher integration theories are needed. The integrator determines the calculus.
\end{remark}

\begin{workedexample}[A jump counted twice]\label{application-47}
For a Poisson process \(N\), put \(M=N-\lambda t\), \(A=N\). Then \(X=M+A=2N-\lambda t\) jumps by two and \([X]_t=4N_t\). Adding the two brackets alone gives \(2N_t\). The remaining \(2N_t\) comes from twice the cross variation.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-47}
Why does the representation of \(X\) above differ from its canonical decomposition?

\begin{hint}
Compensate the second copy of the count.
\end{hint}

\begin{solution}
The process \(N\) has unpredictable jump times. Writing \(X=2(N-\lambda t)+\lambda t\) gives a martingale plus a continuous deterministic, hence predictable, finite-variation term. The earlier decomposition required only adapted finite variation.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 3.
- Protter, Stochastic Integration and Differential Equations, 2nd ed., Chapter II, for semimartingale calculus.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
