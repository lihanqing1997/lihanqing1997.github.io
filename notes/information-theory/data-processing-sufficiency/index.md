---
layout: note-detail
breadcrumb_child_label_en: "4. Data processing and sufficiency"
breadcrumb_child_label_fr: "4. Traitement des données et suffisance"
breadcrumb_child_label_zh: "4. 数据处理与充分性"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/mutual-information-conditional-mutual-information/"
note_next_url: "/notes/information-theory/fano-inequality-inverse-bounds/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Recognize information preserved by a statistic.
{: .note-learning-goal}

The data-processing principle says that stochastic postprocessing cannot create information. Equality is the mathematical form of lossless reduction.

### Markov kernels

\begin{definition}\label{definition-markov-kernels}
A channel or Markov kernel \(K\) sends an input law \(P\) to the output law \(PK\). A Markov chain \(U\to X\to Y\) means the conditional law of \(Y\) given \((U,X)\) depends only on \(X\).
\end{definition}

### Data-processing inequality

\begin{theorem}\label{theorem-data-processing-inequality}
If \(U\to X\to Y\), then
\[
I(U;Y)\le I(U;X).
\]
Equivalently, for every Markov kernel \(K\),
\[
D(PK\|QK)\le D(P\|Q).
\]
\end{theorem}

<span id="proof-by-conditional-mutual-information"></span>

\begin{proof}\label{proof-1}
The chain rule gives
\[
I(U;X,Y)=I(U;X)+I(U;Y\mid X)=I(U;Y)+I(U;X\mid Y).
\]
The Markov condition makes \(I(U;Y\mid X)=0\). Hence \(I(U;X)-I(U;Y)=I(U;X\mid Y)\ge0\).

For the kernel statement take \(P\ll Q\), since infinite divergence makes the bound automatic. Under the joint law \(Q(dx)K(dy\mid x)\), \(E_Q[(dP/dQ)(X)\mid Y]\) is the output density ratio, as integration over each output event shows. Conditional Jensen for \(t\log t\) gives the inequality. Applying it to the joint law and product law while retaining \(U\) gives the mutual-information form.
\end{proof}

### Sufficiency as equality

\begin{proposition}\label{proposition-sufficiency-as-equality}
For a family \(\{P_\theta\}\), a statistic \(T(X)\) is information-lossless for pairwise discrimination if
\[
D(P_\theta\|P_{\theta'})=D(P_\theta T^{-1}\|P_{\theta'}T^{-1})
\]
for all \(\theta,\theta'\). In finite models with common positive support this is equivalent to the usual factorization form of sufficiency.
\end{proposition}

\begin{proof}\label{proof-of-proposition-sufficiency-as-equality}
On the common support split the log likelihood ratio into the log ratio of the statistic laws plus the log ratio of the conditional laws on each fiber. Taking expectation gives the divergence of the statistic plus the average conditional divergence. Equality forces every positive fiber law to coincide by Gibbs. Thus these conditionals supply a common factor \(h\), with \(g_\theta\) the law of \(T\). Conversely such a factor cancels when conditioning, so every conditional divergence is zero. Without shared support an equality of infinite divergences need not identify a conditional law.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Information along a Markov chain {#data-processing-inequality-1}

\begin{theorem}\label{theorem-data-processing-inequality-2}
If
\(X\to Y\to Z\) is a Markov chain, then
\[
I(X;Z)\le I(X;Y).
\]
\end{theorem}

\begin{proof}\label{proof-2}
By the chain rule,
\[
I(X;Y,Z)=I(X;Y)+I(X;Z\mid Y)=I(X;Y)
\]
because the Markov property makes the conditional information zero. Also
\[
I(X;Y,Z)=I(X;Z)+I(X;Y\mid Z)\ge I(X;Z).
\]
\end{proof}

### Divergence contraction under a channel

\begin{theorem}\label{theorem-divergence-contraction-under-a-channel}
For a Markov kernel \(K\),
\[
D(PK\|QK)\le D(P\|Q).
\]
\end{theorem}

\begin{proof}\label{proof-3}
Define joint laws
\(P_{XY}=P_XK_{Y\mid X}\) and
\(Q_{XY}=Q_XK_{Y\mid X}\). The KL chain rule gives
\(D(P_{XY}\|Q_{XY})=D(P\|Q)\) because conditional kernels agree. Reversing the chain rule,
\[
D(P_{XY}\|Q_{XY})
=D(PK\|QK)+
\mathbb E_{PK}D(P_{X\mid Y}\|Q_{X\mid Y})
\ge D(PK\|QK).
\]
\end{proof}

### Equality and reverse kernels

\begin{theorem}\label{theorem-equality-and-reverse-kernels}
Equality
\(D(PK\|QK)=D(P\|Q)\) holds exactly when
\[
P_{X\mid Y}=Q_{X\mid Y}
\quad PK\text{-almost surely},
\]
under common-support conditions. Equivalently, there is a reverse kernel \(L\) such that
\(PKL=P\) and \(QKL=Q\).
\end{theorem}

\begin{proof}\label{proof-4}
Equality in the preceding chain-rule decomposition is equivalent to zero conditional KL, hence equal reverse conditional laws. Taking this common conditional law as \(L\) reconstructs both inputs. Conversely, a common reverse kernel and two applications of data processing give
\[
D(P\|Q)=D(PKL\|QKL)\le D(PK\|QK)\le D(P\|Q).
\]
\end{proof}

### Statistical sufficiency

\begin{definition}\label{definition-statistical-sufficiency}
A statistic \(T(X)\) is sufficient for a family
\(\{P_\theta\}\) if the conditional law of \(X\) given \(T\) does not depend on \(\theta\).
\end{definition}

\begin{theorem}\label{theorem-statistical-sufficiency}
For a family dominated by a \(\sigma\)-finite measure on a standard Borel space, with \(T\) taking values in a standard Borel space, \(T\) is sufficient if and only if the densities have a measurable nonnegative factorization
\[
p_\theta(x)=g_\theta\{T(x)\}h(x).
\]
\end{theorem}

\begin{proof}\label{proof-5}
Replace the dominating measure by an equivalent probability \(\mu\) by assigning summable positive weights to a countable partition of finite-measure pieces. There is a countable subfamily whose supports cover every support up to null sets. Indeed, approximate the supremum of \(\mu\)-mass of countable unions by a sequence of such unions and take their union. Adding any further support cannot increase its mass. A mixture \(M\) of the resulting countable laws with positive weights dominates every \(P_\theta\). Write \(m=dM/d\mu\).

If a common conditional kernel \(K\) exists it disintegrates \(M\) as well. Let \(r_\theta=dP_\theta^T/dM^T\). Then for every event \(A\),
\[
P_\theta(A)=\int K(t,A)r_\theta(t)\,dM^T(t)=\int_A r_\theta(T(x))\,dM(x).
\]
Thus \(p_\theta=r_\theta(T)m\). Conversely if the factors exist the mixture has density \(m=h\sum_j w_jg_j(T)\). The ratio \(p_\theta/m\) is a function of \(T\) alone \(M\)-almost surely. Take the regular conditional law of \(M\) given \(T\), available on standard Borel spaces. Weighting the disintegration by that ratio leaves its conditional kernel unchanged and replaces its marginal with \(P_\theta^T\). It is therefore a single version for every parameter. Changing the original dominating measure only changes the common factor.
\end{proof}

\begin{corollary}\label{corollary-statistical-sufficiency}
If \(T\) is sufficient, then for every pair \(\theta,\theta'\),
\[
D(P_\theta^T\|P_{\theta'}^T)
=D(P_\theta\|P_{\theta'}).
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-statistical-sufficiency}
The statistic is a deterministic kernel, so processing cannot increase divergence. A common conditional distribution of \(X\) given \(T\) is a reverse kernel recovering both original laws. Applying the same inequality in reverse proves equality, including infinite values.
\end{proof}

### Bayesian sufficiency and information equality

\begin{proposition}\label{proposition-bayesian-sufficiency-and-information-equality}
Let \(\Theta\sim\pi\) and
\(X\sim P_\Theta\). For any statistic \(T=T(X)\),
\[
I(\Theta;T)\le I(\Theta;X).
\]
Equality holds exactly when
\(\Theta\perp\!\!\!\perp X\mid T\), that is, when the posterior based on \(X\) depends on \(X\) only through \(T\).
\end{proposition}

\begin{proof}\label{proof-6}
Since
\(\Theta\to X\to T\), data processing gives the inequality. The information loss is
\[
I(\Theta;X)-I(\Theta;T)=I(\Theta;X\mid T),
\]
which vanishes exactly at conditional independence.
\end{proof}

### Blackwell comparison of experiments

\begin{definition}\label{definition-blackwell-comparison-of-experiments}
Experiment
\(\mathcal E=\{P_\theta\}\) Blackwell-dominates
\(\mathcal F=\{Q_\theta\}\) if there is a parameter-free Markov kernel \(K\) with
\(Q_\theta=P_\theta K\) for every \(\theta\).
\end{definition}

Every decision rule in \(\mathcal F\) can then be simulated from \(\mathcal E\), so \(\mathcal E\) has no larger Bayes risk for every prior and loss. Pairwise divergence contraction is necessary for dominance but generally not sufficient; Blackwell order is a simultaneous decision-theoretic comparison.

### Strong data-processing inequalities

\begin{definition}\label{definition-strong-data-processing-inequalities}
A channel \(K\) has KL contraction coefficient
\[
\eta_{\mathrm{KL}}(K)=
\sup_{P\ne Q}\frac{D(PK\|QK)}{D(P\|Q)}\le1.
\]
If \(\eta_{\mathrm{KL}}<1\), information decays quantitatively:
\[
I(U;Y)\le\eta_{\mathrm{KL}}I(U;X)
\]
for \(U\to X\to Y\), under the corresponding input restrictions.
\end{definition}

For a binary symmetric channel with crossover probability \(\varepsilon\), contraction is strict unless \(\varepsilon\in\{0,1\}\). Strong inequalities quantify how repeated noisy channels erase information and connect to mixing, functional inequalities, and privacy.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For independent fair bits \(X,N\), observing \((X,N)\) or just \(X\) gives one bit about \(X\). Dropping independent noise preserves all information.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if only \(N\) remains?

\begin{hint}
Compute the conditional entropy.
\end{hint}

\begin{solution}
Independence leaves one bit of uncertainty, so \(I(X;N)=1-1=0\) bits.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 2 on entropy, divergence, mutual information and testing bounds.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
