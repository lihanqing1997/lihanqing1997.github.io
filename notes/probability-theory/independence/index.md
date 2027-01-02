---
layout: note-detail
breadcrumb_child_label_en: "4. Product spaces, independence, and Fubini-Tonelli"
breadcrumb_child_label_fr: "4. Produits, indépendance et Fubini-Tonelli"
breadcrumb_child_label_zh: "4. 乘积空间、独立性与富比尼-托内利"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/distributions-random-variables/"
note_next_url: "/notes/probability-theory/expected-value/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Test independence on generators and distinguish joint from pairwise independence.
{: .note-learning-goal}

Independence is factorization of joint probabilities. Measure theory makes it possible to state independence for events, sigma-fields, random variables, and stochastic processes using the same product principle.

### Independence of sigma-fields

The cleanest definition is made at the level of information.

\begin{definition}\label{definition-independence-of-sigma-fields}
\(\sigma\)-fields \(\mathcal G_i\subseteq\mathcal F\) are independent if for every finite set of indices and every \(G_i\in\mathcal G_i\),
\[
P\left(\bigcap_iG_i\right)=\prod_iP(G_i).
\]
Random variables are independent when their generated \(\sigma\)-fields are independent.
\end{definition}

\begin{proposition}\label{proposition-independence-of-sigma-fields}
If \(X_1,\ldots,X_n\) are independent and \(f_i\) are measurable, then \(f_1(X_1),\ldots,f_n(X_n)\) are independent. If the product is integrable, then
\[
\mathbb E\prod_{i=1}^nf_i(X_i)
=\prod_{i=1}^n\mathbb E f_i(X_i).
\]
\end{proposition}

\begin{proof}
Since
\[
\sigma(f_i(X_i))\subset\sigma(X_i),
\]
the event-factorization definition immediately preserves independence. For nonnegative \(f_i\), the expectation factorization follows first for indicators, then simple functions, then measurable functions by monotone convergence. Integrable signed products follow by positive and negative parts under the stated integrability.
\end{proof}

### Checking on generators

Independence does not need to be checked on every measurable set.

\begin{theorem}\label{theorem-checking-on-generators}
If \(\mathcal C_i\) are pi-systems with \(\sigma(\mathcal C_i)=\mathcal G_i\), and the factorization identity holds for all finite choices \(C_i\in\mathcal C_i\), then \(\mathcal G_i\) are independent.
\end{theorem}

\begin{proof}
For two classes, fix \(C_1\) and collect all \(G_2\) for which \(P(C_1\cap G_2)=P(C_1)P(G_2)\). This is a lambda-system containing \(\mathcal C_2\), hence contains \(\mathcal G_2\). Then fix \(G_2\) and repeat in the first coordinate. For any finite list first adjoin the whole space to every generator, which preserves factorization since shorter lists are allowed. Enlarge one coordinate at a time. With the others fixed, their intersection \(B\) has probability equal to their product by setting the free coordinate to the whole space. Thus the required identity is \(P(B\cap A)=P(B)P(A)\). This holds on the current generator and extends by the same Dynkin argument. Repeating through the list proves the claim.
\end{proof}

### Products and Fubini-Tonelli

Independence turns joint laws into product measures and makes iterated integration valid.

\begin{proposition}\label{proposition-products-and-fubini-tonelli}
If \(X\) and \(Y\) are independent with laws \(\mu\) and \(\nu\), then the joint law of \((X,Y)\) is \(\mu\otimes\nu\). Consequently, for nonnegative or integrable \(g\),
\[
\mathbb E[g(X,Y)]=\int\!\!\int g(x,y)\,\mu(\mathrm{d}x)\nu(\mathrm{d}y).
\]
\end{proposition}

\begin{proof}
The rectangle identity follows from independence:
\(P((X,Y)\in A\times B)=P(X\in A)P(Y\in B)=\mu(A)\nu(B)\).
Rectangles generate the product \(\sigma\)-field, so uniqueness of product measures gives the joint law. The integral identity is Tonelli's theorem for nonnegative \(g\) and Fubini's theorem for integrable \(g\).
\end{proof}

\begin{example}[pairwise but not mutual independence]\label{example-pairwise-but-not-mutual-independence}
Let \(U,V\) be independent fair bits and define addition modulo \(2\) by
\[
X=U,\qquad Y=V,\qquad Z=U\oplus V.
\]
Each pair is independent: for example, fixing \(U=u\), the map \(V\mapsto U\oplus V\) remains a fair bit. But
\[
X\oplus Y\oplus Z=0
\]
surely, and
\[
P(X=0,Y=0,Z=0)=\frac14\ne\frac18
=P(X=0)P(Y=0)P(Z=0).
\]
Pairwise factorization does not imply mutual factorization.
\end{example}

\begin{proposition}[independence from a joint density]\label{proposition-independence-from-a-joint-density}
If \((X,Y)\) has joint density \(p_{X,Y}\) and marginal densities \(p_X,p_Y\), then
\[
X\perp Y
\quad\Longleftrightarrow\quad
p_{X,Y}(x,y)=p_X(x)p_Y(y)
\quad\text{for Lebesgue-a.e. }(x,y).
\]
\end{proposition}

\begin{proof}
The factorized density integrates over every rectangle \(A\times B\) to \(P_X(A)P_Y(B)\), so rectangle uniqueness gives independence. Conversely, independence says the joint law is \(P_X\otimes P_Y\); its Radon-Nikodym derivative with respect to product Lebesgue measure is \(p_Xp_Y\). Uniqueness of densities gives the a.e. identity.
\end{proof}

\begin{workedexample}[Parity of fair bits]\label{application-4}
For independent fair bits \(U,V\), put \(W=(U+V)\bmod 2\). Each pair determines both original bits, so its four outcomes are equiprobable. Yet the triple is zero with probability \(1/4\), twice the product \(1/8\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-4}
Are \(U\) and \(V\) independent conditional on \(W=0\)?

\begin{hint}
List the surviving pairs.
\end{hint}

\begin{solution}
Only \(00,11\) remain, each with conditional mass \(1/2\). Each marginal is fair, but the conditional probability of \(00\) is \(1/2\) rather than the product \(1/4\). Conditioning has introduced dependence.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 1.
- Kallenberg, Foundations of Modern Probability, 2nd ed., Chapter 3, for independence.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
