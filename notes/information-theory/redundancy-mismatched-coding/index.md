---
layout: note-detail
breadcrumb_child_label_en: "14. Redundancy and mismatched coding"
breadcrumb_child_label_fr: "14. Redondance et codage mal spécifié"
breadcrumb_child_label_zh: "14. 冗余与错配编码"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/lossless-source-coding-theorem/"
note_next_url: "/notes/information-theory/universal-source-coding-minimax-redundancy/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Quantify a mismatched coding cost.
{: .note-learning-goal}

Relative entropy becomes concrete in coding: it is the excess expected length paid when a code is designed for the wrong distribution.

### Ideal lengths

\begin{definition}\label{definition-ideal-lengths}
For a design distribution \(Q\), the ideal real-valued code length in nats is \(\ell_Q(x)=-\log Q(x)\). Integer prefix lengths add only rounding terms to this ideal picture.
\end{definition}

### Redundancy identity

\begin{proposition}\label{proposition-redundancy-identity}
If the true law is \(P\) but lengths are matched to \(Q\), then
\[
\mathbb E_P\ell_Q(X)=H(P)+D(P\|Q).
\]
Thus relative entropy is the exact ideal excess length.
\end{proposition}

<span id="proof-by-expansion"></span>

\begin{proof}
Expand
\[
\mathbb E_P[-\log Q(X)]=\sum_xP(x)\left[-\log P(x)+\log\frac{P(x)}{Q(x)}\right]
=H(P)+D(P\|Q).
\]

Here \(\ell_Q=-\log Q\) is an ideal real length in the same units as entropy. A positive \(P\) mass at a zero of \(Q\) makes both sides infinite. Rounding to an integer code length would add a separate rounding error.
\end{proof}

### Model selection interpretation

\begin{remark}\label{remark-model-selection-interpretation}
Coding redundancy is the information-theoretic face of likelihood regret. Choosing a model class asks for short codes uniformly over possible sources, which leads naturally to universal coding and MDL principles.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Redundancy under a coding distribution

\begin{theorem}\label{theorem-redundancy-under-a-coding-distribution}
If a code uses ideal lengths
\(\ell_Q(x)=-\log Q(x)\) while data follow \(P\), its expected length is
\[
\mathbb E_P\ell_Q(X)=H(P)+D(P\|Q).
\]
\end{theorem}

\begin{proof}
This is the cross-entropy identity:
\[
-\sum_xP(x)\log Q(x)
=-\sum_xP(x)\log P(x)+
\sum_xP(x)\log\frac{P(x)}{Q(x)}.
\]
\end{proof}

### Pointwise regret and expected redundancy

\begin{definition}\label{definition-pointwise-regret-and-expected-redundancy}
For a model class
\(\{P_\theta:\theta\in\Theta\}\) and universal coding law \(Q\), pointwise regret is
\[
\operatorname{reg}_Q(x^n)
=\log\frac{\sup_\theta P_\theta(x^n)}{Q(x^n)}.
\]
Expected redundancy at \(P_\theta\) is
\[
D(P_\theta^n\|Q).
\]
\end{definition}

Regret compares with the best model chosen after seeing the sequence. Redundancy compares with the true model in expectation. Minimax regret and minimax redundancy are related but not identical finite-sample criteria.

### Mismatch in a memoryless channel decoder

\begin{definition}\label{definition-mismatch-in-a-memoryless-channel-decoder}
A mismatched decoder chooses the codeword maximizing a metric
\(q^n(x^n,y^n)\) that need not equal the true likelihood
\(W^n(y^n\mid x^n)\).
\end{definition}

Its achievable rate is governed by a generalized mutual information, one form of which is
\[
I_{\mathrm{GMI}}(P_X,q)
=\sup_{s\ge0}
\mathbb E\log
\frac{q(X,Y)^s}
{\mathbb E_{\bar X\sim P_X}q(\bar X,Y)^s}.
\]
When \(q=W\) and \(s=1\), this reduces to ordinary mutual information. A seemingly small model mismatch can alter codeword rankings and lower capacity.

### Universal prediction under log loss

\begin{proposition}\label{proposition-universal-prediction-under-log-loss}
If a sequential predictor assigns
\[
Q(x^n)=\prod_{t=1}^nQ(x_t\mid x^{t-1}),
\]
cumulative log-loss regret against \(P\) is
\[
\mathbb E_P\log\frac{P(X^n)}{Q(X^n)}
=D(P^n\|Q).
\]
\end{proposition}

\begin{proof}
The chain product turns cumulative log-loss difference into the log likelihood ratio. Expectation under \(P\) is KL divergence.
\end{proof}

### Plug-in coding and parameter cost

Estimating a \(d\)-dimensional regular parameter and then coding as if it were known typically incurs roughly
\((d/2)\log n\) cumulative redundancy. Intuitively, the estimator localizes the parameter to \(n^{-1/2}\) precision in \(d\) dimensions, leaving about \(n^{d/2}\) distinguishable parameter cells. More precise formulas involve Fisher-information volume and the prior or normalized maximum-likelihood normalization.

### Two-part codes

\begin{definition}\label{definition-two-part-codes}
A two-part code first describes a quantized model index \(\widetilde\theta\), then encodes data with \(P_{\widetilde\theta}\):
\[
L(x^n)=L(\widetilde\theta)-
\log P_{\widetilde\theta}(x^n).
\]
\end{definition}

Fine parameter quantization improves fit but costs model-description bits. Balancing quantization error against parameter code length yields the same \(d\log n/2\) order and motivates minimum description length.

### Robust coding under uncertainty sets

\begin{theorem}\label{theorem-robust-coding-under-uncertainty-sets}
Given a set of possible sources
\(\mathcal P\), the minimax expected redundancy is
\[
\inf_Q\sup_{P\in\mathcal P}D(P\|Q).
\]
Its optimizer is an information center of \(\mathcal P\); under compact convex conditions it equals the capacity of the virtual channel \(P\mapsto X\).
\end{theorem}

\begin{proof}
Use ideal log loss on a finite alphabet and a compact family of laws. The preceding identity identifies each excess length with divergence. For any finite mixture with proportions \(w_j\) and center \(m=\sum w_jP_j\), expanding the log ratio through \(m\) gives \(\sum w_j D(P_j\|Q)=I(J;X)+D(m\|Q)\). Thus the radius bounds the virtual channel capacity.

A maximizing finite mixture exists because the pairs \((m,\sum w_jH(P_j))\) form the compact convex hull of \((P,H(P))\) in finite dimension and \(H(m)-\sum w_jH(P_j)\) is continuous. As in the capacity proof of Chapter 6, adding any law with mass outside the maximizing center's support would increase information by order \(t\log(1/t)\). The one-sided derivative toward any law in the family is then \(D(P\|m)-I(J;X)\le0\). Hence this center attains the radius and gives equality.
\end{proof}

### Support mismatch

If \(Q(x)=0\) where \(P(x)>0\), expected code length and KL redundancy are infinite. Smoothing is therefore not merely numerical: assigning positive probability to unseen symbols is required for robustness. Bayesian mixtures, Krichevsky-Trofimov prediction, and escape mechanisms in practical compressors address this support problem.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A fair source encoded with ideal probabilities \(3/4,1/4\) has mean cost \(-\log_2(3/16)/2\) bits.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute the excess over matched ideal coding.

\begin{hint}
Subtract one bit.
\end{hint}

\begin{solution}
The excess is \(\log_2(4/3)/2>0\), the divergence in the source-to-code direction.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 5 on data compression and the Kraft inequality.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
