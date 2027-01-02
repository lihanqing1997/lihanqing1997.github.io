---
layout: note-detail
breadcrumb_child_label_en: "8. Euler phi function and primitive roots"
breadcrumb_child_label_fr: "8. Fonction phi d’Euler et racines primitives"
breadcrumb_child_label_zh: "8. 欧拉 φ 函数与原根"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/mobius-inversion/"
note_next_url: "/notes/number-theory/dirichlet-series-and-euler-products/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Compare unit count and element orders.
{: .note-learning-goal}

The unit group \((\mathbb Z/n\mathbb Z)^\times\) controls invertible
residues. Euler's function gives its order; primitive roots ask when this
finite abelian group is cyclic.

### Euler's function

\begin{theorem}\label{theorem-euler-s-function}
\[
\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right).
\]
\end{theorem}

\begin{proof}
For \(n=p^\alpha\), exactly
\(p^{\alpha-1}\) residue classes are divisible by \(p\), so
\(\varphi(p^\alpha)=p^\alpha-p^{\alpha-1}\). The Chinese remainder theorem
shows that \(\varphi\) is multiplicative. Multiply the prime-power formulas.
\end{proof}

The order \(\operatorname{ord}_n(a)\) of a unit \(a\) is the least
positive \(k\) with \(a^k\equiv1\pmod n\). Lagrange's theorem gives
\[
\operatorname{ord}_n(a)\mid\varphi(n).
\]

### Cyclic groups modulo primes

\begin{theorem}\label{theorem-cyclic-groups-modulo-primes}
The multiplicative group
\(\mathbb F_p^\times\) is cyclic of order \(p-1\).
\end{theorem}

\begin{proof}
Let \(m\) be the exponent of
the finite abelian group \(G=\mathbb F_p^\times\). Every element is a root of
\(x^m-1\), so \(|G|\le m\); Lagrange gives \(m\le|G|\), hence
\(m=|G|\). In a finite abelian group the exponent is attained by an element:
combine elements whose orders contain the maximal prime-power factors.
Therefore some element has order \(p-1\).
\end{proof}

\begin{definition}\label{definition-cyclic-groups-modulo-primes}
A primitive root modulo
\(n\) is a unit of order \(\varphi(n)\), equivalently a generator of
\((\mathbb Z/n\mathbb Z)^\times\).
\end{definition}

### Testing primitive roots

\begin{proposition}\label{proposition-testing-primitive-roots}
If
\(p-1=\prod_iq_i^{\alpha_i}\), then \(g\) is a primitive root modulo \(p\)
if and only if
\[
g^{(p-1)/q_i}\not\equiv1\pmod p
\]
for every distinct prime \(q_i\mid p-1\).
\end{proposition}

\begin{proof}
The order of \(g\) divides
\(p-1\). It is a proper divisor exactly when it divides
\((p-1)/q_i\) for at least one prime divisor \(q_i\).
\end{proof}

\begin{example}\label{example-testing-primitive-roots}
For \(p=17\),
\(p-1=16\). Since
\[
3^8\equiv-1\pmod{17},
\]
\(3\) has order \(16\) and is a primitive root. Its powers list every nonzero
residue exactly once.
\end{example}

### Which moduli have primitive roots?

\begin{theorem}\label{theorem-which-moduli-have-primitive-roots}
Primitive roots exist
exactly for
\[
n=1,\ 2,\ 4,\ p^k,\ 2p^k,
\]
where \(p\) is an odd prime.
\end{theorem}

For other moduli, the Chinese remainder decomposition produces too many
independent cyclic factors. The Carmichael function
\[
\lambda(n)=\exp\bigl((\mathbb Z/n\mathbb Z)^\times\bigr)
\]
gives the maximal possible order of a unit even when no primitive root
exists; always \(a^{\lambda(n)}\equiv1\pmod n\) for every unit \(a\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Modulo eight the units are 1, 3, 5 and 7. Every square is one, so no element generates all four.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does the corresponding group modulo five have a generator?

\begin{hint}
List powers of two.
\end{hint}

\begin{solution}
The powers are 2, 4, 3, 1, exhausting the four units. Thus two generates the group.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Apostol, *Introduction to Analytic Number Theory*, Chapter 10 on primitive roots.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
