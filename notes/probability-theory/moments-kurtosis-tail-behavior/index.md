---
layout: note-detail
breadcrumb_child_label_en: "6. Moments, kurtosis, and tail behavior"
breadcrumb_child_label_fr: "6. Moments, kurtose et comportement des queues"
breadcrumb_child_label_zh: "6. 矩、峰度与尾部行为"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/expected-value/"
note_next_url: "/notes/probability-theory/lp-spaces-inequalities-uniform-integrability/"
note_kind: chapter
note_chapter: 6
---
{% capture lesson %}

**Learning goal.** Determine which powers are integrable and quantify sensitivity to rare observations.
{: .note-learning-goal}

Moments compress a distribution into integrals of powers. Low moments locate and scale a law, while high moments amplify rare observations. Kurtosis belongs to this second group: it is a standardized fourth moment, and its mathematical force comes from tail mass rather than from the visual height of a density at its mode.

### Raw, central, and absolute moments

The first distinction is between moments around the origin and moments around the mean.

\begin{definition}\label{definition-raw-central-and-absolute-moments}
Let \(X\) be real-valued. If \(\mathbb E|X|^r\lt\infty\), the \(r\)-th raw moment is \(\mathbb E X^r\) when meaningful. If \(\mu=\mathbb E X\) exists, the \(r\)-th central moment is
\[
m_r=\mathbb E[(X-\mu)^r],
\]
and the \(r\)-th absolute central moment is \(\mathbb E|X-\mu|^r\).
\end{definition}

\begin{proposition}\label{proposition-raw-central-and-absolute-moments}
On a probability space, if \(0\lt p\le q\) and \(\mathbb E|X|^q\lt\infty\), then \(\mathbb E|X|^p\lt\infty\) and
\[
\|X\|_p\le \|X\|_q .
\]
\end{proposition}

\begin{proof}
If \(p\lt q\), Jensen's inequality applied to the concave function \(u\mapsto u^{p/q}\) gives \(\mathbb E|X|^p=\mathbb E[(|X|^q)^{p/q}]\le(\mathbb E|X|^q)^{p/q}\). Taking \(p\)-th roots gives the stated inequality. When \(p=q\) the two sides coincide. Here \(\|X\|_p=(\mathbb E|X|^p)^{1/p}\) is a quasi-norm for \(0<p<1\). Jensen's argument needs no triangle inequality.
\end{proof}

### Tail integrals for powers

Power moments can be read directly from tail probabilities. This is the cleanest reason that high moments are tail quantities.

\begin{theorem}\label{theorem-tail-integrals-for-powers}
For \(Y\ge0\) and \(r\gt0\),
\[
\mathbb E Y^r=r\int_0^\infty t^{r-1}P(Y\gt t)\,\mathrm{d}t.
\]
In particular,
\[
\mathbb E|X-\mu|^4=4\int_0^\infty t^3P(|X-\mu|\gt t)\,\mathrm{d}t.
\]
\end{theorem}

\begin{proof}
For each \(y\ge0\), \(y^r=\int_0^y r t^{r-1}\,\mathrm{d}t=\int_0^\infty r t^{r-1}1_{\{t\lt y\}}\,\mathrm{d}t\). Substituting \(Y(\omega)\) and applying Tonelli's theorem gives
\[
\mathbb E Y^r=\int_0^\infty r t^{r-1}P(Y\gt t)\,\mathrm{d}t .
\]
\end{proof}

\begin{remark}\label{remark-tail-integrals-for-powers}
The weight \(t^3\) in the fourth-moment formula means that a small amount of probability far from the mean can dominate the value of the moment.
\end{remark}

### Standardized moments and excess kurtosis

Standardization removes units and makes distributions comparable after location-scale changes.

\begin{definition}\label{definition-standardized-moments-and-excess-kurtosis}
Suppose \(\mu=\mathbb E X\), \(0\lt\sigma^2=\operatorname{Var}(X)\lt\infty\), and \(\mathbb E|X-\mu|^4\lt\infty\). The standardized fourth moment is
\[
\beta_2=\mathbb E\left[\left(\frac{X-\mu}{\sigma}\right)^4\right]
=\frac{\mathbb E[(X-\mu)^4]}{\sigma^4}.
\]
The excess kurtosis is \(\gamma_2=\beta_2-3\).
\end{definition}

\begin{proposition}\label{proposition-standardized-moments-and-excess-kurtosis}
Kurtosis is invariant under nondegenerate affine changes. If \(Y=aX+b\) with \(a\ne0\), then \(Y\) and \(X\) have the same \(\beta_2\) and the same excess kurtosis whenever these quantities exist.
\end{proposition}

\begin{proof}
The mean of \(Y\) is \(a\mu+b\), its standard deviation is \(|a|\sigma\), and \(Y-\mathbb EY=a(X-\mu)\). Hence
\[
\mathbb E\left[\left(\frac{Y-\mathbb EY}{\operatorname{sd}(Y)}\right)^4\right]
=\mathbb E\left[\left(\frac{a(X-\mu)}{|a|\sigma}\right)^4\right]
=\beta_2 .
\]
\end{proof}

### Why kurtosis is tail-sensitive

A distribution can have fixed variance and still have arbitrarily large kurtosis if a tiny amount of mass is placed very far away.

\begin{proposition}\label{proposition-why-kurtosis-is-tail-sensitive}
For every \(K\gt0\), there exists a mean-zero, variance-one random variable with excess kurtosis greater than \(K\).
\end{proposition}

\begin{proof}
Let \(0\lt p\lt1\), set \(a=p^{-1/2}\), and define \(X_p\) by
\[
P(X_p=a)=p/2,\qquad P(X_p=-a)=p/2,\qquad P(X_p=0)=1-p .
\]
Then \(\mathbb EX_p=0\), \(\mathbb EX_p^2=pa^2=1\), and \(\mathbb EX_p^4=pa^4=1/p\). Thus the excess kurtosis is \(1/p-3\), which tends to infinity as \(p\downarrow0\).
\end{proof}

\begin{remark}\label{remark-why-kurtosis-is-tail-sensitive}
This example also has a large atom at the center, but the explosion is not caused by central height alone. The fourth power of the distant values is what drives the calculation.
\end{remark}

### Canonical distributions

The standard examples separate bounded, exponential, Gaussian, and polynomial tail behavior.

\begin{proposition}\label{proposition-canonical-distributions}
The following excess kurtoses hold when the stated moments exist:
\[
\begin{array}{c|c}
\text{law} & \gamma_2\\ \hline
N(0,1) & 0\\
\mathrm{Unif}[-1,1] & -6/5\\
\mathrm{Laplace}(0,b) & 3\\
t_\nu,\ \nu\gt4 & 6/(\nu-4)\\
\mathrm{Pareto}(\alpha),\ \alpha\gt4 &
\dfrac{6(\alpha^3+\alpha^2-6\alpha-2)}{\alpha(\alpha-3)(\alpha-4)}
\end{array}
\]
\end{proposition}

\begin{proof}
For a standard normal variable, integration by parts or differentiation of the moment generating function gives \(\mathbb EX^4=3\). For \(U\sim\mathrm{Unif}[-1,1]\), \(\mathbb EU^2=1/3\) and \(\mathbb EU^4=1/5\), so \(\beta_2=(1/5)/(1/3)^2=9/5\). For the Laplace density \((2b)^{-1}e^{-|x|/b}\), the even moments are \(\mathbb EX^{2k}=(2k)!b^{2k}\), giving variance \(2b^2\), fourth moment \(24b^4\), and \(\beta_2=6\). For Student \(T=Z/\sqrt{V/\nu}\) with independent standard normal and chi-square variables, direct integration of the gamma density gives \(EV^{-k}=2^{-k}\Gamma(\nu/2-k)/\Gamma(\nu/2)\) for \(2k<\nu\). Hence \(ET^2=\nu/(\nu-2)\) and \(ET^4=3\nu^2/[(\nu-2)(\nu-4)]\). Divide by the squared second moment and subtract three.

For Pareto take unit scale by affine invariance. Integrating \(\alpha x^{r-\alpha-1}\) from one to infinity gives \(m_r=\alpha/(\alpha-r)\). Then \(v=m_2-m_1^2=\alpha/[(\alpha-1)^2(\alpha-2)]\). Substituting into \(m_4-4m_1m_3+6m_1^2m_2-3m_1^4\) gives
\[
\frac{3\alpha(3\alpha^2+\alpha+2)}{(\alpha-4)(\alpha-3)(\alpha-2)(\alpha-1)^4}.
\]
Dividing by \(v^2\) and subtracting three gives the table.
\end{proof}

### Not a measure of peakedness

The density near the mode can suggest a sharp or flat center, but kurtosis is defined by a fourth moment. It is therefore a tail-weighted integral, not a direct measurement of the height of a peak.

\begin{remark}\label{remark-not-a-measure-of-peakedness}
The Laplace distribution has both a sharper central cusp than the normal law and heavier exponential tails; its excess kurtosis is \(3\). The uniform law has no central peak and bounded tails; its excess kurtosis is negative. These examples are useful visually, but the definition decides the matter: kurtosis is governed by the standardized fourth central moment.
\end{remark}

\begin{proposition}\label{proposition-not-a-measure-of-peakedness}
Sample kurtosis is highly sensitive to extreme observations. The population functional \(P\mapsto \mathbb E_P[(X-\mu_P)^4]/\sigma_P^4-3\) has an unbounded influence function at any distribution with positive finite variance and finite fourth moment.
\end{proposition}

\begin{proof}
Contaminate \(P\) by \(P_\varepsilon=(1-\varepsilon)P+\varepsilon\delta_z\). Write \(d=z-\mu\) and \(m_j=E(X-\mu)^j\). The mean shifts by \(\varepsilon d\), so differentiation of the centered powers gives \(m_2'=d^2-m_2\), \(m_4'=d^4-m_4-4dm_3\) at zero. The quotient derivative \(m_4'/m_2^2-2m_4m_2'/m_2^3\) contains a leading term proportional to \((z-\mu)^4/\sigma^4\), together with lower-order corrections from the perturbed mean and variance. As \(|z|\to\infty\), this leading term is unbounded, so the influence function is unbounded.
\end{proof}

\begin{workedexample}[Rare nonzero observations]\label{application-6}
Let \(X=\pm10\) with probability \(0.005\) each and zero otherwise. Symmetry gives mean zero, while \(EX^2=1\) and \(EX^4=100\). Excess kurtosis is 97.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-6}
Can an unbounded law have finite variance but infinite kurtosis? Give a calculation.

\begin{hint}
Use a power tail with exponent three.
\end{hint}

\begin{solution}
Take \(P(X>x)=x^{-3}\) above one and one below. Tail integration yields \(EX^2=1+2\int_1^\infty x^{-2}\,\mathrm{d}x=3\), but the fourth moment integrates a positive constant to infinity. For \(X>2EX\), the centered absolute value exceeds \(X/2\), so centering cannot restore the fourth moment.
\end{solution}
\end{exercise}
\begin{exercise}\label{exercise-moment-equality}
For \(0<p<q\) and \(\mathbb E|X|^q<\infty\), characterize equality in \(\|X\|_p\le\|X\|_q\). Can equality hold for a nonconstant random variable?

\begin{hint}
Check strict concavity and identify the random variable to which Jensen was applied.
\end{hint}

\begin{solution}
The function \(u^{p/q}\) is strictly concave on \([0,\infty)\), so equality holds exactly when \(|X|^q\) is constant almost surely. Equivalently \(|X|=c\) almost surely for some \(c\ge0\). Both sides then equal \(c\). The sign can still vary. For example, take the values \(-1\) and \(1\) with equal probabilities.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 6.
- Casella and Berger, Statistical Inference, 2nd ed., Chapter 2, for transformations and moment calculations.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
