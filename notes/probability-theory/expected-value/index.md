---
layout: note-detail
breadcrumb_child_label_en: "5. Lebesgue integration and expectation"
breadcrumb_child_label_fr: "5. Intégration de Lebesgue et espérance"
breadcrumb_child_label_zh: "5. 勒贝格积分与期望"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/independence/"
note_next_url: "/notes/probability-theory/moments-kurtosis-tail-behavior/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Decide when an expectation can pass through a limit and compute it from tails.
{: .note-learning-goal}

Expectation is Lebesgue integration against a probability measure. Its power comes from limit theorems that allow one to pass from simple variables to general random variables.

### Lebesgue expectation

The expectation is first defined for nonnegative variables, then by difference.

\begin{definition}\label{definition-lebesgue-expectation}
For \(X\ge0\), \(\mathbb E X=\int_\Omega X\,\mathrm{d}P\), possibly infinite. For general \(X\), the expectation exists if \(\mathbb E X^+\) and \(\mathbb E X^-\) are not both infinite; \(X\in L^1\) if \(\mathbb E|X|\lt\infty\).
\end{definition}

\begin{proposition}\label{proposition-lebesgue-expectation}
On \(L^1\), expectation is linear and monotone, and
\[
|\mathbb EX|\le\mathbb E|X|.
\]
If \(X\ge0\) and \(\mathbb EX=0\), then \(X=0\) almost surely.
\end{proposition}

\begin{proof}
The corresponding facts hold for the Lebesgue integral. For the last claim, Markov's inequality gives
\[
P(X>1/n)\le n\mathbb EX=0
\]
for every \(n\); the event \(\{X>0\}\) is their countable union.
\end{proof}

\begin{theorem}[Tonelli for random series]\label{theorem-tonelli-for-random-series}
If \(X_n\ge0\), then
\[
\mathbb E\sum_{n=1}^{\infty}X_n
=\sum_{n=1}^{\infty}\mathbb EX_n,
\]
with \(+\infty\) allowed. If \(\sum_n\mathbb E|X_n|<\infty\), then \(\sum_nX_n\) converges absolutely almost surely and in \(L^1\), and
\[
\mathbb E\sum_nX_n=\sum_n\mathbb EX_n.
\]
\end{theorem}

\begin{proof}
Monotone convergence applied to partial sums proves the nonnegative identity. If \(\sum_n\mathbb E|X_n|<\infty\), then
\[
\mathbb E\sum_n|X_n|<\infty,
\]
so \(\sum_n|X_n|<\infty\) almost surely. The tails satisfy
\[
\mathbb E\left|\sum_{n>N}X_n\right|
\le\sum_{n>N}\mathbb E|X_n|\longrightarrow0,
\]
giving \(L^1\) convergence and permitting expectation to pass to the limit.
\end{proof}

### Monotone and dominated convergence

Most expectation manipulations reduce to two convergence principles.

\begin{theorem}\label{theorem-monotone-and-dominated-convergence}
If \(0\le X_n\uparrow X\), then \(\mathbb E X_n\uparrow\mathbb E X\). If \(X_n\to X\) almost surely and \(|X_n|\le Y\in L^1\), then \(\mathbb E X_n\to\mathbb E X\).
\end{theorem}

\begin{proof}
Write \(L=\lim E X_n\le EX\) by monotonicity. For any nonnegative finite simple \(s\le X\) and \(0<c<1\), the events \(A_n=\{X_n\ge cs\}\) increase to the whole space up to a null set. Thus \(E X_n\ge cE[s1_{A_n}]\to cEs\) by continuity of probability on each level set. Let \(c\uparrow1\) and take the supremum over \(s\) to obtain equality. This also proves Fatou's inequality for nonnegative \(Z_n\) by applying the result to \(\inf_{j\ge n}Z_j\), whose expectation is bounded by \(\inf_{j\ge n}EZ_j\). Under domination, \(|X|\le Y\) almost surely, so \(X\in L^1\). Fatou applied to \(Y+X_n\ge0\) gives
\[
\mathbb EY+\mathbb EX
\le\mathbb EY+\liminf_n\mathbb EX_n.
\]
Applied to \(Y-X_n\ge0\), it gives
\[
\mathbb EY-\mathbb EX
\le\mathbb EY-\limsup_n\mathbb EX_n.
\]
Hence \(\limsup\mathbb EX_n\le\mathbb EX\le\liminf\mathbb EX_n\), proving convergence. Applying the same argument to \(|X_n-X|\le2Y\) yields \(L^1\) convergence.
\end{proof}

### Tail integration

Nonnegative expectations can be recovered from tail probabilities.

\begin{proposition}\label{proposition-tail-integration}
For \(X\ge0\),
\[
\mathbb E X=\int_0^\infty P(X\gt t)\,\mathrm{d}t.
\]
\end{proposition}

\begin{proof}
Since \(X(\omega)=\int_0^\infty 1_{\{t\lt X(\omega)\}}\,\mathrm{d}t\), Tonelli's theorem gives
\(\mathbb E X=\int_0^\infty \mathbb E1_{\{X\gt t\}}\,\mathrm{d}t=\int_0^\infty P(X\gt t)\,\mathrm{d}t\).
\end{proof}

\begin{corollary}[moments from tails]\label{corollary-moments-from-tails}
For \(p>0\),
\[
\mathbb E|X|^p
=p\int_0^\infty t^{p-1}P(|X|>t)\,\mathrm{d}t.
\]
More generally, for absolutely continuous increasing \(\phi\) with \(\phi(0)=0\),
\[
\mathbb E\phi(X)
=\int_0^\infty\phi'(t)P(X>t)\,\mathrm{d}t
\]
for nonnegative \(X\), whenever either side is defined.
\end{corollary}

\begin{proof}
Pointwise,
\[
\phi(X)=\int_0^X\phi'(t)\,\mathrm{d}t
=\int_0^\infty\phi'(t)\mathbf1_{\{X>t\}}\,\mathrm{d}t.
\]
Tonelli proves the general formula. Taking \(\phi(t)=t^p\) and replacing \(X\) by \(|X|\) gives the moment identity.
\end{proof}

\begin{example}[tail order determines moment thresholds]\label{example-tail-order-determines-moment-thresholds}
If
\[
P(|X|>t)\asymp t^{-\alpha}
\qquad(t\to\infty),
\]
then the tail formula shows
\[
\mathbb E|X|^p<\infty\quad\Longleftrightarrow\quad p<\alpha,
\]
up to behavior near zero. The borderline \(p=\alpha\) diverges logarithmically when the two-sided comparison holds.
\end{example}

\begin{workedexample}[A disappearing spike]\label{application-5}
For uniform \(U\) on \((0,1)\), \(n1_{\{U<1/n\}}\to0\) almost surely while each expectation is one. An integrable common dominator would contradict dominated convergence.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-5}
Compute \(E\lceil X\rceil\) for an exponential variable of rate two.

\begin{hint}
Write a nonnegative integer as a sum of threshold indicators.
\end{hint}

\begin{solution}
For \(x\ge0\), \(\lceil x\rceil=\sum_{k\ge0}1_{\{x>k\}}\). Nonnegativity permits summation inside expectation. The result is \(\sum_{k\ge0}e^{-2k}=1/(1-e^{-2})\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 1.
- Folland, Real Analysis, 2nd ed., Chapter 2, for integral limit theorems.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
