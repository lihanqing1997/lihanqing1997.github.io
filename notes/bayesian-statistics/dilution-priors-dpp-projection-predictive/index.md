---
layout: note-detail
breadcrumb_child_label_en: "42. Dilution priors, DPP priors, and projection predictive inference"
breadcrumb_child_label_fr: "42. A priori de dilution, a priori DPP et inférence prédictive par projection"
breadcrumb_child_label_zh: "42. 稀释先验、DPP 先验与投影预测推断"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/bayesian-model-averaging/"
note_next_url: "/notes/bayesian-statistics/posterior-compression-density-ratio-diagnostics/"
note_kind: chapter
note_chapter: 42
---
{% capture lesson %}

**Learning goal.** Measure a determinant penalty for redundancy.
{: .note-learning-goal}

### Redundancy problem

When predictors are strongly correlated, many models represent nearly the same predictive information. Ordinary independent model priors can overcount a scientific idea just because it has many redundant encodings.

\begin{definition}\label{definition-redundancy-problem}
A dilution prior assigns smaller total prior mass to clusters of similar models. A determinantal point process prior favors diverse subsets through probabilities proportional to \(\det(K_S)\), where \(K_S\) is a similarity kernel submatrix.
\end{definition}

\begin{proposition}\label{proposition-redundancy-problem}
If two predictors are nearly identical, a DPP prior with similarity kernel \(K\) assigns small prior mass to including both because \(\det(K_{\{j,k\}})=K_{jj}K_{kk}-K_{jk}^2\) is small when \(K_{jk}^2\approx K_{jj}K_{kk}\).
\end{proposition}

\begin{proof}\label{proof-1}
For a two-by-two kernel submatrix, compute the determinant. Near collinearity makes the two columns nearly linearly dependent, and determinant measures squared volume.
\end{proof}

### Projection predictive inference

\begin{definition}\label{definition-projection-predictive-inference}
Projection predictive inference chooses a smaller model by minimizing predictive discrepancy from a reference posterior, for example
\[
\min_{\theta_S}D\{p(\tilde y\mid x,\theta_{\mathrm{ref}})\|p_S(\tilde y\mid x_S,\theta_S)\}.
\]
\end{definition}

\begin{remark}\label{remark-projection-predictive-inference}
Projection targets predictive preservation, not exact recovery of the true support. This is essential when redundant predictors make exact support scientifically unstable.
\end{remark}

### Volume interpretation of DPP priors

\begin{proposition}\label{proposition-volume-interpretation-of-dpp-priors}
If columns indexed by \(S\) are represented by feature vectors \(v_j\), then \(\det(V_S^\top V_S)\) is the squared volume of the parallelepiped spanned by those vectors. A DPP prior therefore penalizes nearly collinear sets.
\end{proposition}

\begin{proof}\label{proof-2}
The Gram determinant formula states that the squared \(s\)-dimensional volume of \(v_{j_1},\ldots,v_{j_s}\) is \(\det(V_S^\top V_S)\). Near linear dependence makes this determinant small.
\end{proof}

### Projection predictive target

\begin{remark}\label{remark-projection-predictive-target}
Projection predictive inference answers a different question from selection consistency: find a small model that preserves the reference posterior predictive distribution. This is often the scientifically stable question under collinearity.
\end{remark}

### Equivalence classes of redundant models

\begin{definition}\label{definition-equivalence-classes-of-redundant-models}
Let \(d(M,M')\) measure predictive or column-space distance between models. A dilution prior seeks approximately
\[
\sum_{M'\in B(M,\varepsilon)}
\Pi(M')
\]
to remain stable when a model representation is duplicated by nearly equivalent predictors.
\end{definition}

Uniform model priors are uniform over syntactic subsets, not predictive directions. Duplicating one predictor changes posterior prior odds even though the span of possible fitted values changes little.

### Determinantal point-process model prior

\begin{definition}\label{definition-determinantal-point-process-model-prior}
Let \(L\succeq0\) be a \(p\times p\) similarity-quality matrix. An \(L\)-ensemble determinantal point process assigns
\[
\Pi(S)=\frac{\det(L_S)}{\det(I+L)},
\qquad S\subseteq[p].
\]
\end{definition}

\begin{theorem}[normalization]\label{theorem-normalization}
\[
\sum_{S\subseteq[p]}\det(L_S)
=\det(I+L).
\]
\end{theorem}

\begin{proof}\label{proof-3}
Diagonalize
\[
L=U\operatorname{diag}(\lambda_1,\ldots,\lambda_p)U^\top.
\]
The sum of all principal minors of size \(k\) is the \(k\)-th elementary symmetric polynomial in the eigenvalues. Summing over \(k\) gives
\[
\prod_{j=1}^p(1+\lambda_j)=\det(I+L).
\]
\end{proof}

\begin{proposition}\label{proposition-determinantal-point-process-model-prior}
If
\[
L_{ij}=q_iq_jv_i^\top v_j
\]
with normalized feature vectors \(v_j\), then
\[
\det(L_S)
=\left(\prod_{j\in S}q_j^2\right)
\det(V_S^\top V_S).
\]
The first factor rewards individual quality; the Gram determinant penalizes collinearity.
\end{proposition}

\begin{proof}\label{proof-of-proposition-determinantal-point-process-model-prior}
Write \(D_S\) for the diagonal matrix of qualities and stack the feature vectors as columns of \(V_S\). Then \(L_S=D_S V_S^\top V_S D_S\). Multiplicativity of determinants gives two copies of \(\prod q_j\). If the columns are dependent the Gram matrix is singular, so the weight is zero even when all qualities are large.
\end{proof}

### Fixed-size DPP and model dimension

A \(k\)-DPP conditions on \(|S|=k\):
\[
\Pi(S\mid|S|=k)
\propto\det(L_S).
\]
A separate prior on \(k\) controls model-size complexity. Without it, determinant repulsion alone may still favor overly large or small subsets depending on \(L\)'s spectrum.

### Projection predictive objective

\begin{definition}\label{definition-projection-predictive-objective}
Let a reference posterior draw \(\theta^\star\) define predictive density
\[
p^\star(\widetilde y\mid x,\theta^\star).
\]
For submodel \(S\), its projected parameter solves
\[
\theta_S^\perp(\theta^\star)
\in\arg\min_{\theta_S}
E_{x\sim\nu}
\operatorname{KL}\left\{
p^\star(\cdot\mid x,\theta^\star)
\|p_S(\cdot\mid x,\theta_S)
\right\}.
\]
\end{definition}

\begin{theorem}[Gaussian linear projection]\label{theorem-gaussian-linear-projection}
Suppose the reference predictive mean is
\[
\mu^\star=X\beta^\star
\]
and the submodel uses \(X_S\beta_S\) with common Gaussian noise variance. Then
\[
\beta_S^\perp
=(X_S^\top X_S)^\dagger
X_S^\top X\beta^\star,
\]
and the mean-prediction KL loss is proportional to
\[
\|(I-P_S)X\beta^\star\|_2^2,
\qquad
P_S=X_S(X_S^\top X_S)^\dagger X_S^\top.
\]
\end{theorem}

\begin{proof}\label{proof-4}
KL divergence between normals with common variance is proportional to squared mean difference:
\[
\|X\beta^\star-X_S\beta_S\|_2^2.
\]
Least squares gives the pseudoinverse projection, and the residual is the orthogonal complement of the column space of \(X_S\).
\end{proof}

For GLMs, projection minimizes expected negative log likelihood under reference predictive draws, usually by iteratively reweighted fitting for every reference draw or cluster of draws.

### Forward projection search

\begin{definition}\label{definition-forward-projection-search}
At each step, add the variable that minimizes cross-validated predictive loss after projection. Stop when the submodel's utility is within a prespecified tolerance of the reference model.
\end{definition}

The tolerance has a direct predictive interpretation; it is not a posterior probability that omitted coefficients are zero. Search-induced optimism must be corrected by nested cross-validation or by evaluating the complete projection-selection process on held-out folds.

### Reference-model uncertainty

\begin{proposition}\label{proposition-reference-model-uncertainty}
Projecting each reference posterior draw and retaining the collection
\[
\{\theta_S^\perp(\theta^{\star(s)})\}_{s=1}^N
\]
propagates uncertainty from the reference predictive distribution into the submodel parameters. Projecting only the reference posterior mean generally understates this uncertainty because projection is nonlinear.
\end{proposition}

\begin{proof}\label{proof-5}
For nonlinear map \(T\),
\[
T(E\theta^\star)\ne E\{T(\theta^\star)\}
\]
in general, and the single value \(T(E\theta^\star)\) has no between-draw variability. Applying \(T\) drawwise approximates the pushforward posterior.
\end{proof}

### DPP and projection answer different stages

A DPP is a prior over candidate models that discourages redundant subsets before or during Bayesian model averaging. Projection predictive inference starts from a fitted reference predictive distribution and seeks a compact surrogate afterward. They can be combined, but determinant prior mass should not be interpreted as projected predictive fidelity, and projection loss should not be interpreted as posterior model probability.

### A worked application {#worked-application}

A determinant prior with two exactly parallel features excludes their joint inclusion. A finite likelihood cannot restore posterior mass to that pair.

\begin{workedexample}\label{worked-application-case}
Two unit features with inner product 0.9 and unit qualities have pair determinant \(1-0.9^2=0.19\). An orthogonal pair of equal qualities has determinant 1.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can doubling one quality overcome this penalty?

\begin{hint}
The determinant uses squared qualities.
\end{hint}

\begin{solution}
The new determinant is \(4(0.19)=0.76\), still below one. A quality above \(1/\sqrt{0.19}\) would reverse the ranking.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Kulesza and Taskar (2012), *Determinantal Point Processes for Machine Learning*, §2. Compare the marginal kernel with the matrix defining an L-ensemble.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
