---
layout: note-detail
breadcrumb_child_label_en: "47. Fourier transform on Euclidean space"
breadcrumb_child_label_fr: "47. Transformée de Fourier sur l’espace euclidien"
breadcrumb_child_label_zh: "47. 欧几里得空间上的傅里叶变换"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/fourier-series-and-orthogonality/"
note_next_url: "/notes/real-analysis/weak-convergence-of-measures/"
note_kind: chapter
note_chapter: 47
---
{% capture lesson %}

**Learning goal.** Track a spatial translation in frequency.
{: .note-learning-goal}

The Fourier transform decomposes functions on \(\mathbb R^d\) into frequencies. It turns translation into modulation, convolution into multiplication, and differentiation into polynomial weights.

### Fourier transform on \(L^1\)

Integrable functions have bounded continuous transforms.

\begin{definition}\label{definition-fourier-transform-on-l-1}
For \(f\in L^1(\mathbb R^d)\), define \(\widehat f(\xi)=\int_{\mathbb R^d}e^{-ix\cdot\xi}f(x)\,\mathrm{d}x\).
\end{definition}

\begin{proposition}\label{proposition-fourier-transform-on-l-1}
\(\widehat f\) is bounded and uniformly continuous, with \(\|\widehat f\|_\infty\le\|f\|_1\).
\end{proposition}

\begin{proof}\label{proof-1}
The bound is immediate from \(|e^{-ix\cdot\xi}|=1\). Moreover,
\[
\sup_{\xi\in\mathbb R^d}|\widehat f(\xi+h)-\widehat f(\xi)|
\le\int|e^{-ix\cdot h}-1|\,|f(x)|\,\mathrm{d}x.
\]
The integrand tends pointwise to zero and is bounded by \(2|f|\). Dominated convergence therefore proves uniform continuity, not merely pointwise continuity.
\end{proof}

\begin{theorem}[Riemann-Lebesgue]\label{theorem-riemann-lebesgue}
If \(f\in L^1(\mathbb R^d)\), then
\[
\widehat f(\xi)\longrightarrow0
\qquad(\|\xi\|\to\infty).
\]
\end{theorem}

\begin{proof}\label{proof-2}
For \(g\in C_c^1\), integration by parts in a coordinate \(j\) for which \(|\xi_j|\ge\|\xi\|/\sqrt d\) gives
\[
|\widehat g(\xi)|
\le\frac{\|\partial_jg\|_1}{|\xi_j|}
\le\frac{\sqrt d\,\max_k\|\partial_kg\|_1}{\|\xi\|}\longrightarrow0.
\]
Since \(C_c^1\) is dense in \(L^1\) and
\[
\|\widehat f-\widehat g\|_\infty\le\|f-g\|_1,
\]
the result extends to every \(f\in L^1\).
\end{proof}

### Convolution theorem

Fourier transform turns convolution into multiplication.

\begin{theorem}\label{theorem-convolution-theorem}
If \(f,g\in L^1(\mathbb R^d)\), then \(\widehat{f*g}=\widehat f\,\widehat g\).
\end{theorem}

\begin{proof}\label{proof-3}
Use Fubini:
\[
\widehat{f*g}(\xi)=\int e^{-ix\cdot\xi}\int f(x-y)g(y)\,\mathrm{d}y\,\mathrm{d}x.
\]
Set \(u=x-y\). The integral factors into \(\int e^{-iu\cdot\xi}f(u)\,\mathrm{d}u\int e^{-iy\cdot\xi}g(y)\,\mathrm{d}y\).
\end{proof}

### Inversion on Schwartz functions

For rapidly decreasing smooth functions, inversion is exact.

\begin{theorem}\label{theorem-inversion-on-schwartz-functions}
If \(f\) is a Schwartz function, then
\[
f(x)=(2\pi)^{-d}\int_{\mathbb R^d}e^{ix\cdot\xi}\widehat f(\xi)\,\mathrm{d}\xi.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Let
\[
G_\varepsilon(x)=(4\pi\varepsilon)^{-d/2}e^{-|x|^2/(4\varepsilon)},
\qquad
\widehat G_\varepsilon(\xi)=e^{-\varepsilon|\xi|^2}.
\]
Fubini, justified by rapid decay, gives
\[
\begin{aligned}
(f*G_\varepsilon)(x)
&=(2\pi)^{-d}\int e^{ix\cdot\xi}
e^{-\varepsilon|\xi|^2}\widehat f(\xi)\,\mathrm{d}\xi.
\end{aligned}
\]
The Gaussian kernels form an approximate identity, so the left side converges uniformly to \(f(x)\). On the right, \(\widehat f\) is Schwartz and hence integrable; dominated convergence removes the Gaussian factor and gives the inversion formula.
\end{proof}

### Plancherel theorem

Fourier transform extends from \(L^1\cap L^2\) to a unitary operator on \(L^2\).

\begin{theorem}\label{theorem-plancherel-theorem}
With the standard normalization, \(\|\widehat f\|_2=(2\pi)^{d/2}\|f\|_2\) for \(f\in L^2\), after defining the transform by density.
\end{theorem}

\begin{proof}\label{proof-5}
For Schwartz \(f,g\), inversion and Fubini give
\[
\int_{\mathbb R^d}f(x)\overline{g(x)}\,\mathrm{d}x
=(2\pi)^{-d}\int_{\mathbb R^d}
\widehat f(\xi)\overline{\widehat g(\xi)}\,\mathrm{d}\xi.
\]
Taking \(g=f\) proves
\[
\|\widehat f\|_2=(2\pi)^{d/2}\|f\|_2.
\]
Schwartz functions are dense in \(L^2\), so this scaled isometry extends uniquely to all of \(L^2\). Applying the same construction to the inverse transform shows that the extension is onto and hence unitary after normalization.
\end{proof}

### Differentiation and decay

Smoothness in one domain corresponds to decay in the other.

\begin{proposition}\label{proposition-differentiation-and-decay}
For Schwartz \(f\), \(\widehat{\partial^\alpha f}(\xi)=(i\xi)^\alpha\widehat f(\xi)\) and \(\widehat{x^\alpha f}=i^{|\alpha|}\partial^\alpha_\xi\widehat f\), up to the chosen sign convention.
\end{proposition}

\begin{proof}\label{proof-6}
The derivative identity follows by integration by parts, with boundary terms vanishing because \(f\) is rapidly decreasing. The multiplication identity follows by differentiating under the integral sign with respect to \(\xi\).
\end{proof}

\begin{corollary}[Sobolev energy in frequency]\label{corollary-sobolev-energy-in-frequency}
For a Schwartz function,
\[
\|\partial^\alpha f\|_2^2
=(2\pi)^{-d}\int_{\mathbb R^d}
|\xi^\alpha|^2|\widehat f(\xi)|^2\,\mathrm{d}\xi.
\]
Thus square-integrable derivatives are equivalent to polynomially weighted Fourier energy.
\end{corollary}

\begin{proof}\label{proof-of-corollary-sobolev-energy-in-frequency}
Each differentiation under the Fourier convention here multiplies by \(i\xi_j\) by integration by parts with vanishing Schwartz boundary terms. Repeating gives \(\widehat{\partial^\alpha f}=(i\xi)^\alpha\widehat f\). Substitute in Plancherel and use \(|i^{|\alpha|}|=1\) to obtain the formula.
\end{proof}

\begin{example}[Gaussian self-similarity]\label{example-gaussian-self-similarity}
With the present convention,
\[
f(x)=e^{-|x|^2/2}
\quad\Longrightarrow\quad
\widehat f(\xi)=(2\pi)^{d/2}e^{-|\xi|^2/2}.
\]
The Gaussian is the basic shape preserved by Fourier transform; scaling in space produces reciprocal scaling in frequency.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With kernel \(e^{-i\xi x}\), translating \(f\) to \(f(x-a)\) multiplies its transform by \(e^{-i\xi a}\) after substitution.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What does modulation by \(e^{ibx}\) do?

\begin{hint}
Combine exponents.
\end{hint}

\begin{solution}
The kernel becomes \(e^{-i(\xi-b)x}\), giving \(\hat f(\xi-b)\) for integrable \(f\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 8 on convolution and Fourier analysis.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
