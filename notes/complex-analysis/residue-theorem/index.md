---
layout: note-detail
breadcrumb_child_label_en: "12. Residue theorem"
breadcrumb_child_label_fr: "12. Théorème des résidus"
breadcrumb_child_label_zh: "12. 留数定理"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/laurent-series/"
note_next_url: "/notes/complex-analysis/argument-principle-and-rouche-theorem/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Compute residues with several poles.
{: .note-learning-goal}

### Residue theorem

\begin{theorem}\label{theorem-residue-theorem}
Let \(f\) be holomorphic on \(U\) except for finitely many isolated singularities \(a_1,\dots,a_N\), and let \(\gamma\) be a closed piecewise smooth contour in \(U\) avoiding them with \(n(\gamma,w)=0\) for every \(w\notin U\). Then \[ \int_\gamma f(z)\,\mathrm{d}z=2\pi i\sum_{j=1}^N n(\gamma,a_j)\operatorname{Res}(f,a_j), \] where \(n(\gamma,a_j)\) is the winding number.
\end{theorem}

\begin{proof}\label{proof-of-theorem-residue-theorem}
At each singularity let \(P_j\) be the entire negative-power part of the Laurent series there. It may have infinitely many terms. As a power series in \(1/(z-a_j)\) it has infinite radius, because the punctured neighborhood permits arbitrarily small positive radii about \(a_j\). Thus \(P_j\) is holomorphic away from \(a_j\) and converges uniformly on the trace of \(\gamma\).

The difference \(f-\sum_jP_j\) extends through every \(a_j\) by its remaining regular series and the holomorphy of the other principal parts. Its integral vanishes by the homology form of Cauchy's theorem in Chapter 4. Integrate each \(P_j\) termwise. For \(k\ge2\) the function \((z-a_j)^{-k}\) has the single-valued primitive \((z-a_j)^{1-k}/(1-k)\) off \(a_j\). Only the \(k=1\) term remains. Its integral is its coefficient times \(2\pi i\,n(\gamma,a_j)\) by the definition of winding number. Adding these terms gives the formula.

Without the index condition, \(f(z)=1/z\) on \(U=\mathbb C\setminus\{0\}\) has no singularities in \(U\) but has integral \(2\pi i\) on the positively oriented unit circle.
\end{proof}

### Simple pole residue

\begin{proposition}\label{proposition-simple-pole-residue}
Let \(g,h\) be holomorphic near \(a\), with \(h(a)=0\) and \(h'(a)\ne0\). Then \(\operatorname{Res}(g/h,a)=g(a)/h'(a)\). There is a simple pole if \(g(a)\ne0\) and a removable singularity if \(g(a)=0\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-simple-pole-residue}
Taylor expansion gives \(h(z)=(z-a)H(z)\) with \(H(a)=h'(a)\ne0\). The quotient \(g/H\) is holomorphic near \(a\). Its constant Taylor coefficient is \(g(a)/h'(a)\), which becomes the coefficient of \((z-a)^{-1}\) after division by \(z-a\). This gives a pole exactly when that coefficient is nonzero. Otherwise the Taylor series has a factor \(z-a\), cancelling the denominator.
\end{proof}

### Higher-order pole formula

\begin{proposition}\label{proposition-higher-order-pole-formula}
If \(f\) has a pole of order \(m\) at \(a\), then \[ \operatorname{Res}(f,a)=\frac{1}{(m-1)!}\left[\frac{\mathrm{d}^{m-1}}{\mathrm{d}z^{m-1}}(z-a)^m f(z)\right]_{z=a}. \]
\end{proposition}

<span id="proof-by-puncturing"></span>

\begin{proof}\label{proof-1}
Set \(H(z)=(z-a)^m f(z)\) and use its holomorphic extension at \(a\). The Taylor term \(H^{(k)}(a)(z-a)^k/k!\) becomes a Laurent term of degree \(k-m\) after division by \((z-a)^m\). Exactly one term has degree \(-1\), namely \(k=m-1\). Its coefficient is the claimed residue. For \(m=1\) this is just \(H(a)\).
\end{proof}

### Residue at infinity

\begin{definition}\label{definition-residue-at-infinity}
For a meromorphic function near infinity, define \(\operatorname{Res}(f,\infty)=-\operatorname{Res}(z^{-2}f(1/z),0)\). On the Riemann sphere, the sum of all residues, including infinity, is zero.
\end{definition}

### Computational principle

\begin{remark}\label{remark-computational-principle}
Residues convert global contour integrals into local coefficient computations. The art is choosing a contour whose extra pieces vanish or combine into the desired integral.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Residues as local contour invariants

\begin{definition}\label{definition-residues-as-local-contour-invariants}
For an isolated singularity
\(a\), the residue is the Laurent coefficient
\[
\operatorname{Res}(f,a)=c_{-1}
=\frac1{2\pi i}\int_{|z-a|=\rho}f(z)\,\mathrm{d}z.
\]
\end{definition}

\begin{theorem}[residue theorem]\label{theorem-residue-theorem-2}
Let
\(\Gamma\) be a cycle null-homologous in \(\Omega\), and let \(f\) be
meromorphic on \(\Omega\) with finitely many poles \(a_j\) off \(\Gamma\). Then
\[
\int_\Gamma f(z)\,\mathrm{d}z
=2\pi i\sum_j
\operatorname{Ind}(\Gamma,a_j)\operatorname{Res}(f,a_j).
\]
\end{theorem}

\begin{proof}\label{proof-2}
For each pole let \(P_j(z)=\sum_{k=1}^{m_j}c_{j,-k}(z-a_j)^{-k}\) be its full principal part. Then \(g=f-\sum_j P_j\) extends holomorphically at every pole, so its integral vanishes by the null-homology assumption. Subtracting just the residue terms would leave higher poles in \(g\). Each summand of \(P_j\) of degree below \(-1\) has a single-valued primitive off \(a_j\) and contributes zero. The remaining terms have coefficients \(c_{j,-1}=\operatorname{Res}(f,a_j)\) and satisfy
\(\int_\Gamma(z-a_j)^{-1}\mathrm{d}z
=2\pi i\,\operatorname{Ind}(\Gamma,a_j)\).
\end{proof}

### Computing residues

- At a simple pole of \(g/h\), with \(h(a)=0\), \(h'(a)\ne0\), \[ \operatorname{Res}\left(\frac gh,a\right)=\frac{g(a)}{h'(a)}. \]
- At a pole of order \(m\), \[ \operatorname{Res}(f,a) =\frac1{(m-1)!} \left. \frac{\mathrm{d}^{m-1}}{\mathrm{d}z^{m-1}} \{(z-a)^mf(z)\}\right|_{z=a}. \]
- If \(f=g'/g\), the residue at a zero or pole of \(g\) is its signed order.

### The reciprocal coordinate and the sign at infinity {#residue-at-infinity-1}

\begin{proposition}\label{proposition-residue-at-infinity}
For a meromorphic function
on the Riemann sphere,
\[
\operatorname{Res}(f,\infty)
=-\operatorname{Res}_{w=0}\frac{f(1/w)}{w^2},
\]
and
\[
\sum_{a\in\mathbb C}\operatorname{Res}(f,a)
+\operatorname{Res}(f,\infty)=0.
\]
\end{proposition}

\begin{proof}\label{proof-3}
Substitute \(z=1/w\) in a
large positively oriented circle; orientation reverses and
\(\mathrm{d}z=-w^{-2}\mathrm{d}w\). The residue theorem on the sphere, whose
compact surface has no boundary, gives the sum-zero identity.
\end{proof}

For a rational function, the residue at infinity is often the fastest way
to obtain the sum of all finite residues.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(1/(z^2-1)\) the residues at 1 and \(-1\) are \(1/2\) and \(-1/2\). Their sum gives zero integral around both poles.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace the numerator by \(z\) and integrate positively around both poles once.

\begin{hint}
Evaluate the numerator at each pole.
\end{hint}

\begin{solution}
Both residues become \(1/2\), giving total one and integral \(2\pi i\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on local analytic behavior, residues and series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
