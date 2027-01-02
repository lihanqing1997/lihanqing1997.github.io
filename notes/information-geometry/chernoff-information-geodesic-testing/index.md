---
layout: note-detail
breadcrumb_child_label_en: "30. Chernoff information and geodesic testing"
breadcrumb_child_label_fr: "30. Information de Chernoff et tests géodésiques"
breadcrumb_child_label_zh: "30. 切尔诺夫信息与测地检验"
note_back_url: "/notes/information-geometry/"
note_prev_url: "/notes/information-geometry/natural-gradient/"
note_next_url: "/notes/information-geometry/thermodynamic-quantum-information-geometry/"
note_kind: chapter
note_chapter: 30
---
{% capture lesson %}

**Learning goal.** Locate a symmetric Chernoff tilt.
{: .note-learning-goal}

Chernoff information links hypothesis testing error exponents with exponential geodesics between distributions. It is one of the clearest operational appearances of information geometry.

### Chernoff coefficient

The Chernoff exponent is obtained by optimizing a log-normalizer along an exponential path.

\begin{definition}\label{definition-chernoff-coefficient}
For densities \(p,q\),
\[
C(P,Q)=-\min_{0\le t\le1}\log\int p^{1-t}q^t\,\mathrm{d}\mu.
\]
The density proportional to \(p^{1-t}q^t\) lies on the exponential geodesic joining \(p\) and \(q\).
\end{definition}

\begin{remark}\label{remark-chernoff-coefficient}
At \(t=1/2\), the same expression gives the Bhattacharyya coefficient. Chernoff information optimizes over the point on the exponential geodesic.
\end{remark}

### Testing exponent

Chernoff information is the best symmetric exponential error rate for testing two simple hypotheses.

\begin{theorem}\label{theorem-testing-exponent}
For testing \(P^n\) versus \(Q^n\) with equal priors, the optimal Bayes error probability satisfies
\[
-\lim_{n\to\infty}\frac1n\log P_e^{(n)}=C(P,Q).
\]
\end{theorem}

\begin{proof}\label{proof-1}
The likelihood-ratio test is optimal by Neyman-Pearson. Upper bounds follow from exponential Markov inequalities applied to likelihood ratios, producing \(\int p^{1-t}q^t\). Lower bounds use a change-of-measure argument at the tilted Chernoff distribution, showing that no test can beat the optimized exponent.
\end{proof}

### Chernoff point

The optimizing point balances the two KL divergences back to the endpoints.

\begin{proposition}\label{proposition-chernoff-point}
If \(t^*\in(0,1)\) is the optimizer and \(r_{t^*}\propto p^{1-t^*}q^{t^*}\), then
\[
D(R_{t^*}\|P)=D(R_{t^*}\|Q)
\]
under differentiability and interior optimality.
\end{proposition}

\begin{proof}\label{proof-2}
Let \(\psi(t)=\log\int p^{1-t}q^t\,\mathrm{d}\mu\). The derivative is \(\psi'(t)=\mathbb E_{R_t}\log(q/p)\). Interior optimality gives \(\psi'(t^*)=0\). Expanding the two KL divergences from \(R_{t^*}\) to \(P\) and \(Q\) shows their difference is exactly \(\mathbb E_{R_{t^*}}\log(q/p)\).
\end{proof}

### Geometric interpretation

The Chernoff point is where the exponential geodesic meets a decision boundary of equal divergence.

\begin{remark}\label{remark-geometric-interpretation}
This picture is especially clean in exponential families, where the Chernoff path is a straight line in natural parameters and the optimizing point balances normal directions to likelihood-ratio level sets.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Exponential interpolation between two laws

For mutually dominated \(P,Q\), define
\[
Z(s)=\int p^{1-s}q^s\,\mathrm{d}\mu,\qquad
\psi(s)=\log Z(s),\qquad 0\le s\le1,
\]
and the exponential arc
\[
r_s(x)=\exp\{(1-s)\log p(x)+s\log q(x)-\psi(s)\}.
\]
Hölder's inequality gives \(Z(s)\le1\); \(\psi\) is convex.

\begin{proposition}\label{proposition-exponential-interpolation-between-two-laws}
Assume the common positive support has positive measure and \(0<s<1\). Interpret nonconstancy on that overlap almost everywhere.
\[
\psi'(s)=E_{R_s}\log\frac qp,\qquad
\psi''(s)=\operatorname{Var}_{R_s}\!\left(\log\frac qp\right)\ge0.
\]
If \(\log(q/p)\) is nonconstant, the minimizer \(s^*\) is unique whenever it is
interior and satisfies \(E_{R_{s^*}}\log(q/p)=0\).
\end{proposition}

\begin{proof}\label{proof-3}
Write \(L=\log(q/p)\) on the overlap. Choose \(\delta>0\) with \(s\pm2\delta\in(0,1)\). For \(|u-s|\le\delta\), the kernel \(pe^{uL}\) and its first two derivatives are dominated by
\(C_\delta p(e^{(s-2\delta)L}+e^{(s+2\delta)L})\), since \((1+|L|^2)e^{-\delta |L|}\) is bounded. Each term is integrable by Hölder. Off the overlap the kernel vanishes identically. For \(Z=\int pe^{sL}\) over the overlap, differentiation under the integral therefore gives \(Z'/Z=E_{R_s}L\) and \(Z''/Z=E_{R_s}L^2\). Differentiate \(\log Z\) twice to obtain the variance. If \(L\) varies on sets of positive tilted mass this variance is positive, hence the derivative is strictly increasing and vanishes at any interior minimum.
\end{proof}

### The Chernoff point is equidistant in KL

\begin{theorem}\label{theorem-the-chernoff-point-is-equidistant-in-kl}
If \(s^*\in(0,1)\) minimizes
\(\psi\), then
\[
C(P,Q)=-\psi(s^*)
=D(R_{s^*}\|P)=D(R_{s^*}\|Q).
\]
\end{theorem}

\begin{proof}\label{proof-4}
Since
\(\log(r_s/p)=s\log(q/p)-\psi(s)\),
\[
D(R_s\|P)=s\psi'(s)-\psi(s).
\]
Similarly,
\[
D(R_s\|Q)=-(1-s)\psi'(s)-\psi(s).
\]
At the minimizer \(\psi'(s^*)=0\), both equal \(-\psi(s^*)\).
\end{proof}

### Operational testing exponent

\begin{theorem}[Chernoff]\label{theorem-chernoff}
For testing
\(P^n\) versus \(Q^n\) with fixed positive prior probabilities, the minimum
Bayes error \(P_{e,n}^*\) satisfies
\[
\lim_{n\to\infty}-\frac1n\log P_{e,n}^*=C(P,Q)
=-\min_{0\le s\le1}\log\int p^{1-s}q^s\,\mathrm{d}\mu.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-chernoff}
Apply the [tilted likelihood argument](/notes/information-theory/information-hypothesis-testing/#theorem-chernoff-information-2) to the two product laws. It permits a common dominating measure and uses one-sided endpoint limits on the common positive support. Replacing \(s\) by \(1-s\) gives the integrand here. If the prior weights are \(a,b>0\), the pointwise weighted minimum lies between \(\min(a,b)\min(p^n,q^n)\) and \(\max(a,b)\min(p^n,q^n)\). Integrate and take negative normalized logarithms. The constant factors disappear, including the zero-error case by the infinite-exponent convention.
\end{proof}

Achievability follows by exponential tilting and large deviations of the
log-likelihood ratio; the matching converse changes measure to the Chernoff
point, under which the decision boundary has zero mean. At \(s=1/2\) the Bhattacharyya coefficient gives \(P_{e,n}^*\le\sqrt{ab}\exp(-nD_B)\) by bounding the weighted minimum by the geometric mean. The resulting distance \(D_B\) is a lower bound on the optimal exponent.

### Local Fisher approximation

For \(Q=P_{\theta+h}\) near \(P=P_\theta\),
\[
C(P_\theta,P_{\theta+h})
=\frac18h^\top I_\theta h+o(\|h\|^2),
\]
with \(s^*=1/2+o(1)\). Thus the Chernoff exponent locally measures one eighth
of squared Fisher length. Globally it follows the exponential arc and can
differ substantially from Fisher--Rao distance.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For probabilities \((0.8,0.2)\) and their reversal, the geometric midpoint normalizes to the uniform law. Symmetry and convexity minimize the overlap sum at exponent one half.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Compute the Chernoff information in nats.

\begin{hint}
Sum the square roots of the cross products.
\end{hint}

\begin{solution}
Each term is \(\sqrt{0.16}=0.4\). The sum is 0.8, giving \(-\log0.8\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 11 on the Chernoff exponent in binary testing.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
