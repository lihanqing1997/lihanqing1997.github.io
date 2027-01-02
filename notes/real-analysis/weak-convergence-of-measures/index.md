---
layout: note-detail
breadcrumb_child_label_en: "48. Weak convergence of measures"
breadcrumb_child_label_fr: "48. Convergence faible des mesures"
breadcrumb_child_label_zh: "48. 测度的弱收敛"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/fourier-transform-on-euclidean-space/"
note_next_url: "/notes/real-analysis/tightness-and-prokhorov-theorem/"
note_kind: chapter
note_chapter: 48
---
{% capture lesson %}

**Learning goal.** Use a continuity set in weak convergence.
{: .note-learning-goal}

Weak convergence of measures is convergence seen through bounded continuous test functions. It is the topology behind distributional convergence in probability and statistics.

### Bounded-continuous test functions

Weak convergence tests measures by continuous observables.

\begin{definition}\label{definition-bounded-continuous-test-functions}
Probability measures \(\mu_n\) on a metric space \(S\) converge weakly to \(\mu\), written \(\mu_n\Rightarrow\mu\), if \(\int f\,\mathrm{d}\mu_n\to\int f\,\mathrm{d}\mu\) for every bounded continuous \(f:S\to\mathbb R\).
\end{definition}

\begin{remark}\label{remark-bounded-continuous-test-functions}
Bounded continuous functions determine probability measures on metric spaces. Indeed, regularity approximates closed-set indicators from above by
\[
f_k(x)=\max\{1-kd(x,F),0\},
\]
so equality of all bounded-continuous integrals forces equality on closed sets and hence on the Borel sigma-algebra.
\end{remark}

### Portmanteau theorem

Weak convergence has many equivalent formulations.

\begin{theorem}[portmanteau]\label{theorem-portmanteau}
For probability measures on a metric space, the following are equivalent:
\[
\begin{array}{ll}
\text{(i)}&\mu_n\Rightarrow\mu;\\
\text{(ii)}&\limsup_n\mu_n(F)\le\mu(F)\quad\text{for every closed }F;\\
\text{(iii)}&\liminf_n\mu_n(G)\ge\mu(G)\quad\text{for every open }G;\\
\text{(iv)}&\mu_n(A)\to\mu(A)\quad\text{whenever }\mu(\partial A)=0;\\
\text{(v)}&\liminf_n\int f\,\mathrm{d}\mu_n\ge\int f\,\mathrm{d}\mu
\quad\text{for every bounded lower-semicontinuous }f.
\end{array}
\]
\end{theorem}

\begin{proof}
Assume (i). For closed \(F\), the continuous functions
\[
f_k(x)=\max\{1-kd(x,F),0\}
\]
decrease to \(\mathbf1_F\). Hence
\[
\limsup_n\mu_n(F)
\le\lim_n\int f_k\,\mathrm{d}\mu_n
=\int f_k\,\mathrm{d}\mu,
\]
and \(k\to\infty\) gives (ii). Complements make (ii) and (iii) equivalent. If \(\mu(\partial A)=0\), then
\[
\mu(A^\circ)\le\liminf_n\mu_n(A)
\le\limsup_n\mu_n(A)\le\mu(\overline A),
\]
and both endpoint measures equal \(\mu(A)\), proving (iv).

To derive (v) from (iii), first take \(0\le f\le M\) lower semicontinuous. Its superlevel sets \(\{f>t\}\) are open, so the layer-cake formula and Fatou give
\[
\liminf_n\int f\,\mathrm{d}\mu_n
=\liminf_n\int_0^M\mu_n(f>t)\,\mathrm{d}t
\ge\int_0^M\mu(f>t)\,\mathrm{d}t.
\]
Shift a bounded \(f\) by a constant. Finally, (v) applied to both \(f\) and \(-f\) for bounded continuous \(f\) gives (i).
\end{proof}

\begin{theorem}[bounded-Lipschitz determination]\label{theorem-bounded-lipschitz-determination}
On a separable metric space,
\[
\mu_n\Rightarrow\mu
\quad\Longleftrightarrow\quad
\int f\,\mathrm{d}\mu_n\to\int f\,\mathrm{d}\mu
\]
for every \(f\) satisfying \(\|f\|_\infty\le1\) and \(\operatorname{Lip}(f)\le1\). The supremum of these integral differences defines the bounded-Lipschitz metric, which metrizes weak convergence.
\end{theorem}

\begin{proof}
Weak convergence implies convergence for each indicated function. Conversely the functions \(\max(1-kd(x,F),0)\) for closed nonempty \(F\) belong to the test class after division by \(k\ge1\). They decrease to its indicator. Taking the upper limit of masses and then sending \(k\) to infinity gives the closed-set Portmanteau bound. The same argument separates measures, so the supremum of absolute differences is a metric by the triangle inequality.

To obtain uniform convergence, fix \(\eta>0\) and take finitely many open radius-\(\eta\) balls covering limit mass above \(1-\eta\) using separability. Their union eventually has mass above \(1-2\eta\) under \(\mu_n\). Quantize the values at the finitely many centers in bins of width \(\eta\) and choose one test function per occupied pattern. Two functions in a common pattern differ by at most \(3\eta\) on the union and by at most two elsewhere. The supremum discrepancy is thus bounded by the largest discrepancy for finitely many representatives plus \(12\eta\). Take limits in this order.
\end{proof}

### Continuous mapping theorem

Weak convergence is preserved by continuous transformations.

\begin{theorem}[continuous mapping]\label{theorem-continuous-mapping}
If \(\mu_n\Rightarrow\mu\) on \(S\) and \(T:S\to E\) is measurable with discontinuity set \(D_T\) satisfying \(\mu(D_T)=0\), then
\[
\mu_n\circ T^{-1}\Rightarrow\mu\circ T^{-1}.
\]
In particular, global continuity of \(T\) is sufficient.
\end{theorem}

\begin{proof}
For a closed \(F\subset E\), the set \(T^{-1}(F)\) need not be closed, but
\[
\overline{T^{-1}(F)}
\subset T^{-1}(F)\cup D_T.
\]
Portmanteau therefore gives
\[
\limsup_n(\mu_n\circ T^{-1})(F)
\le\mu(\overline{T^{-1}(F)})
\le\mu(T^{-1}(F)),
\]
because \(\mu(D_T)=0\). Another application of portmanteau proves weak convergence of the pushforwards.
\end{proof}

### Convergence on the real line

Distribution functions provide a one-dimensional criterion.

\begin{theorem}\label{theorem-convergence-on-the-real-line}
Probability measures \(\mu_n\) on \(\mathbb R\) converge weakly to \(\mu\) if and only if \(F_n(x)\to F(x)\) at every continuity point of \(F\).
\end{theorem}

\begin{proof}
The forward direction follows from portmanteau applied to \((-\infty,x]\) and \((-\infty,x)\). For the reverse direction, approximate bounded continuous functions by step functions whose discontinuity points are continuity points of \(F\), controlling the tails by choosing large compact intervals.
\end{proof}

### Weak convergence does not control unbounded moments

\begin{example}\label{example-weak-convergence-does-not-control-unbounded-moments}
Let
\[
\mu_n=\left(1-\frac1n\right)\delta_0+\frac1n\delta_n.
\]
For every bounded continuous \(f\),
\[
\int f\,\mathrm{d}\mu_n
=\left(1-\frac1n\right)f(0)+\frac1nf(n)\longrightarrow f(0),
\]
so \(\mu_n\Rightarrow\delta_0\). Nevertheless,
\[
\int x\,\mathrm{d}\mu_n(x)=1
\]
for every \(n\), while the limiting mean is \(0\); second moments even diverge. Convergence of moments requires uniform integrability of the corresponding powers.
\end{example}

\begin{remark}\label{remark-weak-convergence-does-not-control-unbounded-moments}
Central limit theorems, bootstrap consistency, empirical-process convergence, and posterior weak convergence all use this topology or its function-space analogues. The recurring proof pattern is tightness plus identification of every subsequential limit.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Point masses at \(1/n\) converge weakly to \(\delta_0\) by evaluation against continuous functions. Their masses on \(\{0\}\) never approach one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Check convergence on \([-1,1]\).

\begin{hint}
Inspect its boundary.
\end{hint}

\begin{solution}
Neither endpoint carries limiting mass. All the approximating point masses lie inside, so all probabilities equal one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Billingsley, *Convergence of Probability Measures*, 2nd ed., §§2 and 5 on weak convergence and tightness.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
