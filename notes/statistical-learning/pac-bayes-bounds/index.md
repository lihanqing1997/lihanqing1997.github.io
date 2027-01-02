---
layout: note-detail
breadcrumb_child_label_en: "20. PAC-Bayes bounds"
breadcrumb_child_label_fr: "20. Bornes PAC-Bayes"
breadcrumb_child_label_zh: "20. PAC-贝叶斯界"
note_back_url: "/notes/statistical-learning/"
note_prev_url: "/notes/statistical-learning/distribution-shift-and-domain-adaptation/"
note_next_url: "/notes/statistical-learning/compatibility-irrepresentability-support-recovery/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Compute a PAC-Bayes complexity term.
{: .note-learning-goal}

PAC-Bayes theory gives high-probability risk bounds for randomized predictors. Its proof is an information inequality plus concentration, not ordinary Bayesian posterior consistency.

### Randomized predictors

PAC-Bayes compares a data-dependent distribution over hypotheses with a prior distribution chosen before seeing the sample.

\begin{definition}\label{definition-randomized-predictors}
Let \(\mathcal H\) be a hypothesis space, \(P_0\) a prior probability on \(\mathcal H\), and \(Q\) a data-dependent posterior probability on \(\mathcal H\). The Gibbs risk is
\[
R(Q)=\int R(h)\,Q(\mathrm{d}h),
\qquad
R_n(Q)=\int R_n(h)\,Q(\mathrm{d}h).
\]
\end{definition}

\begin{remark}\label{remark-randomized-predictors}
The word posterior here means any data-dependent distribution \(Q\). It need not be the Bayesian posterior from a likelihood.
\end{remark}

### Change of measure

The variational form of KL is the algebraic heart of PAC-Bayes.

\begin{lemma}\label{lemma-change-of-measure}
For any measurable \(\phi\) and any \(Q\ll P_0\),
\[
Q\phi\le \operatorname{KL}(Q\|P_0)+\log P_0e^\phi.
\]
\end{lemma}

\begin{proof}\label{proof-1}
By the Donsker-Varadhan variational identity,
\[
\log P_0e^\phi=\sup_Q\{Q\phi-\operatorname{KL}(Q\|P_0)\}.
\]
Rearranging this inequality for the chosen \(Q\) gives the claim. Equivalently, apply Jensen's inequality to \(e^{\phi}/(\mathrm{d}Q/\mathrm{d}P_0)\) under \(Q\).
\end{proof}

### A basic PAC-Bayes inequality

The bound holds simultaneously over all posteriors because the random quantity integrated over the prior is controlled before choosing \(Q\).

\begin{theorem}\label{theorem-a-basic-pac-bayes-inequality}
Assume \(0\le\ell(h,Z)\le1\). With probability at least \(1-\delta\), for every \(Q\ll P_0\),
\[
R(Q)\le R_n(Q)+
\sqrt{\frac{\operatorname{KL}(Q\|P_0)+\log(2\sqrt n/\delta)}{2n}}
\]
up to standard constants depending on the chosen Bernoulli-kl relaxation.
\end{theorem}

\begin{proof}\label{proof-2}
For each fixed \(h\), concentration controls the deviation between \(R_n(h)\) and \(R(h)\) in exponential form. Integrate the exponential inequality with respect to \(P_0\) and apply Markov's inequality to obtain a high-probability bound on \(\log P_0e^\phi\). The change-of-measure lemma transfers the result from \(P_0\) to any \(Q\). Finally, relax the Bernoulli-kl form to the displayed square-root form.
\end{proof}

### Choosing the posterior

PAC-Bayes bounds can be optimized over \(Q\), giving a regularized empirical objective.

\begin{proposition}\label{proposition-choosing-the-posterior}
Minimizing
\[
Q R_n+\frac{1}{\eta n}\operatorname{KL}(Q\|P_0)
\]
over \(Q\) yields the Gibbs distribution
\[
Q_\eta(\mathrm{d}h)\propto e^{-\eta nR_n(h)}P_0(\mathrm{d}h).
\]
\end{proposition}

\begin{proof}\label{proof-3}
Use the same variational identity with \(\phi=-\eta nR_n(h)\). The minimizing distribution is the exponentially tilted prior, and the minimum value is \(-(\eta n)^{-1}\log P_0e^{-\eta nR_n}\).
\end{proof}

### The Donsker-Varadhan identity with equality

\begin{theorem}\label{theorem-the-donsker-varadhan-identity-with-equality}
If
\(P_0e^\phi<\infty\), then
\[
\log P_0e^\phi
=\sup_{Q\ll P_0}\{Q\phi-\operatorname{KL}(Q\|P_0)\}.
\]
Equality is attained at
\[
\frac{\mathrm{d}Q^*}{\mathrm{d}P_0}
=\frac{e^\phi}{P_0e^\phi}.
\]
\end{theorem}

\begin{proof}\label{proof-4}
Define \(Q^*\) by the displayed tilt. For arbitrary \(Q\ll P_0\),
\[
\operatorname{KL}(Q\|Q^*)
=\operatorname{KL}(Q\|P_0)-Q\phi+\log P_0e^\phi\ge0.
\]
Rearrangement proves the upper bound, and \(Q=Q^*\) makes the KL divergence zero.
\end{proof}

### A Bernoulli-kl PAC-Bayes theorem

\begin{definition}\label{definition-a-bernoulli-kl-pac-bayes-theorem}
For \(q,p\in[0,1]\),
\[
\operatorname{kl}(q\|p)
=q\log\frac qp+(1-q)\log\frac{1-q}{1-p}.
\]
\end{definition}

\begin{theorem}\label{theorem-a-bernoulli-kl-pac-bayes-theorem}
If losses lie in \([0,1]\), then with probability at least \(1-\delta\), simultaneously for every \(Q\ll P_0\),
\[
\operatorname{kl}\{R_n(Q)\|R(Q)\}
\le\frac{\operatorname{KL}(Q\|P_0)+\log(2\sqrt n/\delta)}{n}.
\]
\end{theorem}

\begin{proof}\label{proof-5}
Fix a hypothesis and write \(p\) for its mean loss. For \(0<p<1\), the exponential of \(n\) times binary divergence is convex in the empirical mean. Conditional on all other losses each coordinate may therefore be replaced by an independent Bernoulli variable with mean \(p\) for an upper bound, using the chord between zero and one. The binomial probabilities then cancel the denominators in the exponential. The resulting expectation is
\[
S_n=\sum_{k=0}^n {n\choose k}(k/n)^k(1-k/n)^{n-k}
\]
with endpoint terms one. When \(p\) is an endpoint the original expectation is just one.

Here are details for the constant. Stirling's bounds \(\sqrt{2\pi m}(m/e)^m\le m!\le e^{1/(12m)}\sqrt{2\pi m}(m/e)^m\) give each interior term at most \(e^{1/(12n)}\sqrt{n/(2\pi k(n-k))}\). The sum of \(1/\sqrt{k(n-k)}\) is at most the integral from zero to \(n\), namely \(\pi\), since the function is convex and each centered unit interval has average at least its midpoint value. Thus \(S_n\le2+e^{1/(12n)}\sqrt{\pi n/2}\le2\sqrt n\) for \(n\ge8\). Direct substitution for \(n=1,\ldots,7\) gives upper bounds \(2,2.5,2.89,3.22,3.52,3.78,4.02\) respectively.

Integrate over the independent prior by Tonelli. Markov bounds the prior exponential integral by \(2\sqrt n/\delta\) on one common event. On this event apply the preceding change-of-measure lemma with \(\phi(h)=n\operatorname{kl}(R_n(h)\|R(h))\), truncating and increasing to the limit if needed. Joint convexity of binary divergence bounds the divergence of the two averaged risks by the average divergence. Divide by \(n\) to finish.
\end{proof}

\begin{corollary}\label{corollary-a-bernoulli-kl-pac-bayes-theorem}
Pinsker's inequality gives
\[
R(Q)\le R_n(Q)+
\sqrt{\frac{\operatorname{KL}(Q\|P_0)+
\log(2\sqrt n/\delta)}{2n}}.
\]
\end{corollary}

\begin{proof}\label{proof-of-corollary-a-bernoulli-kl-pac-bayes-theorem}
For fixed interior \(p\), the function \(\operatorname{kl}(q\|p)\) and its derivative vanish at \(q=p\). Its second derivative is \(1/[q(1-q)]\ge4\), so integration gives \(\operatorname{kl}(q\|p)\ge2(q-p)^2\). Extend by limits and substitute \(q=R_n(Q)\), \(p=R(Q)\) in the preceding theorem. Taking the positive square root proves the upper bound.
\end{proof}

### A Catoni bound

\begin{theorem}\label{theorem-a-catoni-bound}
For every \(\lambda>0\), with probability at least \(1-\delta\), simultaneously for all \(Q\ll P_0\),
\[
R(Q)\le
\frac{1-\exp\!\left\{-\lambda R_n(Q)
-[\operatorname{KL}(Q\|P_0)+\log(1/\delta)]/n\right\}}
{1-e^{-\lambda}}.
\]
\end{theorem}

\begin{proof}\label{proof-6}
Fix \(\lambda\) before sampling and put \(a=1-e^{-\lambda}\). The chord inequality \(e^{-\lambda u}\le1-au\) for \(u\in[0,1]\) and sample independence imply
\[
E\exp\{-n\lambda R_n(h)-n\log(1-aR(h))\}\le1.
\]
Integrate over the independent prior and apply Markov. With probability at least \(1-\delta\) the log prior integral is at most \(\log(1/\delta)\). The change-of-measure lemma bounds the \(Q\)-average of the exponent by \(\operatorname{KL}(Q\|P_0)+\log(1/\delta)\) simultaneously. Convexity of \(-\log(1-ar)\) allows replacing the average by its value at \(R(Q)\) on the left. Divide by \(n\), move the empirical term to the right, negate, exponentiate and divide by \(a>0\).
\end{proof}

### Gibbs classifiers and majority votes

\begin{definition}\label{definition-gibbs-classifiers-and-majority-votes}
A Gibbs classifier samples
\(h\sim Q\) independently for each prediction. Its risk is \(R(Q)\). A majority vote predicts
\[
B_Q(x)=\operatorname{sign}\int h(x)\,Q(\mathrm{d}h)
\]
for \(h(x)\in\{-1,1\}\).
\end{definition}

\begin{proposition}\label{proposition-gibbs-classifiers-and-majority-votes}
\[
R(B_Q)\le2R(Q).
\]
\end{proposition}

\begin{proof}\label{proof-7}
If the majority vote is wrong at
\((x,y)\), at least half of the \(Q\)-mass assigns the wrong label. Hence
\[
\mathbf1\{B_Q(x)\ne y\}
\le2\int\mathbf1\{h(x)\ne y\}\,Q(\mathrm{d}h).
\]
Integrate over the data law.
\end{proof}

The bound can be loose because it ignores dependence among voters. The PAC-Bayes \(C\)-bound additionally uses the first two moments of the vote margin and can exploit low disagreement among accurate voters.

### Localized priors and oracle behavior

\begin{proposition}\label{proposition-localized-priors-and-oracle-behavior}
Let
\(B(h^*,\varepsilon)\) be a risk-local neighborhood of a comparator \(h^*\), and choose \(Q\) as the prior conditioned on that set. Then
\[
\operatorname{KL}(Q\|P_0)
=\log\frac1{P_0\{B(h^*,\varepsilon)\}}.
\]
A PAC-Bayes bound therefore balances local approximation error against logarithmic prior mass, mirroring Bayesian contraction theory.
\end{proposition}

\begin{proof}\label{proof-8}
The conditional density is
\(\mathbf1_B/P_0(B)\). Integrating its log under \(Q\) gives
\(\log\{1/P_0(B)\}\).
\end{proof}

### Data-dependent priors

A prior chosen after inspecting the same sample invalidates the standard proof because the prior can encode the empirical minimizer at no KL cost. Valid alternatives include:

- choose the prior from an independent data split;
- use a hierarchical hyperprior and pay the hyperparameter KL cost;
- prove a differentially private data-dependent-prior theorem;
- construct a distribution-dependent localized prior only inside the analysis, not as a sample-adaptive object.

### PAC-Bayes and generalized Bayesian posteriors

\begin{proposition}\label{proposition-pac-bayes-and-generalized-bayesian-posteriors}
The Gibbs posterior
\[
Q_\eta(\mathrm{d}h)\propto
e^{-\eta nR_n(h)}P_0(\mathrm{d}h)
\]
minimizes the sum of prior divergence and scaled empirical risk, but it equals an ordinary Bayesian posterior only when \(\eta nR_n(h)\) is a negative log-likelihood up to an \(h\)-independent constant. Otherwise it is a generalized posterior defined by a loss.
\end{proposition}

\begin{proof}\label{proof-of-proposition-pac-bayes-and-generalized-bayesian-posteriors}
Let \(Z=P_0 e^{-\eta nR_n}\), finite and positive for bounded losses. Taking the log density ratio gives
\[
\operatorname{KL}(Q\|P_0)+\eta n R_n(Q)=\operatorname{KL}(Q\|Q_\eta)-\log Z .
\]
Thus \(Q_\eta\) uniquely minimizes this linearized objective. With the same prior, equality to a likelihood posterior means their normalized densities agree prior-almost everywhere. The ratio of normalizing constants is independent of \(h\), so taking logs gives exactly the claimed additive constant. Conversely that constant cancels on normalization.
\end{proof}

PAC-Bayes bounds are frequentist high-probability statements over the sample, valid for every data-dependent \(Q\) on one event. Bayesian posterior concentration is a statement about a particular likelihood-based random measure under a specified data law. Their variational algebra overlaps, but their inferential meanings remain distinct.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For posterior uniform on ten of 100 equally likely hypotheses, each retained density ratio is ten. Thus the KL cost is \(\log10\) nats.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What is the cost of concentrating on a single hypothesis?

\begin{hint}
Evaluate the sole ratio.
\end{hint}

\begin{solution}
The posterior mass is one and prior mass 0.01, giving KL \(\log100\). The difference is \(\log10\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- McAllester (1999), *Some PAC-Bayesian Theorems*. Identify the prior and the distribution chosen from data.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
