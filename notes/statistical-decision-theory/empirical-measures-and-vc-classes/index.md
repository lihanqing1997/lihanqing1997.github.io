---
layout: note-detail
breadcrumb_child_label_en: "28. Empirical measures and VC classes"
breadcrumb_child_label_fr: "28. Mesures empiriques et classes VC"
breadcrumb_child_label_zh: "28. 经验测度与 VC 类"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/lower-bounds/"
note_next_url: "/notes/statistical-decision-theory/iid-experiments-and-dqm/"
note_kind: chapter
note_chapter: 28
---
{% capture lesson %}

**Learning goal.** Derive a uniform deviation bound by chaining and convert it into a minimum-distance risk bound.
{: .note-learning-goal}

Empirical measures provide a constructive route from testing geometry to estimators. A class of sets defines a probability distance; VC complexity controls its empirical fluctuation; minimizing that distance over a model yields finite-sample and asymptotic risk bounds.

### Set-indexed probability distances

\begin{definition}\label{definition-set-indexed-probability-distances}
For a class
\(\mathcal C\) of measurable sets, define
\[
d_{\mathcal C}(P,Q)
=
\sup_{A\in\mathcal C}|P(A)-Q(A)|.
\]
The empirical measure is
\[
P_n(A)=\frac1n\sum_{i=1}^n1\{X_i\in A\}.
\]
\end{definition}

If \(\mathcal C\) is the class of all measurable sets,
\(d_{\mathcal C}\) is total variation, but empirical and continuous laws are then maximally far apart. A smaller class trades resolution for estimability.

### VC uniform deviation

\begin{theorem}\label{theorem-vc-uniform-deviation}
Suppose \(X_i\) are i.i.d. from \(P\). Let \(\mathcal C\) be a nonempty countable class of measurable sets of finite VC dimension \(V\), or admit a countable subclass whose indicators approximate every member pointwise along a sequence. Put \(v=V\vee1\). For a universal \(C\) and \(t>0\),
\[
E d_{\mathcal C}(P_n,P)\le C\sqrt{v/n},\qquad
P\{d_{\mathcal C}(P_n,P)>C\sqrt{v/n}+\sqrt{t/(2n)}\}\le e^{-t}.
\]
\end{theorem}

\begin{proof}
The VC dimension is the largest number of points on which all binary labelings occur. Pointwise approximation and bounded convergence preserve both empirical and population averages, so we may take the countable subclass throughout. Our strategy is to pay for finer distinctions only at the scale of their smaller fluctuations.

**Step 1. Reduce to random signs.** Write \(f=1_A\) and take an independent copy \(X'_i\). Conditional expectation over the copy replaces \(f(X'_i)\) by \(Pf\). Moving the supremum and absolute value outside that conditional average can only reduce the result. Therefore
\[
E d_{\mathcal C}(P_n,P)
\le E\sup_f\left|n^{-1}\sum_i(f(X_i)-f(X'_i))\right|
\le 2E\sup_f|Z_f|,\quad Z_f=n^{-1}\sum_i\epsilon_i f(X_i).
\]
Indeed, independently swapping each pair preserves the joint law and multiplies its difference by an independent uniform sign \(\epsilon_i\). The triangle inequality then splits the two identically distributed terms.

**Step 2. Count traces.** On \(m\) points there are at most \(\sum_{j=0}^v\binom mj\) different indicator vectors. To see this, project onto the first \(m-1\) coordinates. Count each projected trace once, then add those that can end in either bit. The latter family has dimension at most \(v-1\), since any shattered set there could be enlarged by the last coordinate. Induction using Pascal's identity gives the bound, starting from one trace when \(m=0\) or dimension zero. For \(m\ge v\), multiply the sum by \((v/m)^v\), bound it by \((1+v/m)^m\le e^v\), and divide to get \((em/v)^v\).

**Step 3. Build small nets.** Condition on the data. There are finitely many distinct vectors. Give them distance \(d(f,g)^2=P_n(f-g)^2\), the fraction of disagreements. For \(0<r\le1\), choose a maximal collection of \(M\) vectors at pairwise distances greater than \(r\). It covers all vectors within \(r\) by maximality. Draw
\(m=v+\lceil 3\log M/r^2\rceil\)
coordinates uniformly with replacement. A pair agrees throughout with probability at most \((1-r^2)^m\le e^{-mr^2}\). For \(M>1\) the union bound over fewer than \(M^2\) pairs is less than one. Thus some projection distinguishes all \(M\) vectors. Step 2 gives \(M\le(em/v)^v\). With \(u=(\log M)/v\),
\[
u\le1+\log(2+3u/r^2)
\le1+\log(5/r^2)+\log(1+u).
\]
Since \(\log(1+u)\le u/2+1\) by maximizing the difference, \(\log M\le C_0v\log(e/r)\). This also holds for \(M=1\).

**Step 4. Sum increments.** For any pair the conditional sign moment generating function satisfies
\[
E_\epsilon e^{\lambda(Z_f-Z_g)}
=\prod_i\cosh(\lambda(f(X_i)-g(X_i))/n)
\le e^{\lambda^2 d(f,g)^2/(2n)}.
\]
Here \(\cosh x\le e^{x^2/2}\) follows from the power series since \((2k)!\ge2^k k!\). For \(N\) such increments of distance at most \(a\), Jensen's inequality and summing exponentials for both signs bound their expected maximum absolute value by
\(\log(2N)/\lambda+\lambda a^2/(2n)\).
Minimizing for \(\lambda>0\) yields \(a\sqrt{2\log(2N)/n}\) (zero distances give zero directly).

Let \(\pi_j f\) be a nearest point of the net at radius \(2^{-j}\), starting with a single vector at \(j=0\). Once \(2^{-J}<1/\sqrt n\), distinct traces cannot lie within that distance, so \(\pi_J f=f\) on the data. Telescope from level zero. The initial vector contributes at most \(1/\sqrt n\) by its second moment. At level \(j\ge1\), consecutive approximants are at distance at most \(3\cdot2^{-j}\), and the log of twice the number of pairs is at most \(C_1v(j+1)\) by Step 3. Taking absolute values and maxima at each level gives
\[
E_\epsilon\sup_f|Z_f|\le n^{-1/2}
+C_2\sqrt{v/n}\sum_{j\ge1}2^{-j}\sqrt{j+1}.
\]
The series converges by comparison with \(\sum_j2^{-j}(j+1)\). Step 1 gives the mean bound after averaging over the sample.

**Step 5. Concentrate.** Replacing one observation changes each empirical frequency by at most \(1/n\), hence changes the supremum by at most \(1/n\). Reveal the independent observations successively. Each increment in the conditional expectation of the supremum has conditional mean zero and conditional range of length at most \(1/n\), since the remaining observations are averaged with a common law. For any centered variable in an interval of length \(b\), its log moment generating function has value and derivative zero at zero and second derivative equal to the variance under exponential tilting. This variance is at most \(b^2/4\) by bounding squared distance from the midpoint. Integration twice bounds the log moment generating function by \(\lambda^2 b^2/8\). Apply this conditionally and iterate expectations over the \(n\) increments. The centered supremum has moment generating function at most \(e^{\lambda^2/(8n)}\). Markov's inequality with \(\lambda=4ns\) bounds the upper tail at \(s>0\) by \(e^{-2ns^2}\). Set \(s=\sqrt{t/(2n)}\).
\end{proof}

\begin{workedexample}[A zero-dimensional class]\label{vc-zero-dimension}
Take a fair coin and the singleton class consisting only of the heads event. No point admits both labels, so \(V=0\). With one observation the empirical frequency is zero or one. Both give absolute error \(1/2\), which explains the floor in \(v\).
\end{workedexample}

### Minimum-distance estimators

\begin{definition}\label{definition-minimum-distance-estimators}
For a model
\(\{P_\theta:\theta\in\Theta\}\), a minimum-distance estimator satisfies
\[
d_{\mathcal C}(P_n,P_{\hat\theta})
\leq
\inf_{\theta\in\Theta}
d_{\mathcal C}(P_n,P_\theta)+\eta_n.
\]
\end{definition}

\begin{theorem}[oracle inequality]\label{theorem-oracle-inequality}
Let
\[
\theta^\circ\in\arg\min_\theta
d_{\mathcal C}(P,P_\theta).
\]
Then
\[
d_{\mathcal C}(P,P_{\hat\theta})
\leq
2d_{\mathcal C}(P_n,P)
+d_{\mathcal C}(P,P_{\theta^\circ})
+\eta_n.
\]
\end{theorem}

\begin{proof}
By the triangle inequality and approximate optimality,
\[
\begin{aligned}
d_{\mathcal C}(P,P_{\hat\theta})
&\leq d_{\mathcal C}(P,P_n)
+d_{\mathcal C}(P_n,P_{\hat\theta})\\
&\leq d_{\mathcal C}(P,P_n)
+d_{\mathcal C}(P_n,P_{\theta^\circ})+\eta_n\\
&\leq2d_{\mathcal C}(P_n,P)
+d_{\mathcal C}(P,P_{\theta^\circ})+\eta_n.
\end{aligned}
\]
\(\square\)
\end{proof}

Under correct specification the approximation term vanishes. If \(\eta_n\to0\) in probability and the deviation tends to zero, the fitted distance tends to zero. For parameter consistency assume, for every \(\epsilon>0\),
\(\inf_{\|\theta-\theta_0\|\ge\epsilon}d_{\mathcal C}(P_{\theta_0},P_\theta)>0\).
Outside that ball the fitted distance would exceed a fixed positive threshold, an event of vanishing probability. Mere injectivity need not give this separation.

### Yatracos classes

\begin{definition}\label{definition-yatracos-classes}
For a dominated density model
\(\{p_\theta\}\), the Yatracos class is
\[
\mathcal Y
=
\{\{x:p_\theta(x)>p_\eta(x)\}:
\theta,\eta\in\Theta\}.
\]
\end{definition}

\begin{proposition}\label{proposition-yatracos-classes}
For model laws
\(P_\theta,P_\eta\),
\[
\|P_\theta-P_\eta\|_{\mathrm{TV}}
=
d_{\mathcal Y}(P_\theta,P_\eta).
\]
\end{proposition}

\begin{proof}
The signed density difference integrates to zero, so its positive and negative parts have equal integrals. The absolute integral over any set is bounded by this common mass. The positive region \(\{p_\theta>p_\eta\}\) attains it and belongs to the class.
\end{proof}

For any comparator \(P_\theta\), the triangle inequality in total variation, the last identity and two applications of the class triangle inequality give
\[
\begin{aligned}
\|P-P_{\hat\theta}\|_{\rm TV}
&\le\|P-P_\theta\|_{\rm TV}+d_{\mathcal Y}(P_\theta,P_{\hat\theta})\\
&\le3\|P-P_\theta\|_{\rm TV}+2d_{\mathcal Y}(P_n,P)+\eta_n.
\end{aligned}
\]
Indeed the second term on the first line is at most \(d_{\mathcal Y}(P_\theta,P)+d_{\mathcal Y}(P,P_{\hat\theta})\), and the oracle proof works for every comparator. Under the VC theorem's hypotheses the stochastic term has mean of order at most \(\sqrt{v/n}\).

### Testing from set classes

\begin{proposition}\label{proposition-testing-from-set-classes}
Given two model laws \(P,Q\), a set
\(A\) with \(P(A)-Q(A)\) near \(d_{\mathcal C}(P,Q)\) yields a test based on \(P_n(A)\). Hoeffding concentration gives exponentially small errors when
\[
|P(A)-Q(A)|\gg n^{-1/2}.
\]
\end{proposition}

For composite hypotheses, finite VC complexity permits uniform tests over separated model sets. Such tests are central both to frequentist minimum-distance estimators and to Bayesian posterior contraction.

\begin{proof}
Let \(p=P(A)>q=Q(A)\), interchanging names if necessary. Choose \(P\) when \(P_n(A)>(p+q)/2\), otherwise \(Q\). Each error requires a one-sided deviation of at least \((p-q)/2\). The centered bounded-variable argument in Step 5 applies to the frequency and its negative, so each probability is at most \(\exp(-n(p-q)^2/2)\). For shrinking gaps the exponent diverges if \(\sqrt n|p-q|\to\infty\).
\end{proof}

### Relation to empirical-process theory

This chapter isolates the decision-theoretic use of VC control. Companion chapters on symmetrization, Sauer–Shelah, entropy, Donsker convergence, and localized maximal inequalities are in <a href="{{ '/notes/empirical-processes/' | relative_url }}">Empirical processes</a>.

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{vc-gap}
For a fixed frequency gap of \(0.2\), how many observations suffice for each testing error to be at most \(0.05\)?

\begin{hint}
Invert the one-sided exponential bound.
\end{hint}

\begin{solution}
The exponent is \(n(0.2)^2/2=0.02n\). Thus \(n\ge50\log20\approx149.79\), so 150 observations suffice. This is a sufficient guarantee, not a lower bound.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Devroye and Lugosi, *Combinatorial Methods in Density Estimation* (2001), for minimum-distance estimators and Yatracos classes.
- van der Vaart and Wellner, *Weak Convergence and Empirical Processes* (1996), §§2.3 and 2.6, for symmetrization and VC entropy.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
