---
layout: note-detail
breadcrumb_child_label_en: "1. Supervised learning setup"
breadcrumb_child_label_fr: "1. Cadre de l’apprentissage supervisé"
breadcrumb_child_label_zh: "1. 监督学习设定"
note_back_url: "/notes/statistical-learning/"
note_next_url: "/notes/statistical-learning/bayes-rules-and-excess-risk/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Compute prediction risk from a joint law.
{: .note-learning-goal}

Statistical learning formalizes prediction as risk minimization under an unknown data-generating law. The central object is not the fitted model itself, but the excess risk it incurs relative to the best available rule.

### Learning problems and losses

A learning problem begins with a sample space, an action space, and a loss that tells us what prediction quality means.

\begin{definition}\label{definition-learning-problems-and-losses}
Let \((\mathcal X,\mathcal A)\) be the feature space, \((\mathcal Y,\mathcal B)\) the response space, and \(\mathcal A_0\) an action space. A predictor is a measurable map \(f:\mathcal X\to\mathcal A_0\). Given a loss \(\ell:\mathcal A_0\times\mathcal Y\to[0,\infty)\) and a distribution \(P\) on \(\mathcal X\times\mathcal Y\), the risk is
\[
R(f)=P\ell_f=\int \ell(f(x),y)\,P(\mathrm{d}x,\mathrm{d}y).
\]
The training sample is usually \(Z_i=(X_i,Y_i)\), \(i=1,\ldots,n\), drawn i.i.d. from \(P\).
\end{definition}

\begin{remark}\label{remark-learning-problems-and-losses}
The word model can mean a probabilistic family for \(P\), a class of predictors \(\mathcal F\), or an algorithm. Statistical learning separates these: the distribution generates data, the class restricts candidates, and the algorithm chooses from the class.
\end{remark}

### Population and empirical risk

The empirical risk is observable; the population risk is the target. The theory is the study of how close these two optimization problems are.

\begin{definition}\label{definition-population-and-empirical-risk}
For a class \(\mathcal F\), define
\[
R_n(f)=P_n\ell_f=\frac1n\sum_{i=1}^n \ell(f(X_i),Y_i),
\qquad
f_{\mathcal F}^*\in\operatorname*{argmin}_{f\in\mathcal F}R(f).
\]
An empirical risk minimizer satisfies \(R_n(\hat f_n)\le\inf_{f\in\mathcal F}R_n(f)+\eta_n\), where \(\eta_n\ge0\) is optimization error.
\end{definition}

\begin{proposition}\label{proposition-population-and-empirical-risk}
For any approximate ERM \(\hat f_n\),
\[
R(\hat f_n)-R(f_{\mathcal F}^*)\le
2\sup_{f\in\mathcal F}|(P_n-P)\ell_f|+\eta_n.
\]
\end{proposition}

\begin{proof}
Let \(f^*=f_{\mathcal F}^*\). Add and subtract empirical risks:
\[
R(\hat f_n)-R(f^*)\le (P-P_n)\ell_{\hat f_n}
+(P_n\ell_{\hat f_n}-P_n\ell_{f^*})+(P_n-P)\ell_{f^*}.
\]
The middle term is at most \(\eta_n\) by approximate empirical optimality, and the two remaining terms are bounded by the same uniform deviation.
\end{proof}

### Excess risk decomposition

Risk decomposes into statistical, approximation, and algorithmic pieces. Keeping the pieces separate prevents one from blaming estimation for a misspecified class or optimization for insufficient data.

\begin{proposition}\label{proposition-excess-risk-decomposition}
Let \(f^*\) be the unrestricted Bayes rule, \(f_{\mathcal F}^*\) the best rule in \(\mathcal F\), and \(\hat f_n\) an approximate estimator in \(\mathcal F\). Then
\[
R(\hat f_n)-R(f^*)=
\{R(\hat f_n)-R(f_{\mathcal F}^*)\}
+\{R(f_{\mathcal F}^*)-R(f^*)\}.
\]
The first term is estimation plus optimization error; the second is approximation error.
\end{proposition}

\begin{proof}
Insert and subtract \(R(f_{\mathcal F}^*)\). No inequality is hidden here: the equality is useful because different assumptions control the two terms.
\end{proof}

\begin{remark}\label{remark-excess-risk-decomposition}
Modern learning theory often sharpens the first term by replacing a global complexity of \(\mathcal F\) with a localized complexity near \(f_{\mathcal F}^*\).
\end{remark}

### Measurability and random classes

The empirical-process notation \(P_n f\) silently assumes enough measurability to take suprema. This is a technical point, but it matters in proofs.

\begin{definition}\label{definition-measurability-and-random-classes}
A class \(\mathcal G\) of measurable functions is \(P\)-Glivenko-Cantelli if
\[
\sup_{g\in\mathcal G}|P_ng-Pg|\to0
\]
in probability or almost surely. It is \(P\)-Donsker if the empirical process \(\sqrt n(P_n-P)\) indexed by \(\mathcal G\) converges weakly in \(\ell^\infty(\mathcal G)\).
\end{definition}

\begin{remark}\label{remark-measurability-and-random-classes}
Learning bounds usually need Glivenko-Cantelli behavior. Distributional refinements, uncertainty quantification, and localized asymptotics need Donsker or related empirical-process control.
\end{remark}

### Conditional decision problems

Supervised prediction is a family of decision problems indexed by the observed feature. This conditional formulation produces Bayes rules pointwise and explains why different losses target different features of the conditional law \(P_{Y\mid X=x}\).

\begin{definition}\label{definition-conditional-decision-problems}
A regular conditional distribution \(P_{Y\mid X=x}\) induces the conditional risk
\[
r(a,x)=\int_{\mathcal Y}\ell(a,y)\,P_{Y\mid X=x}(\mathrm{d}y).
\]
A measurable predictor \(f^*\) is a *Bayes rule* if
\[
f^*(x)\in\operatorname*{argmin}_{a\in\mathcal A_0}r(a,x)
\quad\text{for }P_X\text{-almost every }x.
\]
\end{definition}

\begin{proposition}\label{proposition-conditional-decision-problems}
If a measurable Bayes selector \(f^*\) exists, then \(R(f^*)\le R(f)\) for every measurable predictor \(f\).
\end{proposition}

\begin{proof}
By disintegration and the defining pointwise inequality,
\[
R(f)-R(f^*)
=\int_{\mathcal X}\{r(f(x),x)-r(f^*(x),x)\}\,P_X(\mathrm{d}x)\ge0.
\]
The argument also shows that equality is possible only where the two actions have equal conditional risk.
\end{proof}

\begin{example}\label{example-conditional-decision-problems}
For squared loss and \(Y\in L^2(P)\),
\[
r(a,x)=\operatorname{Var}(Y\mid X=x)+\{a-\mathbb E(Y\mid X=x)\}^2,
\]
so \(f^*(x)=\mathbb E(Y\mid X=x)\). For absolute loss, every conditional median is optimal. For binary zero-one loss, \(f^*(x)=\mathbf 1\{\eta(x)\ge1/2\}\), where \(\eta(x)=P(Y=1\mid X=x)\).
\end{example}

### Learning rules and sources of randomness

\begin{definition}\label{definition-learning-rules-and-sources-of-randomness}
A learning rule is a measurable map
\[
\mathsf A_n:(\mathcal X\times\mathcal Y)^n\longrightarrow\mathcal F,
\qquad D_n\longmapsto\hat f_{D_n}.
\]
Its conditional generalization error is
\[
R(\hat f_{D_n})=\mathbb E\!\left[\ell(\hat f_{D_n}(X),Y)\mid D_n\right],
\]
where \((X,Y)\sim P\) is independent of \(D_n\). Its expected risk is
\(\mathbb E_{D_n}R(\hat f_{D_n})\).
\end{definition}

The distinction between conditioning on the training data and averaging over repeated training samples is essential. A high-probability risk bound controls the random fitted rule; an expectation bound alone may hide rare catastrophic samples.

\begin{definition}\label{definition-learning-rules-and-sources-of-randomness-2}
A sequence \(\hat f_n\) is risk consistent over a class of distributions \(\mathcal P\) if, for every \(P\in\mathcal P\),
\[
R_P(\hat f_n)-\inf_fR_P(f)\xrightarrow{P}0.
\]
It is universally consistent when \(\mathcal P\) contains every distribution satisfying only the integrability conditions required by the loss.
\end{definition}

### From uniform laws to consistency

\begin{theorem}\label{theorem-from-uniform-laws-to-consistency}
Let \(\mathcal F_n\) be possibly increasing classes, let
\(f_n^*\in\operatorname*{argmin}_{f\in\mathcal F_n}R(f)\), and suppose
\[
\Delta_n=\sup_{f\in\mathcal F_n}|R_n(f)-R(f)|\xrightarrow{P}0,
\qquad
\eta_n\xrightarrow{P}0.
\]
If \(\hat f_n\) is an \(\eta_n\)-approximate ERM over \(\mathcal F_n\), then
\[
R(\hat f_n)-\inf_fR(f)
\le 2\Delta_n+\eta_n+
\left\{\inf_{f\in\mathcal F_n}R(f)-\inf_fR(f)\right\}.
\]
Consequently, if the final approximation term tends to zero, \(\hat f_n\) is risk consistent.
\end{theorem}

\begin{proof}
The basic ERM inequality gives
\(R(\hat f_n)-R(f_n^*)\le2\Delta_n+\eta_n\). Add
\(R(f_n^*)-\inf_fR(f)\), which is exactly the approximation term. Each term on the right converges to zero by assumption.
\end{proof}

\begin{remark}\label{remark-from-uniform-laws-to-consistency}
This sieve argument exposes a genuine tradeoff. Enlarging \(\mathcal F_n\) decreases approximation error but usually increases \(\Delta_n\). Rates arise by balancing these two quantities, while computation contributes the separate term \(\eta_n\).
\end{remark}

### Train, validation, and test samples

\begin{proposition}\label{proposition-train-validation-and-test-samples}
Let \(D_{\mathrm{test}}=\{Z_i'\}_{i=1}^m\) be independent of all training and model-selection operations, and assume \(0\le\ell\le M\). Conditional on the fitted predictor \(\hat f\),
\[
\widehat R_{\mathrm{test}}(\hat f)=\frac1m\sum_{i=1}^m\ell_{\hat f}(Z_i')
\]
is unbiased for \(R(\hat f)\), and
\[
P\!\left(\left|\widehat R_{\mathrm{test}}(\hat f)-R(\hat f)\right|>t
\,\middle|\,\hat f\right)
\le2\exp\!\left(-\frac{2mt^2}{M^2}\right).
\]
\end{proposition}

\begin{proof}
Conditional on \(\hat f\), the test losses are iid, bounded by \(M\), and have common mean \(R(\hat f)\). Conditional unbiasedness and Hoeffding's inequality give the claims. Independence fails if the test set is repeatedly consulted during model development, in which case the displayed guarantee no longer applies to the finally selected rule.
\end{proof}

### Randomized prediction

A randomized rule is a Markov kernel \(Q(\mathrm{d}a\mid x)\) from features to actions. Its risk is linear in \(Q\):
\[
R(Q)=\int\ell(a,y)\,Q(\mathrm{d}a\mid x)P(\mathrm{d}x,\mathrm{d}y).
\]
When the action set is convex and \(a\mapsto\ell(a,y)\) is convex, Jensen's inequality shows that the deterministic barycenter \(f_Q(x)=\int a\,Q(\mathrm{d}a\mid x)\) has no larger risk. Randomization nevertheless remains useful for aggregation, PAC-Bayes analysis, mixed decisions, and nonconvex action spaces.

### Prerequisites and interfaces

The uniform laws used here are developed in <a href="{{ '/notes/empirical-processes/empirical-measures-and-gc/' | relative_url }}">empirical measures and Glivenko-Cantelli theory</a>. Conditional Bayes actions and randomized rules are treated abstractly in <a href="{{ '/notes/statistical-decision-theory/decision-problems-rules-risks/' | relative_url }}">decision problems, rules, and risks</a>. The next pages turn the decomposition above into quantitative bounds through concentration and complexity.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Two inputs have probabilities 0.3 and 0.7 with conditional error rates 0.1 and 0.4. Total error is \(0.03+0.28=0.31\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Change the input probabilities to 0.8 and 0.2, keeping the conditional errors.

\begin{hint}
Average over the new population.
\end{hint}

\begin{solution}
The risk becomes \(0.8(0.1)+0.2(0.4)=0.16\). A change in case mix can change risk with a fixed rule.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hastie, Tibshirani and Friedman, *The Elements of Statistical Learning*, 2nd ed., Chapter 2 on prediction and risk.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
