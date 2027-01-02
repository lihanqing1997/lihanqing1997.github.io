---
layout: note-detail
breadcrumb_child_label_en: "30. Consistent and root-n estimation"
breadcrumb_child_label_fr: "30. Estimation consistante et à vitesse racine de n"
breadcrumb_child_label_zh: "30. 一致估计与根 n 估计"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/iid-experiments-and-dqm/"
note_next_url: "/notes/statistical-decision-theory/maximum-likelihood-and-pathologies/"
note_kind: chapter
note_chapter: 30
---
{% capture lesson %}

Consistency identifies the correct local experiment. Root-\(n\) estimation then asks whether a procedure tracks every contiguous local alternative with a stable Gaussian error. One-step correction shows that a preliminary estimator can be substantially rougher than root-\(n\) and still be upgraded to efficiency.

### Pointwise and uniform consistency

\begin{definition}\label{definition-pointwise-and-uniform-consistency}
An estimator
\(\tilde\theta_n\) is pointwise consistent if
\[
P_\theta\{d(\tilde\theta_n,\theta)>\varepsilon\}\to0
\]
for every fixed \(\theta\) and \(\varepsilon>0\). It is uniformly consistent on \(K\subset\Theta\) if
\[
\sup_{\theta\in K}
P_\theta\{d(\tilde\theta_n,\theta)>\varepsilon\}\to0.
\]
\end{definition}

Globalization and uniform confidence statements require the second form. Pointwise consistency can coexist with severe nonuniformity near boundaries or weakly identified sequences.

### Consistency from uniformly consistent tests

\begin{theorem}\label{theorem-consistency-from-uniformly-consistent-tests}
Suppose for every
\(\varepsilon>0\) there is a finite cover of
\(\{\theta:d(\theta,\theta_0)\geq\varepsilon\}\) by sets
\(\Theta_{\varepsilon,j}\), and tests \(\varphi_{n,j}\) such that
\[
P_{\theta_0}\varphi_{n,j}\to0,
\qquad
\sup_{\theta\in\Theta_{\varepsilon,j}}
P_\theta(1-\varphi_{n,j})\to0.
\]
Then one can construct an estimator consistent at \(\theta_0\); with uniform versions over \(\theta_0\), a uniformly consistent estimator exists.
\end{theorem}

This testing construction underlies minimum-distance estimators and posterior consistency. Identifiability alone is qualitative; uniformly powerful tests make it statistical.

### Root-\(n\) consistency and regularity

\begin{definition}\label{definition-root-n-consistency-and-regularity}
An estimator is root-\(n\) consistent at \(\theta_0\) if
\[
\sqrt n(\hat\theta_n-\theta_0)=O_{P_{\theta_0}}(1).
\]
It is regular if the centered limit under every
\(\theta_0+h/\sqrt n\) is the same law.
\end{definition}

Root-\(n\) consistency at one point does not imply regularity. Hodges' estimator is even degenerate at its favored point while failing stability under local alternatives.

### One-step correction

\begin{theorem}\label{theorem-one-step-correction}
In an i.i.d. DQM model, let
\(\tilde\theta_n\) satisfy
\[
\tilde\theta_n-\theta_0=o_p(n^{-1/4}).
\]
Suppose the score obeys the stochastic expansion
\[
\frac1n\sum_{i=1}^n
\dot\ell_{\tilde\theta_n}(X_i)
=
\frac1n\sum_{i=1}^n
\dot\ell_{\theta_0}(X_i)
-I_{\theta_0}(\tilde\theta_n-\theta_0)
+o_p(n^{-1/2}),
\]
and \(\hat I_n\to_pI_{\theta_0}\). Define
\[
\hat\theta_n
=
\tilde\theta_n+
\hat I_n^{-1}
\frac1n\sum_{i=1}^n
\dot\ell_{\tilde\theta_n}(X_i).
\]
Then
\[
\sqrt n(\hat\theta_n-\theta_0)
=
I_{\theta_0}^{-1}
\frac1{\sqrt n}\sum_{i=1}^n
\dot\ell_{\theta_0}(X_i)
+o_p(1).
\]
\end{theorem}

\begin{proof}
Substitute the score expansion:
\[
\begin{aligned}
\hat\theta_n-\theta_0
&=
\tilde\theta_n-\theta_0
+\hat I_n^{-1}\left[
\frac1n\sum_i\dot\ell_{\theta_0}(X_i)
-I_{\theta_0}(\tilde\theta_n-\theta_0)
+o_p(n^{-1/2})
\right].
\end{aligned}
\]
Consistency of \(\hat I_n\) makes the first and third terms cancel to
\(o_p(n^{-1/2})\). Multiply by \(\sqrt n\). \(\square\)
\end{proof}

The \(o_p(n^{-1/4})\) preliminary rate is a common sufficient condition because a second-order score remainder is then
\[
\|\tilde\theta_n-\theta_0\|^2=o_p(n^{-1/2}).
\]
With sample splitting and stronger smoothness, related conditions can be weakened or reformulated.

### Asymptotic linearity

\begin{definition}\label{definition-asymptotic-linearity}
An estimator is asymptotically linear if
\[
\hat\theta_n-\theta_0
=
\frac1n\sum_{i=1}^n\varphi_{\theta_0}(X_i)
+o_p(n^{-1/2}),
\]
where \(P_{\theta_0}\varphi_{\theta_0}=0\) and
\(P_{\theta_0}\|\varphi_{\theta_0}\|^2<\infty\).
\end{definition}

\begin{proposition}\label{proposition-asymptotic-linearity}
In a regular parametric model, any regular asymptotically linear estimator satisfies
\[
P_{\theta_0}
\{\varphi_{\theta_0}\dot\ell_{\theta_0}^\top\}
=I_p.
\]
Therefore
\[
\operatorname{Var}(\varphi_{\theta_0})
\succeq I_{\theta_0}^{-1},
\]
with equality for
\(\varphi_{\mathrm{eff}}=I_{\theta_0}^{-1}\dot\ell_{\theta_0}\).
\end{proposition}

\begin{proof}
Le Cam's third lemma says that under local parameter \(h\), the asymptotic mean shift of
\(n^{-1/2}\sum\varphi(X_i)\) is
\(P(\varphi\dot\ell^\top)h\). Regularity requires this shift to equal \(h\), proving the identity. In the Hilbert space \(L_2(P)\), write
\[
\varphi=I^{-1}\dot\ell+r,
\qquad P(r\dot\ell^\top)=0.
\]
Then
\[
P(\varphi\varphi^\top)=I^{-1}+P(rr^\top)\succeq I^{-1}.
\]
\(\square\)
\end{proof}

### Construction versus lower bounds

LAN and the convolution theorem say what an efficient regular estimator must look like. A one-step estimator constructs it from a preliminary localization and a score. Both halves are needed: a covariance lower bound without a procedure is not attainability, and an asymptotic normal estimator without comparison to the limit experiment is not an efficiency theorem.

{% endcapture %}
{% include note-markdown.html %}
