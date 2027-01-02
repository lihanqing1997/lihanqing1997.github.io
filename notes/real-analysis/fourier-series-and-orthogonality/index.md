---
layout: note-detail
breadcrumb_child_label_en: "46. Fourier series and orthogonality"
breadcrumb_child_label_fr: "46. Séries de Fourier et orthogonalité"
breadcrumb_child_label_zh: "46. 傅里叶级数与正交性"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/convolution-and-mollifiers/"
note_next_url: "/notes/real-analysis/fourier-transform-on-euclidean-space/"
note_kind: chapter
note_chapter: 46
---
{% capture lesson %}

**Learning goal.** Project a function onto trigonometric modes.
{: .note-learning-goal}

Fourier series expand periodic functions in an orthogonal trigonometric basis. The cleanest theory lives first in \(L^2\), where orthogonality gives projection.

### Trigonometric system

Complex exponentials form the natural orthonormal system on the circle.

\begin{definition}\label{definition-trigonometric-system}
On \([-\pi,\pi]\), set \(e_n(x)=(2\pi)^{-1/2}e^{inx}\), \(n\in\mathbb Z\). The Fourier coefficient of \(f\in L^1\) is \(\widehat f(n)=(2\pi)^{-1/2}\int_{-\pi}^{\pi}f(x)e^{-inx}\,\mathrm{d}x\).
\end{definition}

\begin{proposition}\label{proposition-trigonometric-system}
The functions \(e_n\) are orthonormal in \(L^2([-\pi,\pi])\).
\end{proposition}

\begin{proof}
\(\langle e_n,e_m\rangle=(2\pi)^{-1}\int_{-\pi}^{\pi}e^{i(n-m)x}\,\mathrm{d}x\). The integral is \(1\) if \(n=m\) and \(0\) otherwise.
\end{proof}

### Bessel inequality

Orthogonal projection controls the size of coefficients.

\begin{theorem}\label{theorem-bessel-inequality}
For \(f\in L^2([-\pi,\pi])\),
\[
\sum_{n\in\mathbb Z}|\widehat f(n)|^2\le\|f\|_2^2.
\]
\end{theorem}

\begin{proof}
For a finite set \(F\), orthogonality gives
\[
\left\|f-\sum_{n\in F}\widehat f(n)e_n\right\|_2^2
=\|f\|_2^2-\sum_{n\in F}|\widehat f(n)|^2\ge0.
\]
Take an increasing sequence of finite sets exhausting \(\mathbb Z\).
\end{proof}

### Dirichlet kernels

Partial sums are convolutions with oscillatory kernels.

\begin{definition}\label{definition-dirichlet-kernels}
The Dirichlet kernel and symmetric partial sum are
\[
D_N(x)=\sum_{n=-N}^Ne^{inx}
=\frac{\sin((N+\tfrac12)x)}{\sin(x/2)},
\qquad
S_Nf(x)=\frac1{2\pi}\int_{-\pi}^{\pi}f(x-y)D_N(y)\,\mathrm{d}y.
\]
\end{definition}

\begin{remark}\label{remark-dirichlet-kernels}
The \(L^1\)-norm of \(D_N\) grows like \(\log N\), so pointwise convergence of Fourier partial sums is subtle and cannot be treated like a positive approximate identity.
\end{remark}

### Fejér means {#fejr-means}

Averaged partial sums have a positive kernel and converge better.

\begin{theorem}\label{theorem-fejer-means-fejr-means}
If \(f\in C(\mathbb T)\), the Fejér means \(\sigma_N f\) converge uniformly to \(f\). If \(f\in L^p\), \(1\le p\lt \infty\), then \(\sigma_Nf\to f\) in \(L^p\).
\end{theorem}

\begin{proof}
Averaging the partial sums gives
\[
\sigma_Nf=\frac1{N+1}\sum_{k=0}^NS_kf
=\frac1{2\pi}f*K_N,
\]
where
\[
K_N(x)=\frac1{N+1}\left(\frac{\sin((N+1)x/2)}{\sin(x/2)}\right)^2.
\]
Thus \(K_N\ge0\), \((2\pi)^{-1}\int K_N=1\), and for every \(\delta>0\),
\[
\sup_{\delta\le|x|\le\pi}K_N(x)\le\frac{1}{(N+1)\sin^2(\delta/2)}\longrightarrow0.
\]
For continuous \(f\),
\[
|\sigma_Nf(x)-f(x)|
\le\frac1{2\pi}\int K_N(y)|f(x-y)-f(x)|\,\mathrm{d}y.
\]
Uniform continuity controls \(|y|<\delta\), and concentration controls the complement, uniformly in \(x\). For \(L^p\), Minkowski gives the same estimate with \(\|f(\cdot-y)-f\|_p\), and translation continuity completes the proof.
\end{proof}

### Completeness and Parseval identity

\begin{theorem}\label{theorem-completeness-and-parseval-identity}
The trigonometric system \(\{e_n:n\in\mathbb Z\}\) is a complete orthonormal basis of \(L^2([-\pi,\pi])\). Consequently,
\[
\|f\|_2^2=\sum_{n\in\mathbb Z}|\widehat f(n)|^2,
\qquad
S_Nf\longrightarrow f\text{ in }L^2.
\]
\end{theorem}

\begin{proof}
If \(f\in L^2\) is orthogonal to every \(e_n\), then every Fourier coefficient vanishes. Since \(\mu(\mathbb T)<\infty\), \(f\in L^1\), and every Fejér mean is identically zero. But Fejér's theorem gives \(\sigma_Nf\to f\) in \(L^2\), so \(f=0\). Hence the orthogonal complement of the closed span of the trigonometric system is trivial, proving completeness.

The orthogonal projection \(S_Nf\) onto \(\operatorname{span}\{e_n:|n|\le N\}\) therefore converges in \(L^2\) to \(f\). Pythagoras gives
\[
\|S_Nf\|_2^2=\sum_{|n|\le N}|\widehat f(n)|^2,
\]
and passage to the limit yields Parseval.
\end{proof}

\begin{theorem}[Dirichlet-Jordan pointwise criterion]\label{theorem-dirichlet-jordan-pointwise-criterion}
If an integrable \(2\pi\)-periodic function has bounded variation near \(x\), then
\[
S_Nf(x)\longrightarrow\frac{f(x+)+f(x-)}2.
\]
At any such point of local bounded variation where \(f\) is continuous, the limit is \(f(x)\).
\end{theorem}

\begin{proof}
With \(m=N+1/2\) subtract the desired midpoint from the symmetrized Dirichlet kernel formula. The error is \(1/(2\pi)\) times the integral over \((0,\pi)\) of \(g(t)\sin(mt)/\sin(t/2)\), where \(g(t)=f(x+t)+f(x-t)-f(x+)-f(x-)\). Away from zero the factor multiplying the sine is integrable, so Riemann–Lebesgue applies. Near zero extend \(h(t)=tg(t)/\sin(t/2)\) by \(h(0)=0\). It has bounded variation and no jump at zero.

The primitive \(A_m(s)=\int_0^s\sin(mt)/t\,dt\) is bounded uniformly in \(s,m\) by substitution and integration by parts from one upward. Stieltjes integration by parts bounds the near integral through \(\delta\) by \(\sup|A_m|(|h(\delta)|+\operatorname{Var}_{[0,\delta]}h)\). This tends to zero uniformly as \(\delta\downarrow0\) because the variation measure has no atom at zero. First choose \(\delta\), then let \(N\) tend to infinity.
\end{proof}

### Least-squares projection onto frequencies

Fourier series are least-squares approximations in \(L^2\).

\begin{remark}\label{remark-least-squares-projection-onto-frequencies}
The \(N\)-term Fourier partial sum is the orthogonal projection onto the span of frequencies \(|n|\le N\). This is the same Hilbert-space geometry behind regression projections and conditional expectation.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On \([-\pi,\pi]\), \(\sin x\cos 2x\) is odd, so its integral is zero. These two modes are orthogonal.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute \(\int_{-\pi}^\pi\cos^2(2x)\,\mathrm dx\).

\begin{hint}
Use a double-angle formula.
\end{hint}

\begin{solution}
Write the square as \((1+\cos4x)/2\). The oscillation integrates to zero and the constant gives \(\pi\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 8 on convolution and Fourier analysis.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
