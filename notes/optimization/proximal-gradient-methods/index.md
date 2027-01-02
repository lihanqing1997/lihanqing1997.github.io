---
layout: note-detail
breadcrumb_child_label_en: "22. Proximal gradient methods"
breadcrumb_child_label_fr: "22. Méthodes de gradient proximal"
breadcrumb_child_label_zh: "22. 近端梯度方法"
note_back_url: "/notes/optimization/"
note_prev_url: "/notes/optimization/proximal-maps-moreau-envelopes/"
note_next_url: "/notes/optimization/splitting-methods-admm/"
note_kind: chapter
note_chapter: 22
---
{% capture lesson %}

**Learning goal.** Combine gradient and threshold steps.
{: .note-learning-goal}

Composite optimization separates a differentiable loss from a nonsmooth
penalty or constraint. Proximal gradient linearizes only the smooth term and
keeps the nonsmooth term exact.

### The proximal quadratic model

Let
\[
F(x)=f(x)+g(x),
\]
where \(f\) is convex and \(L\)-smooth and \(g\) is proper, closed, and convex.
At \(x\), define
\[
Q_L(z;x)
=f(x)+\langle\nabla f(x),z-x\rangle
+\frac L2\|z-x\|^2+g(z).
\]
Smoothness gives \(F(z)\le Q_L(z;x)\).

\begin{definition}\label{definition-the-proximal-quadratic-model}
The proximal-gradient
update is
\[
x^+=\operatorname*{arg\,min}_zQ_L(z;x)
=\operatorname{prox}_{g/L}
\left(x-\frac1L\nabla f(x)\right).
\]
The gradient mapping is
\(G_L(x)=L(x-x^+)\).
\end{definition}

\begin{proposition}[Composite stationarity]\label{proposition-composite-stationarity}
\(G_L(x)=0\) if and only if
\(0\in\nabla f(x)+\partial g(x)\), equivalently \(x\) minimizes \(F\).
\end{proposition}

\begin{proof}
Proximal optimality gives
\[
0\in\nabla f(x)+L(x^+-x)+\partial g(x^+).
\]
If \(x^+=x\), this is the composite Fermat rule. Conversely, the Fermat
rule makes \(x\) the unique minimizer of the strongly convex model, so
\(x^+=x\).
\end{proof}

### Descent and the \(1/k\) rate

\begin{lemma}[Composite three-point inequality]\label{lemma-composite-three-point-inequality}
For every \(z\in\operatorname{dom}g\),
\[
F(x^+)-F(z)
\le\frac L2\bigl(\|x-z\|^2-\|x^+-z\|^2\bigr).
\]
\end{lemma}

\begin{proof}
Strong convexity of
\(Q_L(\cdot;x)\) and optimality of \(x^+\) give
\[
Q_L(x^+;x)+\frac L2\|z-x^+\|^2\le Q_L(z;x).
\]
Use \(F(x^+)\le Q_L(x^+;x)\), and use convexity of \(f\) to replace
\(f(x)+\langle\nabla f(x),z-x\rangle\) by at most \(f(z)\). Rearranging
the remaining squared norms yields the result.
\end{proof}

\begin{theorem}[Proximal-gradient convergence]\label{theorem-proximal-gradient-convergence}
If
\(x^\star\) minimizes \(F\), then
\[
F(x_k)-F^\star
\le\frac{L\|x_0-x^\star\|^2}{2k}.
\]
If \(F\) is \(\mu\)-strongly convex, the iterates converge geometrically,
with a contraction factor bounded in terms of \(\mu/L\).
\end{theorem}

\begin{proof}
Apply the three-point
inequality with \(z=x^\star\), sum over \(k\), and use monotonicity of
\(F(x_k)\), exactly as in gradient descent. Under strong convexity,
combine the same inequality with
\(F(x)-F^\star\ge\frac\mu2\|x-x^\star\|^2\) to obtain a geometric
recursion for distance and objective error.
\end{proof}

### FISTA acceleration

\begin{theorem}[Accelerated composite rate]\label{theorem-accelerated-composite-rate}
Assume a minimizer \(x^\star\) exists. Set
\(x_0=y_0\), \(t_0=1\), and
\[
\begin{aligned}
x_{k+1}&=\operatorname{prox}_{g/L}
(y_k-L^{-1}\nabla f(y_k)),\\
t_{k+1}&=\frac{1+\sqrt{1+4t_k^2}}2,\\
y_{k+1}&=x_{k+1}
+\frac{t_k-1}{t_{k+1}}(x_{k+1}-x_k).
\end{aligned}
\]
Then
\[
F(x_k)-F^\star
\le\frac{2L\|x_0-x^\star\|^2}{(k+1)^2},\qquad k\ge1.
\]
\end{theorem}

\begin{proof}
Put \(D_j=F(x_j)-F^\star\), \(u_0=x_0-x^\star\) and
\(u_{j+1}=t_j x_{j+1}-(t_j-1)x_j-x^\star\).
For \(j\ge1\) choose \(z=(1-1/t_j)x_j+x^\star/t_j\). Since \(t_j\ge1\), convexity gives \(F(z)-F^\star\le(1-1/t_j)D_j\).
The extrapolation formula gives
\[
t_j(y_j-z)=x_j-x^\star+(t_{j-1}-1)(x_j-x_{j-1})=u_j,
\quad t_j(x_{j+1}-z)=u_{j+1}.
\]
Apply the three-point inequality at \(y_j\), multiply by \(2t_j^2/L\) and rearrange:
\[
(2/L)t_j^2D_{j+1}+\|u_{j+1}\|^2
\le (2/L)t_j(t_j-1)D_j+\|u_j\|^2.
\]
Squaring \(2t_j-1=\sqrt{1+4t_{j-1}^2}\) identifies the coefficient \(t_j(t_j-1)=t_{j-1}^2\). Thus the right side is the previous potential. At step zero use \(z=x^\star\) directly to obtain \(2D_1/L+\|u_1\|^2\le\|u_0\|^2\). Iteration and nonnegativity of the square give \(D_k\le L\|u_0\|^2/(2t_{k-1}^2)\). Since \(t_0=1\) and \(t_j\ge t_{j-1}+1/2\), \(t_{k-1}\ge(k+1)/2\), as required.
\end{proof}

### Lasso as a proximal-gradient problem

\begin{example}\label{example-lasso-as-a-proximal-gradient-problem}
For
\[
F(\beta)=\frac1{2n}\|y-X\beta\|^2+\lambda\|\beta\|_1,
\]
the smoothness constant is
\(L=\|X^\top X/n\|_{\mathrm{op}}\). One iteration is
\[
\beta^+
=S_{\lambda/L}\!\left(
\beta+\frac1{nL}X^\top(y-X\beta)
\right),
\]
with coordinatewise soft thresholding \(S\). The gradient step follows the
least-squares loss; the proximal step imposes exact zeros.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \((x-4)^2/2+|x|\) a unit gradient step on the smooth term reaches four. Soft thresholding by one gives three.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repeat with penalty coefficient five.

\begin{hint}
Compare the threshold to the input.
\end{hint}

\begin{solution}
The threshold exceeds four, producing zero. The full subgradient at zero contains zero, verifying optimality.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Parikh and Boyd, *Proximal Algorithms*, §§2–4 on proximal operators, splitting and optimization.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
