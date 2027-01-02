---
layout: note-detail
breadcrumb_child_label_en: "29. I.I.D. experiments and quadratic mean differentiability"
breadcrumb_child_label_fr: "29. Expériences i.i.d. et différentiabilité en moyenne quadratique"
breadcrumb_child_label_zh: "29. I.I.D. 实验与二次均值可微性"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/empirical-measures-and-vc-classes/"
note_next_url: "/notes/statistical-decision-theory/consistent-and-root-n-estimation/"
note_kind: chapter
note_chapter: 29
---
{% capture lesson %}

**Learning goal.** Diagnose failure of quadratic mean differentiability.
{: .note-learning-goal}

For i.i.d. experiments, differentiability in quadratic mean is the intrinsic regularity condition. It does not require pointwise differentiability of densities and remains invariant under changes of dominating measure. This chapter develops its Hellinger and tangent-space consequences; the full LAN proof appears in §15.

### Square-root differentiability

\begin{definition}\label{definition-square-root-differentiability}
A dominated model
\(\{p_\theta:\theta\in\Theta\subset\mathbb R^p\}\) is differentiable in quadratic mean at \(\theta_0\) if there is
\(\dot\ell_{\theta_0}\in L_2^p(P_{\theta_0})\) such that
\[
\left\|
\sqrt{p_{\theta_0+h}}-\sqrt{p_{\theta_0}}
-\frac12h^\top\dot\ell_{\theta_0}\sqrt{p_{\theta_0}}
\right\|_{L_2(\mu)}
=o(\|h\|).
\]
\end{definition}

The derivative of the square-root density is one half the score times
\(\sqrt p\). The factor one half makes the Fisher information four times the squared \(L_2\)-speed of the square-root path.

\begin{proposition}[local Hellinger metric]\label{proposition-local-hellinger-metric}
Under DQM,
\[
H^2(P_{\theta_0+h},P_{\theta_0})
=
\frac14h^\top I_{\theta_0}h+o(\|h\|^2),
\]
where
\[
I_{\theta_0}
=
P_{\theta_0}
(\dot\ell_{\theta_0}\dot\ell_{\theta_0}^\top).
\]
\end{proposition}

\begin{proof}\label{proof-1}
Take the squared \(L_2\)-norm of the DQM expansion:
\[
\sqrt{p_{\theta_0+h}}-\sqrt{p_{\theta_0}}
=
\frac12h^\top\dot\ell_{\theta_0}\sqrt{p_{\theta_0}}
+o_{L_2}(\|h\|).
\]
The squared norm of the leading term is
\(\frac14h^\top I_{\theta_0}h\); the cross and remainder terms are
\(o(\|h\|^2)\). \(\square\)
\end{proof}

### A practical sufficient condition

\begin{theorem}\label{theorem-a-practical-sufficient-condition}
Suppose the parameter is interior and the square-root densities are continuously differentiable in a neighborhood for \(\mu\)-almost every \(x\), and
\[
\partial_\theta\sqrt{p_\theta(x)}
\]
is continuous in \(L_2(\mu)\) at \(\theta_0\). Then the model is DQM with
\[
\dot\ell_{\theta_0}
=
2\frac{\partial_\theta\sqrt{p_{\theta_0}}}
{\sqrt{p_{\theta_0}}}
\]
on \(\{p_{\theta_0}>0\}\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-a-practical-sufficient-condition}
Put \(g_\theta=\sqrt{p_\theta}\). Along a segment the fundamental theorem of calculus gives the error after linearization as \(\int_0^1 h^\top(\dot g_{\theta_0+th}-\dot g_{\theta_0})\,\mathrm dt\). Its \(L_2\) norm is at most \(\|h\|\sup_{0\le t\le1}\|\dot g_{\theta_0+th}-\dot g_{\theta_0}\|_2=o(\|h\|)\) by continuity at the base point. At a zero of \(g_{\theta_0}\) the derivative is zero since a nonnegative differentiable function attains its minimum at the interior point. Thus the derivative equals half the score times the square root almost everywhere. Squaring the norm gives DQM.
\end{proof}

This \(L_2\) continuity is stronger than necessary but often easy to verify by dominated convergence.

### Regular examples

\begin{example}[normal location]\label{example-normal-location}
For
\(N(\theta,\sigma^2)\),
\[
\dot\ell_\theta(x)=\frac{x-\theta}{\sigma^2},
\qquad
I_\theta=\sigma^{-2}.
\]
DQM follows from smoothness of the normal square-root density in \(L_2\).
\end{example}

\begin{example}[Bernoulli interior]\label{example-bernoulli-interior}
For
\(X\sim\operatorname{Bernoulli}(\theta)\), \(0<\theta<1\),
\[
\dot\ell_\theta(X)
=
\frac{X-\theta}{\theta(1-\theta)},
\qquad
I_\theta=\frac1{\theta(1-\theta)}.
\]
At the boundary \(\theta=0\), the support changes and the root-\(n\) DQM geometry fails; the local count experiment at rate \(n^{-1}\) is Poisson.
\end{example}

### Location models with rough densities

\begin{proposition}\label{proposition-location-models-with-rough-densities}
For the location model
\(p_\theta(x)=p(x-\theta)\), DQM holds if \(\sqrt p\) is weakly differentiable with derivative in \(L_2\). Then
\[
\dot\ell_\theta(x)
=
-2\frac{(\sqrt p)'(x-\theta)}
{\sqrt p(x-\theta)}
\]
on the positive-density set.
\end{proposition}

\begin{proof}\label{proof-of-proposition-location-models-with-rough-densities}
Write \(g=\sqrt p\) and take its locally absolutely continuous representative in one dimension. The error in translating by \(-h\) after adding \(hg'\) equals \(\int_0^h\{g'(\cdot)-g'(\cdot-u)\}\,\mathrm du\). Its norm is at most \(|h|\) times the supremum of the translation difference norms over \(|u|\le|h|\). Translation is continuous in \(L_2\) by approximation with continuous compactly supported functions and isometry of translation. Hence the error is \(o(|h|)\). Nonnegativity gives zero derivative almost everywhere on the zero set. Identifying \(-g'\) with half the score times \(g\) on the positive set yields the stated score.
\end{proof}

Pointwise differentiability of \(p\) is not required. Conversely, support boundaries can destroy DQM even when the density formula is smooth inside its support, as in the uniform location model.

### One-dimensional paths and tangent scores

\begin{definition}\label{definition-one-dimensional-paths-and-tangent-scores}
A differentiable path
\(t\mapsto P_t\) through \(P=P_0\) has score \(g\in L_2^0(P)\) if
\[
\sqrt{\frac{\mathrm{d}P_t}{\mathrm{d}\mu}}
=
\sqrt{\frac{\mathrm{d}P}{\mathrm{d}\mu}}
+\frac t2g\sqrt{\frac{\mathrm{d}P}{\mathrm{d}\mu}}
+o_{L_2}(t).
\]
The tangent space is the closed linear span in \(L_2^0(P)\) of all path scores.
\end{definition}

In a \(p\)-dimensional parametric model, tangent scores are
\(h^\top\dot\ell_{\theta_0}\), and
\[
\|h^\top\dot\ell_{\theta_0}\|_{P,2}^2
=h^\top I_{\theta_0}h.
\]
In semiparametric models, the tangent space may be infinite dimensional; efficient scores arise by orthogonal projection away from nuisance tangents.

### Stability under statistics

\begin{proposition}\label{proposition-stability-under-statistics}
If \(T(X)\) is observed instead of \(X\), the score in the reduced experiment is
\[
E_{\theta_0}(\dot\ell_{\theta_0}(X)\mid T).
\]
Its information is no larger:
\[
\operatorname{Var}\{E(\dot\ell\mid T)\}
\preceq\operatorname{Var}(\dot\ell).
\]
\end{proposition}

\begin{proof}\label{proof-2}
Differentiate expectations of bounded functions of \(T\):
\[
\left.\frac{\mathrm{d}}{\mathrm{d}t}
E_{\theta_0+th}\varphi(T)\right|_{t=0}
=
E_{\theta_0}\{\varphi(T)h^\top\dot\ell(X)\}
=
E_{\theta_0}\{\varphi(T)h^\top E(\dot\ell\mid T)\}.
\]
This identifies the reduced score. Conditional-variance decomposition gives the information inequality. \(\square\)
\end{proof}

A statistic is sufficient precisely when it loses no score information for every local direction, under suitable regularity. This is the infinitesimal counterpart of exact Blackwell equivalence.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Uniform laws on \([0,1]\) and \([0,1+h]\) have affinity \((1+h)^{-1/2}\) for \(h>0\). Squared Hellinger distance is therefore asymptotic to \(h\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Why does this contradict DQM?

\begin{hint}
Compare norms before and after squaring.
\end{hint}

\begin{solution}
A square-root density expansion with an \(L_2\) derivative gives difference norm \(O(h)\), hence squared norm \(O(h^2)\). A positive linear leading term is incompatible with that order.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 7 on differentiability in quadratic mean.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
