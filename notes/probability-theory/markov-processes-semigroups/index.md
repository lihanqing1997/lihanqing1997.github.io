---
layout: note-detail
breadcrumb_child_label_en: "32. Markov processes and semigroups"
breadcrumb_child_label_fr: "32. Processus de Markov et semi-groupes"
breadcrumb_child_label_zh: "32. 马尔可夫过程与半群"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/markov-chains-transition-kernels/"
note_next_url: "/notes/probability-theory/recurrence-transience-invariant-measures/"
note_kind: chapter
note_chapter: 32
---
{% capture lesson %}

**Learning goal.** Recover transition probabilities from a generator and verify a semigroup equation.
{: .note-learning-goal}

A time-homogeneous Markov process converts elapsed time into a semigroup of positive contraction operators. The infinitesimal generator contains its local drift and variation, while the semigroup contains its full transition law. This operator viewpoint connects stochastic processes with evolution equations, spectral theory, and numerical approximation.

### Transition functions and semigroups

\begin{definition}\label{definition-transition-functions-and-semigroups}
A transition function is a family of kernels \(p_t(x,\mathrm{d} y)\), \(t\ge0\), satisfying
\[
p_0(x,\cdot)=\delta_x,\qquad
p_{t+s}(x,A)=\int p_s(y,A)p_t(x,\mathrm{d} y).
\]
Its operators are
\[
P_tf(x)=\int f(y)p_t(x,\mathrm{d} y)=\mathbb E_xf(X_t).
\]
\end{definition}

\begin{theorem}[semigroup property]\label{theorem-semigroup-property}
For a time-homogeneous Markov process,
\[
P_0=I,\qquad P_{t+s}=P_tP_s.
\]
Each \(P_t\) is positive, preserves constants, and is a contraction on bounded functions:
\(\|P_tf\|_\infty\le\|f\|_\infty\).
\end{theorem}

\begin{proof}
The Markov property and tower rule give
\[
\begin{aligned}
P_{t+s}f(x)
&=\mathbb E_xf(X_{t+s})\\
&=\mathbb E_x[
\mathbb E(f(X_{t+s})\mid\mathcal F_t)]\\
&=\mathbb E_x[P_sf(X_t)]
=P_t(P_sf)(x).
\end{aligned}
\]
The remaining properties follow because \(P_t\) integrates against a probability kernel.
\end{proof}

\begin{definition}[Feller semigroup]\label{definition-feller-semigroup}
On a locally compact state space \(S\), a Markov semigroup is Feller if
\[
P_t:C_0(S)\to C_0(S)
\]
and
\[
\|P_tf-f\|_\infty\to0\qquad(t\downarrow0)
\]
for every \(f\in C_0(S)\). It is then a strongly continuous contraction semigroup on the Banach space \(C_0(S)\).
\end{definition}

### The infinitesimal generator

\begin{definition}\label{definition-the-infinitesimal-generator}
The generator \(A\) of a strongly continuous semigroup is the generally unbounded operator
\[
Af=\lim_{t\downarrow0}\frac{P_tf-f}{t},
\]
with domain
\[
D(A)=\left\{f:\text{the limit exists in the Banach-space norm}\right\}.
\]
\end{definition}

The domain is part of the operator. Writing a differential expression without specifying its domain does not fully specify a generator; boundary behavior can produce different Markov processes from the same formal differential operator.

\begin{theorem}[backward equation]\label{theorem-backward-equation}
If \(f\in D(A)\), then
\(P_tf\in D(A)\) and
\[
\frac{\mathrm{d}}{\mathrm{d}t}P_tf
=AP_tf=P_tAf.
\]
\end{theorem}

\begin{proof}
The semigroup identity gives
\[
\frac{P_{t+h}f-P_tf}{h}
=P_t\frac{P_hf-f}{h}\to P_tAf
\]
by boundedness of \(P_t\). Also
\[
\frac{P_h(P_tf)-P_tf}{h}
=P_t\frac{P_hf-f}{h}\to P_tAf,
\]
showing \(P_tf\in D(A)\) and
\(AP_tf=P_tAf\).
\end{proof}

### Dynkin's formula and the martingale problem

\begin{theorem}[Dynkin martingale]\label{theorem-dynkin-martingale}
For a Feller process with measurable paths and \(f\in D(A)\subset C_0(S)\),
\[
M_t^f
=
f(X_t)-f(X_0)-\int_0^tAf(X_s)\,\mathrm{d} s
\]
is a martingale.
\end{theorem}

\begin{proof}
Integrating the preceding backward equation in the uniform norm gives \(P_hf-f=\int_0^h P_vAf\,\mathrm{d}v\), since \(v\mapsto P_vAf\) is norm continuous. With \(h=t-s\), the Markov property gives
\[
E[f(X_t)-f(X_s)\mid\mathcal F_s]
=\int_0^{t-s}P_vAf(X_s)\,\mathrm{d}v
=E\left[\int_s^t Af(X_u)\,\mathrm{d}u\mid\mathcal F_s\right].
\]
For the last equality test on a past event and apply Fubini, legitimate since \(Af\) is bounded on a finite time interval. Thus every increment has conditional mean zero. The process is integrable by boundedness of \(f,Af\) and adapted for the usual progressively measurable version.
\end{proof}

\begin{definition}\label{definition-dynkin-s-formula-and-the-martingale-problem}
A law solves the martingale problem for \((A,\mathcal D)\) if \(M_t^f\) is a martingale for every \(f\in\mathcal D\). Existence and uniqueness of this problem can define a Markov process even when no explicit transition density is available.
\end{definition}

### Diffusion generators

\begin{proposition}\label{proposition-diffusion-generators}
For the diffusion
\[
\mathrm{d}X_t=b(X_t)\,\mathrm{d}t+\sigma(X_t)\,\mathrm{d}W_t
\]
in \(\mathbb R^d\), Ito's formula identifies the formal generator
\[
Af(x)
=
b(x)^\top\nabla f(x)
+\frac12\operatorname{tr}
\!\left(a(x)\nabla^2f(x)\right),
\qquad a(x)=\sigma(x)\sigma(x)^\top.
\]
\end{proposition}

\begin{proof}
Ito's formula gives
\[
f(X_t)-f(X_0)
=
\int_0^tAf(X_s)\,\mathrm{d} s
+\int_0^t\nabla f(X_s)^\top\sigma(X_s)\,\mathrm{d}W_s.
\]
The stochastic integral is a local martingale and, under boundedness or localization assumptions, a true martingale. Comparing with Dynkin's form identifies \(A\).
\end{proof}

\begin{example}[Brownian motion]\label{example-brownian-motion}
For
\(X_t=x+W_t\),
\[
Af=\frac12\Delta f,\qquad
P_tf(x)=\int_{\mathbb R^d}f(y)
\frac{e^{-\|y-x\|^2/(2t)}}{(2\pi t)^{d/2}}\,\mathrm{d} y.
\]
Hence \(u(t,x)=P_tf(x)\) solves the heat equation
\(\partial_tu=\frac12\Delta u\) with \(u(0,x)=f(x)\).
\end{example}

### Continuous-time Markov chains

\begin{proposition}\label{proposition-continuous-time-markov-chains}
On a countable state space, a conservative rate matrix \(Q=(q_{ij})\) satisfies
\(q_{ij}\ge0\) for \(i\ne j\) and
\(q_{ii}=-\sum_{j\ne i}q_{ij}\). Formally,
\[
Af(i)=\sum_jq_{ij}f(j).
\]
For a nonexplosive chain with uniformly bounded exit rates the transition matrix solves the Kolmogorov equations
\[
\frac{\mathrm{d}}{\mathrm{d}t}P_t=QP_t=P_tQ,
\qquad P_0=I,
\]
on the appropriate domain.
\end{proposition}

\begin{proof}
Take a positive upper bound \(\lambda\) on all exit rates. Then \(R=I+Q/\lambda\) has nonnegative entries and unit row sums. At the times of a rate-\(\lambda\) Poisson clock move according to \(R\), allowing self-transitions. At \(i\) the chance of no genuine move by time \(t\) is \(E[R_{ii}^{N_t}]=e^{q_{ii}t}\), and conditional on leaving, the destination has probabilities \(q_{ij}/(-q_{ii})\) when the rate is positive. This realizes the prescribed holding times and jumps. Conditioning on the clock gives
\[
P_t=e^{-\lambda t}\sum_{m\ge0}(\lambda t)^m R^m/m!.
\]
Since \(R\) is a contraction on bounded functions, the series and its derivative converge uniformly on compact time intervals. Differentiating gives \(\lambda(R-I)P_t\), also \(P_t\lambda(R-I)\) by commutation. At zero this identifies the generator. Unbounded rates need separate domain and convergence arguments.
\end{proof}

For finite matrices, \(P_t=e^{tQ}\). In infinite dimensions the generator is usually unbounded, and semigroup theory replaces the formal matrix exponential; this is one of the main interfaces with <a href="{{ '/notes/functional-analysis/semigroups-of-operators/' | relative_url }}">functional analysis</a>.

\begin{workedexample}[A symmetric switching chain]\label{application-32}
With two states and jump rate \(r\) in each direction, the chance \(p(t)\) of being back at the starting state satisfies \(p'=r(1-p)-rp\). Solving with \(p(0)=1\) gives \(p(t)=(1+e^{-2rt})/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-32}
What is the generator applied to the contrast \(f=(1,-1)\)? Find the entire time evolution.

\begin{hint}
Look for an eigenvector.
\end{hint}

\begin{solution}
The rows \((-r,r),(r,-r)\) give \(Qf=(-2r,2r)=-2rf\). Consequently \(Q^kf=(-2r)^kf\). Summing the matrix exponential gives \(P_tf=e^{-2rt}f\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 5.
- Ethier and Kurtz, Markov Processes: Characterization and Convergence, Chapter 1, for generators.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
