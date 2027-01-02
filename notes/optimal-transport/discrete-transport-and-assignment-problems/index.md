---
layout: note-detail
breadcrumb_child_label_en: "3. Discrete transport and assignment problems"
breadcrumb_child_label_fr: "3. Transport discret et problèmes d'affectation"
breadcrumb_child_label_zh: "3. 离散传输与指派问题"
note_back_url: "/notes/optimal-transport/"
note_prev_url: "/notes/optimal-transport/monge-problem/"
note_next_url: "/notes/optimal-transport/wasserstein-distances/"
note_template: unified-v1
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Solve a small transport problem and certify its optimality with dual variables.
{: .note-learning-goal}

For finitely supported measures, optimal transport is a linear program. This is not merely a numerical approximation: the finite model displays the primal polytope, dual potentials, complementary slackness, integrality, and nonuniqueness in completely explicit form.

### The transport polytope {#the-transport-polytope}

\begin{definition}[The transport polytope]\label{definition-the-transport-polytope}
Let
\[
\mu=\sum_{i=1}^m a_i\delta_{x_i},
\qquad
\nu=\sum_{j=1}^n b_j\delta_{y_j},
\]
where \(a_i,b_j\ge0\) and \(\sum_i a_i=\sum_j b_j=1\). A coupling is an \(m\times n\) matrix \(P=(p_{ij})\) satisfying
\[
p_{ij}\ge0,\qquad
\sum_jp_{ij}=a_i,\qquad
\sum_ip_{ij}=b_j.
\]
The feasible set
\[
U(a,b)=\{P\ge0:P\mathbf1_n=a,\ P^\top\mathbf1_m=b\}
\]
is the transport polytope.
\end{definition}

\begin{proposition}[The transport polytope]\label{proposition-the-transport-polytope}
If all \(a_i,b_j>0\), the affine hull of \(U(a,b)\) has dimension \((m-1)(n-1)\). The polytope is nonempty, compact, and convex.
\end{proposition}

\begin{proof}\label{proof-1}
The product matrix \(P^0=(a_ib_j)\) satisfies
\[
\sum_jp^0_{ij}=a_i\sum_jb_j=a_i,\qquad
\sum_ip^0_{ij}=b_j\sum_ia_i=b_j.
\]
Thus \(U(a,b)\ne\varnothing\). Every feasible matrix has \(0\le p_{ij}\le\min(a_i,b_j)\); the equality constraints and the nonnegative orthant are closed. Therefore \(U(a,b)\) is closed and bounded, hence compact. For feasible \(P,Q\),
\[
((1-t)P+tQ)\mathbf1=a,\quad ((1-t)P+tQ)^\top\mathbf1=b,\quad (1-t)P+tQ\ge0
\]
for \(0\le t\le1\), proving convexity.

Let \(L(P)=(P\mathbf1,P^\top\mathbf1)\). A dependence among the \(m+n\) constraints has coefficients \((\alpha,\beta)\) satisfying
\[
0=\alpha\cdot P\mathbf1+\beta\cdot P^\top\mathbf1
=\sum_{ij}(\alpha_i+\beta_j)p_{ij}\quad\text{for every }P.
\]
Testing matrices with one nonzero entry gives
\[
\alpha_i+\beta_j=0\ (\forall i,j)
\quad\Longleftrightarrow\quad
\alpha_i=t\ (\forall i),\ \beta_j=-t\ (\forall j).
\]
Thus \(\dim\ker L^\top=1\), \(\operatorname{rank}L=m+n-1\), and
\[
\dim\{P:L(P)=(a,b)\}=mn-(m+n-1)=(m-1)(n-1).
\]
Since \(\delta=\min_{ij}a_ib_j>0\), every \(H\in\ker L\) with \(\|H\|_\infty<\delta\) satisfies \(P^0+H>0\) and is feasible. Hence the polytope contains a relative open neighborhood in this affine space and has that entire space as its affine hull.
\end{proof}

### Primal and dual linear programs {#primal-and-dual-linear-programs}

\begin{theorem}[Finite Kantorovich duality]\label{theorem-finite-kantorovich-duality}
For the cost matrix \(C=(c_{ij})\),
\[
\min_{P\in U(a,b)}\sum_{i,j}c_{ij}p_{ij}
=
\max_{\substack{u_i+v_j\le c_{ij}}}
\left\{\sum_i a_iu_i+\sum_jb_jv_j\right\}.
\]
\end{theorem}

\begin{proof}[Proof using finite-dimensional linear-programming duality.]\label{proof-2}
With row multipliers \(u\in\mathbb R^m\) and column multipliers \(v\in\mathbb R^n\),
\[
\begin{aligned}
L(P,u,v)
&=\sum_{ij}c_{ij}p_{ij}+\sum_i u_i\left(a_i-\sum_jp_{ij}\right)+\sum_jv_j\left(b_j-\sum_ip_{ij}\right)\\
&=a\cdot u+b\cdot v+\sum_{ij}(c_{ij}-u_i-v_j)p_{ij}.
\end{aligned}
\]
If some \(c_{ij}-u_i-v_j<0\), taking \(p_{ij}\to\infty\) and all other entries zero makes \(L\to-\infty\). If all coefficients are nonnegative, the minimum over \(P\ge0\) is attained at zero. Therefore
\[
\inf_{P\ge0}L(P,u,v)=
\begin{cases}a\cdot u+b\cdot v,&u_i+v_j\le c_{ij}\ \forall i,j,\\-\infty,&\text{otherwise}.\end{cases}
\]
For feasible \(P\) and feasible \((u,v)\), the gap is
\[
\sum_{ij}c_{ij}p_{ij}-a\cdot u-b\cdot v
=\sum_{ij}p_{ij}(c_{ij}-u_i-v_j)\ge0.
\]
The primal is feasible and compact, and its objective is finite because \(C\) is a real matrix. The finite-dimensional LP duality theorem therefore gives equality and attainment of the two optimal values. The gap vanishes exactly when every nonnegative summand vanishes:
\[
p_{ij}(c_{ij}-u_i-v_j)=0\quad(\forall i,j).
\]
Together with equality of optimal values, this proves the complementary-slackness corollary as well.
\end{proof}

\begin{corollary}[Complementary slackness]\label{corollary-complementary-slackness}
A feasible \(P\) and feasible \((u,v)\) are optimal if and only if
\[
p_{ij}>0\quad\Longrightarrow\quad u_i+v_j=c_{ij}.
\]
Thus positive transport occurs only along tight dual edges.
\end{corollary}

\begin{proof}\label{proof-of-corollary-complementary-slackness}
Subtract the dual value from the primal value. The marginal equations give the gap \(\sum_{ij}p_{ij}(c_{ij}-u_i-v_j)\). Every summand is nonnegative by feasibility. The gap vanishes exactly when each positive entry has zero slack. Strong duality identifies gap zero with simultaneous optimality.
\end{proof}

### Assignment and the Birkhoff polytope {#assignment-and-the-birkhoff-polytope}

\begin{theorem}[Birkhoff--von Neumann theorem]\label{theorem-birkhoff-von-neumann-theorem}
Every \(n\times n\) doubly stochastic matrix is a convex combination of permutation matrices. Consequently, the extreme points of
\[
\mathcal B_n=\{P\ge0:P\mathbf1=\mathbf1,\ P^\top\mathbf1=\mathbf1\}
\]
are exactly the permutation matrices.
\end{theorem}

\begin{proof}\label{proof-3}
Join row \(i\) to column \(j\) when \(p_{ij}>0\). For row set \(S\) with neighbor set \(N(S)\),
\[
|S|=\sum_{i\in S}\sum_jp_{ij}
=\sum_{j\in N(S)}\sum_{i\in S}p_{ij}
\le\sum_{j\in N(S)}\sum_ip_{ij}=|N(S)|.
\]
Hall's matching theorem (the finite combinatorial input) supplies a permutation \(\sigma\) with \(p_{i,\sigma(i)}>0\) for every \(i\). Set \(\varepsilon=\min_i p_{i,\sigma(i)}\). If \(\varepsilon=1\), the row sums force \(P=P_\sigma\). Otherwise \(0<\varepsilon<1\) and
\[
Q=\frac{P-\varepsilon P_\sigma}{1-\varepsilon}\ge0,\qquad
Q\mathbf1=\frac{\mathbf1-\varepsilon\mathbf1}{1-\varepsilon}=\mathbf1,
\qquad Q^\top\mathbf1=\mathbf1.
\]
Thus \(P=\varepsilon P_\sigma+(1-\varepsilon)Q\). At least one selected positive entry becomes zero, and no zero entry becomes positive:
\[
\#\{(i,j):q_{ij}>0\}<\#\{(i,j):p_{ij}>0\}.
\]
Induction on this finite integer terminates at permutation matrices. Substitution gives \(P=\sum_{r=1}^N\theta_rP_{\sigma_r}\), \(\theta_r\ge0\), \(\sum_r\theta_r=1\).

If \(P_\sigma=tA+(1-t)B\) with \(0<t<1\) and \(A,B\in\mathcal B_n\), then
\[
(P_\sigma)_{ij}=0\ \Longrightarrow\ a_{ij}=b_{ij}=0,
\qquad \sum_ja_{ij}=\sum_jb_{ij}=1
\ \Longrightarrow\ a_{i,\sigma(i)}=b_{i,\sigma(i)}=1.
\]
Hence \(A=B=P_\sigma\): permutations are extreme. Conversely the convex decomposition shows an extreme matrix must itself be a permutation. Finally, linearity gives
\[
\langle C,P\rangle=\sum_r\theta_r\langle C,P_{\sigma_r}\rangle
\ge\min_\sigma\langle C,P_\sigma\rangle,
\]
which proves the assignment corollary after dividing by \(n\) for probability masses.
\end{proof}

\begin{corollary}[Assignment corollary]\label{corollary-assignment-corollary}
For equal-weight measures with \(m=n\), a linear transport cost has an optimal permutation plan. The Kantorovich relaxation therefore has the same value as the discrete assignment problem, though the relaxed optimizer may be nonunique.
\end{corollary}

\begin{proof}\label{proof-of-corollary-assignment-corollary}
For equal masses \(1/n\), \(nP\) is doubly stochastic. Its Birkhoff decomposition writes \(P\) as a convex combination of matrices \(P_\sigma/n\). The cost is the same convex combination of their costs. At least one permutation has cost no larger than the average, and each scaled permutation is itself feasible. This proves both equality and attainment.
\end{proof}

### Network structure and integrality {#network-structure-and-integrality}

The constraint matrix is the incidence matrix of a bipartite graph and is totally unimodular. Hence if the supplies and demands are integers, every vertex of the transport polytope is integral. This is why a min-cost flow algorithm returns an integral shipment without adding integer constraints. In the equal-unit case, integrality reduces the vertices to assignments.

\begin{proposition}[Sparse vertices]\label{proposition-sparse-vertices}
Every nondegenerate vertex of \(U(a,b)\) has exactly \(m+n-1\) positive entries; every vertex has at most \(m+n-1\) positive entries.
\end{proposition}

\begin{proof}\label{proof-4}
Suppose the positive support contains a simple cycle with edges \((i_r,j_r)\), \((i_{r+1},j_r)\), \(1\le r\le k\), where \(i_{k+1}=i_1\). Define \(H\) by
\[
h_{i_rj_r}=1,\qquad h_{i_{r+1}j_r}=-1,
\qquad h_{ij}=0\text{ off the cycle}.
\]
Each row and column of \(H\) sums to zero. For \(0<\varepsilon<\min\{p_{ij}:(i,j)\text{ lies on the cycle}\}\),
\[
P^\pm=P\pm\varepsilon H\ge0,\quad
P^\pm\mathbf1=a,\quad (P^\pm)^\top\mathbf1=b,
\quad P=\tfrac12(P^++P^-),\quad P^+\ne P^-.
\]
So a vertex cannot have a cycle. Its support is a forest on \(m+n\) vertices; with \(k\ge1\) connected components, the number of positive entries is
\[
|E|=(m+n)-k\le m+n-1.
\]
A nondegenerate basic feasible solution has as many positive variables as the constraint rank, namely \(m+n-1\). Its forest therefore has \(k=1\), so it is a spanning tree.
\end{proof}

### A complete two-by-three example {#a-complete-two-by-three-example}

\begin{example}[A complete two-by-three example]\label{example-a-complete-two-by-three-example}
Take
\[
a=(1/2,1/2),\qquad b=(1/4,1/2,1/4),\qquad
C=\begin{pmatrix}0&1&3\\2&1&0\end{pmatrix}.
\]
Consider
\[
P^\star=
\begin{pmatrix}
1/4&1/4&0\\
0&1/4&1/4
\end{pmatrix}.
\]
Its row and column sums are \(a,b\), and its cost is \(1/2\). The dual variables
\[
u=(0,0),\qquad v=(0,1,0)
\]
satisfy \(u_i+v_j\le c_{ij}\) and have dual value \(b\cdot v=1/2\). Primal and dual values agree, proving optimality. Every positive entry of \(P^\star\) lies on a tight edge, which displays complementary slackness directly.
\end{example}

### From discrete to continuous transport {#from-discrete-to-continuous-transport}

Approximating \(\mu,\nu\) by empirical or quantized measures turns continuous transport into a sequence of finite linear programs. The later stability theorem in <a href="{{ '/notes/optimal-transport/stability-and-convergence-of-transport-costs/' | relative_url }}">Existence and stability of optimal plans</a> explains when their optimal values and plans converge. Entropic regularization will later replace the sparse polytope optimizer by a smooth positive matrix that can be found through diagonal scaling.

\begin{workedexample}[Checking a primal assignment by dual prices]\label{worked-transfer}
For equal masses on two rows and columns with costs \((1,5)\) in the first row and \((4,2)\) in the second, the diagonal plan costs 1.5. Row prices \((1,2)\) and column prices \((0,0)\) satisfy all four inequalities and yield the same weighted value 1.5. The matching upper and lower bounds certify optimality.
\end{workedexample}

### Exercises {#exercises}

<p class="note-exercise-topic">primal and dual certificates</p>

\begin{exercises}
\begin{exercise}\label{exercise-3-1}
In the two-by-three example, replace \(c_{13}=3\) by zero. Does the displayed plan remain optimal?

\begin{hint}
Recheck the dual inequality at the modified entry; an old certificate may cease to be feasible.
\end{hint}

\begin{solution}
Yes. The displayed dual variables remain feasible, and both primal and dual values remain \(1/2\). Changing a cost on an unused edge need not change the optimizer, but feasibility must be rechecked.
\end{solution}
\end{exercise}

\begin{exercise}\label{exercise-3-2}
For \(a=b=(1/2,1/2)\) and \(C=\begin{pmatrix}0&1\\1&0\end{pmatrix}\), find the optimal plan and a dual certificate.

\begin{hint}
Match the identical locations, then seek potentials whose sum never exceeds an entry of the cost matrix.
\end{hint}

\begin{solution}
The diagonal plan \(P=I/2\) has cost zero; zero dual variables give the same value. Positive off-diagonal mass costs more, so the plan is unique.
\end{solution}
\end{exercise}
\end{exercises}

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">Sources and further reading</h3>
<p><a href="https://arxiv.org/abs/1803.00567">Peyré–Cuturi, <em>Computational optimal transport</em>, §§2–3</a>, for finite transport and algorithms. Linear-programming duality is the imported finite-dimensional result.</p>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
