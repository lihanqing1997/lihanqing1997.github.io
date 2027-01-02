---
layout: note-detail
breadcrumb_child_label_en: "7. Möbius inversion"
breadcrumb_child_label_fr: "7. Inversion de Möbius"
breadcrumb_child_label_zh: "7. 莫比乌斯反演"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/arithmetic-functions-and-convolution/"
note_next_url: "/notes/number-theory/euler-phi-function-and-primitive-roots/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Invert a divisor sum.
{: .note-learning-goal}

Möbius inversion removes a divisor sum. It is the incidence-algebra
inverse of summation over the divisibility poset and appears whenever a count
mixes primitive objects with their repetitions.

### The Möbius function {#the-mbius-function}

\begin{definition}\label{definition-the-mobius-function-the-mbius-function}
\[
\mu(n)=
\begin{cases}
1,&n=1,\\
(-1)^r,&n\text{ is a product of }r\text{ distinct primes},\\
0,&p^2\mid n\text{ for some prime }p.
\end{cases}
\]
\end{definition}

\begin{lemma}\label{lemma-the-mobius-function-the-mbius-function}
\[
\sum_{d\mid n}\mu(d)=
\begin{cases}1,&n=1,\\0,&n>1.\end{cases}
\]
Thus \(\mu*1=\varepsilon\).
\end{lemma}

\begin{proof}\label{proof-1}
If
\(n\) has distinct prime divisors \(p_1,\ldots,p_r\), only squarefree divisors
contribute, and
\[
\sum_{d\mid n}\mu(d)=
\sum_{S\subset\{1,\ldots,r\}}(-1)^{|S|}
=(1-1)^r.
\]
\end{proof}

### Inversion theorem

\begin{theorem}[Möbius inversion]\label{theorem-mobius-inversion}
The
relations
\[
F(n)=\sum_{d\mid n}f(d)
\quad\text{and}\quad
f(n)=\sum_{d\mid n}\mu(d)F(n/d)
\]
are equivalent.
\end{theorem}

\begin{proof}\label{proof-2}
The first relation is
\(F=1*f\). Convolve with \(\mu\):
\[
\mu*F=(\mu*1)*f=\varepsilon*f=f.
\]
The reverse implication follows by convolution with \(1\).
\end{proof}

\begin{example}[primitive words]\label{example-primitive-words}
Let
\(q^n\) count all words of length \(n\) on \(q\) symbols, and let \(P(n)\)
count words with least period \(n\). Every word has a unique least period
dividing \(n\), so
\[
q^n=\sum_{d\mid n}P(d).
\]
Hence
\[
P(n)=\sum_{d\mid n}\mu(d)q^{n/d}.
\]
Dividing by \(n\) counts primitive necklaces.
\end{example}

### Floor-sum form

\begin{theorem}\label{theorem-floor-sum-form}
If
\[
G(x)=\sum_{n\le x}f(x/n)
\]
in a setting where the sums are finite, then
\[
f(x)=\sum_{n\le x}\mu(n)G(x/n)
\]
with appropriate floor interpretation.
\end{theorem}

\begin{proof}\label{proof-of-theorem-floor-sum-form}
Substitute the formula for \(G(x/n)\) into the right side and group pairs of positive integers by their product \(k\). All sums are finite. The resulting coefficient of \(f(x/k)\) is \(\sum_{n\mid k}\mu(n)\), equal to one for \(k=1\) and zero for \(k>1\) by the divisor identity. This leaves \(f(x)\) for \(x\ge1\).
\end{proof}

A basic consequence is the count of coprime integers:
\[
\#\{1\le k\le x:\gcd(k,n)=1\}
=\sum_{d\mid n}\mu(d)\left\lfloor\frac xd\right\rfloor.
\]
At \(x=n\), this becomes
\[
\varphi(n)=n\sum_{d\mid n}\frac{\mu(d)}d
=n\prod_{p\mid n}\left(1-\frac1p\right).
\]

### Squarefree counting

\begin{example}\label{example-squarefree-counting}
Since
\[
\mu^2(n)=\sum_{d^2\mid n}\mu(d),
\]
one obtains
\[
\sum_{n\le x}\mu^2(n)
=\sum_{d\le\sqrt x}\mu(d)\left\lfloor\frac{x}{d^2}\right\rfloor
=\frac{x}{\zeta(2)}+O(\sqrt x)
=\frac6{\pi^2}x+O(\sqrt x).
\]
Thus the natural density of squarefree integers is \(6/\pi^2\).
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
If \(F(n)=\sum_{d\mid n}f(d)\), then \(f(6)=F(6)-F(3)-F(2)+F(1)\) by inclusion and exclusion.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find \(f(12)\) in terms of \(F\).

\begin{hint}
Use only square-free divisors of twelve.
\end{hint}

\begin{solution}
The nonzero Möbius coefficients occur at 1, 2, 3 and 6. Thus \(f(12)=F(12)-F(6)-F(4)+F(2)\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Apostol, *Introduction to Analytic Number Theory*, Chapter 2 on arithmetic functions and Dirichlet multiplication.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
