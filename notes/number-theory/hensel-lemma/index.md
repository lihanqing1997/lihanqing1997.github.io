---
layout: note-detail
breadcrumb_child_label_en: "17. Hensel lemma"
breadcrumb_child_label_fr: "17. Lemme de Hensel"
breadcrumb_child_label_zh: "17. Hensel 引理"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/valuations-and-p-adic-numbers/"
note_next_url: "/notes/number-theory/diophantine-approximation/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Lift a simple root by one digit.
{: .note-learning-goal}

Hensel's lemma is the \(p\)-adic analogue of Newton's method and the
implicit-function theorem. A simple solution modulo \(p\) lifts uniquely to
solutions modulo every \(p^n\) and hence to a root in \(\mathbb Z_p\).

### Simple-root lifting

\begin{theorem}[Hensel]\label{theorem-hensel}
Let
\(f\in\mathbb Z_p[x]\). If \(a_1\in\mathbb Z\) satisfies
\[
f(a_1)\equiv0\pmod p,\qquad f'(a_1)\not\equiv0\pmod p,
\]
then there is a unique \(a\in\mathbb Z_p\) such that
\[
f(a)=0,\qquad a\equiv a_1\pmod p.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Suppose
\(f(a_n)\equiv0\pmod{p^n}\). Seek
\(a_{n+1}=a_n+t_np^n\). Taylor expansion gives
\[
f(a_{n+1})
\equiv f(a_n)+t_np^nf'(a_n)\pmod{p^{n+1}}.
\]
Because \(f'(a_n)\) is a unit modulo \(p\), there is a unique
\(t_n\bmod p\) making the right side zero. Thus
\(a_{n+1}\equiv a_n\pmod{p^n}\), so \((a_n)\) is Cauchy and converges to a
root. The same linear congruence proves uniqueness at each level and hence in
\(\mathbb Z_p\).
\end{proof}

\begin{example}\label{example-simple-root-lifting}
Solve \(x^2=2\) in
\(\mathbb Z_7\). Since \(3^2\equiv2\pmod7\) and \(2\cdot3\not\equiv0\),
there is a unique root congruent to \(3\). To lift modulo \(49\), write
\(x=3+7t\):
\[
x^2-2\equiv7+42t=7(1+6t)\pmod{49},
\]
so \(t\equiv1\pmod7\) and \(x\equiv10\pmod{49}\).
\end{example}

### Newton form

\begin{theorem}\label{theorem-newton-form}
Let \(f\in\mathbb Z_p[X]\), \(a_0\in\mathbb Z_p\), and \(d=|f'(a_0)|_p\). If
\[
|f(a_0)|_p<|f'(a_0)|_p^2,
\]
then Newton iteration
\[
a_{n+1}=a_n-\frac{f(a_n)}{f'(a_n)}
\]
is defined, converges at least quadratically in the p-adic norm, and its limit is the
unique root in \(|x-a_0|_p<d\).
\end{theorem}

\begin{proof}\label{proof-2}
The strict inequality forces \(d>0\). An integral polynomial is 1-Lipschitz on \(\mathbb Z_p\) by factoring differences of powers. Thus inside the indicated ball the derivative differs from \(f'(a_0)\) by less than \(d\), so its norm stays \(d\). Put \(q_n=|f(a_n)|_p/d^2\), with \(q_0<1\). Whenever \(a_n\) is in the ball and \(q_n<1\), its Newton increment has norm \(dq_n<d\), keeping the next iterate inside by the ultrametric inequality. The integral polynomial expansion \(f(a+h)=f(a)+hf'(a)+h^2R\) has \(|R|_p\le1\) for integral inputs. Cancellation gives \(q_{n+1}\le q_n^2\). This closes the induction.

For \(m>n\) the distance between iterates is bounded by the largest intervening increment, at most \(dq_0^{2^n}\). Completeness gives a limit within distance \(dq_0<d\) of \(a_0\), and continuity gives a root. The polynomial divided difference \(D(x,y)\) defined by \(f(x)-f(y)=(x-y)D(x,y)\) has integral coefficients and \(D(a_0,a_0)=f'(a_0)\). Varying each argument separately changes its value by less than \(d\) in this ball. Thus \(|D(x,y)|_p=d\), proving uniqueness. Taking \(y\) equal to the root shows that the error is \(dq_n\), hence the next error is at most the current squared error divided by \(d\).
\end{proof}

### Factorization form

\begin{theorem}[Hensel factorization lemma]\label{theorem-hensel-factorization-lemma}
If a monic polynomial \(f\in\mathbb Z_p[x]\) has a factorization modulo \(p\) into monic factors satisfying
\[
\overline f=\overline g\,\overline h\quad\text{in }\mathbb F_p[x],
\qquad\gcd(\overline g,\overline h)=1,
\]
then there are unique monic \(g,h\in\mathbb Z_p[x]\), reducing to the given
factors, such that \(f=gh\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-hensel-factorization-lemma}
Choose monic lifts \(g_1,h_1\) of the prescribed degrees. Given a factorization modulo \(p^j\) correct by \(g_{j+1}=g_j+p^ju\) and \(h_{j+1}=h_j+p^jv\) with correction degrees strictly below the respective factor degrees. Modulo \(p\) the required equation is \(u\bar h+v\bar g=(f-g_jh_j)/p^j\).

Its linear map is injective since coprimality would force \(\bar g\) to divide \(u\) in the kernel, hence \(u=v=0\) by degrees. Equal dimensions make it onto polynomials of degree below \(\deg f\). This gives unique corrections and keeps the factors monic. Completeness gives coefficientwise limits and the error is divisible by every power of \(p\), hence zero. Uniqueness at each stage gives uniqueness of the limits.
\end{proof}

This form lifts a coprime factorization rather than one root. It is central
to decomposing primes in local extensions and to algorithms for factoring
polynomials over \(\mathbb Q_p\).

### Local solvability and its limits

Hensel's lemma turns a nonsingular solution over the residue field into a
\(p\)-adic one. Singular roots need separate analysis: \(f'(a)\equiv0\pmod p\)
may allow no lift, several lifts, or a whole \(p\)-adic family. Local
solvability for every \(p\) and over \(\mathbb R\) is necessary for a rational
solution, but not sufficient for arbitrary Diophantine equations.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(f(x)=x^2-2\), \(x=3\) is a root modulo seven. At \(3+7t\) the condition modulo 49 is \(1+6t\equiv0\bmod7\), giving \(t=1\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Check the lifted root and uniqueness modulo 49 in this residue class.

\begin{hint}
Evaluate at ten.
\end{hint}

\begin{solution}
We have \(10^2-2=98=2(49)\). The linear congruence has a unique solution modulo seven because six is invertible there.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Gouvêa, *p-adic Numbers: An Introduction*, chapters on the p-adic metric, completion and Hensel’s lemma.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
