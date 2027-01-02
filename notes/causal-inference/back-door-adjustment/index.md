---
layout: note-detail
breadcrumb_child_label_en: "8. Back-door adjustment"
breadcrumb_child_label_fr: "8. Ajustement par porte arrière"
breadcrumb_child_label_zh: "8. 后门调整"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/d-separation/"
note_next_url: "/notes/causal-inference/do-calculus/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Standardize over a back-door variable.
{: .note-learning-goal}

Back-door adjustment identifies a causal effect by blocking all noncausal paths entering treatment while leaving directed causal paths intact. The criterion formalizes confounder adjustment and also explains why adjusting for mediators or colliders can be harmful.

### The back-door criterion

\begin{definition}\label{definition-the-back-door-criterion}
A set \(Z\) satisfies the
back-door criterion relative to treatment \(A\) and outcome \(Y\) if:

1. no member of \(Z\) is a descendant of \(A\);
2. \(Z\) blocks every path between \(A\) and \(Y\) that begins with an arrow into \(A\).
\end{definition}

### Back-door adjustment theorem

\begin{theorem}\label{theorem-back-door-adjustment-theorem}
If \(Z\) satisfies the back-door criterion and the causal Markov model is valid, then
\[
p(y\mid\operatorname{do}(a))
=\int p(y\mid a,z)\,p(z)\,\mathrm{d}z.
\]
\end{theorem}

\begin{proof}
Let \(G_{\underline A}\) denote the graph with arrows out of \(A\) removed. The back-door criterion implies
\(Y\perp_d A\mid Z\) in \(G_{\underline A}\), so action-observation exchange gives
\(p(y\mid\operatorname{do}(a),z)=p(y\mid a,z)\).
Because \(Z\) contains no descendants of \(A\), intervention on \(A\) does not change its distribution:
\(p(z\mid\operatorname{do}(a))=p(z)\).
Apply total probability.
\end{proof}

### Potential-outcome proof

\begin{theorem}\label{theorem-potential-outcome-proof}
If the graphical criterion entails
\(Y(a)\perp\!\!\!\perp A\mid Z\), then under consistency and positivity,
\[
\mathbb E Y(a)=\mathbb E\{\mathbb E(Y\mid A=a,Z)\}.
\]
\end{theorem}

\begin{proof}
This is iterated expectation, conditional exchangeability, positivity, and consistency in succession:
\[
\mathbb EY(a)
=\mathbb E[\mathbb E\{Y(a)\mid Z\}]
=\mathbb E[\mathbb E\{Y(a)\mid A=a,Z\}]
=\mathbb E[\mathbb E(Y\mid A=a,Z)].
\]
\end{proof}

### Common causes and precision variables

A sufficient adjustment set need not contain every pretreatment variable. Variables causing both \(A\) and \(Y\) must be blocked. A strong predictor of \(Y\) that does not affect \(A\) can improve precision. A variable that affects only \(A\) can amplify finite-sample variance and, under residual unmeasured confounding, may amplify bias. Graphical admissibility and statistical efficiency are separate questions.

### Why mediators are forbidden for total effects

\begin{example}\label{example-why-mediators-are-forbidden-for-total-effects}
In \(A\to M\to Y\),
\[
\sum_m p(y\mid a,m)p(m)
\]
does not equal the total interventional distribution, whose mediator law is
\(p(m\mid a)\). Adjusting for \(M\) blocks the mediated path and targets a different, often cross-world, direct-effect estimand.
\end{example}

### M-bias from collider adjustment

\begin{example}\label{example-m-bias-from-collider-adjustment}
In
\(A\leftarrow U_1\to C\leftarrow U_2\to Y\), the only path between
\(A\) and \(Y\) contains collider \(C\) and is blocked marginally. Adjusting for \(C\) opens the path and induces association. A variable can be measured before treatment and still be an inappropriate adjustment variable.
\end{example}

### The generalized adjustment criterion

\begin{definition}\label{definition-the-generalized-adjustment-criterion}
For total effects, the forbidden set contains descendants, in a graph with incoming treatment arrows removed, of nodes lying on proper directed paths from \(A\) to \(Y\). An adjustment set must avoid this forbidden set and block every proper noncausal path from \(A\) to \(Y\).
\end{definition}

This criterion extends the original back-door condition and allows some descendants of treatment that do not lie on or descend from causal pathways, when they do not create new bias. The original criterion remains a transparent sufficient rule.

### Multiple treatments

For a joint intervention on treatment vector \(\mathbf A\), a proper back-door path cannot pass through another treatment as part of the intervention's causal effect. The adjustment formula becomes
\[
p(y\mid\operatorname{do}(\mathbf a))
=\int p(y\mid\mathbf a,z)p(z)\,\mathrm{d}z
\]
when \(Z\) satisfies the joint adjustment criterion and positivity holds for the treatment vector.

### Minimal versus optimal adjustment sets

\begin{proposition}\label{proposition-minimal-versus-optimal-adjustment-sets}
If both \(Z\) and
\(Z\cup W\) are valid adjustment sets, adding \(W\) does not change the population identifying functional when all conditional laws are correct, but it can change semiparametric efficiency and finite-sample stability.
\end{proposition}

\begin{proof}
Both functionals equal the same interventional distribution by the adjustment theorem. Their estimators condition or weight on different covariate spaces, changing nuisance complexity, residual variance, and overlap.
\end{proof}

### Adjustment cannot repair structural nonidentification

If every path-blocking set includes an unmeasured common cause, no observed adjustment formula exists. Parametric regression does not restore nonparametric identification; it extrapolates through model restrictions. Front-door structure, instruments, proxies, negative controls, sensitivity models, or new data may provide alternatives, but each invokes new assumptions.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With valid adjustment strata of masses 0.3 and 0.7 and treated means 2 and 6, the intervention mean is \(0.3(2)+0.7(6)=4.8\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Control means are 1 and 4. Compute the adjusted effect.

\begin{hint}
Use the same target weights.
\end{hint}

\begin{solution}
The control mean is \(0.3+2.8=3.1\). The mean difference is \(4.8-3.1=1.7\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Pearl, *Causality*, 2nd ed., Chapter 3 on intervention, graphical criteria and identification.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
