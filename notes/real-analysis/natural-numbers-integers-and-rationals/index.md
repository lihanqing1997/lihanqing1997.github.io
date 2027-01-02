---
layout: note-detail
breadcrumb_child_label_en: "1. Natural numbers, integers, rationals, and induction"
breadcrumb_child_label_fr: "1. Nombres naturels, entiers, rationnels et induction"
breadcrumb_child_label_zh: "1. 自然数、整数、有理数与归纳法"
note_back_url: "/notes/real-analysis/"
note_next_url: "/notes/real-analysis/ordered-fields-and-completeness/"
note_kind: chapter
note_chapter: 1
---
{% capture lesson %}

**Learning goal.** Compare rational numbers without decimals.
{: .note-learning-goal}

Real analysis begins before limits: it begins with the algebraic and order structures that make limiting arguments meaningful. The natural numbers provide induction, the integers provide additive inverses, and the rationals provide the first ordered field, but the rationals still have gaps.

### Induction and recursion on natural numbers

Induction is the proof principle; recursion is the construction principle. Together they make definitions by finite iteration legitimate.

\begin{definition}\label{definition-induction-and-recursion-on-natural-numbers}
The natural numbers are a set \(\mathbb N\) with a distinguished element \(0\) and successor map \(S\) satisfying the Peano axioms: \(0\) is not a successor, \(S\) is injective, and every set containing \(0\) and closed under \(S\) is all of \(\mathbb N\).
\end{definition}

\begin{theorem}\label{theorem-induction-and-recursion-on-natural-numbers}
If \(A\subseteq\mathbb N\), \(0\in A\), and \(n\in A\Rightarrow S(n)\in A\), then \(A=\mathbb N\). Equivalently, if a statement \(P(n)\) holds at \(0\) and \(P(n)\Rightarrow P(n+1)\), then \(P(n)\) holds for all \(n\).
\end{theorem}

\begin{proof}
Apply the Peano induction axiom to the set \(A=\{n:P(n)\text{ is true}\}\). The hypotheses say exactly that \(A\) contains \(0\) and is closed under successor, hence \(A=\mathbb N\).
\end{proof}

### Integers and cancellation

Passing from \(\mathbb N\) to \(\mathbb Z\) is the algebraic operation of adding formal additive inverses.

\begin{proposition}\label{proposition-integers-and-cancellation}
The integers may be constructed as equivalence classes of pairs \((a,b)\in\mathbb N^2\), with \((a,b)\sim(c,d)\) if \(a+d=b+c\). The class of \((a,b)\) represents \(a-b\), and addition and multiplication are well-defined.
\end{proposition}

\begin{proof}
The relation is reflexive, symmetric, and transitive by associativity and commutativity in \(\mathbb N\). Define \((a,b)+(c,d)=(a+c,b+d)\) and \((a,b)(c,d)=(ac+bd,ad+bc)\). If representatives are changed by the relation, the defining equalities preserve these formulas after expanding both sides, so the operations descend to equivalence classes.
\end{proof}

### Rationals as the smallest ordered field

The rationals add multiplicative inverses for nonzero integers while preserving the order inherited from \(\mathbb Z\).

\begin{definition}\label{definition-rationals-as-the-smallest-ordered-field}
The rational numbers are equivalence classes of pairs \((m,n)\in\mathbb Z\times(\mathbb Z\setminus\{0\})\), with \((m,n)\sim(p,q)\) if \(mq=np\). The class of \((m,n)\) is written \(m/n\).
\end{definition}

\begin{proposition}\label{proposition-rationals-as-the-smallest-ordered-field}
\(\mathbb Q\) is an ordered field, and for any ordered field \(F\), there is a unique order-preserving field embedding \(\mathbb Q\hookrightarrow F\).
\end{proposition}

\begin{proof}
The field operations are inherited from cross-multiplication. In an ordered field \(F\), the image of \(n\in\mathbb N\) is \(1+\cdots+1\), and the images of integers and quotients are forced by additive and multiplicative inverses. Positivity is preserved because squares and sums of positive elements are positive.
\end{proof}

### Density and countability of rational points

The rationals are algebraically rich and order-dense, yet still too small for analysis.

\begin{theorem}\label{theorem-density-and-countability-of-rational-points}
\(\mathbb Q\) is
countable. Once it is embedded in an Archimedean ordered field \(F\),
it is order-dense: if \(a,b\in F\) and \(a\lt b\), then some
\(q\in\mathbb Q\) satisfies \(a\lt q\lt b\).
\end{theorem}

\begin{proof}
For every
\(N\in\mathbb N\), there are only finitely many integer pairs
\((m,n)\) with \(n\ne0\) and \(|m|+|n|=N\). Listing these finite sets
successively maps \(\mathbb N\) onto \(\mathbb Q\), so \(\mathbb Q\)
is countable. For density, choose \(n\in\mathbb N\) with
\(n(b-a)>1\) by the Archimedean property. The set
\(\{k\in\mathbb Z:k>na\}\) has a least element \(m\); then
\(m-1\le na<m\). Hence
\(m\le na+1<nb\), and \(q=m/n\) lies strictly between \(a\) and
\(b\).
\end{proof}

### The first gap

The rationals already support limits of many sequences, but not all Cauchy sequences converge rationally.

\begin{example}\label{example-the-first-gap}
The set \(\{q\in\mathbb Q:q^2\lt 2\}\) is nonempty and bounded above in \(\mathbb Q\), but has no rational least upper bound. This is the gap repaired by Dedekind cuts or Cauchy completion.
\end{example}

\begin{proof}[Why no rational supremum exists.]
Suppose a positive rational \(s\) were the supremum. It cannot satisfy
\(s^2=2\), since the usual parity argument proves that \(\sqrt2\) is
irrational. If \(s^2<2\), then for sufficiently small rational
\(\varepsilon>0\),
\((s+\varepsilon)^2<2\), contradicting that \(s\) is an upper bound.
If \(s^2>2\), then for sufficiently small rational
\(\varepsilon>0\),
\((s-\varepsilon)^2>2\); every \(q\) with \(q^2<2\) must then satisfy
\(q<s-\varepsilon\), contradicting that \(s\) is the least upper
bound.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(5/7,7/10\), the cross products are 50 and 49. Thus \(5/7\) is larger.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Insert a fraction strictly between them.

\begin{hint}
Add numerators and denominators separately.
\end{hint}

\begin{solution}
The mediant \(12/17\) works since \(7(17)<10(12)\) and \(12(7)<17(5)\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rudin, *Principles of Mathematical Analysis*, 3rd ed., Chapters 1 and 3 on the real number system and convergence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
