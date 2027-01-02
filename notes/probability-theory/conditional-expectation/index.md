---
layout: note-detail
breadcrumb_child_label_en: "10. Conditional expectation"
breadcrumb_child_label_fr: "10. Espérance conditionnelle"
breadcrumb_child_label_zh: "10. 条件期望"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/conditional-probability-regular-conditional-distributions/"
note_next_url: "/notes/probability-theory/modes-of-convergence/"
note_kind: chapter
note_chapter: 10
---
{% capture lesson %}

**Learning goal.** Verify a proposed conditional mean using its defining integrals and the tower property.
{: .note-learning-goal}

Conditional expectation is the central operator for probability with partial information. It is simultaneously an integral identity, an \(L^2\)-projection, and the algebra behind martingales.

### Defining identity

The defining property is equality of integrals over observed events.

\begin{definition}\label{definition-defining-identity}
For \(X\in L^1(\Omega,\mathcal F,P)\) and \(\mathcal G\subseteq\mathcal F\), \(\mathbb E[X\mid\mathcal G]\) is a \(\mathcal G\)-measurable integrable random variable \(Y\) such that
\[
\int_GY\,\mathrm{d}P=\int_GX\,\mathrm{d}P,\qquad G\in\mathcal G.
\]
\end{definition}

### Existence, uniqueness, and tower property

The operator is characterized by the defining identity.

\begin{theorem}\label{theorem-existence-uniqueness-and-tower-property}
Conditional expectation exists and is unique almost surely. It is linear, positive, contractive on \(L^p\) for \(1\le p\le\infty\), and if \(\mathcal H\subseteq\mathcal G\), then
\[
\mathbb E[\mathbb E[X\mid\mathcal G]\mid\mathcal H]=\mathbb E[X\mid\mathcal H].
\]
\end{theorem}

\begin{proof}
For \(X\ge0\), the measure
\[
\nu(A)=\int_AX\,\mathrm{d}P,\qquad A\in\mathcal G,
\]
is absolutely continuous with respect to \(P|_{\mathcal G}\). Radon-Nikodym gives a nonnegative density \(Y\). Apply this to \(X^+,X^-\) for integrable \(X\). If \(Y_1,Y_2\) are versions, then \(G=\{Y_1>Y_2\}\in\mathcal G\) and
\[
\int_G(Y_1-Y_2)\,\mathrm{d}P=0,
\]
forcing \(P(G)=0\); reverse the roles for uniqueness.

Linearity and positivity follow from the defining integrals and uniqueness. For \(p=\infty\), positivity applied to \(\|X\|_\infty\pm X\) bounds the absolute conditional mean by \(\|X\|_\infty\). For finite \(p\), conditional Jensen below (which uses only positivity and linearity) gives
\[
|\mathbb E[X\mid\mathcal G]|^p
\le\mathbb E[|X|^p\mid\mathcal G],
\]
so integration proves \(L^p\)-contractivity. If \(\mathcal H\subset\mathcal G\), the iterated conditional expectation is \(\mathcal H\)-measurable and has the same integrals as \(X\) on every \(H\in\mathcal H\), proving the tower property.
\end{proof}

\begin{theorem}[conditional Jensen]\label{theorem-conditional-jensen}
If \(\phi\) is convex and the variables involved are integrable, then
\[
\phi(\mathbb E[X\mid\mathcal G])
\le\mathbb E[\phi(X)\mid\mathcal G]
\quad\text{a.s.}
\]
\end{theorem}

\begin{proof}
Represent a finite convex function as the supremum of a countable collection of affine minorants with rational coefficients:
\[
\phi(x)=\sup_k(a_kx+b_k).
\]
For each \(k\),
\[
a_k\mathbb E[X\mid\mathcal G]+b_k
=\mathbb E[a_kX+b_k\mid\mathcal G]
\le\mathbb E[\phi(X)\mid\mathcal G].
\]
Take the supremum over \(k\).
\end{proof}

### Pull-out and projection properties

Measurable factors known under \(\mathcal G\) can be pulled out of conditioning.

\begin{proposition}\label{proposition-pull-out-and-projection-properties}
If \(Z\) is bounded and \(\mathcal G\)-measurable, then
\[
\mathbb E[ZX\mid\mathcal G]=Z\mathbb E[X\mid\mathcal G].
\]
If \(X\in L^2\), then \(\mathbb E[X\mid\mathcal G]\) is the orthogonal projection of \(X\) onto \(L^2(\mathcal G)\).
\end{proposition}

\begin{proof}
For indicators \(Z=1_G\), the pull-out identity follows from the defining integral identity on sets in \(\mathcal G\). Simple approximation and bounded convergence give bounded \(Z\). In \(L^2\), for every \(Y\in L^2(\mathcal G)\), the pull-out identity gives \(\mathbb E[(X-\mathbb E[X\mid\mathcal G])Y]=0\), which is exactly orthogonality to the closed subspace \(L^2(\mathcal G)\).
\end{proof}

\begin{proposition}[independence and conditioning]\label{proposition-independence-and-conditioning}
If \(X\in L^1\) is independent of \(\mathcal G\), then
\[
\mathbb E[X\mid\mathcal G]=\mathbb EX
\quad\text{a.s.}
\]
More generally, if \(X\) and \(Y\) are independent and \(h(X,Y)\) is integrable, then
\[
\mathbb E[h(X,Y)\mid Y]
=\psi(Y),
\qquad
\psi(y)=\mathbb E[h(X,y)].
\]
\end{proposition}

\begin{proof}
For \(G\in\mathcal G\), independence gives
\[
\mathbb E[X\mathbf1_G]=\mathbb EX\,P(G),
\]
first for bounded \(X\) and then by truncation. Thus the constant \(\mathbb EX\) satisfies the defining identity. For the second statement, verify
\[
\mathbb E[h(X,Y)g(Y)]=\mathbb E[\psi(Y)g(Y)]
\]
for bounded measurable \(g\) using the product law and Fubini.
\end{proof}

\begin{corollary}[variance decomposition]\label{corollary-variance-decomposition}
For \(X\in L^2\),
\[
\operatorname{Var}(X)
=\mathbb E[\operatorname{Var}(X\mid\mathcal G)]
+\operatorname{Var}(\mathbb E[X\mid\mathcal G]).
\]
\end{corollary}

\begin{proof}
Write
\[
X-\mathbb EX
=\bigl(X-\mathbb E[X\mid\mathcal G]\bigr)
+\bigl(\mathbb E[X\mid\mathcal G]-\mathbb EX\bigr).
\]
The two terms are orthogonal in \(L^2\), because the second is \(\mathcal G\)-measurable. Pythagoras gives the formula.
\end{proof}

\begin{remark}[Doob-Dynkin lemma]\label{remark-doob-dynkin-lemma}
Conditioning on \(Y\) means conditioning on \(\sigma(Y)\). If \(Y\) takes values in a standard Borel space, every \(\sigma(Y)\)-measurable random variable \(Z\) has a representation \(Z=g(Y)\) for some measurable \(g\), unique \(P_Y\)-almost everywhere.
\end{remark}

\begin{workedexample}[A coarse observation]\label{application-10}
For a fair die \(X\), observing parity leaves three equally likely faces. The odd mean is three and the even mean four. Their average \(3.5\) recovers \(EX\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-10}
Compute the variance explained by parity and the residual variance.

\begin{hint}
Use the variance of the two conditional means.
\end{hint}

\begin{solution}
The means three and four each differ from \(3.5\) by \(1/2\), so explained variance is \(1/4\). Within either group deviations are \(-2,0,2\), giving variance \(8/3\). Their sum \(35/12\) agrees with \(91/6-(7/2)^2\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 4.
- Williams, Probability with Martingales, Chapter 9, for conditional expectation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
