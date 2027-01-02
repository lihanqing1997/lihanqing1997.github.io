---
layout: note-detail
breadcrumb_child_label_en: "19. Fixed-point iteration and bisection"
breadcrumb_child_label_fr: "19. Itération de point fixe et bissection"
breadcrumb_child_label_zh: "19. 不动点迭代与二分法"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/preconditioning/"
note_next_url: "/notes/numerical-analysis/newtons-method-equations/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Budget bisection steps.
{: .note-learning-goal}

Nonlinear equation solving begins with two basic paradigms: topological bracketing and contraction-based iteration.

### Root-finding problem

\begin{definition}\label{definition-root-finding-problem}
Given \(F:X\to Y\), the nonlinear equation problem is to find \(x\) such that \(F(x)=0\). In one dimension this can sometimes be solved by bracketing; in higher dimensions one usually needs local linearization or fixed-point structure.
\end{definition}

### Bisection theorem

\begin{theorem}\label{theorem-bisection-theorem}
If \(f\) is continuous on \([a,b]\) and \(f(a)f(b)\le0\), bisection produces intervals of length \((b-a)2^{-k}\) containing a root. It is slow but globally reliable under only continuity and a sign change.
\end{theorem}

\begin{proof}\label{proof-of-theorem-bisection-theorem}
If an endpoint or midpoint is a root, return it. Otherwise one half has opposite signs at its endpoints. Keep that half and apply continuity and the intermediate value theorem to retain a root. After \(k\) halvings the length is \((b-a)2^{-k}\) unless exact termination has occurred. Nested closed intervals of lengths tending to zero intersect in one point and continuity makes this point a root.
\end{proof}

### Fixed-point iteration

\begin{definition}\label{definition-fixed-point-iteration}
A fixed-point method rewrites \(F(x)=0\) as \(x=G(x)\) and iterates \(x_{k+1}=G(x_k)\). The same equation can lead to stable or unstable iterations depending on the chosen \(G\).
\end{definition}

### Contraction mapping theorem

\begin{theorem}\label{theorem-contraction-mapping-theorem}
If \(G\) maps a complete metric space into itself and \(d(Gx,Gy)\le qd(x,y)\) with \(q\lt1\), then \(G\) has a unique fixed point and the iteration converges linearly to it.
\end{theorem}

\begin{proof}\label{proof-of-theorem-contraction-mapping-theorem}
Consecutive iterate distances satisfy \(d(x_{j+1},x_j)\le q^jd(x_1,x_0)\). Sum the finite tail to bound \(d(x_m,x_k)\le q^kd(x_1,x_0)/(1-q)\) for \(m>k\) and \(0\le q<1\). Completeness gives a limit. Lipschitz continuity makes it fixed, and two fixed points must have distance at most \(q\) times that same distance, forcing equality of the points. Applying contraction to the error gives a geometric bound at every step.
\end{proof}

### Aitken acceleration

\begin{remark}\label{remark-aitken-acceleration}
When a scalar fixed-point iteration converges linearly, sequence acceleration can estimate and remove the leading geometric error. Acceleration is useful only when the underlying iteration is already in its asymptotic regime.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Bisection as a certified method

\begin{theorem}\label{theorem-bisection-as-a-certified-method}
If \(f\) is continuous on
\([a_0,b_0]\) and \(f(a_0)f(b_0)\le0\), bisection produces nested intervals
containing a root with
\[
b_k-a_k=2^{-k}(b_0-a_0).
\]
The midpoint error is at most
\[
|x_k-x^*|\le2^{-k-1}(b_0-a_0).
\]
\end{theorem}

\begin{proof}\label{proof-1}
The intermediate value theorem
puts a root in the initial bracket. At each step, one half retains a sign
change, so induction preserves a root and halves length. Any point in the
interval is within its length of the midpoint; the sharper half-length bound
follows.
\end{proof}

Bisection is linearly convergent but globally reliable. It handles
nondifferentiability and multiple roots as long as a sign change exists; an
even-multiplicity root may not bracket.

### Contraction iteration

\begin{theorem}\label{theorem-contraction-iteration}
If \(g:[a,b]\to[a,b]\) and
\[
|g(x)-g(y)|\le q|x-y|,
\qquad q<1,
\]
then \(x_{k+1}=g(x_k)\) converges to the unique fixed point, with
\[
|x_k-x^*|\le q^k|x_0-x^*|
\le\frac{q^k}{1-q}|x_1-x_0|.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-contraction-iteration}
A closed interval is complete and the self-map condition keeps the iterates inside. Apply the contraction theorem to obtain the unique limit. Iteration against the fixed point bounds the error by \(q^k|x_0-x^*|\). The triangle inequality \(|x_0-x^*|\le|x_1-x_0|+q|x_0-x^*|\) yields the remaining estimate.
\end{proof}

Local differentiability with \(|g'(x^*)|<1\) gives local linear convergence.
If \(g'(x^*)=0\) and the first nonzero derivative is order \(p\), convergence
can be order \(p\). Algebraically equivalent rearrangements \(f(x)=0\iff
x=g(x)\) can have entirely different fixed-point behavior.

### A posteriori stopping

For a contraction,
\[
|x_k-x^*|
\le\frac{q}{1-q}|x_k-x_{k-1}|.
\]
This is a certified a posteriori bound when \(q\) is known. Stopping only when
\(|f(x_k)|\) is small requires a lower bound on \(|f'|\) or inverse
conditioning:
\[
|x_k-x^*|\le\frac{|f(x_k)|}{m}
\quad\text{if }|f'|\ge m>0
\]
between \(x_k\) and the root.

### Safeguarded hybrids

Brent-type methods maintain a bracket while attempting secant or inverse-
quadratic steps. A proposed fast step is accepted only when it stays safely
inside the bracket and gives sufficient progress; otherwise bisection is used.
This combines global certification with superlinear local speed.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Starting with width eight, ten halvings leave width \(8/1024=1/128\). The midpoint error is at most \(1/256\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How many halvings ensure midpoint error at most 0.001?

\begin{hint}
Bound half the final width.
\end{hint}

\begin{solution}
Require \(4/2^k\le0.001\), or \(2^k\ge4000\). Twelve steps suffice and eleven do not guarantee it.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Sauer, *Numerical Analysis*, Chapter 1 on solving equations and convergence of iterations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
