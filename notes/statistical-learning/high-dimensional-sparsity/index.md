---
layout: note-detail
breadcrumb_child_label_en: "14. High-dimensional sparsity"
breadcrumb_child_label_fr: "14. Parcimonie en grande dimension"
breadcrumb_child_label_zh: "14. 高维稀疏性"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/support-vector-machines/"
note_next_url: "/notes/statistical-learning/model-selection-and-aggregation/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Compare prediction with support identification.
{: .note-learning-goal}

High-dimensional learning is possible when the target has low effective complexity, such as sparsity, even if the ambient dimension exceeds the sample size.

### Sparse linear model

The canonical example is linear regression with many covariates but few active coefficients.

\begin{definition}\label{definition-sparse-linear-model}
In the linear model \(y=X\beta^*+\xi\), the vector \(\beta^*\in\mathbb R^p\) is \(s\)-sparse if \(|S|=s\) for \(S=\{j:\beta_j^*\ne0\}\). The Lasso estimator solves
\[
\hat\beta\in\operatorname*{argmin}_{\beta\in\mathbb R^p}
\left\{\frac{1}{2n}\|y-X\beta\|_2^2+\lambda\|\beta\|_1\right\}.
\]
\end{definition}

\begin{remark}\label{remark-sparse-linear-model}
The \(\ell^1\) norm is convex but has corners aligned with coordinate sparsity. That geometry is why it can select sparse solutions.
\end{remark}

### Basic inequality

Most Lasso theory begins with one deterministic inequality.

\begin{lemma}\label{lemma-basic-inequality}
Let \(\Delta=\hat\beta-\beta^*\). If \(\lambda\ge 2\|X^\top\xi/n\|_\infty\), then
\[
\frac1{2n}\|X\Delta\|_2^2+\frac{\lambda}{2}\|\Delta_{S^c}\|_1
\le \frac{3\lambda}{2}\|\Delta_S\|_1.
\]
\end{lemma}

\begin{proof}\label{proof-1}
Optimality of \(\hat\beta\) compared with \(\beta^*\) gives
\[
\frac1{2n}\|X\Delta\|_2^2
\le \frac{\xi^\top X\Delta}{n}+\lambda(\|\beta^*\|_1-\|\hat\beta\|_1).
\]
The stochastic term is bounded by \((\lambda/2)\|\Delta\|_1\). Since \(\beta^*_{S^c}=0\),
\[
\|\beta^*\|_1-\|\hat\beta\|_1\le \|\Delta_S\|_1-\|\Delta_{S^c}\|_1.
\]
Combining terms gives the displayed inequality.
\end{proof}

### Restricted eigenvalues

Prediction and estimation rates require curvature on sparse cones, not on all of \(\mathbb R^p\).

\begin{definition}\label{definition-restricted-eigenvalues}
A restricted eigenvalue condition holds with constant \(\kappa>0\) if
\[
\frac{\|X\Delta\|_2}{\sqrt n}\ge \kappa\|\Delta_S\|_2
\]
for all \(\Delta\) satisfying \(\|\Delta_{S^c}\|_1\le3\|\Delta_S\|_1\).
\end{definition}

\begin{theorem}\label{theorem-restricted-eigenvalues}
Under the basic-inequality event and the restricted eigenvalue condition,
\[
\frac1n\|X(\hat\beta-\beta^*)\|_2^2\lesssim \frac{\lambda^2s}{\kappa^2},
\qquad
\|\hat\beta-\beta^*\|_1\lesssim \frac{\lambda s}{\kappa^2}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
The basic inequality implies the cone condition \(\|\Delta_{S^c}\|_1\le3\|\Delta_S\|_1\). Then \(\|\Delta_S\|_1\le\sqrt s\|\Delta_S\|_2\le \sqrt s\,\|X\Delta\|_2/(\sqrt n\kappa)\). Substitute this into the basic inequality and solve for \(\|X\Delta\|_2^2/n\). The \(\ell^1\) bound follows by combining the cone condition with the resulting \(\ell^2\) bound on \(\Delta_S\).
\end{proof}

### Choice of penalty

The penalty level must dominate noise correlations with all covariates.

\begin{proposition}\label{proposition-choice-of-penalty}
If columns of \(X\) have empirical norm at most \(1\) and \(\xi_i\) are sub-Gaussian with scale \(\sigma\), then
\[
\left\|X^\top\xi/n\right\|_\infty
=O_P\left(\sigma\sqrt{\frac{\log p}{n}}\right).
\]
\end{proposition}

\begin{proof}\label{proof-3}
For each coordinate, \(X_j^\top\xi/n\) is sub-Gaussian with scale at most \(\sigma/\sqrt n\). A union bound over \(p\) coordinates gives the \(\sqrt{\log p/n}\) maximum scale.
\end{proof}

### Compatibility and restricted curvature

\begin{definition}\label{definition-compatibility-and-restricted-curvature}
For \(L\ge1\) and
\(S\subset\{1,\ldots,p\}\), the compatibility constant is
\[
\phi^2(L,S)=
\min_{\substack{\Delta\ne0\\
\|\Delta_{S^c}\|_1\le L\|\Delta_S\|_1}}
\frac{|S|\|X\Delta\|_2^2}
{n\|\Delta_S\|_1^2}.
\]
It is weaker than a restricted eigenvalue condition because it controls
\(\|\Delta_S\|_1\), not the full Euclidean norm.
\end{definition}

\begin{theorem}\label{theorem-compatibility-and-restricted-curvature}
On the event
\(\lambda\ge2\|X^\top\xi/n\|_\infty\), if
\(\phi(3,S)>0\), then
\[
\frac1n\|X\Delta\|_2^2+\lambda\|\Delta\|_1
\le C\frac{\lambda^2s}{\phi^2(3,S)}
\]
for a universal constant \(C\).
\end{theorem}

\begin{proof}\label{proof-4}
The basic inequality gives the cone
\(\|\Delta_{S^c}\|_1\le3\|\Delta_S\|_1\) and
\[
\frac1{2n}\|X\Delta\|^2+\frac\lambda2\|\Delta_{S^c}\|_1
\le\frac{3\lambda}{2}\|\Delta_S\|_1.
\]
Compatibility yields
\(\|\Delta_S\|_1\le
\sqrt{s}\|X\Delta\|/(\sqrt n\,\phi)\).
Apply \(2ab\le a^2+b^2\) to absorb half of the prediction term. The resulting bound on \(\|X\Delta\|^2/n\), together with the cone inequality, controls \(\lambda\|\Delta\|_1\).
\end{proof}

### Gaussian penalty calibration

\begin{proposition}\label{proposition-gaussian-penalty-calibration}
Suppose
\(\xi\sim N(0,\sigma^2I_n)\) and
\(\|X_j\|_2^2/n\le1\). Then for every \(\delta\in(0,1)\),
\[
P\!\left(
\left\|\frac{X^\top\xi}{n}\right\|_\infty
\le\sigma\sqrt{\frac{2\log(2p/\delta)}{n}}
\right)\ge1-\delta.
\]
\end{proposition}

\begin{proof}\label{proof-5}
Each coordinate is centered normal with variance at most \(\sigma^2/n\). The Gaussian tail bound and a union bound over both signs and \(p\) coordinates give the display.
\end{proof}

### Slow and fast oracle inequalities

\begin{theorem}\label{theorem-slow-and-fast-oracle-inequalities}
Without a restricted-eigenvalue assumption, on the penalty event the Lasso satisfies for every comparator \(\beta\),
\[
\frac1n\|X\widehat\beta-X\beta^*\|_2^2
\le
\frac1n\|X\beta-X\beta^*\|_2^2
4\lambda\|\beta\|_1.
\]
This is a slow-rate oracle inequality. Restricted curvature converts the linear penalty term into the fast term
\(\lambda^2|S|/\kappa^2\).
\end{theorem}

\begin{proof}\label{proof-6}
Compare the penalized objective at
\(\widehat\beta\) and \(\beta\), expand \(Y=X\beta^*+\xi\), and bound
\(2\xi^\top X(\widehat\beta-\beta)/n\) by
\(\lambda\|\widehat\beta-\beta\|_1\). Triangle inequalities then leave at most a constant times \(\lambda\|\beta\|_1\). No conversion of \(\ell^1\)-error to prediction error is used, which is why no design condition is needed and why the rate is slower.
\end{proof}

### Prediction is easier than support recovery

\begin{example}[Counterexample]\label{example-counterexample}
If two columns are identical,
\(X_1=X_2\), then the distributions induced by
\((\beta_1,\beta_2)=(a,0)\) and \((0,a)\) are identical. Prediction of
\(X\beta\) may be exact, but no procedure can identify which variable is active. Thus prediction rates require only curvature on identifiable directions; exact support recovery requires stronger nonredundancy and signal conditions.
\end{example}

### Group sparsity

\begin{definition}\label{definition-group-sparsity}
Given a partition
\(\mathcal G\) of coordinates, the group Lasso solves
\[
\min_\beta\frac1{2n}\|Y-X\beta\|_2^2+
\lambda\sum_{g\in\mathcal G}w_g\|\beta_g\|_2.
\]
Its dual norm is
\(\max_g\|u_g\|_2/w_g\), so the penalty event controls the maximum groupwise noise correlation.
\end{definition}

\begin{proposition}\label{proposition-group-sparsity}
For disjoint groups assume \(Y=X\beta^*+\epsilon\), \(\epsilon\sim N(0,\sigma^2 I)\), and \(\|X_g\|_{\rm op}\le\sqrt n\). Set \(\lambda=4\sigma/\sqrt n\) and \(w_g^2=|g|+\log(|\mathcal G|/\delta)\) for \(0<\delta<1\). Let \(S\) be the active groups. Assume \(\|Xv\|/\sqrt n\ge\kappa\|v_S\|\) with \(\kappa>0\) whenever the weighted inactive norm is at most three times its active counterpart. With probability at least \(1-\delta\),
\[
\|X(\widehat\beta-\beta^*)\|^2/n\le\frac{144\sigma^2}{\kappa^2 n}
\{\textstyle\sum_{g\in S}|g|+|S|\log(|\mathcal G|/\delta)\}.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-group-sparsity}
Write \(D=\|X\Delta\|/\sqrt n\) for \(\Delta=\widehat\beta-\beta^*\), and \(J_A=\sum_{g\in A}w_g\|\Delta_g\|\). For each block the normalized noise correlation is a Gaussian vector with covariance bounded by \(\sigma^2 I/n\). Its squared norm is dominated by \(\sigma^2\chi^2_{|g|}/n\). Since \(E e^{\chi_k^2/4}=2^{k/2}\), Markov and a union bound give \(\|X_g^\top\epsilon/n\|\le\lambda w_g/2\) for all groups with probability at least \(1-\delta\).

Expand the objective at \(\beta^*\). Cauchy–Schwarz and the triangle inequality give \(D^2/2\le\lambda(J_S+J_{S^c})/2+\lambda(J_S-J_{S^c})\). Thus \(J_{S^c}\le3J_S\) and \(D^2\le3\lambda J_S\). Use the restricted inequality on this cone to obtain \(D^2\le 3\lambda D\sqrt{\sum_{g\in S}w_g^2}/\kappa\). Divide if \(D>0\) and square. At \(D=0\) the bound already holds.
\end{proof}

The first term estimates coefficients within active groups; the second searches over groups. This decomposition generalizes the scalar sparse complexity \(s\log(p/s)\).

### Debiasing a Lasso coordinate

\begin{definition}\label{definition-debiasing-a-lasso-coordinate}
Let
\(\widehat\Sigma=X^\top X/n\), and let \(\widehat\Theta_j\) approximate the
\(j\)th column of \(\widehat\Sigma^{-1}\), often by nodewise Lasso. The debiased estimator is
\[
\widetilde\beta_j
=\widehat\beta_j+
\widehat\Theta_j^\top X^\top(Y-X\widehat\beta)/n.
\]
\end{definition}

\begin{proposition}\label{proposition-debiasing-a-lasso-coordinate}
Its exact decomposition is
\[
\widetilde\beta_j-\beta_j^*
=
\widehat\Theta_j^\top X^\top\xi/n+
(e_j^\top-\widehat\Theta_j^\top\widehat\Sigma)
(\widehat\beta-\beta^*).
\]
If the second term is \(o_P(n^{-1/2})\), then conditional Gaussian or central-limit arguments make the first term asymptotically normal.
\end{proposition}

\begin{proof}\label{proof-7}
Substitute
\(Y-X\widehat\beta=\xi-X(\widehat\beta-\beta^*)\) into the definition and collect terms. The identity separates the leading score from the inverse-covariance approximation remainder.
\end{proof}

Support recovery conditions are treated separately on the page about <a href="{{ '/notes/statistical-learning/compatibility-irrepresentability-support-recovery/' | relative_url }}">compatibility and irrepresentability</a>; minimax optimality appears on the final page.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If \(x_1=x_2\), the coefficient pairs \((1,0)\) and \((0,1)\) give identical predictions and equal absolute penalties. No fitted-value comparison can distinguish them.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the penalty on the whole segment joining them.

\begin{hint}
Parameterize by \(t\in[0,1]\).
\end{hint}

\begin{solution}
The vector \((t,1-t)\) has absolute norm \(t+1-t=1\). Its fit is always \(x_1\), so the penalized objective is constant there.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hastie, Tibshirani and Friedman, *The Elements of Statistical Learning*, 2nd ed., Chapters 3, 5 and 12 on shrinkage, kernels and support vector machines.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
