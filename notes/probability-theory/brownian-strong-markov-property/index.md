---
layout: note-detail
breadcrumb_child_label_en: "40. Strong Markov property of Brownian motion"
breadcrumb_child_label_fr: "40. Propriété de Markov forte du mouvement brownien"
breadcrumb_child_label_zh: "40. 布朗运动的强马尔可夫性"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/reflection-principle-hitting-times/"
note_next_url: "/notes/probability-theory/brownian-martingales/"
note_kind: chapter
note_chapter: 40
---
{% capture lesson %}

**Learning goal.** Prove the Brownian restart identity by grid approximation and use it at hitting and possibly infinite exit times.
{: .note-learning-goal}

Independent increments give a restart property at deterministic times. The strong Markov theorem extends it to stopping times: after any observable random time, the translated future is fresh Brownian motion and carries no information from the stopped past.

### Brownian filtration

\begin{definition}\label{definition-brownian-filtration}
Let
\[
\mathcal F_t^0=\sigma(B_s:0\le s\le t).
\]
The usual Brownian filtration is the completion of the right-continuous augmentation
\[
\mathcal F_t=\bigcap_{u>t}
(\mathcal F_u^0\vee\mathcal N),
\]
where \(\mathcal N\) contains the \(P\)-null events.
\end{definition}

\begin{theorem}[strong Markov property]\label{theorem-strong-markov-property}
Let
\(\tau\) be an almost surely finite stopping time. Then
\[
W_t:=B_{\tau+t}-B_\tau,\qquad t\ge0,
\]
is Brownian motion independent of \(\mathcal F_\tau\). Equivalently, for every bounded measurable path functional \(F\) and bounded
\(\mathcal F_\tau\)-measurable \(Z\),
\[
\mathbb E\!\left[
ZF((B_{\tau+t}-B_\tau)_{t\ge0})\right]
=
\mathbb EZ\,\mathbb E F((B_t)_{t\ge0}).
\]
\end{theorem}

\begin{proof}
The strategy is to restart on a deterministic grid and then shrink its mesh. At deterministic \(t\), the independent-increment property extends to the usual filtration as follows. For \(u>t\), an event in \(\mathcal F_t\) belongs to the completed natural filtration at \(u\). Completion changes indicators only on null sets. Future increments from \(u\) are independent of this past by independent increments first on finite histories and then by the monotone class theorem. Send \(u\downarrow t\) in a bounded continuous function of finitely many increments by path continuity and dominated convergence. This gives the same factorization at \(t\).

First suppose
\(\tau\) takes values in a countable deterministic set
\(\{t_k\}\). For \(A\in\mathcal F_\tau\), the event
\(A\cap\{\tau=t_k\}\) belongs to \(\mathcal F_{t_k}\). For any bounded continuous cylinder functional
\[
F(x)=f(x(s_1),\ldots,x(s_m)),
\]
deterministic-time independent increments give
\[
\begin{aligned}
&\mathbb E[
1_{A\cap\{\tau=t_k\}}
F((B_{\tau+s}-B_\tau)_s)]\\
&\qquad=
P(A\cap\{\tau=t_k\})\,
\mathbb EF((B_s)_s).
\end{aligned}
\]
Sum over \(k\). A monotone-class argument extends the identity from cylinder functionals to bounded path-measurable \(F\).

For a general \(\tau\), define the dyadic approximations
\[
\tau_n=2^{-n}(\lfloor2^n\tau\rfloor+1).
\]
These upper grid endpoints decrease to \(\tau\), with errors at most \(2^{-n}\). At a grid point \(r\), \(\{\tau_n\le r\}=\{\tau<r\}\in\mathcal F_r\) by a countable union over earlier rational times. Between grid points use the previous grid point. Thus each is a stopping time. For \(A\in\mathcal F_\tau\), intersect \(A\cap\{\tau\le t\}\) with \(\{\tau_n\le t\}\) to get \(A\cap\{\tau_n\le t\}\in\mathcal F_t\), proving
\(\mathcal F_\tau\subseteq\mathcal F_{\tau_n}\). Brownian continuity gives, for each finite set of \(s\)'s,
\[
B_{\tau_n+s}-B_{\tau_n}
\to B_{\tau+s}-B_\tau
\quad\text{almost surely}.
\]
Apply dominated convergence to the countably valued identity for bounded continuous cylinder \(F\). This gives the factorization against every bounded \(Z\in\mathcal F_\tau\), hence independence and the Brownian finite-dimensional laws. Continuous paths are determined by rational-time evaluations, which generate the Borel sigma-field for uniform convergence on compact intervals because suprema over compact time intervals can be tested on dense countable sets. Thus the monotone class theorem extends the factorization to bounded measurable path functionals.
\end{proof}

### Semigroup form

\begin{corollary}\label{corollary-semigroup-form}
For every bounded measurable \(f\), \(t\ge0\), and a.s. finite stopping time \(\tau\),
\[
\mathbb E[f(B_{\tau+t})\mid\mathcal F_\tau]
=P_tf(B_\tau),
\]
where
\[
P_tf(x)=\int f(x+y)p_t(y)\,\mathrm{d} y.
\]
\end{corollary}

\begin{proof}
Conditional on
\(\mathcal F_\tau\),
\(B_{\tau+t}=B_\tau+W_t\), where \(W_t\sim N(0,t)\) is independent of that sigma-field. Integrating over \(W_t\) gives the heat semigroup.
\end{proof}

### Restarting at a barrier

\begin{proposition}\label{proposition-restarting-at-a-barrier}
For
\(T_a=\inf\{t:B_t=a\}\), on \(\{T_a<\infty\}\),
\[
(B_{T_a+t}-a)_{t\ge0}
\]
is standard Brownian motion independent of \(\mathcal F_{T_a}\).
\end{proposition}

\begin{proof}
For each \(t\ge0\), continuity and compactness give
\[
\{T_a\le t\}=\left\{\inf_{s\in([0,t]\cap\mathbb Q)\cup\{t\}} |B_s-a|=0\right\}.
\]
The countable infimum is measurable at time \(t\), so \(T_a\) is a stopping time. For \(a>0\), the preceding chapter's first-passage formula gives \(P(T_a\le t)=2[1-\Phi(a/\sqrt t)]\to1\), with \(\Phi\) the standard normal distribution function. For \(a<0\) apply this to \(-B\), and \(T_0=0\). Thus \(T_a\) is almost surely finite. The hitting set is closed, so \(B_{T_a}=a\) there. The strong Markov theorem above now gives the asserted law and independence.
\end{proof}

\begin{corollary}[recurrence on the line]\label{corollary-recurrence-on-the-line}
One-dimensional Brownian motion hits every fixed point almost surely and returns to every neighborhood infinitely often.
\end{corollary}

\begin{proof}
The reflection formula gives
\(P(T_a<\infty)=1\). After hitting \(a\), strong Markov restarts a Brownian motion at \(a\), which hits \(a\pm\varepsilon\) almost surely. Repeating at successive exit and return times constructs infinitely many visits to the neighborhood. A countable intersection over rational centers and radii gives simultaneous recurrence.
\end{proof}

### Exit-time decomposition

\begin{proposition}\label{proposition-exit-time-decomposition}
Let \(D\subset\mathbb R^d\) be open and
\(\tau_D=\inf\{t:B_t\notin D\}\). On
\(\{\tau_D<\infty\}\), conditional on the exit position \(B_{\tau_D}\), the future path has the law of Brownian motion started from that position and is otherwise independent of the pre-exit path.
\end{proposition}

\begin{proof}
The same grid proof works for vector Brownian motion by using bounded continuous functions of finitely many vectors. Exit from an open set is hitting its closed complement. Up to time \(t\), the minimum distance to that complement is the infimum over a countable dense set by continuity, and vanishes exactly when an exit has occurred (if the complement is empty, exit never occurs). Thus \(\tau_D\) is a stopping time.

Apply the theorem to \(\tau_D\wedge m\). For \(A\in\mathcal F_{\tau_D}\), the event \(A\cap\{\tau_D\le m\}\) belongs to the stopped sigma-field at this bounded time, by intersecting at times below and above \(m\). On this event both restart times agree. Hence the expectation of a bounded translated future functional times this event's indicator equals the event probability times its Brownian expectation. Dominated convergence as \(m\to\infty\) gives the same identity on finite exit. Adding back the observed exit position proves the conditional assertion.
\end{proof}

\begin{workedexample}[Restarting at a random height crossing]\label{barrier-return}
After hitting level 2, what is the chance of being above 3 four time units later? Conditional on the stopped past, the increment has law \(N(0,4)\). The threshold is one, or half a standard deviation. Thus the probability is \(1-\Phi(1/2)\), independent of the time it took to reach 2.
\end{workedexample}

This is the probabilistic basis of harmonic measure, domain decomposition, excursions, and regenerative arguments. It is stronger than merely conditioning on \(B_{\tau_D}\): the entire sigma-field accumulated before exit becomes irrelevant to the translated future.

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{restart-moment}
For a finite stopping time \(\tau\), compute the conditional second moment of \(B_{\tau+h}\) given \(\mathcal F_\tau\) for \(h>0\).

\begin{hint}
Expand around the observed position.
\end{hint}

\begin{solution}
Conditionally the position has the law of \(B_\tau+W_h\) with \(W_h\) centered of variance \(h\). The square has conditional expectation \(B_\tau^2+h\) because the cross term has conditional mean zero for each fixed starting position. This nonnegative conditional moment is valid even when its unconditional mean is infinite.
\end{solution}
\end{exercise}
\begin{exercise}\label{nonstop}
Why can we not restart at the last zero before time one, including time one in the search?

\begin{hint}
Compare what must happen immediately after that time with recurrence near time zero.
\end{hint}

\begin{solution}
The last zero \(L\) exists by continuity and \(L<1\) almost surely since \(P(B_1=0)=0\). A fresh Brownian motion takes both signs in every interval \((0,1/k)\) almost surely. Indeed the reflection formula gives \(P(\sup_{s\le1/k}B_s>0)=1\) by letting the positive threshold decrease to zero, and symmetry gives the negative side. Intersect over \(k\) and use continuity to obtain zeros arbitrarily near zero from the right. Restart at \(L\) would thus produce another zero before one, contradicting its definition. In particular \(L\) cannot be a stopping time for this filtration.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., §2.6, for the strong Markov property and reflection.
- [Reflection principle and hitting times](../reflection-principle-hitting-times/), for the first-passage distribution.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
