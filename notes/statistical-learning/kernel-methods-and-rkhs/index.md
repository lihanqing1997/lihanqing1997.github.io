---
layout: note-detail
breadcrumb_child_label_en: "12. Kernel methods and RKHS"
breadcrumb_child_label_fr: "12. Méthodes à noyaux et RKHS"
breadcrumb_child_label_zh: "12. 核方法与 RKHS"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/regularization/"
note_next_url: "/notes/statistical-learning/support-vector-machines/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Use the reproducing property.
{: .note-learning-goal}

Kernel methods turn nonlinear prediction into linear prediction in a Hilbert space. The RKHS norm supplies both geometry and regularization.

### Reproducing kernels

A positive definite kernel defines a Hilbert space of functions in which evaluation is continuous.

\begin{definition}\label{definition-reproducing-kernels}
A symmetric function \(K:\mathcal X\times\mathcal X\to\mathbb R\) is positive definite if
\[
\sum_{i,j=1}^m a_ia_jK(x_i,x_j)\ge0
\]
for all finite choices. Its RKHS \(\mathcal H_K\) satisfies the reproducing property
\[
f(x)=\langle f,K_x\rangle_{\mathcal H_K},\qquad K_x(\cdot)=K(x,\cdot).
\]
\end{definition}

\begin{proposition}\label{proposition-reproducing-kernels}
For every \(x\), \(|f(x)|\le \|f\|_{\mathcal H_K}\sqrt{K(x,x)}\).
\end{proposition}

\begin{proof}
Apply Cauchy-Schwarz to the reproducing identity:
\[
|f(x)|=|\langle f,K_x\rangle|\le\|f\|_{\mathcal H_K}\|K_x\|_{\mathcal H_K}.
\]
The norm of \(K_x\) is \(\sqrt{\langle K_x,K_x\rangle}=\sqrt{K(x,x)}\).
\end{proof}

### Representer theorem

Regularized empirical problems in an RKHS reduce to finite-dimensional coefficient problems.

\begin{theorem}\label{theorem-representer-theorem}
Let \(J(f)=\Phi(\|f\|_{\mathcal H_K})\) with \(\Phi\) strictly increasing. Any minimizer of
\[
\sum_{i=1}^n \ell(f(x_i),y_i)+\lambda J(f)
\]
over \(\mathcal H_K\) lies in \(\operatorname{span}\{K_{x_1},\ldots,K_{x_n}\}\).
\end{theorem}

\begin{proof}
Decompose \(f=f_S+f_\perp\), where \(f_S\) lies in the data span and \(f_\perp\) is orthogonal to it. The reproducing property gives \(f(x_i)=\langle f,K_{x_i}\rangle=\langle f_S,K_{x_i}\rangle\), so the empirical loss depends only on \(f_S\). Meanwhile \(\|f\|^2=\|f_S\|^2+\|f_\perp\|^2\), and the strictly increasing penalty is minimized by \(f_\perp=0\).
\end{proof}

### Kernel ridge regression

For squared loss, the representer theorem gives an explicit linear system.

\begin{proposition}\label{proposition-kernel-ridge-regression}
Kernel ridge regression solves
\[
\min_{f\in\mathcal H_K}\frac1n\sum_{i=1}^n(y_i-f(x_i))^2+\lambda\|f\|_{\mathcal H_K}^2.
\]
Writing \(f(\cdot)=\sum_i\alpha_iK(x_i,\cdot)\), the coefficients satisfy
\[
(K_n+n\lambda I)\alpha=y,
\]
where \((K_n)_{ij}=K(x_i,x_j)\).
\end{proposition}

\begin{proof}
Substitute the representer expansion. The fitted vector is \(K_n\alpha\), and the RKHS norm is \(\alpha^\top K_n\alpha\). Differentiating
\[
n^{-1}\|y-K_n\alpha\|_2^2+\lambda\alpha^\top K_n\alpha
\]
and using symmetry of \(K_n\) gives \(K_n(K_n+n\lambda I)\alpha=K_ny\). The displayed normal equation follows on the range of \(K_n\), with the regularized solution selecting the canonical representative.
\end{proof}

### Effective dimension

Kernel rates depend on the spectrum of the kernel operator, not only on ambient dimension.

\begin{definition}\label{definition-effective-dimension}
For kernel integral operator \(T\) and regularization \(\lambda>0\), the effective dimension is
\[
\mathcal N(\lambda)=\operatorname{tr}\{T(T+\lambda I)^{-1}\}.
\]
\end{definition}

\begin{remark}\label{remark-effective-dimension}
Fast eigenvalue decay means the RKHS behaves like a low-dimensional space at the resolution \(\lambda\). This quantity appears in variance terms for kernel ridge regression.
\end{remark}

### Moore-Aronszajn construction

\begin{theorem}\label{theorem-moore-aronszajn-construction}
Every positive-definite kernel
\(K\) is the reproducing kernel of a unique Hilbert space of functions on
\(\mathcal X\).
\end{theorem}

\begin{proof}
Begin with the vector space
\[
\mathcal H_0=\left\{\sum_{i=1}^ma_iK_{x_i}:m<\infty\right\}
\]
and define
\[
\left\langle\sum_ia_iK_{x_i},\sum_jb_jK_{y_j}\right\rangle
=\sum_{i,j}a_ib_jK(x_i,y_j).
\]
Positive definiteness makes this a positive semidefinite form; quotient by its null space and complete. For finite sums,
\(\langle f,K_x\rangle=f(x)\), and continuity extends this identity to the completion. If two RKHSs have kernel \(K\), the map sending finite kernel sums in one to the same sums in the other is an isometry on dense subspaces, hence extends uniquely.
\end{proof}

### Feature maps and kernel operations

\begin{proposition}\label{proposition-feature-maps-and-kernel-operations}
A function \(K\) is positive definite if and only if there is a Hilbert space \(\mathcal H\) and feature map
\(\Phi:\mathcal X\to\mathcal H\) such that
\(K(x,x')=\langle\Phi(x),\Phi(x')\rangle_{\mathcal H}\).
\end{proposition}

\begin{proof}
If a feature map exists, every Gram quadratic form is the squared norm of \(\sum_i a_i\Phi(x_i)\). Conversely, take \(\mathcal H=\mathcal H_K\) and \(\Phi(x)=K_x\); then the reproducing property gives
\(\langle K_x,K_{x'}\rangle=K(x,x')\).
\end{proof}

\begin{example}[Examples]\label{example-examples}
The linear kernel \(K(x,x')=x^\top x'\) recovers linear prediction.
The degree-\(m\) polynomial kernel \((c+x^\top x')^m\) corresponds to all monomials up to degree \(m\) with explicit weights.
The Gaussian kernel
\(K_\sigma(x,x')=\exp\{-\|x-x'\|_2^2/(2\sigma^2)\}\)
has an infinite-dimensional feature space and is universal on compact subsets of \(\mathbb R^p\).
\end{example}

### Mercer expansion

\begin{theorem}\label{theorem-mercer-expansion}
Let \(\mathcal X\) be compact metric, \(K\) a continuous real symmetric positive semidefinite kernel, and \(P_X\) a Borel probability with full support. The integral operator
\[
(Tf)(x)=\int K(x,x')f(x')\,P_X(\mathrm{d}x')
\]
is compact, positive, and self-adjoint on \(L^2(P_X)\). There are eigenpairs
\((\mu_j,\varphi_j)\) indexed over the positive eigenvalues \(\mu_j>0\), with multiplicities and orthonormal eigenfunctions, such that
\[
K(x,x')=\sum_{j\ge1}\mu_j\varphi_j(x)\varphi_j(x')
\]
uniformly under the standard Mercer assumptions, and
\[
\mathcal H_K=
\left\{f=\sum_jf_j\varphi_j:
\sum_{\mu_j>0}\frac{f_j^2}{\mu_j}<\infty\right\},
\quad
\|f\|_{\mathcal H_K}^2=\sum_j\frac{f_j^2}{\mu_j}.
\]
\end{theorem}

\begin{proof}
Let \(J:\mathcal H_K\to L^2(P_X)\) send a function to its equivalence class. Continuity of \(x\mapsto K_x\) follows by expanding \(\|K_x-K_y\|^2=K(x,x)+K(y,y)-2K(x,y)\). The reproducing formula now gives a uniformly bounded equicontinuous unit ball. Arzelà–Ascoli makes \(J\) compact and full support makes it injective, since a continuous function nonzero somewhere is nonzero on an open set of positive mass. Evaluating the adjoint against \(K_x\) shows \(T=JJ^*\), proving all three operator properties.

Apply the compact self-adjoint spectral theorem. The positive modes have continuous representatives \(\varphi_j=T\varphi_j/\mu_j\). Set \(e_j=J^*\varphi_j/\sqrt{\mu_j}\). Taking inner products shows these vectors are orthonormal. A vector orthogonal to all of them has image under \(J\) orthogonal to all positive modes and also to \(\ker T=\ker J^*\), hence is zero by injectivity. Thus they form a basis and \(Je_j=\sqrt{\mu_j}\varphi_j\). Parseval gives exactly the stated coefficient norm and its converse.

Expand \(\langle K_x,K_{x'}\rangle\) in this basis. The diagonal tail is \(\|(I-P_m)K_x\|^2\) for the first \(m\) basis projection. These continuous functions decrease to zero on a compact space, so Dini gives uniform convergence. Cauchy–Schwarz bounds the absolute off-diagonal tail by the geometric mean of the diagonal tails.
\end{proof}

### Population kernel ridge regression

\begin{proposition}\label{proposition-population-kernel-ridge-regression}
Let
\(m(x)=\mathbb E(Y\mid X=x)=\sum_jm_j\varphi_j(x)\). The population minimizer of
\[
\|f-m\|_{L^2(P_X)}^2+\lambda\|f\|_{\mathcal H_K}^2
\]
has coefficients
\[
f_{\lambda,j}=\frac{\mu_j}{\mu_j+\lambda}m_j.
\]
Its squared bias is
\[
\|f_\lambda-m\|_2^2
=\sum_j\left(\frac{\lambda}{\mu_j+\lambda}\right)^2m_j^2.
\]
\end{proposition}

\begin{proof}
In the Mercer basis, the objective is the sum over \(j\) of
\((f_j-m_j)^2+\lambda f_j^2/\mu_j\). Each coordinate is a scalar quadratic; differentiation gives the stated filter.
\end{proof}

### Effective dimension and a variance bound

\begin{theorem}\label{theorem-effective-dimension-and-a-variance-bound}
Under bounded-noise and regularity assumptions, kernel ridge regression has the schematic risk bound
\[
\mathbb E\|\widehat f_\lambda-m\|_{L^2(P_X)}^2
\lesssim
\underbrace{\|f_\lambda-m\|_2^2}_{\text{regularization bias}}
+\underbrace{\frac{\sigma^2\mathcal N(\lambda)}{n}}_{\text{effective variance}}
+\text{operator-estimation remainder}.
\]
If \(\mu_j\asymp j^{-2s}\), then
\(\mathcal N(\lambda)\asymp\lambda^{-1/(2s)}\).
\end{theorem}

\begin{proof}[Proof of the spectral order.]
Since
\[
\mathcal N(\lambda)=\sum_j\frac{\mu_j}{\mu_j+\lambda},
\]
terms with \(j\lesssim\lambda^{-1/(2s)}\) are of constant order. Beyond that index, the tail is comparable to
\(\lambda^{-1}\sum_{j>J}j^{-2s}\asymp
\lambda^{-1}J^{1-2s}\asymp J\), provided \(s>1/2\). Both pieces are therefore of order \(J=\lambda^{-1/(2s)}\).
\end{proof}

### Universality and characteristic kernels

\begin{definition}\label{definition-universality-and-characteristic-kernels}
On a compact Hausdorff space, a continuous kernel is universal if \(\mathcal H_K\) is dense in
\(C(\mathcal X)\) under the sup norm. A bounded kernel is characteristic if the mean embedding
\[
\mu_P=\int K_x\,P(\mathrm{d}x)
\]
is injective in \(P\).
\end{definition}

\begin{proposition}\label{proposition-universality-and-characteristic-kernels}
The maximum mean discrepancy
\[
\operatorname{MMD}_K(P,Q)
=\|\mu_P-\mu_Q\|_{\mathcal H_K}
=\sup_{\|f\|_{\mathcal H_K}\le1}|Pf-Qf|
\]
satisfies
\[
\operatorname{MMD}_K^2(P,Q)
=\mathbb EK(X,X')+\mathbb EK(Y,Y')
-2\mathbb EK(X,Y),
\]
for independent \(X,X'\sim P\) and \(Y,Y'\sim Q\).
\end{proposition}

\begin{proof}
Hilbert-space duality gives the supremum. Expanding the squared norm of \(\mu_P-\mu_Q\) and using
\(\langle K_x,K_y\rangle=K(x,y)\) gives the expectation formula. A characteristic kernel makes this discrepancy zero only when \(P=Q\).
\end{proof}

### Gaussian processes and RKHSs

A centered Gaussian process with covariance \(K\) and the RKHS \(\mathcal H_K\) share the same kernel but are not the same object. The RKHS is the Cameron-Martin space of deterministic shifts with absolutely continuous translated Gaussian law. In an infinite-dimensional setting, a Gaussian-process sample lies outside \(\mathcal H_K\) almost surely under typical nondegeneracy conditions. Kernel ridge regression is nevertheless equal to the posterior mean in Gaussian regression with a suitably scaled Gaussian-process prior.

For a fuller measure-theoretic treatment of Gaussian priors and concentration functions, see <a href="{{ '/notes/bayesian-statistics/gaussian-process-priors-rkhs-geometry/' | relative_url }}">Gaussian process priors and RKHS geometry</a>.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For a kernel with \(K(x,x)=4\), evaluation obeys \(|f(x)|\le2\|f\|\) by Cauchy–Schwarz since the kernel section has norm two.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find a unit function attaining the bound.

\begin{hint}
Normalize the kernel section.
\end{hint}

\begin{solution}
Take \(f=K(x,\cdot)/2\). Its norm is one and its value at \(x\) is two.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hastie, Tibshirani and Friedman, *The Elements of Statistical Learning*, 2nd ed., Chapters 3, 5 and 12 on shrinkage, kernels and support vector machines.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
