---
layout: note-detail
breadcrumb_child_label_en: "14. Preference models, RLHF, and DPO"
breadcrumb_child_label_fr: "14. Modèles de préférences, RLHF et DPO"
breadcrumb_child_label_zh: "14. 偏好模型、RLHF 与 DPO"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/instruction-tuning/"
note_next_url: "/notes/transformers/verifiable-rewards/"
note_template: unified-v1
note_kind: chapter
note_chapter: 14
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Derive the KL-regularized optimal response law and show how a pairwise preference can become a direct optimization loss.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="preference" lab_label="Lab 4 · Preferences" %}
{:/nomarkdown}

For one prompt \(x\), a rater compares two complete answers. The observation \(y_w\succ y_l\) records which answer was preferred. How can we learn from a comparison when neither answer has an observed numerical score?

Write \(\pi_\theta(y\mid x)\) for the *policy*, the model's distribution over responses, and \(\rho(y\mid x)\) for a frozen *reference policy*. We will connect two different probabilities: the chance a rater prefers an answer and the chance the policy generates it.

### Comparisons as data {#comparisons-as-data}

Assign response \(y\) a reward score \(r(x,y)\). For any candidates \(y_a,y_b\), the Bradley–Terry model gives their preference probability as
\[
P(y_a\succ y_b\mid x)=\sigma(r(x,y_a)-r(x,y_b)),\qquad
\sigma(z)=(1+e^{-z})^{-1}.
\]
For the observed winner and loser, write \(r_w=r(x,y_w)\) and \(r_l=r(x,y_l)\). Their comparison contributes \(\log\sigma(r_w-r_l)\) to the log likelihood. **Adding any prompt-specific constant to every score preserves the comparison probabilities.** In reinforcement learning from human feedback (RLHF), one common procedure fits a reward model to these comparisons, then uses its predicted rewards to train a policy while limiting movement from a reference policy. <a href="#source-sft" aria-label="Source 1">[1]</a>

\begin{definition}[[Definition 14.1 (Reward with a reference penalty).](#regularized-policy){: .note-permalink}]
Fix \(x\) and a finite response set. Abbreviate \(\pi_y=\pi(y\mid x)\), \(\rho_y=\rho(y\mid x)>0\), and \(r_y=r(x,y)\). For bounded rewards and penalty coefficient \(\beta>0\), maximize the objective
\[
J(\pi)=\sum_y\pi_y r_y-\beta\sum_y\pi_y\log(\pi_y/\rho_y).
\]
Increasing the reward of a response favors it. The second term attaches a cost to shifting probability mass away from the reference.
\end{definition}
{: #regularized-policy data-result-number="14.1"}

\begin{proof}[Derivation.]
Let \(Z=\sum_y\rho_y e^{r_y/\beta}\), \(q_y=\rho_y e^{r_y/\beta}/Z\). Substituting \(\log q_y=\log\rho_y+r_y/\beta-\log Z\) gives
\[
J(\pi)=\beta\log Z-\beta D_{\mathrm{KL}}(\pi\Vert q).
\]
Nonnegativity of KL and equality only at \(\pi=q\) give the unique optimum. Consequently \(r_y=\beta\log(\pi_y^*/\rho_y)+\beta\log Z\).
\end{proof}
{: #gibbs-policy data-proof-status="derivation"}

### Eliminating the unknown additive constant {#eliminating-the-unknown-additive-constant}

Take the difference \(r_w-r_l\) using the optimal-policy expression above. Both rewards contain the same \(\beta\log Z\), which cancels for this prompt. Direct preference optimization (DPO) replaces \(\pi^*\) in the remaining log ratios by the trainable \(\pi_\theta\). Denote the difference of those log ratios by \(\Delta_\theta\) and the loss on this pair by \(\ell_{\mathrm{DPO}}\):
\[
\Delta_\theta=\log\frac{\pi_\theta(y_w\mid x)}{\rho(y_w\mid x)}
-\log\frac{\pi_\theta(y_l\mid x)}{\rho(y_l\mid x)},\qquad
\ell_{\mathrm{DPO}}=-\log\sigma(\beta\Delta_\theta).
\]
Each sequence log probability is the sum of its autoregressive token log probabilities. This objective trains directly on labeled pairs. Its derivation depends on the preference model and the chosen reference. <a href="#source-dpo" aria-label="Source 2">[2]</a>

\begin{example}[[Worked example 14.2 (The same preference under two references).](#preference-odds){: .note-permalink}]
Take two answers, with \(\rho_w=\rho_l=0.5\), \(\pi_w=0.75,\pi_l=0.25,\beta=1\). The relative log odds are \(\log3\), predicting a preference probability \(3/4\) and loss \(-\log(3/4)\). If instead \(\rho=(0.75,0.25)=\pi\), both log ratios are zero and the implied probability is \(1/2\). **The contrast measures a change in odds relative to the chosen reference.**
\end{example}
{: #preference-odds data-result-number="14.2"}

### From one preference label to one policy update {#one-comparison-update}

Use the two answers to \(6\times7\) from <a href="../instruction-tuning/#score-the-response">chapter 13</a>. The rater prefers \(a=42\) to \(b=48\). With full response probabilities and a reference that assigns both answers \(1/2\), parameterize the policy by \(\pi(a)=\sigma(u)\), \(\pi(b)=1-\sigma(u)\). Set \(\beta=1\). Then the relative log-odds contrast is exactly \(\Delta=u\), since \(\log[\pi(a)/\pi(b)]=u\) and the reference log odds are zero. The observed preference loss becomes

\[
\ell(u)=-\log\sigma(u),\qquad \ell'(u)=\sigma(u)-1.
\]

At \(u=0\), one descent step of size \(0.4\) gives \(u'=0.2\) and \(\pi'(a)\simeq0.550\). This calculation exhibits a policy change from a comparative label without first fitting a separate scalar reward to each answer.

The agreement of this formula with binary imitation here depends on two available responses, equal reference probabilities and \(\beta=1\). With a third candidate \(c\), a single \(a\) versus \(b\) comparison constrains their relative odds. One can redistribute total mass between the pair and \(c\) without changing those odds. A demonstration of \(a\) scores its absolute probability \(\pi(a)\) and can distinguish those alternatives.

### What if seven raters prefer one answer and three prefer the other? {#conflicting-raters}

Imagine ten independent comparisons of the same two answers to the same prompt. Seven favor \(a\). Let \(u=\log[\pi(a)/\pi(b)]\) be the policy log odds, \(u_0\) the corresponding reference log odds and \(\beta>0\) the DPO coefficient. The preference model predicts a rater will choose \(a\) with probability \(s=\sigma(\beta(u-u_0))\). Its mean loss is \(-0.7\log s-0.3\log(1-s)\).

Differentiating with respect to \(u\) gives \(\beta(s-0.7)\), and the curvature is \(\beta^2s(1-s)>0\) for finite \(u\). Thus \(s=0.7\) at the unique minimum, yielding
\[
u^*=u_0+\frac{1}{\beta}\log\frac{7}{3}.
\]
With an even reference and \(\beta=2\), the policy selects \(a\) with probability \(\sqrt{7/3}/(1+\sqrt{7/3})\simeq0.604\). Its *predicted rater preference* is \(0.7\). The first describes a draw from the policy. The second describes a rater comparing a fixed pair. With unanimous comparisons, the unregularized empirical pair likelihood instead approaches its infimum as the log-odds difference diverges.

The [RL chapter on feedback](/notes/reinforcement-learning/rlhf/) derives the policy for a given reward and reference. Here the observed quantities are the pair labels. Solving the same relation in the other direction lets us fit a policy directly.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-reward-temperature" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-reward-temperature">Exercise 14.1.</a></strong> For equal reference probabilities and \(r_w-r_l=\log4\), find the optimal policy odds and the winning response probability for \(\beta=1\) and \(\beta=2\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Form the ratio of the two Gibbs probabilities so the partition function cancels.

</details>

<details markdown="1">
<summary>Solution</summary>

At the optimum the normalizer is common to both responses, so

\[
\frac{\pi^*_w}{\pi^*_l}=\frac{\rho_w}{\rho_l}\frac{e^{r_w/\beta}}{e^{r_l/\beta}}=e^{(\log4)/\beta}.
\]

For \(\beta=1\) the odds are 4 and \(\pi_w^*=4/(1+4)=0.8\). For \(\beta=2\) the odds are \(\sqrt4=2\), giving \(2/3\). The calculation of a probability from odds assumes these are the only two responses. As \(\beta\) increases without bound the optimal policy returns to the equal reference probabilities.

</details>

</li>

<li id="exercise-reference-shift" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-reference-shift">Exercise 14.2.</a></strong> A reference assigns probabilities \((0.8,0.2)\) to \((a,b)\), and \(a\) wins the observed comparison. At a current policy \((0.8,0.2)\) with \(\beta=2\), find the implied preference probability. Find the policy odds needed to move that probability to \(0.8\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The logistic argument is \(\beta\) times the difference between policy and reference log odds.

</details>

<details markdown="1">
<summary>Solution</summary>

Initially the log odds difference is \(\log4-\log4=0\), giving preference probability \(1/2\). A preference probability \(0.8\) has log odds \(\log4\). Thus \(2(\log O_\pi-\log4)=\log4\), or \(O_\pi=4\sqrt4=8\). This corresponds to \(\pi(a)=8/9\) on the two-answer space. The two answers to the exercise describe different events. \(P(a\succ b\mid x)=0.8\) describes a rater comparing the pair, while \(\pi(a\mid x)=8/9\) describes a draw from the policy.

</details>

</li>

<li id="exercise-uncompared-response" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-uncompared-response">Exercise 14.3.</a></strong> Use three answers and a uniform reference. Two policies give \((a,b,c)\) probabilities \((0.6,0.2,0.2)\) and \((0.3,0.1,0.6)\). Compare their DPO losses for the preference \(a\succ b\) at \(\beta=1\) and their SFT losses for the demonstration \(a\).

<details class="note-hint" markdown="1">
<summary>Hint</summary>

First form the two \(a:b\) odds. Then inspect the separate masses on \(a\).

</details>

<details markdown="1">
<summary>Solution</summary>

Both odds are 3, so both preference probabilities are \(\sigma(\log3)=3/4\) and both comparison losses are \(\log(4/3)\). The demonstration losses are \(-\log0.6\) and \(-\log0.3\), differing by \(\log2\). The third response gets much more mass in the second policy. Additional comparisons involving \(c\) or demonstrations can supply information missing from the single pair.

</details>

</li>

<li id="exercise-reference-offset" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-reference-offset">Exercise 14.4.</a></strong> The reference chooses \(a\) one quarter of the time. Three quarters of raters prefer it to \(b\). For \(\beta=1\) and then \(\beta=2\), find the fitted policy probability. Why can a majority of raters prefer \(a\) while the policy still selects it less than half the time?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Multiply the reference odds by the preference odds raised to the power \(1/\beta\).

</details>

<details markdown="1">
<summary>Solution</summary>

Reference odds are \(1/3\) and preference odds are \(3\). At \(\beta=1\), the fitted odds are \(1\), hence probability \(1/2\). At \(\beta=2\) they are \(1/\sqrt3\), hence probability \(1/(1+\sqrt3)\simeq0.366\). The preference labels determine the increase over the reference log odds. The starting odds and the coefficient determine whether that increase crosses zero.

</details>

</li>

</ol>

<p class="tf-onward">A numerical reward provides another way to change a policy. Its training signal depends on which answers the current policy samples. <a href="../verifiable-rewards/">Policy gradients and verifiable rewards →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-sft"><a href="https://arxiv.org/abs/2203.02155">Ouyang et al. (2022), InstructGPT, Figure 2 and §3</a></li>
<li id="source-dpo"><a href="https://arxiv.org/abs/2305.18290">Rafailov et al. (2023), direct preference optimization, §§3–4</a></li>
<li id="source-cai"><a href="https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback">Bai et al. (2022), Constitutional AI, supervised and RL phases</a></li>
<li id="source-cme295"><a href="https://cme295.stanford.edu/syllabus/">Amidi and Amidi, Stanford CME 295 (Autumn 2026), lecture 3 on preference tuning</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
