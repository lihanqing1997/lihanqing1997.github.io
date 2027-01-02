---
layout: note-detail
breadcrumb_child_label_en: "18. Deep learning theory interfaces"
breadcrumb_child_label_fr: "18. Interfaces théoriques de l’apprentissage profond"
breadcrumb_child_label_zh: "18. 深度学习理论接口"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/boosting/"
note_next_url: "/notes/statistical-learning/distribution-shift-and-domain-adaptation/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Expose positive scaling symmetry.
{: .note-learning-goal}

Deep learning theory is not a single theorem. It is a collection of interfaces between approximation, optimization, generalization, architecture, and data geometry.

### Approximation by depth

Depth can represent certain compositional functions more efficiently than shallow representations.

\begin{definition}\label{definition-approximation-by-depth}
A depth-\(L\) neural network composes affine maps and nonlinear activations:
\[
f(x)=W_L\sigma(W_{L-1}\sigma(\cdots\sigma(W_1x+b_1)\cdots)+b_{L-1})+b_L.
\]
\end{definition}

\begin{proposition}\label{proposition-approximation-by-depth}
For piecewise-linear activations such as ReLU, the realized function is piecewise affine on a polyhedral partition of input space.
\end{proposition}

\begin{proof}
On any region where the sign pattern of all pre-activations is fixed, each ReLU is either the identity or zero. The network then reduces to a composition of affine maps, hence is affine on that region. The sign constraints define polyhedral regions.
\end{proof}

### Norm-based generalization

Parameter count alone is too crude; norm and margin information are more informative.

\begin{proposition}\label{proposition-norm-based-generalization}
For a network class with controlled product of layer norms and Lipschitz activation, Rademacher complexity bounds scale with the norm product and the input radius, rather than only with the number of parameters.
\end{proposition}

\begin{proof}
Apply the linear-class Rademacher bound to the first layer, then use contraction through each Lipschitz activation and linear map. Each layer contributes its operator-norm or appropriate matrix-norm factor. The resulting bound tracks the product of norms.
\end{proof}

### Optimization landscape

Nonconvexity does not by itself imply failure of gradient methods.

\begin{remark}\label{remark-optimization-landscape}
Overparameterized networks can have many global minimizers and connected low-loss regions. Theory often studies simplified regimes such as neural tangent kernels, mean-field limits, matrix factorization analogues, or interpolation with stability.
\end{remark}

### Interpolation and double descent

Modern predictors can fit training data exactly while still having controlled test risk.

\begin{definition}\label{definition-interpolation-and-double-descent}
Interpolation means \(P_n\ell_{\hat f}=0\) or nearly zero. Double descent describes test risk that decreases, peaks near an interpolation threshold, and then decreases again as overparameterization grows.
\end{definition}

\begin{remark}\label{remark-interpolation-and-double-descent}
The theoretical issue is to identify the implicit bias of the algorithm among interpolating solutions. Minimum-norm interpolation, margin maximization, and stability of gradient flow are three common mathematical descriptions.
\end{remark}

### ReLU networks represent piecewise-linear splines

\begin{proposition}\label{proposition-relu-networks-represent-piecewise-linear-splines}
Every continuous piecewise-linear function \(f:\mathbb R\to\mathbb R\) with knots
\(t_1<\cdots<t_m\) can be represented exactly as
\[
f(x)=a+bx+\sum_{j=1}^mc_j(x-t_j)_+.
\]
\end{proposition}

\begin{proof}
Let \(b\) be the slope to the left of the first knot, and let \(c_j\) be the jump in slope at \(t_j\). The derivative of the right side is \(b+\sum_{t_j<x}c_j\), which matches the slope of \(f\) on every interval. Choose \(a\) to match one function value; equality then follows everywhere by continuity.
\end{proof}

This formula is a one-hidden-layer ReLU network. Approximation theorems in higher dimensions generalize the same idea, but the rates depend strongly on whether smoothness is isotropic, compositional, sparse, or concentrated near a low-dimensional manifold.

### Positive homogeneity and rescaling symmetry

\begin{proposition}\label{proposition-positive-homogeneity-and-rescaling-symmetry}
Because
\(\sigma(cu)=c\sigma(u)\) for ReLU and \(c\ge0\), the transformation
\[
(W_\ell,W_{\ell+1})
\longmapsto(cW_\ell,c^{-1}W_{\ell+1})
\]
leaves the represented function unchanged. Consequently, a bound depending on one layer norm alone is not representation invariant, whereas the product
\(\prod_{\ell=1}^L\|W_\ell\|_{\mathrm{op}}\) is.
\end{proposition}

\begin{proof}
Multiplying the preactivation at layer \(\ell\) by \(c\) multiplies its ReLU output by \(c\); the inverse scaling in the next linear map cancels it. In the norm product the factors \(c\) and \(c^{-1}\) cancel as well.
\end{proof}

### A spectral-complexity bound

\begin{theorem}\label{theorem-a-spectral-complexity-bound}
For depth-\(L\) ReLU networks on
\(\|x\|_2\le R\), a representative margin bound has complexity
\[
\frac{R}{\gamma\sqrt n}
\left(\prod_{\ell=1}^L\|W_\ell\|_{\mathrm{op}}\right)
\left\{\sum_{\ell=1}^L
\frac{\|W_\ell\|_F^{2/3}}
{\|W_\ell\|_{\mathrm{op}}^{2/3}}\right\}^{3/2},
\]
up to logarithmic factors and architectural constants.
\end{theorem}

\begin{proof}[Proof outline.]
Cover each normalized layer in spectral/Frobenius geometry, propagate perturbations through the network using ReLU's Lipschitz property, and optimize how the total covering accuracy is allocated across layers. Dudley chaining converts the resulting entropy to Rademacher complexity. Finally apply the ramp-loss margin bound. The product of spectral norms controls Lipschitz amplification, while the normalized Frobenius terms measure effective layer ranks.
\end{proof}

### Gradient flow in homogeneous linear classification

\begin{theorem}\label{theorem-gradient-flow-in-homogeneous-linear-classification}
For linearly separable data, gradient flow on logistic or exponential loss in an ordinary linear model satisfies
\[
\|\beta(t)\|_2\to\infty,\qquad
\frac{\beta(t)}{\|\beta(t)\|_2}\longrightarrow
\frac{\widehat\beta_{\mathrm{mm}}}
{\|\widehat\beta_{\mathrm{mm}}\|_2},
\]
where
\[
\widehat\beta_{\mathrm{mm}}
=\arg\min_\beta\|\beta\|_2
\quad\text{subject to }y_i x_i^\top\beta\ge1.
\]
\end{theorem}

\begin{proof}[Proof outline.]
Vanishing empirical loss forces every margin to diverge, so no finite minimizer exists. The gradient is a positive combination of vectors \(y_ix_i\), with weights exponentially concentrated on the smallest-margin observations. KKT analysis shows that any limiting normalized direction must satisfy the hard-margin support-vector equations. Strict convexity of the norm makes that direction unique.
\end{proof}

This theorem is exact for linear predictors. In multilayer homogeneous networks, the implicit norm is architecture-dependent and the parameter-space max-margin problem need not be convex.

### Neural tangent linearization

\begin{definition}\label{definition-neural-tangent-linearization}
For network
\(f_\theta\), its empirical neural tangent kernel at initialization
\(\theta_0\) is
\[
K_0(x,x')=
\left\langle\nabla_\theta f_{\theta_0}(x),
\nabla_\theta f_{\theta_0}(x')\right\rangle.
\]
The first-order model is
\[
f_\theta(x)\approx f_{\theta_0}(x)+
\nabla_\theta f_{\theta_0}(x)^\top(\theta-\theta_0).
\]
\end{definition}

\begin{proposition}\label{proposition-neural-tangent-linearization}
Under squared loss, if the Jacobian remains fixed during gradient flow, the vector of training predictions \(f_t\) obeys
\[
\frac{\mathrm{d} f_t}{\mathrm{d}t}
=-K_0(f_t-y),
\qquad
f_t-y=e^{-K_0t}(f_0-y).
\]
\end{proposition}

\begin{proof}
Parameter gradient flow is
\(\dot\theta=-J_0^\top(f-y)\). Multiplying by \(J_0\) gives
\(\dot f=-J_0J_0^\top(f-y)=-K_0(f-y)\). Solve the constant-coefficient linear differential equation by matrix exponentiation.
\end{proof}

Infinite-width NTK theorems justify that the kernel changes little under a particular width and initialization scaling. This is a controlled “lazy training” regime, not a universal description of feature learning at finite width.

### Mean-field feature learning

For a two-layer network written as
\[
f_\rho(x)=\int a\,\sigma(w^\top x)\,\rho(\mathrm{d}a,\mathrm{d}w),
\]
the infinite-width limit can instead be formulated as gradient flow of a probability measure \(\rho_t\) in Wasserstein space. Unlike the NTK limit, the feature distribution \(w\) moves macroscopically. These limits answer different scaling questions; one should not treat them as competing universal approximations.

### Double descent in isotropic linear regression

\begin{proposition}\label{proposition-double-descent-in-isotropic-linear-regression}
In an isotropic Gaussian linear model with aspect ratio \(p/n\to\gamma\), the noise contribution to minimum-norm least-squares test risk has a singularity near \(\gamma=1\):
\[
\text{variance}\asymp
\begin{cases}
\sigma^2\gamma/(1-\gamma),&\gamma<1,\\
\sigma^2/(\gamma-1),&\gamma>1,
\end{cases}
\]
under the standard normalization. Signal bias appears for \(\gamma>1\) because the row space misses a fraction of the target.
\end{proposition}

\begin{proof}[Proof outline.]
Below interpolation, conditional variance is proportional to
\(\operatorname{tr}(X^\top X)^{-1}\). Above interpolation, the minimum-norm estimator uses \(X^\top(XX^\top)^{-1}\), so variance involves
\(\operatorname{tr}(XX^\top)^{-1}\). Marchenko-Pastur limits evaluate the normalized inverse traces and diverge at unit aspect ratio. Rotational symmetry gives the missing-row-space signal bias.
\end{proof}

### Four errors that must remain separate

A theorem about a neural predictor should identify:
\[
\underbrace{\inf_{f\in\mathcal F}R(f)-R^*}_{\text{approximation}}
+\underbrace{R(\widehat f)-\inf_{f\in\mathcal F}R(f)}_{\text{estimation}}
+\underbrace{R_n(f_{\mathrm{alg}})-\inf_{\theta}R_n(f_\theta)}_{\text{optimization}}
+\underbrace{\text{shift or robustness error}}_{\text{deployment}}.
\]
Width can reduce approximation error while increasing a classwise complexity bound; optimization may select a low-complexity interpolator within that large class; distribution shift can invalidate an otherwise correct iid bound. Deep-learning theory is coherent only when the object and regime of each claim are explicit.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For a ReLU unit \(a\max(0,wx)\), replacing \(w\) by \(2w\) and \(a\) by \(a/2\) preserves the function by positive homogeneity.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Can a negative scaling be used in the same way?

\begin{hint}
Test \(a=w=x=1\).
\end{hint}

\begin{solution}
The original output is one. Replacing both weights by their negatives gives zero since the preactivation is negative. Positive scaling is essential.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Goodfellow, Bengio and Courville, *Deep Learning*, Chapter 6 on feedforward networks and hidden units.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
