---
layout: note-detail
breadcrumb_child_label_en: "13. Support vector machines"
breadcrumb_child_label_fr: "13. Machines à vecteurs de support"
breadcrumb_child_label_zh: "13. 支持向量机"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/kernel-methods-and-rkhs/"
note_next_url: "/notes/statistical-learning/high-dimensional-sparsity/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Identify support vectors in one dimension.
{: .note-learning-goal}

Support vector machines combine a convex margin loss with norm regularization. Their geometry is separation by a maximum-margin hyperplane in a feature space.

### Hard-margin geometry

When the data are linearly separable, the SVM chooses the separating hyperplane with largest geometric margin.

\begin{definition}\label{definition-hard-margin-geometry}
For \(y_i\in\{-1,1\}\), the hard-margin problem is
\[
\min_{w,b}\frac12\|w\|_2^2
\quad\text{subject to}\quad
y_i(\langle w,x_i\rangle+b)\ge1,\ i=1,\ldots,n.
\]
The geometric margin is \(1/\|w\|_2\).
\end{definition}

\begin{proposition}\label{proposition-hard-margin-geometry}
Minimizing \(\|w\|_2\) under the normalized constraints maximizes the minimum geometric margin.
\end{proposition}

\begin{proof}
The constraints force the functional margin to be at least \(1\). The corresponding geometric margin is at least \(1/\|w\|_2\). Rescaling \((w,b)\) changes functional margins and \(\|w\|\) by the same factor, so the normalization is harmless and minimizing \(\|w\|\) maximizes the normalized geometric margin.
\end{proof}

### Soft-margin objective

Nonseparable data require slack or, equivalently, hinge loss.

\begin{definition}\label{definition-soft-margin-objective}
The soft-margin SVM solves
\[
\min_{w,b}\frac1n\sum_{i=1}^n(1-y_i(\langle w,x_i\rangle+b))_+
+\lambda\|w\|_2^2.
\]
\end{definition}

\begin{remark}\label{remark-soft-margin-objective}
The hinge loss is zero beyond margin \(1\), linear for margin violations, and convex. This shape makes only some observations active in the optimum.
\end{remark}

### Dual problem and support vectors

The dual reveals the kernelization and the role of support vectors.

\begin{theorem}\label{theorem-dual-problem-and-support-vectors}
For the hard-margin linear SVM, the dual is
\[
\max_{\alpha_i\ge0}\sum_i\alpha_i-\frac12\sum_{i,j}\alpha_i\alpha_jy_iy_j\langle x_i,x_j\rangle
\quad\text{subject to}\quad
\sum_i\alpha_iy_i=0.
\]
At optimum, \(w=\sum_i\alpha_iy_ix_i\).
\end{theorem}

\begin{proof}
Form the Lagrangian
\[
L(w,b,\alpha)=\frac12\|w\|^2-\sum_i\alpha_i\{y_i(\langle w,x_i\rangle+b)-1\}.
\]
Stationarity in \(w\) gives \(w=\sum_i\alpha_iy_ix_i\); stationarity in \(b\) gives \(\sum_i\alpha_iy_i=0\). Substituting these conditions into the Lagrangian gives the dual objective.
\end{proof}

### Generalization through norm and margin

The SVM bound is a margin bound for a norm-bounded linear class.

\begin{proposition}\label{proposition-generalization-through-norm-and-margin}
If \(\|x\|_2\le R\) and \(\|w\|_2\le B\), the Rademacher complexity of linear scores \(x\mapsto\langle w,x\rangle\) is at most \(BR/\sqrt n\).
\end{proposition}

\begin{proof}
By the linear-class formula,
\[
\widehat{\mathfrak R}_n\le \frac{B}{n}\mathbb E_\varepsilon\left\|\sum_i\varepsilon_ix_i\right\|_2.
\]
Jensen's inequality and independence of the signs give
\[
\mathbb E_\varepsilon\left\|\sum_i\varepsilon_ix_i\right\|_2
\le \left(\sum_i\|x_i\|_2^2\right)^{1/2}\le R\sqrt n.
\]
\end{proof}

### Primal soft-margin formulation

\begin{proposition}\label{proposition-primal-soft-margin-formulation}
The constrained problem
\[
\min_{w,b,\xi\ge0}\frac12\|w\|_2^2+C\sum_{i=1}^n\xi_i
\quad\text{subject to}\quad
y_i(w^\top x_i+b)\ge1-\xi_i
\]
is equivalent to
\[
\min_{w,b}\frac12\|w\|_2^2+
C\sum_{i=1}^n(1-y_i(w^\top x_i+b))_+.
\]
\end{proposition}

\begin{proof}
For fixed \(w,b\), feasibility requires
\(\xi_i\ge\max\{0,1-y_i(w^\top x_i+b)\}\). Since the objective increases in every \(\xi_i\), each slack is set to this smallest value.
\end{proof}

### Soft-margin dual and KKT structure

\begin{theorem}\label{theorem-soft-margin-dual-and-kkt-structure}
The soft-margin dual is
\[
\max_{\alpha\in\mathbb R^n}
\mathbf1^\top\alpha-\frac12\alpha^\top Q\alpha
\quad\text{subject to}\quad
0\le\alpha_i\le C,\quad y^\top\alpha=0,
\]
where \(Q_{ij}=y_iy_jx_i^\top x_j\). At any primal-dual optimum,
\[
w=\sum_i\alpha_iy_ix_i,
\]
and
\[
\begin{cases}
\alpha_i=0&\Rightarrow y_if(x_i)\ge1,\\
0<\alpha_i<C&\Rightarrow y_if(x_i)=1,\\
\alpha_i=C&\Rightarrow y_if(x_i)\le1.
\end{cases}
\]
\end{theorem}

\begin{proof}
Introduce multipliers
\(\alpha_i\ge0\) for the margin constraints and \(\mu_i\ge0\) for
\(\xi_i\ge0\). Stationarity gives
\(w=\sum_i\alpha_iy_ix_i\), \(y^\top\alpha=0\), and
\(C-\alpha_i-\mu_i=0\), hence \(0\le\alpha_i\le C\).
Substitution yields the dual. Complementary slackness,
\(\alpha_i\{y_if(x_i)-1+\xi_i\}=0\) and \(\mu_i\xi_i=0\),
gives the three cases.
\end{proof}

Only observations with \(\alpha_i>0\) enter the fitted normal vector; these are the support vectors. Points strictly beyond margin one have \(\alpha_i=0\) and can move slightly without changing the solution.

### Kernelized SVM

\begin{corollary}\label{corollary-kernelized-svm}
Replacing
\(x_i^\top x_j\) in the dual by any positive-definite kernel
\(K(x_i,x_j)\) produces the RKHS classifier
\[
f(x)=\sum_{i=1}^n\alpha_iy_iK(x_i,x)+b.
\]
\end{corollary}

\begin{proof}
In the feature space
\(K(x,x')=\langle\Phi(x),\Phi(x')\rangle\), the preceding dual derivation is unchanged with \(x_i\) replaced by \(\Phi(x_i)\). The stationarity equation becomes
\(w=\sum_i\alpha_iy_i\Phi(x_i)\), and evaluation against \(\Phi(x)\) gives the formula.
\end{proof}

### Hard-margin uniqueness

\begin{proposition}\label{proposition-hard-margin-uniqueness}
If the hard-margin problem is feasible, its normal vector \(w\) is unique, although the intercept \(b\) need not be unique.
\end{proposition}

\begin{proof}
The feasible set in \((w,b)\) is convex and the objective is strictly convex in \(w\). If two optimal solutions had distinct \(w_1,w_2\), their midpoint would be feasible and would have strictly smaller squared norm, contradicting optimality. Strict convexity does not involve \(b\), so different intercepts can occur in degenerate configurations.
\end{proof}

### Population consistency of hinge regularization

\begin{theorem}\label{theorem-population-consistency-of-hinge-regularization}
Let \(K\) be universal on a compact
\(\mathcal X\), let \(\lambda_n\downarrow0\), and suppose
\(n\lambda_n\to\infty\). Under bounded-kernel and measurability conditions, an RKHS hinge-loss SVM is Bayes-risk consistent:
\[
R_{01}(\widehat f_n)-R_{01}^*\xrightarrow{P}0.
\]
\end{theorem}

\begin{proof}
Use the minimizer of empirical hinge loss plus \(\lambda_n\|f\|_K^2\) with no unpenalized intercept. Comparison with zero bounds its norm by \(\lambda_n^{-1/2}\). For \(K(x,x)\le C^2\), the signed average over this ball has expected supremum at most \(C/\sqrt{n\lambda_n}\) by duality and \(E_\epsilon\|\sum\epsilon_i K_{X_i}\|^2=\sum K(X_i,X_i)\). Center the hinge at its value at zero. Symmetrization and Lipschitz contraction bound the expected uniform absolute deviation by at most \(4C/\sqrt{n\lambda_n}\), which vanishes. Call the deviation \(D_n\).

For any fixed RKHS function \(g\), optimality and the deviation bound give \(R_h(\widehat f_n)\le R_h(g)+2D_n+\lambda_n\|g\|_K^2\) eventually. On a compact metric space continuous functions are dense in \(L^1(P_X)\) by regularity. Approximate the Bayes sign by one of these and then uniformly by an RKHS function using universality.

The hinge risk error is bounded by the sum of the two approximation errors. Thus the hinge excess tends to zero in probability. Conditionally the minimum hinge risk is \(2\min(\eta,1-\eta)\), and a wrong sign has conditional hinge risk at least one. Its hinge excess covers the classification excess \(|2\eta-1|\), proving the assertion.
\end{proof}

### Leave-one-out support-vector bound

\begin{proposition}\label{proposition-leave-one-out-support-vector-bound}
In a separable hard-margin problem with unique full and reduced classifiers whenever a non-support point is removed, a training point that is not a support vector cannot become a leave-one-out error when removed. Consequently, the leave-one-out error count is at most the number of support vectors.
\end{proposition}

\begin{proof}
Let \(j\) have dual multiplier zero at an optimal primal-dual pair. Remove its multiplier. The remaining multipliers are nonnegative and still satisfy \(\sum_{i\ne j}y_i\alpha_i=0\). Neither the linear sum nor the quadratic term in the dual objective changes. The full classifier remains primal feasible and its objective is unchanged. Thus the reduced primal and dual candidates have equal values, which by weak duality proves both optimal. Uniqueness of the reduced classifier gives the same decision on the omitted point. Its original signed margin was at least one. Only indices with a positive multiplier can therefore cause an error.
\end{proof}

### Multiclass extensions

One-versus-rest and one-versus-one schemes reduce multiclass learning to binary SVMs but can produce incompatible scores. A direct Crammer-Singer formulation solves
\[
\min_{w_1,\ldots,w_K}\frac\lambda2\sum_k\|w_k\|^2+
\frac1n\sum_i
\max_{k\ne y_i}\{1+w_k^\top x_i-w_{y_i}^\top x_i\}_+.
\]
Its loss is convex and upper-bounds multiclass zero-one error. Calibration, however, depends on the precise multiclass surrogate and cannot be inferred solely from convexity.

### What the margin parameter controls

The SVM tuning constant simultaneously governs norm, empirical hinge error, and the set of support vectors. A very large \(C\) prioritizes fitting margin violations and can be unstable under label noise; a small \(C\) permits violations and shrinks the RKHS norm. Proper tuning balances approximation, estimation, and robustness rather than seeking the largest training margin in isolation.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For negative point \(-1\) and positive point 3, the hard-margin midpoint is one. Solving \(-w+b=-1,3w+b=1\) gives \(w=1/2,b=-1/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Add a positive point at 5. Is the old fit optimal?

\begin{hint}
Check feasibility and the old lower bound.
\end{hint}

\begin{solution}
Its new score is two, satisfying the constraint. The old constraints still require \(4w\ge2\). The fit attains that minimum norm, so it remains optimal.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hastie, Tibshirani and Friedman, *The Elements of Statistical Learning*, 2nd ed., Chapters 3, 5 and 12 on shrinkage, kernels and support vector machines.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
