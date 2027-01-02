---
layout: note-detail
breadcrumb_child_label_en: "5. Existence, coercivity, and error bounds"
breadcrumb_child_label_fr: "5. Existence, coercivité et bornes d’erreur"
breadcrumb_child_label_zh: "5. 存在性、强制性与误差界"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/smoothness-strong-convexity-condition-numbers/"
note_next_url: "/notes/optimization/lagrange-multipliers/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Distinguish a lower bound from attainment.
{: .note-learning-goal}

Optimality conditions are useful only after a solution is known to exist.
The direct method proves existence by trapping a minimizing sequence in a
compact set and passing to a lower-semicontinuous limit. Error bounds then turn
objective accuracy into distance from the solution set.

### Lower semicontinuity and compact sublevel sets

\begin{definition}\label{definition-lower-semicontinuity-and-compact-sublevel-sets}
A function
\(f:\mathbb R^d\to(-\infty,+\infty]\) is lower semicontinuous at \(x\) if
\[
f(x)\le\liminf_{n\to\infty}f(x_n)
\quad\text{whenever }x_n\to x.
\]
Equivalently, every sublevel set
\(L_\alpha=\{x:f(x)\le\alpha\}\) is closed.
\end{definition}

\begin{theorem}[Direct method in finite dimensions]\label{theorem-direct-method-in-finite-dimensions}
Let \(f:\mathbb R^d\to(-\infty,+\infty]\) be proper, lower semicontinuous,
and bounded below. If one nonempty sublevel set containing a minimizing
sequence is bounded, then \(f\) attains its infimum.
\end{theorem}

\begin{proof}
Choose \(x_n\) with
\(f(x_n)\downarrow f^\star\). Discarding finitely many terms places the
sequence in a bounded sublevel set. Bolzano-Weierstrass gives a subsequence
\(x_{n_k}\to x^\star\). Closedness of the sublevel set keeps the limit in
\(\operatorname{dom}f\), and lower semicontinuity yields
\[
f(x^\star)\le\liminf_k f(x_{n_k})=f^\star.
\]
The reverse inequality follows from the definition of the infimum, hence
\(f(x^\star)=f^\star\).
\end{proof}

### Coercivity prevents escape to infinity

\begin{definition}\label{definition-coercivity-prevents-escape-to-infinity}
A function \(f\) is
coercive if \(f(x_n)\to+\infty\) for every sequence with
\(\|x_n\|\to\infty\). In finite dimensions this is equivalent to boundedness
of every sublevel set.
\end{definition}

\begin{corollary}[Coercive existence theorem]\label{corollary-coercive-existence-theorem}
Every
proper, lower-semicontinuous, coercive function on \(\mathbb R^d\) has a
global minimizer. More generally, if \(C\) is nonempty and closed and
\(f+\iota_C\) is coercive, then \(f\) attains its minimum on \(C\).
\end{corollary}

\begin{proof}
Properness gives a finite
point \(x_0\). The sublevel set
\(\{x:f(x)\le f(x_0)\}\) is nonempty, closed by lower semicontinuity, and
bounded by coercivity, hence compact. Apply the direct method. The
constrained claim is the same argument applied to \(f+\iota_C\).
\end{proof}

\begin{example}[Why the hypotheses differ]\label{example-why-the-hypotheses-differ}
The continuous function \(e^x\) is bounded below but not coercive and does
not attain its infimum. The coercive function
\(f(x)=x^2+\mathbf 1_{\{0\}}(x)\), interpreted with value \(1\) at zero and
\(x^2\) elsewhere, is not lower semicontinuous and has infimum zero without
attaining it. Coercivity controls infinity; lower semicontinuity controls
passage to a finite limit.
\end{example}

### Quadratic growth and parameter error

\begin{definition}\label{definition-quadratic-growth-and-parameter-error}
Let
\(X^\star=\operatorname*{arg\,min}f\ne\varnothing\). The objective has
quadratic growth with constant \(\alpha>0\) on a set \(D\) if
\[
f(x)-f^\star\ge
\frac\alpha2\operatorname{dist}(x,X^\star)^2
\qquad(x\in D).
\]
\end{definition}

Quadratic growth is weaker than strong convexity because the minimizer set
may contain several points and the inequality is required only relative to that
set. Nevertheless, any approximate solution satisfying
\(f(x)-f^\star\le\varepsilon\) obeys
\[
\operatorname{dist}(x,X^\star)\le\sqrt{\frac{2\varepsilon}{\alpha}}.
\]

\begin{proposition}[Gradient error under strong convexity]\label{proposition-gradient-error-under-strong-convexity}
If \(f\) is differentiable and \(\mu\)-strongly convex
with minimizer \(x^\star\), then
\[
\|x-x^\star\|\le\frac1\mu\|\nabla f(x)\|,
\qquad
f(x)-f^\star\le\frac1{2\mu}\|\nabla f(x)\|^2.
\]
\end{proposition}

\begin{proof}
Strong monotonicity with
\(\nabla f(x^\star)=0\) gives
\[
\mu\|x-x^\star\|^2
\le\langle\nabla f(x),x-x^\star\rangle
\le\|\nabla f(x)\|\,\|x-x^\star\|,
\]
proving the first inequality. Strong convexity, now written with base point
\(x\) and comparison point \(x^\star\), gives
\[
f^\star\ge f(x)+\langle\nabla f(x),x^\star-x\rangle
+\frac\mu2\|x-x^\star\|^2.
\]
Maximizing the right-hand error bound over
\(\|x-x^\star\|\) yields the second inequality.
\end{proof}

### Deterministic separation behind consistency

\begin{theorem}[Argmin stability on a compact set]\label{theorem-argmin-stability-on-a-compact-set}
Let \(C\) be compact, let \(M:C\to\mathbb R\) be continuous with unique
minimizer \(x^\star\), and suppose
\(\sup_{x\in C}|M_n(x)-M(x)|\to0\). If
\(x_n\in C\) satisfies
\(M_n(x_n)\le\inf_C M_n+o(1)\), then \(x_n\to x^\star\).
\end{theorem}

\begin{proof}
For each \(\varepsilon>0\),
compactness and uniqueness imply the positive separation
\[
\eta_\varepsilon
=\inf_{\|x-x^\star\|\ge\varepsilon}
\{M(x)-M(x^\star)\}>0.
\]
Uniform convergence gives, for all large \(n\),
\(\sup_C|M_n-M|<\eta_\varepsilon/3\), while approximate optimality has
error below \(\eta_\varepsilon/3\). If
\(\|x_n-x^\star\|\ge\varepsilon\), then
\(M_n(x_n)>M_n(x^\star)+\eta_\varepsilon/3\), contradicting approximate
optimality. Thus \(x_n\) eventually lies in every neighborhood of
\(x^\star\).
\end{proof}

Replacing deterministic uniform convergence by convergence in probability
gives the standard consistency theorem for \(M\)-estimators. Quantitative
versions combine a local growth condition with a stochastic uniform bound to
obtain an estimation rate.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The function \(e^x\) has infimum zero as \(x\to-\infty\) but never attains zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does adding \(x^2\) give a unique minimum?

\begin{hint}
Check growth and curvature.
\end{hint}

\begin{solution}
The sum dominates \(x^2\), so its minimum is attained on a large compact interval. Its second derivative exceeds two, giving uniqueness.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Boyd and Vandenberghe, *Convex Optimization*, Chapters 2–4 on convex sets, functions and optimality.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
