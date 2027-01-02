---
layout: note-detail
breadcrumb_child_label_en: "12. Sobolev spaces and traces"
breadcrumb_child_label_fr: "12. Espaces de Sobolev et traces"
breadcrumb_child_label_zh: "12. 索伯列夫空间与迹"
note_back_url: "/notes/differential-equations/"
note_prev_url: "/notes/differential-equations/distributions-and-weak-derivatives/"
note_next_url: "/notes/differential-equations/weak-formulations/"
note_kind: chapter
note_chapter: 12
---
{% capture lesson %}

**Learning goal.** Determine a boundary trace.
{: .note-learning-goal}

Sobolev spaces measure integrability of a function and its weak derivatives.
They supply complete energy spaces in which weak PDE formulations are well
posed and compactness is available.

### Definitions and completeness

\begin{definition}\label{definition-definitions-and-completeness}
For \(k\in\mathbb N\) and
\(1\le p\le\infty\),
\[
W^{k,p}(\Omega)
=\{u\in L^p(\Omega):D^\alpha u\in L^p,\ |\alpha|\le k\},
\]
with norm
\[
\|u\|_{W^{k,p}}
=\left(\sum_{|\alpha|\le k}\|D^\alpha u\|_p^p\right)^{1/p}
\]
for \(p<\infty\). \(H^k=W^{k,2}\) is Hilbert.
\end{definition}

\begin{theorem}\label{theorem-definitions-and-completeness}
\(W^{k,p}(\Omega)\) is Banach;
\(H^k(\Omega)\) is Hilbert.
\end{theorem}

\begin{proof}\label{proof-1}
A Cauchy sequence has
\(D^\alpha u_n\to v_\alpha\) in \(L^p\). Let \(u=v_0\). For every test
\(\varphi\),
\[
\int v_\alpha\varphi
=\lim_n\int D^\alpha u_n\,\varphi
=(-1)^{|\alpha|}\lim_n\int u_nD^\alpha\varphi
=(-1)^{|\alpha|}\int uD^\alpha\varphi.
\]
Hence \(v_\alpha=D^\alpha u\) weakly, and convergence holds in the Sobolev
norm.
\end{proof}

### Poincaré inequality

\begin{theorem}\label{theorem-poincare-inequality}
If \(\Omega\) is a bounded connected Lipschitz domain and \(1\le p<\infty\), then for
\(u\in W_0^{1,p}(\Omega)\),
\[
\|u\|_{L^p}\le C\|\nabla u\|_{L^p}.
\]
For general \(u\),
\[
\|u-u_\Omega\|_{L^p}\le C\|\nabla u\|_{L^p},
\qquad
u_\Omega=|\Omega|^{-1}\int_\Omega u.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-poincare-inequality}
For a compactly supported smooth function extend by zero to a containing cube of side \(D\). Integrate its first derivative along each line from the left face, use Hölder and then integrate the other coordinates. This gives \(\|u\|_p\le D\|\partial_1u\|_p\). Pass by density to \(W_0^{1,p}\). For the mean version, failure would give functions of mean zero and norm one with gradients tending to zero by subtraction and rescaling.

The finite-\(p\) compactness argument in the Rellich proof below gives a strongly converging subsequence. Its limit has distributional gradient zero by testing against smooth compactly supported functions. On each interior ball mollification makes it a constant, and overlapping balls and connectedness make the constant global. The mean passes to the limit by Hölder, so this constant is zero, contradicting norm one.
\end{proof}

A compactness proof argues by contradiction: otherwise normalized functions
would have gradients tending to zero. Rellich compactness gives a strong
\(L^p\) limit that is constant; zero trace or zero mean makes that constant
zero, contradicting normalization.

### Sobolev embeddings

For \(1\le p<d\),
\[
W^{1,p}(\mathbb R^d)
\hookrightarrow L^{p^*}(\mathbb R^d),
\qquad
p^*=\frac{dp}{d-p}.
\]
On bounded Lipschitz domains, analogous embeddings hold, and the embedding into
\(L^q\) is compact for \(q<p^*\). If \(p>d\), Morrey's inequality gives a
Hölder representative:
\[
|u(x)-u(y)|
\le C\|\nabla u\|_{L^p}|x-y|^{1-d/p}.
\]

### Trace theorem

\begin{theorem}\label{theorem-trace-theorem}
On a bounded Lipschitz domain, restriction of functions smooth up to the boundary to the boundary extends uniquely to a bounded
surjective map
\[
\operatorname{Tr}:H^1(\Omega)\to H^{1/2}(\partial\Omega).
\]
Moreover,
\[
H_0^1(\Omega)=\ker(\operatorname{Tr}).
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-trace-theorem}
In the flat half-space take the tangential Fourier transform \(v(\xi,t)\) and put \(a=(1+|\xi|^2)^{1/2}\). For smooth compactly supported data up to the boundary, integration of \(-(|v|^2)'\) and Young's inequality give
\[
a|v(\xi,0)|^2\le\int_0^\infty(a^2|v|^2+|\partial_t v|^2)\,dt.
\]
Plancherel gives the trace bound. Conversely \(v(\xi,t)=e^{-at}\widehat g(\xi)\) has trace \(g\) and the integral equals \(a|\widehat g(\xi)|^2\), giving a bounded lifting. Zero-trace functions extend by zero across the plane in \(H^1\), since the boundary term in weak integration by parts is the trace and vanishes. Translation inward followed by smoothing at smaller radius then approximates them by functions supported away from the boundary.

For a bounded Lipschitz graph cover use a finite smooth partition and flatten by subtracting the graph height. The bi-Lipschitz changes preserve \(H^1\) bounds by the weak chain rule and bounded Jacobians. The boundary \(H^{1/2}\) norm is equivalently given by chart norms, since the fractional difference quotient has comparable distances and surface measures in these charts. Apply the flat estimate piecewise. Smooth restrictions are dense by reflecting the flattened pieces, returning to the original coordinates and mollifying the resulting extension, so the trace is unique.

For surjectivity lift each localized boundary function and multiply by a chart cutoff equal to one on its boundary support before adding. For kernel elements use the inward approximations on each chart. After returning to the original variables their compact supports stay inside the domain and ordinary mollification finishes the approximation. The converse inclusion follows by continuity from compactly supported smooth functions.
\end{proof}

A trace is not pointwise evaluation of an arbitrary \(L^2\) equivalence
class. It is a continuous boundary value determined by interior regularity.
The fractional space \(H^{1/2}\) is the exact natural boundary regularity for
\(H^1\).

### Compactness

\begin{theorem}[Rellich--Kondrachov]\label{theorem-rellich-kondrachov}
For a
bounded Lipschitz domain,
\[
H^1(\Omega)\hookrightarrow L^2(\Omega)
\]
compactly.
\end{theorem}

\begin{proof}\label{proof-of-theorem-rellich-kondrachov}
For \(1\le p<\infty\) extend a bounded \(W^{1,p}\) family to a common bounded region in Euclidean space. To see the extension bound use a finite partition on boundary graph charts. Flatten each graph by \((x',t)\mapsto(x',t+\varphi(x'))\), reflect evenly across \(t=0\), multiply by a cutoff inside the chart and return. The two changes have bounded derivatives almost everywhere and unit absolute Jacobian, so the weak chain rule bounds both norms. Even reflection doubles their \(p\)th-power integrals and the boundary terms cancel by matching values. Interior pieces extend by zero.

Now \(\|u(\cdot+h)-u\|_p\le |h|\|\nabla u\|_p\) by line integration and density. Convolution with a smooth unit-mass kernel supported in a radius-\(\epsilon\) ball changes the norm by at most \(\epsilon\|\nabla u\|_p\) in the sense of the norm of the difference. At fixed \(\epsilon\) the convolutions are uniformly bounded and equicontinuous by Hölder applied to the kernel and its derivatives. Their common compact support makes them precompact in \(L^p\) by Arzelà–Ascoli. Approximate uniformly in the family as \(\epsilon\downarrow0\) to get total boundedness of the original restrictions. Completeness gives compact embedding, in particular at \(p=2\).
\end{proof}

Bounded energy sequences therefore have strongly \(L^2\)-convergent
subsequences. Weak convergence controls derivatives; compact embedding upgrades
the function itself, enabling passage through many nonlinear lower-order
terms.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The smooth function \(x(1-x)\) on \([0,1]\) has zero values at both ends and therefore zero trace in \(H^1\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can \(1+x\) belong to \(H_0^1(0,1)\)?

\begin{hint}
Evaluate its trace.
\end{hint}

\begin{solution}
Its trace is \((1,2)\). The trace is continuous and zero on compactly supported smooth functions, hence on their closure. Membership is impossible.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Evans, *Partial Differential Equations*, 2nd ed., Chapter 5 on weak derivatives, Sobolev spaces and traces.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
