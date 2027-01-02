---
layout: note-detail
breadcrumb_child_label_en: "10. Likelihood ratios and Hellinger geometry"
breadcrumb_child_label_fr: "10. Rapports de vraisemblance et géométrie de Hellinger"
breadcrumb_child_label_zh: "10. 似然比与海林格几何"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/deficiency-and-distance/"
note_next_url: "/notes/statistical-decision-theory/contiguity/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Compute affinity and variation on a two-point space.
{: .note-learning-goal}

Likelihood ratios encode an experiment relative to a base measure. Hellinger geometry works with their square roots, placing probability measures on the positive part of the unit sphere in \(L_2\). This geometry is stable under products and gives quantitative bounds for testing, contiguity, and quadratic likelihood approximation.

### Likelihood-ratio coordinates

\begin{definition}\label{definition-likelihood-ratio-coordinates}
If \(Q\ll P\), the likelihood ratio is
\[
L=\frac{\mathrm{d}Q}{\mathrm{d}P}.
\]
It is nonnegative and satisfies \(E_PL=1\). For an experiment dominated by \(P_{\theta_0}\), the likelihood-ratio process is
\[
L_\theta
=
\frac{\mathrm{d}P_\theta}{\mathrm{d}P_{\theta_0}},
\qquad\theta\in\Theta.
\]
\end{definition}

\begin{proposition}\label{proposition-likelihood-ratio-coordinates}
For a finite parameter set
\(\{\theta_0,\theta_1,\ldots,\theta_k\}\), the law under \(P_{\theta_0}\) of
\[
(L_{\theta_1},\ldots,L_{\theta_k})
\]
determines the experiment up to Blackwell equivalence.
\end{proposition}

\begin{proof}\label{proof-1}
Map the observation to its likelihood-ratio vector. Its distribution under \(\theta_0\) is \(\mu\), and under \(\theta_j\) it has density \(z_j\) with respect to \(\mu\), because
\[
E_{\theta_j}f(L)
=E_{\theta_0}\{L_{\theta_j}f(L)\}
=\int z_jf(z)\mu(\mathrm{d}z).
\]
The vector is sufficient by factorization. Hence the original experiment is equivalent to this canonical likelihood-ratio experiment. \(\square\)
\end{proof}

### Hellinger affinity and distance

\begin{definition}\label{definition-hellinger-affinity-and-distance}
For probability measures \(P,Q\), dominated by \(\mu\) with densities \(p,q\), define the Hellinger affinity and distance by
\[
\rho(P,Q)=\int\sqrt{pq}\,\mathrm{d}\mu,
\]
\[
H^2(P,Q)
=
\int(\sqrt p-\sqrt q)^2\,\mathrm{d}\mu
=2\{1-\rho(P,Q)\}.
\]
\end{definition}

The definition is independent of the dominating measure. Since
\(\|\sqrt p\|_2=\|\sqrt q\|_2=1\), \(H(P,Q)\) is the chordal distance between two unit vectors in \(L_2(\mu)\).

\begin{proposition}\label{proposition-hellinger-affinity-and-distance}
\[
\frac12H^2(P,Q)
\leq\|P-Q\|_{\mathrm{TV}}
\leq H(P,Q).
\]
\end{proposition}

\begin{proof}\label{proof-2}
Since
\[
|\sqrt p-\sqrt q|^2
\leq|\sqrt p-\sqrt q|(\sqrt p+\sqrt q)
=|p-q|,
\]
integration and \(\|P-Q\|_{\mathrm{TV}}=\frac12\int|p-q|\) give the first inequality. For the second, Cauchy–Schwarz yields
\[
\begin{aligned}
2\|P-Q\|_{\mathrm{TV}}
&=\int|\sqrt p-\sqrt q|(\sqrt p+\sqrt q)\,\mathrm{d}\mu\\
&\leq
H(P,Q)
\left\{\int(\sqrt p+\sqrt q)^2\,\mathrm{d}\mu\right\}^{1/2}\\
&\leq2H(P,Q).
\end{aligned}
\]
\(\square\)
\end{proof}

### Testing affinity

\begin{proposition}\label{proposition-testing-affinity}
For every test \(0\leq\varphi\leq1\),
\[
P\varphi+Q(1-\varphi)
\geq1-\|P-Q\|_{\mathrm{TV}}
\geq1-H(P,Q).
\]
Thus two measures close in Hellinger distance cannot simultaneously have small type-I and type-II errors.
\end{proposition}

\begin{proof}\label{proof-of-proposition-testing-affinity}
The sum of errors equals \(1-(Q-P)\varphi\), bounded below by one minus total variation since \(0\le\varphi\le1\). For densities relative to \(P+Q\), factor \(|p-q|=|\sqrt p-\sqrt q|(\sqrt p+\sqrt q)\). Cauchy–Schwarz gives \(2\mathrm{TV}\le H\|\sqrt p+\sqrt q\|_2\le2H\) by the triangle inequality.
\end{proof}

The first lower bound is exact after minimizing over tests. Hellinger distance is often easier to calculate, especially for independent products.

### Product geometry

\begin{theorem}\label{theorem-product-geometry}
For product measures,
\[
\rho\!\left(\bigotimes_{i=1}^nP_i,
\bigotimes_{i=1}^nQ_i\right)
=
\prod_{i=1}^n\rho(P_i,Q_i).
\]
Hence
\[
H^2\!\left(\bigotimes_iP_i,\bigotimes_iQ_i\right)
=
2\left[
1-\prod_{i=1}^n
\left\{1-\frac12H^2(P_i,Q_i)\right\}
\right]
\leq\sum_{i=1}^nH^2(P_i,Q_i).
\]
\end{theorem}

\begin{proof}\label{proof-3}
Fubini's theorem factors the integral of the square root of the product densities. The inequality follows from
\(1-\prod_i(1-a_i)\leq\sum_i a_i\) for \(0\leq a_i\leq1\). \(\square\)
\end{proof}

If every component distance is small, then
\[
H^2\!\left(\bigotimes_iP_i,\bigotimes_iQ_i\right)
\sim\sum_iH^2(P_i,Q_i).
\]
This near-additivity is a principal reason Hellinger expansions are effective for independent non-identically distributed experiments.

### Likelihood ratios in Hellinger form

If \(Q\ll P\) with likelihood ratio \(L\), then
\[
\rho(P,Q)=E_P\sqrt L,
\qquad
H^2(P,Q)=E_P(\sqrt L-1)^2.
\]
Thus Hellinger closeness is an \(L_2(P)\) statement about the square-root likelihood ratio. Quadratic mean differentiability takes exactly this form:
\[
\sqrt{p_{\theta+t}}
=\sqrt{p_\theta}
+\frac12t^\top\dot\ell_\theta\sqrt{p_\theta}
+o(\|t\|) \quad\text{in }L_2.
\]

### Kullback–Leibler and Hellinger comparison

\begin{proposition}\label{proposition-kullbackleibler-and-hellinger-comparison}
If \(P\ll Q\), then
\[
H^2(P,Q)\leq D_{\mathrm{KL}}(P\|Q).
\]
\end{proposition}

\begin{proof}\label{proof-4}
With \(u=p/q\), the scalar inequality
\[
(\sqrt u-1)^2\leq u\log u-u+1
\]
and integration against \(Q\) give
\[
H^2(P,Q)
\leq\int(p\log(p/q)-p+q)\,\mathrm{d}\mu
=D_{\mathrm{KL}}(P\|Q).
\]
\(\square\)
\end{proof}

KL divergence is directional and additive for products; Hellinger distance is symmetric and bounded. Le Cam theory uses whichever geometry matches the needed operation, often deriving total-variation control from one of them.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For masses \((0.8,0.2)\) and \((0.2,0.8)\) the affinity is \(2\sqrt{0.16}=0.8\). The variation is 0.6.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What is the affinity of two independent copies?

\begin{hint}
Factor the double sum.
\end{hint}

\begin{solution}
The product affinity is \(0.8^2=0.64\). Under the unhalved convention the squared Hellinger distance is \(2-2(0.64)=0.72\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 6 on likelihood ratios and contiguity.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
