---
layout: note-detail
breadcrumb_child_label_en: "3. Random variables and distributions"
breadcrumb_child_label_fr: "3. Variables aléatoires et lois"
breadcrumb_child_label_zh: "3. 随机变量与分布"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/measures-extension-monotone-classes/"
note_next_url: "/notes/probability-theory/independence/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Compute a transformed law by taking inverse images, including atoms.
{: .note-learning-goal}

A random variable is a measurable map, and its distribution is the pushforward measure it induces. This viewpoint separates the random object from the particular probability space used to realize it.

### Random variables as measurable maps

Measurability is what makes events of the form \(\{X\in B\}\) legitimate.

\begin{definition}\label{definition-random-variables-as-measurable-maps}
A random variable with values in a measurable space \((S,\mathcal S)\) is a measurable map \(X:(\Omega,\mathcal F)\to(S,\mathcal S)\). Its distribution, or law, is the probability measure \(P_X\) on \(S\) defined by \(P_X(B)=P(X\in B)\).
\end{definition}

\begin{proposition}\label{proposition-random-variables-as-measurable-maps}
If \(S=\mathbb R^d\) with its Borel sigma-field, then \(X\) is measurable if and only if every coordinate \(X_j\) is measurable. For a real \(X\), it is enough to check
\[
\{X\le q\}\in\mathcal F\qquad(q\in\mathbb Q).
\]
\end{proposition}

\begin{proof}
Coordinate projections are continuous, so measurability of \(X\) implies that of each \(X_j\). Conversely, inverse images of rectangles \(\prod_j(-\infty,q_j]\) are finite intersections of coordinate events; these rational rectangles generate \(\mathcal B(\mathbb R^d)\). The one-dimensional statement is the same argument with rational half-lines.
\end{proof}

### Distribution determines expectations

Every measurable calculation involving only \(X\) can be transferred to its law.

\begin{theorem}\label{theorem-distribution-determines-expectations}
If \(g:S\to\mathbb R\) is measurable and either nonnegative or \(g(X)\in L^1(P)\), then
\[
\mathbb E[g(X)]=\int_S g(s)\,P_X(\mathrm{d}s).
\]
\end{theorem}

\begin{proof}
For indicators \(g=1_B\), the identity is the definition of \(P_X\). By linearity it holds for nonnegative simple functions. Monotone convergence gives the nonnegative measurable case, and decomposing \(g=g^+-g^-\) gives the integrable case.
\end{proof}

\begin{corollary}[law of the unconscious statistician]\label{corollary-law-of-the-unconscious-statistician}
If a real \(X\) has density \(p\), then
\[
\mathbb E[g(X)]=\int_{\mathbb R}g(x)p(x)\,\mathrm{d}x.
\]
For distinct atoms exhausting the law, if \(P(X=x_j)=p_j\), then \(\mathbb E[g(X)]=\sum_jg(x_j)p_j\). Both are instances of integration against \(P_X\), not separate definitions of expectation.
\end{corollary}

\begin{proof}
For a nonnegative or integrable test, the preceding formula integrates \(g\) against the law. In the density case substitution of \(P_X(\mathrm{d}x)=p(x)\,\mathrm{d}x\) gives the first expression. For atoms, integrate against the finite partial sums of \(p_j\delta_{x_j}\), then use monotone convergence for \(g^+,g^-\) separately. Integrability prevents an undefined difference.
\end{proof}

### Functions of random variables

\begin{proposition}[mapping of laws]\label{proposition-mapping-of-laws}
If \(T:S\to E\) is measurable, then
\[
P_{T(X)}=P_X\circ T^{-1}.
\]
Therefore the law of \(T(X)\) depends only on the law of \(X\).
\end{proposition}

\begin{proof}
For \(B\in\mathcal E\),
\[
P_{T(X)}(B)
=P(T(X)\in B)
=P(X\in T^{-1}(B))
=P_X(T^{-1}(B)).
\]
\end{proof}

\begin{example}[distributional transform]\label{example-distributional-transform}
If \(X\) has continuous strictly increasing cdf \(F\), then \(U=F(X)\) is uniform on \((0,1)\), because
\[
P(U\le u)=P(X\le F^{-1}(u))=u.
\]
Conversely, if \(U\sim\operatorname{Unif}(0,1)\) and
\[
F^{-1}(u)=\inf\{x:F(x)\ge u\},
\]
then \(F^{-1}(U)\) has cdf \(F\), even when \(F\) has jumps. This gives a canonical realization of every real probability law on one common probability space.
\end{example}

### Equality in distribution

Two random variables may live on different probability spaces and still have the same probabilistic behavior.

\begin{proposition}\label{proposition-equality-in-distribution}
Random variables \(X\) and \(Y\) are equal in distribution, written \(X\stackrel{d}=Y\), if \(P_X=P_Y\). If \(S\) is a metric space with Borel \(\sigma\)-field, it is enough to check probabilities on a pi-system generating the Borel sets.
\end{proposition}

\begin{proof}
If probabilities agree on a generating pi-system, the pi-lambda theorem implies agreement on the generated \(\sigma\)-field. Therefore all bounded measurable expectations agree, and the variables have the same law.
\end{proof}

\begin{remark}\label{remark-equality-in-distribution}
The hierarchy
\[
X=Y\text{ a.s.}\quad\Longrightarrow\quad X\stackrel d=Y
\]
cannot be reversed. Equality in law says only that all measurable tests have the same distributional averages; it says nothing about how \(X\) and \(Y\) are coupled on a common sample space. Two independent standard normals have the same law but satisfy \(P(X=Y)=0\).
\end{remark}

\begin{workedexample}[The positive part]\label{application-3}
For \(X\) uniform on \([-1,1]\), \(Y=\max(X,0)\) has \(P(Y=0)=1/2\). For \(0<y<1\), \(P(Y\le y)=(1+y)/2\), so its remaining mass has density \(1/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-3}
Find the law and mean of \(X^2\) for the same uniform input.

\begin{hint}
Start with a symmetric interval.
\end{hint}

\begin{solution}
For \(0\le t\le1\), the preimage is \([-\sqrt t,\sqrt t]\), of probability \(\sqrt t\). The cdf is zero below zero and one above one, with no jumps. Its density on the interior is \(1/(2\sqrt t)\), giving mean \(\int_0^1\sqrt t/2\,\mathrm{d}t=1/3\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 1.
- Billingsley, Probability and Measure, §20, for distributions and integration.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
