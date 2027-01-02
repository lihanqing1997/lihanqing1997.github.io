---
layout: note-detail
breadcrumb_child_label_en: "10. Prime number theorem"
breadcrumb_child_label_fr: "10. Théorème des nombres premiers"
breadcrumb_child_label_zh: "10. 素数定理"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/dirichlet-series-and-euler-products/"
note_next_url: "/notes/number-theory/dirichlet-characters-and-primes-in-progressions/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Use the prime number theorem on a multiplicative interval.
{: .note-learning-goal}

The prime number theorem identifies the first-order density of primes. Its
analytic proof converts primes into the logarithmic derivative of the zeta
function and then extracts asymptotics from the behavior at \(s=1\).

### Equivalent counting functions

\begin{definition}\label{definition-equivalent-counting-functions}
\[
\pi(x)=\#\{p\le x\},\qquad
\vartheta(x)=\sum_{p\le x}\log p,\qquad
\psi(x)=\sum_{n\le x}\Lambda(n).
\]
\end{definition}

\begin{theorem}[Prime number theorem]\label{theorem-prime-number-theorem}
\[
\pi(x)\sim\frac{x}{\log x},
\qquad\text{equivalently}\qquad
\vartheta(x)\sim x
\quad\text{or}\quad
\psi(x)\sim x.
\]
\end{theorem}

\begin{proof}[Equivalence.]
Prime powers with
exponent at least \(2\) contribute
\[
0\le\psi(x)-\vartheta(x)
\le\sum_{k\ge2}\vartheta(x^{1/k})=O(\sqrt x\log^2x),
\]
so \(\psi\sim x\) iff \(\vartheta\sim x\). Partial summation gives
\[
\pi(x)=\frac{\vartheta(x)}{\log x}
+\int_2^x\frac{\vartheta(t)}{t\log^2t}\,\mathrm{d}t.
\]
If \(\vartheta(x)\sim x\), the integral is lower order, proving
\(\pi(x)\sim x/\log x\); the converse follows from the analogous summation
identity for \(\vartheta\).
\end{proof}

### The analytic mechanism

For \(\operatorname{Re}s>1\),
\[
-\frac{\zeta'(s)}{\zeta(s)}
=\int_{1^-}^{\infty}x^{-s}\,\mathrm{d}\psi(x).
\]
The simple pole
\[
\zeta(s)=\frac1{s-1}+h(s)
\]
suggests that the transform behaves like \(1/(s-1)\), the transform of the
measure \(\mathrm{d}x\). To justify the inverse implication one needs that
\(\zeta(s)\ne0\) on \(\operatorname{Re}s=1\).

\begin{theorem}[Hadamard-de la Vallee Poussin]\label{theorem-hadamard-de-la-vallee-poussin}
\[
\zeta(1+it)\ne0\qquad(t\in\mathbb R,\ t\ne0).
\]
\end{theorem}

\begin{proof}[Key argument.]
For \(\sigma>1\),
\[
3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0.
\]
Using the Euler product logarithm yields
\[
\zeta(\sigma)^3
|\zeta(\sigma+it)|^4
|\zeta(\sigma+2it)|\ge1.
\]
If \(\zeta(1+it)=0\) of order \(m\), then as \(\sigma\downarrow1\), the
simple pole of \(\zeta(\sigma)^3\) contributes order \(-3\), while the
fourth power contributes at least \(4m\), forcing the left side to zero,
a contradiction.
\end{proof}

### Tauberian conclusion

\begin{theorem}[External result. Wiener-Ikehara theorem]\label{theorem-wiener-ikehara-theorem}
Let \(A(x)\) be nonnegative, right-continuous and nondecreasing on \([1,\infty)\) and zero to the left of one. Suppose its Mellin–Stieltjes transform converges for \(\operatorname{Re}s>1\) and for \(a>0\) the difference
\[
\int_{1^-}^{\infty}x^{-s}\,\mathrm{d}A(x)-\frac{a}{s-1}
\]
extends continuously to \(\operatorname{Re}s\ge1\). Then \(A(x)\sim ax\).
\end{theorem}

**Imported result.** The Tauberian implication is the Wiener–Ikehara theorem. See [Theorem 5, asymptotics lecture](https://www.cs.purdue.edu/homes/spa/talks/paris13.pdf#page=32) for the Dirichlet-series form needed here. In the application the jumps are \(\Lambda(n)\ge0\) and bounded by \(\log n\), so the series converges absolutely on the open right half-plane beyond one. Its logarithmic-derivative representation and the simple pole of zeta give residue one. Subtracting \(1/(s-1)\) removes this pole. Nonvanishing at all other points of the line gives the required local continuous extension, hence \(\psi(x)/x\to1\).

Apply the theorem with \(A=\psi\) and
\(-\zeta'/\zeta\). The pole at \(1\) has residue \(1\), and the zero-free
line supplies the boundary regularity, so \(\psi(x)\sim x\).

### Error terms and the Riemann hypothesis

Moving contour integrals leftward makes zeros of \(\zeta\) contribute
oscillatory terms. The Riemann hypothesis is equivalent to near-square-root
error estimates such as
\[
\psi(x)=x+O(x^{1/2}\log^2x).
\]
Thus the main term comes from the pole at \(1\), while the precision of prime
counting is governed by the location of nontrivial zeros.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Since \(\log(2x)/\log x\to1\), subtracting the two prime-counting equivalents gives \(\pi(2x)-\pi(x)\sim x/\log x\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace two by fixed \(c>1\).

\begin{hint}
Normalize both terms by \(x/\log x\).
\end{hint}

\begin{solution}
The normalized terms converge to \(c\) and one respectively, giving interval count asymptotic to \((c-1)x/\log x\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Apostol, *Introduction to Analytic Number Theory*, Chapter 4 on primes and their distribution.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
