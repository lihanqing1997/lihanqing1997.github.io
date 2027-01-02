---
layout: note-detail
breadcrumb_child_label_en: "9. Conditional probability and regular conditional distributions"
breadcrumb_child_label_fr: "9. Probabilité conditionnelle et lois conditionnelles régulières"
breadcrumb_child_label_zh: "9. 条件概率与正则条件分布"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/pushforward-measures-densities/"
note_next_url: "/notes/probability-theory/conditional-expectation/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Construct a conditional kernel and explain why null conditioning values require a choice of version.
{: .note-learning-goal}

Conditional probability is probability after observing information. Regular conditional distributions make this idea a measurable kernel rather than only an almost-sure identity.

### Conditioning on a sigma-field

Conditional probabilities are conditional expectations of indicators.

\begin{definition}\label{definition-conditioning-on-a-sigma-field}
For an event \(A\in\mathcal F\) and a sub-\(\sigma\)-field \(\mathcal G\), define
\[
P(A\mid\mathcal G)=\mathbb E[1_A\mid\mathcal G].
\]
It is a \(\mathcal G\)-measurable random variable, unique almost surely.
\end{definition}

### Regular conditional laws

A regular conditional distribution chooses versions consistently over all target sets.

\begin{theorem}\label{theorem-regular-conditional-laws}
If \(X\) takes values in a standard Borel space \(S\), then there exists a probability kernel \(K(\omega,B)\) such that \(K(\cdot,B)\) is \(\mathcal G\)-measurable, \(K(\omega,\cdot)\) is a probability measure, and \(K(\cdot,B)=P(X\in B\mid\mathcal G)\) a.s. for every \(B\in\mathcal B(S)\).
\end{theorem}

\begin{proof}
Use the standard Borel characterization by a measurable isomorphism onto a Borel subset \(D\subset[0,1]\), and write \(Z\) for the coded variable. For each rational \(q\), take the Radon–Nikodym derivative \(F_q\) of \(A\mapsto P(A,Z\le q)\) on \(\mathcal G\) relative to \(P|_{\mathcal G}\). The measure is dominated by \(P\), so \(0\le F_q\le1\) almost surely. Testing on the set where two versions violate their order proves \(F_q\le F_r\) almost surely for \(q<r\). Also \(F_q=0\) below zero and one at or above one.

For each rational \(q\), bounded convergence on every \(A\in\mathcal G\) gives \(\lim_m F_{q+1/m}=F_q\) almost surely by uniqueness. All these requirements are countable, so discard one measurable null set. Elsewhere \(F(t)=\inf_{q>t}F_q\) over rationals agrees at rational points and is right continuous because the indexing sets increase to all rationals above \(t\) as thresholds decrease to \(t\). Its limits are zero and one. Take its probability law by the cdf construction of Chapter 2, using a fixed point mass in \(D\) on the exceptional set.

For rational lower rays the resulting probabilities are measurable and satisfy the defining integral identity on every \(A\in\mathcal G\). Sets with both properties contain the whole line and are closed under complements and disjoint countable unions by monotone convergence. The pi-lambda theorem thus gives all Borel sets. In particular the mass of \(D\) equals one almost surely. Replace the law by the fixed point mass where this fails, then transport back through the inverse code.
\end{proof}

\begin{definition}\label{definition-regular-conditional-laws}
A probability kernel from \((T,\mathcal T)\) to \((S,\mathcal S)\) is a map \(K:T\times\mathcal S\to[0,1]\) such that \(K(t,\cdot)\) is a probability measure for every \(t\), and \(K(\cdot,B)\) is \(\mathcal T\)-measurable for every \(B\).
\end{definition}

\begin{theorem}[conditioning on a random variable]\label{theorem-conditioning-on-a-random-variable}
If both \(X\) and \(Y\) are standard Borel valued, then there is a kernel \(K(y,\mathrm{d}x)\), unique \(P_Y\)-almost everywhere, such that
\[
P(X\in A,Y\in B)
=\int_BK(y,A)\,P_Y(\mathrm{d}y).
\]
It is denoted \(P_{X\mid Y}(A\mid y)\).
\end{theorem}

\begin{proof}
Repeat the rational-ray construction on the state space of \(Y\) with base measure \(P_Y\). For each rational \(q\) differentiate \(B\mapsto P(Y\in B,Z\le q)\) relative to \(P_Y\), where \(Z\) codes \(X\). These measures are dominated by \(P_Y\), so every step above applies. The defining identity now gives the displayed formula. Any two kernels agree outside one \(P_Y\)-null set on all rational rays by uniqueness of their countably many derivatives. On its complement the two probability measures agree on every Borel set by the pi-lambda theorem.
\end{proof}

### Disintegration formula

Regular conditionals turn conditional expectations into integrals against kernels.

\begin{proposition}\label{proposition-disintegration-formula}
If \(K\) is a regular conditional law of \(X\) given \(\mathcal G\), then for nonnegative or integrable \(g\),
\[
\mathbb E[g(X)\mid\mathcal G](\omega)=\int_S g(x)\,K(\omega,\mathrm{d}x)
\]
for a suitable version.
\end{proposition}

\begin{proof}
For indicators \(g=1_B\), this is the defining property of \(K\). Linearity gives simple functions, monotone convergence gives nonnegative measurable functions, and positive-negative decomposition gives integrable functions.
\end{proof}

\begin{example}[Gaussian conditioning]\label{example-gaussian-conditioning}
If
\[
\begin{pmatrix}X\\Y\end{pmatrix}
\sim N\!\left(
\begin{pmatrix}\mu_X\\\mu_Y\end{pmatrix},
\begin{pmatrix}
\Sigma_{XX}&\Sigma_{XY}\\
\Sigma_{YX}&\Sigma_{YY}
\end{pmatrix}
\right)
\]
and \(\Sigma_{YY}\) is invertible, then
\[
X\mid(Y=y)\sim N\!\left(
\mu_X+\Sigma_{XY}\Sigma_{YY}^{-1}(y-\mu_Y),
\Sigma_{XX}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}
\right).
\]
Completing the square in the joint Gaussian density proves the formula. The conditional covariance is the Schur complement and does not depend on the observed value.
\end{example}

\begin{remark}\label{remark-disintegration-formula}
For a single event \(A\), \(P(A\mid\mathcal G)\) always exists as a Radon-Nikodym derivative. A regular conditional law asks for uncountably many eventwise versions to fit together into one countably additive measure for almost every conditioning value. That simultaneous choice can fail on arbitrary measurable spaces; the standard Borel hypothesis is the structural remedy.
\end{remark}

\begin{workedexample}[Changing one value]\label{application-9}
If \(Y\) is uniform on \([0,1]\) and \(X=Y\), the kernel \(\delta_y\) gives the joint mass of \(A,B\) as the length of \(A\cap B\). Replacing \(\delta_0\) by \(\delta_1\) changes no such integral since \(P_Y(\{0\})=0\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-9}
Let \(X\) be uniform on \([-1,1]\) and \(Y=|X|\). Find a kernel for \(X\) given \(Y\).

\begin{hint}
Split the defining integral into two half intervals.
\end{hint}

\begin{solution}
For \(y\in[0,1]\) use \((\delta_y+\delta_{-y})/2\). The law of \(Y\) is uniform there. Integrating the kernel on \(B\) gives \(\int_{B\cap[0,1]}(1_A(y)+1_A(-y))\,\mathrm{d}y/2\). Substituting \(x=-y\) in the second term yields precisely the joint probability. Outside the support choose \(\delta_0\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 4.
- Kallenberg, Foundations of Modern Probability, 2nd ed., Theorem 6.3, for regular conditional distributions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
