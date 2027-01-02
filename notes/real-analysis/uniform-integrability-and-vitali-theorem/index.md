---
layout: note-detail
breadcrumb_child_label_en: "39. Uniform integrability and Vitali convergence"
breadcrumb_child_label_fr: "39. Intégrabilité uniforme et convergence de Vitali"
breadcrumb_child_label_zh: "39. 一致可积性与维塔利收敛"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/modes-of-convergence/"
note_next_url: "/notes/real-analysis/lp-spaces/"
note_kind: chapter
note_chapter: 39
---
{% capture lesson %}

**Learning goal.** Check uniform integrability through tails.
{: .note-learning-goal}

Uniform integrability is the condition that prevents mass from escaping into rare large values. It is the right replacement for domination in many limit theorems.

### Uniform integrability

Uniform integrability controls tails uniformly over a family.

\begin{definition}\label{definition-uniform-integrability}
On a finite measure space, a family \(\mathcal F\subset L^1(\mu)\) is uniformly integrable if
\[
\sup_{f\in\mathcal F}\int_{\{|f|>M\}}|f|\,\mathrm{d}\mu\to0
\]
as \(M\to\infty\).
\end{definition}

\begin{proposition}[equivalent finite-measure criterion]\label{proposition-equivalent-finite-measure-criterion}
On \(\mu(X)<\infty\), \(\mathcal F\) is uniformly integrable if and only if
\[
\sup_{f\in\mathcal F}\|f\|_1<\infty
\]
and for every \(\varepsilon>0\) there is \(\delta>0\) such that
\[
\mu(A)<\delta
\quad\Longrightarrow\quad
\sup_{f\in\mathcal F}\int_A|f|\,\mathrm{d}\mu<\varepsilon.
\]
\end{proposition}

\begin{proof}
Tail control at some \(M\) gives
\[
\|f\|_1
\le M\mu(X)+\int_{\{|f|>M\}}|f|,
\]
uniformly in \(f\). Also,
\[
\int_A|f|
\le M\mu(A)+\int_{\{|f|>M\}}|f|,
\]
so first choose \(M\) for the tail and then \(\delta\) for the bounded part. Conversely, suppose the two displayed conditions hold. For \(A_f=\{|f|>M\}\), Markov gives
\[
\mu(A_f)\le M^{-1}\sup_{g\in\mathcal F}\|g\|_1.
\]
Choose \(M\) so large that this is below the uniform absolute-continuity threshold; then \(\sup_f\int_{A_f}|f|<\varepsilon\).
\end{proof}

\begin{remark}[infinite spaces require spatial control]\label{remark-infinite-spaces-require-spatial-control}
On an infinite measure space, value-tail control alone does not prevent mass from spreading. For
\[
f_n=\frac1n\mathbf1_{[0,n]}\quad\text{on }\mathbb R,
\]
\(f_n\to0\) uniformly and the value tails vanish, but \(\|f_n\|_1=1\). A global Vitali theorem there requires, in addition, uniform tightness of the integrals outside finite-measure sets.
\end{remark}

\begin{proposition}\label{proposition-uniform-integrability}
If \(|f|\le g\in L^1\) for all \(f\in\mathcal F\), then \(\mathcal F\) is uniformly integrable.
\end{proposition}

\begin{proof}
The tail integral is bounded by \(\int_{\{g>M\}}g\,\mathrm{d}\mu\), which tends to zero. Absolute continuity over small sets follows from the absolute continuity of the integral of \(g\).
\end{proof}

### de la Vallee-Poussin criterion

Convex superlinear bounds characterize uniform integrability.

\begin{theorem}\label{theorem-de-la-vallee-poussin-criterion}
A family \(\mathcal F\subset L^1\) is uniformly integrable if and only if there is an increasing convex \(\Phi\) with \(\Phi(t)/t\to\infty\) and \(\sup_{f\in\mathcal F}\int\Phi(|f|)\,\mathrm{d}\mu\lt \infty\).
\end{theorem}

\begin{proof}
For convex increasing \(\Phi\) with \(\Phi(0)=0\), the ratio \(\Phi(t)/t\) is increasing. Hence on \(|f|>M\),
\[
|f|\le\frac{M}{\Phi(M)}\Phi(|f|),
\]
and the uniform \(\Phi\)-bound gives tail decay because \(M/\Phi(M)\to0\).

Conversely, choose \(M_k\uparrow\infty\) so that
\[
\sup_{f\in\mathcal F}\int_{\{|f|>M_k\}}|f|\,\mathrm{d}\mu\le2^{-k}.
\]
Choose increasing slopes \(a_k\uparrow\infty\) slowly enough that
\[
\sum_k(a_{k+1}-a_k)2^{-k}<\infty,
\]
and define the convex function
\[
\Phi(t)=\int_0^t a(s)\,\mathrm{d}s,
\qquad
a(s)=a_k\ \text{for }M_k\le s<M_{k+1}.
\]
Writing \(\Phi(t)\) by summation over its slope increments and using the layer-cake form of the tail bounds yields \(\sup_f\int\Phi(|f|)<\infty\). Since \(a(s)\to\infty\), also \(\Phi(t)/t\to\infty\).
\end{proof}

### Vitali convergence theorem

Uniform integrability plus convergence in measure is exactly \(L^1\) convergence.

\begin{theorem}[Vitali]\label{theorem-vitali}
On a finite measure space, if \(f_n\to f\) in measure and \(\{f_n\}\) is uniformly integrable, then \(f\in L^1\) and \(\|f_n-f\|_1\to0\). Conversely, \(L^1\) convergence implies uniform integrability of \(\{f_n\}\cup\{f\}\).
\end{theorem}

\begin{proof}
Every subsequence has a further subsequence \(f_{n_k}\to f\) almost everywhere. Fatou and the uniform \(L^1\) bound show \(f\in L^1\). The family \(\{f_n-f\}\) is uniformly integrable because
\[
\int_A|f_n-f|
\le\int_A|f_n|+\int_A|f|
\]
and the equivalent small-set criterion applies.

Given \(\varepsilon>0\), choose \(\delta\) so that \(\mu(A)<\delta\) implies
\[
\sup_n\int_A|f_n-f|<\varepsilon/2.
\]
Choose \(\eta>0\) with \(\eta\mu(X)<\varepsilon/2\). Convergence in measure gives \(\mu(|f_n-f|>\eta)<\delta\) eventually, and therefore
\[
\int|f_n-f|
\le \eta\mu(X)
+\int_{\{|f_n-f|>\eta\}}|f_n-f|
<\varepsilon.
\]
For the converse, let \(f_n\to f\) in \(L^1\). Given \(\varepsilon\), choose \(N\) so that \(\|f_n-f\|_1<\varepsilon/3\) for \(n\ge N\). The singleton \(\{f\}\) and the finite family \(f_1,\ldots,f_{N-1}\) have uniformly small tails; the \(L^1\) perturbation controls the remaining terms. Hence the whole family is uniformly integrable.
\end{proof}

### Weak compactness in \(L^1\)

Uniform integrability is also a compactness condition.

\begin{theorem}\label{theorem-weak-compactness-in-l-1}
On a finite measure space, a bounded subset of \(L^1\) is relatively weakly compact if and only if it is uniformly integrable.
\end{theorem}

\begin{proof}
This is the Dunford-Pettis theorem. One direction follows because weak compactness prevents concentration on shrinking sets when tested against bounded indicators. The other direction uses uniform integrability to approximate by bounded functions on finite partitions, then diagonal compactness and duality with \(L^\infty\).
\end{proof}

### Convergence of expectations

Uniform integrability is the missing condition that prevents rare large observations from surviving a probabilistic limit.

\begin{remark}\label{remark-convergence-of-expectations}
On a probability space, if \(X_n\to X\) in probability and \(\{X_n\}\) is uniformly integrable, then
\[
\mathbb E|X_n-X|\to0,
\qquad
\mathbb E X_n\to\mathbb E X.
\]
A convenient sufficient condition is \(\sup_n\mathbb E|X_n|^{1+\delta}<\infty\) for some \(\delta>0\), by de la Vallee-Poussin with \(\Phi(t)=t^{1+\delta}\).
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(f_n=n1_{(0,1/n)}\), choosing \(n>K\) gives tail integral one above every cutoff \(K\), so bounded first moments do not suffice.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Show uniform integrability if \(\sup_n\int |f_n|^2\le C\) on a probability space.

\begin{hint}
Compare first and second powers above \(K\).
\end{hint}

\begin{solution}
On the tail \(|f_n|\le |f_n|^2/K\). Integrating gives at most \(C/K\) uniformly, tending to zero.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Folland, *Real Analysis*, 2nd ed., Chapter 2 on convergence of measurable functions and integrals.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
