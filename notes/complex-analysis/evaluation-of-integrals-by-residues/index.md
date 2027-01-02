---
layout: note-detail
breadcrumb_child_label_en: "14. Evaluation of integrals by residues"
breadcrumb_child_label_fr: "14. Évaluation d’intégrales par les résidus"
breadcrumb_child_label_zh: "14. 用留数计算积分"
note_back_url: "/notes/complex-analysis/"
note_prev_url: "/notes/complex-analysis/argument-principle-and-rouche-theorem/"
note_next_url: "/notes/complex-analysis/conformal-maps/"
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

**Learning goal.** Evaluate a real integral by closing a contour.
{: .note-learning-goal}

### Contour strategy

\begin{definition}\label{definition-contour-strategy}
Residue computations choose a meromorphic extension, a contour, and a limiting argument. The desired real integral appears as one part of the contour integral, while the remaining parts either vanish or are explicitly controlled.
\end{definition}

### Rational integrals on the real line

\begin{proposition}\label{proposition-rational-integrals-on-the-real-line}
If \(R(z)\) is rational, has no real poles, and decays like \(|z|^{-2}\) or faster, then \(\int_{-\infty}^{\infty}R(x)\,\mathrm{d}x=2\pi i\) times the sum of residues of \(R\) in the upper half-plane.
\end{proposition}

\begin{proof}
Take the segment \([-s,s]\) followed by the upper semicircle of radius \(s\) from \(s\) to \(-s\). For \(s\) beyond all pole moduli, the enclosed poles are precisely the upper ones. The arc integral has modulus at most \(\pi s C/s^2\), which tends to zero. On the line the tails are absolutely integrable by the same quadratic decay, and there is no real pole. Letting \(s\to\infty\) in the residue theorem therefore gives the ordinary improper integral with the claimed sign.
\end{proof}

### Jordan lemma type estimates

\begin{lemma}\label{lemma-jordan-lemma-type-estimates}
If \(a>0\) and \(|R(z)|\le C/|z|\) on all sufficiently large upper semicircles, then the integral of \(e^{iaz}R(z)\) along each such arc tends to zero as its radius grows. Assume \(R\) is continuous on those arcs.
\end{lemma}

\begin{proof}
On \(z=s e^{i\theta}\) one has \(|e^{iaz}|=e^{-as\sin\theta}\). The length element \(s\,\mathrm d\theta\) cancels the factor \(1/s\) in the bound on \(R\). Symmetry about \(\pi/2\) and concavity of sine give an arc bound \(2C\int_0^{\pi/2}e^{-2as\theta/\pi}\,\mathrm d\theta\le C\pi/(as)\). This vanishes even though the exponential has modulus one at both ends.
\end{proof}

### Trigonometric integrals

\begin{proposition}\label{proposition-trigonometric-integrals}
Integrals over \([0,2\pi]\) of rational functions of \(\sin t\) and \(\cos t\) without poles on the integration path can be converted by \(z=e^{it}\), \(\mathrm{d}t=\mathrm{d}z/(iz)\), \(\cos t=(z+z^{-1})/2\), and \(\sin t=(z-z^{-1})/(2i)\).
\end{proposition}

\begin{proof}
The map \(t\mapsto e^{it}\) traverses the circle exactly once counterclockwise, and differentiation gives \(\mathrm dz=iz\,\mathrm dt\). Since \(z^{-1}=e^{-it}\) on this circle, adding and subtracting the two exponentials gives the cosine and sine expressions. Substitution therefore produces a rational integrand including the Jacobian \(1/(iz)\). It has no pole on the circle by hypothesis, so the contour integral exists and residues inside may be used.
\end{proof}

### Principal value integrals

\begin{remark}\label{remark-principal-value-integrals}
When poles lie on the contour, one must specify indentation or Cauchy principal value. Small semicircles around simple real poles contribute half-residue terms depending on orientation.
\end{remark}

### Basic real-line integral

\begin{example}\label{example-basic-real-line-integral}
For \(\int_{-\infty}^{\infty}(x^2+1)^{-1}\,\mathrm{d}x\), the upper-half-plane pole at \(i\) has residue \((2i)^{-1}\), giving \(2\pi i(2i)^{-1}=\pi\).
\end{example}

<!-- rigorous-expansion-2026 -->

### Real-line integrals and semicircular contours

Suppose a rational function \(R(z)\) has no real poles and decays like
\(O(|z|^{-1-\varepsilon})\) in the upper half-plane. Integrating over the
upper semicircle and letting its radius tend to infinity gives
\[
\int_{-\infty}^{\infty}R(x)\,\mathrm{d}x
=2\pi i\sum_{\operatorname{Im}a>0}\operatorname{Res}(R,a).
\]
The decay condition is what removes the arc; drawing a semicircle without
checking it is not a proof.

\begin{example}\label{example-real-line-integrals-and-semicircular-contours}
For \(a>0\),
\[
\int_{-\infty}^{\infty}\frac{\mathrm{d}x}{x^2+a^2}
=2\pi i\operatorname{Res}\left(\frac1{z^2+a^2},ia\right)
=\frac{\pi}{a}.
\]
\end{example}

### Fourier-type integrals and Jordan's lemma

\begin{lemma}[Jordan, one form]\label{lemma-jordan-one-form}
If a rational
\(R(z)=O(1/|z|)\) in the upper half-plane and has no real poles, then for
\(t>0\),
\[
\int_{\text{upper arc}}e^{itz}R(z)\,\mathrm{d}z\to0.
\]
\end{lemma}

\begin{proof}
Write \(z=s e^{i\theta}\) with \(0\le\theta\le\pi\). For sufficiently large \(s\) there are no arc poles and \(s|R(z)|\le C\). Thus the integral is bounded in modulus by \(C\int_0^\pi e^{-ts\sin\theta}\,\mathrm d\theta\). The integrand tends to zero on the open interval and is bounded by one on this finite interval. The two endpoints have measure zero, so dominated convergence proves the limit.
\end{proof}

The exponential contributes
\(|e^{itz}|=e^{-t\operatorname{Im}z}\), suppressing most of the arc; a careful
split near the endpoints handles the weaker decay there. Consequently,
\[
\int_{-\infty}^{\infty}e^{itx}R(x)\,\mathrm{d}x
=2\pi i\sum_{\operatorname{Im}a>0}
\operatorname{Res}(e^{itz}R(z),a).
\]
For \(t<0\), close in the lower half-plane and account for clockwise
orientation.

### Indented contours and principal values

If a simple pole lies on the real axis, bypass it with a small semicircle.
An upper indentation from left to right is clockwise and contributes
\[
-i\pi\operatorname{Res}(f,a).
\]
After moving this term to the other side, one obtains a Cauchy principal value.
The sign depends on whether the indentation passes above or below and must be
derived from orientation.

### Keyhole contours and branch choices

For integrals containing \(x^{\alpha-1}\) or \(\log x\), choose a branch of
\(\operatorname{Log} z\) on a slit plane and integrate around a keyhole contour. Values on
the two banks differ by the branch jump. For \(0<\alpha<1\),
\[
\int_0^\infty\frac{x^{\alpha-1}}{1+x}\,\mathrm{d}x
=\frac{\pi}{\sin(\pi\alpha)}.
\]
\begin{proof}
Choose \(0<\arg z<2\pi\), so that \(z^{\alpha-1}=e^{(\alpha-1)\operatorname{Log} z}\). Integrate \(z^{\alpha-1}/(1+z)\) over the positively oriented boundary of \(\epsilon<|z|<R\) slit along the positive axis, where \(0<\epsilon<1<R\). One may first take arguments between \(\delta\) and \(2\pi-\delta\), then let \(\delta\downarrow0\). On each fixed radial segment the integrand has a uniform one-sided limit.

The upper bank runs outward and the lower bank inward with multiplier \(e^{2\pi i(\alpha-1)}=e^{2\pi i\alpha}\). The only pole inside is \(-1\) with residue \(e^{i\pi(\alpha-1)}\). On the outer and inner arcs the integral magnitudes are bounded by \(2\pi R^\alpha/(R-1)\) and \(2\pi\epsilon^\alpha/(1-\epsilon)\). They vanish as \(R\to\infty\) and \(\epsilon\downarrow0\) precisely in the stated range. The real integral \(I\) converges since the end behaviors are \(x^{\alpha-1}\) at zero and \(x^{\alpha-2}\) at infinity. The residue formula yields
\[
(1-e^{2\pi i\alpha})I=2\pi i e^{i\pi(\alpha-1)}.
\]
Factoring \(-2i e^{i\pi\alpha}\sin(\pi\alpha)\) on the left gives the claimed value.
\end{proof}

### Rectangular contours and periodic functions

Functions such as \(\pi\cot(\pi z)\) and
\(\pi^2\csc^2(\pi z)\) encode sums over integers through their poles. Integrating
against a decaying meromorphic factor on expanding rectangles can derive
partial-fraction expansions and series identities. One must show the boundary
integrals vanish or cancel using periodicity; the residue theorem alone does
not justify the limit.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(1/(1+z^2)\) the upper pole has residue \(1/(2i)\). The arc contribution is bounded by \(\pi R/(R^2-1)\to0\), giving real integral \(\pi\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Integrate \(1/(x^2+a^2)\) over the line for \(a>0\).

\begin{hint}
Rescale the previous integral.
\end{hint}

\begin{solution}
Set \(x=au\). The differential contributes \(a\) and the denominator \(a^2\), leaving \(\pi/a\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Ahlfors, *Complex Analysis*, 3rd ed., Chapters 4–5 on local analytic behavior, residues and series.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
