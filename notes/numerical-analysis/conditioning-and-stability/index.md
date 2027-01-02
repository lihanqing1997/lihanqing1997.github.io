---
layout: note-detail
breadcrumb_child_label_en: "3. Conditioning and stability"
breadcrumb_child_label_fr: "3. Conditionnement et stabilité"
breadcrumb_child_label_zh: "3. 条件数与稳定性"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/floating-point-arithmetic/"
note_next_url: "/notes/numerical-analysis/perturbation-theory/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Separate cancellation from conditioning.
{: .note-learning-goal}

Conditioning belongs to the mathematical problem; stability belongs to the algorithm. Numerical analysis is careful about keeping these two ideas separate.

### Absolute and relative condition numbers

\begin{definition}\label{definition-absolute-and-relative-condition-numbers}
For a differentiable map \(\Phi:X\to Y\), the absolute condition number at \(x\) is \(\|D\Phi(x)\|\). The relative condition number is \(\kappa_{\mathrm{rel}}(x)=\|D\Phi(x)\|\|x\|/\|\Phi(x)\|\), when the denominator is nonzero.
\end{definition}

### Stability

\begin{definition}\label{definition-stability}
An algorithm is forward stable if its forward error is comparable to the unavoidable conditioning error. It is backward stable if its computed output is the exact output for a small perturbation of the input.
\end{definition}

### Conditioning-stability principle

\begin{theorem}\label{theorem-conditioning-stability-principle}
If an algorithm is backward stable and the problem has relative condition number \(\kappa\), then the relative forward error is typically bounded by a constant times \(\kappa u\), up to higher-order terms. Thus poor conditioning cannot be repaired by a stable algorithm; instability can ruin even a well-conditioned problem.
\end{theorem}

\begin{proof}\label{proof-of-theorem-conditioning-stability-principle}
Write the output as \(F(x+\Delta x)\) with \(\|\Delta x\|\le Cu\|x\|\). At differentiable nonzero data with \(F(x)\ne0\) use the backward-to-forward theorem below with \(\eta=Cu\). This gives relative error at most \(C\kappa u+o(u)\). The factor \(C\) belongs to the implementation, whereas \(\kappa\) measures data sensitivity.
\end{proof}

### Residual versus error

\begin{proposition}\label{proposition-residual-versus-error}
A small residual implies a small forward error only after multiplication by an appropriate condition number. For linear systems, \(\|r\|/\|b\|\) controls \(\|\widehat x-x\|/\|x\|\) through \(\kappa(A)\), not by itself.
\end{proposition}

\begin{proof}\label{proof-of-proposition-residual-versus-error}
For invertible \(A\) let \(r=b-A\widehat x\) and \(x=A^{-1}b\ne0\). Then \(x-\widehat x=A^{-1}r\). Use \(\|b\|\le\|A\|\|x\|\) to obtain \(\|\widehat x-x\|/\|x\|\le\kappa(A)\|r\|/\|b\|\). For \(A=\operatorname{diag}(1,\epsilon)\), \(b=(1,0)\) and \(\widehat x=(1,1)\) the residual norm is \(\epsilon\) while relative error equals one.
\end{proof}

### Diagnostic interpretation

\begin{remark}\label{remark-diagnostic-interpretation}
When a computation fails, the first question is whether the problem is ill conditioned or the algorithm is unstable. These require different fixes: reformulate or regularize the problem in the first case, change the algorithm in the second.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Problem sensitivity versus algorithm behavior

Conditioning belongs to the mathematical problem \(F\); stability belongs
to an algorithm. A backward-stable algorithm returns
\[
\widehat y=F(x+\delta x),
\qquad
\frac{\|\delta x\|}{\|x\|}\le C u+O(u^2),
\]
where \(C\) grows moderately with dimension. Combining backward stability with
conditioning yields a forward-error bound of size
\(C\kappa_{\mathrm{rel}}(x)u\) to first order.

\begin{theorem}[backward-to-forward transfer]\label{theorem-backward-to-forward-transfer}
If \(F\) is differentiable at \(x\ne0\) with \(F(x)\ne0\), \(\widehat y=F(x+\delta x)\), and
\(\|\delta x\|/\|x\|\le\eta\), then
\[
\frac{\|\widehat y-F(x)\|}{\|F(x)\|}
\le\kappa_{\mathrm{rel}}(x)\eta+o(\eta).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-backward-to-forward-transfer}
By differentiability \(F(x+\delta x)-F(x)=DF(x)\delta x+R\) with \(\|R\|/\|\delta x\|\to0\). Divide the norm bound by \(\|F(x)\|\). The linear term is bounded by \(\|DF(x)\|\|x\|\eta/\|F(x)\|\) and the remainder by \(o(1)\eta\|x\|/\|F(x)\|\). This proves the stated first-order estimate.
\end{proof}

A large forward error from a backward-stable algorithm diagnoses an
ill-conditioned problem, not an unstable implementation.

### Componentwise and normwise analysis

Normwise backward error permits a perturbation bounded in one global norm.
Componentwise error requires
\[
|\delta x_i|\le\eta|x_i|
\]
and is more informative for badly scaled data. For linear systems, the
componentwise condition number can differ drastically from
\(\kappa_2(A)\). Scaling rows and columns can improve normwise conditioning
without changing the underlying componentwise problem.

### Mixed stability

Some algorithms admit a mixed statement: the computed answer is close to
the exact answer for nearby data, rather than exactly equal to it. This is still
useful if the extra output perturbation is small relative to the problem's
scale. The precise theorem should name which quantities are perturbed and in
which norm.

### Composition of stable stages

\begin{proposition}\label{proposition-composition-of-stable-stages}
Backward stability is not
automatically preserved by composing two stable algorithms. It is preserved to
first order when the intermediate map is well conditioned and the second
stage's backward perturbation can be pulled back through a locally stable
inverse of the first map.
\end{proposition}

\begin{proof}\label{proof-of-proposition-composition-of-stable-stages}
Write the composed output as \(G(F(x+\Delta x)+e)\). If the intermediate perturbation stays in the inverse chart and \(F^{-1}\) is Lipschitz there with constant \(L\), the input \(x'=F^{-1}(F(x+\Delta x)+e)\) satisfies \(\|x'-x\|\le\|\Delta x\|+L\|e\|\). Thus both stagewise \(O(u)\) errors pull back to one \(O(u)\) perturbation at fixed nonzero scales. Without a suitable inverse take \(F(x)=1\) and \(G(y)=y\). Computing the first exactly and the second as \(y(1+u)\) gives two backward-stable stages, yet no input perturbation changes the exact constant result to \(1+u\).
\end{proof}

For example, explicitly forming \(A^{-1}\) stably and then multiplying by
\(b\) is not as stable as solving \(Ax=b\): perturbations in the inverse may
not correspond to a small perturbation of \(A\). Stability is attached to a
problem formulation, not to isolated subroutines.

### Residual-based backward error for linear systems

\begin{proposition}\label{proposition-residual-based-backward-error-for-linear-systems}
For
\(r=b-A\widehat x\), the smallest normwise perturbation in \(b\) alone making
\(\widehat x\) exact is \(\|r\|/\|b\|\). Allowing perturbations in both \(A\)
and \(b\), a common relative backward error is
\[
\eta(\widehat x)
=\frac{\|r\|}
{\|A\|\|\widehat x\|+\|b\|}.
\]
\end{proposition}

\begin{proof}\label{proof-1}
Any admissible perturbations
satisfy
\[
r=\Delta A\,\widehat x-\Delta b,
\]
so
\(\|r\|\le\eta(\|A\|\|\widehat x\|+\|b\|)\). Equality can be attained in
subordinate norms by rank-one perturbations aligned with the residual, giving
the formula.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For small positive \(x\), \(\sqrt{1+x}-1=x/(\sqrt{1+x}+1)\) avoids subtracting close numbers.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the limiting relative condition number at zero from the right.

\begin{hint}
Use \(xf'(x)/f(x)\).
\end{hint}

\begin{solution}
Rationalizing gives \((\sqrt{1+x}+1)/(2\sqrt{1+x})\), tending to one. The cancellation is algorithmic.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Higham, *Accuracy and Stability of Numerical Algorithms*, 2nd ed., Chapters 1–3 and 7 on rounding, conditioning and perturbations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
