---
layout: note-detail
breadcrumb_child_label_en: "28. Entropy and Fisher information"
breadcrumb_child_label_fr: "28. Entropie et information de Fisher"
breadcrumb_child_label_zh: "28. 熵与费雪信息"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/entropy-power-inequality/"
note_next_url: "/notes/information-theory/information-hypothesis-testing/"
note_kind: chapter
note_chapter: 28
---
{% capture lesson %}

**Learning goal.** Differentiate entropy along Gaussian smoothing.
{: .note-learning-goal}

Entropy and Fisher information meet along Gaussian smoothing. This link explains why central-limit phenomena and information inequalities often share the same proofs.

### Fisher information of a density

\begin{definition}\label{definition-fisher-information-of-a-density}
For a smooth density \(f\) on \(\mathbb R^d\), the Fisher information for translation is
\[
J(X)=\int \|\nabla\log f(x)\|^2 f(x)\,\mathrm{d}x.
\]
\end{definition}

### de Bruijn identity

\begin{theorem}\label{theorem-de-bruijn-identity}
Let \(Z\sim N(0,I_d)\) be independent of \(X\). Then, under regularity conditions,
\[
\frac{\mathrm{d}}{\mathrm{d}t}h(X+\sqrt t Z)=\frac12 J(X+\sqrt t Z).
\]
\end{theorem}

### Stam inequality

\begin{corollary}\label{corollary-stam-inequality}
For independent random vectors,
\[
\frac1{J(X+Y)}\ge \frac1{J(X)}+\frac1{J(Y)}
\]
in the scalar form, with suitable matrix versions in higher dimension. This is the Fisher-information analogue of EPI.
\end{corollary}

### Statistical meaning

\begin{remark}\label{remark-statistical-meaning}
Fisher information controls local parametric sensitivity, while entropy controls global spread. Gaussian convolution reveals a differential relation between these two notions, giving a clean bridge to Cramér-Rao and asymptotic normality themes in the statistics notes.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Scores and Fisher information for location

\begin{definition}\label{definition-scores-and-fisher-information-for-location}
For a smooth density \(f\) on
\(\mathbb R^d\), its score is
\[
\rho_X(x)=\nabla\log f(x),
\]
and its translation Fisher information is
\[
J(X)=\mathbb E\|\rho_X(X)\|_2^2.
\]
\end{definition}

\begin{proposition}\label{proposition-scores-and-fisher-information-for-location}
Under boundary regularity,
\[
\mathbb E\rho_X(X)=0.
\]
\end{proposition}

\begin{proof}
\[
\mathbb E\rho_X(X)=
\int\nabla\log f(x)f(x)\,\mathrm{d}x
=\int\nabla f(x)\,\mathrm{d}x=0
\]
when boundary terms vanish.
\end{proof}

### de Bruijn's identity

\begin{theorem}\label{theorem-de-bruijn-s-identity}
Let
\(Z\sim N_d(0,I)\) be independent and \(X_t=X+\sqrt t\,Z\). Then
\[
\frac{\mathrm{d}}{\mathrm{d}t}h(X_t)
=\frac12J(X_t),\qquad t>0,
\]
under standard integrability conditions.
\end{theorem}

\begin{proof}
The density \(f_t\) solves the heat equation
\(\partial_tf_t=\tfrac12\Delta f_t\). Differentiate entropy:
\[
\frac{\mathrm{d}}{\mathrm{d}t}h(f_t)
=-\int(1+\log f_t)\partial_tf_t\,\mathrm{d}x
=-\frac12\int\log f_t\,\Delta f_t\,\mathrm{d}x.
\]
Integration by parts gives
\[
\frac12\int\frac{\|\nabla f_t\|^2}{f_t}\,\mathrm{d}x
=\frac12J(X_t).
\]
\end{proof}

### Entropy increases under Gaussian smoothing

\begin{corollary}\label{corollary-entropy-increases-under-gaussian-smoothing}
\(t\mapsto h(X+\sqrt tZ)\) is nondecreasing, strictly unless the score vanishes in the relevant sense.
\end{corollary}

Gaussian convolution destroys fine-scale structure and increases uncertainty. Fisher information is the instantaneous rate of entropy increase along this heat flow.

### Fisher-information inequality

\begin{theorem}\label{theorem-fisher-information-inequality}
For independent scalar variables,
\[
J(X+Y)\le
\frac{J(X)J(Y)}{J(X)+J(Y)}.
\]
\end{theorem}

This is equivalent to Stam's reciprocal inequality. It says convolution decreases location information, paralleling data processing.

### Cramér-Rao from score geometry

\begin{theorem}\label{theorem-cramer-rao-from-score-geometry}
If \(X\) is centered with variance
\(\sigma^2\), then
\[
J(X)\ge\frac1{\sigma^2},
\]
with equality exactly for a Gaussian law under regularity.
\end{theorem}

\begin{proof}
Integration by parts gives
\[
\mathbb E[X\rho_X(X)]=-1.
\]
Cauchy-Schwarz yields
\(1\le\mathbb EX^2\,\mathbb E\rho_X(X)^2
=\sigma^2J(X)\).
Equality requires \(\rho_X(X)=-X/\sigma^2\), whose differential equation gives the Gaussian density.
\end{proof}

### Relative Fisher information and Gaussian convergence

\begin{definition}\label{definition-relative-fisher-information-and-gaussian-convergence}
Relative Fisher information of \(X\) to a smooth reference \(G\) is
\[
J(X\|G)=
\mathbb E\|\nabla\log f_X(X)-
\nabla\log f_G(X)\|^2.
\]
\end{definition}

For standard Gaussian \(G\), the relative score is
\(\rho_X(X)+X\). Along Ornstein-Uhlenbeck flow, relative entropy to Gaussian decreases, and its derivative is minus relative Fisher information. Log-Sobolev inequalities integrate this derivative to control KL by Fisher information.

### I-MMSE identity

\begin{theorem}\label{theorem-i-mmse-identity}
Let
\(Y_\gamma=\sqrt\gamma X+Z\), \(Z\sim N(0,1)\) independent, and
\(\mathbb EX^2<\infty\). Then
\[
\frac{\mathrm{d}}{\mathrm{d}\gamma}I(X;Y_\gamma)
=\frac12\operatorname{mmse}(X\mid Y_\gamma),
\]
where
\[
\operatorname{mmse}(X\mid Y)=
\mathbb E\{X-\mathbb E(X\mid Y)\}^2.
\]
\end{theorem}

\begin{proof}[Proof outline.]
Write
\(I(X;Y_\gamma)=h(Y_\gamma)-h(Z)\). Rescale
\(Y_\gamma=\sqrt\gamma(X+\gamma^{-1/2}Z)\) and apply de Bruijn's identity. The output score satisfies Tweedie's identity
\[
\rho_{Y_\gamma}(y)=
\sqrt\gamma\,\mathbb E(X\mid Y_\gamma=y)-y.
\]
Substitution and variance decomposition reduce the derivative to half the posterior mean-squared error.
\end{proof}

### Mutual information as integrated estimation error

\begin{corollary}\label{corollary-mutual-information-as-integrated-estimation-error}
\[
I(X;\sqrt\gamma X+Z)
=\frac12\int_0^\gamma
\operatorname{mmse}(X\mid\sqrt sX+Z)\,\mathrm{d}s.
\]
\end{corollary}

This gives a precise interface between information and Bayesian estimation: mutual information accumulated along signal-to-noise ratio equals integrated posterior uncertainty.

### Bayesian Fisher identities

For \(Y=X+\sigma Z\), the score of the marginal density is
\[
\nabla\log p_Y(y)=
\frac{\mathbb E(X\mid Y=y)-y}{\sigma^2}.
\]
Thus posterior mean denoising and score estimation are equivalent. This identity underlies empirical Bayes, score matching, and diffusion-model denoisers.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For normal variance \(v+t\), entropy is \(\log(2\pi e(v+t))/2\). Its derivative is \(1/[2(v+t)]\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute location Fisher information and compare.

\begin{hint}
Square the normal location score.
\end{hint}

\begin{solution}
The score is the centered observation divided by \(v+t\). Its second moment is \(1/(v+t)\), twice the entropy derivative.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 17 on information inequalities and Gaussian smoothing.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
