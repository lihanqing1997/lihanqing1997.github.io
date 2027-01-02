---
layout: note-detail
breadcrumb_child_label_en: "5. Completeness principles for the real line"
breadcrumb_child_label_fr: "5. Principes de complétude de la droite réelle"
breadcrumb_child_label_zh: "5. 实直线的完备性原理"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/cauchy-completion-of-rationals/"
note_next_url: "/notes/real-analysis/sequences-and-subsequences/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Use nested intervals to control uniqueness.
{: .note-learning-goal}

The real line has many equivalent completeness principles. Good analysis depends on choosing the form that best matches the problem: suprema for monotone arguments, compactness for subsequences, and Cauchy completeness for approximation.

### Monotone convergence on the line

Monotone sequences are the simplest limiting processes controlled by order.

\begin{theorem}\label{theorem-monotone-convergence-on-the-line}
If \((x_n)\) is increasing and bounded above in \(\mathbb R\), then \(x_n\to\sup_n x_n\). The decreasing bounded case follows by applying this to \(-x_n\).
\end{theorem}

\begin{proof}
Let \(s=\sup\{x_n:n\ge1\}\). For every \(\varepsilon>0\), \(s-\varepsilon\) is not an upper bound, so some \(x_N>s-\varepsilon\). For \(n\ge N\), monotonicity gives \(s-\varepsilon\lt x_N\le x_n\le s\), hence \(x_n\to s\).
\end{proof}

### Nested intervals

Interval completeness turns a sequence of shrinking constraints into a single point.

\begin{theorem}\label{theorem-nested-intervals}
If closed intervals \([a_n,b_n]\) are nested and \(b_n-a_n\to0\), then \(\bigcap_n[a_n,b_n]\) consists of exactly one point.
\end{theorem}

\begin{proof}
The left endpoints are increasing and bounded above by every \(b_m\), so \(a_n\to x=\sup a_n\). For each fixed \(m\), \(a_n\le b_m\) for \(n\ge m\), hence \(x\le b_m\), and also \(a_m\le x\). Thus \(x\) belongs to all intervals. If \(y\) also belongs to all intervals, then \(|x-y|\le b_n-a_n\to0\), so \(x=y\).
\end{proof}

### Bolzano-Weierstrass compactness

Bounded sequences on the line always have convergent subsequences.

\begin{theorem}\label{theorem-bolzano-weierstrass-compactness}
Every bounded sequence in \(\mathbb R\) has a convergent subsequence.
\end{theorem}

\begin{proof}
Put the sequence in a closed interval. Bisect the interval and choose a half containing infinitely many terms. Repeat. This gives nested intervals with lengths tending to zero and infinitely many sequence terms in each interval. Choosing indices successively inside these intervals produces a subsequence converging to the unique point in their intersection.
\end{proof}

### Cauchy completeness

The Cauchy criterion lets one prove convergence without first knowing the limit.

\begin{theorem}\label{theorem-cauchy-completeness}
A real sequence converges if and only if it is Cauchy.
\end{theorem}

\begin{proof}
Convergent sequences are Cauchy by the triangle inequality. Conversely, a Cauchy sequence is bounded, hence has a convergent subsequence by Bolzano-Weierstrass. If \(x_{n_k}\to x\), then for large \(n\) and \(k\) with \(n_k\) also large, \(|x_n-x|\le |x_n-x_{n_k}|+|x_{n_k}-x|\) is arbitrarily small.
\end{proof}

### Heine-Borel on the real line

Compactness converts open-cover problems into finite arguments.

\begin{theorem}\label{theorem-heine-borel-on-the-real-line}
A subset of \(\mathbb R\) is compact if and only if it is closed and bounded.
\end{theorem}

\begin{proof}
Compact sets are bounded because the cover by intervals \((-n,n)\) has a finite subcover, and closed because limits of convergent sequences from a compact set must remain in the set. Conversely, a closed bounded set is contained in a compact interval; every sequence has a convergent subsequence by Bolzano-Weierstrass, and closedness keeps the limit in the set. In metric spaces, sequential compactness is equivalent to open-cover compactness.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The intervals \([0,1/n]\) contain zero and have lengths tending to zero, forcing intersection \(\{0\}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if only the left endpoints are removed?

\begin{hint}
Test an arbitrary positive point.
\end{hint}

\begin{solution}
Zero is excluded. Every \(x>0\) is excluded when \(n>1/x\), so the intersection is empty.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rudin, *Principles of Mathematical Analysis*, 3rd ed., Chapters 1 and 3 on the real number system and convergence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
