---
layout: note-detail
breadcrumb_child_label_en: "6. Rings, ideals, and quotient rings"
breadcrumb_child_label_fr: "6. Anneaux, idéaux et anneaux quotients"
breadcrumb_child_label_zh: "6. 环、理想与商环"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/sylow-theory/"
note_next_url: "/notes/abstract-algebra/prime-and-maximal-ideals/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Compute in a quotient ring.
{: .note-learning-goal}

Rings add multiplication to abelian groups. Ideals are the correct kernels for ring homomorphisms, and quotient rings are the basic way to impose algebraic relations.

### Rings and ring homomorphisms

\begin{definition}\label{definition-rings-and-ring-homomorphisms}
A ring \(R\) is an abelian group under addition with an associative multiplication distributing over addition. In these notes rings are assumed unital unless stated otherwise. A ring homomorphism \(f:R\to S\) preserves addition, multiplication, and \(1\).
\end{definition}

\begin{example}\label{example-rings-and-ring-homomorphisms}
The rings \(\mathbb Z\), \(F[x]\), \(M_n(F)\), and \(\mathbb Z/n\mathbb Z\) are basic. The matrix ring is usually noncommutative, while \(F[x]\) is commutative.
\end{example}

### Ideals as kernels

\begin{definition}\label{definition-ideals-as-kernels}
A two-sided ideal \(I\trianglelefteq R\) is an additive subgroup such that \(rI\subset I\) and \(Ir\subset I\) for all \(r\in R\). For commutative rings, one simply says ideal.
\end{definition}

\begin{proposition}\label{proposition-ideals-as-kernels}
The kernel of a ring homomorphism is an ideal, and the image is a subring. Conversely, every ideal \(I\trianglelefteq R\) is the kernel of the quotient map \(R\to R/I\).
\end{proposition}

\begin{proof}\label{proof-1}
If \(a,b\in\ker f\), then \(f(a-b)=0\). If \(r\in R\), then \(f(ra)=f(r)f(a)=0\) and similarly \(f(ar)=0\). For the image, \(f(a)-f(b)=f(a-b)\) and \(f(a)f(b)=f(ab)\) stay in the image. It contains \(0=f(0)\) and \(1_S=f(1_R)\), so it is a unital subring. The quotient map sends \(r\) to \(r+I\), whose zero coset is exactly \(I\).
\end{proof}

### Quotient rings

\begin{theorem}\label{theorem-quotient-rings}
If \(I\trianglelefteq R\), then the additive quotient \(R/I\) is a ring under
\[
(r+I)(s+I)=rs+I.
\]
The projection \(\pi:R\to R/I\) is a surjective ring homomorphism with kernel \(I\).
\end{theorem}

\begin{proof}\label{proof-2}
If \(r-r'\in I\) and \(s-s'\in I\), then \(rs-r's'=r(s-s')+(r-r')s'\in I\), using ideal absorption. Hence multiplication is well-defined; the ring axioms descend from \(R\).
\end{proof}

### Polynomial quotient rings

\begin{example}\label{example-polynomial-quotient-rings}
In \(F[x]/(x^2+1)\), the class \(\alpha=x+(x^2+1)\) satisfies \(\alpha^2=-1\). If \(F=\mathbb R\), this quotient is isomorphic to \(\mathbb C\). If \(F=\mathbb C\), then \(x^2+1\) factors, and the quotient is not a field.
\end{example}

\begin{calculation}\label{calculation-polynomial-quotient-rings}
Every class in \(F[x]/(f)\) has a representative of degree less than \(\deg f\), by division with remainder. Thus \(F[x]/(f)\) is finite-dimensional over \(F\) with basis \(1,x,\ldots,x^{d-1}\) when \(f\) is monic of degree \(d\).
\end{calculation}

### The universal property of quotients

\begin{theorem}\label{theorem-the-universal-property-of-quotients}
If \(f:R\to S\) is a ring homomorphism and \(I\subset\ker f\), then there is a unique homomorphism \(\overline f:R/I\to S\) such that \(f=\overline f\circ\pi\). It is given by \(\overline f(r+I)=f(r)\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-the-universal-property-of-quotients}
If \(r+I=s+I\), then \(r-s\in I\subseteq\ker f\), so \(f(r)=f(s)\). The formula thus does not depend on representatives. Addition and multiplication of cosets are induced from \(R\), hence both operations are preserved. Surjectivity of \(\pi\) forces the value on every coset.
\end{proof}

\begin{remark}\label{remark-the-universal-property-of-quotients}
Quotient rings are not merely sets of congruence classes. They are the universal way of forcing all elements of \(I\) to become zero.
\end{remark}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In \(\mathbb R[x]/(x^2)\), \((1+x)(1-x)=1\), so \(1+x\) is a unit despite the nilpotent element \(x\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Which \(a+bx\) are units?

\begin{hint}
Inspect the constant term.
\end{hint}

\begin{solution}
A zero constant term prevents a product from equaling one. Otherwise \(a^{-1}-ba^{-2}x\) multiplies it to one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 7–8 on ideals, quotients and factorization.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
