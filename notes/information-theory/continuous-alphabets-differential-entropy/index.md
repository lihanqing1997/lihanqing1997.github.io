---
layout: note-detail
breadcrumb_child_label_en: "21. Continuous alphabets and differential entropy"
breadcrumb_child_label_fr: "21. Alphabets continus et entropie différentielle"
breadcrumb_child_label_zh: "21. 连续字母表与微分熵"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/strong-converses-error-exponents/"
note_next_url: "/notes/information-theory/gaussian-extremality-gaussian-channels/"
note_kind: chapter
note_chapter: 21
---
{% capture lesson %}

**Learning goal.** Compute a scale change of differential entropy.
{: .note-learning-goal}

Differential entropy is useful but delicate: unlike discrete entropy, it is not invariant under smooth changes of coordinates. Mutual information and relative entropy remain invariant quantities.

### Differential entropy

\begin{definition}\label{definition-differential-entropy}
If \(X\) has density \(f\) on \(\mathbb R^d\), its differential entropy is
\[
h(X)=-\int f(x)\log f(x)\,\mathrm{d}x,
\]
when the integral is well-defined.
\end{definition}

### Change of variables

\begin{proposition}\label{proposition-change-of-variables}
If \(X\) has a density and \(Y=g(X)\) for a diffeomorphism \(g\) with integrable log absolute Jacobian and finite input entropy, then
\[
h(Y)=h(X)+\mathbb E\log |\det Dg(X)|.
\]
Thus differential entropy depends on the coordinate scale.
\end{proposition}

\begin{proof}\label{proof-of-proposition-change-of-variables}
The density substitution is \(f_Y(g(x))=f_X(x)/|\det Dg(x)|\). Take minus the logarithm and average under \(X\). The left expectation is precisely \(h(Y)\) by the pushforward law. The two terms on the right are integrable by the hypotheses, giving the sum.
\end{proof}

### Invariant information

\begin{theorem}\label{theorem-invariant-information}
Relative entropy and mutual information are invariant under measurable bijections with measurable inverses, applied separately to each variable for mutual information. In particular, \(I(X;Y)\) is the robust continuous-alphabet analogue of dependence information.
\end{theorem}

<span id="proof-by-jacobian-cancellation"></span>

\begin{proof}\label{proof-1}
Under a smooth bijection, densities acquire reciprocal Jacobian factors. In ratios such as \(f/g\), or \(f_{XY}/(f_Xf_Y)\), these factors cancel. Differential entropy alone has no ratio and keeps the Jacobian term.

For the measurable version, push both laws through the same map and use data processing. The inverse recovers both original laws, so another application bounds the original divergence by the transformed one. For mutual information the product of the two transformations also sends the product of the marginals to the new product, as required.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Integrability of the log density {#differential-entropy-1}

\begin{definition}\label{definition-differential-entropy-2}
If \(X\) has density \(f\) on
\(\mathbb R^d\) and \(f\log f\) is integrable,
\[
h(X)=-\int_{\mathbb R^d}f(x)\log f(x)\,\mathrm{d}x.
\]
\end{definition}

Unlike discrete entropy, differential entropy can be negative and depends on coordinates. Relative entropy and mutual information retain invariant operational meaning.

### The Jacobian contribution to entropy {#change-of-variables-1}

\begin{theorem}\label{theorem-change-of-variables}
If
\(Y=g(X)\) for a differentiable bijection with nonsingular Jacobian, then
\[
h(Y)=h(X)+
\mathbb E\log|\det J_g(X)|.
\]
\end{theorem}

\begin{proof}\label{proof-2}
The transformed density is
\(f_Y(g(x))=f_X(x)/|\det J_g(x)|\). Substitute into
\(-\mathbb E\log f_Y(Y)\).
\end{proof}

\begin{corollary}\label{corollary-change-of-variables}
For invertible matrix \(A\) and vector \(b\),
\[
h(AX+b)=h(X)+\log|\det A|.
\]
In one dimension, \(h(aX+b)=h(X)+\log|a|\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-change-of-variables}
The map \(g(x)=Ax+b\) has inverse \(A^{-1}(y-b)\) and constant Jacobian \(A\). The expected log absolute determinant in the previous theorem is therefore the constant \(\log|\det A|\). In one dimension the determinant is the nonzero slope.
\end{proof}

### Negative entropy

\begin{example}\label{example-negative-entropy}
If
\(X\sim\operatorname{Unif}[0,a]\), then
\[
h(X)=\log a.
\]
This is negative when \(a<1\), showing why differential entropy is not an absolute count of possibilities.
\end{example}

### Quantization limit

\begin{theorem}\label{theorem-quantization-limit}
Let \(X_\Delta\) be uniform scalar quantization of a continuous compactly supported density \(f\) on the real line with bin width \(\Delta\). Then
\[
H(X_\Delta)+\log\Delta\to h(X)
\quad\text{as }\Delta\downarrow0.
\]
\end{theorem}

\begin{proof}\label{proof-3}
For each half-open bin \(I_k=[k\Delta,(k+1)\Delta)\), set \(p_k=\int_{I_k}f\) and let \(f_\Delta=p_k/\Delta\) there. With \(0\log0=0\),
\[
-\int f_\Delta\log f_\Delta
=-\sum_kp_k\log(p_k/\Delta)=H(X_\Delta)+\log\Delta.
\]
The difference between the average on a bin and any value there is bounded by the modulus of continuity of \(f\) at \(\Delta\), tending to zero by uniform continuity. For \(\Delta\le1\), all these averages are bounded by \(\|f\|_\infty\) and vanish outside the support enlarged by one on either side. The continuous function \(u\log u\) extended by zero is bounded on this range. Dominated convergence against a constant times the enlarged interval's indicator proves the result. Unbounded supports require additional tail control.
\end{proof}

### Relative entropy is coordinate invariant

\begin{proposition}\label{proposition-relative-entropy-is-coordinate-invariant}
For a measurable bijection \(g\) with measurable inverse,
\[
D(P_X\|Q_X)=D(P_{g(X)}\|Q_{g(X)}).
\]
\end{proposition}

\begin{proof}\label{proof-4}
If \(P_X\not\ll Q_X\), a witness set maps to a measurable witness for the transformed laws, so both divergences are infinite. Otherwise put \(r=\mathrm{d}P_X/\mathrm{d}Q_X\). Integrating \(r\circ g^{-1}\) over a measurable set \(B\) under the transformed reference law gives \(\int_{g^{-1}(B)}r\,\mathrm{d}Q_X=P_X(g^{-1}(B))\). Thus this is the transformed density ratio. Integrating its logarithm under the transformed first law gives exactly \(\int\log r\,\mathrm{d}P_X\).
\end{proof}

### Mutual information for continuous variables

\begin{theorem}\label{theorem-mutual-information-for-continuous-variables}
\[
I(X;Y)=D(P_{XY}\|P_XP_Y)
=h(X)+h(Y)-h(X,Y)
\]
when all displayed differential entropies exist without indeterminate
\(\infty-\infty\). The KL definition remains valid more generally.
\end{theorem}

\begin{proof}\label{proof-of-theorem-mutual-information-for-continuous-variables}
When the entropies are finite, expand the joint expectation of \(\log(f_{XY}/(f_Xf_Y))\). Marginal integration gives \(E\log f_X(X)=-h(X)\) and the corresponding identity for \(Y\). The joint term contributes \(-h(X,Y)\). For singular laws use the measure-level divergence directly, with infinity when absolute continuity fails.
\end{proof}

If \(Y=X\) for a non-atomic continuous variable, then
\(I(X;Y)=+\infty\): the joint law lies on the diagonal and is singular relative to \(P_XP_Y\). Yet \(h(X)\) may be finite. This is another reason to define information through KL first.

### Conditional differential entropy

\begin{definition}\label{definition-conditional-differential-entropy}
\[
h(X\mid Y)=
-\int p(x,y)\log p(x\mid y)\,
\mathrm{d}x\,\mathrm{d}y,
\]
when integrable. Unlike the discrete case, \(h(X\mid Y)\) can be negative, but
\[
I(X;Y)=h(X)-h(X\mid Y)\ge0.
\]
\end{definition}

### Gaussian entropy

\begin{proposition}\label{proposition-gaussian-entropy}
If
\(X\sim N_d(\mu,\Sigma)\) with \(\Sigma\) positive definite,
\[
h(X)=\frac12\log\{(2\pi e)^d\det\Sigma\}.
\]
\end{proposition}

\begin{proof}\label{proof-5}
\[
-\mathbb E\log f(X)
=\frac d2\log(2\pi)+\frac12\log\det\Sigma+
\frac12\mathbb E[(X-\mu)^\top\Sigma^{-1}(X-\mu)].
\]
The quadratic expectation is \(d\).
\end{proof}

### Entropy under support constraints

\begin{theorem}\label{theorem-entropy-under-support-constraints}
Among densities supported on a measurable set \(A\) of finite volume, the uniform density maximizes differential entropy, with maximum \(\log\operatorname{vol}(A)\).
\end{theorem}

\begin{proof}\label{proof-6}
Let \(U_A\) be uniform on \(A\). Then
\[
D(P\|U_A)=\log\operatorname{vol}(A)-h(P)\ge0.
\]
\end{proof}

### Measure-theoretic caution

Densities depend on a reference measure. The invariant object is relative entropy
\(\int\log(\mathrm{d}P/\mathrm{d}Q)\,\mathrm{d}P\). Differential entropy is the negative KL integrand relative to Lebesgue measure without a normalizable Lebesgue probability, so it inherits coordinate dependence.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A uniform variable on \([0,1/4]\) has density four and entropy \(-\log4\) nats. Multiplying by four gives entropy zero.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Translate the original variable by ten. Find the entropy.

\begin{hint}
Track the density and support length.
\end{hint}

\begin{solution}
The density stays four on an interval of the same length. Its entropy remains \(-\log4\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapters 8–9 on differential entropy and Gaussian channels.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
