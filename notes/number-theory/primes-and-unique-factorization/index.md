---
layout: note-detail
breadcrumb_child_label_en: "2. Primes and unique factorization"
breadcrumb_child_label_fr: "2. Nombres premiers et factorisation unique"
breadcrumb_child_label_zh: "2. 素数与唯一分解"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/divisibility-and-euclidean-algorithm/"
note_next_url: "/notes/number-theory/congruences-and-modular-arithmetic/"
note_kind: chapter
note_chapter: 2
---
{% capture lesson %}

**Learning goal.** Count positive divisors by exponents.
{: .note-learning-goal}

Prime numbers are the irreducible building blocks of the integers. Unique
factorization rests on one decisive property: a prime dividing a product
must divide one factor.

### Irreducibles and primes

\begin{definition}\label{definition-irreducibles-and-primes}
An integer \(p>1\) is
prime if its only positive divisors are \(1,p\). An integer \(n>1\) is
composite otherwise.
\end{definition}

\begin{lemma}[Euclid's lemma]\label{lemma-euclid-s-lemma}
If \(p\) is prime and
\(p\mid ab\), then \(p\mid a\) or \(p\mid b\).
\end{lemma}

\begin{proof}
If \(p\nmid a\), then
\(\gcd(p,a)=1\), so Bezout gives \(px+ay=1\). Multiplying by \(b\) yields
\(pbx+aby=b\). Both terms on the left are divisible by \(p\), hence
\(p\mid b\).
\end{proof}

### Fundamental theorem of arithmetic

\begin{theorem}\label{theorem-fundamental-theorem-of-arithmetic}
Every integer \(n>1\) can be
written
\[
n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}
\]
with distinct primes \(p_i\) and positive exponents \(\alpha_i\). This
factorization is unique up to ordering.
\end{theorem}

\begin{proof}
Strong induction proves
existence: if \(n\) is not prime, write \(n=ab\) with \(1<a,b<n\) and factor
both by induction. For uniqueness, if
\(p_1\cdots p_k=q_1\cdots q_\ell\), Euclid's lemma makes \(p_1\) divide some
\(q_j\), hence equal it. Cancel and induct on the number of factors.
\end{proof}

The exponent valuation
\[
v_p(n)=\max\{k:p^k\mid n\}
\]
turns factorization into coordinates:
\[
v_p(mn)=v_p(m)+v_p(n),\quad
v_p(\gcd(m,n))=\min(v_p(m),v_p(n)).
\]

### Infinitude and distribution of primes

\begin{theorem}[Euclid]\label{theorem-euclid}
There are infinitely
many primes.
\end{theorem}

\begin{proof}
If \(p_1,\ldots,p_r\) were all
primes, then
\[
N=p_1\cdots p_r+1
\]
would have a prime divisor \(q\). No \(p_i\) divides \(N\), since it leaves
remainder \(1\), contradicting completeness of the list.
\end{proof}

\begin{proposition}\label{proposition-infinitude-and-distribution-of-primes}
Every composite
\(n\) has a prime divisor at most \(\sqrt n\).
\end{proposition}

\begin{proof}
Write \(n=ab\) with
\(1<a\le b\). Then \(a\le\sqrt n\), and some prime divisor of \(a\) is at most
\(a\).
\end{proof}

### Perfect powers and divisor counts

If \(n=\prod p_i^{\alpha_i}\), then every divisor has the unique form
\(\prod p_i^{\beta_i}\) with \(0\le\beta_i\le\alpha_i\). Hence
\[
\tau(n)=\prod_i(\alpha_i+1),\qquad
\sigma(n)=\prod_i\frac{p_i^{\alpha_i+1}-1}{p_i-1}.
\]
An integer is a square exactly when every \(v_p(n)\) is even. These simple
consequences illustrate the central principle: multiplicative questions
become additive or coordinatewise after prime factorization.

\begin{example}\label{example-perfect-powers-and-divisor-counts}
\(360=2^3\cdot3^2\cdot5\), so
\[
\tau(360)=4\cdot3\cdot2=24,\qquad
\sigma(360)=15\cdot13\cdot6=1170.
\]
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(72=2^3 3^2\) there are \((3+1)(2+1)=12\) positive divisors.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How many are squares?

\begin{hint}
Allow only even exponents.
\end{hint}

\begin{solution}
The exponent of each prime can be zero or two. Four combinations give \(1,4,9,36\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Apostol, *Introduction to Analytic Number Theory*, Chapters 1 and 5 on divisibility and congruences.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
