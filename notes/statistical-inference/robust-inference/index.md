---
layout: note-detail
breadcrumb_child_label_en: "15. Robust inference"
breadcrumb_child_label_fr: "15. Inférence robuste"
breadcrumb_child_label_zh: "15. 稳健推断"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/misspecification-robust-covariance/"
note_next_url: "/notes/statistical-inference/rank-sign-permutation-inference/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Relate contamination sensitivity to a score bound.
{: .note-learning-goal}

Robust statistics studies stability under departures from an ideal law. Three notions should be separated: local sensitivity to an infinitesimal contaminating mass, resistance to a finite fraction of arbitrary replacements, and uniform performance over an explicit neighborhood of distributions.

### Contamination neighborhoods

\begin{definition}[gross-error neighborhood]\label{definition-gross-error-neighborhood}
Around an ideal distribution \(P\), the \(\varepsilon\)-contamination neighborhood is
\[
\mathcal U_\varepsilon(P)
=\{(1-\varepsilon)P+\varepsilon Q:
Q\text{ any probability law}\}.
\]
A procedure is locally robust if its target and sampling law change slowly as \(\varepsilon\downarrow0\), uniformly over contaminating \(Q\).
\end{definition}

Heavy-tail robustness and contamination robustness are related but not identical. A procedure can tolerate a specified heavy-tailed family yet have unbounded response to a single arbitrarily placed point.

### Influence functions

\begin{definition}\label{definition-influence-functions}
For a functional \(T\), the influence function at \(P\) is
\[
\operatorname{IF}(x;T,P)
=\left.\frac{\mathrm{d}}{\mathrm{d}\varepsilon}
T\{(1-\varepsilon)P+\varepsilon\delta_x\}
\right|_{\varepsilon=0+},
\]
when the directional derivative exists.
\end{definition}

\begin{proposition}[Centering]\label{proposition-centering}
If \(T\) is differentiable along signed perturbations of total mass zero and its derivative is represented by \(\operatorname{IF}(\cdot;T,P)\), then
\[
P\operatorname{IF}(\cdot;T,P)=0.
\]
\end{proposition}

\begin{proof}\label{proof-1}
Integrating the point-mass direction \(\delta_x-P\) over \(x\sim P\) gives the zero signed measure. Linearity of the derivative therefore gives
\[
0=\int \dot T_P(\delta_x-P)\,P(\mathrm{d}x)
=P\operatorname{IF}(\cdot;T,P).
\]
\end{proof}

\begin{theorem}[Asymptotic law of a smooth plug-in functional]\label{theorem-asymptotic-law-of-a-smooth-plug-in-functional}
If
\[
T(P_n)-T(P)
=(P_n-P)\operatorname{IF}(\cdot;T,P)
+o_p(n^{-1/2})
\]
and \(P\operatorname{IF}^2\lt\infty\), then
\[
\sqrt n\{T(P_n)-T(P)\}
\rightsquigarrow
N\{0,P\operatorname{IF}^2\}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Centering makes the leading term
\[
\frac1{\sqrt n}\sum_{i=1}^n
\operatorname{IF}(X_i;T,P).
\]
Apply the central limit theorem and Slutsky's theorem.
\end{proof}

### Mean and median

\begin{example}[mean]\label{example-mean}
For \(T(P)=Px\),
\[
T\{(1-\varepsilon)P+\varepsilon\delta_x\}
=(1-\varepsilon)Px+\varepsilon x,
\]
so
\[
\operatorname{IF}(x;T,P)=x-\mu.
\]
It is unbounded, and one distant observation can move the empirical mean arbitrarily far.
\end{example}

\begin{proposition}[Influence function of a quantile]\label{proposition-influence-function-of-a-quantile}
Let \(q_p=F^{-1}(p)\), and suppose \(F\) has a continuous positive density \(f(q_p)\). Then
\[
\operatorname{IF}(x;q_p,F)
=\frac{p-1_{\{x\le q_p\}}}{f(q_p)}.
\]
In particular, the median has bounded influence
\[
\operatorname{IF}(x;q_{1/2},F)
=\frac{\operatorname{sign}(x-q_{1/2})}{2f(q_{1/2})}
\]
away from the immaterial equality point.
\end{proposition}

\begin{proof}\label{proof-3}
Let \(F_\varepsilon=(1-\varepsilon)F+\varepsilon1_{\{x\le\cdot\}}\) and \(q_\varepsilon=q_p+\varepsilon a+o(\varepsilon)\). The equation \(F_\varepsilon(q_\varepsilon)=p\) gives
\[
p+\varepsilon\{a f(q_p)-p+1_{\{x\le q_p\}}\}
+o(\varepsilon)=p.
\]
Solving for \(a\) gives the formula.
\end{proof}

### M-functionals

\begin{definition}\label{definition-m-functionals}
A location M-functional \(T(P)\) solves
\[
P\psi(X-T(P))=0,
\]
where \(\psi=\rho'\) is typically odd and nondecreasing. The empirical estimator minimizes
\[
\sum_{i=1}^n\rho(X_i-\theta)
\]
or solves \(\sum_i\psi(X_i-\theta)=0\).
\end{definition}

\begin{theorem}[Influence function of a location M-functional]\label{theorem-influence-function-of-a-location-m-functional}
Suppose \(P\psi(X-\theta_0)=0\) and
\[
A=P\psi'(X-\theta_0)>0.
\]
Then
\[
\operatorname{IF}(x;T,P)
=\frac{\psi(x-\theta_0)}{A}.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Put \(P_\varepsilon=(1-\varepsilon)P+\varepsilon\delta_x\) and \(T(P_\varepsilon)=\theta_0+\varepsilon a+o(\varepsilon)\). Expanding
\[
0=P_\varepsilon\psi\{X-T(P_\varepsilon)\}
\]
to first order gives
\[
0=-aP\psi'(X-\theta_0)+\psi(x-\theta_0),
\]
because \(P\psi(X-\theta_0)=0\). Hence \(a=\psi(x-\theta_0)/A\).
\end{proof}

\begin{example}[Huber score]\label{example-huber-score}
For \(c>0\),
\[
\psi_c(u)=
\begin{cases}
-c,&u\lt-c,\\
u,&|u|\le c,\\
c,&u>c.
\end{cases}
\]
Its bounded influence limits the effect of extreme residuals. As \(c\to\infty\), it approaches the mean score \(u\); as \(c\downarrow0\) after scaling, it approaches the median sign score.
\end{example}

\begin{corollary}[Asymptotic variance]\label{corollary-asymptotic-variance}
Under the preceding conditions,
\[
\sqrt n(\hat\theta-\theta_0)
\rightsquigarrow
N\!\left(
0,\frac{P\psi(X-\theta_0)^2}
{\{P\psi'(X-\theta_0)\}^2}
\right).
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-asymptotic-variance}
The centered estimating summands have variance \(P\psi^2\). Apply the ordinary finite-variance CLT, then divide by the nonzero sensitivity \(P\psi'\) in the linearization. Slutsky removes the vanishing remainder and division squares the sensitivity in the variance.
\end{proof}

### Gross-error sensitivity and rejection

\begin{definition}\label{definition-gross-error-sensitivity-and-rejection}
The gross-error sensitivity is
\[
\gamma^\star(T,P)
=\sup_x|\operatorname{IF}(x;T,P)|.
\]
It is finite exactly when the influence function is bounded. A redescending score additionally satisfies \(\psi(u)\to0\) as \(|u|\to\infty\), so extremely remote observations receive vanishing first-order weight.
\end{definition}

Redescending objectives are nonconvex and can have multiple local minima. Bounded influence therefore addresses statistical sensitivity but introduces an optimization problem that must be handled explicitly.

### Finite-sample breakdown

\begin{definition}\label{definition-finite-sample-breakdown}
For data \(x=(x_1,\ldots,x_n)\), the replacement breakdown fraction of an estimator \(T_n\) is
\[
\varepsilon_n^\star(T_n;x)
=\frac1n\min\left\{
m:\sup_{x':\,d_H(x,x')\le m}
|T_n(x')|=\infty
\right\},
\]
where \(d_H\) counts replaced coordinates.
\end{definition}

\begin{proposition}[Mean and median breakdown]\label{proposition-mean-and-median-breakdown}
The sample mean has replacement breakdown \(1/n\). The sample median has breakdown
\[
\frac{\lfloor(n+1)/2\rfloor}{n},
\]
approaching \(1/2\).
\end{proposition}

\begin{proof}\label{proof-5}
Replacing one observation by an arbitrarily large value sends the mean to infinity, proving \(1/n\). Fewer than half of the observations cannot move the central order statistic beyond the range of the unreplaced majority. Once at least half are replaced, they can be placed arbitrarily far on one side and force the median there.
\end{proof}

Breakdown and influence answer different scales of perturbation. The median has both bounded influence and high breakdown; some high-breakdown estimators can nevertheless have rough local behavior, while a bounded-influence estimator need not attain maximal breakdown in regression.

### Robust standard errors

For a regression M-estimator solving
\[
\sum_{i=1}^nX_i\psi\!\left(
\frac{Y_i-X_i^\top\beta}{s}\right)=0,
\]
the asymptotic covariance is a sandwich built from the derivative of the estimating equation and the variance of \(X_i\psi(\varepsilon_i/s)\). A robust point estimate paired with model-based Gaussian standard errors is only half a robust procedure. Scale estimation, leverage, clustering, and dependence must also be reflected in the covariance.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(F_\epsilon=(1-\epsilon)N(0,1)+\epsilon\delta_{100}\) the mean moves by \(100\epsilon\). The median for small positive \(\epsilon\) solves \((1-\epsilon)\Phi(m)=1/2\), giving derivative \(1/[2\phi(0)]\) at zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace 100 by a fixed negative number. How does the median derivative change?

\begin{hint}
The contaminant now contributes its entire mass below the median.
\end{hint}

\begin{solution}
Differentiate \((1-\epsilon)\Phi(m)+\epsilon=1/2\) at zero. This yields \(-1/2+\phi(0)m'+1=0\), so \(m'=-1/[2\phi(0)]\), independent of the negative point's magnitude.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Huber (1964), *Robust Estimation of a Location Parameter*, location under contamination. Compare bounded and unbounded scores.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
