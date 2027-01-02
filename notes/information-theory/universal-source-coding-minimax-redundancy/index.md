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

### Proof by domination

\begin{proof}
For any \(Q_n\), the worst-case regret is at least \(r\) only if \(Q_n(x^n)\ge e^{-r}\sup_P P(x^n)\) for all \(x^n\). Summing over \(x^n\) gives \(1\ge e^{-r}S_n\), hence \(r\ge\log S_n\). The normalized maximum likelihood distribution attains equality.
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
For a regular \(d\)-dimensional iid family on compact \(\Theta\),
\[
\log C_n=
\frac d2\log\frac{n}{2\pi}
+\log\int_\Theta\sqrt{\det I(\theta)}\,\mathrm{d}\theta
+o(1),
\]
under conditions making NML finite. Jeffreys mixture has the same leading minimax redundancy.
\end{theorem}

\begin{proof}[Proof outline.]
Group sequences by their MLE and apply a local quadratic likelihood expansion. Parameter cells of diameter \(n^{-1/2}\) contribute Fisher-volume element
\(\sqrt{\det I(\theta)}\,\mathrm{d}\theta\), while Gaussian integration contributes \((n/2\pi)^{d/2}\). Laplace approximation of Jeffreys mixture yields the same local normalization.
\end{proof}

### Context-tree weighting

For finite-memory binary sources with unknown context tree, context-tree weighting recursively mixes the hypotheses that a node is a leaf or splits into children. It computes an exact Bayesian mixture over exponentially many trees in linear time and achieves redundancy near the best tree plus a model-complexity penalty.

### Lempel-Ziv universality

\begin{theorem}\label{theorem-lempel-ziv-universality}
For every stationary ergodic finite-alphabet source, Lempel-Ziv code length satisfies
\[
\frac1nL_{\mathrm{LZ}}(X^n)\to\overline H(X)
\quad\text{almost surely}.
\]
\end{theorem}

\begin{proof}[Proof outline.]
Parse the sequence into distinct phrases. Combinatorial bounds relate phrase count to code length, while recurrence properties of stationary ergodic processes control phrase lengths by entropy rate. Kraft's inequality supplies the converse lower limit; the parsing construction gives the upper limit.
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
