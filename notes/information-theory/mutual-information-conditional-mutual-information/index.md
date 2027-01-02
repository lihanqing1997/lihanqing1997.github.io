---
layout: note-detail
breadcrumb_child_label_en: "3. Mutual information and conditional mutual information"
breadcrumb_child_label_fr: "3. Information mutuelle et information mutuelle conditionnelle"
breadcrumb_child_label_zh: "3. 互信息与条件互信息"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/relative-entropy-log-sum-inequality/"
note_next_url: "/notes/information-theory/data-processing-sufficiency/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Reveal dependence by conditioning.
{: .note-learning-goal}

Mutual information measures dependence by comparing the joint law with the product of its marginals. Conditional mutual information is the corresponding obstruction to conditional independence.

### Mutual information

\begin{definition}\label{definition-mutual-information}
For finite \(X,Y\),
\[
I(X;Y)=D(P_{XY}\|P_XP_Y)=H(X)+H(Y)-H(X,Y).
\]
The conditional mutual information is
\[
I(X;Y\mid Z)=H(X\mid Z)-H(X\mid Y,Z).
\]
\end{definition}

### Chain rules

\begin{proposition}\label{proposition-chain-rules}
For random variables \(X_1,\ldots,X_n,Y,Z\),
\[
I(X_1,\ldots,X_n;Y\mid Z)=\sum_{i=1}^n I(X_i;Y\mid Z,X_1,\ldots,X_{i-1}).
\]
Also \(I(X;Y\mid Z)\ge0\), with equality if and only if \(X\) and \(Y\) are conditionally independent given \(Z\).
\end{proposition}

<span id="proof-from-relative-entropy"></span>

\begin{proof}\label{proof-1}
The identity \(I(X;Y)=D(P_{XY}\|P_XP_Y)\) makes nonnegativity immediate. Conditional mutual information is the average of \(D(P_{XY\mid Z=z}\|P_{X\mid Z=z}P_{Y\mid Z=z})\) over \(z\). The chain rule follows by expanding conditional entropies and canceling adjacent terms.

More explicitly the \(i\)th term is \(H(Y\mid Z,X_{<i})-H(Y\mid Z,X_{\le i})\). Telescoping leaves \(H(Y\mid Z)-H(Y\mid Z,X_1^n)\). Each conditional divergence vanishes exactly when the corresponding joint law factors on that positive-mass slice.
\end{proof}

### Independence certificate

\begin{remark}\label{remark-independence-certificate}
The equation \(I(X;Y\mid Z)=0\) is often more useful than the factorization itself: it turns conditional independence into an inequality statement stable under limiting and convexity arguments.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Equivalent representations

\begin{theorem}\label{theorem-equivalent-representations}
For discrete \(X,Y\),
\[
\begin{aligned}
I(X;Y)
&=D(P_{XY}\|P_XP_Y)\\
&=H(X)-H(X\mid Y)\\
&=H(Y)-H(Y\mid X)\\
&=H(X)+H(Y)-H(X,Y).
\end{aligned}
\]
\end{theorem}

\begin{proof}\label{proof-2}
Expand
\[
\log\frac{p(x,y)}{p(x)p(y)}
=\log p(x,y)-\log p(x)-\log p(y)
\]
and integrate. Rearranging with the entropy chain rule gives the other forms.
\end{proof}

\begin{corollary}\label{corollary-equivalent-representations}
\(I(X;Y)\ge0\), with equality exactly when \(X\) and \(Y\) are independent.
\end{corollary}

\begin{proof}\label{proof-of-corollary-equivalent-representations}
The identity with \(D(P_{XY}\|P_XP_Y)\) follows by expanding the likelihood ratio. Gibbs gives nonnegativity. Its equality condition \(P_{XY}=P_XP_Y\) says exactly that every joint mass is the product of its marginals.
\end{proof}

### Information density

\begin{definition}\label{definition-information-density}
The information density is
\[
\imath_{X;Y}(x;y)=
\log\frac{p_{Y\mid X}(y\mid x)}{p_Y(y)}
=\log\frac{p_{XY}(x,y)}{p_X(x)p_Y(y)}.
\]
Mutual information is its expectation. Information density can be negative for particular pairs even though its mean is nonnegative.
\end{definition}

### Conditional mutual information

\begin{theorem}\label{theorem-conditional-mutual-information}
\[
I(X;Y\mid Z)
=\mathbb E_ZD(P_{XY\mid Z}\|
P_{X\mid Z}P_{Y\mid Z})
=H(X\mid Z)-H(X\mid Y,Z)\ge0.
\]
Equality holds exactly when
\(X\perp\!\!\!\perp Y\mid Z\).
\end{theorem}

\begin{proof}\label{proof-3}
Apply the mutual-information identity conditionally at each \(Z=z\) and average. Nonnegativity and equality follow from conditional KL divergence.
\end{proof}

### Information from successive observations {#chain-rules-1}

\begin{theorem}\label{theorem-chain-rules}
\[
I(X;Y,Z)=I(X;Z)+I(X;Y\mid Z),
\]
and more generally
\[
I(X;Y_1,\ldots,Y_n)
=\sum_{i=1}^nI(X;Y_i\mid Y_1,\ldots,Y_{i-1}).
\]
\end{theorem}

\begin{proof}\label{proof-4}
Write
\(I(X;Y,Z)=H(X)-H(X\mid Y,Z)\), add and subtract
\(H(X\mid Z)\), and iterate.
\end{proof}

### Mutual information as expected posterior change

\begin{proposition}\label{proposition-mutual-information-as-expected-posterior-change}
\[
I(X;Y)=
\mathbb E_YD(P_{X\mid Y}\|P_X)
=\mathbb E_XD(P_{Y\mid X}\|P_Y).
\]
\end{proposition}

\begin{proof}\label{proof-5}
Disintegrate the joint KL
\(D(P_{XY}\|P_XP_Y)\) first with respect to \(Y\), then with respect to \(X\), using the relative-entropy chain rule.
\end{proof}

Thus information is the expected KL movement from prior to posterior, or equivalently the expected distinguishability of a conditional output law from the output mixture.

### Entropy bounds

\begin{proposition}\label{proposition-entropy-bounds}
\[
I(X;Y)\le\min\{H(X),H(Y)\}.
\]
Equality \(I(X;Y)=H(X)\) holds exactly when \(X\) is a function of \(Y\) almost surely.
\end{proposition}

\begin{proof}\label{proof-6}
\(I(X;Y)=H(X)-H(X\mid Y)\le H(X)\), and symmetrically. Equality means \(H(X\mid Y)=0\).
\end{proof}

### Interaction information can have either sign

\begin{definition}\label{definition-interaction-information-can-have-either-sign}
The three-variable interaction information is
\[
I(X;Y;Z)=I(X;Y)-I(X;Y\mid Z),
\]
a symmetric quantity that can be positive or negative.
\end{definition}

\begin{example}\label{example-interaction-information-can-have-either-sign}
Let \(X,Y\) be independent fair bits and
\(Z=X\oplus Y\). Then \(I(X;Y)=0\), but given \(Z\), one bit determines the other, so
\(I(X;Y\mid Z)=\log2\). Hence
\(I(X;Y;Z)=-\log2\), expressing synergistic information not present in any pair alone.
\end{example}

### Total correlation

\begin{definition}\label{definition-total-correlation}
For
\(X_1,\ldots,X_n\), total correlation is
\[
\operatorname{TC}(X_1,\ldots,X_n)
=D\!\left(P_{X_1,\ldots,X_n}\middle\|
\prod_iP_{X_i}\right)
=\sum_iH(X_i)-H(X_1,\ldots,X_n).
\]
It is nonnegative and vanishes exactly at mutual independence.
\end{definition}

### Gaussian mutual information

\begin{example}\label{example-gaussian-mutual-information}
If \((X,Y)\) is jointly Gaussian with correlation \(\rho\), then
\[
I(X;Y)=-\frac12\log(1-\rho^2).
\]
More generally, for Gaussian vectors,
\[
I(X;Y)=\frac12\log
\frac{\det\Sigma_X\det\Sigma_Y}{\det\Sigma_{XY}}.
\]
This follows by inserting Gaussian differential entropies; unlike correlation, mutual information detects arbitrary dependence outside the Gaussian family.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Independent fair bits \(X,Y\) have zero mutual information. Given their parity, either bit determines the other, so conditional mutual information is one bit.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the information between \(X\) and parity alone.

\begin{hint}
Condition on either value of \(X\).
\end{hint}

\begin{solution}
The other bit remains fair, making parity fair for both values of \(X\). Thus they are independent and information is zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 2 on entropy, divergence, mutual information and testing bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
