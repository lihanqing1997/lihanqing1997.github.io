---
layout: note-detail
breadcrumb_child_label_en: "2. Floating-point arithmetic"
breadcrumb_child_label_fr: "2. Arithmétique flottante"
breadcrumb_child_label_zh: "2. 浮点运算"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/numerical-problems-algorithms-error/"
note_next_url: "/notes/numerical-analysis/conditioning-and-stability/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Explain absorption in arithmetic.
{: .note-learning-goal}

Floating-point arithmetic is the model that explains why algebraically equivalent formulas may have very different numerical behavior.

### Floating-point system

\begin{definition}\label{definition-floating-point-system}
A floating-point system stores numbers as \(\pm m\beta^e\), where the base \(\beta\), precision, and exponent range are finite. The rounding map \(\mathrm{fl}\) sends a real number to a nearby representable number.
\end{definition}

### Standard rounding model

\begin{lemma}\label{lemma-standard-rounding-model}
For correctly rounded arithmetic to nearest with representable inputs and a defined normalized operation \(\circ\in\{+,-,\times,/\}\), the computed result is modeled as \(\mathrm{fl}(a\circ b)=(a\circ b)(1+\delta)\), with \(|\delta|\le u\), provided no overflow or underflow occurs. The constant \(u\) is the unit roundoff.
\end{lemma}

\begin{proof}\label{proof-of-lemma-standard-rounding-model}
In a base-\(\beta\) format with \(p\) significant digits, positive numbers in \([\beta^e,\beta^{e+1})\) have spacing \(\beta^{e-p+1}\). Rounding to nearest keeps the absolute error at most half that spacing. Divide by the magnitude of the exact result, at least \(\beta^e\), to get \(u=\beta^{1-p}/2\). Negative results obey the same bound by symmetry. For an exact zero use \(\delta=0\).
\end{proof}

### Catastrophic cancellation

\begin{proposition}\label{proposition-catastrophic-cancellation}
Subtracting nearly equal numbers can turn small relative input errors into large relative output errors. If \(x\approx y\), then the relative condition of \(x-y\) with respect to perturbations in \(x,y\) is proportional to \((|x|+|y|)/|x-y|\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-catastrophic-cancellation}
Perturb the inputs by at most \(\epsilon|x|\) and \(\epsilon|y|\). Their difference changes by at most \(\epsilon(|x|+|y|)\), attained for opposite perturbation signs in real arithmetic. Divide by the nonzero output magnitude. At equality of inputs relative error is undefined. The amplification concerns inherited input errors even when the subtraction itself is exact.
\end{proof}

### Stable summation

\begin{remark}\label{remark-stable-summation}
Summing in a fixed order may lose small terms when magnitudes vary. Pairwise summation and compensated summation reduce error growth; the point is not that rounding disappears, but that the rounding errors are prevented from accumulating in the worst possible order.
\end{remark}

### Backward stability of elementary operations

\begin{proof}\label{proof-1}
The standard rounding model can be rewritten as an exact operation on slightly perturbed inputs. This observation is the seed of backward error analysis: a computed answer is accepted when it solves a nearby problem and the nearby problem is statistically or physically indistinguishable from the original one.
\end{proof}

<!-- rigorous-expansion-2026 -->

### The standard model

For normalized binary floating point with precision \(p\), unit roundoff is
\(u=2^{-p}\) under rounding to nearest. Away from underflow and overflow,
\[
\operatorname{fl}(x)=x(1+\delta),\qquad|\delta|\le u,
\]
and for \(\circ\in\{+,-,\times,/\}\),
\[
\operatorname{fl}(x\circ y)=(x\circ y)(1+\delta),
\qquad|\delta|\le u.
\]
The relative model for addition is valid for the rounded exact result, even
though cancellation can make that exact result small relative to the operands.

### Products of rounding factors

\begin{lemma}\label{lemma-products-of-rounding-factors}
If
\(|\delta_i|\le u\), \(nu<1\), then
\[
\prod_{i=1}^n(1+\delta_i)^{\rho_i}=1+\theta_n,
\qquad
|\theta_n|\le\gamma_n:=\frac{nu}{1-nu},
\]
for \(\rho_i\in\{-1,1\}\).
\end{lemma}

\begin{proof}\label{proof-2}
Each direct factor lies between \(1-u\) and \(1+u\). Since \((1-u)(1+u)\le1\), both the direct factors and their reciprocals lie in \([1-u,1/(1-u)]\). All are positive. Multiplying the bounds gives
\[
1-nu\le(1-u)^n\le 1+\theta_n\le(1-u)^{-n}\le(1-nu)^{-1}.
\]
The first inequality follows by induction: multiplying \(1-ku\) by \(1-u\) adds a nonnegative \(ku^2\) to \(1-(k+1)u\). Invert to obtain the last inequality. Subtracting one bounds the downward deviation by \(nu\) and the upward one by \(nu/(1-nu)\), the larger value.
\end{proof}

### Sequential summation

\begin{theorem}\label{theorem-sequential-summation}
Naive left-to-right summation
of \(x_1,\ldots,x_n\) produces
\[
\widehat s=\sum_{i=1}^nx_i(1+\theta_{n-i+1}),
\qquad
|\theta_k|\le\gamma_k.
\]
Hence
\[
|\widehat s-\sum_i x_i|
\le\gamma_n\sum_i|x_i|.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Unroll each rounded addition.
Each input is multiplied by the rounding factors from its insertion through the
last addition. Apply the product lemma and the triangle inequality.
\end{proof}

The relative error bound is
\[
\frac{|\widehat s-s|}{|s|}
\le\gamma_n\frac{\sum_i|x_i|}{|\sum_i x_i|}.
\]
The second factor is the condition number of summation and becomes large under
cancellation. No summation algorithm can recover digits destroyed by
ill-conditioned data, though pairwise or compensated summation reduces
algorithmic error.

### Pairwise and compensated summation

A balanced pairwise tree has depth \(\lceil\log_2n\rceil\), giving an error
of order \(\gamma_{\lceil\log_2n\rceil}\sum|x_i|\). Kahan summation carries a
correction for low-order bits and, under standard assumptions, achieves a
leading error near \(2u\sum|x_i|\), essentially independent of \(n\), plus
higher-order terms.

### Cancellation and stable reformulation

\begin{example}\label{example-cancellation-and-stable-reformulation}
For large positive \(x\),
\[
\sqrt{x^2+1}-x
\]
loses significant digits. Rationalization gives
\[
\frac1{\sqrt{x^2+1}+x},
\]
which is algebraically identical but avoids subtracting close numbers.
Stability often comes from changing the formula, not increasing precision.
\end{example}

### Underflow, overflow, and subnormals

The relative-error model fails at gradual underflow, where an absolute error
bound is more appropriate. Scaling, logarithmic representations, and
log-sum-exp prevent avoidable range failures. Reproducibility can also depend on
evaluation order, fused multiply-add, compiler contraction, and parallel
reduction trees.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
At three decimal significant digits, \(1.00+0.001\) rounds to 1.00 because the next larger representable number is 1.01.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compare adding 0.001 ten times to one and adding their sum once.

\begin{hint}
Round after each addition.
\end{hint}

\begin{solution}
Each small update rounds back to 1.00. Their sum 0.0100 added once gives 1.01, showing order dependence.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Higham, *Accuracy and Stability of Numerical Algorithms*, 2nd ed., Chapters 1–3 and 7 on rounding, conditioning and perturbations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
