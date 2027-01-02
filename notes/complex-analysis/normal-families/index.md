---
layout: note-detail
breadcrumb_child_label_en: "21. Normal families"
breadcrumb_child_label_fr: "21. Familles normales"
breadcrumb_child_label_zh: "21. 正规族"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/analytic-continuation/"
note_next_url: "/notes/complex-analysis/entire-functions-and-liouville-theorem/"
note_kind: chapter
note_chapter: 21
---
{% capture lesson %}

**Learning goal.** Check compact convergence of a normal family.
{: .note-learning-goal}

### Normal family

\begin{definition}\label{definition-normal-family}
A family \(\mathcal F\) of holomorphic functions on \(U\) is normal if every sequence in \(\mathcal F\) has a subsequence converging locally uniformly, possibly to \(\infty\) in the spherical metric when meromorphic functions are allowed.
\end{definition}

### Montel theorem

\begin{theorem}\label{theorem-montel-theorem}
A locally uniformly bounded family of holomorphic functions is normal. Cauchy's estimates give local equicontinuity, and Arzelà-Ascoli gives subsequential compactness on an exhaustion by compact subsets.
\end{theorem}

\begin{proof}\label{proof-of-theorem-montel-theorem}
Take a sequence in the family. On any compact \(K\Subset U\) choose \(\delta>0\) so its closed \(2\delta\)-neighborhood is compact in \(U\). A finite cover gives a common bound \(M\) there. On the \(\delta\)-neighborhood, Cauchy's estimate gives \(|f'|\le M/\delta\). Integrate on segments joining points in \(K\) less than \(\delta\) apart to obtain equicontinuity. Since values are bounded, Arzelà–Ascoli gives a uniformly convergent subsequence on \(K\).

Apply this successively on the increasing compact sets \(K_m=\{z\in U: |z|\le m,\ \operatorname{dist}(z,\mathbb C\setminus U)\ge1/m\}\), taking the distance as infinite for \(U=\mathbb C\). Each compact subset is contained in one of these sets. The diagonal subsequence converges uniformly on each of them and hence locally uniformly. Chapter 7 makes its limit holomorphic.
\end{proof}

### Derivative bounds

\begin{lemma}\label{lemma-derivative-bounds}
If \(f\) is holomorphic and \(|f|\le M\) on \(D(a,R)\), then \(|f'|\le M/((1-\theta)R)\) on \(|z-a|\le\theta R\) for every \(0<\theta<1\).
\end{lemma}

\begin{proof}\label{proof-of-lemma-derivative-bounds}
For \(|z-a|\le\theta R\) the circle centered at \(z\) with radius \(\rho<(1-\theta)R\) is contained in the given disc. The derivative form of Cauchy's estimate gives \(|f'(z)|\le M/\rho\). Let \(\rho\) increase to \((1-\theta)R\). This gives the stated bound independent of \(z\) and shows why the constant grows near the boundary.
\end{proof}

### Vitali theorem

\begin{theorem}\label{theorem-vitali-theorem}
If a locally uniformly bounded sequence of holomorphic functions on a connected domain converges pointwise on a set with an accumulation point in that domain, then it converges locally uniformly to a holomorphic function. Normality supplies subsequential limits, and identity forces all limits to agree.
\end{theorem}

\begin{proof}\label{proof-of-theorem-vitali-theorem}
Montel gives a locally uniformly convergent subsequence with holomorphic limit \(f\). Every further subsequential limit agrees with the prescribed pointwise limit on the given set. The identity theorem on the connected domain therefore makes any two limits equal. If the original sequence failed to converge locally uniformly to \(f\), some compact \(K\), number \(\epsilon>0\) and subsequence would satisfy \(\sup_K|f_{n_j}-f|\ge\epsilon\) for all \(j\). Montel applied to this subsequence gives a further subsequence converging uniformly on \(K\) to \(f\), a contradiction.
\end{proof}

### Extremal maps in Riemann mapping

\begin{example}\label{example-extremal-maps-in-riemann-mapping}
The extremal proof of the Riemann mapping theorem uses Montel's theorem to extract a holomorphic limit from a maximizing sequence of normalized maps.
\end{example}

### Compactness philosophy

\begin{remark}\label{remark-compactness-philosophy}
Normal families are compactness for holomorphic functions. Cauchy estimates turn boundedness into enough regularity for subsequential limits.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Normality and compact-open convergence

\begin{definition}\label{definition-normality-and-compact-open-convergence}
A family
\(\mathcal F\subset\mathcal O(\Omega)\) is normal if every sequence in
\(\mathcal F\) has a subsequence converging locally uniformly either to a
holomorphic function or, in the spherical formulation for meromorphic
functions, to \(\infty\).
\end{definition}

### Montel's theorem

\begin{theorem}[Montel]\label{theorem-montel}
A locally uniformly
bounded family of holomorphic functions on a domain is normal.
\end{theorem}

\begin{proof}\label{proof-1}
On every compact
\(K\Subset\Omega\), choose a slightly larger compact neighborhood on which
\(|f|\le M\) uniformly. Cauchy's estimate then bounds \(|f'|\) uniformly on
\(K\), making the family equicontinuous. Arzelà--Ascoli gives a uniformly
convergent subsequence on each compact. Exhaust \(\Omega\) by nested compacts
and take a diagonal subsequence. The locally uniform limit is holomorphic by
Weierstrass's theorem.
\end{proof}

### Vitali convergence

\begin{theorem}[Vitali]\label{theorem-vitali}
Let \(f_n\) be a
locally bounded sequence of holomorphic functions. If \(f_n(z)\) converges on a
set with an accumulation point in \(\Omega\), then \(f_n\) converges locally
uniformly on \(\Omega\) to a holomorphic function.
\end{theorem}

\begin{proof}\label{proof-2}
Montel makes every subsequence
have a locally uniformly convergent further subsequence. Any two such limits
agree on the pointwise convergence set and hence everywhere by the identity
theorem. Relative compactness plus uniqueness of every cluster point implies
the full sequence converges.
\end{proof}

### Hurwitz and preservation of injectivity

\begin{proposition}\label{proposition-hurwitz-and-preservation-of-injectivity}
A locally uniform limit of
injective holomorphic functions is either injective or constant.
\end{proposition}

\begin{proof}\label{proof-3}
If the nonconstant limit
\(f\) had \(f(z_1)=f(z_2)\), choose disjoint small discs around the two points.
For nearby \(w\), Rouché or Hurwitz shows \(f_n-w\) has a zero in each disc for
large \(n\), contradicting injectivity.
\end{proof}

### Marty and Zalcman viewpoints

For meromorphic families, local boundedness is replaced by control of the
spherical derivative
\[
f^\#(z)=\frac{|f'(z)|}{1+|f(z)|^2}.
\]
Marty's criterion says local boundedness of \(f^\#\) is equivalent to
normality. Zalcman's lemma says failure of normality produces rescaled maps
converging to a nonconstant entire or meromorphic function. This converts local
compactness failure into a global function, making Picard-type arguments
possible.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On the unit disk \(z^n\) tends to zero uniformly on each compact set because the maximum radius there is some \(r<1\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does convergence hold uniformly on the open disk?

\begin{hint}
Compute the supremum.
\end{hint}

\begin{solution}
For each \(n\), values approach one as \(z\) tends to 1 along the real radius. The supremum norm remains one.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on entire functions, partial fractions, products and normal families.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
