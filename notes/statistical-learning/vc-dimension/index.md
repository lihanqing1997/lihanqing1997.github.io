---
layout: note-detail
breadcrumb_child_label_en: "6. VC dimension"
breadcrumb_child_label_fr: "6. Dimension VC"
breadcrumb_child_label_zh: "6. VC 维"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/bias-variance-and-approximation/"
note_next_url: "/notes/statistical-learning/rademacher-complexity/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Determine a shattering dimension.
{: .note-learning-goal}

VC dimension is the fundamental combinatorial measure for binary classification classes. It controls how many labelings the class can realize and therefore how severe overfitting can be.

### Shattering and growth

A class is complex if it can realize all dichotomies on large finite sets.

\begin{definition}\label{definition-shattering-and-growth}
For a class \(\mathcal C\) of subsets of \(\mathcal X\), the growth function is
\[
\Pi_{\mathcal C}(n)=\max_{x_1,\ldots,x_n}\left|\{(1_C(x_1),\ldots,1_C(x_n)):C\in\mathcal C\}\right|.
\]
The VC dimension is the largest \(d\) such that some \(d\)-point set is shattered, meaning \(\Pi_{\mathcal C}(d)=2^d\).
\end{definition}

\begin{example}\label{example-shattering-and-growth}
Intervals on \(\mathbb R\) have VC dimension \(2\). Two points can be shattered; three ordered points cannot realize the labeling \(1,0,1\).
\end{example}

### Sauer-Shelah lemma

Finite VC dimension forces polynomial growth of the number of labelings.

\begin{theorem}\label{theorem-sauer-shelah-lemma}
If \(\operatorname{VC}(\mathcal C)=d<\infty\), then for \(n\ge d\),
\[
\Pi_{\mathcal C}(n)\le \sum_{j=0}^d {n\choose j}\le \left(\frac{en}{d}\right)^d.
\]
\end{theorem}

\begin{proof}
The Sauer-Shelah induction counts traces on \(n\) points by separating sets according to whether their trace changes when the last point is removed. The changing part corresponds to subsets shattered by the class on the first \(n-1\) points, so the recursion is bounded by the binomial recursion \(\sum_{j\le d}{n-1\choose j}+\sum_{j\le d-1}{n-1\choose j}=\sum_{j\le d}{n\choose j}\). The final inequality is the standard binomial bound.
\end{proof}

### VC inequality

VC classes satisfy uniform convergence for binary losses.

\begin{theorem}\label{theorem-vc-inequality}
For a VC class \(\mathcal C\) of dimension \(d\), there is a universal constant \(K\) such that with probability at least \(1-\delta\),
\[
\sup_{C\in\mathcal C}|P_nC-PC|
\le K\sqrt{\frac{d\log(en/d)+\log(1/\delta)}{n}}
\]
for \(n\ge d\).
\end{theorem}

\begin{proof}
Symmetrization reduces the expected supremum to random signs on the sample. Conditional on the sample, only \(\Pi_{\mathcal C}(n)\) distinct label vectors occur. A finite-class maximal inequality and Sauer-Shelah bound the expected supremum by the displayed complexity scale. A bounded-differences concentration step converts expectation to a high-probability statement.
\end{proof}

### Examples and invariances

VC dimension is stable under many geometric transformations but sensitive to algebraic richness.

\begin{proposition}\label{proposition-examples-and-invariances}
Halfspaces in \(\mathbb R^p\) have VC dimension \(p+1\).
\end{proposition}

\begin{proof}
Any \(p+1\) affinely independent points can be shattered by separating selected vertices of a simplex from the remaining vertices. Conversely, Radon's theorem says any \(p+2\) points can be partitioned into two subsets with intersecting convex hulls, so no hyperplane can separate those two labels. Hence the VC dimension is \(p+1\).
\end{proof}

### The combinatorial dimension of common classes

\begin{proposition}\label{proposition-the-combinatorial-dimension-of-common-classes}
The following VC dimensions hold:
\[
\begin{array}{c|c}
\text{class}&\text{VC dimension}\\ \hline
\{(-\infty,t]:t\in\mathbb R\}&1\\
\{[a,b]:a\le b\}&2\\
\text{axis-aligned rectangles in }\mathbb R^p&2p\\
\text{Euclidean balls in }\mathbb R^p&p+1.
\end{array}
\]
\end{proposition}

\begin{proof}
Thresholds realize both labels at one point but cannot select just the larger of two points. Intervals select any subset of two distinct points, while an interval containing both extremes of three must contain the middle one.

For boxes use the \(2p\) signed coordinate vectors. Start with \([-1,1]^p\) and move the face corresponding to each excluded point halfway toward zero. For the upper bound choose one point attaining each coordinate minimum and maximum. A box containing these at most \(2p\) witnesses contains all the points, so any extra point cannot be independently excluded.

For balls take the \(p+1\) vertices of a regular simplex on the unit sphere. Affine independence allows an affine function \(w^\top x+b\) taking arbitrary prescribed signs there. On the unit sphere \(w^\top x+b\ge0\) is the ball inequality \(\|x-w/2\|^2\le1+\|w\|^2/4+b\) when at least one vertex is selected. A distant small ball realizes the empty set.

Conversely any \(p+2\) points admit nonzero coefficients \(a_i\) with \(\sum a_i=0\) and \(\sum a_ix_i=0\). For every ball the weighted sum of scores \(r^2-\|x_i-c\|^2\) is the fixed number \(-\sum a_i\|x_i\|^2\). Selecting the positive coefficients and excluding the negative ones forces this sum positive. Reversing the labels forces it negative. Both cannot occur.
\end{proof}

### A complete Sauer-Shelah induction

\begin{proof}[Proof of the Sauer-Shelah lemma.]
Let
\(m(n,d)\) be the largest number of traces on an \(n\)-point set among classes of VC dimension at most \(d\). Fix the last point \(x_n\). Let \(\mathcal A\) be the traces on the first \(n-1\) points that occur with at least one label at \(x_n\), and let \(\mathcal B\subset\mathcal A\) be those occurring with both labels. Then the total number of traces is
\[
|\mathcal A|+|\mathcal B|.
\]
The class \(\mathcal A\) has VC dimension at most \(d\). The class \(\mathcal B\) has VC dimension at most \(d-1\): if it shattered \(d\) points, adjoining \(x_n\) would produce a shattered set of size \(d+1\). Therefore
\[
m(n,d)\le m(n-1,d)+m(n-1,d-1).
\]
With boundary values \(m(n,0)=1\) and \(m(n,d)=2^n\) for \(d\ge n\), induction and Pascal's identity yield
\(m(n,d)\le\sum_{j=0}^d{n\choose j}\).
\end{proof}

### Symmetrized VC deviation bound

\begin{theorem}\label{theorem-symmetrized-vc-deviation-bound}
For every class \(\mathcal C\) and \(\varepsilon>0\) with \(n\varepsilon^2\ge2\),
\[
P\!\left(\sup_{C\in\mathcal C}|P_nC-PC|>\varepsilon\right)
\le 8\,\Pi_{\mathcal C}(2n)\exp\!\left(-\frac{n\varepsilon^2}{32}\right).
\]
\end{theorem}

\begin{proof}
Assume measurable suprema and witnesses, as for a countable class. On failure select a violating set using only the original sample. Its independent ghost frequency has conditional variance at most \(1/(4n)\), hence lies within \(\varepsilon/2\) of its mean with probability at least \(1-1/(n\varepsilon^2)\ge1/2\). The original probability is therefore at most twice the probability of a two-sample discrepancy exceeding \(\varepsilon/2\).

Independently swap each original and ghost observation with probability \(1/2\). Exchangeability preserves their joint law. Given the pooled observations, each fixed trace now has discrepancy \(n^{-1}\sum_i\epsilon_i a_i\) with fixed \(|a_i|\le1\) and independent random signs. Hoeffding gives two-sided probability at most \(2e^{-n\varepsilon^2/8}\). There are at most \(\Pi_{\mathcal C}(2n)\) traces. Summing and multiplying by two gives even the smaller bound \(4\Pi_{\mathcal C}(2n)e^{-n\varepsilon^2/8}\).
\end{proof}

\begin{corollary}\label{corollary-symmetrized-vc-deviation-bound}
If \(\operatorname{VC}(\mathcal C)=d<\infty\), then
\[
\sup_{C\in\mathcal C}|P_nC-PC|\longrightarrow0
\quad\text{almost surely}.
\]
\end{corollary}

\begin{proof}
Sauer-Shelah makes the preceding tail bound at a fixed \(\varepsilon\) at most a polynomial in \(n\) times \(e^{-cn}\), which is summable. Borel-Cantelli gives eventual control for each rational \(\varepsilon>0\), hence convergence to zero.
\end{proof}

### Fundamental theorem for binary classification

\begin{theorem}\label{theorem-fundamental-theorem-for-binary-classification}
For a binary concept class \(\mathcal C\), the following are equivalent:

1. \(\mathcal C\) is PAC learnable in the realizable setting;
2. ERM over \(\mathcal C\) is a PAC learner;
3. \(\operatorname{VC}(\mathcal C)<\infty\).

If the VC dimension is \(d\), a sufficient realizable sample size is
\[
n\gtrsim\frac{d\log(1/\varepsilon)+\log(1/\delta)}{\varepsilon},
\]
while a sufficient agnostic sample size is
\[
n\gtrsim\frac{d+\log(1/\delta)}{\varepsilon^2}.
\]
\end{theorem}

\begin{proof}
Assume iid observations, measurable selections and suprema, and \(0<\varepsilon,\delta<1/2\). For a realizable sample an ERM has no errors. If such a classifier has true error \(q>\varepsilon\), the independent ghost sample contains at least \(n\varepsilon/2\) errors with probability at least \(1-4/(nq)\ge1/2\) for \(n\varepsilon\ge8\), by Chebyshev. Randomly split the pooled sample in half. For each error trace with \(k\ge n\varepsilon/2\) errors the probability all land in the ghost half is at most \(2^{-k}\) by sampling without replacement.

The trace count is bounded by the growth function since the labels are fixed. Thus failure has probability at most \(2(2en/d)^d2^{-n\varepsilon/2}\) by Sauer's lemma for \(1\le d\le n\). To see the sample size, use \(\log u\le cu+\log(1/c)\) with \(u=n\varepsilon/d\), \(c=(\log2)/4\), leaving exponential decay in \(n\varepsilon\) after paying \(d\log(2e/(c\varepsilon))\). Dimension zero means all rules agree.

An ERM is itself a learner. Conversely, if \(2n\) points are shattered, give them equal mass and independent fair target labels. Even with randomization a learner errs with probability one half on each unseen point, and at least half the mass is unseen. Expected error at least \(1/4\) contradicts a PAC guarantee with \(\varepsilon+\delta<1/4\) after averaging over targets.

For the agnostic upper bound take any empirical \(L^2\) packing of binary error vectors of size \(M\ge2\) at separation \(u\in(0,1]\). Each pair disagrees with frequency at least \(u^2\). Drawing \(k=\lceil3\log M/u^2\rceil\) indices with replacement separates every pair with positive probability by the union bound. If \(k<d\), \(\log M\le d\). Otherwise Sauer gives \(v=\log M/d\le\log(5ev/u^2)\), hence \(v\le2\log(5e/u^2)\) using \(\log v\le v/2\). A maximal packing covers. The chaining inequality in Chapter 8 now bounds expected sign complexity by \(C\sqrt{d/n}\) since \(\int_0^1\sqrt{\log(5e/u^2)}\,\mathrm du<\infty\). Symmetrize each one-sided deviation and apply bounded differences with sensitivities \(1/n\). With probability \(1-\delta\) their sum is at most \(C'\sqrt{(d+\log(2/\delta))/n}\). Empirical optimality bounds excess risk by that sum.
\end{proof}

### Pseudo-dimension and real-valued classes

\begin{definition}\label{definition-pseudo-dimension-and-real-valued-classes}
A real-valued class \(\mathcal F\) pseudo-shatters \(x_1,\ldots,x_d\) if there are thresholds \(r_1,\ldots,r_d\) such that every binary vector \(b\in\{0,1\}^d\) is realized as
\[
\mathbf1\{f(x_i)>r_i\}=b_i,\qquad i=1,\ldots,d,
\]
for some \(f\in\mathcal F\). The largest such \(d\) is the pseudo-dimension.
\end{definition}

Pseudo-dimension controls bounded regression losses in much the same way that VC dimension controls classification. Fat-shattering dimension refines it by requiring a positive margin around each threshold and is therefore scale-sensitive.

### Closure operations

\begin{proposition}\label{proposition-closure-operations}
If classes
\(\mathcal C_1,\ldots,\mathcal C_k\) have VC dimensions at most \(d\), then the class of intersections
\[
\mathcal C_\cap=\{C_1\cap\cdots\cap C_k:C_j\in\mathcal C_j\}
\]
has growth function
\(\Pi_{\mathcal C_\cap}(n)\le\prod_{j=1}^k\Pi_{\mathcal C_j}(n)\).
Consequently its VC dimension is \(O(kd\log k)\).
\end{proposition}

\begin{proof}
On a fixed sample, an intersection labeling is determined by one labeling from each constituent class, so the number of possible intersections is no larger than the product. If \(n\) points were shattered, then
\(2^n\le(en/d)^{kd}\); solving this inequality gives \(n=O(kd\log k)\).
\end{proof}

VC dimension is distribution-free and combinatorial. It can be pessimistic when the realized design or norm geometry is favorable; <a href="{{ '/notes/statistical-learning/rademacher-complexity/' | relative_url }}">Rademacher complexity</a> provides that finer sample-dependent scale.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Increasing threshold classifiers shatter one real point. On two ordered points the labeling one then zero is impossible, giving VC dimension one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if either threshold direction is allowed?

\begin{hint}
Check two and three points.
\end{hint}

\begin{solution}
Both changes of sign and both constant patterns occur on two points. Three ordered points cannot receive pattern 010 with a single threshold. The dimension is two.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Shalev-Shwartz and Ben-David, *Understanding Machine Learning*, Chapter 6 on VC dimension.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
