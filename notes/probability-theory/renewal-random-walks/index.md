---
layout: note-detail
breadcrumb_child_label_en: "35. Renewal theory and basic random walks"
breadcrumb_child_label_fr: "35. Renouvellement et marches aléatoires"
breadcrumb_child_label_zh: "35. 更新理论与基本随机游走"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/ergodic-theorems/"
note_next_url: "/notes/probability-theory/gaussian-vectors-processes/"
note_kind: chapter
note_chapter: 35
---
{% capture lesson %}

**Learning goal.** Relate counts to waiting times and distinguish arithmetic from nonarithmetic renewal limits.
{: .note-learning-goal}

Random walks accumulate i.i.d. spatial increments; renewal processes invert partial sums of positive waiting times. The same regenerative structure yields laws of large numbers, renewal equations, occupation formulas, and limiting age distributions. These ideas reappear whenever a stochastic process restarts at random cycle boundaries.

### Random walks and passage times

\begin{definition}\label{definition-random-walks-and-passage-times}
For i.i.d. increments
\(\xi_1,\xi_2,\ldots\),
\[
S_0=0,\qquad S_n=\sum_{k=1}^n\xi_k
\]
is a random walk. For \(a\in\mathbb R\), its first passage time is
\[
\tau_a=\inf\{n\ge0:S_n\ge a\}.
\]
\end{definition}

\begin{proposition}[drift classification]\label{proposition-drift-classification}
If
\(\mathbb E|\xi_1|<\infty\) and
\(m=\mathbb E\xi_1\ne0\), then
\[
\frac{S_n}{n}\to m\quad\text{almost surely}.
\]
Hence \(S_n\to+\infty\) when \(m>0\) and
\(S_n\to-\infty\) when \(m<0\); every bounded set is then visited only finitely often.
\end{proposition}

\begin{proof}
The increments are independent, identically distributed and integrable, so their sample averages \(S_n/n\) converge almost surely to \(m\) by the strong law. On this event, eventually \(|S_n/n-m|<|m|/2\). For positive \(m\) this implies \(S_n>nm/2\to+\infty\). For negative \(m\) it gives \(S_n<nm/2\to-\infty\). In either case the walk eventually stays outside every fixed bounded interval.
\end{proof}

\begin{theorem}[simple symmetric walk]\label{theorem-simple-symmetric-walk}
The simple symmetric random walk is recurrent on
\(\mathbb Z\). In contrast, the simple symmetric walk on
\(\mathbb Z^d\) is transient for \(d\ge3\).
\end{theorem}

\begin{proof}
In one dimension odd returns are impossible and \(P(S_{2n}=0)=4^{-n}\binom{2n}n\sim1/\sqrt{\pi n}\) by Stirling. The expected visit count diverges, proving recurrence by Chapter 33.

In \(d\) dimensions the one-step transform is \(q(t)=d^{-1}\sum_j\cos t_j\). Integrating each integer exponential on \([-\pi,\pi]^d\) kills every nonzero frequency, so \(P(S_{2n}=0)=(2\pi)^{-d}\int q(t)^{2n}\,\mathrm{d}t\). On the torus \(|q|=1\) only when all coordinates equal zero or all equal \(\pi\) modulo \(2\pi\). Taylor expansion at each point bounds \(|q|\le1-c\|u\|^2\) in local coordinates \(u\). The remaining compact region has modulus at most \(r<1\). Each neighborhood contributes at most \(\int_{\mathbb R^d}e^{-2nc\|u\|^2}\,\mathrm{d}u=O(n^{-d/2})\) by rescaling. The remainder is \(O(r^{2n})\). For \(d\ge3\) the sum is finite, giving transience. In dimension two a ball of radius \(n^{-1/2}\) at zero has area of order \(1/n\) and \(q^{2n}\ge(1-C/n)^{2n}\) there for large \(n\), giving recurrence as well.
\end{proof}

### Renewal processes

\begin{definition}\label{definition-renewal-processes}
Let
\(Y_1,Y_2,\ldots\) be i.i.d. positive waiting times with distribution \(F\). Define renewal epochs and the counting process by
\[
T_0=0,\qquad T_n=\sum_{k=1}^nY_k,
\qquad
N(t)=\max\{n:T_n\le t\}.
\]
The renewal function and renewal measure are
\[
m(t)=\mathbb EN(t),\qquad
U(B)=\sum_{n=0}^{\infty}P(T_n\in B).
\]
\end{definition}

\begin{theorem}[renewal strong law]\label{theorem-renewal-strong-law}
If
\(0<\mu=\mathbb EY_1<\infty\), then
\[
\frac{N(t)}t\to\frac1\mu
\qquad\text{almost surely}.
\]
\end{theorem}

\begin{proof}
Since \(Y_k>0\),
\(N(t)\to\infty\) almost surely. The inverse inequalities
\[
T_{N(t)}\le t<T_{N(t)+1}
\]
imply
\[
\frac{T_{N(t)}}{N(t)}
\le\frac t{N(t)}
<
\frac{T_{N(t)+1}}{N(t)+1}
\frac{N(t)+1}{N(t)}.
\]
The strong law gives both random-subsequence ratios of \(T_n/n\) converging to \(\mu\), while
\((N(t)+1)/N(t)\to1\). Squeezing gives \(t/N(t)\to\mu\).
\end{proof}

\begin{theorem}[elementary renewal theorem]\label{theorem-elementary-renewal-theorem}
Under the same assumptions,
\[
\frac{m(t)}t=\frac{\mathbb EN(t)}t\longrightarrow\frac1\mu.
\]
\end{theorem}

\begin{proof}
For nonnegative waiting times and \(J=N(t)+1\), the event \(J\ge k\) is determined by the first \(k-1\) times. Independence and Tonelli give \(ET_J=\sum_k EY_k P(J\ge k)=\mu EJ\), even before finiteness is known. Since \(T_J>t\), \(EN(t)\ge t/\mu-1\).

Replace each waiting time by \(Y_k\wedge K\) with mean \(\mu_K>0\). This increases the count to \(N_K(t)\), and the first overshoot now ends by \(t+K\). The same identity gives \(\mu_K E[N_K(t)+1]\le t+K\). Thus the limsup after division by \(t\) is at most \(1/\mu_K\). Let \(K\uparrow\infty\) and use monotone convergence, then combine with the lower bound.
\end{proof}

### The renewal equation

\begin{theorem}\label{theorem-the-renewal-equation}
The renewal function satisfies
\[
m(t)=F(t)+\int_{[0,t]}m(t-x)F(\mathrm{d} x).
\]
More generally, the solution of
\[
z(t)=g(t)+\int_{[0,t]}z(t-x)F(\mathrm{d} x)
\]
is
\[
z(t)=\int_{[0,t]}g(t-x)U(\mathrm{d} x)
=\sum_{n=0}^{\infty}\int_{[0,t]}g(t-x)F^{*n}(\mathrm{d} x),
\]
for locally bounded measurable \(g\), with uniqueness among locally bounded solutions.
\end{theorem}

\begin{proof}
Since
\[
m(t)=\sum_{n=1}^{\infty}P(T_n\le t)
=\sum_{n=1}^{\infty}F^{*n}(t),
\]
separate the \(n=1\) term and use
\(F^{*(n+1)}=F^{*n}*F\) to obtain the equation. After \(n\) substitutions the remainder is \(E[1_{\{T_n\le t\}}z(t-T_n)]\), bounded by \(\sup_{[0,t]}|z|P(T_n\le t)\to0\) since \(T_n\to\infty\). The series of absolute values is bounded locally by \(\sup_{[0,t]}|g|U([0,t])<\infty\). Thus substitution and summation are valid in the reverse direction too, giving existence and uniqueness.
\end{proof}

### The key renewal theorem

\begin{theorem}\label{theorem-the-key-renewal-theorem}
Suppose \(F\) is nonarithmetic,
\(\mu<\infty\), and \(g\) is directly Riemann integrable on
\([0,\infty)\). Then
\[
\int_{[0,t]}g(t-x)U(\mathrm{d} x)
\longrightarrow
\frac1\mu\int_0^\infty g(x)\,\mathrm{d} x.
\]
\end{theorem}

\begin{proof}
Use Blackwell's renewal theorem (Feller, Vol. II, Chapter XI) as the interval input. For positive i.i.d. nonarithmetic waiting times of finite mean, the assumptions here, \(U((x,x+h])\to h/\mu\) for each \(h>0\). This deeper interval limit is taken as a prerequisite. Its values are bounded uniformly in \(x\): the limit handles large \(x\), local finiteness follows from the truncated waiting-time estimate above, and \(U\) vanishes on negative times.

Partition ages into \([kh,(k+1)h)\). Each such bin contributes mass \(U((t-(k+1)h,t-kh])\), tending to \(h/\mu\). For a nonnegative directly Riemann integrable function, sandwich the integral by the sums weighted by bin infima and suprema. At each sufficiently small fixed \(h\), the suprema are summable, so the uniform interval bound permits dominated convergence for both sums. The liminf and limsup are therefore between the lower and upper Darboux integrals divided by \(\mu\). Sending the mesh to zero makes these agree by direct Riemann integrability. Apply separately to positive and negative parts for a signed function.
\end{proof}

### Age, residual life, and length bias

\begin{definition}\label{definition-age-residual-life-and-length-bias}
At time \(t\), define the age and residual life
\[
A(t)=t-T_{N(t)},\qquad
R(t)=T_{N(t)+1}-t.
\]
\end{definition}

\begin{corollary}[equilibrium excess life]\label{corollary-equilibrium-excess-life}
If \(F\) is nonarithmetic and \(\mu<\infty\), then
\[
P(R(t)>x)\longrightarrow
\frac1\mu\int_x^\infty P(Y_1>u)\,\mathrm{d} u.
\]
If \(\mathbb EY_1^2<\infty\), the limiting mean residual life is
\[
\frac{\mathbb EY_1^2}{2\mathbb EY_1}.
\]
\end{corollary}

\begin{proof}
A renewal at time \(s\le t\) contributes to
\(\{R(t)>x\}\) exactly when its following waiting time exceeds
\(t+x-s\). Thus
\[
P(R(t)>x)
=\int_{[0,t]}\overline F(t+x-s)U(\mathrm{d} s).
\]
Apply the key renewal theorem to
\(g(u)=\overline F(u+x)\). Integrating the limiting tail over \(x\) and using Tonelli gives
\[
\int_0^\infty
\frac1\mu\int_x^\infty\overline F(u)\,\mathrm{d} u\,\mathrm{d} x
=
\frac1\mu\int_0^\infty u\overline F(u)\,\mathrm{d} u
=
\frac{\mathbb EY_1^2}{2\mu}.
\]
\end{proof}

To obtain convergence of the means themselves, integrate the finite-time tail identity first. Tonelli gives the renewal integral with \(g(u)=\int_u^\infty\overline F(v)\,\mathrm{d}v\). This function is nonnegative, decreasing and integrable when \(EY_1^2<\infty\), since its integral is \(EY_1^2/2\). Its upper and lower mesh sums differ by the mesh times \(g(0)\), so the key renewal theorem applies.

The larger second moment in the numerator is the inspection paradox: observing at a typical time preferentially selects long renewal intervals.

### Renewal rewards

\begin{theorem}[renewal-reward law]\label{theorem-renewal-reward-law}
Let
\((Y_k,R_k)\) be i.i.d. cycle lengths and rewards with
\(Y_k>0\),
\(\mathbb EY_1=\mu<\infty\), and
\(\mathbb E|R_1|<\infty\). Then
\[
\frac1t\sum_{k=1}^{N(t)}R_k
\longrightarrow
\frac{\mathbb ER_1}{\mathbb EY_1}
\qquad\text{almost surely}.
\]
\end{theorem}

\begin{proof}
Factor the ratio:
\[
\frac1t\sum_{k=1}^{N(t)}R_k
=
\left(\frac1{N(t)}\sum_{k=1}^{N(t)}R_k\right)
\frac{N(t)}t.
\]
The strong law along the random subsequence gives the first factor converging to
\(\mathbb ER_1\); the renewal strong law gives the second converging to
\(1/\mu\).
\end{proof}

Regenerative Markov chains, queueing systems, reliability models, and occupation-time calculations all reduce long-run averages to this expected reward per expected cycle length.

\begin{workedexample}[A periodic renewal schedule]\label{application-35}
For deterministic waits of length two, \(N(t)=\lfloor t/2\rfloor\), so \(N(t)/t\to1/2\). Yet the renewal mass of \((t,t+1]\) alternates between zero and one at integer times. Nonarithmeticity matters for the interval limit.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-35}
For exponential waiting times of mean two, find \(U([0,t])\) and \(U((t,t+1])\) for \(t\ge0\).

\begin{hint}
Remember the initial renewal at zero.
\end{hint}

\begin{solution}
The exponential arrival construction gives a Poisson process of rate \(1/2\), hence \(EN(t)=t/2\). Including time zero gives \(U([0,t])=1+t/2\). Subtracting consecutive values gives \(1/2\) for every such interval.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 2.
- Feller, An Introduction to Probability Theory and Its Applications, Vol. II, Chapter XI, for renewal theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
