---
layout: note-detail
breadcrumb_child_label_en: "52. Girsanov theorem and change of measure"
breadcrumb_child_label_fr: "52. Théorème de Girsanov et changement de mesure"
breadcrumb_child_label_zh: "52. 吉尔萨诺夫定理与测度变换"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/applications-ito-formula/"
note_next_url: "/notes/probability-theory/stochastic-differential-equations/"
note_kind: chapter
note_chapter: 52
---
{% capture lesson %}

**Learning goal.** Determine the drift sign under exponential tilting and verify that the density preserves total mass.
{: .note-learning-goal}

Girsanov's theorem is likelihood reweighting on path space. A stochastic exponential defines a new probability, and the covariation between that density process and a martingale becomes the martingale's new drift. Quadratic variation is unchanged, so a drift-corrected Brownian motion remains Brownian under the tilted law.

### Density processes and Bayes' formula

\begin{definition}\label{definition-density-processes-and-bayes-formula}
Let \(\theta\) be progressively measurable with
\(\int_0^T\theta_s^2\,\mathrm{d} s<\infty\) almost surely. Define
\[
Z_t
=
\mathcal E\!\left(\int\theta\,\mathrm{d}B\right)_t
=
\exp\!\left\{
\int_0^t\theta_s\,\mathrm{d}B_s
-\frac12\int_0^t\theta_s^2\,\mathrm{d} s
\right\}.
\]
It satisfies
\[
\mathrm{d}Z_t=Z_t\theta_t\,\mathrm{d}B_t,\qquad Z_0=1.
\]
\end{definition}

\begin{proposition}[conditional Bayes formula]\label{proposition-conditional-bayes-formula}
Suppose \(Z\) is a positive martingale with
\(\mathbb EZ_T=1\), and define \(Q\) on \(\mathcal F_T\) by
\[
\frac{\mathrm{d}Q}{\mathrm{d}P}=Z_T.
\]
Then \(Z_t=\mathbb E_P[Z_T\mid\mathcal F_t]\), and for every \(Q\)-integrable \(Y\),
\[
\mathbb E_Q[Y\mid\mathcal F_t]
=
\frac{\mathbb E_P[Z_TY\mid\mathcal F_t]}{Z_t}
\quad Q\text{-almost surely}.
\]
\end{proposition}

\begin{proof}
The first identity is the martingale terminal-value representation. For \(A\in\mathcal F_t\),
\[
\mathbb E_Q[1_AY]
=\mathbb E_P[Z_T1_AY]
=\mathbb E_P[
1_A\mathbb E_P(Z_TY\mid\mathcal F_t)].
\]
Since \(\mathrm{d}Q=Z_t\,\mathrm{d}P\) on \(\mathcal F_t\), the last expression equals the \(Q\)-integral of the displayed ratio over \(A\).
\end{proof}

### Girsanov's theorem

\begin{theorem}\label{theorem-girsanov-s-theorem}
Assume \(Z\) above is a true martingale on \([0,T]\), and let
\(\mathrm{d}Q=Z_T\,\mathrm{d}P\). Then
\[
W_t=B_t-\int_0^t\theta_s\,\mathrm{d} s,
\qquad0\le t\le T,
\]
is a Brownian motion under \(Q\).
\end{theorem}

\begin{proof}
First localize so all stochastic integrals are true martingales. Ito's product formula gives
\[
\mathrm{d}(Z_tW_t)
=
W_t\,\mathrm{d}Z_t+Z_t\,\mathrm{d}W_t
+\mathrm{d}[Z,W]_t.
\]
Here
\[
\mathrm{d}W_t=\mathrm{d}B_t-\theta_t\,\mathrm{d} t,
\qquad
\mathrm{d}[Z,W]_t=\mathrm{d}[Z,B]_t=Z_t\theta_t\,\mathrm{d} t.
\]
The drift terms cancel, so \(ZW\) is a \(P\)-local martingale. Conditional Bayes' formula then shows \(W\) is a \(Q\)-local martingale. Its paths are continuous and
\[
[W]_t=[B]_t=t,
\]
because subtracting finite variation does not change quadratic variation. Levy's characterization of Brownian motion says that a continuous local martingale starting at zero with bracket \(t\) is Brownian. Remove localization using that \(Z\) is a true density martingale.
\end{proof}

\begin{theorem}[multidimensional form]\label{theorem-multidimensional-form}
Let \(B\) be \(d\)-dimensional Brownian motion and
\(\theta_t\in\mathbb R^d\) predictable with \(\int_0^T\|\theta_s\|^2\,\mathrm{d}s<\infty\) almost surely. If
\[
Z_t
=
\exp\!\left\{
\int_0^t\theta_s^\top\mathrm{d}B_s
-\frac12\int_0^t\|\theta_s\|^2\,\mathrm{d} s
\right\}
\]
is a martingale, then under
\(\mathrm{d}Q=Z_T\,\mathrm{d}P\),
\[
W_t=B_t-\int_0^t\theta_s\,\mathrm{d} s
\]
is standard \(d\)-dimensional Brownian motion.
\end{theorem}

\begin{proof}
For each coordinate \(i\), \(\mathrm{d}[Z,B^i]_t=Z_t\theta_t^i\,\mathrm{d}t\) by the bracket formula. This cancels the drift in \(Z_t\,\mathrm{d}W_t^i\), so \(ZW^i\) is a local martingale. Stop \(W\) on reaching norm \(m\). The product of \(Z\) with each stopped coordinate remains a local martingale by the same cancellation until stopping and the martingale differential of \(Z\) thereafter. Its absolute value is bounded by \(m Z_t\), a uniformly integrable family over stopping times since \(Z_t=E[Z_T\mid\mathcal F_t]\). Hence this product is a true martingale. Bayes' identity transfers the stopped coordinate martingale property to \(Q\). Let \(m\) increase. Finite-variation shifts preserve \([W^i,W^j]_t=1_{\{i=j\}}t\). The multidimensional Lévy characterization now gives Brownian motion under \(Q\).
\end{proof}

### Novikov's criterion

\begin{theorem}[Novikov]\label{theorem-novikov}
If
\[
\mathbb E\exp\!\left\{
\frac12\int_0^T\theta_s^2\,\mathrm{d} s
\right\}<\infty,
\]
then \(Z\) is a uniformly integrable martingale on \([0,T]\).
\end{theorem}

\begin{proof}
Write \(M=\int\theta\,\mathrm{d}B\), \(A=[M]\) and \(Z^{(a)}=\exp(aM-a^2 A/2)\). For \(0<a<1\) and any stopping time \(\tau\le T\), Hölder gives
\[
E[1_D Z^{(a)}_\tau]
=E[1_D Z_\tau^a e^{a(1-a)A_\tau/2}]
\le (EZ_\tau)^a (E[1_D e^{a A_T/2}])^{1-a}.
\]
Here \(EZ_\tau\le1\) since the positive local martingale is a supermartingale. The right side tends uniformly to zero as \(P(D)\to0\) by the assumed integrability. Taking \(D=\{Z^{(a)}_\tau>K\}\), whose probability is at most \(1/K\) by the same supermartingale argument, proves uniform integrability. Thus stopped localizing identities pass to the limit and \(EZ^{(a)}_T=1\).

Use the inequality again with \(D=\Omega,\tau=T\). It gives \(1\le(EZ_T)^a(Ee^{A_T/2})^{1-a}\). Let \(a\uparrow1\) to get \(EZ_T\ge1\). Supermartingale expectations cannot increase, so all equal one. Every conditional supermartingale inequality is therefore equality, and \(Z_t=E[Z_T\mid\mathcal F_t]\) proves uniform integrability.
\end{proof}

\begin{remark}\label{remark-novikov-s-criterion}
Novikov is sufficient, not necessary. Kazamaki's criterion and direct uniform-integrability arguments can establish the martingale property when Novikov fails. Defining \(Q\) without first verifying
\(\mathbb EZ_T=1\) can produce only a subprobability.
\end{remark}

### Constant drift as a likelihood ratio

\begin{example}\label{example-constant-drift-as-a-likelihood-ratio}
For constant \(\theta\),
\[
Z_T=e^{\theta B_T-\theta^2T/2}.
\]
Under \(Q\), \(B_t=W_t+\theta t\), so \(Q\) is the law of Brownian motion with drift \(\theta\) relative to Wiener measure. The log-likelihood is
\[
\log\frac{\mathrm{d}Q}{\mathrm{d}P}
=\theta B_T-\frac12\theta^2T.
\]
Under \(Q\),
\[
D_{\mathrm{KL}}(Q\|P)
=\mathbb E_Q\log\frac{\mathrm{d}Q}{\mathrm{d}P}
=\frac12\theta^2T.
\]
Thus path-space information accumulates linearly in time, exactly as Fisher information does in a Gaussian location experiment.
\end{example}

### Changing drift in an SDE

\begin{proposition}\label{proposition-changing-drift-in-an-sde}
If under \(P\),
\[
\mathrm{d}X_t=b_t\,\mathrm{d} t+\sigma_t\,\mathrm{d}B_t,
\]
then under the Girsanov measure above,
\[
\mathrm{d}X_t=(b_t+\sigma_t\theta_t)\,\mathrm{d} t
+\sigma_t\,\mathrm{d}W_t.
\]
Girsanov changes drift but not diffusion coefficient or quadratic variation.
\end{proposition}

\begin{proof}
Under \(Q\), \(B_t=W_t+\int_0^t\theta_s\,\mathrm{d}s\). Substitute into the integral equation. Linearity and associativity give \(\int\sigma\,\mathrm{d}B=\int\sigma\,\mathrm{d}W+\int\sigma\theta\,\mathrm{d}s\). The last integral exists by Cauchy–Schwarz on finite horizons. Equivalent laws preserve convergence in probability of the defining elementary sums. The extra finite-variation term has zero continuous quadratic variation.
\end{proof}

\begin{workedexample}[A deterministic drift shift]\label{application-52}
For constant \(\theta=2\) on \([0,1]\), \(Z_1=e^{2B_1-2}\) has mean one by the normal transform. Under \(Q\), \(B_1=W_1+2\sim N(2,1)\). This matches completing the square in the tilted normal density.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-52}
Which constant tilt removes drift three from \(X_t=3t+2B_t\)?

\begin{hint}
Set the new drift equal to zero.
\end{hint}

\begin{solution}
Solve \(3+2\theta=0\), giving \(\theta=-3/2\). On every finite horizon Novikov holds since the exponential moment equals \(e^{9T/8}\). Under the tilted law \(X_t=2W_t\) with unchanged bracket \(4t\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Karatzas and Shreve, *Brownian Motion and Stochastic Calculus*, 2nd ed., Chapter 3.
- Revuz and Yor, Continuous Martingales and Brownian Motion, Chapter VIII, for changes of law.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
