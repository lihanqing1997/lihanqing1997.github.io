---
layout: note-detail
breadcrumb_child_label_en: "19. Imitation and preference learning"
breadcrumb_child_label_fr: "19. Apprentissage par imitation et par préférences"
breadcrumb_child_label_zh: "19. 模仿学习与偏好学习"
note_back_url: "/notes/reinforcement-learning/"
note_prev_url: "/notes/reinforcement-learning/deep-q-networks/"
note_next_url: "/notes/reinforcement-learning/rlhf/"
note_template: unified-v1
note_kind: chapter
note_chapter: 19
---
{% capture lesson %}

{::nomarkdown}
<link rel="stylesheet" href="/notes/reinforcement-learning/study.css?v={{ site.time | date: '%s' }}">
{:/nomarkdown}

{::nomarkdown}
{% include_relative _component1.html %}
{:/nomarkdown}

{::nomarkdown}
<nav class="rl-jump" aria-label="Study links"><a href="/notes/reinforcement-learning/">Contents</a><a href="/notes/reinforcement-learning/labs/#lab-6">Lab 6</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">References</a></nav>
{:/nomarkdown}

{::nomarkdown}
<details class="rl-sections"><summary>Sections</summary><ol><li><a href="#imitation">Behavior cloning</a></li><li><a href="#shift">Distribution shift and imitation loss</a></li><li><a href="#aggregation">Dataset aggregation</a></li><li><a href="#inverse">Inverse reinforcement learning</a></li><li><a href="#preferences">Pairwise preferences</a></li></ol></details>
{:/nomarkdown}

{::nomarkdown}
<span class="rl-anchor" id="lesson-1"></span>
{:/nomarkdown}

### 19.1  Behavior cloning {#imitation}

In **behavior cloning**, sample expert trajectories and minimize

\[
\widehat L(\theta)=-\frac1N\sum_{i=1}^N\log\pi_\theta(a_i^E\mid s_i).
\]

At a fixed state the population cross-entropy is the expert entropy plus \(D_{\mathrm{KL}}(\pi_E\Vert\pi_\theta)\). With unrestricted probabilities, minimizing it reproduces the expert distribution at observed states. States of zero expert probability do not enter that objective.

{::nomarkdown}
<span class="rl-anchor" id="lesson-2"></span>
{:/nomarkdown}

### 19.2  Distribution shift and imitation loss {#shift}

Assume a deterministic expert, horizon \(H\), and per-stage costs in \([0,1]\). Couple expert and learner with the same initial state and environment randomness until the first different action. If the learner’s disagreement probability under the expert state distribution at each stage is at most \(\varepsilon\), the chance of any disagreement by stage \(t\) is at most \(t\varepsilon\) by a union bound.

\[
J_{\mathrm{cost}}(\pi)-J_{\mathrm{cost}}(\pi_E)\le\sum_{t=1}^H\min(1,t\varepsilon)\le\min\{H,\varepsilon H(H+1)/2\}.
\]

At \(H=100\) and \(\varepsilon=0.01\), the first step can contribute at most \(0.01\) excess cost, the second at most \(0.02\), and the hundredth at most \(1\). Summing these bounds gives \(50.5\). The calculation allows an early steering error to spoil many later steps. If the vehicle quickly recovers, its actual loss can be much smaller.

{::nomarkdown}
<span class="rl-anchor" id="lesson-3"></span>
{:/nomarkdown}

### 19.3  Dataset aggregation {#aggregation}

Dataset aggregation (DAgger) alternates between rolling out a learner, querying the expert on visited states, and refitting on the accumulated state–expert-action pairs. The expert label can differ from the executed action.

\begin{proposition}[[Proposition 19.1 (A learner-distribution bound).](#imitation-bound){: .note-permalink}]
Write \(J_c\) for expected total cost. Suppose the expert cost-to-go disadvantage \(Q_{c,h}^E(s,a)-V_{c,h}^E(s)\) is bounded above by \(u\) for every action. For deterministic expert \(E\) and a learner with average disagreement \(\bar e\) under its own state distributions, \[J_c(\pi)-J_c(E)\le uH\bar e.\]
\end{proposition}
{: #imitation-bound data-result-number="19.1"}

\begin{proof}
Insert \(V_{c,h+1}^E(S_{h+1})-V_{c,h}^E(S_h)\) into each stage cost along learner trajectories. The added terms telescope to \(-J_c(E)\) in expectation. Conditional on state and action the modified cost has mean \(Q_{c,h}^E-V_{c,h}^E\), zero on expert actions and at most \(u\) elsewhere. Sum the bounds.
\end{proof}
{: data-proof-status="proof" #proof-imitation-bound}

If an error can increase all remaining costs, \(u\) can grow with \(H\). A linear-in-\(H\) conclusion requires a recovery assumption keeping \(u\) bounded. A no-regret supervised guarantee on the sequence of learner distributions naturally controls a uniform mixture of iterates.

### 19.4  Inverse reinforcement learning {#inverse}

For a bounded potential \(\Phi\), replacing \(R_{t+1}\) by \(R_{t+1}+\gamma\Phi(S_{t+1})-\Phi(S_t)\) shifts every infinite-horizon discounted value by \(-\Phi(s)\) at start \(s\). Observing optimal behavior cannot identify the absolute reward. A statistical model for demonstrations specifies which additional features of the observations inform the reward.

Consider a finite set of feasible paths from a fixed start with known positive base weights \(q(\tau)\) and feature totals \(f(\tau)\). A maximum-entropy model relative to these weights has

\[
p_w(\tau)=\frac{q(\tau)e^{w^\top f(\tau)}}{Z(w)},\qquad Z(w)=\sum_u q(u)e^{w^\top f(u)}.
\]

For a recorded path \(\tau\), the log likelihood is \(\log q(\tau)+w^\top f(\tau)-\log Z(w)\). The middle term contributes the observed features to its derivative. Differentiating the normalizer gives \(\nabla\log Z(w)=\sum_u p_w(u)f(u)\), the features expected under the current model. Averaging gives gradient \(\bar f_{\mathrm{expert}}-\mathbb E_w f\) and differentiating again gives Hessian \(-\operatorname{Cov}_w(f)\). A feature shared by every route cannot help distinguish them. In a stochastic environment a controller must also respect the probabilities of outcomes it cannot choose.

### 19.5  Pairwise preferences {#preferences}

Consider the prompt “What is \(6\times7\)?” Let \(y_+\) be a concise correct answer and \(y_-\) a plausible incorrect answer. A label tells us which response was preferred. For prompt \(x\), a Bradley–Terry model with unit scale uses a scalar score \(r_\phi\) and

\[
\Delta=r_\phi(x,y_+)-r_\phi(x,y_-),\quad \Pr(y_+\succ y_-\mid x)=\sigma(\Delta).
\]

For a pair ordered winner first the loss is \(\log(1+e^{-\Delta})\) with derivative \(\sigma(\Delta)-1\). A predicted win probability \(0.8\) corresponds to \(\Delta=\log4\). Adding \(c(x)\) to both scores leaves the likelihood unchanged. Fixing the logistic scale sets the units of the fitted gap.

For example, scores \((2,1)\) and \((102,101)\) predict exactly the same judgments for this prompt because both have gap \(1\). If someone hands you the number \(102\) for a single answer, the comparison data alone do not tell you how good that answer is on an absolute scale. They tell you how often it should beat another answer whose score you also know.

\begin{proposition}[[Proposition 19.2 (Identifiability of item scores).](#comparison-graph){: .note-permalink}]
For one prompt, form a graph with responses as vertices and compared pairs as edges. Under the unit-scale Bradley–Terry model, population comparison probabilities in \((0,1)\) identify scores up to one additive constant per connected component, assuming the probabilities admit such scores.
\end{proposition}
{: #comparison-graph data-result-number="19.2"}

\begin{proof}
The log odds on edge \((i,j)\) equal \(r_i-r_j\). Any two solutions have equal differences and hence their difference is constant along every path. Conversely each component shift leaves all observed log odds unchanged.
\end{proof}
{: data-proof-status="proof" #proof-comparison-graph}

This population statement does not imply existence of a finite maximum likelihood estimate. If a single pair always has the same winner, its likelihood increases as its gap tends to infinity.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-19-1" markdown="1">

<span class="rl-anchor" id="exercise-32-1"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-19-1">Exercise 19.1.</a></strong> The expert chooses left three times and right once at a state. Find the unconstrained cloning optimum.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Minimize the Bernoulli negative log likelihood.

</details>

<details markdown="1">
<summary>Solution</summary>

Let \(p\) be the probability of choosing left. The four labels have likelihood \(p^3(1-p)\), so the negative log likelihood is \(-3\log p-\log(1-p)\). Setting its derivative \(-3/p+1/(1-p)\) to zero gives \(3(1-p)=p\), hence \(p=3/4\). The positive second derivative confirms the minimum.

</details>

</li>

<li id="exercise-19-2" markdown="1">

<span class="rl-anchor" id="exercise-32-2"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-19-2">Exercise 19.2.</a></strong> For \(H=10\) and \(\varepsilon=0.02\) compute the coupling bound.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Sum the ten probabilities.

</details>

<details markdown="1">
<summary>Solution</summary>

The sum is \(0.02(10)(11)/2=1.1\) cost units. The final disagreement probability alone is bounded by \(0.2\), a different quantity.

</details>

</li>

<li id="exercise-19-3" markdown="1">

<span class="rl-anchor" id="exercise-32-3"></span>

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-19-3">Exercise 19.3.</a></strong> A dataset records only states and learner actions after the learner leaves the lane. Is appending it a DAgger update?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Identify who provided the labels.

</details>

<details markdown="1">
<summary>Solution</summary>

The learner would train on its own recovery attempts, including mistakes. DAgger needs the expert’s proposed action at each queried state. The label can be obtained after the rollout if the state contains enough context.

</details>

</li>

<li id="exercise-19-4" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-19-4">Exercise 19.4.</a></strong> For scores \(2\) and \(1\), compute the first response’s win probability and loss if it wins.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Only the gap matters.

</details>

<details markdown="1">
<summary>Solution</summary>

The gap is one. The probability is \(1/(1+e^{-1})\approx0.731\) and the loss is \(\log(1+e^{-1})\approx0.313\).

</details>

</li>

<li id="exercise-19-5" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-19-5">Exercise 19.5.</a></strong> Eight of ten independent comparisons favor the first response. Find the unrestricted gap MLE.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The fitted Bernoulli probability matches the sample proportion.

</details>

<details markdown="1">
<summary>Solution</summary>

The fitted probability is \(0.8\). Applying the logit gives \(\log(8/2)=\log4\). With ten wins the likelihood increases toward an infinite gap, motivating regularization.

</details>

</li>

<li id="exercise-19-6" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-19-6">Exercise 19.6.</a></strong> Two sets of responses are compared only within their own set. Which shifts remain invisible?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

View responses as vertices and comparisons as edges.

</details>

<details markdown="1">
<summary>Solution</summary>

Each connected component has its own additive constant. Every observed edge difference stays fixed if its endpoints shift together. Comparing a response across components adds information about their relative offset.

</details>

</li>

<li id="exercise-19-7" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-19-7">Exercise 19.7.</a></strong> For two equally weighted routes with features \(0,1\), find the likelihood gradient at \(w=0\) when \(70\%\) of experts take route one.

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Subtract the model feature mean from the empirical one.

</details>

<details markdown="1">
<summary>Solution</summary>

At zero both paths have probability one half. The gradient is \(0.7-0.5=0.2\), so increasing \(w\) raises the likelihood. At the optimum \(\sigma(w)=0.7\).

</details>

</li>

</ol>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading"><h3 id="sources-and-further-reading">References</h3><ul>
<li><a href="https://rltheorybook.github.io/">Agarwal, Brantley, Jiang, Kakade and Sun, Reinforcement Learning: Theory and Algorithms (June 27, 2026), Ch. 13</a></li>
<li><a href="https://arxiv.org/abs/1011.0686">DAgger</a></li>
<li><a href="https://incompleteideas.net/book/the-book-2nd.html">Sutton and Barto, Reinforcement Learning: An Introduction, second edition</a></li>
<li><a href="https://www.cs.cmu.edu/~bziebart/publications/maxentirl-bziebart.pdf">Ziebart et al., Maximum entropy inverse reinforcement learning</a></li>
<li><a href="https://arxiv.org/abs/1706.03741">Preferences</a></li>
</ul></section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
