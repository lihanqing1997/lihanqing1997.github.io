---
layout: note-detail
breadcrumb_child_label_en: "2. Measures, extension, and monotone classes"
breadcrumb_child_label_fr: "2. Mesures, extension et classes monotones"
breadcrumb_child_label_zh: "2. 测度、扩张与单调类"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/probability-spaces/"
note_next_url: "/notes/probability-theory/distributions-random-variables/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Extend interval probabilities and verify uniqueness on a generating class.
{: .note-learning-goal}

Probability is built from small classes of sets: rectangles, cylinders, intervals, and algebras. Extension and monotone-class theorems are the tools that let identities proved on generators become identities on full \(\sigma\)-fields.

### Premeasures and generated sigma-fields

One usually specifies a probability on an algebra, then extends it.

\begin{definition}\label{definition-premeasures-and-generated-sigma-fields}
An algebra \(\mathcal A\) of subsets of \(\Omega\) is closed under complements and finite unions. A premeasure \(\mu_0:\mathcal A\to[0,\infty]\) is finitely additive and countably additive whenever the disjoint union remains in \(\mathcal A\). The generated \(\sigma\)-field is denoted \(\sigma(\mathcal A)\).
\end{definition}

### Carathéodory extension {#carathodory-extension}

Extension is the formal justification for constructing measures from generators.

\begin{theorem}\label{theorem-caratheodory-extension-carathodory-extension}
If \(\mu_0\) is a \(\sigma\)-finite premeasure on an algebra \(\mathcal A\), then there is a unique measure \(\mu\) on \(\sigma(\mathcal A)\) extending \(\mu_0\).
\end{theorem}

\begin{proof}
Define
\[
\mu^\ast(E)
=\inf\left\{\sum_{n=1}^{\infty}\mu_0(A_n):
E\subset\bigcup_nA_n,\ A_n\in\mathcal A\right\}.
\]
The empty set costs zero and enlarging the target can only increase the infimum. To cover a union choose covers of its successive members within \(\epsilon 2^{-j}\) of their infima and combine them. Letting \(\epsilon\downarrow0\) proves countable subadditivity (an infinite right side is automatic). A set \(E\) is Carathéodory measurable when
\[
\mu^\ast(T)=\mu^\ast(T\cap E)+\mu^\ast(T\setminus E)
\quad\text{for every }T\subset\Omega.
\]
The test is symmetric under complements and holds for the whole space. Splitting twice using two passing sets partitions the test mass into four terms. Regrouping three by subadditivity proves the required lower bound for their intersection, and the reverse is automatic. Thus passing sets form an algebra. For disjoint passing sets \(E_i\), successive splits give
\[
\mu^*(T)\ge\sum_{i=1}^m\mu^*(T\cap E_i)+\mu^*(T\setminus\bigcup_{i\ge1}E_i).
\]
Let \(m\) increase and use subadditivity on the sum to see that the union passes. Taking \(T=\bigcup_i E_i\) gives countable additivity by the same bound and its reverse. Removing earlier sets makes arbitrary unions disjoint. Subsets of outer-null sets pass by monotonicity, proving completeness. If \(A\in\mathcal A\), split every algebra cover of \(T\) by \(A\) and \(A^c\); finite additivity of \(\mu_0\) proves the criterion. Covering \(A\) by itself gives \(\mu^\ast(A)\le\mu_0(A)\), while for any cover \(A_i\), the disjoint algebra sets \((A\cap A_i)\setminus\bigcup_{j<i}A_j\) exhaust \(A\), so their premeasure sum is \(\mu_0(A)\) and cannot exceed the cover cost. Hence the restriction extends \(\mu_0\).

For uniqueness, first restrict to a set \(E_k\in\mathcal A\) of finite mass. Two extensions agree on the \(\pi\)-system \(\{A\cap E_k:A\in\mathcal A\}\), so the \(\pi\)-\(\lambda\) theorem makes them agree on \(\sigma(\mathcal A)\cap E_k\). Choose \(E_k\uparrow\Omega\) from sigma-finiteness and use continuity from below.
\end{proof}

\begin{example}[constructing a distribution from its cdf]\label{example-constructing-a-distribution-from-its-cdf}
An increasing right-continuous \(F\) with \(F(-\infty)=0\), \(F(\infty)=1\) defines
\[
\mu_0((a,b])=F(b)-F(a)
\]
on the algebra of finite disjoint unions of half-open intervals. Right-continuity supplies premeasure continuity at decreasing empty intersections, and Carathéodory extension produces the unique probability law with distribution function \(F\).
\end{example}

### Monotone classes

The monotone-class theorem turns algebraic verification into measurable verification.

\begin{proposition}\label{proposition-monotone-classes}
If \(\mathcal A\) is an algebra and \(\mathcal M\) is a monotone class containing \(\mathcal A\), then \(\sigma(\mathcal A)\subseteq\mathcal M\).
\end{proposition}

\begin{proof}
Let \(\mathcal M_0\) be the smallest monotone class containing \(\mathcal A\). The sets whose complements belong to \(\mathcal M_0\) form a monotone class containing the algebra, so include \(\mathcal M_0\). For fixed \(A\) in the algebra the class of \(B\) with \(A\cap B\in\mathcal M_0\) is monotone and contains the algebra. Thus it includes all \(B\in\mathcal M_0\). Fix such a \(B\) and repeat in \(A\) to obtain arbitrary finite intersections. De Morgan gives finite unions. An algebra that is also a monotone class is a \(\sigma\)-field, because countable unions are limits of increasing finite unions. Hence \(\mathcal M_0=\sigma(\mathcal A)\).
\end{proof}

\begin{theorem}[functional monotone class]\label{theorem-functional-monotone-class}
Let \(\mathcal H\) be a vector space of bounded real functions on \(\Omega\) that contains constants and is closed under bounded monotone pointwise limits. If \(\mathcal H\) contains the indicators of a \(\pi\)-system \(\mathcal P\), then it contains every bounded \(\sigma(\mathcal P)\)-measurable function.
\end{theorem}

\begin{proof}
Let
\[
\mathcal D=\{A:\mathbf1_A\in\mathcal H\}.
\]
Because constants belong to \(\mathcal H\), \(\Omega\in\mathcal D\); vector-space closure gives complements, and bounded monotone-limit closure gives disjoint countable unions. Thus \(\mathcal D\) is a Dynkin system containing \(\mathcal P\), hence \(\sigma(\mathcal P)\subset\mathcal D\). Therefore \(\mathcal H\) contains all measurable simple functions. Any bounded nonnegative measurable function is an increasing limit of bounded simple functions, and signed functions follow by positive and negative parts.
\end{proof}

\begin{remark}\label{remark-monotone-classes}
A useful proof pattern is: verify an expectation identity for indicators of a generating \(\pi\)-system, close it under linear combinations, then invoke the functional monotone-class theorem. This is how identities for conditional expectations, kernels, and independent random variables extend from rectangles to arbitrary bounded measurable tests.
\end{remark}

\begin{workedexample}[A jump at zero]\label{application-2}
For \(F(x)=0\) below zero, \(1/3\) on \([0,2)\) and one thereafter, \(\mu((0,2])=1-1/3=2/3\). The jump at the excluded endpoint contributes nothing.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-2}
Why can two probability measures agreeing on all rational lower half-lines never differ on a Borel set?

\begin{hint}
Check the class of agreement.
\end{hint}

\begin{solution}
The whole space has equal mass. Subtraction from one gives agreement on complements, and summation gives agreement on disjoint unions. This Dynkin system contains the rational half-lines, closed under intersections. They generate the Borel field since real lower half-lines are decreasing limits of rational ones. The pi-lambda theorem concludes.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 1.
- Billingsley, Probability and Measure, §3, for the extension from an algebra.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
