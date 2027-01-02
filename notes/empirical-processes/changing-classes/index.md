---
layout: note-detail
breadcrumb_child_label_en: "17. Changing classes"
breadcrumb_child_label_fr: "17. Classes variables"
breadcrumb_child_label_zh: "17. 变化函数类"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/concentration-inequalities/"
note_next_url: "/notes/empirical-processes/multiplier-empirical-processes/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Track a growing class relative to sample size.
{: .note-learning-goal}

A fixed Donsker class is sufficient for many asymptotic arguments, but modern estimators naturally generate classes \(\mathcal F_n\) that shrink, grow, or depend on a drifting law. The complexity, envelope, and variance must then be tracked as sequences rather than hidden inside an \(O(1)\) statement.

### Triangular empirical processes

\begin{definition}\label{definition-triangular-empirical-processes}
In row \(n\), let
\(X_{n1},\ldots,X_{nn}\) be independent with common law \(P_n\), and let \(\mathcal F_n\) be a class of measurable functions. The row empirical process is
\[
\mathbb G_{n,P_n}f
=
\frac1{\sqrt n}\sum_{i=1}^n\{f(X_{ni})-P_nf\},
\qquad f\in\mathcal F_n.
\]
\end{definition}

There are three distinct sources of change:

\[
\begin{array}{c|c}
\text{source}&\text{typical example}\\ \hline
\mathcal F_n\downarrow&\text{local neighborhoods around a target},\\
\mathcal F_n\uparrow&\text{sieves, dictionaries, or growing model dimension},\\
P_n\to P&\text{local alternatives or drifting data-generating laws}.
\end{array}
\]

### A finite-dimensional triangular-array limit

\begin{theorem}\label{theorem-a-finite-dimensional-triangular-array-limit}
Let \(f_{n1},\ldots,f_{nk}\in L_2(P_n)\). Suppose
\[
P_n\{(f_{nj}-P_nf_{nj})(f_{n\ell}-P_nf_{n\ell})\}
\longrightarrow\Sigma_{j\ell}
\]
and, for every \(\eta>0\),
\[
P_n\!\left[
\|Y_n\|_2^2
1\{\|Y_n\|_2>\eta\sqrt n\}
\right]\longrightarrow0,
\]
where
\(Y_n=(f_{n1}-P_nf_{n1},\ldots,f_{nk}-P_nf_{nk})^\top\).
Then
\[
(\mathbb G_{n,P_n}f_{n1},\ldots,\mathbb G_{n,P_n}f_{nk})
\rightsquigarrow N_k(0,\Sigma).
\]
\end{theorem}

\begin{proof}\label{proof-1}
For every \(a\in\mathbb R^k\), the scalar triangular array
\(n^{-1/2}a^\top Y_n(X_{ni})\) has total variance tending to
\(a^\top\Sigma a\). Its Lindeberg condition follows from
\(|a^\top Y_n|\leq\|a\|_2\|Y_n\|_2\). The Lindeberg–Feller theorem and Cramér–Wold device give the result. \(\square\)
\end{proof}

Uniform convergence needs, in addition, a common index space or an embedding that lets one compare coordinates across rows. For scalar goals such as \(\|\mathbb G_{n,P_n}\|_{\mathcal F_n}\), a changing-class maximal inequality is often enough.

### Shrinking classes inside a Donsker class

\begin{theorem}\label{theorem-shrinking-classes-inside-a-donsker-class}
Let \(\mathcal F\) be \(P\)-Donsker and let
\(\mathcal F_n\subset\mathcal F\). If
\[
\sup_{f,g\in\mathcal F_n}\rho_P(f,g)\longrightarrow0,
\]
then
\[
\sup_{f,g\in\mathcal F_n}
|\mathbb G_nf-\mathbb G_ng|
\xrightarrow{p}0.
\]
If, in addition, some \(f_n\in\mathcal F_n\) satisfies
\(\rho_P(f_n,0)\to0\) and \(P f_n=0\), then
\[
\|\mathbb G_n\|_{\mathcal F_n}=o_p(1).
\]
\end{theorem}

\begin{proof}\label{proof-2}
Donsker convergence implies asymptotic \(\rho_P\)-equicontinuity. The first display follows by evaluating its modulus at the diameter of \(\mathcal F_n\). For the second,
\[
\sup_{f\in\mathcal F_n}|\mathbb G_nf|
\leq|\mathbb G_nf_n|
+\sup_{f\in\mathcal F_n}|\mathbb G_n(f-f_n)|.
\]
The second term is \(o_p(1)\); the first has variance \(\rho_P(f_n,0)^2\to0\), hence tends to zero by Chebyshev's inequality. \(\square\)
\end{proof}

\begin{example}[local parametric increments]\label{example-local-parametric-increments}
Suppose
\[
|f_\theta-f_{\theta_0}|
\leq L\|\theta-\theta_0\|,
\qquad PL^2<\infty,
\]
and the local parametric class is Donsker. For any \(r_n\downarrow0\),
\[
\sup_{\|\theta-\theta_0\|\leq r_n}
|\mathbb G_n(f_\theta-f_{\theta_0})|
=o_p(1).
\]
If differentiability is stronger, one can rescale the class by \(r_n^{-1}\) and obtain a nondegenerate linear Gaussian limit instead of a vanishing one.
\end{example}

### Growing classes and sieve dimension

\begin{proposition}\label{proposition-growing-classes-and-sieve-dimension}
Suppose \(\mathcal F_n\) has envelope \(F_n\), \(P F_n^2<\infty\), and
\[
\sup_QN\!\left(
\varepsilon\|F_n\|_{Q,2},
\mathcal F_n,L_2(Q)
\right)
\leq(A_n/\varepsilon)^{v_n}.
\]
Then
\[
E^*\|\mathbb G_n\|_{\mathcal F_n}
\lesssim
\|F_n\|_{P,2}
\sqrt{v_n\log(A_n+1)}.
\]
In particular,
\[
\|P_n-P\|_{\mathcal F_n}
=
O_p\!\left(
\|F_n\|_{P,2}
\sqrt{\frac{v_n\log(A_n+1)}{n}}
\right).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-growing-classes-and-sieve-dimension}
Take measurable classes as in the uniform entropy inequality with \(v_n\ge1\), \(A_n\ge1\). Append zero, which increases covering numbers by at most a factor of two. The log count is then at most \(\log 2+v_n\log A_n+v_n\log(1/\varepsilon)\). The square root of the last term integrates to a constant times \(\sqrt{v_n}\) on \((0,1)\). The [uniform entropy bound](/notes/empirical-processes/entropy-and-maximal-inequalities/#theorem-uniform-entropy-inequality) gives the expected norm bound. Divide by \(\sqrt n\) and apply Markov's inequality to get the asserted stochastic order.
\end{proof}

For a bounded \(k_n\)-dimensional linear sieve, \(v_n\asymp k_n\). Uniform consistency therefore requires roughly
\(k_n/n\to0\), with logarithmic corrections depending on the parameter geometry. Asymptotic linearity usually requires a stronger condition because products of estimation errors and empirical fluctuations must also vanish.

\begin{example}[series regression]\label{example-series-regression}
Let
\(f_\theta(x)=\theta^\top b_{k_n}(x)\), \(\|\theta\|_2\leq B\), and
\(\sup_x\|b_{k_n}(x)\|_2\leq\zeta_{k_n}\). Then
\[
\log N(\varepsilon B\zeta_{k_n},\mathcal F_n,L_2(Q))
\lesssim k_n\log(1/\varepsilon).
\]
The stochastic term grows like
\(\zeta_{k_n}\sqrt{k_n/n}\); the approximation bias decreases with \(k_n\). Choosing \(k_n\) is therefore a bias–complexity balance.
\end{example}

### Lindeberg control for changing envelopes

\begin{lemma}\label{lemma-lindeberg-control-for-changing-envelopes}
Let \(F_n\) envelope \(\mathcal F_n\). A necessary safeguard for Gaussian scaling is
\[
P_nF_n^2\,1\{F_n>\eta\sqrt n\}\longrightarrow0
\qquad\text{for every }\eta>0.
\]
It holds, for example, if \(\sup_nP_nF_n^{2+\delta}<\infty\) for some \(\delta>0\).
\end{lemma}

\begin{proof}[Proof of the sufficient condition.]\label{proof-3}
On
\(\{F_n>\eta\sqrt n\}\),
\[
F_n^2\leq
\frac{F_n^{2+\delta}}{(\eta\sqrt n)^\delta}.
\]
Taking \(P_n\)-expectations gives an \(O(n^{-\delta/2})\) bound. \(\square\)
\end{proof}

### Drifting laws and local alternatives

\begin{proposition}\label{proposition-drifting-laws-and-local-alternatives}
Suppose the one-observation laws \(P_n\ll P\) admit the local expansion with \(h\in L_2(P)\)
\[
\frac{\mathrm{d}P_n}{\mathrm{d}P}
=1+n^{-1/2}h+r_n,
\qquad
\sqrt n\,\|r_n\|_{L_2(P)}\to0,
\qquad Ph=0.
\]
For each \(f\in L_2(P)\),
\[
\sqrt n(P_nf-Pf)\longrightarrow P(fh).
\]
Hence, if the empirical process has the same tight Gaussian fluctuation under \(P_n\),
\[
\sqrt n(P_n^{\mathrm{emp}}-P)f
=
\mathbb G_{n,P_n}f+\sqrt n(P_n-P)f
\rightsquigarrow
\mathbb G_Pf+P(fh).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-drifting-laws-and-local-alternatives}
Integrating the expansion against \(f\) gives the drift \(P(fh)\) plus \(\sqrt nP(fr_n)\). Cauchy–Schwarz bounds the latter in absolute value by \(\|f\|_{P,2}\sqrt n\|r_n\|_{P,2}\to0\). Add the assumed centered fluctuation and apply Slutsky. A process-level conclusion also requires uniform drift control, for instance a uniform bound on \(\|f\|_{P,2}\).

For bounded \(f\), an \(L_1\) remainder suffices. For unbounded \(f\) consider the uniform law on \((0,1)\), \(h=0\), \(f(x)=x^{-1/4}\) and \(r_n=n^{-1}(n^2 1_{(0,n^{-2})}-1)\). The proposed density is nonnegative and integrates to one. Here \(\sqrt nP|r_n|\le2/\sqrt n\) and \(Pf^2=2\), yet \(\sqrt nP(fr_n)=\tfrac43(1-1/\sqrt n)\) by integrating \(x^{-1/4}\). The drift does not vanish.
\end{proof}

Local alternatives add a deterministic drift to the null Gaussian process. This is the process-level origin of nontrivial local asymptotic power. The entropy controls must remain uniform over the drifting laws; pointwise Donsker results at \(P\) alone do not automatically provide that uniformity.

### A changing-class checklist

Every triangular argument should identify, explicitly, the sequence of canonical variances, the entropy bound and its dependence on \(n\), the envelope tail condition, and the scale required by the final remainder. A statement such as “\(\mathcal F_n\) is Donsker” is generally meaningless unless the common state space and limiting covariance have been specified.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(N_n=e^{\sqrt n}\) bounded candidates up to rounding, the maximum deviation bound scales as \(\sqrt{\log N_n/n}=n^{-1/4}\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace \(N_n\) by \(e^{cn}\) for fixed \(c>0\).

\begin{hint}
Substitute into the bound.
\end{hint}

\begin{solution}
The bound scales as \(\sqrt c\), so this argument gives no vanishing error. Identical functions would still behave like one candidate.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §2.11 on changing classes of functions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
