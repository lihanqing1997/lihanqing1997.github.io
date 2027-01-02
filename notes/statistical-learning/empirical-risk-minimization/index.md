---
layout: note-detail
breadcrumb_child_label_en: "3. Empirical risk minimization"
breadcrumb_child_label_fr: "3. Minimisation du risque empirique"
breadcrumb_child_label_zh: "3. 经验风险最小化"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/bayes-rules-and-excess-risk/"
note_next_url: "/notes/statistical-learning/concentration-inequalities/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Transfer a uniform error bound to empirical minimization.
{: .note-learning-goal}

Empirical risk minimization is the basic bridge from data to predictors. Its validity comes from uniform laws of large numbers, and its sharp forms come from localization around low-risk functions.

### Exact and approximate minimizers

Optimization error should be visible in the notation. An algorithm rarely returns a mathematical exact minimizer.

\begin{definition}\label{definition-exact-and-approximate-minimizers}
Given a loss class \(\mathcal G=\{\ell_f:f\in\mathcal F\}\), an \(\eta_n\)-ERM satisfies
\[
P_n\ell_{\hat f_n}\le \inf_{f\in\mathcal F}P_n\ell_f+\eta_n.
\]
\end{definition}

\begin{proposition}\label{proposition-exact-and-approximate-minimizers}
If \(\mathcal G\) is \(P\)-Glivenko-Cantelli and \(\eta_n\to0\) in probability, then
\[
R(\hat f_n)-\inf_{f\in\mathcal F}R(f)\to0
\]
in probability.
\end{proposition}

\begin{proof}
Use the basic ERM inequality
\[
R(\hat f_n)-\inf_{\mathcal F}R
\le 2\sup_{g\in\mathcal G}|P_ng-Pg|+\eta_n.
\]
The right side converges to zero by the Glivenko-Cantelli assumption and the optimization condition.
\end{proof}

### Finite classes

For finite classes, uniform convergence is just concentration plus a union bound.

\begin{theorem}\label{theorem-finite-classes}
If \(0\le \ell_f\le1\) and \(|\mathcal F|=M<\infty\), then with probability at least \(1-\delta\),
\[
\sup_{f\in\mathcal F}|R_n(f)-R(f)|
\le \sqrt{\frac{\log(2M/\delta)}{2n}}.
\]
\end{theorem}

\begin{proof}
Hoeffding's inequality gives
\[
P(|R_n(f)-R(f)|>t)\le2e^{-2nt^2}
\]
for each fixed \(f\). Taking a union bound over \(M\) functions and solving \(2Me^{-2nt^2}=\delta\) gives the bound.
\end{proof}

### Oracle inequalities

A learning bound is strongest when it compares the estimator with the best member of a reference class.

\begin{proposition}\label{proposition-oracle-inequalities}
On the same event as the finite-class theorem, every ERM satisfies
\[
R(\hat f_n)\le \inf_{f\in\mathcal F}R(f)
+2\sqrt{\frac{\log(2M/\delta)}{2n}}.
\]
\end{proposition}

\begin{proof}
Apply the basic ERM inequality with \(\eta_n=0\) and the uniform deviation bound from the finite-class theorem.
\end{proof}

\begin{remark}\label{remark-oracle-inequalities}
The phrase oracle inequality means the right side is the performance of the best inaccessible oracle choice plus an explicit price for learning it from data.
\end{remark}

### Localization

Global uniform convergence often wastes information because high-risk functions do not compete with the empirical minimizer.

\begin{definition}\label{definition-localization}
For a radius \(r>0\), a localized class may be written
\[
\mathcal G(r)=\{g_f-g_{f^*}:P(g_f-g_{f^*})\le r\}.
\]
Localized analyses bound the empirical process on \(\mathcal G(r)\) and solve a fixed-point inequality for \(r\).
\end{definition}

\begin{remark}\label{remark-localization}
Fast rates in least squares, classification with margin, and strongly convex regularized ERM all use this idea in different languages.
\end{remark}

### Argmin consistency without global uniformity

Uniform convergence over the whole parameter space is sufficient but stronger than necessary. Classical \(M\)-estimation instead combines separation of the population minimizer with uniform convergence only on relevant compact sets.

\begin{theorem}\label{theorem-argmin-consistency-without-global-uniformity}
Let \((\Theta,d)\) be a metric space, let \(M_n:\Theta\to\mathbb R\) be random, and let \(M:\Theta\to\mathbb R\) have a unique minimizer \(\theta_0\). Assume that for every \(\varepsilon>0\),
\[
\inf_{d(\theta,\theta_0)\ge\varepsilon}M(\theta)>M(\theta_0),
\qquad
\sup_{\theta\in\Theta}|M_n(\theta)-M(\theta)|\xrightarrow{P}0.
\]
If \(M_n(\widehat\theta_n)\le\inf_\theta M_n(\theta)+o_P(1)\), then
\(d(\widehat\theta_n,\theta_0)\xrightarrow{P}0\).
\end{theorem}

\begin{proof}
Fix \(\varepsilon>0\) and set
\[
\gamma_\varepsilon=
\inf_{d(\theta,\theta_0)\ge\varepsilon}\{M(\theta)-M(\theta_0)\}>0.
\]
On the event \(\sup_\theta|M_n-M|<\gamma_\varepsilon/3\) and with optimization error below \(\gamma_\varepsilon/3\), every \(\theta\) outside the \(\varepsilon\)-ball satisfies
\[
M_n(\theta)>M(\theta_0)+2\gamma_\varepsilon/3
>M_n(\theta_0)+\gamma_\varepsilon/3.
\]
Hence \(\widehat\theta_n\) must lie inside the ball. The event has probability tending to one.
\end{proof}

### Penalized empirical risk

\begin{definition}\label{definition-penalized-empirical-risk}
A regularized ERM solves
\[
\widehat f_\lambda\in\operatorname*{argmin}_{f\in\mathcal F}
\{P_n\ell_f+\lambda\Omega(f)\},
\]
where \(\Omega\) encodes structure such as smoothness, sparsity, or small RKHS norm.
\end{definition}

\begin{proposition}\label{proposition-penalized-empirical-risk}
For every comparator \(f\in\mathcal F\),
\[
R(\widehat f_\lambda)-R(f)
\le (P-P_n)(\ell_{\widehat f_\lambda}-\ell_f)
+\lambda\{\Omega(f)-\Omega(\widehat f_\lambda)\}.
\]
This is the basic inequality for regularized ERM.
\end{proposition}

\begin{proof}
Empirical optimality gives
\(P_n\ell_{\widehat f_\lambda}+\lambda\Omega(\widehat f_\lambda)
\le P_n\ell_f+\lambda\Omega(f)\). Add
\((P-P_n)(\ell_{\widehat f_\lambda}-\ell_f)\) to both sides and rearrange.
\end{proof}

Unlike the crude global ERM bound, the basic inequality retains the sign of the penalty and the increment \(\ell_{\widehat f_\lambda}-\ell_f\). Sparse and fast-rate proofs depend on this sharper form.

### Curvature and stochastic gradients

\begin{theorem}\label{theorem-curvature-and-stochastic-gradients}
Let \(\Theta\subset\mathbb R^d\), suppose \(R\) is \(\mu\)-strongly convex with minimizer \(\theta^*\), and let \(\widehat\theta\) minimize a differentiable \(R_n\). If
\[
\sup_{\theta\in\Theta}\|\nabla R_n(\theta)-\nabla R(\theta)\|_2\le\varepsilon,
\]
then
\[
\|\widehat\theta-\theta^*\|_2\le\frac{\varepsilon}{\mu},
\qquad
R(\widehat\theta)-R(\theta^*)\le
\frac{L\varepsilon^2}{2\mu^2}
\]
whenever \(R\) is also \(L\)-smooth.
\end{theorem}

\begin{proof}
Strong monotonicity of \(\nabla R\) gives
\[
\mu\|\widehat\theta-\theta^*\|_2^2
\le\langle\nabla R(\widehat\theta)-\nabla R(\theta^*),
\widehat\theta-\theta^*\rangle.
\]
Since \(\nabla R_n(\widehat\theta)=0\) and \(\nabla R(\theta^*)=0\), Cauchy-Schwarz bounds the right side by
\(\varepsilon\|\widehat\theta-\theta^*\|_2\). Cancel the distance. Smoothness then yields
\(R(\widehat\theta)-R(\theta^*)\le(L/2)\|\widehat\theta-\theta^*\|_2^2\).
\end{proof}

### A localized fixed-point theorem

\begin{definition}\label{definition-a-localized-fixed-point-theorem}
Let \(g_f=\ell_f-\ell_{f^*}\) be an excess-loss class with \(Pg_f\ge0\). A Bernstein condition with exponent \(\beta\in[0,1]\) is
\[
Pg_f^2\le B(Pg_f)^\beta
\quad\text{for all }f\in\mathcal F.
\]
\end{definition}

\begin{theorem}\label{theorem-a-localized-fixed-point-theorem}
Suppose a nondecreasing function \(\psi\) satisfies
\[
\mathbb E\sup_{Pg_f\le r}|(P_n-P)g_f|\le\psi(r),
\]
and \(r\mapsto\psi(r)/\sqrt r\) is nonincreasing. If \(r_*\) solves
\(\psi(r_*)\le r_*/8\), then, under boundedness and the Bernstein condition, an ERM satisfies with high probability
\[
P g_{\widehat f}\lesssim r_*+\frac{\log(2/\delta)}{n}
\]
with constants depending on the envelope and \(B\).
\end{theorem}

\begin{proof}
Assume a countable class or a countable reduction preserving all the suprema and let \(|g|\le M\), \(Pg^2\le B Pg\). On \(Pg\le u\) apply [Bousquet's inequality](/notes/empirical-processes/concentration-inequalities/#theorem-talagrandbousquet-concentration) to the centered functions \(Pg-g\). Their bound is \(2M\), their variance is at most \(Bu\), and the expected supremum of their averages is at most \(\psi(u)\). Thus, except on an event of probability \(e^{-t}\),
\[
\sup_{Pg\le u}(P-P_n)g\le\psi(u)+
\sqrt{2(Bu+4M\psi(u))t/n}+2Mt/(3n).
\]
For \(u\ge r_*>0\) sub-root scaling gives \(\psi(u)\le\sqrt{ur_*}/8\le u/8\). Choosing \(t=nu/[256(1+B+M)]\) makes the right side strictly less than \(u/2\). Hence a function with \(u/2<Pg\le u\) has \(P_ng>0\), whereas the population minimizer has empirical excess zero.

Set \(a=\max\{r_*,256(1+B+M)\log(2/\delta)/n\}\) and take \(u=2^{j+1}a\), \(j\ge0\). Since \(2^{j+1}\ge j+1\), the exceptional probabilities sum to at most \(\sum_{j\ge0}(\delta/2)^{j+1}\le\delta\). On their complement an empirical minimizer lies within \(Pg\le a\).
\end{proof}

### When ERM is inconsistent

\begin{example}[Counterexample]\label{example-counterexample}
Let \(\mathcal X=[0,1]\), let \(Y=0\) surely, and let \(\mathcal F\) contain indicators of all finite subsets of \([0,1]\), together with the zero function. Under squared loss, for any sample \(X_1,\ldots,X_n\), the function
\[
f_n=\mathbf1_{\{X_1,\ldots,X_n\}}
\]
has empirical risk zero, but so does \(f\equiv0\). If a tie-breaking rule instead selects
\(1-f_n\), its empirical risk is still zero while its population risk is one because a finite set has Lebesgue measure zero. Thus pointwise laws of large numbers do not justify arbitrary ERM tie breaking; uniform control or structural selection is necessary.
\end{example}

Quantitative control of the deviations appearing above comes from <a href="{{ '/notes/statistical-learning/concentration-inequalities/' | relative_url }}">concentration inequalities</a>, while their dependence on the size of \(\mathcal F\) is measured by VC dimension, Rademacher complexity, and metric entropy.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With every empirical risk within 0.03 of its population value, comparing the empirical winner and the population best costs at most \(2(0.03)=0.06\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if optimization stops 0.01 above the empirical minimum?

\begin{hint}
Insert the optimization gap.
\end{hint}

\begin{solution}
Population risk exceeds empirical by at most 0.03. Add the 0.01 gap and another 0.03 for the comparator, totaling 0.07.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hastie, Tibshirani and Friedman, *The Elements of Statistical Learning*, 2nd ed., Chapter 2 on prediction and risk.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
