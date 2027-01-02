---
layout: note-detail
breadcrumb_child_label_en: "42. L^p duality and weak convergence"
breadcrumb_child_label_fr: "42. Dualité L^p et convergence faible"
breadcrumb_child_label_zh: "42. L^p 对偶与弱收敛"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/inequalities-in-lp-spaces/"
note_next_url: "/notes/real-analysis/egorov-lusin-and-approximation-theorems/"
note_kind: chapter
note_chapter: 42
---
{% capture lesson %}

**Learning goal.** Test weak convergence with dual coordinates.
{: .note-learning-goal}

Duality identifies continuous linear functionals on \(L^p\) spaces. Weak convergence then becomes convergence against all dual test functions.

### Continuous functionals from \(L^q\)

Hölder gives the basic dual pairing.

\begin{proposition}\label{proposition-continuous-functionals-from-l-q}
If \(1\le p\lt \infty\), \(1/p+1/q=1\), and \(g\in L^q\), then \(T_g(f)=\int fg\,\mathrm{d}\mu\) defines a bounded linear functional on \(L^p\) with \(\|T_g\|\le\|g\|_q\).
\end{proposition}

\begin{proof}\label{proof-1}
Linearity is immediate. Hölder gives \(|T_g(f)|\le\|f\|_p\|g\|_q\), so \(\|T_g\|\le\|g\|_q\). For \(1<p<\infty\), truncate
\[
f=\operatorname{sgn}(\overline g)|g|^{q-1}
\]
to finite-measure, bounded level sets and normalize it in \(L^p\); the resulting pairings increase to \(\|g\|_q\). For \(p=1,q=\infty\), test on sets where \(|g|>\|g\|_\infty-\varepsilon\), with the phase chosen to align \(fg\). Thus \(\|T_g\|=\|g\|_q\).
\end{proof}

### Duality for \(1\lt p\lt \infty\)

For sigma-finite measure spaces, every functional arises from an \(L^q\) function.

\begin{theorem}\label{theorem-duality-for-1-lt-p-lt-infty}
If \(1\lt p\lt \infty\) and the measure space is sigma-finite, then \((L^p)^*=L^q\), isometrically under the pairing \(\int fg\,\mathrm{d}\mu\).
\end{theorem}

\begin{proof}\label{proof-2}
First suppose \(\mu(X)<\infty\). Define \(\nu(A)=T(\mathbf1_A)\). If \(A_n\downarrow\varnothing\), then
\[
\|\mathbf1_{A_n}\|_p=\mu(A_n)^{1/p}\longrightarrow0,
\]
so \(\nu(A_n)\to0\); finite additivity and this continuity prove that \(\nu\) is a finite signed measure. It is absolutely continuous with respect to \(\mu\), hence \(\nu=g\mu\) by Radon-Nikodym. For simple \(s\),
\[
T(s)=\int sg\,\mathrm{d}\mu,
\]
and density of simple functions extends the identity to all \(L^p\).

It remains to prove \(g\in L^q\). On \(E_n=\{|g|\le n\}\), take
\[
f_n=\operatorname{sgn}(\overline g)|g|^{q-1}\mathbf1_{E_n}.
\]
Then
\[
\int_{E_n}|g|^q
=T(f_n)
\le\|T\|\left(\int_{E_n}|g|^q\right)^{1/p}.
\]
Therefore \((\int_{E_n}|g|^q)^{1/q}\le\|T\|\), and monotone convergence gives \(\|g\|_q\le\|T\|\). The reverse inequality was proved above. For sigma-finite \(X\), apply the finite argument on an increasing exhaustion and use uniqueness to paste the local densities.
\end{proof}

\begin{theorem}[endpoint \(p=1\)]\label{theorem-endpoint-p-1}
On a sigma-finite measure space,
\[
(L^1)^*=L^\infty
\]
isometrically. In contrast, the dual of \(L^\infty\) is generally strictly larger than \(L^1\); finitely additive functionals appear.
\end{theorem}

\begin{proof}\label{proof-of-theorem-endpoint-p-1}
For a continuous functional \(T\) exhaust the space by increasing finite-measure sets \(E_k\). On each define \(\nu_k(A)=T(1_A)\) for measurable \(A\subset E_k\). Countable additivity follows from \(L^1\) convergence of partial disjoint sums. Since \(|\nu_k(A)|\le\|T\|\mu(A)\), the variation has the same bound by summing over partitions. Radon–Nikodym gives \(g_k\) with \(|g_k|\le\|T\|\) almost everywhere. Uniqueness makes these densities agree on overlaps, so paste them to a bounded \(g\).

Linearity and density of integrable simple functions give \(T(f)=\int fg\). Hölder gives the reverse norm bound, proving isometry. For contrast on counting measure extend the limit functional on convergent sequences to all bounded sequences by Hahn–Banach. It vanishes on every coordinate vector but is one on the constant sequence, impossible for an \(\ell^1\) pairing. Evaluating it on indicators gives a finitely additive set function.
\end{proof}

### Weak convergence in \(L^p\)

Weak convergence is convergence under all continuous linear tests.

\begin{definition}\label{definition-weak-convergence-in-l-p}
\(f_n\rightharpoonup f\) weakly in \(L^p\) if \(\int f_ng\,\mathrm{d}\mu\to\int fg\,\mathrm{d}\mu\) for every \(g\in L^q\), where \(q\) is conjugate to \(p\).
\end{definition}

\begin{proposition}\label{proposition-weak-convergence-in-l-p}
Strong \(L^p\) convergence implies weak \(L^p\) convergence.
\end{proposition}

\begin{proof}\label{proof-3}
If \(\|f_n-f\|_p\to0\), then for each \(g\in L^q\), Hölder gives \(|\int(f_n-f)g|\le\|f_n-f\|_p\|g\|_q\to0\).
\end{proof}

\begin{proposition}\label{proposition-weak-convergence-in-l-p-2}
Every weakly convergent sequence is norm bounded.
\end{proposition}

\begin{proof}\label{proof-4}
For each \(g\in L^q\), the scalar sequence \(\int f_ng\) converges and is therefore bounded. Regard \(f_n\) as bounded linear functionals on \(L^q\). The uniform boundedness principle yields
\[
\sup_n\|f_n\|_p<\infty.
\]
\end{proof}

\begin{example}[weak without strong convergence]\label{example-weak-without-strong-convergence}
In \(L^2(0,2\pi)\), the orthonormal sequence
\[
e_n(x)=(2\pi)^{-1/2}e^{inx}
\]
converges weakly to \(0\), because the Fourier coefficients \(\langle g,e_n\rangle\) of every \(g\in L^2\) tend to zero. Yet \(\|e_n\|_2=1\), so there is no strong convergence.
\end{example}

### Reflexivity

Reflexivity gives weak compactness of bounded sets.

\begin{theorem}\label{theorem-reflexivity}
For \(1\lt p\lt \infty\), \(L^p\) is reflexive.
\end{theorem}

\begin{proof}\label{proof-5}
The dual of \(L^p\) is \(L^q\), and the dual of \(L^q\) is \(L^p\). Under these identifications, the canonical embedding of \(L^p\) into its double dual maps \(f\) to the functional \(g\mapsto\int fg\), which is onto.
\end{proof}

### Weak lower semicontinuity

Norms behave well under weak limits.

\begin{proposition}\label{proposition-weak-lower-semicontinuity}
If \(f_n\rightharpoonup f\) in \(L^p\), then \(\|f\|_p\le\liminf_n\|f_n\|_p\).
\end{proposition}

\begin{proof}\label{proof-6}
For \(f\ne0\), choose \(g\in L^q\) with \(\|g\|_q=1\) and \(\int fg\) arbitrarily close to \(\|f\|_p\). Weak convergence gives \(\int f_ng\to\int fg\), while Hölder gives \(|\int f_ng|\le\|f_n\|_p\). Take the liminf and then optimize over \(g\).
\end{proof}

\begin{corollary}[Radon-Riesz property]\label{corollary-radon-riesz-property}
For \(1<p<\infty\), if \(f_n\rightharpoonup f\) in \(L^p\) and \(\|f_n\|_p\to\|f\|_p\), then \(f_n\to f\) strongly in \(L^p\).
\end{corollary}

\begin{proof}\label{proof-7}
The midpoint \((f_n+f)/2\) converges weakly to \(f\). Weak lower semicontinuity and the triangle inequality squeeze its norm to \(\|f\|_p\). Thus the integral of \(D(a,b)=(|a|^p+|b|^p)/2-|(a+b)/2|^p\) at \(a=f_n,b=f\) tends to zero. Fix \(\eta>0\). On the compact set \(|a|^p+|b|^p=1\), \(|a-b|^p\ge\eta\), strict convexity gives \(D\ge c_\eta>0\) when the set is nonempty. Homogeneity and \(|a-b|^p\le2^{p-1}(|a|^p+|b|^p)\) now give \(|a-b|^p\le\eta(|a|^p+|b|^p)+2^{p-1}D/c_\eta\) everywhere. Integrate, take the upper limit and then send \(\eta\) to zero.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In \(\ell^2\) the unit vectors pair with each fixed \(y\) to give \(y_n\to0\). Their norms remain one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does the same weak limit hold in \(\ell^1\)?

\begin{hint}
Use a bounded sequence in the dual.
\end{hint}

\begin{solution}
The all-ones functional has value one at each basis vector, so weak convergence to zero fails.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 6 on integrability, inequalities and duality.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
