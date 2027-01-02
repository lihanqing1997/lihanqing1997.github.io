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

\begin{proof}\label{proof-of-theorem-de-bruijn-identity}
Assume finite second moment and \(t>0\). Let \(f_t\) be the Gaussian convolution. On a compact positive time interval all first and second spatial derivatives and the first time derivative of the Gaussian kernel are bounded by a fixed wider Gaussian times a constant. Convolving with the input law gives integrable bounds even after multiplication by \(1+\|x\|^2\). The density is bounded above and is bounded below by \(c e^{-C\|x\|^2}\) by restricting the input to a ball of positive mass.

Thus \(|\log f_t|\le C'(1+\|x\|^2)\) and differentiation of entropy under the integral is justified. Since \(\partial_t f_t=\Delta f_t/2\), the calculation [below](#theorem-de-bruijn-s-identity) gives the formula. To justify integration by parts use a smooth radial cutoff equal to one through radius \(R\), zero after \(2R\), with gradient \(O(1/R)\). The error is bounded by \(C/R\) times the integral of \((1+\|x\|^2)|\nabla f_t|\), which tends to zero. Increasing cutoffs recover the nonnegative Fisher integral.
\end{proof}

### Stam inequality

\begin{corollary}\label{corollary-stam-inequality}
For independent random vectors,
\[
\frac1{J(X+Y)}\ge \frac1{J(X)}+\frac1{J(Y)}
\]
in the scalar form, with suitable matrix versions in higher dimension. This is the Fisher-information analogue of EPI.
\end{corollary}

\begin{proof}\label{proof-of-corollary-stam-inequality}
Assume smooth independent densities with integrable derivatives, centered scores and finite positive location informations. Differentiating the convolution on either factor shows the score of the sum is the conditional mean given the sum of either score. Thus it is also the conditional mean of \(a\rho_X+(1-a)\rho_Y\). By Jensen its expected squared norm is at most \(a^2J(X)+(1-a)^2J(Y)\) because independence cancels the cross term. Set \(a=J(Y)/(J(X)+J(Y))\). Taking reciprocals yields the stated inequality.
\end{proof}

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

\begin{proof}\label{proof-1}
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

\begin{proof}\label{proof-2}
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

\begin{proof}\label{proof-of-corollary-entropy-increases-under-gaussian-smoothing}
At positive times the preceding identity gives derivative \(J/2\ge0\). If it were zero the smooth positive density would have vanishing gradient everywhere by continuity. It would be constant on the whole space, incompatible with integral one. Thus the derivative is strictly positive under these hypotheses.
\end{proof}

Gaussian convolution destroys fine-scale structure and increases uncertainty. Fisher information is the instantaneous rate of entropy increase along this heat flow.

### Fisher-information inequality

\begin{theorem}\label{theorem-fisher-information-inequality}
For independent scalar variables,
\[
J(X+Y)\le
\frac{J(X)J(Y)}{J(X)+J(Y)}.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-fisher-information-inequality}
Apply the preceding score comparison in dimension one to independent regular densities with positive finite information. Its bound reads \(1/J(X+Y)\ge(J(X)+J(Y))/(J(X)J(Y))\). Both sides are positive, so reciprocation reverses the inequality and yields the displayed expression.
\end{proof}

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

\begin{proof}\label{proof-3}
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

\begin{proof}\label{proof-4}
For \(\gamma>0\) scale the output to \(X+Z/\sqrt\gamma\). Its information equals \(h(X+Z/\sqrt\gamma)+\frac12\log\gamma-h(Z)\). By de Bruijn and \(J(cU)=J(U)/c^2\) the derivative is \([1-J(Y_\gamma)]/(2\gamma)\). Differentiate the Gaussian kernel inside the convolution to obtain \(\rho_Y(y)=-E[Z\mid Y=y]\) because the derivative of the kernel is its negative argument times its value. Therefore \(1-J(Y)=E\operatorname{Var}(Z\mid Y)=\gamma E\operatorname{Var}(X\mid Y)\), where the last equality uses \(Z=Y-\sqrt\gamma X\). This proves the formula. The right derivative at zero follows from the integrated form and continuity of the mean squared error there.
\end{proof}

### Mutual information as integrated estimation error

\begin{corollary}\label{corollary-mutual-information-as-integrated-estimation-error}
\[
I(X;\sqrt\gamma X+Z)
=\frac12\int_0^\gamma
\operatorname{mmse}(X\mid\sqrt sX+Z)\,\mathrm{d}s.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-mutual-information-as-integrated-estimation-error}
The derivative on \((0,\infty)\) is between zero and \(EX^2/2\). On compact positive intervals the mean value theorem gives Lipschitz continuity, so integrate from \(a>0\) to \(\gamma\). Since \(0\le I(X;Y_a)\le\frac12\log(1+a\operatorname{Var}X)\), let \(a\downarrow0\). For continuity of the error at zero first replace the estimation target \(X\) by a bounded truncation \(T\).

Its conditional mean is a ratio of two Gaussian convolutions tending pointwise to \(ET\) and bounded by \(\|T\|_\infty\). The output densities converge in total variation by Scheffé, so the conditional means converge in mean square to \(ET\). Conditional expectation contracts the \(L^2\) truncation error uniformly in \(a\). Removing the truncation gives the zero-SNR error \(\operatorname{Var}X\).
\end{proof}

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
