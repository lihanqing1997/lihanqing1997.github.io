---
layout: note-detail
breadcrumb_child_label_en: "8. Blackwell comparison and Markov transitions"
breadcrumb_child_label_fr: "8. Comparaison de Blackwell et transitions de Markov"
breadcrumb_child_label_zh: "8. 布莱克韦尔比较与马尔可夫转移"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/sufficiency-and-reduction/"
note_next_url: "/notes/statistical-decision-theory/deficiency-and-distance/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Compose noisy observation channels.
{: .note-learning-goal}

The Blackwell order defines “more informative” operationally. An experiment dominates another when randomized post-processing can reproduce the latter under every parameter value. Equivalently, every finite decision problem can be solved at least as well with the dominating experiment.

### Markov transitions and composition

\begin{definition}\label{definition-markov-transitions-and-composition}
A Markov transition
\(K:\mathcal X\rightsquigarrow\mathcal Y\) satisfies:

1. \(B\mapsto K(x,B)\) is a probability measure for every \(x\);
2. \(x\mapsto K(x,B)\) is measurable for every measurable \(B\).

It acts on a probability measure \(P\) by
\[
(PK)(B)=\int_{\mathcal X}K(x,B)P(\mathrm{d}x).
\]
\end{definition}

\begin{proposition}\label{proposition-markov-transitions-and-composition}
If
\(K:\mathcal X\rightsquigarrow\mathcal Y\) and
\(L:\mathcal Y\rightsquigarrow\mathcal Z\), then
\[
(KL)(x,C)=\int_{\mathcal Y}L(y,C)K(x,\mathrm{d}y)
\]
is a Markov transition and
\[
(PK)L=P(KL).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-markov-transitions-and-composition}
For fixed \(C\) the integrand is bounded measurable. Approximate it from below by simple functions and integrate against \(K(x,\cdot)\) to obtain a measurable function of \(x\). For fixed \(x\) the total mass is one and countable additivity follows by monotone convergence on disjoint unions. Finally integrating \(L(y,C)\) against \(PK\) equals iterated integration against \(K\) then \(P\), first for simple functions and then by monotone convergence. This gives associativity on every \(C\).
\end{proof}

Composition formalizes a simulation pipeline. Deterministic statistics, adding independent noise, rounding, censoring, coarsening, and randomized privacy mechanisms are all Markov transitions.

### The Blackwell order

\begin{definition}\label{definition-the-blackwell-order}
For experiments
\(\mathcal E=\{P_\theta:\theta\in\Theta\}\) and
\(\mathcal F=\{Q_\theta:\theta\in\Theta\}\), write
\[
\mathcal E\succeq_B\mathcal F
\]
if a transition \(K\) exists such that
\[
P_\theta K=Q_\theta
\quad\text{for every }\theta.
\]
Then \(\mathcal F\) is a garbling of \(\mathcal E\).
\end{definition}

\begin{theorem}[easy direction]\label{theorem-easy-direction}
If
\(\mathcal E\succeq_B\mathcal F\), then for every action space, loss, prior, and rule \(\rho\) in \(\mathcal F\), a rule \(\delta\) in \(\mathcal E\) exists with identical risk function. Therefore every Bayes, minimax, or constrained value in \(\mathcal E\) is no larger than the corresponding value in \(\mathcal F\).
\end{theorem}

\begin{proof}\label{proof-1}
Set \(\delta=K\rho\). Under \(P_\theta\), first simulating \(Y\sim K(X,\cdot)\) gives \(Y\sim Q_\theta\), after which \(\rho\) generates exactly the same action law as in \(\mathcal F\). Hence all risks agree. Taking infima over the larger collection of rules available in \(\mathcal E\) gives the value comparison. \(\square\)
\end{proof}

### The Blackwell–Sherman–Stein converse

\begin{theorem}\label{theorem-the-blackwellshermanstein-converse}
Suppose \(\Theta\), \(\mathcal X\), and \(\mathcal Y\) are finite. The following are equivalent:

1. \(\mathcal E\succeq_B\mathcal F\);
2. for every finite action space, bounded loss, and prior, the minimum Bayes risk in \(\mathcal E\) is no larger than in \(\mathcal F\);
3. every risk vector attainable in \(\mathcal F\) is attainable in \(\mathcal E\).
\end{theorem}

\begin{proof}[Proof of the converse.]\label{proof-2}
Identify an experiment with its stochastic matrix whose rows are parameter distributions. The set
\[
\mathcal C=\{PK:K\text{ is a stochastic matrix}\}
\]
of all garblings of \(\mathcal E\) is compact and convex. If \(Q\notin\mathcal C\), the separating-hyperplane theorem gives a matrix \(H=(h_{\theta y})\) such that
\[
\sum_{\theta,y}h_{\theta y}Q_{\theta y}
<
\inf_{K}\sum_{\theta,y}h_{\theta y}(PK)_{\theta y}.
\]
Add constants by parameter row and rescale so that
\(h_{\theta y}=\pi_\theta L(\theta,y)\) for a full-support prior \(\pi\) and bounded nonnegative loss, taking actions indexed by \(y\). The identity rule in \(\mathcal F\) then has smaller Bayes risk than every rule in \(\mathcal E\), contradicting assumption 2. Thus \(Q=PK\) for some \(K\). \(\square\)
\end{proof}

On standard Borel spaces an analogous theorem holds with suitable topological and measurability conditions and often with closures of risk sets. The finite proof contains the essential separation argument.

### Binary experiments and posterior spread

For \(\Theta=\{0,1\}\) with prior odds fixed, an experiment transforms prior probability into a posterior random variable. A more informative experiment produces a posterior distribution that is larger in convex order: it is a mean-preserving spread of the posterior from the less informative experiment. Every concave Bayes envelope therefore has smaller expectation under the more informative signal.

\begin{example}[binary symmetric channels]\label{example-binary-symmetric-channels}
Let the state \(\theta\in\{0,1\}\), and observe
\[
X=\theta\oplus E_p,\qquad E_p\sim\operatorname{Bernoulli}(p),
\quad0\leq p\leq\tfrac12.
\]
If \(0\leq p\leq q\leq1/2\), choose
\(r=(q-p)/(1-2p)\in[0,1/2]\) and add independent
\(E_r\). Then
\[
X\oplus E_r=\theta\oplus E_q.
\]
Hence the channel with crossover \(p\) Blackwell-dominates the one with crossover \(q\).
\end{example}

### Data processing

\begin{corollary}\label{corollary-data-processing}
If
\(\mathcal E\succeq_B\mathcal F\), every \(f\)-divergence contracts:
\[
D_f(Q_\theta\|Q_{\theta'})
\leq D_f(P_\theta\|P_{\theta'}).
\]
In particular, total variation cannot increase and Hellinger affinity cannot decrease under garbling.
\end{corollary}

\begin{proof}\label{proof-of-corollary-data-processing}
Let \(M=P_\theta+P_{\theta'}\) and write \(p,q\) for the input densities relative to \(M\). Under the joint law \(M(\mathrm dx)K(x,\mathrm dy)/2\), the output densities relative to \(MK\) are \(E(p\mid Y)\) and \(E(q\mid Y)\) by testing against output indicators. The perspective \(G(u,v)=v f(u/v)\) is convex with the lower semicontinuous boundary convention.

Indeed for positive denominators apply convexity of \(f\) with weights proportional to the two weighted denominators, then take boundary limits. Conditional Jensen and integration therefore contract the divergence. Use \(f(t)=|t-1|/2\) for total variation and \(f(t)=(\sqrt t-1)^2\) for squared Hellinger distance. Since the latter equals twice one minus twice the affinity, affinity increases.
\end{proof}

Pairwise divergence inequalities are necessary but generally not sufficient for the Blackwell order. A single kernel must simulate all parameter distributions simultaneously; pairwise summaries can lose the compatibility information across \(\Theta\).

### Equivalence of experiments

\begin{definition}\label{definition-equivalence-of-experiments}
Experiments are Blackwell equivalent if each dominates the other. This is equality of statistical information, even when the sample spaces differ.
\end{definition}

The Blackwell order is therefore a preorder on raw experiments and a partial order on equivalence classes. Sufficiency gives a central example: the full data and a sufficient statistic are equivalent experiments.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A binary signal flipped independently with probabilities 0.1 and 0.2 at successive stages has net error \(0.1(0.8)+0.9(0.2)=0.26\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can a further independent flip of probability \(q\) restore error 0.1?

\begin{hint}
Compute the new probability of an odd flip count.
\end{hint}

\begin{solution}
The error becomes \(0.26(1-q)+0.74q=0.26+0.48q\), never below 0.26 for valid \(q\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Blackwell (1953), *Equivalent Comparisons of Experiments*. Compare exact randomization with approximation in total variation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
