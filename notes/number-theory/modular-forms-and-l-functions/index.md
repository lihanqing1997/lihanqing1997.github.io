---
layout: note-detail
breadcrumb_child_label_en: "20. Modular forms and L-functions"
breadcrumb_child_label_fr: "20. Formes modulaires et fonctions L"
breadcrumb_child_label_zh: "20. 模形式与 L 函数"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/elliptic-curves/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Check compatibility with the central modular transformation.
{: .note-learning-goal}

Modular forms are holomorphic functions constrained by a large symmetry
group. Their Fourier coefficients encode arithmetic, and Mellin transforms
turn them into \(L\)-functions with analytic continuation and functional
equations.

### The modular action

The group \(\operatorname{SL}_2(\mathbb Z)\) acts on the upper half-plane
\(\mathbb H\) by
\[
\gamma z=\frac{az+b}{cz+d},\qquad
\gamma=\begin{pmatrix}a&b\\c&d\end{pmatrix}.
\]

\begin{definition}\label{definition-the-modular-action}
A modular form of weight
\(k\) for \(\operatorname{SL}_2(\mathbb Z)\) is a holomorphic
\(f:\mathbb H\to\mathbb C\) satisfying
\[
f(\gamma z)=(cz+d)^kf(z)
\]
and holomorphic at the cusp. Since \(f(z+1)=f(z)\), it has a Fourier expansion
\[
f(z)=\sum_{n=0}^{\infty}a_nq^n,\qquad q=e^{2\pi iz}.
\]
It is a cusp form if \(a_0=0\).
\end{definition}

### Eisenstein series and the discriminant

\begin{theorem}\label{theorem-eisenstein-series-and-the-discriminant}
For even \(k\ge4\),
\[
G_k(z)=\sum_{(m,n)\ne(0,0)}(mz+n)^{-k}
\]
converges absolutely and is a modular form of weight \(k\).
\end{theorem}

\begin{proof}\label{proof-1}
Absolute convergence is locally
uniform for \(k>2\). Reindexing the lattice sum by the bijection
\((m,n)\mapsto(ma+nc,mb+nd)\) gives
\[
G_k(\gamma z)=(cz+d)^kG_k(z).
\]
Uniform convergence permits termwise holomorphy, and its Fourier expansion
shows regularity at the cusp.
\end{proof}

The normalized Eisenstein series satisfy
\[
E_4=1+240\sum_{n\ge1}\sigma_3(n)q^n,\qquad
E_6=1-504\sum_{n\ge1}\sigma_5(n)q^n.
\]
The discriminant cusp form
\[
\Delta(z)=q\prod_{n\ge1}(1-q^n)^{24}
=\frac{E_4^3-E_6^2}{1728}
\]
has weight \(12\).

### Hecke operators and Euler products

\begin{theorem}\label{theorem-hecke-operators-and-euler-products}
If a normalized cusp form
\(f=\sum_{n\ge1}a_nq^n\) of weight \(k\) for the full modular group is a simultaneous Hecke eigenform,
then
\[
a_{mn}=a_ma_n\quad(\gcd(m,n)=1),\qquad
a_{p^{r+1}}=a_pa_{p^r}-p^{k-1}a_{p^{r-1}}.
\]
Consequently
\[
L(f,s)=\sum_{n\ge1}\frac{a_n}{n^s}
=\prod_p(1-a_pp^{-s}+p^{k-1-2s})^{-1}.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-hecke-operators-and-euler-products}
Use the usual full-level normalization \((T_m f)(z)=m^{k-1}\sum_{ad=m}d^{-k}\sum_{b=0}^{d-1}f((az+b)/d)\). Summing the roots of unity kills frequencies not divisible by \(d\), leaving coefficient \(\sum_{r\mid(m,n)}r^{k-1}a_{mn/r^2}\) at \(q^n\). At \(n=1\) this identifies the eigenvalue as \(a_m\) because \(a_1=1\). For coprime indices only the term \(r=1\) remains. Taking \(m=p,n=p^j\) gives the two-term recurrence for \(j\ge1\). Multiplying the local generating series by \(1-a_pt+p^{k-1}t^2\) cancels all positive coefficients. Substitute \(t=p^{-s}\) and use multiplicativity in the region of absolute convergence.
\end{proof}

The Hecke algebra turns geometric symmetries of modular curves into
multiplicativity of Fourier coefficients.

### Mellin transform and functional equation

\begin{theorem}\label{theorem-mellin-transform-and-functional-equation}
For a cusp form \(f\) of
weight \(k\),
\[
\Lambda(f,s)=(2\pi)^{-s}\Gamma(s)L(f,s)
=\int_0^\infty f(iy)y^{s-1}\,\mathrm{d}y
\]
extends to an entire function and satisfies
\[
\Lambda(f,s)=i^k\Lambda(f,k-s).
\]
\end{theorem}

\begin{proof}\label{proof-2}
Insert the Fourier expansion
and integrate termwise to obtain the Mellin identity. Split the integral at
\(1\), substitute \(y\mapsto1/y\) in \((0,1)\), and use
\(f(-1/z)=z^kf(z)\). Exponential decay at both ends gives entire
continuation and the functional equation.
\end{proof}

### Arithmetic correspondences

Weight-two cusp forms for congruence subgroups correspond to holomorphic
differentials on modular curves. Newforms with rational coefficients
correspond to isogeny classes of elliptic curves over \(\mathbb Q\), matching
\[
a_p=p+1-\#E(\mathbb F_p).
\]
More broadly, automorphic \(L\)-functions package local representation data
into Euler products. Reciprocity conjectures seek to identify Galois
representations and automorphic representations through equality of these
local factors.

### Critical values

Special values of \(L\)-functions often encode algebraic invariants:
class numbers and regulators for Dedekind zeta functions, generalized
Bernoulli numbers for Dirichlet \(L\)-functions, and ranks or periods for
elliptic curves. This is not incidental; functional equations and
cohomological interpretations make special values a central meeting point of
analysis, geometry, and arithmetic.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For a modular form of integer weight \(k\) on the full modular group, \(-I\) fixes every argument and contributes factor \((-1)^k\). Odd weight forces the form to vanish.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does the same argument exclude weight six?

\begin{hint}
Evaluate the multiplier.
\end{hint}

\begin{solution}
At six it equals one, so the identity imposes no additional restriction. This argument alone does not establish existence.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Serre, *A Course in Arithmetic*, Chapter VII on modular forms.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
