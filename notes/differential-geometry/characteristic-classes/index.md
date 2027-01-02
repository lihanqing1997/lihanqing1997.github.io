---
layout: note-detail
breadcrumb_child_label_en: "18. Characteristic classes"
breadcrumb_child_label_fr: "18. Classes caractéristiques"
breadcrumb_child_label_zh: "18. 示性类"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/principal-bundles-and-connections/"
note_next_url: "/notes/differential-geometry/symplectic-manifolds/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Test a characteristic number by integration.
{: .note-learning-goal}

Characteristic classes attach cohomology classes to vector or principal
bundles. They detect global twisting that no single local trivialization can
see and obstruct the existence of everywhere independent sections.

### Naturality and classification

A characteristic class \(c\) assigns \(c(E)\in H^\bullet(M)\) to each
bundle \(E\to M\) so that
\[
c(f^*E)=f^*c(E).
\]
Universal bundles over classifying spaces show that such classes arise by
pulling back universal cohomology classes.

### Chern-Weil construction

\begin{theorem}[Chern-Weil]\label{theorem-chern-weil}
Let \(P\to M\)
be a principal \(G\)-bundle, \(\Omega\) the curvature of a connection, and
\(P_k:\mathfrak g^k\to\mathbb R\) an \(\operatorname{Ad}\)-invariant
symmetric polynomial. Then the \(2k\)-form
\[
P_k(\Omega,\ldots,\Omega)
\]
is closed, and its de Rham cohomology class is independent of the connection.
\end{theorem}

\begin{proof}\label{proof-1}
Invariance of \(P_k\) and the
Bianchi identity imply
\[
\mathrm{d}\,P_k(\Omega^k)
=kP_k(\mathrm{d}^\omega\Omega,\Omega^{k-1})=0.
\]
For a path of connections \(\omega_t\), differentiate
\(P_k(\Omega_t^k)\). The variation formula
\(\dot\Omega_t=\mathrm{d}^{\omega_t}\dot\omega_t\), invariance, and Bianchi
show that the derivative is exact:
\[
\frac{\mathrm{d}}{\mathrm{d}t}P_k(\Omega_t^k)
=k\,\mathrm{d}\,P_k(\dot\omega_t,\Omega_t^{k-1}).
\]
Integrating in \(t\) proves connection independence.
\end{proof}

### Chern, Pontryagin, and Euler classes

For a complex rank-\(r\) bundle with curvature \(F\), total Chern class is
represented by
\[
c(E)=\det\!\left(I+\frac{i}{2\pi}F\right)
=1+c_1(E)+\cdots+c_r(E).
\]
For a real bundle, Pontryagin classes can be obtained from the complexification:
\[
p_k(E)=(-1)^kc_{2k}(E\otimes\mathbb C).
\]
For an oriented real rank-\(2m\) bundle, the Pfaffian represents the Euler
class:
\[
e(E)=\operatorname{Pf}\!\left(\frac{F}{2\pi}\right).
\]

\begin{example}[line bundles]\label{example-line-bundles}
A complex line
bundle has only \(c_1\). It is topologically trivial only if its first Chern
class vanishes under suitable hypotheses. For the Hopf bundle over \(S^2\),
\[
\int_{S^2}c_1=1,
\]
so no global nowhere-zero section can exist.
\end{example}

### Euler class and zeros of vector fields

\begin{theorem}[External result. Poincaré-Hopf]\label{theorem-poincare-hopf}
If \(M\) is
a compact oriented manifold without boundary and \(X\) is a smooth vector field with isolated zeros, then
\[
\sum_{p:X(p)=0}\operatorname{ind}_p(X)
=\langle e(TM),[M]\rangle
=\chi(M).
\]
\end{theorem}

**Imported result.** The index sum equal to \(\chi(M)\) is the closed-manifold case of the [Poincaré–Hopf theorem](https://encyclopediaofmath.org/wiki/Poincar%C3%A9-Hopf_theorem). Compactness makes the closed discrete zero set finite and there is no boundary term. To identify the middle expression, pull the oriented Thom class of \(TM\) back by the section \(X\). Scaling that section to zero shows its absolute class is \(e(TM)\). Away from the zeros the relative class vanishes. Excision reduces evaluation on the fundamental class to disjoint small oriented balls around the zeros. In each trivialization the local evaluation is the degree of \(X/\|X\|\) on the boundary sphere, precisely the index. Summing the local degrees gives the first equality.

Thus the impossibility of combing a sphere is cohomological:
\(\chi(S^{2m})=2\), so every vector field has a zero. On odd-dimensional
closed orientable manifolds, \(\chi=0\), consistent with the existence of a
nowhere-zero field.

### Gauss-Bonnet

\begin{theorem}[Gauss-Bonnet for surfaces]\label{theorem-gauss-bonnet-for-surfaces}
For a compact oriented Riemannian surface without boundary,
\[
\frac1{2\pi}\int_MK\,\mathrm{d}A=\chi(M).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-gauss-bonnet-for-surfaces}
Take a vector field with isolated zeros on the closed oriented surface, for instance the gradient of a Morse function. On the complement use its unit direction as the first vector of an oriented orthonormal frame and let \(\alpha=\langle\nabla e_1,e_2\rangle\). Then \(\nabla e_2=-\alpha e_1\) by compatibility. Substitution into the curvature commutator gives \(d\alpha=-K\,dA\) with \(K=\langle R(e_1,e_2)e_2,e_1\rangle\).

Remove disjoint small coordinate disks around the zeros. In a smooth local oriented frame across each disk the form \(\alpha\) is the smooth connection form plus the angle differential of the unit direction. On the positively oriented small circle the first integral tends to zero by boundedness and shrinking length, and the second integral is \(2\pi\) times the index by the winding number definition. The boundary of the punctured surface has the opposite orientation. Stokes therefore gives \(-\int_M K\,dA=-2\pi\sum_p\operatorname{ind}_p X\) in the limit. Apply the preceding Poincaré–Hopf theorem. If there are no zeros Stokes directly gives zero on both sides.
\end{proof}

The left side is geometric and depends pointwise on the metric; the right
side is purely topological. Chern-Weil theory explains their equality:
\((2\pi)^{-1}K\,\mathrm{d}A\) represents the Euler class of \(TM\).

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On a closed oriented surface a global real potential \(A\) gives \(\int\mathrm dA=0\) by Stokes. Its normalized flux vanishes.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can flux \(2\pi\) arise from a single smooth global potential there?

\begin{hint}
Use the empty boundary.
\end{hint}

\begin{solution}
No. Its boundary integral would have to equal \(2\pi\) and zero simultaneously. Nonzero flux requires different global data.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Milnor and Stasheff, *Characteristic Classes*, §14 on Chern classes.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
