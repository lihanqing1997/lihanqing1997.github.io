---
layout: note-detail
breadcrumb_child_label_en: "17. Boosting"
breadcrumb_child_label_fr: "17. Boosting"
breadcrumb_child_label_zh: "17. Boosting"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/stability-and-generalization/"
note_next_url: "/notes/statistical-learning/deep-learning-theory-interfaces/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Evaluate a boosting weight.
{: .note-learning-goal}

Boosting builds a strong predictor by adding weak learners sequentially. Its mathematical forms include margin maximization, functional gradient descent, and additive modeling.

### Additive models

Boosting searches in the linear span of a weak learner class.

\begin{definition}\label{definition-additive-models}
Given weak learners \(\mathcal H\), an additive predictor has the form
\[
F_T(x)=\sum_{t=1}^T\alpha_t h_t(x),\qquad h_t\in\mathcal H.
\]
For classification \(Y\in\{-1,1\}\), prediction is \(\operatorname{sign}F_T(x)\).
\end{definition}

\begin{remark}\label{remark-additive-models}
The number of boosting rounds, shrinkage, and weak learner complexity all act as regularization parameters.
\end{remark}

### AdaBoost and exponential loss

AdaBoost can be derived as greedy minimization of empirical exponential loss.

\begin{proposition}\label{proposition-adaboost-and-exponential-loss}
At round \(t\), AdaBoost chooses a weak learner using weights proportional to \(\exp(-Y_iF_{t-1}(X_i))\). If its weighted error is \(e_t<1/2\), the optimal step for exponential loss along that learner is
\[
\alpha_t=\frac12\log\frac{1-e_t}{e_t}.
\]
\end{proposition}

\begin{proof}
The empirical exponential loss after adding \(\alpha h\) is
\[
\sum_i w_i e^{-\alpha Y_ih(X_i)}
=e^{-\alpha}\sum_{Y_ih=1}w_i+e^\alpha\sum_{Y_ih=-1}w_i.
\]
With normalized weights, this equals \(e^{-\alpha}(1-e_t)+e^\alpha e_t\). Differentiating and setting the derivative to zero gives the displayed \(\alpha_t\).
\end{proof}

### Training-error decay

Weak learning gives multiplicative decay of exponential loss.

\begin{theorem}\label{theorem-training-error-decay}
If each weak learner has weighted error \(e_t=1/2-\gamma_t\), then AdaBoost's empirical zero-one error is bounded by
\[
\prod_{t=1}^T 2\sqrt{e_t(1-e_t)}
\le \exp\left(-2\sum_{t=1}^T\gamma_t^2\right).
\]
\end{theorem}

\begin{proof}
Zero-one loss is bounded by exponential loss. At each step, the normalized exponential loss is multiplied by \(2\sqrt{e_t(1-e_t)}\). Since \(e_t(1-e_t)=1/4-\gamma_t^2\) and \(\sqrt{1-4\gamma_t^2}\le e^{-2\gamma_t^2}\), the result follows.
\end{proof}

### Margins and overfitting

Boosting often continues to improve margins after training error reaches zero.

\begin{remark}\label{remark-margins-and-overfitting}
The empirical margin distribution can explain why more rounds need not immediately overfit. Generalization, however, still depends on weak learner complexity, shrinkage, sample size, and noise.
\end{remark}

### The weight recursion

\begin{proposition}\label{proposition-the-weight-recursion}
Let
\[
D_t(i)=\frac{\exp\{-y_iF_{t-1}(x_i)\}}
{\sum_j\exp\{-y_jF_{t-1}(x_j)\}}.
\]
After choosing \(h_t\) and
\(\alpha_t=\frac12\log\{(1-e_t)/e_t\}\), AdaBoost updates
\[
D_{t+1}(i)=
\frac{D_t(i)e^{-\alpha_ty_ih_t(x_i)}}{Z_t},
\qquad
Z_t=2\sqrt{e_t(1-e_t)}.
\]
\end{proposition}

\begin{proof}
Since
\(F_t=F_{t-1}+\alpha_th_t\), substitution into the exponential weights gives the recursion. The normalization is
\(Z_t=(1-e_t)e^{-\alpha_t}+e_te^{\alpha_t}\), which at the optimal step equals \(2\sqrt{e_t(1-e_t)}\).
\end{proof}

Misclassified observations are multiplied by \(e^{\alpha_t}\), while correctly classified observations are multiplied by \(e^{-\alpha_t}\). The next weak learner is therefore fitted against the current margin failures.

### Weak learnability and separability

\begin{definition}\label{definition-weak-learnability-and-separability}
A weak learner class
\(\mathcal H\) has edge \(\gamma>0\) on a sample if, for every distribution
\(D\) on the observations, there exists \(h\in\mathcal H\) with
\[
\sum_iD(i)y_ih(x_i)\ge2\gamma.
\]
\end{definition}

\begin{theorem}\label{theorem-weak-learnability-and-separability}
If every AdaBoost round obtains edge at least \(\gamma\), then
\[
P_n\{YF_T(X)\le0\}\le e^{-2T\gamma^2}.
\]
Thus \(T\ge\log(1/\varepsilon)/(2\gamma^2)\) rounds suffice for empirical error at most \(\varepsilon\).
\end{theorem}

\begin{proof}
This is the training-error product bound with every \(\gamma_t\ge\gamma\):
\(\prod_tZ_t\le\prod_te^{-2\gamma_t^2}\le e^{-2T\gamma^2}\).
\end{proof}

### Functional gradient descent

\begin{proposition}\label{proposition-functional-gradient-descent}
For an additive model \(F\) and differentiable loss
\[
\mathcal L(F)=\frac1n\sum_{i=1}^n\ell(Y_i,F(X_i)),
\]
the negative functional gradient evaluated at the data is the pseudo-response
\[
r_i=-\frac{\partial}{\partial u}\ell(Y_i,u)
\bigg|_{u=F(X_i)}.
\]
Gradient boosting selects \(h_t\in\mathcal H\) that approximates
\(r=(r_1,\ldots,r_n)\) and updates
\(F_t=F_{t-1}+\nu\alpha_th_t\).
\end{proposition}

\begin{proof}
For a direction \(h\),
\[
\left.\frac{\mathrm{d}}{\mathrm{d}\alpha}
\mathcal L(F+\alpha h)\right|_{\alpha=0}
=\frac1n\sum_i
\partial_2\ell(Y_i,F(X_i))h(X_i)
=-\frac1n\sum_ir_ih(X_i).
\]
Maximizing correlation with \(r\) therefore chooses the steepest available descent direction in the span of weak learners.
\end{proof}

\begin{example}\label{example-functional-gradient-descent}
For squared loss,
\(r_i=Y_i-F(X_i)\), so each tree or weak learner fits current residuals.
For logistic deviance with \(Y\in\{0,1\}\) and probability
\(p_F=(1+e^{-F})^{-1}\), \(r_i=Y_i-p_F(X_i)\), the usual likelihood score residual.
\end{example}

### Stagewise paths and \(\ell^1\) geometry

When \(\mathcal H=\{\pm h_1,\ldots,\pm h_M\}\), an additive model is
\(F=\sum_j\beta_jh_j\). Infinitesimal forward stagewise updates change one coefficient at a time in its descent direction. Under positive-cone conditions, this path coincides with the Lasso path; more generally it is a monotone \(\ell^1\)-regularized path. The number of rounds and shrinkage \(\nu\) control the path length \(\sum_j|\beta_j|\).

### Maximum margin as an implicit limit

\begin{theorem}\label{theorem-maximum-margin-as-an-implicit-limit}
For a finite dictionary and separable data, let \(\beta_c\) minimize the sum of exponential losses subject to \(\|\beta\|_1\le c\). As \(c\to\infty\), \(\|\beta_c\|_1\to\infty\) and each limiting normalized direction solves
\[
\max_{\|\beta\|_1\le1}\min_i y_i\sum_j\beta_jh_j(x_i).
\]
Uniqueness gives convergence.
\end{theorem}

\begin{proof}
Write \(m(u)=\min_i y_iF_u(x_i)\), \(\rho=\max_{\|u\|_1\le1}m(u)>0\) by separability and compactness. For \(u_c=\beta_c/c\), compare to a maximizing direction \(v\). The sum of exponentials lies between its largest term and \(n\) times that term, so
\[
e^{-cm(u_c)}\le L(\beta_c)\le L(cv)\le ne^{-c\rho}.
\]
Hence \(\rho-(\log n)/c\le m(u_c)\le\rho\). Every limit point maximizes the margin. Since \(m(u_c)\le\rho\|u_c\|_1\), the norm tends to one. With a unique maximizer compactness implies convergence and normalizing by \(\|\beta_c\|_1\) gives the same limit. This argument concerns constrained minimizers. Individual boosting updates need a separate convergence argument.
\end{proof}

### Margin-distribution generalization

\begin{theorem}\label{theorem-margin-distribution-generalization}
For binary weak learners of VC dimension \(1\le d\le n\) and \(Y\in\{-1,1\}\), with probability at least \(1-\delta\) every finite combination \(F\) of coefficient norm \(\|\beta\|_1\le1\) satisfies simultaneously for \(0<\theta\le1\)
\[
P(YF(X)\le0)\le P_n(YF(X)\le\theta)
+\frac C\theta\sqrt{\frac{d\log(en/d)+\log(2/\delta)}n}.
\]
\end{theorem}

\begin{proof}
For a fixed threshold \(a\), use the ramp equal to one at nonpositive margin, zero at margin at least \(a\), and linear between. It dominates classification error, is \(1/a\)-Lipschitz and its empirical mean is at most the frequency of margins at most \(a\). Symmetrization, contraction after subtracting the value at zero, and bounded differences give an upper error term \(4\mathfrak R_n(\mathcal H_\pm)/a+\sqrt{\log(1/\eta)/(2n)}\) with failure probability \(\eta\).

Here \(\mathcal H_\pm\) includes both signs and zero, because a linear functional over the coefficient ball takes its supremum at a signed vertex or zero. Multiplication by the fixed labels preserves the sign law. On \(n\) points Sauer bounds the trace count by \(1+2(en/d)^d\), so Massart bounds the complexity by \(\sqrt{2\log(1+2(en/d)^d)/n}\).

Use \(a=2^{-k}\) for \(k\ge0\) and \(\eta=\delta 2^{-k-1}\). Summing failure probabilities costs \(\delta\). For any \(0<\theta\le1\) take \(\theta/2<a\le\theta\). Increasing the empirical threshold can only increase its frequency, and \(\sqrt{k+1}\le 2^k\le2/\theta\) absorbs the confidence cost.
\end{proof}

### Noise sensitivity and robust alternatives

\begin{remark}\label{remark-noise-sensitivity-and-robust-alternatives}
Exponential loss assigns unbounded weight to large negative margins, so a persistently mislabeled point can dominate late rounds. Logistic loss grows only linearly in the negative tail, and truncated or robust boosting losses limit this leverage. Shrinkage, tree-depth control, subsampling, and early stopping are therefore not merely computational conveniences; they alter statistical robustness.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With weighted error \(1/4\), the usual binary exponential-loss coefficient is \(\log3/2\). Misclassified observations gain three times the relative weight of correctly classified ones.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the total error-group mass after normalization.

\begin{hint}
Compare the two group weights.
\end{hint}

\begin{solution}
The new odds are the old odds \(1/3\) multiplied by three. Equal odds give mass one half.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hastie, Tibshirani and Friedman, *The Elements of Statistical Learning*, 2nd ed., Chapter 10 on boosting.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
