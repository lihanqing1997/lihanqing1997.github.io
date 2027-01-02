---
layout: note-detail
breadcrumb_child_label_en: "8. Radon-Nikodym derivatives, densities, and change of measure"
breadcrumb_child_label_fr: "8. Dérivées de Radon-Nikodym, densités et changement de mesure"
breadcrumb_child_label_zh: "8. 拉东-尼科迪姆导数、密度与换测度"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/lp-spaces-inequalities-uniform-integrability/"
note_next_url: "/notes/probability-theory/conditional-probability-regular-conditional-distributions/"
note_kind: chapter
note_chapter: 8
---
{% capture lesson %}

**Learning goal.** Construct a density ratio and check the direction of absolute continuity.
{: .note-learning-goal}

Densities and Radon-Nikodym derivatives are the measure-theoretic language of changing reference measure. They unify likelihood ratios, change of variables, and change of probability.

### Absolute continuity and densities

A density is a derivative of one measure with respect to another.

\begin{definition}\label{definition-absolute-continuity-and-densities}
For measures \(\nu,\mu\) on \((S,\mathcal S)\), write \(\nu\ll\mu\) if \(\mu(A)=0\) implies \(\nu(A)=0\). A Radon-Nikodym derivative \(\mathrm{d}\nu/\mathrm{d}\mu\) is a nonnegative measurable function \(f\) such that \(\nu(A)=\int_A f\,\mathrm{d}\mu\) for every \(A\in\mathcal S\).
\end{definition}

### Radon-Nikodym theorem

The theorem is the rigorous existence result behind densities.

\begin{theorem}\label{theorem-radon-nikodym-theorem}
If \(\nu\ll\mu\) and both measures are \(\sigma\)-finite, then there exists a measurable \(f\ge0\), unique \(\mu\)-a.e., such that \(\nu(A)=\int_A f\,\mathrm{d}\mu\) for all \(A\).
\end{theorem}

\begin{proof}
A complete Hilbert-space proof is given in <a href="{{ '/notes/real-analysis/radon-nikodym-derivatives/' | relative_url }}">Real analysis</a>. In brief, for finite measures set \(\rho=\mu+\nu\). The functional \(g\mapsto\int g\,\mathrm{d}\nu\) is bounded by \(\sqrt{\nu(\Omega)}\|g\|_{L^2(\rho)}\) by Cauchy–Schwarz and \(\nu\le\rho\). Riesz representation gives a function \(h\). Testing indicators gives \(\nu(A)=\int_A h\,\mathrm{d}\rho\). The bounds \(0\le\nu(A)\le\rho(A)\) applied on \(\{h<0\}\) and \(\{h>1\}\) exclude either violation on positive mass. Thus we have \(h\in[0,1]\) with
\[
\nu=h\rho,\qquad \mu=(1-h)\rho.
\]
Absolute continuity forces \(\rho(h=1)=0\), so \(f=h/(1-h)\) satisfies \(\nu=f\mu\). Intersect the two countable finite-mass covers and remove earlier members to obtain disjoint pieces finite for both measures. Define the density piecewise and sum integrals by monotone convergence. On each piece uniqueness follows by integrating over \(\{f>g\}\) and \(\{g>f\}\).
\end{proof}

\begin{proposition}[chain and reciprocal rules]\label{proposition-chain-and-reciprocal-rules}
If \(R\ll Q\ll P\), then
\[
\frac{\mathrm{d}R}{\mathrm{d}P}
=\frac{\mathrm{d}R}{\mathrm{d}Q}\frac{\mathrm{d}Q}{\mathrm{d}P}
\quad P\text{-a.s.}
\]
If \(P\) and \(Q\) are equivalent, then
\[
\frac{\mathrm{d}P}{\mathrm{d}Q}
=\left(\frac{\mathrm{d}Q}{\mathrm{d}P}\right)^{-1}
\quad Q\text{-a.s.}
\]
\end{proposition}

\begin{proof}
Substitute the derivatives into integrals:
\[
R(A)=\int_A\frac{\mathrm{d}R}{\mathrm{d}Q}\,\mathrm{d}Q
=\int_A\frac{\mathrm{d}R}{\mathrm{d}Q}\frac{\mathrm{d}Q}{\mathrm{d}P}\,\mathrm{d}P.
\]
Uniqueness gives the chain rule. Apply it to \(P\ll Q\ll P\) to obtain the reciprocal identity.
\end{proof}

### Change of probability

Likelihood ratios reweight expectations.

\begin{proposition}\label{proposition-change-of-probability}
If \(Q\ll P\) with \(Z=\mathrm{d}Q/\mathrm{d}P\), then for every nonnegative or \(Q\)-integrable \(X\),
\[
\mathbb E_QX=\mathbb E_P[ZX].
\]
\end{proposition}

\begin{proof}
For \(X=1_A\), the identity is \(Q(A)=\int_AZ\,\mathrm{d}P\). Extend to nonnegative simple functions by linearity, to nonnegative measurable functions by monotone convergence, and to integrable functions by decomposing into positive and negative parts.
\end{proof}

\begin{corollary}[Bayes formula between two laws]\label{corollary-bayes-formula-between-two-laws}
If \(P\) and \(Q\) are equivalent and \(Z=\mathrm{d}Q/\mathrm{d}P\), then for a sub-sigma-field \(\mathcal G\) and \(Q\)-integrable \(X\),
\[
\mathbb E_Q[X\mid\mathcal G]
=\frac{\mathbb E_P[ZX\mid\mathcal G]}
{\mathbb E_P[Z\mid\mathcal G]}
\quad Q\text{-a.s.},
\]
with the ratio interpreted on the set where the denominator is positive.
\end{corollary}

\begin{proof}
The right side is \(\mathcal G\)-measurable. For \(G\in\mathcal G\),
\[
\mathbb E_Q\!\left[
\mathbf1_G\frac{\mathbb E_P[ZX\mid\mathcal G]}
{\mathbb E_P[Z\mid\mathcal G]}
\right]
=\mathbb E_P\!\left[
Z\mathbf1_G\frac{\mathbb E_P[ZX\mid\mathcal G]}
{\mathbb E_P[Z\mid\mathcal G]}
\right].
\]
Conditioning the factor \(Z\) on \(\mathcal G\) cancels the denominator, leaving \(\mathbb E_P[\mathbf1_GZX]=\mathbb E_Q[\mathbf1_GX]\). This is the defining identity.
\end{proof}

### Densities under smooth transformations

\begin{theorem}\label{theorem-densities-under-smooth-transformations}
Let \(X\) have density \(p_X\) on an open \(U\subset\mathbb R^d\), and let \(T:U\to V\) be a \(C^1\) diffeomorphism. Then \(Y=T(X)\) has density
\[
p_Y(y)
=p_X(T^{-1}(y))
\left|\det DT^{-1}(y)\right|.
\]
\end{theorem}

\begin{proof}
For bounded measurable \(g\),
\[
\mathbb Eg(Y)
=\int_Ug(T(x))p_X(x)\,\mathrm{d}x.
\]
The multivariable change-of-variables theorem with \(y=T(x)\) turns this into
\[
\int_Vg(y)p_X(T^{-1}(y))
|\det DT^{-1}(y)|\,\mathrm{d}y.
\]
Uniqueness of densities gives the formula.
\end{proof}

\begin{example}[lognormal law]\label{example-lognormal-law}
If \(X\sim N(\mu,\sigma^2)\) and \(Y=e^X\), then \(T^{-1}(y)=\log y\) and \(|(T^{-1})'(y)|=1/y\). Hence
\[
p_Y(y)=\frac1{y\sigma\sqrt{2\pi}}
\exp\!\left[-\frac{(\log y-\mu)^2}{2\sigma^2}\right],
\qquad y>0.
\]
\end{example}

\begin{remark}\label{remark-densities-under-smooth-transformations}
In statistics, \(Z\) is a likelihood ratio; in stochastic calculus, carefully chosen \(Z_t\) changes drift while preserving martingale structure under the new law.
\end{remark}

\begin{workedexample}[Tilting a uniform law]\label{application-8}
For uniform \(P\) on \((0,1)\), \(Z(x)=2x\) integrates to one. Under \(Q=ZP\), the interval \((0,t]\) has mass \(t^2\) for \(0<t<1\), so larger values receive more weight.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-8}
Is the reciprocal density integrable under both laws?

\begin{hint}
Distinguish the reference measure in each integral.
\end{hint}

\begin{solution}
Under \(Q\), \(E_Q[1/Z]=\int_0^1(2x)^{-1}2x\,\mathrm{d}x=1\). Under \(P\), the integral from \(\epsilon\) to one is \(-\log(\epsilon)/2\), diverging at zero. The inverse ratio changes measure in only one direction.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 3.
- Billingsley, Probability and Measure, §32, for the Radon–Nikodym theorem.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
