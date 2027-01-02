---
layout: note-detail
breadcrumb_child_label_en: "44. Literature map for current research"
breadcrumb_child_label_fr: "44. Carte bibliographique pour les recherches actuelles"
breadcrumb_child_label_zh: "44. 当前研究的文献图谱"
note_back_url: "/notes/bayesian-statistics/"
note_prev_url: "/notes/bayesian-statistics/posterior-compression-density-ratio-diagnostics/"
note_next_url: "/notes/bayesian-statistics/research-directions-and-reading/"
note_kind: chapter
note_chapter: 44
---
{% capture lesson %}

**Learning goal.** Identify which model summaries a theorem actually controls.
{: .note-learning-goal}

### Sparse Bayesian inference

For seminar preparation, author names should be attached to mathematical roles rather than memorized as a flat list.

\begin{remark}\label{remark-sparse-bayesian-inference}
Castillo and Nickl are central for BvM and uncertainty in high-dimensional and nonparametric Bayes. Ghosal, Ghosh, and van der Vaart anchor posterior contraction theory. Spokoiny is a key reference for finite-sample likelihood expansions. Rousseau, Alquier, Petrone, Grünwald, and Chopin connect Bayesian asymptotics, PAC-Bayes, misspecification, computation, and model averaging themes.
\end{remark}

### Variational inference and high-dimensional statistics

\begin{remark}\label{remark-variational-inference-and-high-dimensional-statistics}
Blei, Jordan, and Broderick are central names for variational inference and scalable Bayes. van de Geer and Wainwright are central for high-dimensional statistics, oracle inequalities, restricted eigenvalues, and sparse estimation. Hastie connects statistical learning, regularization, and applied sparse modeling.
\end{remark}

\begin{definition}\label{definition-variational-inference-and-high-dimensional-statistics}
A useful literature map records: problem, model, prior or estimator, main theorem, assumptions, and limitation. This format turns references into answers to questions such as what is new, what fails, and what comparison is fair.
\end{definition}

### How to classify a paper quickly

\begin{definition}\label{definition-how-to-classify-a-paper-quickly}
A useful map records four coordinates: model class, prior or approximation family, target of inference, and metric of validity.
\end{definition}

\begin{remark}\label{proposition-how-to-classify-a-paper-quickly}
Three questions guide this reading list. Check the additional assumptions needed in each case: prior thickness plus tests imply contraction; contraction plus local quadratic expansion implies Gaussian approximation; or variational/projection error plus posterior control implies approximate decision validity.
\end{remark}

\begin{remark}\label{remark-how-to-classify-a-paper-quickly}
For personal research notes, record which implication a paper proves before recording the technical lemmas. That prevents a literature map from becoming an unstructured bibliography.
\end{remark}

### Coordinates of a theorem

\begin{definition}\label{definition-coordinates-of-a-theorem}
A complete theorem record has the tuple
\[
\mathfrak T=
(\mathcal E_n,\Theta_n,\theta_{0,n},
\Pi_n,\mathcal Q_n,\psi_n,d_n,r_n,
\mathcal A_n,\mathcal C_n),
\]
where:

- \(\mathcal E_n\) is the statistical experiment;
- \(\Theta_n\) and \(\theta_{0,n}\) are parameter space and truth;
- \(\Pi_n\) is the prior and \(\mathcal Q_n\) any approximation family;
- \(\psi_n\) is the inferential target;
- \(d_n\) and \(r_n\) are convergence metric and rate;
- \(\mathcal A_n\) are assumptions;
- \(\mathcal C_n\) is the conclusion and its uniformity class.
\end{definition}

Two papers are directly comparable only after these coordinates are aligned. A faster rate in a weaker norm or for a smaller truth class is not automatically a stronger theorem.

### Five recurring proof engines

\begin{remark}\label{proposition-five-recurring-proof-engines}
Most results in this note are assembled from five engines:

1. *disintegration and convexity:* posterior formulas and Bayes actions;
2. *testing, prior mass, and entropy:* posterior contraction;
3. *LAN and change of variables:* BvM and Laplace limits;
4. *restricted geometry and model counting:* sparse contraction and selection;
5. *variational comparison and transport:* approximate posterior risk.
\end{remark}

A paper's novelty often lies not in inventing a sixth engine, but in making one engine work for a new likelihood, prior, target, or growing-dimensional regime.

### Claim hierarchy

\begin{definition}\label{definition-claim-hierarchy}
Claims should be ordered by logical strength:
\[
\text{posterior propriety}
\not\Rightarrow
\text{consistency}
\not\Rightarrow
\text{rate optimality}
\not\Rightarrow
\text{BvM}
\not\Rightarrow
\text{uniform coverage}.
\]
For sparse problems,
\[
\text{prediction contraction}
\not\Rightarrow
\text{support recovery}
\not\Rightarrow
\text{oracle BvM}.
\]
For approximations,
\[
\text{algorithmic convergence}
\not\Rightarrow
\text{small posterior divergence}
\not\Rightarrow
\text{decision calibration}.
\]
\end{definition}

Every arrow can fail because the right-hand claim introduces an additional requirement: identification, rate balance, second-order shape, uniform bias control, beta-min, or approximation calibration.

### Assumption ledger

Classify assumptions by function:

- *identification:* distinct parameters yield distinguishable laws;
- *local geometry:* information, restricted curvature, differentiability;
- *global complexity:* entropy, sieve tails, model-size priors;
- *prior thickness:* local mass and support;
- *bias control:* smoothness, orthogonality, undersmoothing;
- *algorithmic access:* mixing, optimization, transport expressivity;
- *uniformity:* beta-min, self-similarity, positivity, bounded design.

This ledger prevents a technical condition from being copied into a new project without understanding which failure it blocks.

### Counterexample field

\begin{remark}\label{proposition-counterexample-field}
Every theorem record should include one nearest failure regime. Examples are:

- truth outside prior support for consistency;
- insufficient KL mass for contraction;
- boundary or singular information for BvM;
- sub-threshold signals for support recovery;
- nuisance bias larger than \(n^{-1/2}\) for functional BvM;
- omitted modes for reverse-KL variational inference;
- infinite importance-weight variance for correction.
\end{remark}

A theorem is better understood by the nearest counterexample than by a long unclassified assumption list.

### Research map for sparse BvM

For a high-dimensional posterior-normality project, the dependency chain is:

1. <a href="{{ '/notes/statistical-learning/' | relative_url }}">statistical learning</a> for concentration, compatibility, oracle inequalities, and debiasing;
2. <a href="{{ '/notes/bayesian-statistics/sparse-priors-and-shrinkage/' | relative_url }}">sparse priors and shrinkage</a> for prior dimension and signal geometry;
3. <a href="{{ '/notes/bayesian-statistics/consistency-and-contraction/' | relative_url }}">posterior contraction</a> for localization;
4. <a href="{{ '/notes/bayesian-statistics/local-asymptotic-normality-laplace-approximation/' | relative_url }}">LAN</a> for quadratic likelihood shape;
5. <a href="{{ '/notes/bayesian-statistics/sparse-bvm-high-dimensional-posterior-normality/' | relative_url }}">sparse BvM</a> for supportwise or functional Gaussian limits.

### Research map for posterior compression and model averaging

A compression or predictor-redundancy project should separate:

1. posterior target and exact reference law;
2. compression map, model prior, or variational family;
3. local likelihood or density-ratio error;
4. predictive and decision loss;
5. algorithmic optimization error;
6. asymptotic preservation, such as contraction or BvM.

The relevant pages are <a href="{{ '/notes/bayesian-statistics/bayesian-model-averaging/' | relative_url }}">Bayesian model averaging</a>, <a href="{{ '/notes/bayesian-statistics/dilution-priors-dpp-projection-predictive/' | relative_url }}">dilution and projection predictive inference</a>, and <a href="{{ '/notes/bayesian-statistics/posterior-compression-density-ratio-diagnostics/' | relative_url }}">posterior compression and density-ratio diagnostics</a>.

### One-page paper record

For each paper, record:

1. one-sentence problem and why existing theory fails;
2. precise model, prior, and asymptotic regime;
3. main theorem in mathematical notation;
4. three indispensable assumptions and their roles;
5. proof decomposition into reusable lemmas;
6. comparison theorem under aligned assumptions;
7. counterexample or excluded regime;
8. connection to a current research question.

This is detailed enough to support an oral explanation, reproduce a proof, and identify a genuine extension without turning the note into an unstructured bibliography.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
On two binary inclusions compare equal mass on 00 and 11 to equal mass on 01 and 10. Both inclusion probabilities are one half under both laws, yet the event of exactly one inclusion has probabilities zero and one.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Would control of all singleton inclusion errors imply convergence of the joint law for fixed dimension two?

\begin{hint}
Take a constant sequence of the second law.
\end{hint}

\begin{solution}
Both singleton errors are identically zero while the two laws are supported on disjoint sets. Total variation remains one. A joint guarantee needs a richer family of events.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Hoeting et al. (1999), *Bayesian Model Averaging: A Tutorial*, §2 on averaging over models. Check which joint probabilities are required by a specific summary.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
