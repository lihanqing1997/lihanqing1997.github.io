---
layout: note-detail
breadcrumb_child_label_en: "2. Bayes rules and excess risk"
breadcrumb_child_label_fr: "2. Règles de Bayes et risque excédentaire"
breadcrumb_child_label_zh: "2. 贝叶斯规则与超额风险"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/supervised-learning-setup/"
note_next_url: "/notes/statistical-learning/empirical-risk-minimization/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Calculate the cost of a classification mistake.
{: .note-learning-goal}

Bayes rules identify the irreducible part of prediction. Excess risk is the mathematical scale on which a learned rule is compared with this optimal decision.

### Conditional risk and Bayes rules

The Bayes rule minimizes conditional risk pointwise. This converts a global optimization problem into a family of ordinary optimization problems indexed by \(x\).

\begin{definition}\label{definition-conditional-risk-and-bayes-rules}
For a predictor \(a=f(x)\), the conditional risk is
\[
L(a,x)=\mathbb E\{\ell(a,Y)\mid X=x\}.
\]
A Bayes rule is any measurable \(f^*\) satisfying \(f^*(x)\in\operatorname*{argmin}_{a\in\mathcal A_0}L(a,x)\) for \(P_X\)-almost every \(x\).
\end{definition}

\begin{theorem}\label{theorem-conditional-risk-and-bayes-rules}
If a measurable pointwise minimizer \(f^*\) exists, then \(f^*\) minimizes \(R(f)\) over all measurable predictors.
\end{theorem}

\begin{proof}
By the tower property,
\[
R(f)=\mathbb E\,L(f(X),X).
\]
For almost every \(x\), \(L(f^*(x),x)\le L(f(x),x)\). Integrating over \(P_X\) gives \(R(f^*)\le R(f)\).
\end{proof}

### Regression under squared loss

Under squared loss, the Bayes rule is the regression function and excess risk is an \(L^2(P_X)\) distance.

\begin{theorem}\label{theorem-regression-under-squared-loss}
For \(\ell(a,y)=(a-y)^2\), the Bayes rule is \(m(x)=\mathbb E(Y\mid X=x)\), and
\[
R(f)-R(m)=\mathbb E\{f(X)-m(X)\}^2.
\]
\end{theorem}

\begin{proof}
Write
\[
Y-f(X)=Y-m(X)+m(X)-f(X).
\]
After squaring and conditioning on \(X\), the cross term vanishes because \(\mathbb E\{Y-m(X)\mid X\}=0\). This yields the displayed identity.
\end{proof}

\begin{remark}\label{remark-regression-under-squared-loss}
This identity explains why nonparametric regression theory is often \(L^2(P_X)\) approximation theory plus stochastic control.
\end{remark}

### Classification under zero-one loss

In binary classification, only the sign relative to \(1/2\) matters.

\begin{definition}\label{definition-classification-under-zero-one-loss}
Let \(Y\in\{0,1\}\) and \(\eta(x)=P(Y=1\mid X=x)\). For zero-one loss, the Bayes classifier is
\[
g^*(x)=\mathbf 1\{\eta(x)\ge1/2\}.
\]
\end{definition}

\begin{theorem}\label{theorem-classification-under-zero-one-loss}
For any classifier \(g\),
\[
R(g)-R(g^*)=\mathbb E\left[|2\eta(X)-1|\mathbf 1\{g(X)\ne g^*(X)\}\right].
\]
\end{theorem}

\begin{proof}
Condition on \(X=x\). The conditional error of predicting \(1\) is \(1-\eta(x)\), and the conditional error of predicting \(0\) is \(\eta(x)\). Choosing the smaller gives the Bayes error. If \(g\) disagrees with \(g^*\), it chooses the larger conditional error, and the increase is \(|(1-\eta(x))-\eta(x)|=|2\eta(x)-1|\). Integrate over \(X\).
\end{proof}

### Margin and noise

Classification is easier when \(\eta(X)\) is usually far from \(1/2\).

\begin{definition}\label{definition-margin-and-noise}
The Tsybakov margin condition with exponent \(\alpha>0\) is
\[
P_X(0<|\eta(X)-1/2|\le t)\le C t^\alpha,\qquad t>0.
\]
\end{definition}

\begin{remark}\label{remark-margin-and-noise}
The condition says there is little probability mass near the decision boundary. It is one source of fast rates because classification mistakes near the boundary are the only mistakes that can have small excess-risk cost.
\end{remark}

### Conditional risk as a calibration device

Every loss determines both an optimal target and a geometry of regret. It is therefore incorrect to speak of “the” regression function without specifying the loss: squared, absolute, quantile, and logarithmic losses elicit different conditional functionals.

\begin{definition}\label{definition-conditional-risk-as-a-calibration-device}
A loss \(\ell(a,y)\) *elicits* a functional \(T\) if
\[
T(Q)=\operatorname*{argmin}_{a}\int\ell(a,y)\,Q(\mathrm{d}y)
\]
for every distribution \(Q\) in its domain. The conditional Bayes rule is then \(f^*(x)=T(P_{Y\mid X=x})\).
\end{definition}

\begin{example}\label{example-conditional-risk-as-a-calibration-device}
For \(\tau\in(0,1)\), the pinball loss
\[
\rho_\tau(u)=u\{\tau-\mathbf 1(u<0)\}
\]
elicits a \(\tau\)-quantile. Indeed, at continuity points,
\[
\frac{\mathrm{d}}{\mathrm{d}a}\mathbb E\rho_\tau(Y-a)
=F_Y(a)-\tau,
\]
so a minimum occurs where \(F_Y(a-)\le\tau\le F_Y(a)\). Thus conditional quantile regression is Bayes prediction under an asymmetric absolute loss.
\end{example}

### Bregman losses and conditional means

\begin{definition}\label{definition-bregman-losses-and-conditional-means}
If \(\phi\) is differentiable and strictly convex on a convex set, its Bregman divergence is
\[
D_\phi(y,a)=\phi(y)-\phi(a)-\langle\nabla\phi(a),y-a\rangle.
\]
\end{definition}

\begin{theorem}\label{theorem-bregman-losses-and-conditional-means}
Suppose the required expectations exist. Under loss \(D_\phi(Y,a)\), the conditional mean \(m(x)=\mathbb E(Y\mid X=x)\) is the unique Bayes action, and
\[
\mathbb E\{D_\phi(Y,a)\mid X=x\}
=
\mathbb E\{D_\phi(Y,m(x))\mid X=x\}+D_\phi(m(x),a).
\]
\end{theorem}

\begin{proof}
Expand both divergences. The terms involving \(\phi(Y)\) cancel, and
\(\mathbb E(Y-m(x)\mid X=x)=0\). The remaining difference is exactly
\(\phi(m)-\phi(a)-\langle\nabla\phi(a),m-a\rangle=D_\phi(m,a)\), which is nonnegative and vanishes only at \(a=m\) under strict convexity.
\end{proof}

### Binary classification with asymmetric costs

\begin{proposition}\label{proposition-binary-classification-with-asymmetric-costs}
Suppose a false positive costs \(c_{10}>0\) and a false negative costs \(c_{01}>0\). The conditional risks of actions \(1\) and \(0\) are respectively
\[
c_{10}\{1-\eta(x)\},\qquad c_{01}\eta(x).
\]
Hence the Bayes classifier is
\[
g_c^*(x)=\mathbf 1\!\left\{\eta(x)\ge
\frac{c_{10}}{c_{01}+c_{10}}\right\}.
\]
\end{proposition}

\begin{proof}
Choose action \(1\) precisely when
\(c_{10}(1-\eta)\le c_{01}\eta\), and rearrange. The usual threshold \(1/2\) is recovered only when the two error costs agree.
\end{proof}

### Plug-in classifiers and regression error

\begin{theorem}\label{theorem-plug-in-classifiers-and-regression-error}
Let \(\widehat\eta:\mathcal X\to[0,1]\) and
\(\widehat g=\mathbf1\{\widehat\eta\ge1/2\}\). Then
\[
R(\widehat g)-R(g^*)
\le2\,\mathbb E|\widehat\eta(X)-\eta(X)|.
\]
More generally, if the margin condition with exponent \(\alpha\) holds, then for every \(q\in[1,\infty]\),
\[
R(\widehat g)-R(g^*)
\le C_{\alpha,q}\,
\|\widehat\eta-\eta\|_{L^q(P_X)}^{
\frac{q(1+\alpha)}{q+\alpha}}
\]
with the exponent interpreted as \(1+\alpha\) when \(q=\infty\).
\end{theorem}

\begin{proof}
On the disagreement set
\(\{\widehat g\ne g^*\}\), the two numbers \(\widehat\eta(x)-1/2\) and
\(\eta(x)-1/2\) have opposite signs, so
\(|\eta(x)-1/2|\le|\widehat\eta(x)-\eta(x)|\). The excess-risk identity therefore gives
\[
R(\widehat g)-R(g^*)\le2\mathbb E|\widehat\eta-\eta|.
\]
For the refined bound, put \(e=|\widehat\eta-\eta|\) and split at \(t>0\):
\[
\mathbb E\!\left[|2\eta-1|\mathbf1\{\widehat g\ne g^*\}\right]
\le 2tP(0<|\eta-1/2|\le t)+2\mathbb E[e\mathbf1(e>t)].
\]
The first term is at most \(2Ct^{1+\alpha}\). Hölder and Markov bound the second by a constant times \(\|e\|_q^q t^{1-q}\). Balancing the two terms yields the displayed exponent.
\end{proof}

### Multiclass Bayes decisions

\begin{proposition}\label{proposition-multiclass-bayes-decisions}
If \(Y\in\{1,\ldots,K\}\), let
\(\eta_k(x)=P(Y=k\mid X=x)\). Under zero-one loss,
\[
g^*(x)\in\operatorname*{argmax}_{1\le k\le K}\eta_k(x),
\qquad
R(g^*)=1-\mathbb E\max_k\eta_k(X).
\]
For a cost matrix \(C=(C_{ak})\), the Bayes action minimizes
\(\sum_k C_{ak}\eta_k(x)\).
\end{proposition}

\begin{proof}
The conditional zero-one risk of predicting \(a\) is \(1-\eta_a(x)\); minimizing it is equivalent to maximizing \(\eta_a(x)\). Replacing \(\mathbf1\{a\ne k\}\) by \(C_{ak}\) gives the second assertion.
\end{proof}

### Strong convexity and quadratic regret

\begin{proposition}\label{proposition-strong-convexity-and-quadratic-regret}
Suppose \(a\mapsto L(a,x)\) is \(\lambda\)-strongly convex for almost every \(x\), with minimizer \(f^*(x)\). Then
\[
R(f)-R(f^*)\ge\frac{\lambda}{2}
\|f-f^*\|_{L^2(P_X)}^2.
\]
If its gradient is also \(L\)-Lipschitz, the reverse upper bound
\(R(f)-R(f^*)\le(L/2)\|f-f^*\|_2^2\) holds.
\end{proposition}

\begin{proof}
Strong convexity gives
\[
L(a,x)\ge L(f^*(x),x)+
\langle\nabla L(f^*(x),x),a-f^*(x)\rangle+
\frac{\lambda}{2}|a-f^*(x)|^2.
\]
The gradient term vanishes at an interior minimizer. Integrating with \(a=f(x)\) proves the lower bound. The descent lemma gives the upper bound in the same way.
\end{proof}

Thus an excess-risk rate is sometimes exactly a parameter-estimation rate, but not always. Classification has a nonsmooth decision boundary, and its conversion depends on the probability mass near that boundary. The later pages on <a href="{{ '/notes/statistical-learning/margins-in-classification/' | relative_url }}">classification margins</a> and <a href="{{ '/notes/statistical-learning/surrogate-losses-and-calibration/' | relative_url }}">surrogate calibration</a> make these conversions quantitative.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At conditional success probability 0.8 the optimal label is one, with error 0.2. Choosing zero adds 0.6 risk.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Generalize to probability \(p\) when the worse label is chosen.

\begin{hint}
Subtract the two conditional errors.
\end{hint}

\begin{solution}
The larger error minus the smaller is \(|p-(1-p)|=|2p-1|\). At a tie the cost is zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hastie, Tibshirani and Friedman, *The Elements of Statistical Learning*, 2nd ed., Chapter 2 on prediction and risk.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
