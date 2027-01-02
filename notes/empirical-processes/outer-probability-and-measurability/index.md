---
layout: note-detail
breadcrumb_child_label_en: "2. Outer probability and measurability"
breadcrumb_child_label_fr: "2. Probabilité extérieure et mesurabilité"
breadcrumb_child_label_zh: "2. 外概率与可测性"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/overview-and-roadmap/"
note_next_url: "/notes/empirical-processes/weak-convergence-in-metric-spaces/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Bound probabilities without assuming measurability.
{: .note-learning-goal}

An uncountable supremum of measurable random variables need not be measurable. Since \(\ell^\infty(\mathcal F)\) is usually nonseparable, even the empirical process viewed as a function-valued map may fail to be Borel measurable. Outer probability allows rigorous convergence statements before a separability argument resolves this issue.

### Outer measure and measurable envelopes

\begin{definition}\label{definition-outer-measure-and-measurable-envelopes}
On a probability space \((\Omega,\mathcal A,P)\), the outer probability of an arbitrary set \(A\subseteq\Omega\) is
\[
P^\star(A)=\inf\{P(B):A\subseteq B,\ B\in\mathcal A\}.
\]
For an arbitrary extended-real map \(Z:\Omega\to\overline{\mathbb R}\), its outer expectation is
\[
\mathbb E^\star Z
=\inf\{\mathbb EY:Y\text{ is measurable and }Y\ge Z\},
\]
whenever the positive and negative parts are not both infinite.
\end{definition}

\begin{definition}[minimal measurable majorant]\label{definition-minimal-measurable-majorant}
A measurable \(Z^\star\ge Z\) is a measurable majorant. Under a complete probability space, one can choose \(Z^\star\) so that every measurable majorant \(Y\ge Z\) satisfies \(Y\ge Z^\star\) almost surely. Then
\[
\mathbb E^\star Z=\mathbb EZ^\star.
\]
\end{definition}

Similarly, the maximal measurable minorant \(Z_\star\le Z\) gives inner expectation \(\mathbb E_\star Z=\mathbb EZ_\star\). For an arbitrary event \(A\),
\[
P_\star(A)=1-P^\star(A^c).
\]

### Calculus of outer expectation

\begin{proposition}[Basic properties]\label{proposition-basic-properties}
For arbitrary maps \(X,Y\) and \(a\ge0\):
\[
\begin{aligned}
X\le Y&\Longrightarrow \mathbb E^\star X\le\mathbb E^\star Y,\\
\mathbb E^\star(aX)&=a\mathbb E^\star X,\\
\mathbb E^\star(X+Y)&\le\mathbb E^\star X+\mathbb E^\star Y.
\end{aligned}
\]
If \(Y\) is integrable and measurable, then
\[
\mathbb E^\star(X+Y)=\mathbb E^\star X+\mathbb EY.
\]
\end{proposition}

\begin{proof}
Monotonicity and positive homogeneity follow directly by transforming measurable majorants. If \(X^\star,Y^\star\) are minimal majorants, then \(X^\star+Y^\star\) is a measurable majorant of \(X+Y\), giving subadditivity. When \(Y\) is measurable, a majorant \(Z\ge X+Y\) corresponds one-to-one with the majorant \(Z-Y\ge X\); taking infima of expectations yields equality.
\end{proof}

\begin{proposition}[Outer Markov inequality]\label{proposition-outer-markov-inequality}
If \(Z\ge0\), then for every \(t>0\),
\[
P^\star(Z>t)\le\frac{\mathbb E^\star Z}{t}.
\]
\end{proposition}

\begin{proof}
For every measurable majorant \(Y\ge Z\),
\[
\{Z>t\}\subseteq\{Y>t\},
\]
so \(P^\star(Z>t)\le P(Y>t)\le\mathbb EY/t\). Take the infimum over \(Y\).
\end{proof}

### Outer convergence in probability

\begin{definition}\label{definition-outer-convergence-in-probability}
For maps \(Z_n,Z\) into a metric space \((S,d)\),
\[
Z_n\to_{P^\star} Z
\]
means
\[
P^\star\{d(Z_n,Z)>\varepsilon\}\to0
\quad\text{for every }\varepsilon>0.
\]
Outer \(o_p(1)\) and \(O_p(1)\) use this probability and outer tightness.
\end{definition}

\begin{proposition}[Outer Slutsky principle]\label{proposition-outer-slutsky-principle}
If \(X_n=o_{P^\star}(1)\) and \(Y_n=O_{P^\star}(1)\), then
\[
X_nY_n=o_{P^\star}(1).
\]
\end{proposition}

\begin{proof}
Given \(\varepsilon,\eta>0\), choose \(M\) so that
\[
\limsup_nP^\star(|Y_n|>M)<\eta.
\]
Then
\[
P^\star(|X_nY_n|>\varepsilon)
\le P^\star(|Y_n|>M)
+P^\star(|X_n|>\varepsilon/M).
\]
Take the limsup and then \(\eta\downarrow0\).
\end{proof}

### Why suprema can be nonmeasurable

For each \(f\in\mathcal F\), \(\mathbb G_nf\) is measurable. But
\[
\|\mathbb G_n\|_{\mathcal F}
=\sup_{f\in\mathcal F}|\mathbb G_nf|
\]
is an uncountable supremum; sigma-fields are closed only under countable unions, so measurability does not follow formally. Likewise, the map
\[
\omega\mapsto\{\mathbb G_nf(\omega):f\in\mathcal F\}
\]
may fail to be Borel measurable into nonseparable \(\ell^\infty(\mathcal F)\).

### Pointwise measurable classes

\begin{definition}\label{definition-pointwise-measurable-classes}
A class \(\mathcal F\) is pointwise measurable if a countable subclass \(\mathcal F_0\subseteq\mathcal F\) exists such that, for every \(f\in\mathcal F\), there are \(f_m\in\mathcal F_0\) with
\[
f_m(x)\to f(x)\qquad\text{for every }x\in\mathcal X.
\]
\end{definition}

\begin{proposition}[Measurable supremum reduction]\label{proposition-measurable-supremum-reduction}
If \(\mathcal F\) is pointwise measurable and \(Pf_m\to Pf\) whenever \(f_m\to f\) through the approximating sequence, then
\[
\sup_{f\in\mathcal F}|\mathbb G_nf|
=\sup_{f\in\mathcal F_0}|\mathbb G_nf|,
\]
and the supremum is measurable.
\end{proposition}

\begin{proof}
For every sample,
\[
P_nf_m\to P_nf
\]
because the empirical average has only finitely many evaluation points. By assumption \(Pf_m\to Pf\), hence \(\mathbb G_nf_m\to\mathbb G_nf\). Every coordinate in the large class is therefore a limit of coordinates in the countable class, so the two suprema agree. A countable supremum of measurable variables is measurable.
\end{proof}

\begin{example}\label{example-pointwise-measurable-classes}
The threshold class
\[
\{1_{(-\infty,t]}:t\in\mathbb R\}
\]
is pointwise measurable after using rational thresholds together with a consistent one-sided convention. Monotonicity of distribution functions then identifies the full supremum with a countable one.
\end{example}

### Asymptotic measurability

\begin{definition}\label{definition-asymptotic-measurability}
A sequence of maps \(Z_n\) into a metric space \(S\) is asymptotically measurable if
\[
\mathbb E^\star h(Z_n)-\mathbb E_\star h(Z_n)\to0
\]
for every bounded continuous \(h:S\to\mathbb R\).
\end{definition}

This condition says that any nonmeasurability becomes asymptotically invisible to bounded continuous tests. Weak convergence in the Hoffmann-Jorgensen sense combines outer expectations with asymptotic measurability. In applications, pointwise measurability, image admissibility, or a separable version of the process usually supplies the condition; otherwise outer notation must remain in theorem statements.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For an event between measurable sets of masses 0.4 and 0.6, its inner probability is at least 0.4 and its outer probability at most 0.6.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Two sets have outer probabilities at most 0.1 and 0.2. Bound their union.

\begin{hint}
Use measurable supersets.
\end{hint}

\begin{solution}
For each \(\eta>0\) cover the sets separately at costs below \(0.1+\eta\) and \(0.2+\eta\). Their measurable union costs at most \(0.3+2\eta\). Take the infimum over \(\eta\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §1.2 on outer integrals.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
