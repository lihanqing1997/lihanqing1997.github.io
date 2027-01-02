---
layout: note-detail
breadcrumb_child_label_en: "2. Relative entropy and the log-sum inequality"
breadcrumb_child_label_fr: "2. Entropie relative et inégalité log-sum"
breadcrumb_child_label_zh: "2. 相对熵与 log-sum 不等式"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/entropy-conditional-entropy/"
note_next_url: "/notes/information-theory/mutual-information-conditional-mutual-information/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Check the support condition in divergence.
{: .note-learning-goal}

Relative entropy is not a metric, but it is the central directed measure of separation between probability laws. Its most useful elementary proof engine is the log-sum inequality.

### Relative entropy

\begin{definition}\label{definition-relative-entropy}
For probability measures \(P,Q\) on a finite alphabet, with \(P\ll Q\),
\[
D(P\|Q)=\sum_x P(x)\log\frac{P(x)}{Q(x)}.
\]
If \(P\) charges a point where \(Q\) has mass zero, set \(D(P\|Q)=+\infty\).
\end{definition}

### Log-sum inequality

\begin{theorem}\label{theorem-log-sum-inequality}
For nonnegative numbers \((a_i,b_i)\) with \(a=\sum_i a_i\) and \(b=\sum_i b_i\),
\[
\sum_i a_i\log\frac{a_i}{b_i}\ge a\log\frac{a}{b},
\]
with equality exactly when \(a_i/b_i\) is constant on the active indices.
\end{theorem}

### Gibbs inequality

\begin{corollary}\label{corollary-gibbs-inequality}
Taking \(a_i=P(i)\), \(b_i=Q(i)\), and \(a=b=1\) gives \(D(P\|Q)\ge0\). Equality holds if and only if \(P=Q\). Joint convexity of \(D(P\|Q)\) follows from the same inequality applied after mixing indexed pairs of measures.
\end{corollary}

### Proof by convexity

\begin{proof}
The function \(t\mapsto t\log t\) is convex. Write
\[
\sum_i b_i\frac{a_i}{b_i}\log\frac{a_i}{b_i}\ge b\,\frac{a}{b}\log\frac{a}{b}
\]
by Jensen's inequality with weights \(b_i/b\). The equality condition is the equality condition in Jensen's inequality.
\end{proof}

<!-- rigorous-expansion-2026 -->

### The log-sum inequality

\begin{theorem}\label{theorem-the-log-sum-inequality}
For nonnegative
\(a_i,b_i\),
\[
\sum_i a_i\log\frac{a_i}{b_i}
\ge
\left(\sum_i a_i\right)
\log\frac{\sum_i a_i}{\sum_i b_i},
\]
with the usual extended-value conventions. Equality holds when
\(a_i/b_i\) is constant over indices with \(a_i>0\).
\end{theorem}

\begin{proof}
Put
\(A=\sum_i a_i\), \(B=\sum_i b_i\),
\(p_i=a_i/A\), and \(q_i=b_i/B\). The difference between the two sides is
\[
A\sum_ip_i\log\frac{p_i}{q_i}=A D(p\|q)\ge0.
\]
Alternatively, Jensen applied to the convex function \(t\log t\) proves the same statement. Equality is the equality condition for Jensen.
\end{proof}

### Nonnegativity and the equality case {#gibbs-inequality-1}

\begin{theorem}\label{theorem-gibbs-inequality}
\[
D(P\|Q)=\sum_xP(x)\log\frac{P(x)}{Q(x)}\ge0,
\]
with equality exactly when \(P=Q\). If \(P\not\ll Q\), then
\(D(P\|Q)=+\infty\).
\end{theorem}

\begin{proof}
Apply log-sum with
\(a_x=P(x)\), \(b_x=Q(x)\); both sums equal one. Equality requires a constant ratio, which normalization forces to one.
\end{proof}

### Cross-entropy and mismatch

\begin{proposition}\label{proposition-cross-entropy-and-mismatch}
The cross-entropy of \(P\) relative to \(Q\) is
\[
H(P,Q)=-\sum_xP(x)\log Q(x)=H(P)+D(P\|Q).
\]
Thus coding or predicting \(P\)-data with \(Q\) incurs an excess expected log loss of exactly \(D(P\|Q)\).
\end{proposition}

\begin{proof}
Add and subtract
\(-\sum_xP(x)\log P(x)\) and collect the log ratio.
\end{proof}

### Coarse-graining decreases divergence

\begin{theorem}\label{theorem-coarse-graining-decreases-divergence}
For a partition
\(\{B_j\}\),
\[
D(P\|Q)\ge
\sum_jP(B_j)\log\frac{P(B_j)}{Q(B_j)}.
\]
\end{theorem}

\begin{proof}
Apply the log-sum inequality separately within each cell \(B_j\) and then sum over cells. This is data processing for a deterministic quantizer.
\end{proof}

### Chain rule for relative entropy

\begin{theorem}\label{theorem-chain-rule-for-relative-entropy}
For joint laws \(P_{XY},Q_{XY}\),
\[
D(P_{XY}\|Q_{XY})
=
D(P_X\|Q_X)+
\mathbb E_{P_X}D(P_{Y\mid X}\|Q_{Y\mid X}).
\]
\end{theorem}

\begin{proof}
Factor the likelihood ratio:
\[
\log\frac{p(x,y)}{q(x,y)}
=\log\frac{p_X(x)}{q_X(x)}
+\log\frac{p(y\mid x)}{q(y\mid x)}.
\]
Integrate under \(P_{XY}\).
\end{proof}

### Convexity

\begin{theorem}\label{theorem-convexity}
KL divergence is jointly convex:
\[
D\{\lambda P_1+(1-\lambda)P_2\|
\lambda Q_1+(1-\lambda)Q_2\}
\le
\lambda D(P_1\|Q_1)+(1-\lambda)D(P_2\|Q_2).
\]
\end{theorem}

\begin{proof}
Apply log-sum at each alphabet point to
\(a_1=\lambda p_1(x)\), \(a_2=(1-\lambda)p_2(x)\) and corresponding \(b\)-values, then sum over \(x\).
\end{proof}

### Pinsker's inequality

\begin{theorem}\label{theorem-pinsker-s-inequality}
With
\(\|P-Q\|_{\mathrm{TV}}=\sup_A|P(A)-Q(A)|\),
\[
D(P\|Q)\ge2\|P-Q\|_{\mathrm{TV}}^2
\]
in nats.
\end{theorem}

\begin{proof}[Proof outline.]
Let
\(A=\{p\ge q\}\), for which
\(P(A)-Q(A)=\|P-Q\|_{\mathrm{TV}}\).
Data processing under the binary map \(\mathbf1_A\) reduces KL to Bernoulli divergence. A calculus argument shows
\(\operatorname{kl}(u\|v)\ge2(u-v)^2\). Combine the two inequalities.
\end{proof}

### KL is not a metric

\begin{example}\label{example-kl-is-not-a-metric}
KL is asymmetric and can be infinite in one direction but finite in the other. For
\(P=(1,0)\) and \(Q=(1/2,1/2)\),
\[
D(P\|Q)=\log2,\qquad D(Q\|P)=+\infty.
\]
It also fails the triangle inequality. Its strength is not metric geometry but its roles as expected likelihood ratio, coding redundancy, and large-deviation rate.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(P=(1,0)\) and \(Q=(1/2,1/2)\), \(D(P\|Q)=\log2\) since only the first term contributes.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute the reverse divergence.

\begin{hint}
Inspect the second cell.
\end{hint}

\begin{solution}
The reverse assigns positive numerator mass to a zero denominator. The divergence is infinite.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 2 on entropy, divergence, mutual information and testing bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
