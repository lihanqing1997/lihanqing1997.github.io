---
layout: note-detail
breadcrumb_child_label_en: "7. Markov morphisms and monotonicity"
breadcrumb_child_label_fr: "7. Morphismes de Markov et monotonie"
breadcrumb_child_label_zh: "7. 马尔可夫态射与单调性"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/reparametrization-invariance/"
note_next_url: "/notes/information-geometry/cencov-theorem/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Compute information lost under merging.
{: .note-learning-goal}

Markov morphisms formalize stochastic transformations of observations. Monotonicity says that processing data cannot increase distinguishability between distributions.

### Markov kernels as maps

A Markov kernel maps probability laws on one space to probability laws on another.

\begin{definition}\label{definition-markov-kernels-as-maps}
Given a Markov kernel \(K(\mathrm{d}y\mid x)\), the pushforward of \(P\) is
\[
(KP)(B)=\int K(B\mid x)P(\mathrm{d}x).
\]
This includes deterministic statistics as the special case \(K(B\mid x)=\mathbf 1\{T(x)\in B\}\).
\end{definition}

\begin{remark}\label{remark-markov-kernels-as-maps}
Markov morphisms are the categorical maps of statistical experiments: they represent randomization, coarse-graining, and observation channels.
\end{remark}

### Data processing for KL

KL divergence decreases under Markov kernels.

\begin{theorem}\label{theorem-data-processing-for-kl}
For probability laws \(P,Q\) and a Markov kernel \(K\),
\[
D_{\mathrm{KL}}(KP\|KQ)\le D_{\mathrm{KL}}(P\|Q).
\]
\end{theorem}

\begin{proof}
In the dominated finite case, write the likelihood ratio after applying \(K\) as a conditional expectation of the original likelihood ratio under the joint law. Jensen's inequality for \(u\log u\) gives the inequality. The general case follows by standard approximation and disintegration.
\end{proof}

### Monotone metrics

A metric is information monotone if stochastic maps cannot increase squared lengths of tangent vectors.

\begin{definition}\label{definition-monotone-metrics}
A Riemannian metric \(g\) on probability models is monotone if for every Markov kernel \(K\),
\[
g_{KP}(Ku,Ku)\le g_P(u,u)
\]
for tangent vectors \(u\) that can be pushed forward by \(K\).
\end{definition}

\begin{proposition}\label{proposition-monotone-metrics}
The Fisher metric is monotone under Markov kernels.
\end{proposition}

\begin{proof}
Represent a tangent vector by a score \(s\). After applying the channel, the pushed-forward score is the conditional expectation \(\mathbb E(s\mid Y)\). Therefore
\[
\mathbb E\{\mathbb E(s\mid Y)^2\}\le \mathbb E(s^2)
\]
by Jensen or conditional-variance decomposition.
\end{proof}

### Sufficiency and equality

Equality in monotonicity is tied to preservation of the relevant likelihood ratios.

\begin{remark}\label{remark-sufficiency-and-equality}
For sufficient statistics, no information is lost and Fisher lengths along the model are preserved. This is the geometric form of the factorization principle.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Statistical maps and score contraction

A Markov kernel \(K(\mathrm{d}y\mid x)\) sends \(P\) to
\(PK(B)=\int K(B\mid x)P(\mathrm{d}x)\). If \(X\sim P_\theta\) and
\(Y\mid X\sim K(\cdot\mid X)\), where \(K\) is parameter independent, then
the induced score is
\[
\dot\ell_\theta^Y(Y)
=E_\theta\{\dot\ell_\theta^X(X)\mid Y\}.
\]

\begin{theorem}[infinitesimal data processing]\label{theorem-infinitesimal-data-processing}
For every tangent direction \(v\),
\[
g_{PK}(K_*v,K_*v)\le g_P(v,v).
\]
Equivalently, \(I_Y(\theta)\preceq I_X(\theta)\).
\end{theorem}

\begin{proof}
The score identity and
conditional Jensen give
\[
E\!\left[E\{\ell_v(X)\mid Y\}^2\right]
\le E\{\ell_v(X)^2\}.
\]
Polarization supplies the bilinear contraction. Geometrically, a Markov map
sends a tangent score to its orthogonal projection onto the subspace observable
through \(Y\).
\end{proof}

### Equality and sufficiency

\begin{proposition}\label{proposition-equality-and-sufficiency}
Equality in Fisher
contraction for a direction \(v\) holds if and only if
\(\ell_v(X)\) is measurable with respect to \(Y\). Equality for every
direction holds when \(Y\) is sufficient; under standard domination and
connectedness conditions, the converse is locally valid.
\end{proposition}

\begin{proof}
Conditional variance gives
\[
E\ell_v^2
=E\{E(\ell_v\mid Y)^2\}+E\{\operatorname{Var}(\ell_v\mid Y)\}.
\]
Thus equality is equivalent to zero conditional variance. If \(Y\) is
sufficient, the conditional law of \(X\) given \(Y\) is independent of
\(\theta\); differentiating the factorization shows that every score is a
function of \(Y\).
\end{proof}

### Congruent embeddings and coarse graining

On finite alphabets, a deterministic statistic combines cells, while a
*congruent embedding* splits each cell into subcells with
parameter-independent probabilities. The latter has a Markov left inverse and
therefore preserves all information. A monotone metric contracts under every
stochastic map and is preserved by congruent embeddings. These operations form
the algebraic core of the Cencov characterization.

\begin{example}[binning]\label{example-binning}
For a multinomial
model with cell score \(s_i\), merging cells in a block \(B\) replaces the
score by
\[
\bar s_B=\frac{\sum_{i\in B}p_is_i}{\sum_{i\in B}p_i}.
\]
The information loss inside that block is
\[
\sum_{i\in B}p_i(s_i-\bar s_B)^2.
\]
Binning is lossless exactly when the score is constant in every block.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Take probabilities \((1/4,1/4,1/2)\) and direction \((1,-1,0)\). The squared Fisher norm is eight. Merging the first two categories erases the entire direction.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find a nonzero direction preserving the norm under this merge.

\begin{hint}
Make the merged scores equal.
\end{hint}

\begin{solution}
For \((1,1,-2)\) the original norm squared is \(4+4+8=16\). The merged direction \((2,-2)\) at equal probabilities has the same value.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Amari and Nagaoka, *Methods of Information Geometry*, Chapters 1–2 on statistical models, Fisher information and invariance.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
