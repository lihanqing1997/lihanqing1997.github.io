---
layout: note-detail
breadcrumb_child_label_en: "26. Rates of M-estimators"
breadcrumb_child_label_fr: "26. Vitesses des M-estimateurs"
breadcrumb_child_label_zh: "26. M-估计量的收敛速度"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/m-estimators-consistency/"
note_next_url: "/notes/empirical-processes/sieve-and-penalized-estimators/"
note_kind: chapter
note_chapter: 26
---
{% capture lesson %}

**Learning goal.** Recover a rate from a rescaled criterion.
{: .note-learning-goal}

After consistency has localized an \(M\)-estimator, its rate is determined by a competition. The population criterion falls away from its maximum, while the empirical criterion oscillates over a neighborhood. The estimator cannot escape to a radius where deterministic loss uniformly dominates stochastic gain.

### Curvature and the local modulus

\begin{definition}\label{definition-curvature-and-the-local-modulus}
For
\(M_n(\theta)=P_nm_\theta\), \(M(\theta)=Pm_\theta\), define the local difference class
\[
\mathcal M_\delta
=
\{m_\theta-m_{\theta_0}:d(\theta,\theta_0)\leq\delta\}
\]
and its stochastic modulus
\[
\phi_n(\delta)
\geq
E^*\|\mathbb G_n\|_{\mathcal M_\delta}.
\]
\end{definition}

\begin{theorem}[rate theorem]\label{theorem-rate-theorem}
Suppose:

1. \(\hat\theta_n\to_p\theta_0\) and     \[     M_n(\hat\theta_n)     \geq M_n(\theta_0)-O_p(\delta_n^\alpha);     \]
2. for some \(\alpha>0\), \(c>0\), and all nearby \(\theta\),     \[     M(\theta)-M(\theta_0)     \leq-c\,d(\theta,\theta_0)^\alpha;     \]
3. \(\phi_n(\delta)/\delta^\beta\) is nonincreasing for some     \(0<\beta<\alpha\);
4. \(\delta_n\downarrow0\) satisfies     \[     \phi_n(\delta_n)\lesssim     \sqrt n\,\delta_n^\alpha.     \]

Then
\[
d(\hat\theta_n,\theta_0)=O_p(\delta_n).
\]
\end{theorem}

\begin{proof}\label{proof-1}
Consider shells
\[
S_{j,n}
=
\{\theta:2^{j-1}\delta_n<d(\theta,\theta_0)\leq2^j\delta_n\}.
\]
If \(\hat\theta_n\in S_{j,n}\), near-optimality and curvature imply that
\[
\sup_{\theta\in S_{j,n}}
|\mathbb G_n(m_\theta-m_{\theta_0})|
\gtrsim
\sqrt n\,2^{j\alpha}\delta_n^\alpha
\]
up to the smaller optimization error. Markov's inequality and the local maximal bound give probability at most
\[
\frac{\phi_n(2^j\delta_n)}
{\sqrt n\,2^{j\alpha}\delta_n^\alpha}
\leq
C2^{-j(\alpha-\beta)}
\frac{\phi_n(\delta_n)}
{\sqrt n\,\delta_n^\alpha}
\lesssim2^{-j(\alpha-\beta)}.
\]
The tail sum over \(j\geq J\) tends to zero as \(J\to\infty\). Thus
\(d(\hat\theta_n,\theta_0)/\delta_n\) is tight. \(\square\)
\end{proof}

The balancing equation
\[
\phi_n(\delta_n)\asymp\sqrt n\,\delta_n^\alpha
\]
is the memorable part, but it is only justified after curvature, localization, and the monotonicity needed for peeling have been established.

### The regular root-\(n\) regime

\begin{example}\label{example-the-regular-root-n-regime}
Suppose the criterion has quadratic curvature,
\[
M(\theta)-M(\theta_0)\leq-c\|\theta-\theta_0\|^2,
\]
and is \(L_2(P)\)-Lipschitz,
\[
\|m_\theta-m_{\theta_0}\|_{P,2}
\lesssim\|\theta-\theta_0\|.
\]
A finite-dimensional entropy bound gives
\(\phi_n(\delta)\lesssim\delta\). Balancing
\[
\delta_n\asymp\sqrt n\,\delta_n^2
\]
yields \(\delta_n=n^{-1/2}\).
\end{example}

Once root-\(n\) localization is known, a second-order Taylor expansion of the population criterion and a linear expansion of the empirical process usually produce asymptotic normality.

### Cube-root asymptotics

\begin{example}\label{example-cube-root-asymptotics}
In many threshold or maximum-score criteria, changing \(\theta\) by distance \(\delta\) changes the indicator only on a set of probability \(O(\delta)\). Hence
\[
\|m_\theta-m_{\theta_0}\|_{P,2}
\asymp\delta^{1/2}
\]
and the local empirical modulus is
\(\phi_n(\delta)\asymp\delta^{1/2}\). With quadratic population curvature,
\[
\delta_n^{1/2}
\asymp\sqrt n\,\delta_n^2,
\]
so
\[
\delta_n\asymp n^{-1/3}.
\]
\end{example}

The slower rate is not caused by flatter deterministic curvature; it comes from rougher stochastic increments. Pointwise discontinuity makes two nearby parameters differ on a thin region, whose Bernoulli fluctuation has standard deviation proportional to the square root of its probability.

### Argmax limits

\begin{theorem}[argmax continuous mapping]\label{theorem-argmax-continuous-mapping}
Let
\[
Z_n(h)
=
a_n\{M_n(\theta_0+r_n^{-1}h)-M_n(\theta_0)\},
\qquad h\in K_n.
\]
Suppose \(K_n\) eventually contains every fixed compact set, \(Z\) has continuous paths and \(Z_n\rightsquigarrow Z\) locally uniformly on \(\mathbb R^d\), \(Z\) has almost surely a unique maximizer \(\hat h\), and the maximizers
\(r_n(\hat\theta_n-\theta_0)\) are tight. Then
\[
r_n(\hat\theta_n-\theta_0)
\rightsquigarrow\hat h=\arg\max_hZ(h).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-argmax-continuous-mapping}
Let \(H_n\) denote the scaled maximizer and \(C\) a closed set. Fix a closed ball \(B_R\) centered at zero. If \(H_n\in C\cap B_R\), the supremum over \(C\cap B_R\) equals the supremum over \(B_R\) once that ball lies in \(K_n\). Ignore an empty intersection. Both suprema are Lipschitz in the uniform norm on this ball. Portmanteau for their difference being zero bounds the limsup probability by the corresponding equality probability for \(Z\). If the unique global maximizer of \(Z\) lies in \(B_R\), continuity on the compact intersection makes equality possible only if the maximizer belongs to \(C\). Therefore the closed-set bound is at most
\[
P(\hat h\in C)+P(\hat h\notin B_R)+\limsup_nP(H_n\notin B_R).
\]
Let \(R\) grow. The last two terms vanish by tightness. Apply Portmanteau again.
\end{proof}

Tightness comes from the rate theorem. Local process convergence identifies the shape of the limit. Uniqueness prevents the argmax map from being discontinuous at the limiting sample path.

\begin{example}[Chernoff-type limit]\label{example-chernoff-type-limit}
In one-dimensional cube-root problems the rescaled criterion often converges to
\[
Z(h)=\sigma W(h)-c h^2,
\]
where \(W\) is two-sided Brownian motion. Then
\[
n^{1/3}(\hat\theta_n-\theta_0)
\rightsquigarrow
\arg\max_{h\in\mathbb R}\{\sigma W(h)-ch^2\}.
\]
Brownian scaling shows this law equals
\((\sigma/c)^{2/3}\) times a universal Chernoff random variable, up to the normalization convention.
\end{example}

### Entropy-generated nonparametric rates

\begin{proposition}\label{proposition-entropy-generated-nonparametric-rates}
Suppose a local class has entropy
\[
\log N(\varepsilon,\mathcal M_\delta,L_2(P))
\lesssim\varepsilon^{-\gamma},
\qquad0<\gamma<2,
\]
and its \(L_2(P)\)-diameter is at most \(\delta\). Assume also that the centered process has separable sub-Gaussian increments in this same metric with a fixed scale constant and the class is anchored at zero. Under these extra hypotheses chaining gives
\[
\phi_n(\delta)\lesssim
\int_0^\delta\varepsilon^{-\gamma/2}\,\mathrm{d}\varepsilon
\asymp\delta^{1-\gamma/2}.
\]
With quadratic curvature and the consistency and near-optimality hypotheses of [Chapter 15](/notes/empirical-processes/entropy-and-maximal-inequalities/#proposition-rate-template), a guaranteed upper rate is
\[
\delta_n\asymp n^{-1/(2+\gamma)}.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-entropy-generated-nonparametric-rates}
Apply Dudley's bound in the specified increment metric. The integral equals \(\delta^{1-\gamma/2}/(1-\gamma/2)\) since \(\gamma<2\). Use that power as a majorant in the rate template, with exponent strictly below two. Balancing \(\sqrt n\,\delta^2=\delta^{1-\gamma/2}\) gives \(\delta^{1+\gamma/2}=n^{-1/2}\). The stated radius follows. Population covering numbers alone do not control empirical-process increments for arbitrary classes.
\end{proof}

At the critical exponent \(\gamma=2\), logarithmic factors appear; above it, the global entropy integral diverges and a truncated or model-specific local bound is necessary. Rates should therefore be derived from the actual localized class, not read mechanically from a global smoothness label.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(M_n(t)=-t^2+Zt/\sqrt n\) with standard normal \(Z\), the derivative vanishes at \(Z/(2\sqrt n)\). Negative curvature makes it the unique maximum.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Replace \(t^2\) by \(t^4\). Find the new scale.

\begin{hint}
Set the cubic derivative equal to the noise coefficient.
\end{hint}

\begin{solution}
The real solution is \(t=n^{-1/6}\sqrt[3]{Z/4}\). The derivative changes from positive to negative there. Flatter curvature gives a slower rate.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart (1998), *Asymptotic Statistics*, Chapter 5 on consistency, linearization and rates of M- and Z-estimators.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
