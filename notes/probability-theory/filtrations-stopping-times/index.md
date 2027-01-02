---
layout: note-detail
breadcrumb_child_label_en: "22. Filtrations, adapted processes, and stopping times"
breadcrumb_child_label_fr: "22. Filtrations, processus adaptés et temps d’arrêt"
breadcrumb_child_label_zh: "22. 滤过、适应过程与停时"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/stable-infinitely-divisible-laws/"
note_next_url: "/notes/probability-theory/discrete-time-martingales/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Determine whether a random time is observable using only present and past data.
{: .note-learning-goal}

A filtration specifies what is known at each time. Adaptedness prevents a process from using future information; predictability strengthens this to information available immediately before an increment; and a stopping time is a random decision time detectable without looking ahead. These distinctions are the measurable foundation of martingale and stochastic-integration theory.

### Information flows

\begin{definition}\label{definition-information-flows}
On
\((\Omega,\mathcal F,P)\), a filtration indexed by
\(T=\mathbb N_0\) or \(\mathbb R_+\) is a family
\((\mathcal F_t)_{t\in T}\) such that
\[
\mathcal F_s\subseteq\mathcal F_t\subseteq\mathcal F
\qquad(s\le t).
\]
A stochastic process \(X=(X_t)\) is adapted if \(X_t\) is
\(\mathcal F_t\)-measurable for each \(t\).
\end{definition}

\begin{definition}\label{definition-information-flows-2}
The natural filtration of a process \(X\) is
\[
\mathcal F_t^X=\sigma(X_s:0\le s\le t).
\]
It is the smallest filtration to which \(X\) is adapted. A filtration in continuous time satisfies the *usual conditions* if it is complete and right-continuous:
\[
\mathcal F_t=\mathcal F_{t+}:=\bigcap_{s>t}\mathcal F_s.
\]
\end{definition}

Completion places every subset of a null event in \(\mathcal F_0\). Right continuity rules out information appearing immediately after \(t\) but at no strictly positive delay. Both conditions remove avoidable technical pathologies in continuous-time stopping arguments.

\begin{definition}[discrete predictability]\label{definition-discrete-predictability}
A sequence \(H_n\), \(n\ge1\), is predictable if \(H_n\) is
\(\mathcal F_{n-1}\)-measurable. Thus the coefficient multiplying the increment from \(n-1\) to \(n\) must be chosen before that increment is observed.
\end{definition}

### Stopping times

\begin{definition}\label{definition-stopping-times}
A map
\(\tau:\Omega\to T\cup\{\infty\}\) is a stopping time if
\[
\{\tau\le t\}\in\mathcal F_t
\qquad\text{for every }t\in T.
\]
A random time need not be a stopping time. For example, the last time a random walk visits zero before a fixed horizon generally depends on future observations.
\end{definition}

\begin{proposition}[discrete criteria]\label{proposition-discrete-criteria}
For
\(T=\mathbb N_0\), the following are equivalent:
\[
\{\tau\le n\}\in\mathcal F_n,\qquad
\{\tau=n\}\in\mathcal F_n,\qquad
\{\tau>n\}\in\mathcal F_n
\]
for every \(n\).
\end{proposition}

\begin{proof}
Complements give the equivalence of the first and third conditions. Also
\[
\{\tau=n\}=\{\tau\le n\}\setminus\{\tau\le n-1\}\in\mathcal F_n.
\]
Conversely,
\(\{\tau\le n\}=\bigcup_{k=0}^n\{\tau=k\}\in\mathcal F_n\), since
\(\mathcal F_k\subseteq\mathcal F_n\).
\end{proof}

\begin{proposition}[closure operations]\label{proposition-closure-operations}
Finite minima and maxima of stopping times are stopping times. The countable supremum is always a stopping time. A countable infimum is a stopping time in discrete time, and also in continuous time if the filtration is right continuous.
\end{proposition}

\begin{proof}
The identities
\[
\{\sigma\wedge\tau\le t\}
=\{\sigma\le t\}\cup\{\tau\le t\},
\quad
\{\sigma\vee\tau\le t\}
=\{\sigma\le t\}\cap\{\tau\le t\}
\]
prove the finite claims. For a countable supremum the lower level event is \(\bigcap_n\{\tau_n\le t\}\), in \(\mathcal F_t\). In discrete time a finite infimum value is attained, giving \(\{\inf_n\tau_n\le t\}=\bigcup_n\{\tau_n\le t\}\). In continuous time the infimum need not be attained. Instead
\[
\{\inf_n\tau_n\le t\}=\bigcap_{m\ge1}\bigcup_n\{\tau_n<t+1/m\}.
\]
Each union is measurable at \(t+1/m\) by writing strict inequalities as countable unions over earlier rational times. The unions decrease in \(m\), so deleting a finite prefix leaves the intersection unchanged. It belongs to every \(\mathcal F_{t+1/m}\), hence to \(\mathcal F_t\) by right continuity.
\end{proof}

### Hitting and entrance times

\begin{theorem}\label{theorem-hitting-and-entrance-times}
Let \(X\) be an adapted continuous process with values in a metric space, and let \(F\) be closed. Then
\[
\tau_F=\inf\{t\ge0:X_t\in F\}
\]
is a stopping time. If the filtration is right continuous, \(G\) is open and \(X\) is adapted with right-continuous paths, then the entrance time
\(\tau_G=\inf\{t\ge0:X_t\in G\}\) is a stopping time.
\end{theorem}

\begin{proof}
For closed \(F\) and continuous paths,
\[
\{\tau_F\le t\}
=
\left\{\inf_{0\le s\le t}d(X_s,F)=0\right\}
=
\left\{\inf_{s\in\mathbb Q\cap[0,t]}d(X_s,F)=0\right\}.
\]
The final event belongs to \(\mathcal F_t\) because it is determined by countably many adapted coordinates. For open \(G\),
\[
\{\tau_G<t\}
=\bigcup_{s\in\mathbb Q\cap[0,t)}\{X_s\in G\}
\in\mathcal F_t,
\]
where right continuity ensures that an entrance before \(t\) is detected at a nearby rational time. Under a right-continuous filtration,
\(\{\tau_G\le t\}=\bigcap_m\{\tau_G<t+1/m\}\in\mathcal F_t\).
\end{proof}

\begin{example}\label{example-hitting-and-entrance-times}
For an adapted random walk
\(S_n\), the first passage time
\[
\tau_a=\inf\{n\ge0:S_n\ge a\}
\]
is a stopping time because
\(\{\tau_a\le n\}=\{\max_{k\le n}S_k\ge a\}\in\mathcal F_n\).
By contrast, \(\sup\{k\le n:S_k=0\}\) is usually not a stopping time: deciding that a visit is the last one requires observing the future through \(n\).
\end{example}

### Information at a stopping time

\begin{definition}\label{definition-information-at-a-stopping-time}
For a stopping time \(\tau\), define
\[
\mathcal F_\tau
=
\{A\in\mathcal F:
A\cap\{\tau\le t\}\in\mathcal F_t
\text{ for every }t\}.
\]
This is the sigma-field of events decidable by time \(\tau\).
\end{definition}

\begin{proposition}\label{proposition-information-at-a-stopping-time}
The class
\(\mathcal F_\tau\) is a sigma-field. If \(\sigma\le\tau\), then
\(\mathcal F_\sigma\subseteq\mathcal F_\tau\). In discrete time, an adapted process \(X_n\) satisfies
\(X_\tau1_{\{\tau<\infty\}}\in\mathcal F_\tau\).
\end{proposition}

\begin{proof}
Closure under complements follows from
\[
A^c\cap\{\tau\le t\}
=\{\tau\le t\}\setminus(A\cap\{\tau\le t\}),
\]
and countable unions commute with intersection by \(\{\tau\le t\}\). If
\(A\in\mathcal F_\sigma\) and \(\sigma\le\tau\), then
\[
A\cap\{\tau\le t\}
=(A\cap\{\sigma\le t\})\cap\{\tau\le t\}\in\mathcal F_t.
\]
Finally, for a Borel set \(B\),
\[
\{X_\tau\in B,\tau<\infty\}\cap\{\tau\le n\}
=\bigcup_{k=0}^n\{X_k\in B,\tau=k\}\in\mathcal F_n.
\]
\end{proof}

\begin{proposition}[stopped process]\label{proposition-stopped-process}
If \(X\) is adapted and \(\tau\) is a stopping time, then
\[
X_n^\tau:=X_{n\wedge\tau}
\]
is adapted in discrete time. The same holds in continuous time for an adapted process with right-continuous paths under the usual conditions.
\end{proposition}

\begin{proof}
At a fixed time \(t\), \(t\wedge\tau\) is \(\mathcal F_t\)-measurable since its lower level sets below \(t\) are stopping events and those at or above \(t\) are the whole space. In discrete time split over its finitely many values, using adaptedness at each. In continuous time round it up on dyadic grids and cap the rounding at \(t\). Each rounded time has finitely many values at most \(t\), with level events in \(\mathcal F_t\), so the same sum is measurable. Right continuity gives the stopped value as their limit.
\end{proof}

This measurable framework is what makes expressions such as
\(\mathbb E[M_\tau\mid\mathcal F_\sigma]\) meaningful. The next pages use it to formulate martingale transforms, maximal inequalities, and optional sampling without hidden anticipative assumptions.

\begin{workedexample}[The last head]\label{application-22}
For two independent fair tosses the last head time, set to zero if neither is heads, satisfies \(\{L\le1\}=\{\text{second toss is tails}\}\). This event has probability one half and is independent of the first toss, so it cannot be known at time one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-22}
For discrete stopping times \(S,T\), prove that \(\{S<T\}\) belongs to the stopped field at \(S\).

\begin{hint}
Intersect with \(\{S\le n\}\).
\end{hint}

\begin{solution}
The intersection is the finite union of \(\{S=k\}\cap\{T>k\}\) for \(0\le k\le n\). Each event belongs to \(\mathcal F_k\subseteq\mathcal F_n\). This verifies the definition for every \(n\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 4.
- Williams, Probability with Martingales, Chapter 10, for discrete stopping times.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
