---
layout: note-detail
breadcrumb_child_label_en: "13. Argument principle and Rouché theorem"
breadcrumb_child_label_fr: "13. Principe de l’argument et théorème de Rouché"
breadcrumb_child_label_zh: "13. 辐角原理与儒歇定理"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/residue-theorem/"
note_next_url: "/notes/complex-analysis/evaluation-of-integrals-by-residues/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Count zeros without finding them.
{: .note-learning-goal}

### Argument principle

\begin{theorem}\label{theorem-argument-principle}
If \(f\) is meromorphic on a neighborhood of a positively oriented piecewise smooth simple closed contour \(\gamma\) and its interior, with no zeros or poles on \(\gamma\), then \[ \frac{1}{2\pi i}\int_\gamma \frac{f'(z)}{f(z)}\,\mathrm{d}z=N-P, \] where zeros and poles inside are counted with multiplicity.
\end{theorem}

<span id="proof-through-logarithmic-derivative"></span>

\begin{proof}
Near a zero or pole of order \(m\), write \(f(z)=(z-a)^m g(z)\) with \(g(a)\ne0\), allowing \(m<0\) for poles. Then \(f'/f=m/(z-a)+g'/g\), so the residue of \(f'/f\) is \(m\).

There are finitely many such points inside. Otherwise compactness gives an accumulation point, impossible at a regular nonzero point, at a zero or pole by local factorization, or on the contour by hypothesis. Away from these points \(f'/f\) is holomorphic. The residue theorem on this contour weights each interior point by one. Summing the signed orders gives the total multiplicity of zeros minus the total multiplicity of poles.
\end{proof}

### Rouché theorem

\begin{theorem}\label{theorem-rouche-theorem}
For the same type of contour, if \(f\) and \(g\) are holomorphic on a neighborhood of the contour and its interior and \(|g|<|f|\) on \(\gamma\), then \(f\) and \(f+g\) have the same number of zeros inside \(\gamma\), counted with multiplicity.
\end{theorem}

\begin{proof}
Let \(F_t=f+tg\) for \(0\le t\le1\). On the contour \(|F_t|\ge |f|-|g|\), whose minimum is strictly positive by compactness. Thus \(F_t'/F_t\) depends continuously on \(t\) uniformly along the contour. Its integral divided by \(2\pi i\) varies continuously in \(t\) and by the argument principle is an integer counting the zeros of \(F_t\) with multiplicity. A continuous integer-valued function on an interval is constant. Compare \(t=0\) and \(t=1\).
\end{proof}

### Homotopy proof of Rouché

\begin{proof}
For \(0\le t\le1\), the functions \(f+tg\) do not vanish on \(\gamma\). Their winding numbers around zero are constant in \(t\), so the argument principle gives the same zero count for \(f\) and \(f+g\).
\end{proof}

### Polynomial example

\begin{example}\label{example-polynomial-example}
On \(|z|=2\), the term \(z^5\) dominates \(3z^2+1\). Hence \(z^5+3z^2+1\) has five zeros in \(|z|<2\). On smaller contours, a different dominant term may control a local zero count.
\end{example}

### Winding interpretation

\begin{remark}\label{remark-winding-interpretation}
The argument principle says that zeros and poles measure how the image curve winds around the origin. Rouché's theorem is stability of that winding number under boundary-small perturbations.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Logarithmic derivatives count divisors

\begin{theorem}[argument principle]\label{theorem-argument-principle-2}
Let
\(f\) be meromorphic inside a cycle \(\Gamma\), with no zeros or poles on
\(\Gamma\). Then
\[
\frac1{2\pi i}\int_\Gamma\frac{f'(z)}{f(z)}\,\mathrm{d}z
=\sum_a\operatorname{Ind}(\Gamma,a)
\operatorname{ord}_a(f).
\]
For a simple positively oriented boundary this is the number of zeros minus
poles, counted with multiplicity.
\end{theorem}

\begin{proof}
Near \(a\),
\(f(z)=(z-a)^mg(z)\) with \(g(a)\ne0\), where \(m\) is positive for a zero and
negative for a pole. Then
\[
\frac{f'}f=\frac m{z-a}+\frac{g'}g,
\]
so its residue is \(m\). Apply the residue theorem.
\end{proof}

The integral is the net change of a continuous argument of \(f(\Gamma)\)
divided by \(2\pi\). Thus the theorem is also a winding-number statement:
zeros inside force the image contour to wind around the origin.

### Rouché's theorem

\begin{theorem}[Rouché]\label{theorem-rouche}
If \(f,g\) are
holomorphic inside and on a simple closed contour \(\Gamma\), and
\[
|g(z)|<|f(z)|\quad(z\in\Gamma),
\]
then \(f\) and \(f+g\) have the same number of zeros inside, counted with
multiplicity.
\end{theorem}

\begin{proof}
For \(0\le t\le1\),
\[
f_t=f+tg
\]
has no boundary zero because
\(|tg|<|f|\). The integer
\[
N(t)=\frac1{2\pi i}\int_\Gamma\frac{f_t'}{f_t}\,\mathrm{d}z
\]
depends continuously on \(t\), hence is constant. Its endpoint values count
the zeros of \(f\) and \(f+g\).
\end{proof}

\begin{example}\label{example-rouche-s-theorem}
On \(|z|=2\),
\[
|3z^4|=48>|2z^2-z+1|\le11.
\]
Therefore \(3z^4+2z^2-z+1\) has four zeros in \(|z|<2\). Rouché counts them
without solving the quartic.
\end{example}

### Local mapping degree

If \(f(z)-w_0\) has a zero of order \(m\) at \(z_0\), choose a small disc
containing no other preimage of \(w_0\). Rouché shows that every nearby
\(w\ne w_0\) has exactly \(m\) preimages in the disc, counted with
multiplicity. This is the analytic local degree and explains branch points.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On the unit circle \(|3z^2|=3>|z^4+1|\). Rouché gives two zeros inside for \(z^4+3z^2+1\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Count its zeros inside radius two.

\begin{hint}
Compare the leading power.
\end{hint}

\begin{solution}
On that circle \(16>12+1\), so \(z^4\) dominates. All four zeros are inside.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on local analytic behavior, residues and series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
