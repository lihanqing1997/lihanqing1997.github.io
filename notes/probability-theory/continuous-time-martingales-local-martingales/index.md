---
layout: note-detail
breadcrumb_child_label_en: "45. Continuous-time martingales and local martingales"
breadcrumb_child_label_fr: "45. Martingales en temps continu et martingales locales"
breadcrumb_child_label_zh: "45. 连续时间鞅与局部鞅"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/brownian-motion-pdes/"
note_next_url: "/notes/probability-theory/quadratic-variation-covariation/"
note_kind: chapter
note_chapter: 45
---
{% capture lesson %}

**Learning goal.** Construct a right-continuous martingale version and identify when localization preserves expectations.
{: .note-learning-goal}

Continuous-time martingale theory adds two issues absent from a finite discrete grid: one must choose path-regular versions, and many natural stochastic integrals are martingales only after stopping. Localization permits bounded arguments to be reused without pretending that local and true martingales have the same expectation behavior.

### Martingales and regular versions

\begin{definition}\label{definition-martingales-and-regular-versions}
An adapted process
\(M=(M_t)_{t\ge0}\) is a martingale if \(M_t\in L^1\) and
\[
\mathbb E[M_t\mid\mathcal F_s]=M_s
\qquad(0\le s\le t).
\]
Conditional inequalities define submartingales and supermartingales.
\end{definition}

\begin{theorem}[Doob regularization]\label{theorem-doob-regularization}
Under the usual conditions on the filtration, every martingale whose mean function
\(t\mapsto\mathbb EM_t\) is right-continuous has a cadlag modification. In particular, martingales are normally identified with their cadlag versions.
\end{theorem}

\begin{proof}
Fix a positive integer \(T\) and sample on nested dyadic grids through \(T\). The upcrossing counts increase under refinement. Chapter 24 bounds their expectations for each rational \(a<b\) by \(E(M_T-a)^+/(b-a)\). Monotone convergence gives finitely many crossings almost surely. The maximal inequality for \(|M|\) bounds the chance of any grid value exceeding \(K\) in absolute value by \(E|M_T|/K\), also on the union of the grids by continuity from below. Thus the dyadic values are bounded almost surely.

Intersect over integer horizons and rational intervals. A missing one-sided limit would give oscillations across a rational interval and arbitrarily many finite ordered upcrossings, contradicting the bound. Define the new value at each time by the dyadic right limit. It is right continuous with left limits: a sequence violating either property could be approximated point by point from the right by dyadic values on the same side, contradicting that one-sided dyadic limit. On the null exceptional set use the zero path, permissible by completeness.

For fixed \(t<T\) take dyadics \(q_j\downarrow t\) strictly from above. Each \(M_{q_j}=E[M_T\mid\mathcal F_{q_j}]\). These variables are uniformly integrable: truncate \(M_T\) at height \(K\), leaving uniformly bounded conditional means plus remainders of \(L^1\) norm at most \(E[|M_T|1_{\{|M_T|>K\}}]\). Hence their almost sure limit is also an \(L^1\) limit. Right continuity of the filtration makes it \(\mathcal F_t\)-measurable. Testing on each \(A\in\mathcal F_t\) and passing to the limit gives \(E[1_A M_t]\), so the new value equals \(M_t\) almost surely. This establishes modification and preserves the martingale identities.
\end{proof}

### Localization

\begin{definition}\label{definition-localization}
An adapted cadlag process \(M\) is a local martingale if there are stopping times
\(\tau_n\uparrow\infty\) almost surely such that
\[
M_t^{\tau_n}:=M_{t\wedge\tau_n}
\]
is a martingale for every \(n\). The sequence \((\tau_n)\) is a localizing sequence.
\end{definition}

\begin{proposition}\label{proposition-localization}
If \(M\) is a continuous local martingale, then
\[
\tau_n=\inf\{t\ge0:|M_t|\ge n\}\wedge n
\]
localizes \(M\) after intersecting with any original localizing sequence. The stopped processes are bounded by \(n+|M_0|\), hence by deterministic constants if \(M_0\) is bounded.
\end{proposition}

\begin{proof}
The hitting times are stopping times by continuity. If \(\sigma_n\) is an original localizing sequence, then
\(\rho_n=\sigma_n\wedge\tau_n\) still increases to infinity. A stopped martingale stopped again remains a martingale, and
\(|M_{t\wedge\rho_n}|\le n\) by continuity when \(|M_0|<n\). Otherwise the stop is zero and the absolute stopped value is \(|M_0|\).
\end{proof}

A local martingale identity may be used safely after first inserting
\(\tau_n\). Removing the stopping requires a separate convergence argument; this is exactly where strict local martingales arise.

### Nonnegative local martingales

\begin{theorem}\label{theorem-nonnegative-local-martingales}
Every nonnegative local martingale is a supermartingale. Hence
\[
\mathbb EM_t\le\mathbb EM_s
\qquad(s\le t).
\]
\end{theorem}

\begin{proof}
Let \(\tau_n\) localize \(M\). Conditional Fatou gives
\[
\mathbb E[M_t\mid\mathcal F_s]
=
\mathbb E[\liminf_nM_{t\wedge\tau_n}\mid\mathcal F_s]
\le\liminf_n
\mathbb E[M_{t\wedge\tau_n}\mid\mathcal F_s].
\]
Optional sampling for the stopped martingale gives the last conditional expectation as
\(M_{s\wedge\tau_n}\), whose limit is \(M_s\). Thus
\(\mathbb E[M_t\mid\mathcal F_s]\le M_s\).
\end{proof}

\begin{definition}\label{definition-nonnegative-local-martingales}
A local martingale that is not a martingale is a strict local martingale. For a nonnegative local martingale, strictness is visible through loss of mean:
\[
\mathbb EM_t<\mathbb EM_0
\]
at some time.
\end{definition}

\begin{example}[inverse Bessel process]\label{example-inverse-bessel-process}
Let \(R_t\) be a three-dimensional Bessel process started from \(r>0\). Ito's formula shows that
\[
M_t=\frac1{R_t}
\]
is a positive local martingale. Three-dimensional transience implies
\(R_t\to\infty\) in probability, and the transition density calculation gives
\(\mathbb E(1/R_t)<1/r\) for \(t>0\). Thus \(M\) is strict. The example warns that zero local drift does not alone preserve expectation.
\end{example}

### Class \(D\) and closed martingales

\begin{definition}\label{definition-class-d-and-closed-martingales}
An adapted process \(X\) is of class \(D\) on \([0,T]\) if
\[
\{X_\tau:\tau\le T\text{ is a stopping time}\}
\]
is uniformly integrable.
\end{definition}

\begin{theorem}\label{theorem-class-d-and-closed-martingales}
A cadlag local martingale of class \(D\) on \([0,T]\) is a uniformly integrable martingale there. Moreover, the following are equivalent for a cadlag martingale:

1. \(M\) is of class \(D\);
2. there is \(M_T\in L^1\) such that     \[     M_t=\mathbb E[M_T\mid\mathcal F_t],\qquad0\le t\le T.     \]
\end{theorem}

\begin{proof}
Let \(\tau_n\) localize \(M\). For \(s<t\le T\),
\[
\mathbb E[M_{t\wedge\tau_n}\mid\mathcal F_s]
=M_{s\wedge\tau_n}.
\]
Both stopped variables belong to the class-\(D\) family, so uniform integrability and almost-sure convergence give \(L^1\)-convergence as \(n\to\infty\). Passing to the limit proves the true martingale identity. Optional sampling then gives
\(M_t=\mathbb E[M_T\mid\mathcal F_t]\). Conversely, conditional expectations of one \(L^1\) variable over arbitrary stopping-time sigma-fields are uniformly integrable, so the representation implies class \(D\).
\end{proof}

\begin{proposition}[useful sufficient conditions]\label{proposition-useful-sufficient-conditions}
A local martingale \(M\) is a true martingale on \([0,T]\) if either:

- \(\sup_{t\le T}\mathbb E|M_t|^p<\infty\) for some \(p>1\); or
- \(M\) is square-integrable after localization and     \(\mathbb E\langle M\rangle_T<\infty\).
\end{proposition}

\begin{proof}
The first condition gives uniform integrability by the \(L^p\) criterion. Under the second, the martingale isometry gives
\[
\mathbb E|M_{t\wedge\tau_n}-M_0|^2
=\mathbb E\langle M\rangle_{t\wedge\tau_n}
\le\mathbb E\langle M\rangle_T,
\]
uniformly in \(n,t\). Thus the localized family is uniformly integrable, and the preceding theorem removes localization.
\end{proof}

\begin{workedexample}[Bounded localization]\label{application-45}
If a local martingale is bounded by a deterministic constant on \([0,T]\), its stopped values converge almost surely to the unstopped ones. Testing the stopped martingale identity against any past event and applying dominated convergence at both times gives the true martingale identity.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-45}
Two right-continuous modifications agree at each fixed time almost surely. Why do they agree at all times simultaneously?

\begin{hint}
Begin with rational times.
\end{hint}

\begin{solution}
Intersect the equality events over nonnegative rational times and the two right-continuity events. This still has probability one. On each such path take rational times decreasing to any chosen time. Both limits agree by right continuity, on the same event for all times.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 3.
- Revuz and Yor, Continuous Martingales and Brownian Motion, Chapter II, for localization.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
