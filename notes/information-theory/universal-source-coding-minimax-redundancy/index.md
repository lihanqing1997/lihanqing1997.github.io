---
layout: note-detail
breadcrumb_child_label_en: "15. Universal source coding and minimax redundancy"
breadcrumb_child_label_fr: "15. Codage universel de source et redondance minimax"
breadcrumb_child_label_zh: "15. 通用信源编码与极小极大冗余"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/redundancy-mismatched-coding/"
note_next_url: "/notes/information-theory/kolmogorov-complexity-algorithmic-information/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Normalize maximized likelihoods.
{: .note-learning-goal}

Universal coding asks for one code that performs well for many possible sources. The mathematical object is regret or redundancy relative to the best code that knew the source.

### Pointwise regret

\begin{definition}\label{definition-pointwise-regret}
For a model class \(\mathcal P\) on \(\mathcal X^n\) and coding distribution \(Q_n\), the pointwise regret is
\[
\sup_{x^n}\left\{-\log Q_n(x^n)-\inf_{P\in\mathcal P}[-\log P(x^n)]\right\}.
\]
\end{definition}

### Normalized maximum likelihood

\begin{proposition}\label{proposition-normalized-maximum-likelihood}
If
\[
S_n=\sum_{x^n}\sup_{P\in\mathcal P}P(x^n)<\infty,
\]
then the normalized maximum likelihood law
\[
Q_n^\star(x^n)=\frac{\sup_{P\in\mathcal P}P(x^n)}{S_n}
\]
has minimax pointwise regret \(\log S_n\).
\end{proposition}

<span id="proof-by-domination"></span>

\begin{proof}
Write \(a(x^n)=\sup_P P(x^n)\). A worst regret at most \(r\) requires \(Q_n(x^n)\ge e^{-r}a(x^n)\) for every string with positive envelope. Summing gives \(1\ge e^{-r}S_n\), or \(r\ge\log S_n\). The proposed law sums to one and its ratio \(a/Q_n^\star\) equals \(S_n\) wherever the envelope is positive, attaining the bound.
\end{proof}

### Asymptotic parametric scale

\begin{remark}\label{remark-asymptotic-parametric-scale}
For regular \(d\)-dimensional parametric families, minimax redundancy often grows like \((d/2)\log n\) plus lower-order constants. The main lesson is not the constant but the statistical dimension penalty.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Universal codes

\begin{definition}\label{definition-universal-codes}
A sequence of coding laws \(Q_n\) is universal for class \(\mathcal P\) if
\[
\frac1nD(P^n\|Q_n)\to0
\]
for every \(P\in\mathcal P\), or uniformly if the supremum over \(P\) tends to zero.
\end{definition}

### Bayesian mixtures

\begin{definition}\label{definition-bayesian-mixtures}
Given prior \(\pi\) on \(\Theta\),
\[
Q_\pi(x^n)=\int P_\theta(x^n)\,\pi(\mathrm{d}\theta).
\]
\end{definition}

\begin{proposition}\label{proposition-bayesian-mixtures}
For any measurable neighborhood \(B\subseteq\Theta\),
\[
-\log Q_\pi(x^n)
\le-\log\inf_{\theta\in B}P_\theta(x^n)
+\log\frac1{\pi(B)}.
\]
\end{proposition}

\begin{proof}
\(Q_\pi(x^n)\ge\int_BP_\theta(x^n)\pi(\mathrm{d}\theta)
\ge\pi(B)\inf_{\theta\in B}P_\theta(x^n)\). Take negative logarithms.
\end{proof}

### Krichevsky-Trofimov code

\begin{example}\label{example-krichevsky-trofimov-code}
For binary iid data with
\(k\) ones, use the Jeffreys mixture
\[
Q_{\mathrm{KT}}(x^n)=
\int_0^1p^k(1-p)^{n-k}
\frac{p^{-1/2}(1-p)^{-1/2}}{\pi}\,\mathrm{d}p.
\]
Sequentially,
\[
Q(X_{t+1}=1\mid X^t)=
\frac{k_t+1/2}{t+1}.
\]
Its worst-case regret is
\(\tfrac12\log n+O(1)\), matching the one-dimensional parametric order.
\end{example}

### The Shtarkov sum and the normalized code {#normalized-maximum-likelihood-1}

\begin{definition}\label{definition-normalized-maximum-likelihood}
If the Shtarkov sum
\[
C_n=\sum_{x^n}\sup_{\theta}P_\theta(x^n)
\]
is finite, normalized maximum likelihood is
\[
Q_{\mathrm{NML}}(x^n)=
\frac{\sup_\theta P_\theta(x^n)}{C_n}.
\]
\end{definition}

\begin{theorem}\label{theorem-normalized-maximum-likelihood}
NML uniquely minimizes worst-case pointwise regret, and
\[
\inf_Q\sup_{x^n}
\log\frac{\sup_\theta P_\theta(x^n)}{Q(x^n)}
=\log C_n.
\]
\end{theorem}

\begin{proof}
NML makes the regret constant
\(\log C_n\). For arbitrary \(Q\), if every regret were below \(\log C_n\), then
\(Q(x^n)>\sup_\theta P_\theta(x^n)/C_n\) for every sequence; summing would give \(\sum Q>1\), a contradiction.
\end{proof}

### Minimax expected redundancy and channel capacity

\begin{theorem}\label{theorem-minimax-expected-redundancy-and-channel-capacity}
Under finite or compact regular conditions,
\[
\inf_Q\sup_{\theta}D(P_\theta^n\|Q)
=
\sup_{\pi}I_\pi(\Theta;X^n).
\]
\end{theorem}

\begin{proof}
For any prior \(\pi\) and law \(Q\),
\[
\int D(P_\theta^n\|Q)\,\pi(\mathrm{d}\theta)
=I_\pi(\Theta;X^n)+D(P_\pi^n\|Q).
\]
Minimizing the average over \(Q\) chooses the mixture
\(P_\pi^n\) and leaves mutual information. A minimax theorem exchanges infimum and supremum.
\end{proof}

### Regular parametric asymptotics

\begin{theorem}\label{theorem-regular-parametric-asymptotics}
Consider a finite-alphabet iid family on compact \(\Theta\subset\mathbb R^d\) with continuous uniformly positive definite Fisher matrix and positive finite Fisher volume \(J\). Use these sufficient Laplace hypotheses. On sets of strings of Jeffreys mixture probability tending to one, the scaled domains \(\sqrt n(\Theta-\widehat\theta)\) contain every fixed ball eventually, uniformly. The log likelihood relative to its maximum there is \(-u^\top I(\widehat\theta)u/2+o(1)\) uniformly on fixed balls, and the relative likelihood is bounded by \(Ce^{-c\|u\|^2}\) throughout. The total maximized likelihood outside these sets is \(o(n^{d/2})\). Then the NML normalizer satisfies
\[
\log C_n=\tfrac d2\log(n/(2\pi))+\log J+o(1).
\]
If the maximum-to-mixture ratio is also uniformly \(O(n^{d/2})\) and expected log maximum-to-true likelihood ratio is uniformly bounded, Jeffreys coding achieves the leading minimax redundancy \((d/2+o(1))\log n\). Finiteness of NML alone does not imply these estimates.
\end{theorem}

\begin{proof}
Write \(J=\int_\Theta\sqrt{\det I(\theta)}\,d\theta\) and \(m_n\) for the Jeffreys mixture. At an interior maximum change coordinates to \(u=\sqrt n(\theta-\widehat\theta)\). The ratio of mixture to maximum, multiplied by \(n^{d/2}\), becomes the integral of the relative likelihood times \(\sqrt{\det I(\widehat\theta+u/\sqrt n)}/J\). On each fixed ball the stated uniform expansion and continuity replace these factors by \(e^{-u^\top I(\widehat\theta)u/2}\) and \(\sqrt{\det I(\widehat\theta)}/J\) up to uniform \(o(1)\).

Gaussian domination makes discarded tails uniformly small. Gaussian integration cancels the determinant, giving \((2\pi)^{d/2}/J+o(1)\). Summing the resulting maximum likelihoods over the good strings gives \((n/(2\pi))^{d/2}J(1+o(1))\) because their mixture mass tends to one. Add the negligible exceptional contribution and take logs.

For redundancy the lower bound follows by averaging under the Jeffreys prior. The average divergence to any coding law is at least the prior average divergence to the mixture by Chapter 14. This latter divergence equals expected log maximum-to-mixture ratio minus expected log maximum-to-true ratio. The first term has leading coefficient \(d/2\) from the good strings and nonnegativity elsewhere. The second is bounded by assumption. The global ratio bound gives a matching leading upper bound for the mixture. This comparison only identifies the coefficient of \(\log n\).
\end{proof}

### Context-tree weighting

For finite-memory binary sources with unknown context tree, context-tree weighting recursively mixes the hypotheses that a node is a leaf or splits into children. It computes an exact Bayesian mixture over exponentially many trees in linear time and achieves redundancy near the best tree plus a model-complexity penalty.

### Lempel-Ziv universality

\begin{theorem}\label{theorem-lempel-ziv-universality}
For every stationary ergodic finite-alphabet source, the LZ78 code length in the same units as entropy satisfies
\[
\frac1nL_{\mathrm{LZ}}(X^n)\to\overline H(X)
\quad\text{almost surely}.
\]
\end{theorem}

\begin{proof}
Parse by LZ78, starting with the empty phrase. Each complete phrase is a previous phrase followed by one letter, and complete phrases are distinct. Transmit a fixed-width index into the current dictionary and a letter, with a final pointer for any unfinished suffix and the block length in a self-delimiting header. With \(c\) complete phrases the length is at most \(c\log c+O(c+\log n)\) in nats. Distinctness implies \(c/n\to0\) since for any fixed \(K\) only finitely many phrases can have length below \(K\).

Fix a positive order-\(k\) Markov predictor initialized with a fixed padded history. For each complete phrase record its starting context and length. In each group of size \(m\) with the same pair, the conditional probabilities assigned to the distinct strings sum to at most one. Jensen bounds their total surprise below by \(m\log m\).

Summing over groups gives at least \(c\log c-cH(\text{context},\text{length})\). The context entropy is at most \(k\log|\mathcal X|\). Mean phrase length is at most \(n/c\), so comparing the length law with a geometric law of that mean bounds its entropy by \(1+\log(n/c)\). Thus \(c\log c\) is at most the full predictor surprise plus \(o(n)\).

Use the true order-\(k\) conditional probabilities mixed with a fixed positive fraction of uniform noise. Ergodicity makes the predictor surprise per letter converge to the conditional cross entropy. Its excess over the order-\(k\) entropy is at most minus the log weight of the true predictor. Take a countable sequence of weights tending to one, then \(k\to\infty\). This proves the upper limit. For the lower limit the code for fixed \(n\) is prefix-free with termination determined by the decoded length. Kraft bounds \(P(L_n<-\log P(X^n)-n\epsilon)\) by \(e^{-n\epsilon}\) in nats. Borel–Cantelli and Chapter 8 give the reverse limit.
\end{proof}

### Minimum description length

MDL selects the model minimizing total description length. Refined MDL uses NML or luckiness-normalized variants rather than an arbitrary two-part parameter code. Its complexity penalty is determined by the model's distinguishable distributions, not simply raw parameter count; singular models require different asymptotics from regular \(d\log n/2\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For one Bernoulli observation either outcome can have maximized probability one. The normalizing sum is two, giving uniform normalized maximum likelihood.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute the sum for two observations.

\begin{hint}
Separate constant and mixed strings.
\end{hint}

\begin{solution}
The two constant strings contribute one each. Each mixed string has maximum \(1/4\) at \(p=1/2\). The sum is \(5/2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 13 on universal source coding.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
