---
layout: note-detail
breadcrumb_child_label_en: "11. Compute budgets and scaling laws"
breadcrumb_child_label_fr: "11. Budgets de calcul et lois d’échelle"
breadcrumb_child_label_zh: "11. 计算预算与规模定律"
note_back_url: "/notes/transformers/"
note_prev_url: "/notes/transformers/pretraining-data/"
note_next_url: "/notes/transformers/mixture-of-experts/"
note_template: unified-v1
note_kind: chapter
note_chapter: 11
---
{% capture lesson %}

<p class="note-learning-goal"><strong>Learning goal.</strong> Given a compute budget \(C\), derive the optimal parameter count \(N^*\) and token count \(D^*\) under a fitted loss model.</p>

{::nomarkdown}
{% include transformers-study-links.html lab="allocation" lab_label="Lab 3 · Compute allocation" %}
{:/nomarkdown}

Let \(C\) be a training budget measured in floating-point operations, \(N\) the dense model's parameter count, and \(D\) the number of training tokens processed. Suppose \(C\) doubles. Should we double \(N\), double \(D\), or increase both?

To choose among these allocations we need two relationships: a cost for training at \((N,D)\) and a model for the resulting held-out loss \(L(N,D)\). The calculation below gives the optimum under the fitted loss model.

### Where a training budget goes {#where-a-training-budget-goes}

Count active dense weights in \(N\), and count repeated token presentations in \(D\). For a dense matrix weight used once per token, the forward multiplication costs about \(2N\) *floating-point operations* (FLOPs) per token if multiplication and addition count separately. FLOPs measure work. FLOPs per second measure speed. The backward multiplications for weight and input gradients add about \(4N\). This motivates \(C\simeq6ND\) for a dense, matrix-multiplication dominated training run. Attention over long contexts, embedding operations, routing, communication, and hardware utilization can change that accounting. Wall-clock time also depends on the achieved operations per second. <a href="#source-scale" aria-label="Source 1">[1]</a>

\begin{definition}[[Definition 11.1 (A fitted scaling law).](#loss-surface){: .note-permalink}]
One empirical model for held-out loss is
\[
L(N,D)=L_\infty+A N^{-\alpha}+B D^{-\beta},\qquad A,B,\alpha,\beta>0 .
\]
Here \(L_\infty\) is the fitted loss floor. The exponents \(\alpha\) and \(\beta\) describe how the parameter and data terms decay within the measured model family and data regime. We can derive an optimum *conditional on the law*. Predicting its accuracy outside the fitted range requires evidence. <a href="#source-scale" aria-label="Source 1">[1]</a>
\end{definition}
{: #loss-surface data-result-number="11.1"}

### Optimize along an iso-compute curve {#optimize-along-an-iso-compute-curve}

Write \(K=C/6\) and substitute \(D=K/N\). Then
\[
f(N)=L_\infty+AN^{-\alpha}+BK^{-\beta}N^\beta .
\]
Differentiating with respect to \(\log N\) gives \(-\alpha A N^{-\alpha}+\beta B K^{-\beta}N^\beta\). Its derivative with respect to \(\log N\) is positive. The unique continuous minimizer therefore satisfies
\[
N^*=\left(\frac{\alpha A}{\beta B}\right)^{1/(\alpha+\beta)}
K^{\beta/(\alpha+\beta)},\qquad D^*=K/N^* .
\]
**At the optimum, the marginal loss reductions per log unit of parameters and tokens are equal.** The two loss terms themselves need not be equal.

\begin{example}[[Worked example 11.2 (A fourfold increase).](#quadruple-compute){: .note-permalink}]
For \(\alpha=\beta\), both optimal quantities grow as \(C^{1/2}\). Increasing compute by a factor of 4 doubles \(N^*\) and \(D^*\). Increasing only \(N\) fourfold at fixed \(D\) spends the same compute but follows a different point on the assumed loss surface. Fitting with only one \(D\) cannot establish the token exponent.
\end{example}
{: #quadruple-compute data-result-number="11.2"}

### Reading the first-order condition in units of loss {#marginal-return}

Write \(u=\log N\). Along \(ND=K\), increasing \(u\) by \(\Delta u\) increases \(\log N\) and decreases \(\log D\) by the same amount. The first-order loss change is

\[
\Delta L\ \simeq\big[-\alpha A N^{-\alpha}+\beta B D^{-\beta}\big]\Delta u.
\]

If \(\alpha A N^{-\alpha}>\beta B D^{-\beta}\), a small positive \(\Delta u\) gives \(\Delta L<0\) to first order. Spending more of the same budget on parameters then helps locally. Differentiating once more gives \(\alpha^2 A N^{-\alpha}+\beta^2 B D^{-\beta}>0\). As \(u\) ranges from \(-\infty\) to \(+\infty\), the derivative goes from negative to positive, which justifies the unique interior optimum in the continuous approximation.

For numerical units let \(K=64\), \(A=4\), \(B=1\), \(\alpha=\beta=1\), and omit the common floor. Then \(f(N)=4/N+N/64\). At \((N,D)=(8,8)\) the excess loss is \(0.625\). Solving \(4/N=D^{-1}\) with \(ND=64\) gives \((16,4)\) and excess loss \(0.5\). At \((32,2)\) it rises to \(0.625\). Equal exponents imply equal *growth rates* with budget, whereas the constants can make the optimal absolute allocation quite asymmetric.

### How several devices implement one update {#how-several-devices-implement-one-update}

With data parallelism, \(J\) devices process different samples with the same weights. For equally many targets per device, the global gradient is \(J^{-1}\sum_j g_j\). Tensor parallelism instead partitions one matrix multiplication across devices, e.g. \(X[W_1|W_2]=[XW_1|XW_2]\). Both can shorten training time, but neither changes \(N\) or \(D\) by itself. Higher throughput is an engineering result, measured at a specified batch size, precision, and hardware configuration.

### How much precision does a compute-optimal recommendation deserve? {#flat-optimum}

Suppose the fitted model-size and data terms have the same exponent \(\alpha>0\). At the interior optimum on a fixed-compute curve they have equal size, say \(u\) each. Increase parameter count by a factor \(r\) and divide token count by the same factor. Compute stays fixed. The ratio of the new *reducible* loss to its minimum is
\[
\frac{u r^{-\alpha}+u r^\alpha}{2u}=\cosh(\alpha\log r).
\]
Equivalently, the first derivative in \(\log r\) vanishes at zero, leaving a quadratic local cost. For \(\alpha=1/3\) and \(r=2\) the ratio is about \(1.027\). Doubling the proposed model size increases this fitted component by only \(2.7\%\). The irreducible term \(L_\infty\) must be added back when predicting total validation loss.

This gives a way to read a fitted optimum in a report. Plot held-out residuals against the predicted loss difference between nearby allocations. If run-to-run variation is comparable to that difference, the measurements may support a range of allocations. The arithmetic here assumes the separable fitted law and the dense compute approximation.

### Exercises {#exercises}

<ol class="note-exercises" markdown="1">

<li id="exercise-unequal-exponents" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-unequal-exponents">Exercise 11.1.</a></strong> Take \(\alpha=0.3,\beta=0.2\). If the budget grows from \(C\) to \(32C\), what are the model- and data-growth factors along the optimum?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

The exponents of \(K\) must sum to one.

</details>

<details markdown="1">
<summary>Solution</summary>

Hold \(A,B,\alpha,\beta\) and the FLOP convention fixed. Then the constants cancel in ratios and

\[
\frac{N^*(32K)}{N^*(K)}=32^{\beta/(\alpha+\beta)}=(2^5)^{0.2/0.5}=4.
\]

Because \(D^*=K/N^*\), the corresponding data factor is \(32/4=8\), also \(32^{0.3/0.5}\). Multiplying 4 by 8 recovers the 32-fold budget increase. Here the parameter-dependent excess loss falls more steeply in its own resource, and along the fitted optimum the token count grows faster with budget.

</details>

</li>

<li id="exercise-fixed-data" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-fixed-data">Exercise 11.2.</a></strong> In the numerical \(K=64\) example, impose a maximum of two distinct training tokens in the chosen units, and assume the fitted law applies to distinct tokens seen once. Using the entire budget, where is the best feasible point?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

On the iso-compute curve \(D\le2\) restricts \(N\) to a half-line. Inspect the sign of \(f'(N)\) there.

</details>

<details markdown="1">
<summary>Solution</summary>

At full budget \(D=64/N\), so \(D\le2\) requires \(N\ge32\). The unconstrained minimum was \(N=16\) and \(f'(N)=-4/N^2+1/64>0\) for \(N>16\). The best feasible point is the boundary \((32,2)\) with loss above the floor \(4/32+1/2=0.625\). Counting repeated tokens as if they provided new data would change the meaning of \(D\) and would need a newly justified law.

</details>

</li>

<li id="exercise-compute-time" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-compute-time">Exercise 11.3.</a></strong> Two training runs spend the same modeled \(6ND\) FLOPs. A sustains \(100\) trillion FLOPs per second for the relevant arithmetic, B sustains \(80\), and other time is negligible. How do their elapsed times compare? What would change if B spent one fifth of its total time waiting for communication on top of that arithmetic?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

At compute rate \(r\) the arithmetic time is \(C/r\). In the second scenario this is the fraction \(0.8\) of B's total elapsed time.

</details>

<details markdown="1">
<summary>Solution</summary>

For common work \(C\), \(t_A=C/(100\cdot10^{12})\) and \(t_{B,\mathrm{arith}}=C/(80\cdot10^{12})\), giving ratio \(1.25\). Under the added waiting assumption, \(0.8t_B=t_{B,\mathrm{arith}}\), so \(t_B/t_A=1.25/0.8=1.5625\). Equal modeled FLOPs alone establish neither equality of time nor equality of validation loss.

</details>

</li>

<li id="exercise-scaling-uncertainty" markdown="1">

<strong class="note-exercise-label"><a class="note-permalink" href="#exercise-scaling-uncertainty">Exercise 11.4.</a></strong> At the fitted optimum each reducible term is \(0.15\) nat and \(L_\infty=1.2\). Use \(\alpha=1/3\). What difference in *total* loss should a paired validation comparison resolve between the optimum and double its parameter count at the same compute?

<details class="note-hint" markdown="1">
<summary>Hint</summary>

Multiply the reducible-loss ratio by the original sum of the two terms. The constant floor cancels in the difference.

</details>

<details markdown="1">
<summary>Solution</summary>

At the optimum the predicted total is \(1.2+0.3=1.5\). At \(r=2\) it is \(1.2+0.15(2^{1/3}+2^{-1/3})\simeq1.5080\). The gap is about \(0.0080\) nat per token. Comparing that number with variation across training runs and held-out documents is more informative than rounding two large parameter counts.

</details>

</li>

</ol>

<p class="tf-onward">Sparse expert layers change which weights a token actually uses, so the dense budget calculation needs another count. <a href="../mixture-of-experts/">Sparse routing and mixture-of-experts models →</a></p>

{::nomarkdown}
<section class="note-sources" aria-labelledby="sources-and-further-reading">
<h3 id="sources-and-further-reading">Sources and further reading</h3>
<ol>
<li id="source-scale"><a href="https://arxiv.org/abs/2203.15556">Hoffmann et al. (2022), “Training compute-optimal large language models,” §3</a></li>
<li id="source-stanford"><a href="https://cs336.stanford.edu/">Stanford CS336, Language Modeling from Scratch, assignments on training, systems and evaluation</a></li>
</ol>
</section>
{:/nomarkdown}

{% endcapture %}
{% include note-markdown.html %}
