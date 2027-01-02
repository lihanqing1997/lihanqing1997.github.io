---
layout: note-detail
breadcrumb_child_label_en: "9. Margins in classification"
breadcrumb_child_label_fr: "9. Marges en classification"
breadcrumb_child_label_zh: "9. 分类中的间隔"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/covering-numbers-and-entropy/"
note_next_url: "/notes/statistical-learning/surrogate-losses-and-calibration/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Compare functional and geometric margins.
{: .note-learning-goal}

Margin theory explains why classification can generalize well even when the classifier class is large: confident correct predictions are less sensitive to small perturbations.

### Functional and geometric margins

For linear classifiers, the same separating rule can be rescaled, so the meaningful quantity is normalized margin.

\begin{definition}\label{definition-functional-and-geometric-margins}
For labels \(Y\in\{-1,1\}\) and score \(f\), the functional margin is \(Yf(X)\). For a linear score \(f_w(x)=\langle w,x\rangle+b\), the geometric margin of \((x,y)\) is
\[
\frac{y(\langle w,x\rangle+b)}{\|w\|_2}.
\]
\end{definition}

\begin{remark}\label{remark-functional-and-geometric-margins}
The sign of the margin determines correctness; its magnitude measures confidence. Large-margin methods control the norm of the scoring function while forcing margins to be positive.
\end{remark}

### Margin losses

Margin losses upper bound zero-one error and are easier to optimize.

\begin{definition}\label{definition-margin-losses}
A margin loss has the form \(\phi(yf(x))\), where \(\phi:\mathbb R\to[0,\infty)\). Common choices include the hinge loss \((1-u)_+\), logistic loss \(\log(1+e^{-u})\), and exponential loss \(e^{-u}\).
\end{definition}

\begin{proposition}\label{proposition-margin-losses}
If \(\phi(u)\ge \mathbf 1\{u\le0\}\), then
\[
P(Yf(X)\le0)\le P\phi(Yf(X)).
\]
\end{proposition}

\begin{proof}\label{proof-1}
The pointwise inequality \(\mathbf 1\{Yf(X)\le0\}\le \phi(Yf(X))\) holds for every observation. Taking expectations gives the result.
\end{proof}

### Margin bounds

Generalization can be controlled by the complexity of the real-valued score class and the inverse margin.

\begin{theorem}\label{theorem-margin-bounds}
Let \(\mathcal F\) be a class of scores bounded by \(B\). With probability at least \(1-\delta\), for every \(f\in\mathcal F\) and every \(\gamma>0\),
\[
P(Yf(X)\le0)
\le P_n(Yf(X)\le\gamma)
+\frac{2}{\gamma}\widehat{\mathfrak R}_n(\mathcal F_Y)
+3\sqrt{\frac{\log(2/\delta)}{2n}},
\]
where \(\mathcal F_Y=\{(x,y)\mapsto yf(x):f\in\mathcal F\}\).
\end{theorem}

\begin{proof}\label{proof-2}
Upper bound the zero-one loss by the ramp loss that equals \(1\) on \((-\infty,0]\), equals \(0\) on \([\gamma,\infty)\), and is \(1/\gamma\)-Lipschitz. Apply the Rademacher generalization bound to this loss class and use contraction to obtain the complexity term. The empirical ramp loss is bounded by \(P_n(Yf(X)\le\gamma)\).
\end{proof}

### Low-noise fast rates

Margins in the distribution can improve rates beyond the slow \(n^{-1/2}\) scale.

\begin{definition}\label{definition-low-noise-fast-rates}
A low-noise or margin condition controls the mass near the decision boundary, for example
\[
P_X(|\eta(X)-1/2|\le t)\le Ct^\alpha.
\]
\end{definition}

\begin{remark}\label{remark-low-noise-fast-rates}
When little mass lies near the boundary, disagreement with the Bayes classifier has excess risk comparable to a stronger distance. This curvature is what enables fast-rate classification bounds.
\end{remark}

### Two distinct meanings of margin

The word margin is used for two mathematically different objects. The *geometric margin* \(Yf(X)/\|f\|\) is a property of a fitted score and its normed function class. The *distributional margin* \(|2\eta(X)-1|\) is a property of the data-generating law and measures how decisively the Bayes action is determined. Large-margin generalization bounds use the first; low-noise fast rates use the second.

### Distance to a separating hyperplane

\begin{proposition}\label{proposition-distance-to-a-separating-hyperplane}
For the affine hyperplane
\(H=\{z:w^\top z+b=0\}\) with \(w\ne0\), the signed Euclidean distance from \(x\) to \(H\) is
\[
\frac{w^\top x+b}{\|w\|_2}.
\]
\end{proposition}

\begin{proof}\label{proof-3}
The closest point must lie on the normal line \(x-tw\). Solving
\(w^\top(x-tw)+b=0\) gives
\(t=(w^\top x+b)/\|w\|_2^2\). The signed length of the displacement along the unit normal \(w/\|w\|_2\) is the displayed ratio.
\end{proof}

### Scale-sensitive margin classes

\begin{definition}\label{definition-scale-sensitive-margin-classes}
A real-valued class \(\mathcal F\)
\(\gamma\)-shatters \(x_1,\ldots,x_m\) if there are thresholds \(r_i\) such that for every \(s\in\{-1,1\}^m\), some \(f\in\mathcal F\) satisfies
\[
s_i\{f(x_i)-r_i\}\ge\gamma,\qquad i=1,\ldots,m.
\]
The largest such \(m\) is the fat-shattering dimension
\(\operatorname{fat}_\gamma(\mathcal F)\).
\end{definition}

\begin{theorem}\label{theorem-scale-sensitive-margin-classes}
Let
\(\mathcal F=\{x\mapsto w^\top x:\|w\|_2\le B\}\) on
\(\{x:\|x\|_2\le R\}\). Then
\[
\operatorname{fat}_\gamma(\mathcal F)
\le \min\!\left\{p,\left\lfloor\frac{B^2R^2}{\gamma^2}\right\rfloor\right\}
\]
for homogeneous predictors and \(\gamma>0\). A bounded affine model can instead use augmented vectors \((x,1)\) with dimension \(p+1\) and radius \(\sqrt{R^2+1}\), bounding the entire augmented coefficient norm.
\end{theorem}

\begin{proof}\label{proof-4}
For shattered points sum the signed inequalities and maximize over \(w\). This gives \(m\gamma\le B\|\sum_i s_ix_i\|-\sum_i s_ir_i\) for every sign vector. Average independent fair signs. The thresholds disappear, and Jensen bounds the expected norm by \(\sqrt{\sum_i\|x_i\|^2}\le R\sqrt m\) because mixed terms have zero mean. Squaring gives the integer bound.

If \(m>p\), take a nonzero dependence \(\sum_i a_ix_i=0\). Choose \(s_i=\operatorname{sign}a_i\) on nonzero coordinates, multiply each inequality by \(|a_i|\), and sum to obtain \(-\sum a_ir_i\ge\gamma\sum |a_i|\). Opposite signs yield the reverse left side with the same strictly positive lower bound. This is impossible.
\end{proof}

### A norm-margin sample bound

\begin{corollary}\label{corollary-a-norm-margin-sample-bound}
If \(\|X\|_2\le R\), then with probability at least \(1-\delta\), every \(w\) with \(\|w\|_2\le B\) satisfies
\[
P(Yw^\top X\le0)
\le P_n(Yw^\top X\le\gamma)
+\frac{2BR}{\gamma\sqrt n}
+3\sqrt{\frac{\log(2/\delta)}{2n}}.
\]
\end{corollary}

\begin{proof}\label{proof-5}
Apply the preceding ramp-loss bound and the Rademacher estimate
\(\widehat{\mathfrak R}_n(\mathcal F)\le
B\{\sum_i\|X_i\|^2\}^{1/2}/n\le BR/\sqrt n\).
\end{proof}

The bound is invariant under simultaneous rescaling of \(w\) and \(\gamma\), because only \(B/\gamma\) matters. It therefore measures normalized geometric separation rather than an arbitrary functional-margin scale.

### Tsybakov and Bernstein conditions

\begin{theorem}\label{theorem-tsybakov-and-bernstein-conditions}
Let
\(g^*=\mathbf1\{\eta\ge1/2\}\), let
\(d(g,g^*)=P_X(g\ne g^*)\), and suppose
\[
P_X(|2\eta(X)-1|\le t)\le Ct^\alpha.
\]
Then
\[
d(g,g^*)\le
C'\{R(g)-R(g^*)\}^{\alpha/(1+\alpha)}
\]
and the excess loss
\(Z_g=\mathbf1\{g(X)\ne Y\}-\mathbf1\{g^*(X)\ne Y\}\) obeys
\[
\mathbb EZ_g^2=d(g,g^*)
\le C'(\mathbb EZ_g)^{\alpha/(1+\alpha)}.
\]
\end{theorem}

\begin{proof}\label{proof-6}
For every \(t>0\),
\[
d(g,g^*)\le P(|2\eta-1|\le t)
+P(g\ne g^*,|2\eta-1|>t)
\le Ct^\alpha+\frac{R(g)-R(g^*)}{t}.
\]
Balance the terms with
\(t\asymp\{R(g)-R(g^*)\}^{1/(1+\alpha)}\).
Since \(Z_g^2=\mathbf1\{g\ne g^*\}\), the variance relation follows.
\end{proof}

### Massart's bounded-noise regime

\begin{corollary}\label{corollary-massart-s-bounded-noise-regime}
If
\(|2\eta(X)-1|\ge h>0\) almost surely, then
\[
R(g)-R(g^*)\ge h\,P_X(g\ne g^*),
\qquad
\operatorname{Var}(Z_g)\le h^{-1}\mathbb EZ_g.
\]
This linear Bernstein condition can yield excess-risk rates of order
\(d/n\) for VC classes, rather than the generic \(\sqrt{d/n}\) scale.
\end{corollary}

\begin{proof}\label{proof-of-corollary-massart-s-bounded-noise-regime}
The conditional excess error is \(|2\eta-1|1\{g\ne g^*\}\). Integrating its lower bound gives the first inequality. Since \(Z_g^2=1\{g\ne g^*\}\), its second moment bounds the variance and equals the disagreement probability. The fast rate additionally needs a local complexity bound. For example the fixed-point argument of Chapter 3 applies if the expected local fluctuation is at most \(C\sqrt{rd/n}\), since \(r=64C^2d/n\) makes this at most \(r/8\).
\end{proof}

### Margins under adversarial perturbation

\begin{proposition}\label{proposition-margins-under-adversarial-perturbation}
Let
\(f_w(x)=w^\top x+b\), and let perturbations satisfy
\(\|\Delta\|\le\rho\) for a norm with dual \(\|\cdot\|_*\). Then
\[
\inf_{\|\Delta\|\le\rho}y f_w(x+\Delta)
=y f_w(x)-\rho\|w\|_*.
\]
The classification is robust to every such perturbation exactly when its functional margin exceeds \(\rho\|w\|_*\).
\end{proposition}

\begin{proof}\label{proof-7}
Hölder's inequality gives
\(yw^\top\Delta\ge-\|w\|_*\|\Delta\|\ge-\rho\|w\|_*\). Equality is attained by a dual-norm maximizer in finite dimensions.
\end{proof}

This identity connects robust classification to norm regularization: the perturbation geometry chooses the dual norm appearing in the robust margin.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A correctly signed score of six with weight norm three gives geometric margin two. Doubling the score and weights leaves the margin unchanged.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does changing only the intercept preserve every margin?

\begin{hint}
Track the signed score.
\end{hint}

\begin{solution}
An intercept shift \(c\) changes a margin by \(yc/\|w\|\). Opposite labels experience opposite changes, so invariance generally fails.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Bartlett, Jordan and McAuliffe (2006), *Convexity, Classification, and Risk Bounds*. Check the conditional minimizer before comparing risks.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
