---
layout: note-detail
breadcrumb_child_label_en: "4. Cauchy theorem"
breadcrumb_child_label_fr: "4. Théorème de Cauchy"
breadcrumb_child_label_zh: "4. 柯西定理"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/contour-integrals/"
note_next_url: "/notes/complex-analysis/cauchy-integral-formula/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Check the region needed for Cauchy's theorem.
{: .note-learning-goal}

### Statement on simply connected domains

\begin{theorem}\label{theorem-statement-on-simply-connected-domains}
If \(U\) is simply connected and \(f\) is holomorphic on \(U\), then \(\int_\gamma f(z)\,\mathrm{d}z=0\) for every closed piecewise \(C^1\) contour \(\gamma\) in \(U\). Equivalently, holomorphic functions on simply connected domains have primitives.
\end{theorem}

\begin{proof}\label{proof-of-theorem-statement-on-simply-connected-domains}
Contract the contour to a constant loop in \(U\). The homotopy argument below uses only the triangle theorem and local primitives on discs, so it applies without already assuming this conclusion. The constant loop has zero integral, and Chapter 3 then constructs a primitive from the vanishing periods. In the reverse direction the endpoint formula gives the zero integral.
\end{proof}

### Triangle version

\begin{theorem}\label{theorem-triangle-version}
If \(f\) is holomorphic on a domain containing a triangle and its interior, then the integral of \(f\) around the triangle is zero. The proof subdivides the triangle repeatedly and uses differentiability at the limiting point.
\end{theorem}

\begin{proof}\label{proof-of-theorem-triangle-version}
Subdivide by joining midpoints. Interior edges cancel in opposite orientations, so at least one child has integral of magnitude at least a quarter of its parent's. Keep choosing such children. Their diameters and perimeters halve at each step, and their nested intersection is one point \(w\).

Write \(f(z)=f(w)+f'(w)(z-w)+(z-w)\varepsilon(z)\) with \(\varepsilon(w)=0\) and \(\varepsilon(z)\to0\). The first two terms have polynomial primitives. The remainder on the \(n\)th triangle has integral at most \(4^{-n}DL\sup_{\Delta_n}|\varepsilon|\) in modulus, where \(D,L\) are the original diameter and perimeter. Comparing with the lower bound \(4^{-n}|I|\) gives \(I=0\).
\end{proof}

### Homotopy form

\begin{proposition}\label{proposition-homotopy-form}
If two closed contours are homotopic in \(U\) and \(f\) is holomorphic on \(U\), then their integrals are equal. Cauchy's theorem is therefore a statement about topology as well as analysis.
\end{proposition}

<span id="goursat-proof-idea"></span>

\begin{proof}\label{proof-1}
First work on a disc in \(U\). Integrate from its center to \(z\) along the straight segment. The triangle theorem applied to the center, \(z\) and \(z+h\) gives the increment as the integral along \([z,z+h]\). Dividing by \(h\) gives an average tending to \(f(z)\), so this function is a local primitive.

Let \(H:[0,1]^2\to U\) be the homotopy, with \(H(0,t)=H(1,t)\). Cover its image by discs in \(U\). Compactness of the square gives a Lebesgue number for the inverse images, so a sufficiently fine square grid sends each closed cell into one such disc. On each oriented grid edge use the difference of that disc's primitive at the endpoint images. This makes sense even for a merely continuous homotopy. On a shared edge the two discs overlap in a convex set, and their primitives have constant difference there. Both choices therefore give the same increment for the same orientation.

The four increments around each cell telescope to zero. On summing over cells all interior edges cancel, as do the two vertical sides because the loops close at every time. On the top and bottom sides the increments are the integrals on the corresponding pieces of the original contours by the chain rule. They occur with opposite orientations, proving equality.
\end{proof}

### Holes and obstructions

\begin{example}\label{example-holes-and-obstructions}
The function \(1/z\) is holomorphic on \(\mathbb C\setminus\{0\}\), but \(\int_{|z|=1}z^{-1}\,\mathrm{d}z=2\pi i\). The puncture is a topological obstruction to a global primitive.
\end{example}

### Why it matters

\begin{remark}\label{remark-why-it-matters}
Cauchy's theorem is the engine behind Cauchy's integral formula, analyticity of holomorphic functions, residue calculus, and the deformation of contours.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Goursat's triangle theorem

\begin{theorem}[Goursat]\label{theorem-goursat}
If \(f\) is
holomorphic on an open set containing a closed triangle \(\Delta\), then
\[
\int_{\partial\Delta}f(z)\,\mathrm{d}z=0.
\]
No continuity assumption on \(f'\) is needed.
\end{theorem}

\begin{proof}\label{proof-2}
Subdivide \(\Delta\) into four
similar triangles. Internal edges cancel, so one subtriangle has boundary
integral at least one quarter of the original magnitude. Iterate to obtain
nested triangles \(\Delta_n\) with diameters \(2^{-n}\operatorname{diam}\Delta\)
and
\[
\left|\int_{\partial\Delta_n}f\right|
\ge4^{-n}\left|\int_{\partial\Delta}f\right|.
\]
Their intersection is a point \(z_*\). Complex differentiability gives
\[
f(z)=f(z_*)+f'(z_*)(z-z_*)+\varepsilon(z)(z-z_*),
\qquad\varepsilon(z)\to0.
\]
The constant and linear terms have zero integral around a triangle. Hence
\[
\left|\int_{\partial\Delta_n}f\right|
\le \sup_{\Delta_n}|\varepsilon|\,
\operatorname{diam}(\Delta_n)L(\partial\Delta_n)
=o(4^{-n}).
\]
Comparison with the lower bound forces the original integral to vanish.
\end{proof}

### Simply connected domains

\begin{theorem}[Cauchy]\label{theorem-cauchy}
If \(\Omega\) is
simply connected and \(f\) is holomorphic on \(\Omega\), then every closed
piecewise \(C^1\) contour \(\gamma\subset\Omega\) satisfies
\[
\int_\gamma f(z)\,\mathrm{d}z=0.
\]
Equivalently, every holomorphic function on \(\Omega\) has a primitive.
\end{theorem}

\begin{proof}\label{proof-of-theorem-cauchy}
Let \(H\) be a contraction of the closed path. The grid proof of homotopy invariance above shows its integral equals that of the constant loop. With zero periods established, fix \(w\in\Omega\) and integrate from \(w\) to \(z\) along any polygonal path. The integral is path independent since differences are periods. Appending a short straight segment gives the difference quotient \(\int_0^1 f(z+th)\,\mathrm dt\to f(z)\), hence a primitive. A primitive gives zero periods by telescoping endpoint differences.
\end{proof}

The grid argument avoids imposing differentiability on a contraction. Only its initial and final contours need to be piecewise smooth.

### Homology form

The sharp planar statement is homological: if a cycle \(\Gamma\) in
\(\Omega\) has
\[
\operatorname{Ind}(\Gamma,a)=0
\quad\text{for every }a\notin\Omega,
\]
then \(\int_\Gamma f\,\mathrm{d}z=0\) for every holomorphic \(f\) on \(\Omega\).
This allows multiply connected domains as long as the cycle winds zero times
around every hole.

\begin{proof}[Homology form using later results.]\label{proof-of-theorem-cauchy-2}
Here is a verification using the circle formula in Chapter 5 and Liouville's theorem in Chapter 22. Both follow from the disc case independently of this homology statement. For \(z\in\Omega\) define
\[
G(z)=\frac{1}{2\pi i}\int_\Gamma
\frac{f(w)-f(z)}{w-z}\,\mathrm dw
\]
with the diagonal value \(f'(z)\). This is holomorphic even on the trace. Indeed near \(w=z\) the quotient equals \(\int_0^1 f'(z+t(w-z))\,\mathrm dt\) in a small disc. Its \(z\) derivative is bounded there by a bound for \(f''\) on a slightly larger closed disc. Away from the diagonal the denominator stays separated from zero locally. These estimates on the compact trace justify differentiation under the integral.

Off the trace the index is continuous and integer valued, since the total change of a continuous argument along each closed curve is a multiple of \(2\pi\). Thus the region of index zero is open. There set \(G(z)=(2\pi i)^{-1}\int_\Gamma f(w)/(w-z)\,\mathrm dw\). The two definitions agree on their overlap since their difference is \(f(z)\) times the index.

Their domains cover the plane by hypothesis. The second formula applies for large \(|z|\), where the kernel tends uniformly to zero. Liouville therefore gives \(G=0\). Multiply the second formula by \(z\) and let \(|z|\to\infty\). Since \(z/(w-z)\to-1\) uniformly on the trace, the result is \(\int_\Gamma f(w)\,\mathrm dw=0\).
\end{proof}

\begin{example}[the puncture obstruction]\label{example-the-puncture-obstruction}
On
\(\mathbb C\setminus\{0\}\), \(f(z)=1/z\) is holomorphic, but
\[
\int_{|z|=1}\frac{\mathrm{d}z}{z}=2\pi i.
\]
The circle is not null-homologous in the punctured plane, and \(1/z\) has no
global primitive there. On a slit plane, a branch of \(\log z\) supplies such a
primitive.
\end{example}

### Deformation invariance

If closed contours \(\gamma_0,\gamma_1\) are homotopic through contours in
\(\Omega\) and \(f\) is holomorphic, then
\[
\int_{\gamma_0}f\,\mathrm{d}z
=\int_{\gamma_1}f\,\mathrm{d}z.
\]
This makes contour deformation rigorous: a contour may move only through a
region of holomorphy, and crossing a singularity changes the integral by its
residue contribution.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Integrating \(1/(z-2)\) on the unit circle gives zero because the pole lies outside the closed disk.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What changes on the circle centered at 2 of radius one, oriented positively?

\begin{hint}
Translate the variable.
\end{hint}

\begin{solution}
The integral becomes that of \(1/w\) around zero, equal to \(2\pi i\). The enclosed pole prevents the zero conclusion.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapter 4 on complex integration and the Cauchy formula.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
