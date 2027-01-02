---
layout: note-detail
breadcrumb_child_label_en: "19. Berry-Esseen and rates of convergence"
breadcrumb_child_label_fr: "19. Berry-Esseen et vitesses de convergence"
breadcrumb_child_label_zh: "19. Berry-Esseen 与收敛速度"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/central-limit-theorem/"
note_next_url: "/notes/probability-theory/poisson-convergence-processes/"
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

**Learning goal.** Compute a finite-sample normal approximation bound and identify the skewness correction.
{: .note-learning-goal}

The central limit theorem gives a qualitative weak limit. Berry-Esseen theory asks a finite-sample question: how far is the distribution function of a standardized sum from the Gaussian distribution function? The answer reveals both the role of the third absolute moment and the obstruction created by lattice jumps.

### Distances between laws

\begin{definition}\label{definition-distances-between-laws}
For probability laws \(P,Q\) on \(\mathbb R\), with distribution functions \(F_P,F_Q\), the Kolmogorov distance is
\[
d_K(P,Q)=\sup_{x\in\mathbb R}|F_P(x)-F_Q(x)|.
\]
The Wasserstein-1 distance is
\[
d_W(P,Q)=\sup_{\|f\|_{\mathrm{Lip}}\le1}
\left|\int f\,\mathrm{d}P-\int f\,\mathrm{d}Q\right|.
\]
Kolmogorov distance tests discontinuous half-line indicators and is therefore more sensitive to atoms than \(d_W\).
\end{definition}

### Fourier smoothing

\begin{lemma}[Esseen smoothing inequality]\label{lemma-esseen-smoothing-inequality}
Let \(F\) have characteristic function \(f\), and let \(G\) have bounded density \(G'\) and characteristic function \(g\). There is a universal constant \(C\) such that, for every \(T>0\),
\[
\sup_x|F(x)-G(x)|
\le
\frac1\pi\int_{-T}^{T}
\left|\frac{f(t)-g(t)}{t}\right|\,\mathrm{d}t
+\frac{C\|G'\|_\infty}{T}.
\]
\end{lemma}

\begin{proof}
Write \(D=F-G\), \(d=\sup|D|\), \(M=\|G'\|_\infty\). Take a symmetric probability density \(K(x)=(1-\cos x)/(\pi x^2)\) with transform \((1-|t|)_+\) (invert the triangular function by integrating twice, with the continuous value at zero). Choose a fixed \(a\) so \(\int_{-a}^a K\ge3/4\), and put \(K_T(x)=TK(Tx)\).

For \(|y|\le a/T\), monotonicity of \(F\) gives \(D(x+a/T-y)\ge D(x)-2Ma/T\). Elsewhere use \(-d\). If the positive supremum equals \(d\), take a sequence approaching it and integrate to get \(\|D*K_T\|_\infty\ge d/2-2Ma/T\). For the negative extremum use \(x-a/T\) and reverse the inequalities. This uses only Lipschitz continuity of \(G\), so also works for a signed reference with total mass one and bounded density.

Assume the displayed integral finite, otherwise the bound is automatic. The inverse Fourier integral of \((f-g)\widehat K_T/(-it)\) tends to zero at minus infinity by Riemann–Lebesgue. Differentiating under the integral is valid by compact frequency support and bounded transforms. The derivative is the difference of the smoothed densities by Fourier inversion. The common boundary value therefore identifies this integral with \(D*K_T\). Its absolute value is bounded by the stated integral times \(1/(2\pi)\). Combining proves the claim with \(C=4a\).
\end{proof}

### The Berry-Esseen bound

\begin{theorem}[independent Berry-Esseen bound]\label{theorem-independent-berry-esseen-bound}
Let \(X_1,\ldots,X_n\) be independent, centered random variables with
\[
\sigma_k^2=\mathbb EX_k^2,\qquad
\rho_k=\mathbb E|X_k|^3<\infty,\qquad
s_n^2=\sum_{k=1}^n\sigma_k^2>0.
\]
Then, for a universal constant \(C\),
\[
\sup_x\left|
P\!\left(\frac{\sum_{k=1}^nX_k}{s_n}\le x\right)-\Phi(x)
\right|
\le
C\,\frac{\sum_{k=1}^n\rho_k}{s_n^3}.
\]
\end{theorem}

\begin{proof}
Divide the variables by \(s_n\), using \(\sigma_k,\rho_k\) for their new scales. Then \(\sum\sigma_k^2=1\) and \(B=\sum\rho_k\) is the proposed ratio. If \(B\ge1/8\) the bound follows from distance at most one. Otherwise \(\sigma_k^2\le B^{2/3}\le1/4\) by moment comparison.

Write \(f_k\) for each transform and \(g_k=e^{-t^2\sigma_k^2/2}\). Taylor expansion through order two has absolute remainder at most \(|tX|^3/6\). The matching Gaussian has third absolute moment \(C\sigma_k^3\le C\rho_k\), so \(|f_k-g_k|\le C|t|^3\rho_k\). With an independent copy \(X'_k\), expand \(E\cos(t(X_k-X'_k))=|f_k|^2\). The difference has variance \(2\sigma_k^2\) and third absolute moment at most \(8\rho_k\). Hence
\[
|f_k|\le\exp(-t^2\sigma_k^2/2+2|t|^3\rho_k/3)
\]
by \(1+u\le e^u\). The same bound holds for \(g_k\).

Replace factors one by one. For \(|t|\le T=1/(8B)\), all factors other than the replaced one have product modulus at most \(\exp(-3t^2/8+2B|t|^3/3)\le e^{-t^2/4}\). Summing the replacement costs bounds the transform difference by \(CB|t|^3e^{-t^2/4}\). The smoothing integral is at most \(CB\int_{\mathbb R}t^2 e^{-t^2/4}\,\mathrm{d}t\), and \(1/T=8B\). This proves the uniform rate.
\end{proof}

\begin{corollary}[i.i.d. form]\label{corollary-i-i-d-form}
If \(X_i\) are i.i.d. with
\(\mathbb EX_i=0\),
\(\mathbb EX_i^2=\sigma^2>0\), and
\(\rho=\mathbb E|X_i|^3<\infty\), then
\[
d_K\!\left(
\mathcal L\!\left(\frac{S_n}{\sigma\sqrt n}\right),
N(0,1)\right)
\le C\frac{\rho}{\sigma^3\sqrt n}.
\]
\end{corollary}

\begin{proof}
Independence gives total variance \(n\sigma^2\) and the third absolute moments sum to \(n\rho\). The ratio in the preceding theorem becomes \(n\rho/(n\sigma^2)^{3/2}=\rho/(\sigma^3\sqrt n)\).
\end{proof}

### Why the third absolute moment appears

\begin{proposition}\label{proposition-why-the-third-absolute-moment-appears}
If \(X\) is centered and
\(\mathbb E|X|^3<\infty\), then
\[
\varphi_X(t)
=1-\frac{\sigma^2t^2}{2}
-i\frac{\mathbb EX^3}{6}t^3+o(|t|^3).
\]
Without assuming the signed third moment explicitly, one still has
\[
\left|\varphi_X(t)-1+\frac{\sigma^2t^2}{2}\right|
\le\frac{|t|^3}{6}\mathbb E|X|^3.
\]
\end{proposition}

\begin{proof}
Taylor's formula with integral remainder gives
\[
e^{iu}=1+iu-\frac{u^2}{2}-i\frac{u^3}{6}+o(|u|^3).
\]
The quotient of the remainder by \(|u|^3\) is bounded near zero, while for all \(u\) the third-order remainder is bounded by a constant times \(|u|^3\). Substitute \(u=tX\) and apply dominated convergence using \(|X|^3\).
\end{proof}

### Sharpness and lattice effects

\begin{example}[symmetric Bernoulli law]\label{example-symmetric-bernoulli-law}
Let
\(P(X_i=1)=P(X_i=-1)=1/2\). For even \(n\), the standardized sum has an atom at zero of size
\[
P(S_n=0)=2^{-n}\binom{n}{n/2}\sim\sqrt{\frac{2}{\pi n}}.
\]
Since \(\Phi\) is continuous, at least one of the two one-sided discrepancies adjacent to zero is at least half this jump. Therefore
\[
d_K(\mathcal L(S_n/\sqrt n),N(0,1))\ge \frac{c}{\sqrt n}.
\]
The order \(n^{-1/2}\) cannot be improved uniformly under only a third-moment assumption.
\end{example}

For lattice laws, a continuity correction moves the Gaussian threshold by half a lattice spacing and often removes the largest visible discretization error. It changes the approximation, not the limit theorem.

### First Edgeworth correction

\begin{theorem}[first-order Edgeworth expansion]\label{theorem-first-order-edgeworth-expansion}
Suppose the standardized i.i.d. variables have
\(\mathbb EX=0\), \(\mathbb EX^2=1\), third cumulant
\(\kappa_3=\mathbb EX^3\), \(E|X|^4<\infty\), and a nonlattice regularity condition such as Cramer's condition
\(\limsup_{|t|\to\infty}|\varphi_X(t)|<1\). Then
\[
P(S_n/\sqrt n\le x)
=
\Phi(x)+\frac{\kappa_3}{6\sqrt n}(1-x^2)\phi(x)
+o(n^{-1/2})
\]
uniformly in \(x\).
\end{theorem}

\begin{proof}
Use the signed reference cdf on the right without the remainder. Differentiation gives density \(\phi(x)[1+\kappa_3(x^3-3x)/(6\sqrt n)]\), uniformly bounded in \(n\). Since \((x^3-3x)\phi=-\phi^{(3)} \) with the third derivative understood, three integrations by parts give transform \(g_n(t)=e^{-t^2/2}[1+\kappa_3(it)^3/(6\sqrt n)]\).

Taylor expansion with the fourth absolute moment controlling the remainder, followed by \(\log(1+z)=z+O(|z|^2)\), gives for \(|t|\le\delta\sqrt n\)
\[
n\log\varphi_X(t/\sqrt n)=-t^2/2+\kappa_3(it)^3/(6\sqrt n)+R,\qquad |R|\le Ct^4/n.
\]
Choose \(\delta\) so \(|R|\le t^2/4\). The cubic term is imaginary. Using \(|e^R-1|\le |R|e^{|R|}\) and the real-frequency second-order error \(|e^{iu}-1-iu|\le u^2/2\), the transform error is at most \(C e^{-t^2/4}(t^4+t^6)/n\). Dividing by \(|t|\) and integrating costs \(O(1/n)\).

On \(\delta\sqrt n\le |t|\le n\) the sample transform is bounded by \(q^n\) for some \(q<1\). Indeed Cramer's condition handles infinity, continuity handles compact annuli, and modulus one at a nonzero frequency would make the phase constant almost surely, contradicting Cramer at its multiples. This range costs \(O(q^n\log n)\) plus an exponentially small Gaussian tail. The preceding smoothing lemma with \(T=n\) contributes another \(O(1/n)\), proving the uniform conclusion.
\end{proof}

\begin{remark}\label{remark-first-edgeworth-correction}
Berry-Esseen is a robust inequality with an explicit error order. An Edgeworth expansion is a signed asymptotic approximation and requires stronger smoothness or nonlattice assumptions. It can be more accurate, but it need not define a monotone distribution function at finite \(n\).
\end{remark}

\begin{workedexample}[Rare binary outcomes]\label{application-19}
For \(X=B-p\) with \(B\) Bernoulli and \(0<p<1\), \(E|X|^3=p(1-p)[(1-p)^2+p^2]\). Dividing by the cubed standard deviation yields \([(1-p)^2+p^2]/\sqrt{p(1-p)}\). Small event probabilities enlarge the error bound.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-19}
Why does zero skewness alone fail to guarantee a uniform error smaller than \(n^{-1/2}\)?

\begin{hint}
Inspect a fair-sign sum at zero for even sample size.
\end{hint}

\begin{solution}
For \(n=2m\) the jump at zero is \(\binom{2m}m4^{-m}\sim1/\sqrt{\pi m}\) by Stirling's formula. A continuous cdf must miss one side of this jump by at least half its size. Symmetry kills skewness but leaves the lattice obstruction.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 3.
- Petrov, Sums of Independent Random Variables, Chapter V, for normal approximation rates.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
