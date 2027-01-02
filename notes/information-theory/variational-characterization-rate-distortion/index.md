---
layout: note-detail
breadcrumb_child_label_en: "25. Variational characterization of rate distortion"
breadcrumb_child_label_fr: "25. Caractérisation variationnelle du taux-distorsion"
breadcrumb_child_label_zh: "25. 率失真的变分刻画"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/rate-distortion-theorem/"
note_next_url: "/notes/information-theory/source-channel-separation/"
note_kind: chapter
note_chapter: 25
---
{% capture lesson %}

**Learning goal.** Normalize a reproduction kernel.
{: .note-learning-goal}

The minimizer in the rate-distortion problem satisfies a Gibbs-type fixed point. This is the analytic core behind the Blahut-Arimoto algorithm.

### Lagrange form

\begin{proposition}\label{proposition-lagrange-form}
For slope parameter \(s\le0\), minimizers of
\[
I(X;\widehat X)-s\,\mathbb E d(X,\widehat X)
\]
trace supporting hyperplanes of the convex curve \(R(D)\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-lagrange-form}
If a minimizer has distortion \(D_*\) and information \(I_*\), any kernel of distortion at most \(D\) satisfies \(I\ge I_*+s(Ed-D_*)\ge I_*+s(D-D_*)\) because \(s\le0\). Taking the infimum and using the minimizer itself at \(D_*\) gives equality there. This is precisely a supporting line.
\end{proof}

### Gibbs form of the test channel

\begin{theorem}\label{theorem-gibbs-form-of-the-test-channel}
At an interior optimum, the reproduction kernel has the form
\[
P_{\widehat X\mid X}(\hat x\mid x)=\frac{P_{\widehat X}(\hat x)\exp(s d(x,\hat x))}{\sum_{z}P_{\widehat X}(z)\exp(s d(x,z))},\qquad s\le0.
\]
\end{theorem}

<span id="proof-by-first-variation"></span>

\begin{proof}\label{proof-1}
Write \(q_y=\sum_xp_xW_{xy}\) and expand \(I=\sum p_xW_{xy}\log W_{xy}-\sum q_y\log q_y\). The two constant terms in the derivative cancel. On every positive-mass row the stationarity equation after division by \(p_x\) is \(\log(W_{xy}/q_y)-s d(x,y)+c_x=0\). Exponentiating and choosing \(c_x\) to normalize the row gives the formula. Zero-mass rows can be chosen arbitrarily.
\end{proof}

### Blahut-Arimoto fixed point

\begin{remark}\label{remark-blahut-arimoto-fixed-point}
Alternating between the tilted conditional law and its induced reproduction marginal yields the Blahut-Arimoto iteration. The algorithm is secondary here; the important fact is the convex variational structure.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Lagrangian form

\begin{theorem}\label{theorem-lagrangian-form}
For \(\lambda\ge0\), define
\[
F(\lambda)=
\inf_{P_{\widehat X\mid X}}
\{I(X;\widehat X)+\lambda\mathbb Ed(X,\widehat X)\}.
\]
Then
\[
R(D)=\sup_{\lambda\ge0}\{F(\lambda)-\lambda D\}
\]
at continuity points under standard convex duality conditions.
\end{theorem}

\begin{proof}\label{proof-2}
For each feasible kernel \(F(\lambda)-\lambda D\le I+\lambda(Ed-D)\le I\), so the supremum cannot exceed \(R(D)\). At an interior point choose a supporting slope \(-\lambda\le0\) by convexity and monotonicity. For every kernel \(I\ge R(Ed)\ge R(D)-\lambda(Ed-D)\). Taking the infimum gives the reverse inequality. At a finite continuous left endpoint take interior targets decreasing to the endpoint. Each interior supporting line has nonpositive slope so its value at the endpoint is at least the interior optimum, yielding equality in the limit.
\end{proof}

### Optimal test-channel equations

\begin{theorem}\label{theorem-optimal-test-channel-equations}
For finite alphabets and multiplier
\(\lambda\ge0\), an optimal test channel satisfies
\[
P_{\widehat X\mid X}^*(\widehat x\mid x)
=
\frac{P_{\widehat X}^*(\widehat x)
e^{-\lambda d(x,\widehat x)}}
{\sum_{\widetilde x}P_{\widehat X}^*(\widetilde x)
e^{-\lambda d(x,\widetilde x)}}.
\]
\end{theorem}

\begin{proof}\label{proof-3}
For fixed reproduction marginal \(Q\),
minimize
\[
\sum_xP(x)\sum_{\widehat x}
W(\widehat x\mid x)
\left[
\log\frac{W(\widehat x\mid x)}{Q(\widehat x)}
+\lambda d(x,\widehat x)\right]
\]
subject to each row summing to one. Rowwise Lagrange multipliers give the Gibbs form. At a joint optimum, \(Q\) must equal the marginal induced by \(P W\).
\end{proof}

### Blahut-Arimoto algorithm

\begin{definition}\label{definition-blahut-arimoto-algorithm}
Initialize
\(Q^{(0)}(\widehat x)>0\). Iterate
\[
W^{(t+1)}(\widehat x\mid x)
\propto Q^{(t)}(\widehat x)
e^{-\lambda d(x,\widehat x)},
\]
\[
Q^{(t+1)}(\widehat x)
=\sum_xP(x)W^{(t+1)}(\widehat x\mid x).
\]
\end{definition}

\begin{theorem}\label{theorem-blahut-arimoto-algorithm}
For finite alphabets and positive initialization, these alternating minimizations converge in objective value to
\[
\inf_W\{I(P,W)+\lambda P Wd\}.
\]
\end{theorem}

\begin{proof}\label{proof-4}
For finite distortion put \(J(W,Q)=\sum_xP(x)D(W_x\|Q)+\lambda PWd\). Expanding through the induced marginal gives \(J=I+\lambda PWd+D(PW\|Q)\). For fixed \(Q_t\) the Gibbs update satisfies \(J(W,Q_t)-J(W_{t+1},Q_t)=\sum_xP(x)D(W_x\|W_{t+1,x})\) by cancellation of the row normalizers. Take an optimal \(W_*\) with output \(Q_*\). Data processing bounds the last expression below by \(D(Q_*\|Q_{t+1})\). Hence the gap between \(J(W_{t+1},Q_{t+1})\) and optimum is between zero and \(D(Q_*\|Q_t)-D(Q_*\|Q_{t+1})\). These upper bounds telescope and the initial divergence is finite by positivity. The nonnegative gaps tend to zero.
\end{proof}

### Dual lower bound

\begin{theorem}\label{theorem-dual-lower-bound}
A dual representation is
\[
R(D)=
\sup_{\lambda\ge0,\;g}
\left\{-\lambda D+\mathbb Eg(X)\right\}
\]
subject to
\[
\mathbb E_X
\exp\{g(X)-\lambda d(X,\widehat x)\}\le1
\quad\text{for every }\widehat x.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-dual-lower-bound}
For feasible \(g\), apply entropy duality to each conditional law of \(X\) given the output with reference \(P_X\) and critic \(g-\lambda d\). The log moment is nonpositive, giving \(I\ge Eg-\lambda Ed\). Conversely minimize \(-\sum_xP(x)\log Z_x(Q)\) over marginals, where \(Z_x(Q)=\sum_y Q(y)e^{-\lambda d(x,y)}\). This minimum is \(F(\lambda)\) by the Gibbs minimization. Differentiation toward a point mass at \(y\) gives \(1-\sum_xP(x)e^{-\lambda d(x,y)}/Z_x\ge0\) at the optimizer. Therefore \(g(x)=-\log Z_x\) is feasible and achieves \(Eg=F(\lambda)\). Optimize over \(\lambda\) using the preceding dual formula.
\end{proof}

Feasible dual pairs certify lower bounds on \(R(D)\); primal test channels certify upper bounds. Matching them gives a numerical optimality certificate.

### Slope and distortion

\begin{proposition}\label{proposition-slope-and-distortion}
At differentiability points,
\[
R'(D)=-\lambda^*,
\]
where \(\lambda^*\) is the optimal distortion multiplier.
\end{proposition}

\begin{proof}\label{proof-5}
The supporting affine function from the dual is
\(F(\lambda^*)-\lambda^*D\). For a differentiable convex function, the unique supporting slope equals its derivative.
\end{proof}

### Information bottleneck relation

The information bottleneck problem
\[
\min_{P_{T\mid X}}
I(X;T)-\beta I(T;Y)
\]
is a rate-distortion problem with a distribution-dependent distortion related to
\(D(P_{Y\mid X}\|P_{Y\mid T})\). Its fixed-point equations have the same Gibbs form, explaining the algorithmic kinship with Blahut-Arimoto.

### Support transitions

As \(D\) changes, the optimal reproduction marginal can gain or lose support. At these points \(R(D)\) may fail to be twice differentiable, and naive gradient-based numerical continuation can jump. Monitoring KKT residuals and dual gaps is more reliable than inspecting objective decrease alone.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
With equal base probabilities, Hamming cost and inverse temperature \(\log3\), the matching and mismatching weights are proportional to 1 and \(1/3\). Error probability is \(1/4\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Double the inverse temperature.

\begin{hint}
Square the likelihood ratio.
\end{hint}

\begin{solution}
Relative error weight becomes \(1/9\). Normalization gives error probability \(1/10\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 10 on rate distortion theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
