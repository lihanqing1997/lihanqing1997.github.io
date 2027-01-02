---
layout: note-detail
breadcrumb_child_label_en: "23. Splitting methods and ADMM"
breadcrumb_child_label_fr: "23. Méthodes de décomposition et ADMM"
breadcrumb_child_label_zh: "23. 分裂方法与 ADMM"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/proximal-gradient-methods/"
note_next_url: "/notes/optimization/sparse-optimization-coordinate-proximal-methods/"
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

**Learning goal.** Track a scaled ADMM update.
{: .note-learning-goal}

Splitting introduces auxiliary variables so that incompatible structures
become separate subproblems. ADMM combines augmented-Lagrangian stabilization
with alternating minimization and a dual update.

### The augmented Lagrangian

Consider the convex problem
\[
\min_{x,z}\ f(x)+g(z)
\quad\text{subject to}\quad Ax+Bz=c.
\]
For penalty \(\rho>0\), the augmented Lagrangian is
\[
\mathcal L_\rho(x,z,y)
=f(x)+g(z)+y^\top(Ax+Bz-c)
+\frac\rho2\|Ax+Bz-c\|^2.
\]
The quadratic term changes the algorithm but not the feasible primal
solutions or KKT equations.

\begin{definition}\label{definition-the-augmented-lagrangian}
With scaled dual
variable \(u=y/\rho\), ADMM performs
\[
\begin{aligned}
x^{k+1}&\in\operatorname*{arg\,min}_x
\left\{f(x)+\frac\rho2
\|Ax+Bz^k-c+u^k\|^2\right\},\\
z^{k+1}&\in\operatorname*{arg\,min}_z
\left\{g(z)+\frac\rho2
\|Ax^{k+1}+Bz-c+u^k\|^2\right\},\\
u^{k+1}&=u^k+Ax^{k+1}+Bz^{k+1}-c.
\end{aligned}
\]
\end{definition}

The primal residual
\(r^{k+1}=Ax^{k+1}+Bz^{k+1}-c\) measures infeasibility. The dual residual
\(s^{k+1}=\rho A^\top B(z^{k+1}-z^k)\) measures change in the stationarity
condition induced by the second block.

### KKT residuals from the subproblems

\begin{proposition}[Approximate stationarity]\label{proposition-approximate-stationarity}
Let
\(y^{k+1}=\rho u^{k+1}\). The ADMM optimality equations imply
\[
\begin{aligned}
0&\in\partial g(z^{k+1})+B^\top y^{k+1},\\
0&\in\partial f(x^{k+1})+A^\top y^{k+1}+s^{k+1}.
\end{aligned}
\]
Hence \(r^{k+1}\to0\) and \(s^{k+1}\to0\) imply the KKT equations
asymptotically.
\end{proposition}

\begin{proof}
The \(z\)-subproblem
condition is
\[
0\in\partial g(z^{k+1})
+\rho B^\top(Ax^{k+1}+Bz^{k+1}-c+u^k).
\]
Since \(u^{k+1}=u^k+r^{k+1}\), this is the first inclusion. The
\(x\)-condition uses \(z^k\); add and subtract \(Bz^{k+1}\), then use the
dual update to obtain the second inclusion and the stated \(s^{k+1}\).
\end{proof}

### Convex convergence

\begin{theorem}[ADMM convergence]\label{theorem-admm-convergence}
Suppose \(f\)
and \(g\) are proper, closed, and convex; each ADMM subproblem has a
solution; and the unaugmented Lagrangian has a saddle point
\((x^\star,z^\star,y^\star)\). Then
\[
r^k\to0,\qquad s^k\to0,\qquad
f(x^k)+g(z^k)\to f(x^\star)+g(z^\star).
\]
The dual sequence converges to a dual solution. If \(A\) and \(B\) each have full column rank, the primal variables also converge.
\end{theorem}

\begin{proof}
Take \(\rho>0\). Suppress superscript \(k+1\) on the new variables and put \(d=B(z-z^k)\), \(w=B(z-z^\star)\), \(r=Ax+Bz-c\). The two subgradients are \(-A^\top(y-\rho d)\) and \(-B^\top y\). Compare to the saddle subgradients using monotonicity and \(A(x-x^\star)=r-w\). Adding gives
\[
\langle y-y^\star,r\rangle+\rho\langle d,w\rangle\le\rho\langle d,r\rangle\le0 .
\]
The last sign follows by comparing the consecutive \(g\) subgradients and using \(y-y^k=\rho r\) for \(k\ge1\). Expand the squared norms with \(y^k=y-\rho r\) and \(B(z^k-z^\star)=w-d\). For \(V_k=\|y^k-y^\star\|^2/\rho+\rho\|B(z^k-z^\star)\|^2\) this yields
\[
V_k-V_{k+1}\ge\rho(\|r\|^2+\|d\|^2).
\]
Thus both residuals tend to zero and \(y,Bz,Ax\) stay bounded. The saddle inequality bounds the objective gap below by \(-\langle y^\star,r\rangle\). The new subgradients bound it above by \(-\langle y,r\rangle+\rho\langle d,r-w\rangle\). Both vanish.

To justify dual convergence take any cluster point \(\bar y\) of \(y\) and pass to a further subsequence with \(Ax,Bz\) convergent. The dual minimization objective is \(F(u)+G(u)+c^\top u\) with \(F(u)=f^*(-A^\top u)\) and \(G(u)=g^*(-B^\top u)\). By conjugate equality \(-Ax\in\partial F(y-\rho d)\) and \(-Bz\in\partial G(y)\). Closedness of these subgradient graphs puts their limits in the two subdifferentials at \(\bar y\). Their sum plus \(c\) is zero, so \(\bar y\) is dual optimal. Pair it with the original primal optimum, which again gives a saddle point by equality of values.

Along the same subsequence monotonicity of the two \(g\) subgradients at different iterates gives no need to identify \(z\) itself. In fact, with \(b=\lim Bz\) on this subsequence, \(-b\in\partial G(\bar y)\) and \(b-c\in\partial F(\bar y)\). Comparing the current subgradients of \(F,G\) with these two limiting ones gives exactly the displayed descent inequality with \(y^\star=\bar y\) and \(Bz^\star=b\). The resulting nonnegative energy tends to zero along the subsequence, so it tends to zero everywhere. Consequently \(y,Bz\) converge and \(Ax=c-Bz+r\) converges. Full column ranks give continuous left inverses and convergence of \(x,z\) themselves.
\end{proof}

### Consensus splitting

\begin{example}\label{example-consensus-splitting}
To minimize
\(\sum_{j=1}^Mf_j(x)+g(x)\), introduce local copies \(x_j\) and a consensus
variable \(z\), with \(x_j=z\). The \(x_j\)-updates are independent:
\[
x_j^{k+1}
=\operatorname{prox}_{f_j/\rho}(z^k-u_j^k).
\]
The \(z\)-update combines the local proposals through the proximal map of
\(g\), followed by dual consensus updates. This is useful when data,
likelihood terms, or model components are distributed.
\end{example}

The penalty \(\rho\) changes numerical conditioning but not the target.
Residual balancing adapts \(\rho\) when primal feasibility and dual
stationarity progress at very different rates.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For constraint \(x=z\), the scaled dual update adds \(x-z\). Starting at 0.2 with \(x=2,z=1.5\) gives 0.7.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if the next residual is \(-0.7\)?

\begin{hint}
Accumulate the signed residual.
\end{hint}

\begin{solution}
The next value is zero. The two nonzero residuals and initial value cancel, so a zero multiplier need not mean current feasibility.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Parikh and Boyd, *Proximal Algorithms*, §§2–4 on proximal operators, splitting and optimization.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
