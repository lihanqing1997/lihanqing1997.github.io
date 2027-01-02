---
layout: note-detail
breadcrumb_child_label_en: "36. Gaussian vectors and Gaussian processes"
breadcrumb_child_label_fr: "36. Vecteurs gaussiens et processus gaussiens"
breadcrumb_child_label_zh: "36. 高斯向量与高斯过程"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/renewal-random-walks/"
note_next_url: "/notes/probability-theory/brownian-motion-construction/"
note_kind: chapter
note_chapter: 36
---
{% capture lesson %}

**Learning goal.** Use covariance to compute Gaussian projections and conditional uncertainty.
{: .note-learning-goal}

Gaussian laws are the unique class in which linear structure and probabilistic structure coincide completely. Means and covariance operators determine every finite-dimensional law; orthogonality becomes independence; conditioning is an affine projection; and a positive semidefinite kernel constructs an entire process.

### Gaussian vectors and affine representations

\begin{definition}\label{definition-gaussian-vectors-and-affine-representations}
A random vector
\(X\in\mathbb R^d\) is Gaussian if \(t^\top X\) has a one-dimensional Gaussian distribution for every \(t\in\mathbb R^d\). Degenerate Gaussian variables, including constants, are allowed. Write
\[
m=\mathbb EX,\qquad
\Sigma=\mathbb E[(X-m)(X-m)^\top].
\]
\end{definition}

\begin{theorem}\label{theorem-gaussian-vectors-and-affine-representations}
The following are equivalent:

1. \(X\) is Gaussian with mean \(m\) and covariance \(\Sigma\);
2. there are \(r\le d\), a matrix \(A\in\mathbb R^{d\times r}\), and     \(Z\sim N_r(0,I_r)\) such that     \[     X\stackrel d=m+AZ,\qquad AA^\top=\Sigma;     \]
3. the characteristic function is     \[     \varphi_X(t)     =\exp\!\left(it^\top m-\frac12t^\top\Sigma t\right).     \]
\end{theorem}

\begin{proof}
If \(X=m+AZ\), every projection is
\(t^\top m+(A^\top t)^\top Z\), hence Gaussian, and independence of the coordinates of \(Z\) gives
\[
\mathbb Ee^{it^\top X}
=e^{it^\top m}e^{-\|A^\top t\|^2/2}
=e^{it^\top m-t^\top\Sigma t/2}.
\]
Conversely, diagonalize the nonnegative matrix
\(\Sigma=Q\Lambda Q^\top\) and take
\(A=Q\Lambda^{1/2}\), omitting zero eigenvalues. The vector
\(m+AZ\) has the displayed characteristic function. A Gaussian vector has the same scalar characteristic function in every direction by the one-dimensional Gaussian formula, so uniqueness of characteristic functions identifies its law.
\end{proof}

\begin{remark}\label{remark-gaussian-vectors-and-affine-representations}
If \(\Sigma\) is singular, \(X\) is supported on the affine subspace
\(m+\operatorname{Ran}(\Sigma)\). A Lebesgue density on all of
\(\mathbb R^d\) exists only when \(\Sigma\) is positive definite.
\end{remark}

### Orthogonality and independence

\begin{theorem}\label{theorem-orthogonality-and-independence}
If \((X,Y)\) is jointly Gaussian, then
\[
X\ \text{and}\ Y\text{ are independent}
\quad\Longleftrightarrow\quad
\operatorname{Cov}(X,Y)=0.
\]
\end{theorem}

\begin{proof}
Independence always implies zero cross-covariance when second moments exist. Conversely, zero cross-covariance makes the joint covariance block diagonal:
\[
\Sigma_{(X,Y)}
=
\begin{pmatrix}
\Sigma_X&0\\0&\Sigma_Y
\end{pmatrix}.
\]
The Gaussian characteristic function then factors:
\[
\varphi_{(X,Y)}(s,t)
=
\varphi_X(s)\varphi_Y(t),
\]
which characterizes independence.
\end{proof}

\begin{example}[uncorrelated is not generally independent]\label{example-uncorrelated-is-not-generally-independent}
If \(Z\sim N(0,1)\), then
\(\operatorname{Cov}(Z,Z^2-1)=\mathbb EZ^3=0\), but
\(Z^2-1\) is determined by \(Z\). The theorem requires the pair itself to be jointly Gaussian; a nonlinear transform of a Gaussian variable usually is not Gaussian.
\end{example}

### Gaussian conditioning

\begin{theorem}\label{theorem-gaussian-conditioning}
Suppose
\[
\begin{pmatrix}X\\Y\end{pmatrix}
\sim N\!\left(
\begin{pmatrix}m_X\\m_Y\end{pmatrix},
\begin{pmatrix}
\Sigma_{XX}&\Sigma_{XY}\\
\Sigma_{YX}&\Sigma_{YY}
\end{pmatrix}\right),
\]
and \(\Sigma_{YY}\) is invertible. Then
\[
X\mid(Y=y)
\sim N\!\left(
m_X+\Sigma_{XY}\Sigma_{YY}^{-1}(y-m_Y),
\Sigma_{XX}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}
\right).
\]
\end{theorem}

\begin{proof}
Define the residual
\[
R=X-m_X-\Sigma_{XY}\Sigma_{YY}^{-1}(Y-m_Y).
\]
It is jointly Gaussian with \(Y\), and
\[
\operatorname{Cov}(R,Y)
=\Sigma_{XY}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YY}=0.
\]
Hence \(R\) and \(Y\) are independent. Its covariance is the Schur complement
\[
\operatorname{Cov}(R)
=\Sigma_{XX}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}.
\]
Conditioning on \(Y=y\) leaves the independent residual law unchanged and turns the affine prediction term into the displayed mean.
\end{proof}

The conditional mean is exactly the linear least-squares projection of \(X\) onto \(Y\). For Gaussian vectors, linear prediction is not merely optimal among linear predictors: it equals the full conditional expectation.

### Gaussian concentration for linear functionals

\begin{proposition}\label{proposition-gaussian-concentration-for-linear-functionals}
If
\(X\sim N_d(m,\Sigma)\), then for every \(t\in\mathbb R^d\) and \(u>0\),
\[
P\left(|t^\top(X-m)|\ge u\right)
\le2\exp\!\left\{-\frac{u^2}{2t^\top\Sigma t}\right\},
\]
with the natural interpretation when \(t^\top\Sigma t=0\).
\end{proposition}

\begin{proof}
The projection is
\(N(0,v)\), \(v=t^\top\Sigma t\). For \(\lambda>0\),
\[
P(t^\top(X-m)\ge u)
\le e^{-\lambda u}
\mathbb Ee^{\lambda t^\top(X-m)}
=e^{-\lambda u+\lambda^2v/2}.
\]
For \(v=0\) the centered projection is zero almost surely. For \(v>0,u>0\), completing the square gives \(v(\lambda-u/v)^2/2-u^2/(2v)\). Minimize at \(\lambda=u/v\), and apply the same bound to the negative tail.
\end{proof}

### Gaussian processes and canonical geometry

\begin{definition}\label{definition-gaussian-processes-and-canonical-geometry}
A process
\(X=(X_t)_{t\in T}\) is Gaussian if every finite vector
\((X_{t_1},\ldots,X_{t_n})\) is Gaussian. It is determined in finite-dimensional law by
\[
m(t)=\mathbb EX_t,\qquad
K(s,t)=\operatorname{Cov}(X_s,X_t).
\]
\end{definition}

\begin{theorem}\label{theorem-gaussian-processes-and-canonical-geometry}
A function \(K:T\times T\to\mathbb R\) is the covariance kernel of a centered Gaussian process if and only if it is symmetric and positive semidefinite:
\[
\sum_{i,j=1}^na_ia_jK(t_i,t_j)\ge0
\]
for all finite choices. The process exists by Kolmogorov extension and is unique in finite-dimensional distribution.
\end{theorem}

\begin{proof}
Necessity follows from
\[
\sum_{i,j}a_ia_jK(t_i,t_j)
=\operatorname{Var}\!\left(\sum_ia_iX_{t_i}\right)\ge0.
\]
For sufficiency, each finite matrix
\((K(t_i,t_j))\) defines a possibly singular Gaussian law. Gaussian marginalization makes these laws consistent, so the extension theorem applies.
\end{proof}

\begin{definition}\label{definition-gaussian-processes-and-canonical-geometry-2}
The canonical pseudometric of a Gaussian process is
\[
d_X(s,t)
=
\{\mathbb E(X_s-X_t)^2\}^{1/2}
=
\{K(s,s)+K(t,t)-2K(s,t)\}^{1/2}.
\]
It measures probabilistic rather than externally imposed distance between indices.
\end{definition}

\begin{example}[Examples]\label{example-examples}
- Brownian motion: \(K(s,t)=s\wedge t\), so     \(d_B(s,t)=|s-t|^{1/2}\).
- Brownian bridge on \([0,1]\):     \(K(s,t)=s\wedge t-st\).
- Stationary Ornstein-Uhlenbeck process:     \(K(s,t)=(\sigma^2/2\theta)e^{-\theta|t-s|}\).

Continuity and boundedness of a Gaussian process depend on the metric entropy of \((T,d_X)\), developed further in <a href="{{ '/notes/empirical-processes/chaining-and-gaussian-comparison/' | relative_url }}">empirical-process theory</a>.
\end{example}

\begin{workedexample}[Two correlated readings]\label{application-36}
Let independent standard normals \(U,V\) give \(X=U\), \(Y=U+V\). The residual \(X-Y/2=(U-V)/2\) is jointly Gaussian with \(Y\) and uncorrelated with it, hence independent. Thus \(X\mid Y=y\) has mean \(y/2\) and variance \(1/2\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-36}
Does uncorrelatedness suffice if only the marginals are Gaussian?

\begin{hint}
Multiply a normal by an independent fair sign.
\end{hint}

\begin{solution}
For \(Z\) standard normal and independent fair sign \(S\), \(SZ\) is standard normal by symmetry and \(E[SZ^2]=0\). Yet the events \(|Z|<1\) and \(|SZ|<1\) coincide with probability strictly between zero and one, so the variables are dependent.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 7.
- Rasmussen and Williams, Gaussian Processes for Machine Learning, Chapter 2, for Gaussian conditioning.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
