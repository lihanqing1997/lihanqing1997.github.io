---
layout: note-detail
breadcrumb_child_label_en: "11. Distributions and weak derivatives"
breadcrumb_child_label_fr: "11. Distributions et dérivées faibles"
breadcrumb_child_label_zh: "11. 分布与弱导数"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/bifurcations/"
note_next_url: "/notes/differential-equations/sobolev-spaces-and-traces/"
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

**Learning goal.** Track the jump contribution of a derivative.
{: .note-learning-goal}

Distributions enlarge functions so differentiation is always defined and
limits can be differentiated without pointwise regularity. They are the natural
language for weak PDE solutions, fundamental solutions, and singular sources.

### Test functions and distributions

\begin{definition}\label{definition-test-functions-and-distributions}
Let
\(\Omega\subset\mathbb R^d\) be open.
\(\mathcal D(\Omega)=C_c^\infty(\Omega)\) carries the topology in which
\(\varphi_n\to0\) when all supports lie in one compact set and every derivative
converges uniformly to zero. A distribution is a continuous linear functional
\[
T:\mathcal D(\Omega)\to\mathbb R
\quad\text{or }\mathbb C.
\]
\end{definition}

Every \(f\in L_{\mathrm{loc}}^1(\Omega)\) defines
\[
\langle T_f,\varphi\rangle
=\int_\Omega f(x)\varphi(x)\,\mathrm{d}x.
\]
The Dirac mass is
\(\langle\delta_a,\varphi\rangle=\varphi(a)\) and is not represented by an
ordinary locally integrable function.

### Distributional derivatives

\begin{definition}\label{definition-distributional-derivatives}
For a multi-index
\(\alpha\),
\[
\langle D^\alpha T,\varphi\rangle
=(-1)^{|\alpha|}
\langle T,D^\alpha\varphi\rangle.
\]
This definition is forced by integration by parts and has no boundary term
because \(\varphi\) is compactly supported.
\end{definition}

\begin{example}[jump derivative]\label{example-jump-derivative}
For the
Heaviside function \(H=\mathbf1_{(0,\infty)}\),
\[
\langle H',\varphi\rangle
=-\int_0^\infty\varphi'(x)\,\mathrm{d}x
=\varphi(0)
=\langle\delta_0,\varphi\rangle.
\]
Thus \(H'=\delta_0\) in distributions.
\end{example}

### Convergence and differentiation

\begin{proposition}\label{proposition-convergence-and-differentiation}
If \(T_n\to T\) in
\(\mathcal D'(\Omega)\), meaning
\(\langle T_n,\varphi\rangle\to\langle T,\varphi\rangle\) for every test
function, then
\[
D^\alpha T_n\to D^\alpha T.
\]
\end{proposition}

\begin{proof}
\[
\langle D^\alpha T_n,\varphi\rangle
=(-1)^{|\alpha|}\langle T_n,D^\alpha\varphi\rangle
\to
(-1)^{|\alpha|}\langle T,D^\alpha\varphi\rangle.
\]
\end{proof}

This continuity is why weak limits pass through linear differential
operators even when classical derivatives do not converge.

### Convolution and mollification

Let \(\rho\in C_c^\infty\), \(\rho\ge0\),
\(\int\rho=1\), and
\(\rho_\varepsilon(x)=\varepsilon^{-d}\rho(x/\varepsilon)\). For
\(T\in\mathcal D'\),
\[
T*\rho_\varepsilon
\]
is smooth on the interior where convolution is defined, and
\[
D^\alpha(T*\rho_\varepsilon)
=(D^\alpha T)*\rho_\varepsilon
=T*D^\alpha\rho_\varepsilon.
\]
Moreover \(T*\rho_\varepsilon\to T\) in distributions. For
\(f\in L^p_{\mathrm loc}\), mollification also converges in local \(L^p\) for
\(1\le p<\infty\).

### Fundamental solutions

\begin{definition}\label{definition-fundamental-solutions}
A fundamental solution of a
constant-coefficient operator \(L\) is a distribution \(E\) satisfying
\[
LE=\delta_0.
\]
Then \(u=E*f\) formally solves \(Lu=f\), because
\[
L(E*f)=(LE)*f=\delta_0*f=f.
\]
\end{definition}

For \(d\ge3\), the Laplacian has
\[
\Phi(x)=\frac1{(2-d)|S^{d-1}|}|x|^{2-d},
\qquad -\Delta\Phi=\delta_0
\]
under the chosen sign convention. The singularity is exactly what produces the
point source.

### Weak derivatives and Sobolev regularity

A locally integrable function \(g\) is the weak derivative
\(D^\alpha f\) if the distributional derivative of \(T_f\) is \(T_g\). Sobolev
spaces require these weak derivatives to belong to \(L^p\), turning
distribution theory into quantitative function-space regularity.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A step from 2 to 5 at zero is \(2+3H\). Its distributional derivative is \(3\delta_0\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Find the derivative of the indicator of \((a,b)\).

\begin{hint}
Test against a smooth compactly supported function.
\end{hint}

\begin{solution}
Integration gives \(-\int_a^b\phi'=\phi(a)-\phi(b)\). The derivative is \(\delta_a-\delta_b\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Evans, *Partial Differential Equations*, 2nd ed., Chapter 5 on weak derivatives, Sobolev spaces and traces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
