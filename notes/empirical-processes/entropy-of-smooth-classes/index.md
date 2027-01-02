---
layout: note-detail
breadcrumb_child_label_en: "13. Entropy of smooth classes"
breadcrumb_child_label_fr: "13. Entropie des classes régulières"
breadcrumb_child_label_zh: "13. 光滑函数类的熵"
note_back_url: "/notes/empirical-processes/"
note_prev_url: "/notes/empirical-processes/vc-classes/"
note_next_url: "/notes/empirical-processes/chaining-and-gaussian-comparison/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Translate smoothness into an entropy exponent.
{: .note-learning-goal}

VC dimension measures combinatorial regularity. Smoothness, compactness, and shape restrictions provide a different source of small entropy: nearby domain points constrain nearby function values. The exponent in the entropy rate records how many local degrees of freedom remain after those analytic constraints are imposed.

### Parametric Lipschitz families

\begin{proposition}\label{proposition-parametric-lipschitz-families}
Let \(\Theta\subset\mathbb R^q\) have diameter at most \(D\), and suppose
\[
|f_\theta(x)-f_\eta(x)|
\leq L(x)\|\theta-\eta\|_2.
\]
Then, for every \(Q\) with \(\|L\|_{Q,2}<\infty\),
\[
N\!\left(
\varepsilon\|L\|_{Q,2},
\{f_\theta:\theta\in\Theta\},L_2(Q)
\right)
\leq\left(1+\frac{2D}{\varepsilon}\right)^q.
\]
\end{proposition}

\begin{proof}\label{proof-1}
An \(\varepsilon\)-net \(\theta_1,\ldots,\theta_N\) of \(\Theta\) induces a net \(f_{\theta_1},\ldots,f_{\theta_N}\), because
\[
\|f_\theta-f_{\theta_j}\|_{Q,2}
\leq\|L\|_{Q,2}\|\theta-\theta_j\|_2.
\]
Apply the Euclidean volume bound from the preceding page. \(\square\)
\end{proof}

Thus a \(q\)-parameter model has logarithmic entropy
\[
\log N(\varepsilon)\lesssim q\log(1/\varepsilon).
\]
This is qualitatively smaller than the polynomial entropy of an infinite-dimensional smoothness ball.

### Hölder balls

\begin{definition}\label{definition-holder-balls}
Write \(s=m+\alpha\), where \(m\in\mathbb N_0\) and \(0<\alpha\leq1\). The Hölder norm on \([0,1]^d\) is
\[
\|f\|_{C^s}
=
\max_{|\beta|\leq m}\|D^\beta f\|_\infty
+
\max_{|\beta|=m}
\sup_{x\ne y}
\frac{|D^\beta f(x)-D^\beta f(y)|}{\|x-y\|_2^\alpha}.
\]
Let \(C_M^s([0,1]^d)=\{f:\|f\|_{C^s}\leq M\}\).
\end{definition}

\begin{theorem}[Kolmogorov–Tikhomirov entropy]\label{theorem-kolmogorovtikhomirov-entropy}
For fixed \(d,s,M\) with \(s,M>0\), constants \(0<c<C<\infty\) exist such that, for sufficiently small \(\varepsilon\),
\[
c\varepsilon^{-d/s}
\leq
\log N(\varepsilon,C_M^s([0,1]^d),\|\cdot\|_\infty)
\leq
C\varepsilon^{-d/s}.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Let the mesh be \(h=1/k\). Record each derivative of order \(j\le m\) at each grid vertex to precision \(h^{s-j}\) by rounding. Visit the vertices in a path of adjacent grid points, reversing direction on alternating rows and recursively on successive slices. At the first point there are at most polynomially many choices in \(k\) since all derivatives are bounded. At a neighbor, Taylor prediction of a derivative of order \(j\) from the preceding records has error at most \(C h^{s-j}\).

Indeed the Hölder remainder has this order, and each recorded error of order \(j+\ell\) is multiplied by a step of order \(h^\ell\). Thus only boundedly many new rounded values are possible per vertex. The log count is at most \(C(k+1)^d\). Taylor expansion from a nearest vertex gives sup distance at most \(C h^s\) for functions with the same code. Choosing a representative of every nonempty code and \(k\) of order \(\varepsilon^{-1/s}\) proves the upper bound.

For \(M>0\), put one fixed smooth bump of maximum one, supported in the middle half of the unit cube, into each of \(k^d\) small cubes. Rescale width by \(h\) and height by \(a h^s\). Each order-\(j\) derivative is bounded by \(Ca h^{s-j}\), and the order-\(m\) Hölder seminorm is at most \(Ca\) by scaling within a cube and separation across supports.

A sufficiently small fixed \(a>0\) makes every sum of a subset of the bumps admissible. Distinct sums have distance \(a h^s\). Choose \(k\) of order \(\varepsilon^{-1/s}\) with \(a h^s>2\varepsilon\). A ball of radius \(\varepsilon\) contains at most one of the \(2^{k^d}\) sums. Taking logarithms gives the lower bound.
\end{proof}

\begin{corollary}[Donsker threshold]\label{corollary-donsker-threshold}
Since \(L_2(P)\)-distance is bounded by sup-norm distance,
\[
\int_0^1
\sqrt{\log N(\varepsilon,C_M^s,L_2(P))}
\,\mathrm{d}\varepsilon
\lesssim
\int_0^1\varepsilon^{-d/(2s)}\,\mathrm{d}\varepsilon.
\]
The power integral on the right is finite exactly when \(s>d/2\). Subject to measurability, a uniformly bounded Hölder ball is therefore universally Donsker when \(s>d/2\).
\end{corollary}

\begin{proof}\label{proof-of-corollary-donsker-threshold}
The sup cover works for every probability law, so its entropy bounds the supremum over finitely supported laws as well. Use the constant envelope \(M\) and integrate the power \(\varepsilon^{-d/(2s)}\). Its integral at zero is finite precisely for \(d/(2s)<1\). Apply the uniform criterion to the separable Hölder ball. This threshold is for the displayed sufficient bound. A law supported at one point can give a finite integral even below the threshold.
\end{proof}

The threshold is not merely decorative. Below it, the class contains too many small-scale oscillations for a supremum-norm Gaussian limit under arbitrary \(P\). It is the same smoothness-versus-dimension balance that appears in nonparametric rates.

### Sobolev balls and compact embeddings

\begin{theorem}\label{theorem-sobolev-balls-and-compact-embeddings}
Let \(s>0\). Assume a bounded domain \(\Omega\subset\mathbb R^d\) has a Sobolev norm equivalent, in an \(L_2\)-orthonormal basis, to the weighted sequence norm with weights \(j^{s/d}\). This includes the periodic cube with Fourier weights \((1+\|k\|^2)^{s/2}\) since the number of lattice points of norm at most \(R\) is comparable to \(R^d\) for \(R\ge1\) by inner and outer cubes. Then the unit ball of \(W^{s,2}(\Omega)\) satisfies
\[
\log N(\varepsilon,B_{W^{s,2}},L_2(\Omega))
\asymp\varepsilon^{-d/s}.
\]
In particular, the embedding \(W^{s,2}(\Omega)\hookrightarrow L_2(\Omega)\) is compact for \(s>0\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-sobolev-balls-and-compact-embeddings}
By the norm comparison the ball lies between two fixed multiples of \(\{x:\sum_jj^{2s/d}x_j^2\le1\}\). It suffices to prove the estimate for this ellipsoid. Put \(a=s/d\).

The first \(m\) coordinates contain a Euclidean ball of radius \(m^{-a}\). Choose \(m=\lfloor(2\varepsilon)^{-1/a}\rfloor\). The volume bound on any projected cover gives at least \(2^m\) balls. For the upper bound take \(J\) minimal with \(2^{-aJ}\le\varepsilon/2\). The norm of the tail on \(j\ge2^J\) is at most \(2^{-aJ}\) by the ellipsoid constraint.

On each block \(2^k\le j<2^{k+1}\), \(0\le k<J\), cover a ball of radius \(2^{-ak}\) in dimension \(2^k\) at accuracy \(u_k=(\varepsilon/2)2^{k-J}\). These accuracies sum to at most \(\varepsilon/2\). The product cover, extended by zero, has total error at most \(\varepsilon\). By the volume covering estimate its log count is at most
\[
\sum_{k<J}2^k\log(1+2^{1-ak}/u_k)
\le C_a\sum_{k<J}2^k(1+J-k)\le C'_a2^J.
\]
Here \(1/\varepsilon\le2^{aJ}/2\) and \(\sum_{\ell\ge1}(1+\ell)2^{-\ell}<\infty\). Minimality gives \(2^J\lesssim\varepsilon^{-1/a}\). If centers in the set are required, replace each occupied ball by a representative at twice the radius. This changes only constants. Finite covers at every scale give total boundedness in complete \(L_2\), hence relative compactness.
\end{proof}

For other boundary conditions first verify the norm comparison. A formal expansion in eigenfunctions alone does not establish it.

### Shape-constrained classes

\begin{theorem}[External result. monotone functions]\label{theorem-monotone-functions}
For the class \(\mathcal M\) of nondecreasing functions \([0,1]\to[0,1]\),
\[
\log N_{[]}(\varepsilon,\mathcal M,L_2(P))
\lesssim\varepsilon^{-1}
\]
uniformly over probability laws \(P\). Hence \(\mathcal M\) is \(P\)-Donsker for every \(P\).
\end{theorem}

**Imported result.** van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, Theorem 2.7.5. The sharp order-restricted bracketing estimate is used for nondecreasing functions in \([0,1]\) and exponent two. Extend them constantly outside the interval and regard \(P\) as supported on \([0,1]\). Restricting the brackets back preserves their widths. The square root bound integrates since \(\int_0^1u^{-1/2}\,\mathrm du=2\). The bracketing criterion in Chapter 8 now gives the claimed limit.

A monotone function may jump and need not be smooth, but it can spend its total variation only once. The entropy exponent \(1\) records this order restriction. Convexity likewise restricts how slopes may change. For uniformly bounded convex functions on a compact convex subset of \(\mathbb R^d\), the characteristic interior sup-norm entropy rate is
\[
\log N(\varepsilon)\asymp\varepsilon^{-d/2},
\]
with boundary behavior requiring care when no Lipschitz bound is imposed.

### Sequence ellipsoids

\begin{example}\label{example-sequence-ellipsoids}
In \(\ell^2\), let
\[
\mathcal E(a)=
\left\{\theta:\sum_{j\geq1}\frac{\theta_j^2}{a_j^2}\leq1\right\},
\qquad a_1\geq a_2\geq\cdots\downarrow0.
\]
Coordinates with \(a_j\ll\varepsilon\) are invisible at resolution \(\varepsilon\). A useful entropy approximation is
\[
\log N(\varepsilon,\mathcal E(a),\ell^2)
\asymp
\sum_{j:a_j\gtrsim\varepsilon}
\log\!\left(\frac{a_j}{\varepsilon}\right).
\]
If \(a_j\asymp j^{-s/d}\), this sum has order \(\varepsilon^{-d/s}\), recovering the Sobolev rate.
\end{example}

### Entropy exponents and statistical regimes

If a local class satisfies
\[
\log N(\varepsilon)\asymp\varepsilon^{-\alpha},
\]
then its Dudley integral near zero behaves as
\[
\int_0^\delta\varepsilon^{-\alpha/2}\,\mathrm{d}\varepsilon.
\]
It is finite at zero when \(\alpha<2\), logarithmically critical at \(\alpha=2\), and divergent when \(\alpha>2\). Divergence of this particular integral does not prove that no useful limit or rate exists; it says that global Donsker control by this entropy route is too coarse. Localization, a weaker topology, or problem-specific cancellation may still succeed.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(d=3,s=2\) the square-root power is \(3/4\), giving integral \(4\delta^{1/4}\) up to \(\delta\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How does \(d=4\) change this bound?

\begin{hint}
Compare the exponent with one.
\end{hint}

\begin{solution}
Now the integrand is \(u^{-1}\), with integral \(\log(\delta/a)\) from \(a\) to \(\delta\). The sufficient integrability check stops working as \(a\downarrow0\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart and Wellner (1996), *Weak Convergence and Empirical Processes*, §2.7 on smooth and monotone function classes.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
