---
layout: note-detail
breadcrumb_child_label_en: "18. Invariance, equivariance, and shrinkage"
breadcrumb_child_label_fr: "18. Invariance, équivariance et rétrécissement"
breadcrumb_child_label_zh: "18. 不变性、等变性与收缩"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/convolution-and-asymptotic-admissibility/"
note_next_url: "/notes/statistical-decision-theory/poisson-and-infinitely-divisible-experiments/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

Symmetry identifies procedures whose behavior is stable under reexpression of the problem. Equivariance often yields constant risk and minimax rules, but it does not guarantee admissibility. The multivariate normal mean provides the decisive example: translation symmetry makes the sample vector minimax, while rotation-respecting shrinkage uniformly improves it in dimension at least three.

### Invariant decision problems

\begin{definition}\label{definition-invariant-decision-problems}
Let a group \(G\) act measurably on the observation space, parameter space, and action space. A decision problem is invariant if
\[
P_{g\theta}(gA)=P_\theta(A)
\]
and
\[
L(g\theta,ga)=L(\theta,a)
\]
for every \(g\in G\). A nonrandomized rule is equivariant if
\[
\delta(gx)=g\delta(x).
\]
\end{definition}

\begin{proposition}\label{proposition-invariant-decision-problems}
In an invariant problem, an equivariant rule satisfies
\[
R(g\theta,\delta)=R(\theta,\delta).
\]
Hence its risk is constant on parameter orbits.
\end{proposition}

\begin{proof}
If \(X\sim P_\theta\), then \(gX\sim P_{g\theta}\). Therefore
\[
\begin{aligned}
R(g\theta,\delta)
&=E_{g\theta}L\{g\theta,\delta(X)\}\\
&=E_\theta L\{g\theta,\delta(gX)\}\\
&=E_\theta L\{g\theta,g\delta(X)\}
=R(\theta,\delta).
\end{aligned}
\]
\(\square\)
\end{proof}

### Location equivariance

\begin{example}\label{example-location-equivariance}
For
\(X=\theta+\varepsilon\) on \(\mathbb R^p\), translations act by
\(g_cx=x+c\), \(g_c\theta=\theta+c\), and \(g_ca=a+c\). Under loss
\(\ell(a-\theta)\), every translation-equivariant rule has the form
\[
\delta(x)=x+b
\]
when there is only one vector observation. Its risk is
\(E\ell(\varepsilon+b)\), independent of \(\theta\). Under centered symmetric noise and squared loss, \(b=0\) is best equivariant.
\end{example}

### Invariant minimax reduction

\begin{theorem}[Hunt–Stein principle, informal general form]\label{theorem-huntstein-principle-informal-general-form}
For an invariant testing or estimation problem under an amenable group, averaging a rule over increasingly invariant probability measures on the group produces an invariant rule whose maximum risk is no larger in the limit. Consequently, minimax search may be restricted to invariant rules under suitable compactness and lower-semicontinuity conditions.
\end{theorem}

For a compact group, averaging uses normalized Haar measure:
\[
\bar\delta(x,C)
=\int_G\delta(gx,gC)\,\nu(\mathrm{d}g).
\]
Convexity of randomized rules and invariance of loss control risk. Noncompact groups require Følner-type approximations or invariant means; the reduction can fail for nonamenable groups.

### Stein's identity

\begin{lemma}\label{lemma-stein-s-identity}
If
\(X\sim N_p(\theta,\sigma^2I_p)\) and \(g:\mathbb R^p\to\mathbb R^p\) is weakly differentiable with suitable integrability, then
\[
E_\theta\{(X-\theta)^\top g(X)\}
=
\sigma^2E_\theta\{\operatorname{div}g(X)\}.
\]
\end{lemma}

\begin{proof}
For each coordinate, integration by parts against the normal density gives
\[
E_\theta\{(X_j-\theta_j)g_j(X)\}
=
\sigma^2E_\theta\{\partial_jg_j(X)\}.
\]
Sum over \(j\). Boundary terms vanish under the integrability assumptions. \(\square\)
\end{proof}

\begin{corollary}[Stein unbiased risk identity]\label{corollary-stein-unbiased-risk-identity}
For
\(\delta_g(X)=X+g(X)\),
\[
R(\theta,\delta_g)
=
p\sigma^2+
E_\theta\left[
\|g(X)\|^2
+2\sigma^2\operatorname{div}g(X)
\right].
\]
\end{corollary}

### The James–Stein estimator

\begin{theorem}\label{theorem-the-jamesstein-estimator}
Let
\(X\sim N_p(\theta,\sigma^2I_p)\), \(p\geq3\), under squared-error loss. For
\[
\delta_a(X)
=
\left(1-\frac a{\|X\|^2}\right)X,
\]
\[
R(\theta,\delta_a)-R(\theta,X)
=
\{a^2-2a\sigma^2(p-2)\}
E_\theta\frac1{\|X\|^2}.
\]
Hence every \(0<a<2\sigma^2(p-2)\) dominates \(X\); the minimizing choice in this family is \(a=(p-2)\sigma^2\).
\end{theorem}

\begin{proof}
Set
\(g(x)=-ax/\|x\|^2\). Then
\[
\|g(x)\|^2=\frac{a^2}{\|x\|^2},
\]
and
\[
\operatorname{div}\!\left(\frac{x}{\|x\|^2}\right)
=
\frac{p-2}{\|x\|^2}.
\]
Insert these identities into Stein's risk formula. For \(p\geq3\),
\(E_\theta\|X\|^{-2}<\infty\), and the coefficient is negative in the stated range. \(\square\)
\end{proof}

The positive-part rule
\[
\delta_{\mathrm{JS}}^+(X)
=\left(1-\frac{(p-2)\sigma^2}{\|X\|^2}\right)_+X
\]
further dominates the ordinary James–Stein rule. It avoids reversing the direction of \(X\) when the estimated shrinkage exceeds one.

### Which symmetry is broken?

James–Stein shrinkage is rotation equivariant but not translation equivariant: it privileges the origin. This is why it can improve the best translation-equivariant rule. A different scientifically meaningful center \(m\) gives shrinkage toward \(m\). Hierarchical and empirical Bayes methods estimate such centers or scales from related coordinates.

### Minimaxity without admissibility

The estimator \(X\) has constant risk \(p\sigma^2\) and is minimax by diffuse-prior lower bounds. James–Stein has no larger risk and is therefore also minimax, but \(X\) is inadmissible. Invariance produces a powerful reduction and often a minimax rule; complete-class or shrinkage analysis is still needed for admissibility.

{% endcapture %}
{% include note-markdown.html %}
