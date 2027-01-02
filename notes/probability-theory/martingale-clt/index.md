---
layout: note-detail
breadcrumb_child_label_en: "28. Martingale CLT and applications"
breadcrumb_child_label_fr: "28. TCL pour martingales et applications"
breadcrumb_child_label_zh: "28. 鞅中心极限定理及应用"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/square-integrable-martingales-quadratic-variation/"
note_next_url: "/notes/probability-theory/kolmogorov-extension/"
note_kind: chapter
note_chapter: 28
---
{% capture lesson %}

**Learning goal.** Prove the martingale central limit theorem by predictable variance truncation and identify a mixed normal limit.
{: .note-learning-goal}

Martingale central limit theorems replace independence by conditional centering. Their variance is accumulated predictably, so they apply to serially dependent data, likelihood scores, adaptive designs, stochastic approximation, and conditionally heteroskedastic models.

### Martingale-difference arrays

\begin{definition}\label{definition-martingale-difference-arrays}
A martingale-difference array is a collection
\[
(X_{n,k},\mathcal F_{n,k}),
\qquad1\le k\le k_n,
\]
such that
\(\mathcal F_{n,k-1}\subseteq\mathcal F_{n,k}\),
\(X_{n,k}\in L^1(\mathcal F_{n,k})\), and
\[
\mathbb E[X_{n,k}\mid\mathcal F_{n,k-1}]=0.
\]
Its row sum and predictable variance are
\[
S_n=\sum_{k=1}^{k_n}X_{n,k},
\qquad
V_n=\sum_{k=1}^{k_n}
\mathbb E[X_{n,k}^2\mid\mathcal F_{n,k-1}].
\]
\end{definition}

### Conditional Lindeberg theorem

\begin{theorem}[martingale CLT]\label{theorem-martingale-clt}
Suppose
\(X_{n,k}\in L^2\) form a martingale-difference array. If
\[
V_n\to\sigma^2
\quad\text{in probability}
\]
for a constant \(\sigma^2\ge0\), and for every \(\varepsilon>0\),
\[
L_n(\varepsilon)
:=
\sum_{k=1}^{k_n}
\mathbb E[
X_{n,k}^2 1_{\{|X_{n,k}|>\varepsilon\}}
\mid\mathcal F_{n,k-1}]
\to0
\quad\text{in probability},
\]
then
\[
S_n\Rightarrow N(0,\sigma^2).
\]
\end{theorem}

\begin{proof}
Fix \(t\) and \(C>\sigma^2\). Within a row let \(v_k=E[X_k^2\mid\mathcal F_{k-1}]\). Keep \(X_k\) only when \(\sum_{j\le k}v_j\le C\), replacing it by zero otherwise. This is a predictable decision, preserving conditional centering. A change occurs with probability at most \(P(V_n>C)\to0\). Use \(X_k,v_k,S_k,V_k\) below for the retained differences, their conditional variances and the respective running sums.

For each \(\epsilon>0\), \(\max v_k\le\epsilon^2+L_n(\epsilon)\) by splitting at \(\epsilon\), so the maximum tends to zero in probability. Thus \(\sum v_k^2\le C\max v_k\to0\) also in mean by boundedness. Conditional Taylor expansion gives
\[
E[e^{itX_k}\mid\mathcal F_{k-1}]=1-t^2v_k/2+r_k,\quad
\sum_k|r_k|\le |t|^3\epsilon C/6+C_t L_n^{\rm kept}(\epsilon).
\]
Indeed the remainder is bounded by \(|tx|^3/6\) on small increments and by \(t^2x^2\) elsewhere. The retained tail sum is at most \(C\) and tends to zero in probability. Taking expectations first and then \(\epsilon\downarrow0\) gives \(E\sum|r_k|\to0\).

Define \(D_k=\exp(itS_k+t^2 V_k/2)\). Conditional expectation of its increment equals \(D_{k-1}[e^{u_k}(1-u_k+r_k)-1]\) with \(u_k=t^2v_k/2\) known at the previous time. Since \(0\le u_k\le t^2C/2\), Taylor's theorem bounds its absolute value by a fixed multiple of \(v_k^2+|r_k|\). Summing expectations gives \(ED_{\rm last}\to1\). Boundedness of \(D_k\) and convergence of \(e^{-t^2V_{\rm last}/2}\) in mean to \(e^{-t^2\sigma^2/2}\) give the required characteristic function limit. Removing the truncation changes the transform by at most twice the alteration probability. Apply Lévy continuity.
\end{proof}

\begin{corollary}[conditional Lyapunov condition]\label{corollary-conditional-lyapunov-condition}
If for some \(\delta>0\),
\[
\sum_{k=1}^{k_n}
\mathbb E[
|X_{n,k}|^{2+\delta}\mid\mathcal F_{n,k-1}]
\to0
\quad\text{in probability},
\]
then the conditional Lindeberg condition holds.
\end{corollary}

\begin{proof}
On
\(\{|X_{n,k}|>\varepsilon\}\),
\[
X_{n,k}^2
\le\varepsilon^{-\delta}|X_{n,k}|^{2+\delta}.
\]
Take conditional expectations and sum.
\end{proof}

### Self-normalization

\begin{proposition}\label{proposition-self-normalization}
If \(V_n>0\) with probability tending to one, \(V_n\to\sigma^2>0\), and the martingale CLT assumptions hold, then
\[
\frac{S_n}{\sqrt{V_n}}\Rightarrow N(0,1).
\]
\end{proposition}

\begin{proof}
The CLT gives
\(S_n\Rightarrow N(0,\sigma^2)\), while
\(\sqrt{V_n}\to\sigma\) in probability. Apply Slutsky's theorem.
\end{proof}

### Random variance and stable convergence

\begin{definition}\label{definition-random-variance-and-stable-convergence}
Relative to a background sigma-field \(\mathcal G\), \(Y_n\) converges \(\mathcal G\)-stably to \(Y\) if
\[
\mathbb E[Zf(Y_n)]\to\mathbb E[Zf(Y)]
\]
for every bounded \(\mathcal G\)-measurable \(Z\) and every bounded continuous \(f\). Stable convergence is stronger than weak convergence and preserves joint limits with background variables.
\end{definition}

\begin{theorem}[mixed normal limit]\label{theorem-mixed-normal-limit}
Suppose the conditional Lindeberg condition holds and
\(V_n\to V\) in probability for a nonnegative
\(\mathcal G\)-measurable random variable \(V\). Assume \(\mathcal G\subseteq\mathcal F_{n,0}\) for every row,
\[
S_n\ \Longrightarrow_{\mathrm{st}}\ \sqrt V\,Z,
\]
where \(Z\sim N(0,1)\) is independent of \(\mathcal G\). In particular,
\[
\mathbb Ee^{it\sqrt VZ}
=\mathbb Ee^{-t^2V/2}.
\]
\end{theorem}

\begin{proof}
Fix a bounded \(\mathcal G\)-measurable multiplier \(H\). On \(\{V\le m\}\) use the preceding proof with cap \(C=m+1\). Its conditional telescoping calculation remains valid after multiplying by \(H1_{\{V\le m\}}e^{-t^2V/2}\) because this is bounded and known at time zero. On this event the probability of any alteration tends to zero since \(V_n\to V\) in probability. The retained terminal variance therefore converges there to \(V\). By boundedness we can replace the exponential multiplier by the negative exponential of this retained variance with vanishing expectation error. Thus
\[
E[H1_{\{V\le m\}}e^{itS_n}]\to E[H1_{\{V\le m\}}e^{-t^2V/2}].
\]
The discarded tails cost at most \(2\|H\|_\infty P(V>m)\), tending to zero as \(m\to\infty\). For nonnegative \(H\) of positive mean divide by \(EH\) to obtain characteristic function convergence under a probability measure. The limit is the transform of \(\sqrt V Z\) under the same weighting by independence. Lévy continuity gives convergence for bounded continuous tests. Zero mean is trivial for nonnegative weights, and splitting signed weights proves stable convergence.
\end{proof}

### Predictable regression scores

\begin{example}\label{example-predictable-regression-scores}
Let
\[
Y_k=x_k^\top\beta+\varepsilon_k,
\]
where \(x_k\in\mathcal F_{k-1}\) is predictable,
\(\mathbb E[\varepsilon_k\mid\mathcal F_{k-1}]=0\), and
\(\mathbb E[\varepsilon_k^2\mid\mathcal F_{k-1}]=\sigma_k^2\).
For a deterministic or predictable vector \(a_n\), the normalized score
\[
S_n=\sum_{k=1}^n a_n^\top x_k\varepsilon_k
\]
is a martingale sum with predictable variance
\[
V_n=\sum_{k=1}^n
(a_n^\top x_k)^2\sigma_k^2.
\]
If \(V_n\to1\) and no individual score contribution is asymptotically visible, the martingale CLT gives \(S_n\Rightarrow N(0,1)\). This is the basic mechanism behind asymptotic normality with adaptive regressors and dependent but conditionally centered errors.
\end{example}

\begin{example}[likelihood scores]\label{example-likelihood-scores}
In a sequential model with conditional densities
\(p_\theta(Y_k\mid\mathcal F_{k-1})\), regularity gives
\[
\mathbb E_\theta[
\partial_\theta\log p_\theta(Y_k\mid\mathcal F_{k-1})
\mid\mathcal F_{k-1}]=0.
\]
The score is therefore a martingale sum, and its predictable bracket is the accumulated conditional Fisher information. Martingale CLTs turn convergence of that information into asymptotic normality of the score, which then feeds likelihood expansions in <a href="{{ '/notes/statistical-inference/local-asymptotic-normality-contiguity/' | relative_url }}">local asymptotic normality and contiguity</a>.
\end{example}

\begin{workedexample}[A common random scale]\label{application-28}
Let \(A\) be one or two with equal probability, revealed at time zero independently of fair signs. Differences \(A\xi_k/\sqrt n\) have total conditional variance \(A^2\) and maximum magnitude \(2/\sqrt n\). The limit mixes \(N(0,1)\) and \(N(0,4)\) equally.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-28}
Is the mixture Gaussian with variance \(5/2\)?

\begin{hint}
Compare fourth moments.
\end{hint}

\begin{solution}
The mixture has fourth moment \(3(1+16)/2=51/2\). A centered Gaussian of variance \(5/2\) has fourth moment \(3(5/2)^2=75/4\), which differs. Dividing by the observed positive scale instead gives a standard normal limit.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 4.
- Hall and Heyde, Martingale Limit Theory and Its Application, Chapter 3, for conditional variance criteria.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
