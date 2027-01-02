---
layout: note-detail
breadcrumb_child_label_en: "15. Units and Dirichlet unit theorem"
breadcrumb_child_label_fr: "15. Unités et théorème des unités de Dirichlet"
breadcrumb_child_label_zh: "15. 单位与狄利克雷单位定理"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/class-group-and-failure-of-unique-factorization/"
note_next_url: "/notes/number-theory/valuations-and-p-adic-numbers/"
note_kind: chapter
note_chapter: 15
---
{% capture lesson %}

**Learning goal.** Find a unit by its norm.
{: .note-learning-goal}

Units are algebraic integers whose multiplicative inverse is also
integral. In number fields they form a finitely generated abelian group whose
rank is determined solely by the real and complex embeddings.

### Norm criterion

\begin{proposition}\label{proposition-norm-criterion}
For
\(u\in\mathcal O_K\),
\[
u\in\mathcal O_K^\times
\quad\Longleftrightarrow\quad
N_{K/\mathbb Q}(u)=\pm1.
\]
\end{proposition}

\begin{proof}
If \(uv=1\) with
\(v\in\mathcal O_K\), multiplicativity gives
\(N(u)N(v)=1\), and both norms are integers. Conversely, the characteristic
polynomial of multiplication by \(u\) has constant term
\(\pm N(u)=\pm1\); rearranging its monic equation expresses \(u^{-1}\) as an
integer polynomial in \(u\), hence as an algebraic integer.
\end{proof}

### The logarithmic embedding

Let \(K\) have \(r_1\) real embeddings and \(r_2\) pairs of complex
embeddings. Define
\[
L:K^\times\to\mathbb R^{r_1+r_2},\qquad
L(\alpha)=
\bigl(\log|\sigma_1\alpha|,\ldots,
\log|\sigma_{r_1}\alpha|,
2\log|\tau_1\alpha|,\ldots,2\log|\tau_{r_2}\alpha|\bigr).
\]
For a unit \(u\), the product formula gives
\[
\sum_iL_i(u)=\log|N(u)|=0.
\]
Thus units map into the hyperplane
\[
H=\{x:\sum_ix_i=0\}.
\]

\begin{theorem}[Dirichlet unit theorem]\label{theorem-dirichlet-unit-theorem}
\[
\mathcal O_K^\times\cong
\mu(K)\times\mathbb Z^{r_1+r_2-1},
\]
where \(\mu(K)\) is the finite cyclic group of roots of unity in \(K\).
Equivalently, \(L(\mathcal O_K^\times)\) is a full lattice in \(H\).
\end{theorem}

\begin{proof}
The images of algebraic integers under the real and complex embeddings form a lattice of full real dimension \(d=r_1+2r_2\) by the integral basis and its nonzero discriminant. A bounded set of log coordinates therefore contains only finitely many images of units, since it bounds all conjugate magnitudes. This proves discreteness and finiteness of the kernel. A finite subgroup of a field's multiplicative group is cyclic by the root count for \(t^m-1\) applied to its exponent. A unit is in the kernel exactly when it is a root of unity, since all kernel elements have finite order and roots of unity have conjugates of modulus one.

For \(h\in H\) bound each real coordinate by \(Ce^{h_i}\) in absolute value and each complex coordinate by \(Ce^{h_i/2}\) in modulus. This symmetric convex box has volume \((2C)^{r_1}(\pi C^2)^{r_2}\) independent of \(h\). Choose \(C>1\) making it larger than \(2^d\) times lattice covolume. Translating pieces of the half-sized box into one fundamental cell forces an overlap. Subtracting the two points gives a nonzero integer \(\alpha\) in the original box. Thus \(L_i(\alpha)-h_i\le 2\log C\) and the sum of the differences is \(\log|N(\alpha)|\ge0\), giving a uniform lower bound for each as well.

All such principal ideals have norm at most \(C^d\). Only finitely many ideals have bounded index, since an additive subgroup of index \(m\) contains \(m\mathcal O_K\) and the quotient is finite. Fix one generator for each of the principal ideals on this list. Dividing \(\alpha\) by the matching generator gives a unit whose log vector is at a uniformly bounded distance from \(h\). A proper subspace of \(H\) could not stay this close to every point.

Choose a spanning independent set of log vectors. Its integer span has a compact fundamental parallelepiped containing only finitely many other image points by discreteness. Hence the log image is a finite-index enlargement of this lattice, freely generated in rank \(\dim H\). Lift a free basis to units. Their products split the map to the log lattice, leaving exactly the finite kernel.
\end{proof}

### Real quadratic fields and Pell equations

\begin{example}\label{example-real-quadratic-fields-and-pell-equations}
In
\(\mathbb Q(\sqrt d)\), \(d>0\) squarefree, the unit rank is one. A
fundamental unit \(\varepsilon>1\) generates all units up to sign:
\[
\mathcal O_K^\times=\{\pm\varepsilon^n:n\in\mathbb Z\}.
\]
For \(\mathbb Z[\sqrt d]\), units of norm \(1\) correspond to solutions of
\[
x^2-dy^2=1.
\]
Continued fractions of \(\sqrt d\) construct the fundamental solution.
\end{example}

### The regulator

Choose fundamental units
\(\varepsilon_1,\ldots,\varepsilon_r\), where
\(r=r_1+r_2-1\). The covolume of their logarithmic lattice is the regulator
\(R_K\). Together with the class number, roots of unity, and discriminant, it
appears in the residue formula
\[
\operatorname*{Res}_{s=1}\zeta_K(s)
=\frac{2^{r_1}(2\pi)^{r_2}h_KR_K}
{|\mu(K)|\sqrt{|d_K|}}.
\]
This analytic class-number formula unites ideals, units, geometry of numbers,
and the Dedekind zeta function.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In \(\mathbb Z[\sqrt2]\), \(1+\sqrt2\) has norm \(-1\) and inverse \(\sqrt2-1\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Show its positive powers are distinct.

\begin{hint}
Use a real embedding.
\end{hint}

\begin{solution}
In the embedding with positive square root the value exceeds one. The powers strictly increase there and cannot coincide in the ring.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Marcus, *Number Fields*, sections on rings of integers, factorization of ideals, the class group and units.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
