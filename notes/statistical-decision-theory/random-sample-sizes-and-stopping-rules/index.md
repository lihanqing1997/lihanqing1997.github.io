---
layout: note-detail
breadcrumb_child_label_en: "32. Random sample sizes and stopping rules"
breadcrumb_child_label_fr: "32. Tailles d'échantillon aléatoires et règles d'arrêt"
breadcrumb_child_label_zh: "32. 随机样本量与停止规则"
note_back_url: "/notes/statistical-decision-theory/"
note_prev_url: "/notes/statistical-decision-theory/maximum-likelihood-and-pathologies/"
note_next_url: "/notes/statistical-decision-theory/synthesis-experiments-to-procedures/"
note_kind: chapter
note_chapter: 32
---
{% capture lesson %}

**Learning goal.** Compute a mixed normal limit under independent sampling.
{: .note-learning-goal}

A random sample size is observed together with the data and may carry information about the parameter. When it is external or asymptotically deterministic, fixed-sample LAN survives under a time change. When it is data dependent, martingale likelihood theory and stable convergence are needed.

### The random-horizon experiment

\begin{definition}\label{definition-the-random-horizon-experiment}
For an integer-valued \(N_n\), the observed data are
\[
(N_n,X_1,\ldots,X_{N_n}).
\]
If \(N_n\) is a stopping time, this is the stopped \(\sigma\)-field
\(\mathcal F_{N_n}\). If \(N_n\) is external and independent, it is an ancillary randomization of information time.
\end{definition}

### Anscombe's random-index theorem

\begin{theorem}\label{theorem-anscombe-s-random-index-theorem}
Let \(S_k=\sum_{i=1}^kY_i\), where \(Y_i\) are i.i.d., centered, with variance \(\sigma^2\). If
\[
\frac{N_n}{n}\to_p\tau>0
\]
and the partial-sum process satisfies the usual stochastic equicontinuity in time, then
\[
\frac{S_{N_n}}{\sqrt n}
\rightsquigarrow N(0,\tau\sigma^2).
\]
\end{theorem}

\begin{proof}\label{proof-1}
Donsker's theorem gives
\[
t\mapsto\frac{S_{\lfloor nt\rfloor}}{\sqrt n}
\rightsquigarrow\sigma W(t)
\]
in \(D[0,\infty)\). Jointly,
\(N_n/n\to_p\tau\). Brownian paths are continuous, so evaluation at the random time is a continuous mapping at the limit:
\[
\frac{S_{N_n}}{\sqrt n}
\rightsquigarrow\sigma W(\tau)
\sim N(0,\tau\sigma^2).
\]
\(\square\)
\end{proof}

### Random-size LAN

\begin{theorem}\label{theorem-random-size-lan}
Suppose an i.i.d. model is DQM at \(\theta_0\) with information \(I\), and
\(N_n/n\to_p\tau>0\) under \(\theta_0\). Assume a parameter-independent sampling rule with a valid stopped likelihood ratio and a fixed-\(h\) log likelihood expansion with \(o_p(1)\) remainder uniformly over sample sizes \(m\le Kn\) for every finite \(K\), at displacement \(h/\sqrt n\). Then
\[
\log\frac{\mathrm{d}P_{\theta_0+h/\sqrt n}^{\,N_n}}
{\mathrm{d}P_{\theta_0}^{\,N_n}}
=
h^\top\Delta_{N_n,n}
-\frac12\tau h^\top Ih+o_p(1),
\]
where
\[
\Delta_{N_n,n}
=
\frac1{\sqrt n}\sum_{i=1}^{N_n}\dot\ell_{\theta_0}(X_i)
\rightsquigarrow N(0,\tau I).
\]
Thus information at the \(\sqrt n\) scale is \(\tau I\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-random-size-lan}
The vector functional CLT for the centered i.i.d. scores gives \(n^{-1/2}\sum_{i\le nt}\dot\ell_i\Rightarrow I^{1/2}W_t\) on any fixed compact time interval. Joint convergence with \(N_n/n\) follows because its limit is constant. Evaluate at the random time using continuity of the Brownian limit. For \(K>\tau\) the probability of exceeding \(Kn\) vanishes. On its complement the stopped likelihood remainder is bounded by the assumed uniform remainder. The quadratic term \(-(N_n/n)h^\top Ih/2\) converges to the stated drift. This proves the expansion.
\end{proof}

If one instead normalizes by \(\sqrt{N_n}\), the information returns to \(I\), provided \(N_n\to\infty\).

### Random information fractions

\begin{proposition}\label{proposition-random-information-fractions}
Suppose \(N_n/n\) and the scaled score process converge jointly to \((T,I^{1/2}W)\) where \(0<T<\infty\) almost surely, \(T\) is nondegenerate and independent of the Brownian motion \(W\). Under the same stopped likelihood and uniform remainder assumptions, the limiting score is conditionally Gaussian with covariance \(TI\) and the local experiment is locally asymptotically mixed normal.
\end{proposition}

\begin{proof}\label{proof-of-proposition-random-information-fractions}
On a fixed time interval joint convergence and evaluation at a continuous path give the limit \(I^{1/2}W_T\). Remove the time cutoff using tightness of \(N_n/n\). By independence, conditionally on \(T=t\) the Brownian vector has law \(N(0,tI_p)\). Hence the joint limit can be represented as \((T,\sqrt T I^{1/2}Z)\) with \(Z\) independent standard normal. The assumed uniform LAN expansion supplies the random drift \(-Th^\top Ih/2\), giving the mixed normal experiment.

Stable convergence of the time alone is insufficient. In a normal location model under mean zero stop at \(n\) when the first standardized sum is positive and otherwise at \(2n\). The limiting time is one on \(W_1>0\) and two otherwise. Given time one, the stopped score is positive almost surely and cannot be centered normal.
\end{proof}

Joint convergence retains the random information. Stable convergence relative to a design field is one way to obtain the required joint limit when that field governs sampling.

### Data-dependent stopping

If \(N_n\) depends on the data, the likelihood ratio is the stopped likelihood martingale, not merely a fixed-\(N_n\) density with \(N_n\) treated as external. Martingale central limit conditions require predictable quadratic variation:
\[
\langle M\rangle_{N_n}/n\to_p\tau I
\]
and a conditional Lindeberg condition. Optional stopping must preserve likelihood-ratio mean to retain contiguity.

### Informative sample sizes

\begin{example}\label{example-informative-sample-sizes}
Suppose sampling stops early when observations are large. Then \(N_n\) itself is associated with the parameter, and conditioning on \(N_n\) can discard information or alter the sampling law. Treating the realized size as if it had been fixed in advance may give correct likelihood ratios under a stopping-rule principle but incorrect unconditional frequentist calibration.
\end{example}

### Group-sequential designs

At predetermined information fractions
\[
0<t_1<\cdots<t_K=1,
\]
the standardized score vector converges to Gaussian Brownian increments with covariance
\[
\operatorname{Cov}\{\Delta(t_j),\Delta(t_k)\}
=(t_j\wedge t_k)I.
\]
Stopping boundaries are calibrated against this joint law. Repeatedly applying a fixed-sample critical value would inflate type-I error because the looks are correlated opportunities to reject.

### Cost and information

A sequential rule can reduce expected sample size under favorable parameter values while preserving error probabilities. It does not create Fisher information for free: expected information, sampling cost, and terminal loss must all appear in the decision criterion. Fixed-sample efficiency and sequential optimality answer different questions.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Let the sample size independently equal \(n\) or \(4n\) with equal probabilities. For standard normal summands the sum scaled by \(\sqrt n\) has conditional variances 1 and 4, giving marginal variance 2.5.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does a single normal with this variance fit?

\begin{hint}
Compare fourth moments.
\end{hint}

\begin{solution}
The mixture gives \(3(1+16)/2=25.5\). A single centered normal gives \(3(2.5)^2=18.75\). They differ.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Wald (1947), *Sequential Analysis*, discussion of the sequential probability ratio test. Track the observation time as part of the data.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
