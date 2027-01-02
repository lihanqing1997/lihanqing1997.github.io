---
layout: note-detail
breadcrumb_child_label_en: "19. Elliptic curves"
breadcrumb_child_label_fr: "19. Courbes elliptiques"
breadcrumb_child_label_zh: "19. 椭圆曲线"
note_back_url: "/notes/number-theory/"
note_prev_url: "/notes/number-theory/diophantine-approximation/"
note_next_url: "/notes/number-theory/modular-forms-and-l-functions/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Check smoothness of a real cubic.
{: .note-learning-goal}

An elliptic curve is a nonsingular cubic equipped with a rational base
point. Geometry turns its points into an abelian group, and arithmetic asks
how that group behaves over \(\mathbb Q\), finite fields, and local fields.

### Weierstrass equations and nonsingularity

\begin{definition}\label{definition-weierstrass-equations-and-nonsingularity}
Over a field of
characteristic not \(2,3\), an elliptic curve has a Weierstrass model
\[
E:y^2=x^3+Ax+B,\qquad
\Delta=-16(4A^3+27B^2)\ne0,
\]
together with the point at infinity \(O\).
\end{definition}

The discriminant condition says the cubic and its derivative have no
common root, so the projective curve is nonsingular. Genus one plus the chosen
point characterizes elliptic curves intrinsically.

### The chord-tangent group law

\begin{theorem}\label{theorem-the-chord-tangent-group-law}
The points \(E(K)\) form an
abelian group. If \(P=(x_1,y_1)\), \(Q=(x_2,y_2)\), \(P\ne\pm Q\), then
\[
\lambda=\frac{y_2-y_1}{x_2-x_1},\qquad
x_3=\lambda^2-x_1-x_2,\qquad
y_3=\lambda(x_1-x_3)-y_1
\]
give \(P+Q=(x_3,y_3)\). For doubling with \(y_1\ne0\),
\[
\lambda=\frac{3x_1^2+A}{2y_1}.
\]
\end{theorem}

\begin{proof}[Calculation and the divisor-class identification.]
For finite distinct nonopposite points the line \(y=y_1+\lambda(x-x_1)\) has the displayed slope. Substituting into the cubic gives a monic cubic in \(x\) with quadratic coefficient \(-\lambda^2\). Its roots sum to \(\lambda^2\), so the third root is \(x_3\). Negate the line ordinate there to get \(y_3\). At a repeated point implicit differentiation gives \(2y_1\lambda=3x_1^2+A\). A vertical line instead meets the curve at \(O\) and gives the inverse pair, including doubling when \(y_1=0\).

For associativity use the genus-one divisor-class identification in Silverman, *The Arithmetic of Elliptic Curves*, Chapter III, §3, Proposition 3.4. The external input identifies a point \(P\) on a smooth projective genus-one curve with chosen origin \(O\) with the class of \((P)-(O)\). Work over the algebraic closure. These hypotheses follow from the nonsingular cubic and its rational point at infinity.

The divisor of a nonvertical line function is its three intersections counted with multiplicity minus \(3(O)\), using its order-three pole at infinity. For \(x-x_3\) the divisor is the two inverse points minus \(2(O)\). Subtraction shows the reflected third intersection represents the sum of the first two classes. A vertical line gives inverse classes and \(O\) represents zero. The abelian group laws follow from addition of divisor classes. The formulas preserve \(K\)-rational points, so they form a subgroup.
\end{proof}

A line intersects a cubic in three points counted with multiplicity.
Define \(P+Q\) as the reflection of the third intersection across the
\(x\)-axis. Commutativity is geometric; associativity is most cleanly proved
using divisor classes:
\[
E(K)\cong\operatorname{Pic}^0(E),\qquad
P\mapsto[(P)-(O)].
\]

\begin{example}\label{example-the-chord-tangent-group-law}
On
\(E:y^2=x^3-2\), \(P=(3,5)\). The tangent slope is
\(\lambda=27/10\), so
\[
x(2P)=\frac{129}{100},\qquad
y(2P)=-\frac{383}{1000}.
\]
Rational input produces rational output, but denominators grow rapidly.
\end{example}

### Rational points

\begin{theorem}[External result. Mordell-Weil]\label{theorem-mordell-weil}
\[
E(\mathbb Q)\cong E(\mathbb Q)_{\mathrm{tors}}\oplus\mathbb Z^r
\]
for a finite torsion group and a finite rank \(r\).
\end{theorem}

**Imported result.** Use Silverman, *The Arithmetic of Elliptic Curves*, 2nd ed., Chapter VIII, §§4–6, for the finite generation theorem by descent and heights. The curve here is nonsingular, has the rational point at infinity and is defined over the number field \(\mathbb Q\). The theorem thus makes its rational point group finitely generated. The structure theorem for finitely generated abelian groups splits off a free part of finite rank. The remaining finite cyclic factors consist exactly of torsion points. The splitting need not be canonical.

The proof uses descent. A naive height \(h(x(P))\) measures arithmetic
complexity, while the canonical height satisfies
\[
\widehat h(nP)=n^2\widehat h(P),\qquad
\widehat h(P)=0\Longleftrightarrow P\text{ is torsion}.
\]
Weak Mordell-Weil finiteness of \(E(\mathbb Q)/mE(\mathbb Q)\), together with
height descent, yields finite generation.

### Reduction modulo primes

At a prime \(p\nmid\Delta\), reduction gives an elliptic curve over
\(\mathbb F_p\). Hasse's theorem states
\[
\bigl|\#E(\mathbb F_p)-(p+1)\bigr|\le2\sqrt p.
\]
Writing \(a_p=p+1-\#E(\mathbb F_p)\), the local Euler factor is
\[
1-a_pp^{-s}+p^{1-2s}.
\]

### Local-global principles and descent

A rational point gives points over \(\mathbb R\) and every
\(\mathbb Q_p\), but the converse can fail for genus-one curves. The
Tate-Shafarevich group measures this failure. Selmer groups are finite,
computable approximations that bound the Mordell-Weil rank.

### Modularity

\begin{theorem}[External result. modularity]\label{theorem-modularity}
Every elliptic
curve over \(\mathbb Q\) is modular: its \(L\)-function agrees with the
\(L\)-function of a weight-two newform of matching level.
\end{theorem}

**Imported result.** Use Breuil, Conrad, Diamond and Taylor, [*On the modularity of elliptic curves over \(\mathbb Q\)*, Theorem A](https://math.stanford.edu/~conrad/papers/tswfinal.pdf). The required modularity lifting is external. A rational Weierstrass equation with nonzero discriminant and the specified rational origin defines an elliptic curve over \(\mathbb Q\), so the theorem applies without a semistability restriction. In newform language the level is the conductor. Comparing the Euler factors at a good prime gives \(a_p=p+1-\#E(\mathbb F_p)\) in the notation of the next chapter.

This bridge between algebraic geometry and analysis supplied the route to
Fermat's last theorem and motivates the Birch-Swinnerton-Dyer conjecture,
which predicts
\[
\operatorname{ord}_{s=1}L(E,s)=\operatorname{rank}E(\mathbb Q).
\]

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(y^2=x^3-x\) an affine singularity would require \(y=0\), \(3x^2=1\) and \(x^3=x\). The last two conditions are incompatible.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What changes for \(y^2=x^3\)?

\begin{hint}
Test the origin.
\end{hint}

\begin{solution}
The origin lies on the curve and both derivatives of \(y^2-x^3\) vanish there. This cubic has a singularity.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Silverman and Tate, *Rational Points on Elliptic Curves*, Chapter I on the geometry of plane cubics.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
