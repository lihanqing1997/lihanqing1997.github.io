---
layout: note-detail
breadcrumb_child_label_en: "23. Rate-distortion function"
breadcrumb_child_label_fr: "23. Fonction taux-distorsion"
breadcrumb_child_label_zh: "23. 率失真函数"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/gaussian-extremality-gaussian-channels/"
note_next_url: "/notes/information-theory/rate-distortion-theorem/"
note_kind: chapter
note_chapter: 23
---
{% capture lesson %}

**Learning goal.** Determine a zero-rate distortion.
{: .note-learning-goal}

Rate-distortion theory asks how many bits are needed when exact reconstruction is replaced by controlled approximation.

### Distortion measure

\begin{definition}\label{definition-distortion-measure}
Let \(d:\mathcal X\times\widehat{\mathcal X}\to[0,\infty)\) be a distortion measure. A reproduction \(\widehat X\) is admissible at level \(D\) if \(\mathbb E d(X,\widehat X)\le D\).
\end{definition}

### Rate-distortion function

\begin{definition}\label{definition-rate-distortion-function}
The rate-distortion function of \(X\) is
\[
R(D)=\inf_{P_{\widehat X\mid X}:\,\mathbb E d(X,\widehat X)\le D}I(X;\widehat X).
\]
\end{definition}

### Convexity and monotonicity

\begin{proposition}\label{proposition-convexity-and-monotonicity}
The function \(D\mapsto R(D)\) is nonincreasing and convex on its effective domain. It is zero once \(D\) is at least the distortion achievable by a reproduction independent of \(X\).
\end{proposition}

<span id="proof-by-time-sharing"></span>

\begin{proof}
Nonincreasingness is immediate from enlarging the feasible set. Convexity follows by time sharing two test channels: choose one of two reproduction kernels with an independent coin, producing averaged distortion and averaged mutual information.

Explicitly mix two test channels with weights \(t\) and \(1-t\) without revealing the mixing index. Their average distortion is the weighted mean, while mutual information is at most the weighted mean by joint convexity of divergence. Taking arbitrarily near minimizers yields convexity. An independent reproduction has zero mutual information, and nonnegativity rules out a lower value.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Operational distortion and test channels

\begin{definition}\label{definition-operational-distortion-and-test-channels}
Given source law \(P_X\) and distortion
\(d(x,\widehat x)\), the rate-distortion function is
\[
R(D)=
\inf_{P_{\widehat X\mid X}:
\mathbb Ed(X,\widehat X)\le D}
I(X;\widehat X).
\]
\end{definition}

The optimizing conditional law is called a test channel. It is an information-theoretic object; an operational block code approximates its joint empirical behavior.

### Basic properties

\begin{theorem}\label{theorem-basic-properties}
\(R(D)\) is nonincreasing and convex in \(D\). It is zero for
\[
D\ge D_{\max}=
\inf_{\widehat x}\mathbb Ed(X,\widehat x),
\]
and, for lossless distortion on a finite alphabet,
\(R(0)=H(X)\).
\end{theorem}

\begin{proof}
Enlarging the feasible set makes \(R\) nonincreasing. For test channels \(W_1,W_2\) with distortions \(D_1,D_2\), introduce independent time-sharing variable \(J\) and use \(W_J\). The resulting distortion is
\(\lambda D_1+(1-\lambda)D_2\), while
\(I(X;\widehat X,J)\le
\lambda I_1+(1-\lambda)I_2\), proving convexity. A constant reconstruction gives \(D_{\max}\) at zero information. At zero lossless distortion, \(\widehat X=X\) surely, so information is \(H(X)\).
\end{proof}

### Binary symmetric source under Hamming distortion

\begin{theorem}\label{theorem-binary-symmetric-source-under-hamming-distortion}
If
\(X\sim\operatorname{Bernoulli}(1/2)\) and
\(d(x,\widehat x)=\mathbf1(x\ne\widehat x)\), then
\[
R(D)=\log2-h_2(D),
\qquad0\le D\le1/2.
\]
\end{theorem}

\begin{proof}
For every reconstruction,
\[
I(X;\widehat X)=H(X)-H(X\mid\widehat X).
\]
Let \(E=\mathbf1(X\ne\widehat X)\). Since \(X\) is determined by
\((\widehat X,E)\),
\(H(X\mid\widehat X)\le H(E)\le h_2(D)\), giving the lower bound.
Achieve it with \(\widehat X=X\oplus Z\),
\(Z\sim\operatorname{Bernoulli}(D)\) independent; then \(\widehat X\) is uniform and mutual information is \(\log2-h_2(D)\).
\end{proof}

### Gaussian source under squared error

\begin{theorem}\label{theorem-gaussian-source-under-squared-error}
If
\(X\sim N(0,\sigma^2)\), then
\[
R(D)=
\left[\frac12\log\frac{\sigma^2}{D}\right]_+.
\]
\end{theorem}

\begin{proof}
For any reconstruction,
\[
I(X;\widehat X)=h(X)-h(X\mid\widehat X)
=h(X)-h(X-\widehat X\mid\widehat X)
\ge h(X)-h(X-\widehat X).
\]
The error has variance at most \(D\), so Gaussian extremality gives
\(h(X-\widehat X)\le\tfrac12\log(2\pi eD)\). This proves the lower bound.
For achievability, let \(X=\widehat X+Z\) with independent
\(Z\sim N(0,D)\) and
\(\widehat X\sim N(0,\sigma^2-D)\). The distortion is \(D\), and
\(I(X;\widehat X)=\tfrac12\log(\sigma^2/D)\).
\end{proof}

### Shannon lower bound

\begin{theorem}\label{theorem-shannon-lower-bound}
For \(X\in\mathbb R^d\) under squared error,
\[
R(D)\ge
h(X)-\frac d2\log\left(2\pi e\frac Dd\right),
\]
when \(D=\mathbb E\|X-\widehat X\|^2\).
\end{theorem}

\begin{proof}
\[
I(X;\widehat X)\ge h(X)-h(X-\widehat X).
\]
Among errors with trace covariance at most \(D\), isotropic Gaussian error maximizes entropy, giving the displayed upper bound on error entropy.
\end{proof}

### Inverse distortion-rate function

\begin{definition}\label{definition-inverse-distortion-rate-function}
\[
D(R)=
\inf_{P_{\widehat X\mid X}:I(X;\widehat X)\le R}
\mathbb Ed(X,\widehat X).
\]
It is the generalized inverse of \(R(D)\) at continuity points and is nonincreasing and convex in an appropriate time-sharing sense.
\end{definition}

### Successive refinement

A source is successively refinable at distortions \(D_1>D_2\) if a coarse description at rate \(R(D_1)\) can be augmented to total rate \(R(D_2)\) without loss relative to separate optimal codes. Gaussian sources under squared error and symmetric discrete sources under Hamming distortion have this property; arbitrary sources need not.

### Remote source coding

If the encoder observes \(Y\) correlated with hidden source \(X\), the indirect rate-distortion function is
\[
\inf_{P_{\widehat X\mid Y}:
\mathbb Ed(X,\widehat X)\le D}
I(Y;\widehat X).
\]
This separates estimation from compression only in special models; generally the optimal representation balances both jointly.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For a fair bit under Hamming loss any fixed reproduction errs half the time. Distortion \(1/2\) therefore requires zero rate.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Use success probability 0.2.

\begin{hint}
Choose the more probable symbol.
\end{hint}

\begin{solution}
Always sending zero gives error 0.2. Any independent randomization averages the errors 0.2 and 0.8, so cannot improve this.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 10 on rate distortion theory.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
