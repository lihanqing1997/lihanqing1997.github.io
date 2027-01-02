---
layout: note-detail
breadcrumb_child_label_en: "11. Dirichlet characters and primes in progressions"
breadcrumb_child_label_fr: "11. Caractères de Dirichlet et nombres premiers en progressions"
breadcrumb_child_label_zh: "11. 狄利克雷特征与等差数列中的素数"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/prime-number-theorem/"
note_next_url: "/notes/number-theory/number-fields-and-algebraic-integers/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Use a character to isolate a residue class.
{: .note-learning-goal}

Dirichlet characters are the finite Fourier modes of
\((\mathbb Z/q\mathbb Z)^\times\). They isolate residue classes in prime
counting, and their \(L\)-functions extend Euler's argument from all primes to
primes in a prescribed arithmetic progression.

### Characters and orthogonality

\begin{definition}\label{definition-characters-and-orthogonality}
A Dirichlet character
modulo \(q\) is a group homomorphism
\[
\chi:(\mathbb Z/q\mathbb Z)^\times\to\mathbb C^\times
\]
extended periodically to \(\mathbb Z\) by \(\chi(n)=0\) when
\(\gcd(n,q)>1\). The principal character \(\chi_0\) equals \(1\) on units.
\end{definition}

\begin{theorem}[Orthogonality relations]\label{theorem-orthogonality-relations}
For
\(a,b\in(\mathbb Z/q\mathbb Z)^\times\),
\[
\frac1{\varphi(q)}\sum_{\chi\bmod q}\chi(a)\overline{\chi(b)}
=\mathbf1_{\{a=b\}},
\]
and for characters \(\chi,\psi\),
\[
\frac1{\varphi(q)}\sum_{a\bmod q}^{*}
\chi(a)\overline{\psi(a)}=\mathbf1_{\{\chi=\psi\}}.
\]
\end{theorem}

\begin{proof}\label{proof-1}
If a character \(\eta\) is
nontrivial, choose \(g\) with \(\eta(g)\ne1\). Translation by \(g\) permutes
the finite group, so
\[
\sum_a\eta(a)=\sum_a\eta(ga)=\eta(g)\sum_a\eta(a),
\]
forcing the sum to vanish. Apply this to
\(\eta=\chi\overline\psi\), and dually to the character group.
\end{proof}

### Dirichlet \(L\)-functions

\begin{definition}\label{definition-dirichlet-l-functions}
For
\(\operatorname{Re}s>1\),
\[
L(s,\chi)=\sum_{n=1}^{\infty}\frac{\chi(n)}{n^s}
=\prod_p(1-\chi(p)p^{-s})^{-1}.
\]
\end{definition}

For a nonprincipal character, boundedness of partial sums
\(\sum_{n\le x}\chi(n)\) and summation by parts extend \(L(s,\chi)\)
holomorphically to \(\operatorname{Re}s>0\). The principal \(L\)-function is
\[
L(s,\chi_0)=\zeta(s)\prod_{p\mid q}(1-p^{-s})
\]
and has a simple pole at \(s=1\).

\begin{theorem}[nonvanishing at one]\label{theorem-nonvanishing-at-one}
For
every nonprincipal character \(\chi\),
\[
L(1,\chi)\ne0.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-nonvanishing-at-one}
Take the product \(F(s)\) of all character \(L\)-series of this modulus \(q\). Write \(h=\varphi(q)\). For \(p\nmid q\) the character values on \(p\) run through all \(d\)th roots equally often, where \(d\) is its order in the unit group, by character orthogonality. The local factor is \((1-p^{-ds})^{-h/d}\). Thus \(F\) has nonnegative coefficients and coefficient at least one at \(m^h\) whenever \((m,q)=1\). If any nonprincipal factor vanished at one, it would cancel the only pole of the principal factor.

All nonprincipal series are holomorphic for real part positive by partial summation with bounded periodic partial sums. The principal factor is zeta times a finite product. Hence \(F\) would be holomorphic throughout that half-plane. Expand \(F(2-t)\) at \(t=0\). Its Taylor series converges for \(0\le t<2\). Differentiation in the absolute convergence region and summation of nonnegative terms give \(F(2-t)=\sum_n a_n n^{-2}\sum_k(t\log n)^k/k!=\sum_n a_n n^{t-2}\). At \(2-t=1/h\) the subseries at the indicated powers dominates the divergent harmonic sum over \(m\) coprime to \(q\). This contradiction proves nonvanishing.
\end{proof}

For complex characters this follows from positivity after combining
conjugate Euler products. Real characters require a subtler argument:
assuming \(L(1,\chi)=0\) would force coefficients of
\(\zeta(s)L(s,\chi)\) to violate their nonnegative partial-sum growth.
This nonvanishing is the decisive analytic input.

### Primes in arithmetic progressions

\begin{theorem}[Dirichlet]\label{theorem-dirichlet}
If
\(\gcd(a,q)=1\), there are infinitely many primes
\[
p\equiv a\pmod q.
\]
In fact,
\[
\pi(x;q,a)\sim\frac1{\varphi(q)}\frac{x}{\log x}.
\]
\end{theorem}

\begin{proof}[Analytic reduction.]\label{proof-2}
Orthogonality
extracts the residue class:
\[
\mathbf1_{\{n\equiv a\bmod q\}}
=\frac1{\varphi(q)}\sum_{\chi\bmod q}\overline{\chi(a)}\chi(n).
\]
Applying this to the von Mangoldt function gives
\[
\psi(x;q,a)
=\frac1{\varphi(q)}\sum_\chi\overline{\chi(a)}
\sum_{n\le x}\chi(n)\Lambda(n).
\]
The Dirichlet series of the inner sum is
\(-L'(s,\chi)/L(s,\chi)\). Only the principal character has a pole at
\(s=1\); nonvanishing on the boundary controls all others. A Tauberian
argument yields \(\psi(x;q,a)\sim x/\varphi(q)\), and partial summation gives
the stated prime asymptotic.
\end{proof}

\begin{example}\label{example-primes-in-arithmetic-progressions}
Modulo \(4\), the nontrivial
character is \(\chi_4(n)=0\) for even \(n\), \(1\) for \(n\equiv1\), and
\(-1\) for \(n\equiv3\). Its value
\[
L(1,\chi_4)=1-\frac13+\frac15-\frac17+\cdots=\frac\pi4
\]
is nonzero, and the primes are asymptotically split equally between
\(1\) and \(3\) modulo \(4\).
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For the nonprincipal character modulo four, odd \(n\) have \(1_{n\equiv1\bmod4}=(1+\chi(n))/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Modify the identity to include even \(n\).

\begin{hint}
Use the principal character.
\end{hint}

\begin{solution}
Replace one by \(\chi_0(n)\). Both characters vanish at even inputs and the original formula holds at odd inputs.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Apostol, *Introduction to Analytic Number Theory*, Chapters 6–7 on characters and primes in arithmetic progressions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
