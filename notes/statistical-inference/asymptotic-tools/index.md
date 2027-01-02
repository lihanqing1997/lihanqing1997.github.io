---
layout: note-detail
breadcrumb_child_label_en: "6. Asymptotic tools for inference"
breadcrumb_child_label_fr: "6. Outils asymptotiques pour l’inférence"
breadcrumb_child_label_zh: "6. 推断中的渐近工具"
note_back_url: "/notes/statistical-inference/"
note_prev_url: "/notes/statistical-inference/maximum-likelihood-estimation/"
note_next_url: "/notes/statistical-inference/m-estimators-z-estimators/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Select the correct scale when the first derivative vanishes.
{: .note-learning-goal}

This page is a working calculus for statistical expansions. The underlying probability theorems, weak convergence, tightness, and central limit theory are proved in <a href="{{ '/notes/probability-theory/' | relative_url }}">probability theory</a>; here they are organized around the operations repeatedly needed for estimators and tests.

### Stochastic order

\begin{definition}\label{definition-stochastic-order}
For deterministic \(a_n>0\),
\[
X_n=o_p(a_n)
\quad\Longleftrightarrow\quad
\frac{X_n}{a_n}\to_p0,
\]
and
\[
X_n=O_p(a_n)
\quad\Longleftrightarrow\quad
\left\{\frac{X_n}{a_n}\right\}_{n\ge1}
\text{ is tight}.
\]
The notation is interpreted componentwise or through a norm for vectors and matrices.
\end{definition}

\begin{proposition}[Stochastic-order algebra]\label{proposition-stochastic-order-algebra}
If \(X_n=O_p(a_n)\), \(Y_n=O_p(b_n)\), and \(Z_n=o_p(c_n)\), then
\[
X_n+Y_n=O_p(a_n+b_n),\qquad
X_nY_n=O_p(a_nb_n),\qquad
X_nZ_n=o_p(a_nc_n).
\]
If \(X_n=o_p(a_n)\), then \(X_n=O_p(a_n)\).
\end{proposition}

\begin{proof}\label{proof-1}
Tightness of \(X_n/a_n\) and \(Y_n/b_n\) implies joint tightness of the pair by the union bound. Products and sums are continuous images of a tight vector, giving the first two claims. For the mixed product, fix \(\varepsilon,\eta>0\). Choose \(M\) so that \(P(|X_n|>Ma_n)\lt\eta\) eventually, then
\[
P(|X_nZ_n|>\varepsilon a_nc_n)
\le P(|X_n|>Ma_n)
+P(|Z_n|>\varepsilon c_n/M),
\]
whose limsup is at most \(\eta\). Let \(\eta\downarrow0\).
\end{proof}

### Slutsky and studentization

\begin{theorem}[Slutsky theorem]\label{theorem-slutsky-theorem}
If \(X_n\rightsquigarrow X\) and \(Y_n\to_pc\), then
\[
X_n+Y_n\rightsquigarrow X+c,\qquad
X_nY_n\rightsquigarrow cX.
\]
If \(c\ne0\), then \(X_n/Y_n\rightsquigarrow X/c\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-slutsky-theorem}
The pairs \((X_n,Y_n)\) and \((X_n,c)\) differ by a norm tending to zero in probability. For any bounded Lipschitz test function, split according to whether this norm exceeds \(\epsilon\). The expectation difference is bounded by the Lipschitz constant times \(\epsilon\) plus twice the uniform bound times the exceedance probability. Let \(n\) grow and then decrease \(\epsilon\) to zero. Testing \((X_n,c)\) reduces to testing \(X_n\), so the pairs converge to \((X,c)\). Apply continuity of addition and multiplication, and of division off a null denominator. When \(c\ne0\), define the ratio arbitrarily on \(Y_n=0\), whose probability tends to zero.
\end{proof}

Thus, if \(\sqrt n(T_n-\theta)\rightsquigarrow N(0,V)\) and \(\hat V_n\to_pV>0\), then
\[
\frac{\sqrt n(T_n-\theta)}{\sqrt{\hat V_n}}
\rightsquigarrow N(0,1).
\]
Replacing an unknown asymptotic scale by a consistent estimate is studentization. The consistency requirement concerns the scale under the same sequence of laws for which the limit is asserted.

### First- and second-order delta methods

\begin{theorem}[Multivariate delta method]\label{theorem-multivariate-delta-method}
If
\[
r_n(T_n-\theta)\rightsquigarrow Z
\]
in \(\mathbb R^d\), \(r_n\to\infty\), and \(g:\mathbb R^d\to\mathbb R^k\) is differentiable at \(\theta\), then
\[
r_n\{g(T_n)-g(\theta)\}
\rightsquigarrow Dg(\theta)Z.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Differentiability means
\[
g(\theta+h)-g(\theta)=Dg(\theta)h+\|h\|r(h),
\qquad r(h)\to0.
\]
Tightness of \(r_n(T_n-\theta)\) implies \(T_n-\theta=O_p(r_n^{-1})\) and \(T_n\to_p\theta\). Therefore
\[
r_n\|T_n-\theta\|r(T_n-\theta)=O_p(1)o_p(1)=o_p(1).
\]
Apply Slutsky's theorem.
\end{proof}

\begin{theorem}[Second-order delta method]\label{theorem-second-order-delta-method}
Suppose \(\sqrt n(T_n-\theta)\rightsquigarrow Z\), \(g\) is twice continuously differentiable near \(\theta\), and \(Dg(\theta)=0\). Then
\[
n\{g(T_n)-g(\theta)\}
\rightsquigarrow\frac12Z^\top\nabla^2g(\theta)Z.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Taylor's theorem gives
\[
g(\theta+h)-g(\theta)
=\frac12h^\top\nabla^2g(\theta)h+o(\|h\|^2).
\]
Set \(h=T_n-\theta=O_p(n^{-1/2})\), multiply by \(n\), and use continuous mapping and Slutsky.
\end{proof}

\begin{example}\label{example-first-and-second-order-delta-methods}
If \(\sqrt n\,\bar X_n\rightsquigarrow N(0,\sigma^2)\) and \(g(x)=x^2\), then
\[
n\bar X_n^2\rightsquigarrow\sigma^2\chi_1^2.
\]
The ordinary first-order delta method would return the degenerate zero limit because \(g'(0)=0\).
\end{example}

### Asymptotic linearity

\begin{definition}\label{definition-asymptotic-linearity}
An estimator \(T_n\) of \(T(P)\in\mathbb R^k\) is asymptotically linear at \(P\) with influence function \(\phi_P\in L_0^2(P)^k\) if
\[
T_n-T(P)
=\frac1n\sum_{i=1}^n\phi_P(X_i)+o_p(n^{-1/2}),
\qquad P\phi_P=0.
\]
\end{definition}

\begin{theorem}[Asymptotic linearity implies Gaussian inference]\label{theorem-asymptotic-linearity-implies-gaussian-inference}
If \(P\|\phi_P\|^2\lt\infty\), then
\[
\sqrt n\{T_n-T(P)\}
\rightsquigarrow
N\{0,P(\phi_P\phi_P^\top)\}.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Multiply the expansion by \(\sqrt n\):
\[
\sqrt n\{T_n-T(P)\}
=\frac1{\sqrt n}\sum_{i=1}^n\phi_P(X_i)+o_p(1).
\]
The multivariate central limit theorem applies to the centered summands, and Slutsky removes the remainder.
\end{proof}

An influence function is not merely a variance formula. It is the first derivative of the target along local perturbations of \(P\), and its tail behavior measures local sensitivity. The semiparametric page makes this derivative interpretation precise.

### Hadamard differentiability and the functional delta method

\begin{definition}\label{definition-hadamard-differentiability-and-the-functional-delta-method}
Let \(T:\mathbb D\to\mathbb E\) be a map between normed spaces. It is Hadamard differentiable at \(x\), tangentially to \(\mathbb D_0\), if a continuous linear map \(T_x':\mathbb D_0\to\mathbb E\) satisfies
\[
\frac{T(x+t_nh_n)-T(x)}{t_n}\to T_x'h
\]
whenever \(t_n\downarrow0\), \(h_n\to h\in\mathbb D_0\), and \(x+t_nh_n\in\mathbb D\).
\end{definition}

\begin{theorem}[Functional delta method]\label{theorem-functional-delta-method}
If
\[
r_n(X_n-x)\rightsquigarrow X,\quad r_n\to+\infty,
\]
with measurable directions in a separable Banach space, measurable quotients and \(X\) supported on \(\mathbb D_0\), and \(T\) is Hadamard differentiable at \(x\) tangentially to \(\mathbb D_0\), then
\[
r_n\{T(X_n)-T(x)\}\rightsquigarrow T_x'X.
\]
\end{theorem}

\begin{proof}\label{proof-5}
Let \(H_n=r_n(X_n-x)\). In the separable complete setting the Skorokhod representation theorem supplies copies converging almost surely to a copy of \(X\). On each convergent path with limit in the tangent space, apply the defining Hadamard limit along \(t_n=1/r_n\) and these directions, which are feasible almost surely because each copy has the original law. The resulting quotients converge to the continuous derivative applied to the limit. Almost sure convergence implies convergence in law, and the copies preserve both laws.
\end{proof}

\begin{example}[quantile derivative]\label{example-quantile-derivative}
Let \(q_p=F^{-1}(p)\), where \(F\) has a continuous positive density \(f(q_p)\). For a perturbation \(F+th\),
\[
(F+th)(q_p+t a)=p+t\{h(q_p)+a f(q_p)\}+o(t).
\]
Setting the first-order term to zero gives
\[
T_F'h=-\frac{h(q_p)}{f(q_p)}.
\]
Applied to the empirical process, this yields the quantile influence function
\[
\phi_p(x)=\frac{p-1_{\{x\le q_p\}}}{f(q_p)}.
\]
\end{example}

### Argmin and argmax mappings

\begin{theorem}[Localized argmin theorem]\label{theorem-localized-argmin-theorem}
Suppose random processes \(Z_n(h)\) converge weakly in \(\ell^\infty(K)\) to \(Z(h)\) on every compact \(K\subseteq\mathbb R^d\), the limit has almost surely continuous paths and an almost surely unique minimizer \(\hat h\), and measurable approximate minimizers \(\hat h_n\) are tight with global objective error \(o_P(1)\). Then
\[
\hat h_n\rightsquigarrow\hat h.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-localized-argmin-theorem}
For a closed set \(F\), choose a compact ball \(K\) with both minimizers outside it with probability at most \(\delta\) each for all sufficiently large \(n\), using tightness. If \(F\cap K\) is empty the required upper bound follows immediately. Otherwise the functional \(z\mapsto\inf_{F\cap K}z-\inf_K z\) is twice Lipschitz in uniform norm. When \(\hat h_n\in F\cap K\) this gap is at most the global optimization error.

By weak convergence and the closed-set bound, the limsup of \(P(\hat h_n\in F)\) is at most \(\delta+P(\inf_{F\cap K}Z-\inf_K Z\le\epsilon)\) for every \(\epsilon>0\). Decrease \(\epsilon\) to zero. Continuity gives attainment on both compact sets. On \(\hat h\in K\), uniqueness forces \(\hat h\in F\) when the gap vanishes. The upper bound becomes \(2\delta+P(\hat h\in F)\). Send \(\delta\) to zero and apply Portmanteau.
\end{proof}

The tightness condition prevents minimizers from escaping beyond every compact set. In smooth regular problems, \(Z(h)\) is a random quadratic form and \(\hat h\) is Gaussian. For cube-root or change-point problems, \(Z\) is nonquadratic and the same theorem produces nonnormal limits.

### Converging under changing laws

Many inferential statements must remain valid under local alternatives \(P_{\theta+h/\sqrt n}^{(n)}\), not only under \(P_\theta^{(n)}\). Ordinary \(o_{P_\theta}(1)\) terms need not remain negligible automatically. Contiguity is the condition that transfers such negligibility, and Le Cam's third lemma shifts Gaussian limits under local alternatives. Both are developed with local asymptotic normality on page 25.

### A worked application {#worked-application}

The linear approximation fails at zero because the derivative vanishes. A normal interval based on the fitted derivative can therefore have poor coverage near zero.

\begin{workedexample}\label{worked-application-case}
For independent \(N(0,1)\) data, \(\sqrt n\bar X^2=Z^2/\sqrt n\) in law with \(Z\) standard normal. Multiplying by \(n\) instead gives \(\chi_1^2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Center at the true square under \(\mu_n=h/\sqrt n\). What is the limit at scale \(n\)?

\begin{hint}
Write \(\sqrt n\bar X=h+Z\).
\end{hint}

\begin{solution}
The scaled difference equals \((h+Z)^2-h^2=2hZ+Z^2\) in law for every \(n\). The quadratic term survives even at nonzero fixed \(h\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapters 3 and 5 on the delta method and estimating equations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
