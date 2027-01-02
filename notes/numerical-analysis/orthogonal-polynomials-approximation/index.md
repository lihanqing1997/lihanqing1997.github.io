---
layout: note-detail
breadcrumb_child_label_en: "7. Orthogonal polynomials and approximation"
breadcrumb_child_label_fr: "7. Polynômes orthogonaux et approximation"
breadcrumb_child_label_zh: "7. 正交多项式与逼近"
note_back_url: "/notes/numerical-analysis/"
note_prev_url: "/notes/numerical-analysis/polynomial-interpolation/"
note_next_url: "/notes/numerical-analysis/splines-piecewise-approximation/"
note_kind: chapter
note_chapter: 7
---
{% capture lesson %}

**Learning goal.** Compare polynomial norms.
{: .note-learning-goal}

Approximation theory asks for the best finite representation of a function under a chosen norm or inner product. Orthogonality turns this into geometry.

### Best approximation

\begin{definition}\label{definition-best-approximation}
For a normed space \(X\) and finite-dimensional subspace \(V_n\), a best approximation to \(f\) is an element \(v_n\in V_n\) minimizing \(\|f-v\|\) over \(v\in V_n\). The answer depends strongly on the norm.
\end{definition}

### Projection theorem

\begin{theorem}\label{theorem-projection-theorem}
In a Hilbert space, the best approximation from a closed subspace \(V\) is the orthogonal projection \(P_Vf\), characterized by \(\langle f-P_Vf,v\rangle=0\) for every \(v\in V\). This is the prototype of Galerkin methods.
\end{theorem}

\begin{proof}\label{proof-of-theorem-projection-theorem}
Let \(d\) be the infimum of distances and take a minimizing sequence \(v_j\). The parallelogram identity gives \(\|v_i-v_j\|^2\le2\|f-v_i\|^2+2\|f-v_j\|^2-4d^2\) using the midpoint. Thus it is Cauchy with limit in the closed subspace. The minimizer \(v\) has \(\langle f-v,w\rangle=0\) for every \(w\) by differentiating squared distance along \(w\) and, over complex scalars, \(iw\). Conversely this orthogonality gives \(\|f-u\|^2=\|f-v\|^2+\|u-v\|^2\), proving optimality and uniqueness.
\end{proof}

### Orthogonal polynomial expansion

\begin{proposition}\label{proposition-orthogonal-polynomial-expansion}
If \(\{p_k\}\) is orthogonal for weight \(w\) on \([a,b]\), then the least-squares polynomial approximation is obtained by truncating the series of coefficients \(\langle f,p_k\rangle_w/\langle p_k,p_k\rangle_w\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-orthogonal-polynomial-expansion}
For nonzero orthogonal polynomials of degrees \(0\) through \(n\) the residual is orthogonal to each \(p_j\) exactly when \(\langle f,p_j\rangle-c_j\|p_j\|^2=0\) under the first-slot linear convention. These polynomials span the degree-\(n\) space by their distinct leading degrees. The projection theorem gives the unique minimizing coefficients.
\end{proof}

### Chebyshev approximation

\begin{remark}\label{remark-chebyshev-approximation}
Chebyshev polynomials organize near-minimax approximation on an interval. Their equioscillation behavior explains why they appear in interpolation nodes, spectral methods, and stable polynomial evaluation.
\end{remark}

### Approximation versus computation

\begin{remark}\label{remark-approximation-versus-computation}
A good approximation space is not enough; the basis must also be numerically usable. Orthogonal or nearly orthogonal bases usually behave better than monomial bases because coefficient perturbations are less amplified.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Orthogonal projection

Let \(w(x)>0\) on \([a,b]\) and
\[
\langle f,g\rangle_w=\int_a^bf(x)g(x)w(x)\,\mathrm{d}x.
\]
Gram--Schmidt produces orthogonal polynomials
\(\phi_0,\phi_1,\ldots\), with \(\deg\phi_n=n\).

\begin{theorem}[best \(L_2\) approximation]\label{theorem-best-l-2-approximation}
The polynomial
\[
P_nf=\sum_{k=0}^n
\frac{\langle f,\phi_k\rangle_w}{\|\phi_k\|_w^2}\phi_k
\]
uniquely minimizes \(\|f-p\|_w\) over \(p\in\mathcal P_n\), and
\[
\|f-P_nf\|_w^2
=\|f\|_w^2-
\sum_{k=0}^n
\frac{|\langle f,\phi_k\rangle_w|^2}{\|\phi_k\|_w^2}.
\]
\end{theorem}

\begin{proof}\label{proof-1}
\(f-P_nf\) is orthogonal to
\(\mathcal P_n\). For any \(p\in\mathcal P_n\),
\[
\|f-p\|_w^2
=\|f-P_nf\|_w^2+\|P_nf-p\|_w^2.
\]
This proves minimality, uniqueness, and the coefficient identity.
\end{proof}

### Three-term recurrence

\begin{theorem}\label{theorem-three-term-recurrence}
Monic orthogonal polynomials
satisfy
\[
\phi_{n+1}(x)=(x-\alpha_n)\phi_n(x)-\beta_n\phi_{n-1}(x),
\qquad \beta_n>0.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Expand \(x\phi_n\) in the
orthogonal basis through degree \(n+1\). For \(k\le n-2\),
\(\langle x\phi_n,\phi_k\rangle
=\langle\phi_n,x\phi_k\rangle=0\), since \(x\phi_k\) has degree at most
\(n-1\). Only three coefficients remain. Comparing leading terms and norms
gives the form and \(\beta_n>0\).
\end{proof}

The recurrence gives stable \(O(n)\) evaluation through the Clenshaw
algorithm and converts Gaussian quadrature nodes into eigenvalues of a
symmetric tridiagonal Jacobi matrix.

### Weighted orthogonality and cosine coefficients {#chebyshev-approximation-1}

For \(w(x)=(1-x^2)^{-1/2}\), the orthogonal polynomials are
\(T_k(x)=\cos(k\arccos x)\). If \(f\) extends analytically to the Bernstein
ellipse \(E_\rho\), \(\rho>1\), and \(|f|\le M\) there, then Chebyshev
coefficients satisfy
\[
|a_k|\le2M\rho^{-k},
\]
so truncation converges geometrically. Finite smoothness instead yields
algebraic coefficient decay determined by derivatives.

### Uniform best approximation

The minimax polynomial in sup norm is characterized by the alternation
theorem: \(p^*\in\mathcal P_n\) is best if and only if
\(f-p^*\) attains alternating extrema of equal magnitude at least
\(n+2\) ordered points. The Remez algorithm exploits this characterization.
Orthogonal projection and minimax approximation solve different normed
problems.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \([-1,1]\) the monic polynomial \(x^2-1/2\) takes alternating values \(1/2,-1/2,1/2\) at \(-1,0,1\), giving norm \(1/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Minimize the norm of \(x^2-c\).

\begin{hint}
Balance the extremes.
\end{hint}

\begin{solution}
The norm is \(\max(|c|,|1-c|)\). It is at least half the distance between zero and one. Equality holds at \(c=1/2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Trefethen, *Approximation Theory and Approximation Practice*, Chapters 3–5 on Chebyshev series and interpolation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
