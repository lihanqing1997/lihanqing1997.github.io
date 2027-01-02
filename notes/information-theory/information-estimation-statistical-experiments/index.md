---
layout: note-detail
breadcrumb_child_label_en: "30. Information, estimation, and statistical experiments"
breadcrumb_child_label_fr: "30. Information, estimation et expériences statistiques"
breadcrumb_child_label_zh: "30. 信息、估计与统计实验"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/information-hypothesis-testing/"
note_kind: chapter
note_chapter: 30
---
{% capture lesson %}

**Learning goal.** Measure estimation information under repeated observations.
{: .note-learning-goal}

The final synthesis page records how information quantities enter statistical impossibility results without duplicating the statistical inference and decision theory notes.

### Fano lower bound for estimation

\begin{proposition}\label{proposition-fano-lower-bound-for-estimation}
Let \(\theta_1,\ldots,\theta_N\) be \(2\delta\)-separated under a loss metric and let \(V\) be uniform on these indices. If data \(X\) are generated from \(P_{\theta_V}\), then every estimator has risk at least of order \(\delta\) whenever
\[
I(V;X)\ll \log N.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-fano-lower-bound-for-estimation}
Decode the nearest parameter. Estimation distance less than \(\delta\) forces the correct index by separation. Expected distance averaged over the packing is therefore at least \(\delta\) times the decoder error probability. By Fano this is at least \(\delta[1-(I(V;X)+\log2)/\log N]\). For growing \(N\) with the stated little-order condition this exceeds \(\delta/2\) eventually. Maximum risk dominates the average.
\end{proof}

### Le Cam two-point principle

\begin{proposition}\label{proposition-le-cam-two-point-principle}
For two separated parameters, testing affinity, total variation, Hellinger distance, or KL divergence controls the minimum estimation error. A typical form is
\[
\inf_{\widehat\theta}\sup_{j=0,1}P_{\theta_j}\{d(\widehat\theta,\theta_j)\ge\delta\}\ge \frac12(1-\|P_{\theta_0}-P_{\theta_1}\|_{\mathrm{TV}}).
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-le-cam-two-point-principle}
Take distance at least \(2\delta\) and use the nearer parameter as the test. A wrong choice forces distance at least \(\delta\) to the truth. The sum of the two test errors is bounded below by the integral of the smaller density relative to \(P_0+P_1\), equal to \(1-\mathrm{TV}\). Divide by two and take the infimum.
\end{proof}

### Experiments and information loss

\begin{definition}\label{definition-experiments-and-information-loss}
A Markov transition from one experiment to another is a randomized reduction of observations. Data processing says such a reduction cannot increase pairwise divergences or mutual information. Equality corresponds to statistical sufficiency; approximate equality leads toward deficiency distance.
\end{definition}

### Connections to other notes

\begin{remark}\label{remark-connections-to-other-notes}
This page is a map rather than a replacement: LAN, minimax risk, deficiency, posterior contraction, and empirical-process entropy are developed in their own notes. Information theory supplies reusable inequalities and operational interpretations that those notes call upon.
\end{remark}

<!-- rigorous-expansion-2026 -->

### Experiments as channels from parameters to data

\begin{definition}\label{definition-experiments-as-channels-from-parameters-to-data}
A statistical experiment
\(\mathcal E=(\mathcal X,\{P_\theta:\theta\in\Theta\})\) is a channel
\(\theta\mapsto X\). Under prior \(\pi\),
\[
I_\pi(\Theta;X)=
\int D(P_\theta\|P_\pi)\,\pi(\mathrm{d}\theta),
\qquad
P_\pi=\int P_\theta\,\pi(\mathrm{d}\theta).
\]
\end{definition}

This is the expected information gained from the observation about the random parameter. It depends on the prior and is not by itself a frequentist information matrix.

### Randomization of experiments loses information

\begin{theorem}\label{theorem-randomization-of-experiments-loses-information}
If experiment \(\mathcal F\) is obtained from
\(\mathcal E\) by a parameter-free Markov kernel, then for every prior
\[
I_\pi(\Theta;Y)\le I_\pi(\Theta;X),
\]
every pairwise \(f\)-divergence contracts, and every decision problem has Bayes risk under \(\mathcal E\) no larger than under \(\mathcal F\).
\end{theorem}

\begin{proof}\label{proof-1}
The Markov chain
\(\Theta\to X\to Y\) gives information contraction. Pairwise divergence contraction is data processing. Any rule based on \(Y\) can be simulated by first generating \(Y\) from \(X\), so the rule class available under \(\mathcal E\) contains all randomized rules from \(\mathcal F\).
\end{proof}

### Le Cam deficiency

\begin{definition}\label{definition-le-cam-deficiency}
The deficiency of
\(\mathcal E\) relative to \(\mathcal F\) is
\[
\delta(\mathcal E,\mathcal F)=
\inf_K\sup_{\theta}
\|KP_\theta-Q_\theta\|_{\mathrm{TV}},
\]
where \(K\) ranges over Markov kernels from the sample space of
\(\mathcal E\) to that of \(\mathcal F\). The Le Cam distance is
\[
\Delta(\mathcal E,\mathcal F)=
\max\{\delta(\mathcal E,\mathcal F),
\delta(\mathcal F,\mathcal E)\}.
\]
\end{definition}

\begin{theorem}\label{theorem-le-cam-deficiency}
If losses are bounded by \(M\), then corresponding minimax and Bayes risks in two experiments differ by at most a constant multiple of
\(M\Delta(\mathcal E,\mathcal F)\).
\end{theorem}

\begin{proof}\label{proof-2}
For any \(\eta>0\) choose a simulation kernel from the first experiment to the second within \(\eta\) of the directed deficiency in uniform total variation. Compose with an arbitrary randomized decision rule on the second. Its expected loss changes at any parameter by at most \(2M(\delta+\eta)\) since \(|\ell|\le M\) and the total absolute mass difference is twice total variation.

Taking suprema over parameters or integrating under a common prior preserves this bound. Infimize over rules and let \(\eta\) decrease to zero. Reverse the experiments and use the maximum of the directed deficiencies. For losses in \([0,M]\) the factor two can be dropped by integrating the loss tails.
\end{proof}

### Mutual information lower bounds for estimation

\begin{theorem}\label{theorem-mutual-information-lower-bounds-for-estimation}
Let prior \(\pi\) on parameter space have rate-distortion function
\[
R_\pi(D)=
\inf_{P_{\widehat\Theta\mid\Theta}:
\mathbb Ed(\Theta,\widehat\Theta)\le D}
I(\Theta;\widehat\Theta).
\]
For every estimator based on \(X\),
\[
R_\pi\{\mathbb Ed(\Theta,\widehat\Theta)\}
\le I_\pi(\Theta;X).
\]
\end{theorem}

\begin{proof}\label{proof-3}
\(\Theta\to X\to\widehat\Theta\) gives
\(I(\Theta;\widehat\Theta)\le I(\Theta;X)\). By definition, any reproduction achieving distortion \(D\) has information at least \(R_\pi(D)\).
\end{proof}

Fano is recovered by choosing a uniform finite prior and a zero-one or packing distortion. Rate-distortion lower bounds can use the prior geometry more efficiently than exact decoding.

### Bayesian Cramér-Rao and van Trees

\begin{theorem}\label{theorem-bayesian-cramer-rao-and-van-trees}
In a regular scalar model with prior density \(\pi\) vanishing suitably at boundaries, every estimator satisfies
\[
\mathbb E(\widehat\theta-\theta)^2
\ge
\frac1{
\mathbb E_\pi I_X(\theta)+I(\pi)},
\]
where
\[
I(\pi)=\int\frac{\{\pi'(\theta)\}^2}{\pi(\theta)}\,\mathrm{d}\theta.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Under the joint law, integrate by parts to obtain
\[
\mathbb E[
(\widehat\theta-\theta)
\{\partial_\theta\log p_\theta(X)+
\partial_\theta\log\pi(\theta)\}]=1.
\]
Cauchy-Schwarz bounds one by the product of mean-squared error and the joint score variance. Conditional score mean zero eliminates the cross term, leaving expected model Fisher information plus prior Fisher information.
\end{proof}

### I-MMSE in a Gaussian experiment

\begin{theorem}\label{theorem-i-mmse-in-a-gaussian-experiment}
For
\(Y_\gamma=\sqrt\gamma\,\Theta+Z\),
\[
I(\Theta;Y_\gamma)
=\frac12\int_0^\gamma
\mathbb E\{\Theta-\mathbb E(\Theta\mid Y_s)\}^2\,\mathrm{d}s.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-i-mmse-in-a-gaussian-experiment}
Take an independent standard Gaussian \(Z\) and square-integrable \(\Theta\). The [integrated identity in Chapter 28](/notes/information-theory/entropy-fisher-information/#corollary-mutual-information-as-integrated-estimation-error) applies with input \(X=\Theta\). The minimizing squared-error predictor is the conditional mean by orthogonal projection, giving precisely the integrand here.
\end{proof}

This identity directly links information gained along signal-to-noise ratio with integrated Bayes estimation error. It is exact for any prior with finite second moment.

### Local asymptotic normality

In regular iid models, local log likelihood ratios satisfy
\[
\log\frac{\mathrm{d}P_{\theta_0+h/\sqrt n}^n}
{\mathrm{d}P_{\theta_0}^n}
=h^\top\Delta_n-\frac12h^\top I(\theta_0)h+o_P(1),
\quad
\Delta_n\Rightarrow N\{0,I(\theta_0)\}.
\]
The limit experiment is a Gaussian shift. Le Cam convergence transfers local minimax risk and testing limits, while KL between local alternatives converges to
\(\tfrac12(h-k)^\top I(\theta_0)(h-k)\).

### Sufficiency and posterior compression

\begin{proposition}\label{proposition-sufficiency-and-posterior-compression}
For prior \(\pi\) and statistic \(T(X)\),
\[
I(\Theta;X)-I(\Theta;T)
=I(\Theta;X\mid T)
=\mathbb E_XD\{\pi(\cdot\mid X)\|
\pi(\cdot\mid T)\}.
\]
\end{proposition}

\begin{proof}\label{proof-5}
The first equality is the mutual-information chain rule because \(T\) is a function of \(X\). The second is conditional mutual information represented as expected KL between the full posterior and the posterior using only \(T\).
\end{proof}

This gives an information measure of approximate sufficiency. Small average posterior KL does not automatically imply uniform decision equivalence; deficiency controls all bounded losses more directly.

### Interfaces rather than duplication

Information theory supplies divergence contraction, testing exponents, and coding-style lower bounds. The full theories of minimax risk, tangent spaces, LAN, Bayes procedures, posterior contraction, and experiment comparison belong to the <a href="{{ '/notes/statistical-inference/' | relative_url }}">statistical inference</a>, <a href="{{ '/notes/statistical-decision-theory/' | relative_url }}">statistical decision theory</a>, and <a href="{{ '/notes/bayesian-statistics/' | relative_url }}">Bayesian statistics</a> notes. Cross-references preserve those distinctions while making the common information structure explicit.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For independent unit-variance normal measurements of a common mean, \(n\) scores add and their variances sum to \(n\). The sample mean has variance \(1/n\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if all observations are copies of one measurement?

\begin{hint}
Identify the experiment generated by replication.
\end{hint}

\begin{solution}
The original value determines all copies and is recovered from the first. Information stays one because the joint likelihood uses a single random observation.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- van der Vaart, *Asymptotic Statistics*, Chapters 7–9 on local information, efficiency and experiments.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
