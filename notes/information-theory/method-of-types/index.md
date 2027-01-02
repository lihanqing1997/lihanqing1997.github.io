---
layout: note-detail
breadcrumb_child_label_en: "9. Method of types"
breadcrumb_child_label_fr: "9. Méthode des types"
breadcrumb_child_label_zh: "9. 类型方法"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/entropy-rates-stochastic-processes/"
note_next_url: "/notes/information-theory/sanov-theorem-information-projections/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Count a binary type class.
{: .note-learning-goal}

The method of types replaces sums over sequences by sums over empirical distributions. It is the finite-alphabet combinatorial form of large deviations.

### Types and type classes

\begin{definition}\label{definition-types-and-type-classes}
For \(x^n\in\mathcal X^n\), its type \(\widehat P_{x^n}\) is the empirical distribution
\[
\widehat P_{x^n}(a)=\frac1n\sum_{i=1}^n\mathbf 1\{x_i=a\}.
\]
The type class \(T_Q\) is the set of strings having type \(Q\).
\end{definition}

### Counting theorem

\begin{theorem}\label{theorem-counting-theorem}
For a type \(Q\) on alphabet \(\mathcal X\),
\[
\frac{\exp(nH(Q))}{(n+1)^{|\mathcal X|}}\le |T_Q|\le \exp(nH(Q)).
\]
If \(X^n\sim P^n\), then every \(x^n\in T_Q\) has probability \(\exp[-n(H(Q)+D(Q\|P))]\).
\end{theorem}

<span id="proof-by-multinomial-coefficients"></span>

\begin{proof}
Under \(Q^n\) each word of type \(Q\) has mass \(e^{-nH(Q)}\). The type with counts \(m_a=nQ(a)\) is most probable. Indeed a positive-probability count vector \(k\) with \(k_i>m_i\) and \(k_j<m_j\) increases in mass by factor \(k_i m_j/((k_j+1)m_i)\ge1\) when one count moves from \(i\) to \(j\). Repetition reaches \(m\). There are at most \((n+1)^{|\mathcal X|}\) types, so this type has probability between the reciprocal of that number and one. Divide by its word probability. Under \(P^n\) the log mass of a word is \(n\sum Q(a)\log P(a)=-n[H(Q)+D(Q\|P)]\), with zero mass off the support.
\end{proof}

### Why types matter

\begin{remark}\label{remark-why-types-matter}
Type bounds explain why KL divergence appears in statistics: the number of strings with empirical law \(Q\) is about \(e^{nH(Q)}\), while each has probability about \(e^{-n(H(Q)+D(Q\|P))}\). The entropy terms cancel, leaving \(e^{-nD(Q\|P)}\).
\end{remark}

<!-- rigorous-expansion-2026 -->

### Counting sequences with a given empirical law {#types-and-type-classes-1}

\begin{definition}\label{definition-types-and-type-classes-2}
The type of
\(x^n\in\mathcal X^n\) is its empirical distribution
\[
\widehat P_{x^n}(a)=\frac1n\sum_{i=1}^n\mathbf1(x_i=a).
\]
The type class \(T_Q\) contains all sequences of type \(Q\).
\end{definition}

### Number of types

\begin{proposition}\label{proposition-number-of-types}
If
\(|\mathcal X|=m\), then the number of \(n\)-types is at most
\[
(n+1)^m.
\]
\end{proposition}

\begin{proof}
Each count
\(nQ(a)\) is an integer between \(0\) and \(n\), giving at most \(n+1\) choices per symbol. The sum constraint only reduces the count.
\end{proof}

### Size of a type class

\begin{theorem}\label{theorem-size-of-a-type-class}
For every \(n\)-type \(Q\),
\[
\frac{1}{(n+1)^m}e^{nH(Q)}
\le|T_Q|\le e^{nH(Q)}.
\]
\end{theorem}

\begin{proof}
Under the product law \(Q^n\), every sequence in \(T_Q\) has probability
\[
\prod_aQ(a)^{nQ(a)}=e^{-nH(Q)}.
\]
Since \(Q^n(T_Q)\le1\), the upper bound follows. The type classes partition \(\mathcal X^n\) into at most \((n+1)^m\) classes. Under \(Q^n\), \(T_Q\) has maximal probability among types up to the standard type-likelihood argument, so its probability is at least the reciprocal of the number of types, giving the lower bound.
\end{proof}

### Probability of a type

\begin{theorem}\label{theorem-probability-of-a-type}
If \(X^n\sim P^n\), then
\[
\frac1{(n+1)^m}e^{-nD(Q\|P)}
\le P^n(T_Q)\le e^{-nD(Q\|P)}.
\]
\end{theorem}

\begin{proof}
Every \(x^n\in T_Q\) has
\[
P^n(x^n)=
\prod_aP(a)^{nQ(a)}
=e^{-n\{H(Q)+D(Q\|P)\}}.
\]
Multiply by the type-class cardinality bounds.
\end{proof}

### Conditional types

\begin{definition}\label{definition-conditional-types}
Given an input sequence
\(x^n\) of type \(P_X\), a conditional type \(V(y\mid x)\) records output frequencies within positions carrying each \(x\). The joint type is
\(P_X(x)V(y\mid x)\).
\end{definition}

\begin{theorem}\label{theorem-conditional-types}
The conditional type class satisfies
\[
(n+1)^{-|\mathcal X||\mathcal Y|}
e^{nH(V\mid P_X)}
\le|T_V(x^n)|
\le e^{nH(V\mid P_X)}.
\]
Under memoryless channel \(W\),
\[
W^n\{T_V(x^n)\mid x^n\}
\doteq
e^{-nD(V\|W\mid P_X)}.
\]
\end{theorem}

\begin{proof}
Split coordinates according to the input letter. The choices on each block of length \(n_x\) form an ordinary type class of law \(V(\cdot\mid x)\). Multiply the preceding counting bounds using \(n_x+1\le n+1\) and ignoring empty blocks. The entropy exponent is \(\sum n_x H(V_x)\). Each output word has log probability \(\sum_{x,y}n_x V(y\mid x)\log W(y\mid x)=-n[H(V\mid P_X)+D(V\|W\mid P_X)]\). Multiplication cancels the entropy exponent. Any forbidden positive count gives probability zero.
\end{proof}

### Binary example

\begin{example}\label{example-binary-example}
For
\(X_i\sim\operatorname{Bernoulli}(p)\), the event
\(\overline X_n=q\) is a type class and
\[
P(\overline X_n=q)\doteq
e^{-nD\{\operatorname{Bern}(q)\|
\operatorname{Bern}(p)\}}.
\]
The binomial coefficient contributes \(e^{nh_2(q)}\); the probability of each sequence contributes
\(p^{nq}(1-p)^{n(1-q)}\).
\end{example}

### Polynomial factors versus exponential rates

The notation \(a_n\doteq e^{-nI}\) discards factors with
\(\log a_n+nI=o(n)\). Type theory is powerful because the number of types is polynomial, so a union over types does not change the dominant exponential rate. Polynomial factors do matter for exact and second-order asymptotics.

### Typicality from types

\begin{proposition}\label{proposition-typicality-from-types}
For every closed set of distributions \(F\) not containing \(P\),
\[
P\{\widehat P_n\in F\}
\le(n+1)^m
\exp\{-n\inf_{Q\in F}D(Q\|P)\}.
\]
\end{proposition}

\begin{proof}
Sum the upper type-probability bound over at most \((n+1)^m\) types in \(F\), and bound each exponent by the infimum.
\end{proof}

This finite-sample inequality contains the upper half of Sanov's theorem for finite alphabets.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A length-five word with two ones has \(\binom52=10\) possible arrangements. All have probability \(p^2(1-p)^3\) under i.i.d. Bernoulli sampling.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Evaluate the type probability at \(p=1/2\).

\begin{hint}
Sum over the arrangements.
\end{hint}

\begin{solution}
Each word weighs \(1/32\), giving \(10/32=5/16\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 11 on types, large deviations and testing.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
