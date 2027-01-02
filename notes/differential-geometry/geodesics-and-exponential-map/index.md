---
layout: note-detail
breadcrumb_child_label_en: "13. Geodesics and exponential map"
breadcrumb_child_label_fr: "13. Géodésiques et application exponentielle"
breadcrumb_child_label_zh: "13. 测地线与指数映射"
note_back_url: "/notes/differential-geometry/"
note_prev_url: "/notes/differential-geometry/levi-civita-connection/"
note_next_url: "/notes/differential-geometry/curvature-tensors/"
note_kind: chapter
note_chapter: 13
---
{% capture lesson %}

**Learning goal.** Evaluate the sphere exponential map.
{: .note-learning-goal}

Geodesics are curves whose velocity is parallel along itself. They are the
straightest curves defined by the connection and, locally, the shortest
curves defined by the metric.

### Geodesic equation

\begin{definition}\label{definition-geodesic-equation}
A curve \(\gamma\) is a
geodesic if
\[
\frac{D\dot\gamma}{\mathrm{d}t}=0.
\]
In coordinates,
\[
\ddot\gamma^k+\Gamma^k_{ij}(\gamma)\dot\gamma^i\dot\gamma^j=0.
\]
\end{definition}

\begin{proposition}\label{proposition-geodesic-equation}
For each
\((p,v)\in TM\), there is a unique maximal geodesic with
\(\gamma(0)=p\), \(\dot\gamma(0)=v\). Its speed is constant.
\end{proposition}

\begin{proof}\label{proof-1}
The coordinate equation is a
smooth first-order ODE on \(TM\), giving existence and uniqueness. Metric
compatibility gives
\[
\frac{\mathrm{d}}{\mathrm{d}t}|\dot\gamma|^2
=2g(D\dot\gamma/\mathrm{d}t,\dot\gamma)=0.
\]
\end{proof}

### The exponential map and normal coordinates

\begin{definition}\label{definition-the-exponential-map-and-normal-coordinates}
For vectors for which the
geodesic exists to time \(1\),
\[
\exp_p(v)=\gamma_v(1).
\]
\end{definition}

\begin{theorem}\label{theorem-the-exponential-map-and-normal-coordinates}
\(\mathrm{d}(\exp_p)_0=\operatorname{id}_{T_pM}\). Hence \(\exp_p\) is a
diffeomorphism from a neighborhood of \(0\) onto a normal neighborhood of
\(p\).
\end{theorem}

\begin{proof}\label{proof-2}
Scaling the geodesic parameter
gives \(\exp_p(tv)=\gamma_v(t)\). Therefore
\[
\mathrm{d}(\exp_p)_0v
=\left.\frac{\mathrm{d}}{\mathrm{d}t}\right|_{0}\exp_p(tv)
=\dot\gamma_v(0)=v.
\]
The inverse function theorem supplies the local diffeomorphism.
\end{proof}

Normal coordinates centered at \(p\) satisfy
\[
g_{ij}(p)=\delta_{ij},\qquad
\Gamma^k_{ij}(p)=0,\qquad
\partial_kg_{ij}(p)=0.
\]
Curvature remains visible in second derivatives; normal coordinates remove
coordinate acceleration at one point, not intrinsic curvature.

### First variation and local minimization

\begin{theorem}[first variation of energy]\label{theorem-first-variation-of-energy}
For a variation \(\Gamma(s,t)\) of \(\gamma\), with variational field \(V\),
\[
\left.\frac{\mathrm{d}}{\mathrm{d}s}\right|_0E(\Gamma_s)
=g(V,\dot\gamma)\big|_a^b
-\int_a^bg\!\left(V,\frac{D\dot\gamma}{\mathrm{d}t}\right)\mathrm{d}t.
\]
Thus fixed-endpoint critical points of energy are geodesics.
\end{theorem}

\begin{proof}\label{proof-3}
Differentiate under the
integral, use metric compatibility and torsion-freeness to interchange the
covariant \(s\)- and \(t\)-derivatives, then integrate by parts:
\[
\int g(DV/\mathrm{d}t,\dot\gamma)\,\mathrm{d}t
=g(V,\dot\gamma)\big|_a^b-\int g(V,D\dot\gamma/\mathrm{d}t)\,\mathrm{d}t.
\]
\end{proof}

\begin{theorem}[Gauss lemma]\label{theorem-gauss-lemma}
Radial geodesics are
orthogonal to the images under \(\exp_p\) of spheres in \(T_pM\). Consequently
in a normal ball the radial geodesic uniquely minimizes length from \(p\) to each point of the ball, up to increasing reparametrization.
\end{theorem}

\begin{proof}\label{proof-of-theorem-gauss-lemma}
Vary unit initial vectors \(u(s)\) and set \(F(t,s)=\exp_p(tu(s))\). With \(T=F_t\) and \(S=F_s\), torsion freedom gives \(\nabla_T S=\nabla_S T\). Metric compatibility and the geodesic equation give \(\partial_t\langle T,S\rangle=\frac12\partial_s\|T\|^2=0\). Since \(S=0\) at \(t=0\), the pairing vanishes. The tangent to any curve in polar coordinates now has squared speed equal to squared radial speed plus a nonnegative angular term.

Its length from the center is at least the total change of radius. Equality requires no angular motion away from the center and no reversal of radius, giving the radial path. Leaving a normal ball costs at least its radius by applying this bound up to each smaller sphere, longer than the radial distance to any interior point.
\end{proof}

### Completeness

\begin{theorem}[Hopf-Rinow]\label{theorem-hopf-rinow}
For a connected
Riemannian manifold, the following are equivalent: metric completeness;
geodesic completeness; compactness of closed bounded sets. Under these
conditions every two points are joined by a minimizing geodesic.
\end{theorem}

\begin{proof}\label{proof-of-theorem-hopf-rinow}
A metric-complete manifold has complete geodesics. A geodesic has constant speed, so a finite-time endpoint would give a Cauchy limit of its positions. In a compact coordinate neighborhood of that limit the bounded speed bounds coordinate velocities by positive definiteness. Smooth geodesic ODE continuation on this compact part of the tangent bundle extends past the endpoint.

Suppose now every geodesic extends indefinitely. Fix \(p,q\) at distance \(r>0\) and a small normal sphere of radius \(\epsilon<r\) about \(p\). Every nearly shortest curve meets this compact sphere, so a point \(x\) on it minimizes distance to \(q\) with \(d(x,q)=r-\epsilon\), by the triangle inequality and passage to the infimum. Extend the unit radial geodesic \(\gamma\) through \(x\) to time \(r\). The set of \(t\) in \([\epsilon,r]\) with \(d(\gamma(t),q)=r-t\) is closed and nonempty. At such a time \(d(p,\gamma(t))=t\) by the triangle inequality.

If its largest time were below \(r\), repeat the sphere construction at \(\gamma(t)\) with a sufficiently small radius \(s<r-t\). Joining the radial segment there to the new minimizing sphere point gives a path of length \(t+s\) whose endpoint is at distance \(r-t-s\) from \(q\). It minimizes from \(p\), again by the triangle inequality. It cannot have a corner. In normal coordinates around a corner of unequal unit directions \(v,w\), the two nearby points have coordinates \(-hv,hw\) and a straight coordinate shortcut has length \(h\|v+w\|+o(h)<2h\). Thus the new segment continues \(\gamma\), contradicting maximality. Hence \(\gamma(r)=q\) and it minimizes.

The closed metric ball of radius \(R\) is consequently the image under \(\exp_p\) of the closed tangent ball of radius \(R\), compact by finite dimension. Every closed bounded set is a closed subset of such a ball. Conversely a Cauchy sequence is bounded and therefore has compact closure under this last condition. A convergent subsequence forces convergence of the full Cauchy sequence.
\end{proof}

\begin{example}\label{example-completeness}
The punctured plane with its
Euclidean metric is incomplete: the curve \(t\mapsto(t,0)\), \(t\downarrow0\),
has finite length but no endpoint in the manifold. Completeness is therefore
global and is not implied by smoothness of the metric.
\end{example}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
From the north pole \(p\) of the unit sphere along unit tangent \(v\), the geodesic is \(p\cos t+v\sin t\). At \(\pi/2\) it reaches \(v\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Why does injectivity fail at radius \(\pi\)?

\begin{hint}
Evaluate the sine term.
\end{hint}

\begin{solution}
Every unit direction gives \(-p\) at that time because \(\sin\pi=0\). Distinct tangent vectors share an image.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Lee, *Introduction to Riemannian Manifolds*, 2nd ed., Chapters 2 and 4–8 on metrics, connections, geodesics and curvature.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
