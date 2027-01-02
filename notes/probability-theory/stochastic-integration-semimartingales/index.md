---
layout: note-detail
breadcrumb_child_label_en: "49. Stochastic integration with semimartingales"
breadcrumb_child_label_fr: "49. Intégration stochastique par rapport aux semimartingales"
breadcrumb_child_label_zh: "49. 关于半鞅的随机积分"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/stochastic-integration-brownian-motion/"
note_next_url: "/notes/probability-theory/ito-formula/"
note_kind: chapter
note_chapter: 49
---
{% capture lesson %}

**Learning goal.** Check stochastic and finite-variation integrability separately for a predictable position.
{: .note-learning-goal}

Semimartingale integration combines two constructions: martingale integration for unpredictable noise and pathwise Lebesgue-Stieltjes integration for finite-variation drift. The resulting integral preserves jumps, brackets, stopping, and iterated integration in exactly the forms needed for stochastic differential equations.

### Simple predictable integrands

\begin{definition}\label{definition-simple-predictable-integrands}
For
\[
H_t=H_01_{\{0\}}(t)+
\sum_{k=0}^{n-1}H_k1_{(t_k,t_{k+1}]}(t),
\qquad H_k\in\mathcal F_{t_k},
\]
and a cadlag adapted process \(X\), define
\[
(H\mathbin{\cdot}X)_t
=
\sum_{k=0}^{n-1}
H_k\{X_{t_{k+1}\wedge t}-X_{t_k\wedge t}\}.
\]
The left endpoint is essential: \(H_k\) is chosen before the increment occurs.
\end{definition}

### Integrability against the decomposition

\begin{theorem}\label{theorem-integrability-against-the-decomposition}
Let
\(X=X_0+M+A\) be a special semimartingale with locally square-integrable \(M\). The following is a sufficient criterion for predictable \(H\). Assume that for some stopping times \(\tau_n\uparrow\infty\), \(M^{\tau_n}\) is square integrable on finite horizons and for every \(t,n\) the following expression at \(t\wedge\tau_n\) has finite expectation:
\[
\int_0^tH_s^2\,\mathrm{d}\langle M^c\rangle_s
+\sum_{s\le t}H_s^2(\Delta M_s)^2<\infty
\quad\text{locally},
\]
and assume
\[
\int_0^t|H_s|\,\mathrm{d}\operatorname{Var}(A)_s<\infty
\quad\text{almost surely}.
\]
Then
\[
H\mathbin{\cdot}X
=
H\mathbin{\cdot}M+H\mathbin{\cdot}A,
\]
a semimartingale.
\end{theorem}

\begin{proof}
On a fixed stopped horizon the first expression equals \(\int H^2\,\mathrm{d}[M^\tau]\), since the jumps of the bracket are squared jumps. Its expectation defines the squared norm for the finite measure on predictable sets \(D\mapsto E\int1_D\,\mathrm{d}[M^\tau]\). Finiteness follows from square integrability of the stopped martingale.

For bounded elementary integrands, orthogonality removes cross terms. Conditional on the left endpoint, the expected squared increment equals the expected bracket increment by the martingale identities for \(M^\tau\) and its square minus bracket. Hence the expected squared terminal integral equals the displayed squared norm. The rectangle density proof of Chapter 48 applies to this finite measure as well, with no time-zero mass. Doob's inequality bounds expected squared supremum differences by four times the squared integrand distance. Completion gives a càdlàg martingale limit, using an almost surely uniformly convergent subsequence for its paths and \(L^2\) convergence at each time for conditional expectations. Stopping commutes with elementary integration and thus with these limits. The constructions agree on overlaps and patch into a local martingale.

The second condition defines a pathwise Lebesgue–Stieltjes integral of finite variation bounded by \(\int|H|\,\mathrm{d}\operatorname{Var}(A)\). Adding the two integrals agrees with elementary summation by linearity and gives the asserted semimartingale.
\end{proof}

### Jumps and brackets of integrals

\begin{proposition}\label{proposition-jumps-and-brackets-of-integrals}
If \(H\) is \(X\)-integrable, then
\[
\Delta(H\mathbin{\cdot}X)_t=H_t\Delta X_t.
\]
If \(M,N\) are local martingales, then
\[
[H\mathbin{\cdot}M,N]_t
=\int_0^tH_s\,\mathrm{d}[M,N]_s,
\]
and in particular
\[
[H\mathbin{\cdot}M]_t
=\int_0^tH_s^2\,\mathrm{d}[M]_s.
\]
\end{proposition}

\begin{proof}
For simple \(H\), a jump of the sum is exactly \(H_t\Delta X_t\). Partition products give
\[
\sum\Delta(H\mathbin{\cdot}M)\Delta N
=\sum H\,\Delta M\,\Delta N,
\]
which converges to the stated covariation integral. Approximation and localization extend both identities.
\end{proof}

### Associativity

\begin{theorem}\label{theorem-associativity}
If \(H\) is integrable with respect to \(X\), \(Y=H\mathbin{\cdot}X\), and \(K\) is integrable with respect to \(Y\), then \(KH\) is integrable with respect to \(X\) and
\[
K\mathbin{\cdot}Y=(KH)\mathbin{\cdot}X.
\]
\end{theorem}

\begin{proof}
For simple integrands, refine both time partitions. Each increment of \(Y\) is \(H\) times the corresponding increment of \(X\), so summation gives the identity exactly. For general integrands, choose simple predictable approximations. For the sufficient square-integrability setting above the bracket norm of the error of a \(K\)-approximation against \(H\cdot M\) equals the bracket norm of its product with \(H\) against \(M\), by the preceding bracket formula. The same equality holds in the absolute variation integral since \(\mathrm{d}\operatorname{Var}(H\cdot A)=|H|\mathrm{d}\operatorname{Var}(A)\). Thus both sides converge together after localization. For unrestricted semimartingale integrability use the associativity theorem in Protter, Chapter II, on the two predictable integrands successively integrable as assumed here. Mere convergence in probability at fixed times is insufficient.
\end{proof}

### Integration by parts and stochastic exponentials

\begin{theorem}\label{theorem-integration-by-parts-and-stochastic-exponentials}
For semimartingales \(X,Y\),
\[
X_tY_t-X_0Y_0
=
X_{-}\mathbin{\cdot}Y_t
+Y_{-}\mathbin{\cdot}X_t
+[X,Y]_t.
\]
If \(X\) is continuous, the unique solution of
\[
Z_t=1+\int_0^tZ_s\,\mathrm{d}X_s
\]
is the stochastic exponential
\[
\mathcal E(X)_t
=\exp\{X_t-X_0-\tfrac12[X]_t\}.
\]
\end{theorem}

\begin{proof}
The product formula was obtained from the exact increment identity. For the exponential, apply Ito's formula to
\(e^{X_t-X_0-[X]_t/2}\). The first derivative gives
\(Z_t\,\mathrm{d}X_t-\frac12Z_t\,\mathrm{d}[X]_t\), while the quadratic correction contributes
\(\frac12Z_t\,\mathrm{d}[X]_t\); they cancel, leaving
\(\mathrm{d}Z_t=Z_t\,\mathrm{d}X_t\). For uniqueness let \(Y\) solve the same equation. The reciprocal \(R=1/Z\) satisfies \(\mathrm{d}R=-R\,\mathrm{d}X+R\,\mathrm{d}[X]\) by Itô. In \(\mathrm{d}(YR)\) the two \(X\) terms cancel, and the covariation \(-YR\,\mathrm{d}[X]\) cancels the remaining term. Hence \(YR=1\), so \(Y=Z\).
\end{proof}

\begin{example}[compensated Poisson integral]\label{example-compensated-poisson-integral}
Let \(N_t\) be Poisson with rate \(\lambda\), and
\(\widetilde N_t=N_t-\lambda t\). For bounded predictable \(H\),
\[
\int_0^tH_s\,\mathrm{d}\widetilde N_s
=
\sum_{0<s\le t}H_s\Delta N_s
-\lambda\int_0^tH_s\,\mathrm{d} s
\]
is a local martingale with jumps \(H_s\) at arrival times and predictable bracket
\[
\left\langle H\mathbin{\cdot}\widetilde N\right\rangle_t
=\lambda\int_0^tH_s^2\,\mathrm{d} s.
\]
\end{example}

\begin{workedexample}[A position changed at a fixed time]\label{application-49}
Let \(X_t=B_t+2t\). Hold one unit through time one and three units thereafter up to time two. The terminal integral is \(B_1+3(B_2-B_1)+8\). Its mean is eight and variance \(1+9=10\) by independence.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-49}
If \(X\) also jumps by five at time one, how much does the integral change?

\begin{hint}
Check which interval includes the endpoint.
\end{hint}

\begin{solution}
The first position is held on \((0,1]\), so \(H_1=1\). The jump contribution is \(H_1\Delta X_1=5\). The later position multiplies only increments strictly after the jump.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 3.
- Protter, Stochastic Integration and Differential Equations, 2nd ed., Chapter II, for elementary predictable integrands.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
