---
layout: note-detail
breadcrumb_child_label_en: "25. Regularity of optimal maps and general costs"
breadcrumb_child_label_fr: "25. Régularité des applications optimales et coûts généraux"
breadcrumb_child_label_zh: "25. 最优映射的正则性与一般代价"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/monge-ampere-equation/"
note_next_url: "/notes/optimal-transport/unbalanced-optimal-transport/"
note_template: unified-v1
note_kind: chapter
note_chapter: 25
---
{% capture lesson %}

**Learning goal.** Separate plan existence, map existence, and regularity, and recognize the extra geometry needed for general costs.
{: .note-learning-goal}

Existence of a transport map is not the same as regularity. Even smooth positive densities can produce a discontinuous map when the domains or the cost have the wrong geometry. This page separates the Euclidean quadratic theory from the structural conditions needed for general costs.

### Twist and nondegeneracy {#twist-and-nondegeneracy}

\begin{definition}[Twist and nondegeneracy]\label{definition-twist-and-nondegeneracy}
A \(C^2\) cost \(c:\Omega\times\Lambda\to\mathbb R\) satisfies the twist condition if, for every \(x\), the map
\[
y\longmapsto D_xc(x,y)
\]
is injective. It is nondegenerate if \(\det D^2_{xy}c(x,y)\ne0\) throughout the domain. Under twist, define the \(c\)-exponential \(Y(x,p)\) by
\[
D_xc(x,Y(x,p))=p.
\]
\end{definition}

\begin{proposition}[Map induced by a differentiable potential]\label{proposition-map-induced-by-a-differentiable-potential}
Let \((\varphi,\psi)\) be optimal dual potentials and suppose \(\varphi\) is differentiable at \(x\). If \((x,y)\) belongs to the contact set, then
\[
D\varphi(x)=D_xc(x,y).
\]
Under twist, \(y=Y(x,D\varphi(x))\) is unique.
\end{proposition}

\begin{proof}\label{proof-1}
Fix a contact pair \((x,y)\), with \(x\) an interior differentiability point of \(\varphi\), and set \(F(z)=c(z,y)-\psi(y)-\varphi(z)\). Feasibility and contact mean
\[
F(z)\ge0\quad(\forall z),\qquad F(x)=0.
\]
For every vector \(a\) and small \(h\) with \(x+ha\) in the domain,
\[
\frac{F(x+ha)-F(x)}h\ge0\quad(h>0),\qquad
\frac{F(x+ha)-F(x)}h\le0\quad(h<0).
\]
Differentiability makes both limits equal \((D_xc(x,y)-D\varphi(x))\cdot a\); it is therefore zero. Taking the coordinate vectors gives \(D\varphi(x)=D_xc(x,y)\). Under twist, \(y\mapsto D_xc(x,y)\) is injective, so two contact destinations would satisfy
\[
D_xc(x,y_1)=D\varphi(x)=D_xc(x,y_2)\quad\Longrightarrow\quad y_1=y_2.
\]
If \(\varphi\) is differentiable source-almost everywhere, disintegration of an optimal plan supported on contact forces its conditional law to be the Dirac mass at this unique destination. The measurable Dirac-kernel criterion from Chapter 1 then gives a transport map.
\end{proof}

### The generated Jacobian equation {#the-generated-jacobian-equation}

Differentiate \(D\varphi(x)=D_xc(x,T(x))\):
\[
D^2\varphi(x)
=D^2_{xx}c(x,T(x))+D^2_{xy}c(x,T(x))DT(x).
\]
Nondegeneracy therefore gives
\[
DT=(D^2_{xy}c)^{-1}\{D^2\varphi-D^2_{xx}c\}.
\]
Combining its determinant with \(f(x)=g(T(x))|\det DT(x)|\) yields a generated Jacobian equation. Quadratic cost has \(D^2_{xy}c=-I\) and reduces, after the usual change of potential, to Monge--Ampère.

### Interior regularity for quadratic cost {#interior-regularity-for-quadratic-cost}

\begin{theorem}[Caffarelli interior regularity (external theorem)]\label{theorem-caffarelli-interior-regularity-external-theorem}
Let \(\Omega,\Lambda\subset\mathbb R^d\) be bounded open convex domains. Suppose
\[
0<\lambda\le f,g\le\Lambda_0<\infty
\]
on their supports, and let \(u\) be the Brenier potential. Then \(u\) is strictly convex and \(u\in C^{1,\alpha}_{\mathrm{loc}}(\Omega)\) for some \(\alpha>0\) depending only on the dimension and density bounds, on compact subsets of the source interior. If \(f,g\in C^{k,\alpha}\) and are bounded away from zero, then \(u\in C^{k+2,\alpha}_{\mathrm{loc}}\).
\end{theorem}
{: data-result-status="external"}

\begin{remark}[Analytic input]\label{remark-analytic-input}
The multidimensional statement is an external regularity theorem. Density bounds control Monge–Ampère mass, convex target geometry gives strict convexity and interior localization, and section estimates give Hölder control of the gradient. Smooth-density conclusions additionally use the regularity theory for the equation; they do not follow by applying uniformly elliptic estimates before a Hessian bound has been established. See <a href="https://cvgmt.sns.it/paper/2813/">Santambrogio, Chapter 1</a>. The one-dimensional counterpart admits the complete elementary proof below.
\end{remark}
{: data-result-status="external"}

\begin{proposition}[One-dimensional regularity with explicit bounds]\label{proposition-one-dimensional-regularity-with-explicit-bounds}
Let \(f\in C^{k,\alpha}([a,b])\), \(g\in C^{k,\alpha}([c,d])\), \(k\ge0\), \(0<\alpha<1\), have equal positive mass, and suppose \(0<\lambda\le f,g\le M\). Their monotone map satisfies
\[
T=G^{-1}\circ F\in C^{k+1,\alpha}([a,b]),\qquad
T'=\frac{f}{g\circ T},\qquad \frac\lambda M\le T'\le\frac M\lambda.
\]
Its potential \(u(x)=\int_a^xT(s)\,\mathrm{d}s\) belongs to \(C^{k+2,\alpha}\).
\end{proposition}

\begin{proof}\label{proof-2}
Put \(F(x)=\int_a^xf(s)\,\mathrm{d}s\), \(G(y)=\int_c^yg(s)\,\mathrm{d}s\), and let \(M_0\) be their common total mass. Positivity gives
\[
G:[c,d]\to[0,M_0]\text{ bijective},\qquad G'=g\ge\lambda>0.
\]
The inverse-function theorem therefore gives \(T=G^{-1}\circ F\in C^1\). Differentiating \(G(T(x))=F(x)\) gives
\[
g(T(x))T'(x)=f(x),\qquad
T'(x)=\frac{f(x)}{g(T(x))},\qquad
\lambda/M\le T'(x)\le M/\lambda.
\]
In particular \(T\) is \(L\)-Lipschitz with \(L=M/\lambda\). Denoting Hölder seminorms by \([\cdot]_\alpha\), for \(k=0\) we have
\[
\begin{aligned}
|T'(x)-T'(x')|
&\le\frac{|f(x)-f(x')|}{\lambda}
+\frac{M}{\lambda^2}|g(T(x))-g(T(x'))|\\
&\le\left(\frac{[f]_\alpha}{\lambda}+\frac{M[g]_\alpha L^\alpha}{\lambda^2}\right)|x-x'|^\alpha.
\end{aligned}
\]
Thus \(T\in C^{1,\alpha}\).

For higher regularity, suppose \(1\le j\le k\) and \(T\in C^{j,\alpha}\). Repeated chain rule has the explicit finite form
\[
(g\circ T)^{(j)}
=\sum_{m_1+2m_2+\cdots+jm_j=j}
\frac{j!}{m_1!\cdots m_j!}\,
(g^{(m_1+\cdots+m_j)}\circ T)
\prod_{\ell=1}^j\left(\frac{T^{(\ell)}}{\ell!}\right)^{m_\ell}.
\]
Every factor is Hölder continuous; bounded products remain Hölder because \([ab]_\alpha\le\|a\|_\infty[b]_\alpha+\|b\|_\infty[a]_\alpha\). Thus \(h=g\circ T\in C^{j,\alpha}\). Since \(h\ge\lambda\), the reciprocal \(r=1/h\) satisfies the recursion obtained from \((hr)^{(j)}=0\):
\[
r^{(j)}=-\frac1h\sum_{\ell=1}^j\binom j\ell h^{(\ell)}r^{(j-\ell)}.
\]
Induction gives \(r\in C^{j,\alpha}\), and the product rule gives \(T'=fr\in C^{j,\alpha}\), hence \(T\in C^{j+1,\alpha}\). Starting from the base case proves the assertion through \(j=k\). Finally \(u'=T\), so \(u\in C^{k+2,\alpha}\).
\end{proof}

### Global boundary regularity {#global-boundary-regularity}

\begin{theorem}[Global regularity (external theorem, smooth uniformly convex setting)]\label{theorem-global-regularity-external-theorem-smooth-uniformly-convex-setting}
If \(\Omega,\Lambda\) are uniformly convex domains with sufficiently smooth boundaries, \(f,g\in C^{k,\alpha}\) are positive and bounded away from zero, and their masses agree, then the Brenier potential satisfies
\[
u\in C^{k+2,\alpha}(\overline\Omega)
\]
for \(k\ge0\), \(0<\alpha<1\), and \(C^{k+2,\alpha}\) uniformly convex boundaries, up to an additive constant, and \(\nabla u:\overline\Omega\to\overline\Lambda\) is a diffeomorphism.
\end{theorem}
{: data-result-status="external"}

A statement of the boundary theorem is <a href="https://people.math.ethz.ch/~afigalli/papers-pdf/Boundary-regularity-in-optimal-transportation.pdf">Chen–Figalli, Theorem 1.1</a>; higher derivatives follow under the displayed higher smoothness assumptions. Its proof requires oblique boundary estimates for the second boundary condition \(\nabla u(\Omega)=\Lambda\). Ordinary Dirichlet theory is not applicable because the boundary values of \(u\) are not prescribed.

### What can go wrong {#what-can-go-wrong}

\begin{example}[Nonconvex target]\label{example-nonconvex-target}
If the target has separated components, nearby source points may be sent to different components. The resulting optimal map can jump across an interface even when both densities are smooth. Convexity of the target prevents this geometric tearing in the quadratic theory.
\end{example}

\begin{example}[Vanishing density]\label{example-vanishing-density}
If \(g\) approaches zero, the equation \(\det D^2u=f/g(\nabla u)\) can force unbounded Hessian eigenvalues. Positivity and two-sided density bounds are therefore genuine ellipticity assumptions.
\end{example}

### The Ma--Trudinger--Wang curvature {#the-ma-trudinger-wang-curvature}

For a general cost, twist and nondegeneracy produce a map and an equation but do not guarantee continuity. Define
\[
A_{ij}(x,p)=D^2_{x_ix_j}c(x,Y(x,p)).
\]
With the sign convention used here, the Ma--Trudinger--Wang tensor is
\[
\operatorname{MTW}_{(x,p)}(\xi,\eta)
=-\frac{\partial^2 A_{ij}}{\partial p_k\partial p_l}
\xi_i\xi_j\eta_k\eta_l,
\qquad \xi\cdot\eta=0.
\]
The weak MTW condition requires this quantity to be nonnegative; the strong condition requires a positive lower bound proportional to \(|\xi|^2|\eta|^2\).

\begin{proposition}[External result. Regularity roadmap (qualitative)]\label{proposition-regularity-roadmap-qualitative}
On bounded Euclidean domains assume a \(C^4\) cost on their closures, twist in both variables with invertible mixed Hessian, mutual strong \(c\)-convexity of the domains, and weak MTW. With probability densities bounded above and bounded away from zero on both domains, the optimal map has a locally Hölder continuous injective representative in the source interior. Without weak MTW there are examples with smooth positive data and discontinuous transport.
\end{proposition}

**Imported result.** The interior estimate uses [Figalli, Kim and McCann, Theorem 2.1](https://people.math.ethz.ch/~afigalli/papers-pdf/Holder-continuity-and-injectivity-of-optimal-maps.pdf). The stated cost hypotheses are the regularity, twist, strong domain convexity and weak cross-curvature hypotheses there. The upper and lower density bounds control both density ratios on the product, so take the full source interior for the local conclusion. The counterexample direction is Loeper, *On the regularity of solutions of optimal transportation problems*, §3, concerning failure of the weak condition. This is an existence of bad data claim. A particular pair of densities may still admit a continuous map. Neither conclusion follows from formal differentiation of the transport equation alone.

The tensor measures how \(c\)-support functions bend relative to one another. Quadratic Euclidean cost has zero MTW curvature. On a Riemannian manifold, the squared geodesic distance connects this tensor to sectional curvature, while the cut locus creates an additional obstruction to smoothness.

### Transport on manifolds {#transport-on-manifolds}

For \(c(x,y)=\tfrac12d_M(x,y)^2\), the optimal map takes the form
\[
T(x)=\exp_x(-\nabla\varphi(x))
\]
for the dual convention \(\varphi+\psi\le c\), since \(D_x(d_M(x,y)^2/2)=-\log_x y\) away from the cut locus. Regularity requires that optimal pairs avoid the cut locus, because the squared distance ceases to be smooth there. Curvature, injectivity radius, and \(c\)-convexity of the target jointly replace Euclidean convexity.

### A practical hierarchy of conclusions {#a-practical-hierarchy-of-conclusions}

The assumptions should be read in layers. Lower semicontinuity gives an optimal plan. Twist plus differentiability gives an optimal map. Positive density bounds and convexity yield continuity and interior regularity for quadratic cost. Smooth uniformly convex boundaries give global regularity. For general costs, MTW-type curvature is the additional geometric condition controlling continuity of the map.

\begin{workedexample}[A density zero and a singular derivative]\label{worked-transfer}
From the uniform law on \([0,1]\) to density \(2y\) there, the target CDF is \(y^2\), so the increasing map is \(\sqrt x\). Its derivative \(1/(2\sqrt x)\) diverges at the left boundary. Positivity in the open interval does not give a uniform derivative bound up to that boundary.
\end{workedexample}

### Exercises {#exercises}

<p class="note-exercise-topic">assumptions that prevent tearing</p>

\begin{exercises}
\begin{exercise}\label{exercise-25-1}
Check twist and nondegeneracy for \(c(x,y)=|x-y|^2/2\).

\begin{hint}
Differentiate the cost first in the source variable, then in the target variable.
\end{hint}

\begin{solution}
\(D_xc=x-y\) is injective in \(y\), and \(D^2_{xy}c=-I\) is invertible. Also \(A(x,p)=I\), so the MTW tensor is zero.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-25-2}
Why does a disconnected target suggest discontinuities even for smooth positive densities on each component?

\begin{hint}
Consider what a continuous image of a connected source can cover.
\end{hint}

\begin{solution}
A continuous map from a connected source has connected image. A map transporting positive mass onto both separated target components must separate source regions; continuity across their interface is obstructed.
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<p><a href="https://cvgmt.sns.it/paper/2813/">Santambrogio, <em>Optimal transport for applied mathematicians</em>, Chapter 1</a>, for quadratic map regularity, and <a href="https://doi.org/10.1007/978-3-540-71050-9">Villani, <em>Optimal transport: old and new</em></a>, for general-cost and MTW theory. The MTW paragraph is a qualitative roadmap; it deliberately does not substitute for a full regularity theorem.</p>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
