---
layout: note-detail
breadcrumb_child_label_en: "17. Convolution and asymptotic admissibility"
breadcrumb_child_label_fr: "17. Convolution et admissibilité asymptotique"
breadcrumb_child_label_zh: "17. 卷积定理与渐近可容许性"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/local-asymptotic-minimax-theory/"
note_next_url: "/notes/statistical-decision-theory/shrinkage-and-invariance/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Separate extra variance and local bias.
{: .note-learning-goal}

The convolution theorem refines the local minimax bound. A regular estimator's limit cannot be narrower than the efficient Gaussian law: it must equal that law convolved with an independent residual distribution. The theorem is a structural statement about all local alternatives, not a variance calculation at one parameter.

### Regular estimator sequences

\begin{definition}\label{definition-regular-estimator-sequences}
In a LAN model with rate \(r_n\), an estimator \(T_n\) is regular at \(\theta_0\) if a probability law \(L\) exists such that, for every fixed \(h\),
\[
r_n\{T_n-(\theta_0+r_n^{-1}h)\}
\rightsquigarrow L
\]
under \(P_{n,\theta_0+r_n^{-1}h}\), and the limit does not depend on \(h\).
\end{definition}

Regularity says that local parameter shifts are correctly tracked by the estimator. Equivalently,
\[
r_n(T_n-\theta_0)
\rightsquigarrow L(\cdot-h)
\]
under the local law indexed by \(h\).

### Hájek–Le Cam convolution theorem

\begin{theorem}\label{theorem-hajekle-cam-convolution-theorem}
Suppose the model is LAN at \(\theta_0\) with nonsingular information \(I\), and \(T_n\) is regular with limit \(L\). Then a probability measure \(M\) exists such that
\[
L=N_p(0,I^{-1})*M.
\]
Equivalently, one may represent a variable with law \(L\) as
\[
I^{-1/2}Z+V,
\]
where \(Z\sim N_p(0,I_p)\) and \(V\sim M\) are independent.
\end{theorem}

\begin{proof}\label{proof-1}
Use the [full joint characteristic-function proof](/notes/statistical-inference/efficiency-theory/#theorem-hajek-le-cam-convolution-theorem) with the target function equal to the identity. Its derivative is the identity matrix. Under the stated LAN and regularity assumptions, the residual in a joint subsequential limit is independent of the central sequence.

The efficient component is \(I^{-1}\Delta\) with \(\Delta\sim N(0,I)\), hence has covariance \(I^{-1}\). Independence makes the sum a convolution. The marginal limit is fixed by regularity, and the Gaussian characteristic function never vanishes, so dividing the marginal characteristic function by it also identifies the same residual law for all subsequences.
\end{proof}

The deep step is positivity of the quotient characteristic function. It arises from the experiment structure and equivariance, not from formal division alone.

### Covariance and convex-loss consequences

\begin{corollary}\label{corollary-covariance-and-convex-loss-consequences}
If \(L\) has finite second moments, then
\[
\operatorname{Cov}(L)
=
I^{-1}+\operatorname{Cov}(M)
\succeq I^{-1}.
\]
Equality holds exactly when \(M\) is degenerate, up to a possible fixed asymptotic bias.
\end{corollary}

\begin{proof}\label{proof-of-corollary-covariance-and-convex-loss-consequences}
On the independent representation the residual equals the full variable minus its Gaussian component. It has finite second moment by the squared triangle bound. Independence makes each cross covariance zero. For any \(v\) the quadratic form of the excess covariance is \(\operatorname{Var}(v^\top V)\ge0\). It vanishes for all \(v\) exactly when every coordinate of \(V\) is constant almost surely. A nonzero constant affects bias but leaves covariance unchanged.
\end{proof}

\begin{corollary}\label{corollary-covariance-and-convex-loss-consequences-2}
If \(L\) is centered and
\(\ell\) is convex, then
\[
E\ell(I^{-1/2}Z+V)
\geq E\ell(I^{-1/2}Z)
\]
whenever \(EV=0\).
\end{corollary}

\begin{proof}\label{proof-2}
Conditional Jensen inequality gives
\[
E\{\ell(I^{-1/2}Z+V)\mid Z\}
\geq
\ell(I^{-1/2}Z+EV).
\]
If \(EV=0\), take expectations. \(\square\)
\end{proof}

### Efficient asymptotic linear estimators

\begin{proposition}\label{proposition-efficient-asymptotic-linear-estimators}
If
\[
r_n(T_n-\theta_0)
=
I^{-1}\Delta_n+o_{P_{\theta_0}}(1),
\]
then under every fixed local alternative,
\[
r_n\{T_n-(\theta_0+r_n^{-1}h)\}
\rightsquigarrow N_p(0,I^{-1}).
\]
Hence the estimator is regular with no residual convolution noise.
\end{proposition}

\begin{proof}\label{proof-3}
Under the local alternative,
\(\Delta_n\rightsquigarrow N(Ih,I)\) by the third lemma, and contiguity transfers the \(o_p(1)\) remainder. Therefore
\[
I^{-1}\Delta_n-h
\rightsquigarrow N(0,I^{-1}).
\]
\(\square\)
\end{proof}

### Superefficiency and failure of regularity

\begin{example}[Hodges estimator]\label{example-hodges-estimator}
If
\(\hat\theta_n\) is efficient for a scalar parameter, define
\[
T_n=
\begin{cases}
0,&|\hat\theta_n|\leq n^{-1/4},\\
\hat\theta_n,&|\hat\theta_n|>n^{-1/4}.
\end{cases}
\]
At \(\theta_0=0\),
\[
\sqrt n\,T_n\to_p0,
\]
apparently beating the information bound. But under
\(\theta_n=h/\sqrt n\), the threshold \(n^{-1/4}\) is much wider than the local displacement, so
\[
\sqrt n(T_n-\theta_n)\to_p-h.
\]
The limit depends on \(h\); \(T_n\) is not regular. Its risk is poor on intermediate neighborhoods around zero.
\end{example}

The convolution theorem does not prohibit pointwise superefficiency. It says that improvement cannot persist with stable behavior across all contiguous local alternatives.

### Asymptotic admissibility

\begin{definition}\label{definition-asymptotic-admissibility}
Informally, a sequence \(T_n\) is locally asymptotically admissible if no competing sequence has asymptotic local risk no larger at every \(h\) and strictly smaller at some \(h\), under the chosen mode of risk convergence.
\end{definition}

No-residual-noise efficiency is necessary for optimality among regular estimators under many convex losses, but it is not sufficient for admissibility among all procedures. In dimension \(p\geq3\), the identity estimator in the Gaussian shift is minimax and has covariance \(I^{-1}\), yet James–Stein shrinkage dominates it under squared loss. Consequently, an efficient estimator sequence can fail an asymptotic admissibility criterion that transfers the full Gaussian-shift decision problem.

### Three distinct optimality statements

The conclusions should be separated:

1. **Efficiency:** the regular limit has no extra convolution factor.
2. **Local asymptotic minimaxity:** risk attains the unrestricted Gaussian minimax value over expanding local sets.
3. **Asymptotic admissibility:** no limiting Gaussian-shift rule dominates the induced rule.

They coincide in some one-dimensional regular problems but diverge under shrinkage, constraints, nonconvex loss, or irregular procedures.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Adding an independent random sign to a centered efficient limit of variance two produces variance three. Adding the constant one instead leaves variance two.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compare the two limiting mean squared errors.

\begin{hint}
Keep the squared mean.
\end{hint}

\begin{solution}
The independent sign gives \(3+0^2\) and the constant gives \(2+1^2\). Both equal three. Equality of covariances with the efficient limit alone misses bias.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 8 on optimality and convolution bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
