---
layout: note-detail
breadcrumb_child_label_en: "10. Isolated singularities"
breadcrumb_child_label_fr: "10. Singularités isolées"
breadcrumb_child_label_zh: "10. 孤立奇点"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/zeros-and-identity-theorem/"
note_next_url: "/notes/complex-analysis/laurent-series/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Classify a singularity by its leading term.
{: .note-learning-goal}

### Three types

\begin{definition}\label{definition-three-types}
Let \(f\) be holomorphic on \(0<|z-a|<r\). The point \(a\) is removable if \(f\) extends holomorphically to \(a\), a pole if \(|f(z)|\to\infty\), and essential otherwise.
\end{definition}

### Removable singularities

\begin{theorem}\label{theorem-removable-singularities}
A singularity is removable if and only if \(f\) is bounded near it. Equivalently, \((z-a)f(z)\to0\). The extension value is the limit forced by Cauchy's formula.
\end{theorem}

\begin{proof}\label{proof-of-theorem-removable-singularities}
A holomorphic extension is locally bounded by continuity. A bound \(|f|\le M\) implies \(|(z-a)f(z)|\le M|z-a|\to0\). Conversely assume just this limit. Define \(H(a)=0\) and \(H(z)=(z-a)^2 f(z)\) elsewhere. Its difference quotient at \(a\) tends to zero, hence \(H\) is holomorphic there with \(H'(a)=0\). Divide its Taylor series by \((z-a)^2\) to get an extension with value \(H''(a)/2\). Uniqueness follows from continuity at the center.
\end{proof}

### Poles and principal parts

\begin{proposition}\label{proposition-poles-and-principal-parts}
The point \(a\) is a pole of order \(m\) if and only if \(f(z)=(z-a)^{-m}g(z)\) with \(g\) holomorphic and \(g(a)\ne0\). The finite sum of negative powers in the Laurent expansion is the principal part.
\end{proposition}

\begin{proof}\label{proof-of-proposition-poles-and-principal-parts}
If \(|f|\to\infty\), then on a sufficiently small punctured disc the reciprocal is defined and tends to zero. It extends holomorphically with a zero of some finite order \(m\) because it is nonzero off the center. Writing \(1/f=(z-a)^m h\) gives the claimed factorization with \(g=1/h\). Conversely \(g(a)\ne0\) bounds \(|g|\) below near \(a\), so the expression diverges in modulus with exactly that order. Multiplication of the Taylor series of \(g\) by \((z-a)^{-m}\) gives the negative powers from its first \(m\) terms.
\end{proof}

### Casorati-Weierstrass theorem

\begin{theorem}\label{theorem-casorati-weierstrass-theorem}
Near an essential singularity, the image of every punctured neighborhood is dense in \(\mathbb C\). Essential singularities are therefore maximally unstable compared with removable singularities and poles.
\end{theorem}

\begin{proof}\label{proof-of-theorem-casorati-weierstrass-theorem}
If the image is not dense it misses a disc about some \(w\) of radius \(\delta>0\). Then \(h=1/(f-w)\) is bounded by \(1/\delta\), so it extends at \(a\). If \(h(a)\ne0\), the relation \(f=w+1/h\) gives a holomorphic extension. If \(h(a)=0\), the extended function has a finite-order zero since it is nonzero off \(a\). The same relation now gives a pole. Both alternatives contradict essentiality.
\end{proof}

### Classification by reciprocal

\begin{example}\label{example-classification-by-reciprocal}
The singularity of \(1/f\) at a zero of order \(m\) of \(f\) is a pole of order \(m\). The function \(e^{1/z}\) has an essential singularity at \(0\), with infinitely many negative Laurent coefficients.
\end{example}

### Local algebra

\begin{remark}\label{remark-local-algebra}
The classification is algebraic once Laurent series exist: removable means no negative powers, pole means finitely many negative powers, essential means infinitely many negative powers.
\end{remark}

<!-- rigorous-expansion-2026 -->

### The trichotomy

\begin{theorem}\label{theorem-the-trichotomy}
Let \(f\) be holomorphic on
\(0<|z-a|<R\). Exactly one of the following holds:

1. \(f\) is bounded near \(a\) and extends holomorphically;
2. \(|f(z)|\to\infty\), and \(a\) is a pole;
3. the image of every punctured neighborhood is dense in \(\mathbb C\), and \(a\) is essential.
\end{theorem}

\begin{proof}\label{proof-1}
Consider the Laurent expansion
\(f(z)=\sum_{n\in\mathbb Z}a_n(z-a)^n\). No negative coefficients gives a
removable singularity. A finite, nonempty principal part gives a pole, with the
lowest exponent determining its order. Infinitely many gives an essential
singularity. The density conclusion is Casorati--Weierstrass, proved below.
\end{proof}

### Reciprocal characterization of poles

\begin{proposition}\label{proposition-reciprocal-characterization-of-poles}
\(f\) has a pole of order
\(m\) at \(a\) if and only if \(1/f\) extends holomorphically with a zero of
order \(m\) at \(a\).
\end{proposition}

\begin{proof}\label{proof-2}
A pole has
\(f(z)=(z-a)^{-m}g(z)\) with \(g(a)\ne0\), so
\(1/f=(z-a)^m/g(z)\). The converse follows by inversion.
\end{proof}

### Casorati--Weierstrass

\begin{theorem}\label{theorem-casorati-weierstrass}
If \(a\) is an essential
singularity of \(f\), then \(f(0<|z-a|<r)\) is dense in \(\mathbb C\) for every \(r>0\) such that the punctured disc is contained in the domain of holomorphy.
\end{theorem}

\begin{proof}\label{proof-3}
If some disc
\(D(w,\varepsilon)\) were omitted near \(a\), then
\[
g(z)=\frac1{f(z)-w}
\]
would be bounded and hence extend holomorphically to \(a\). If \(g(a)\ne0\),
then \(f=w+1/g\) extends, making the singularity removable. If \(g(a)=0\), then its zero has finite order since \(g\) is nonzero throughout the punctured disc. Thus \(1/g\) has a pole, making \(f\) have a pole. Both contradict essentiality.
\end{proof}

### Great Picard theorem

A stronger theorem states that near an essential singularity, \(f\) assumes
every complex value, with at most one exception, infinitely often. The example
\(e^{1/z}\) omits \(0\) and takes every nonzero value infinitely often. Picard's
theorem requires normal-family or covering-space methods beyond
Casorati--Weierstrass.

### Behavior at infinity

The point \(\infty\) is studied through \(g(w)=f(1/w)\) at \(w=0\). An
entire function has a removable singularity at infinity exactly when it is
constant, a pole exactly when it is a polynomial, and an essential singularity
exactly when it is transcendental entire.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Since \(\sin z=z-z^3/6+\cdots\), \(\sin z/z^3\) has leading term \(z^{-2}\) and a double pole.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Classify \((1-\cos z)/z^2\) at zero.

\begin{hint}
Expand the cosine.
\end{hint}

\begin{solution}
The numerator is \(z^2/2+O(z^4)\). Division leaves a convergent power series with constant \(1/2\), so the singularity is removable.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on local analytic behavior, residues and series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
