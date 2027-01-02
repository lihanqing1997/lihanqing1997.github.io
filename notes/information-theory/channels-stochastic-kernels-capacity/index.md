---
layout: note-detail
breadcrumb_child_label_en: "17. Channels as stochastic kernels and capacity"
breadcrumb_child_label_fr: "17. Canaux comme noyaux stochastiques et capacité"
breadcrumb_child_label_zh: "17. 作为随机核的信道与容量"
note_back_url: "/notes/information-theory/"
note_prev_url: "/notes/information-theory/kolmogorov-complexity-algorithmic-information/"
note_next_url: "/notes/information-theory/channel-coding-achievability/"
note_kind: chapter
note_chapter: 17
---
{% capture lesson %}

**Learning goal.** Compute capacity of an erasure channel.
{: .note-learning-goal}

A channel is a Markov kernel. Its capacity is a variational quantity: the largest mutual information induced by an input distribution.

### Discrete memoryless channel

\begin{definition}\label{definition-discrete-memoryless-channel}
A discrete memoryless channel is a stochastic matrix \(W(y\mid x)\). For input law \(P_X\), it induces \(P_XW\) on outputs and mutual information
\[
I(P_X,W)=\sum_{x,y}P_X(x)W(y\mid x)\log\frac{W(y\mid x)}{(P_XW)(y)}.
\]
\end{definition}

### Capacity

\begin{definition}\label{definition-capacity}
The channel capacity is
\[
C=\max_{P_X} I(P_X,W).
\]
The maximum exists for finite alphabets because the simplex is compact and \(I(P_X,W)\) is continuous.
\end{definition}

### Concavity in the input law

\begin{proposition}\label{proposition-concavity-in-the-input-law}
For fixed \(W\), the map \(P_X\mapsto I(P_X,W)\) is concave. For fixed \(P_X\), mutual information is convex in the channel law.
\end{proposition}

<span id="proof-by-entropy-form"></span>

\begin{proof}
Write \(I(X;Y)=H(Y)-H(Y\mid X)\). As \(P_X\) varies, \(H(Y)\) is concave in \(P_X\), while \(H(Y\mid X)=\sum_xP_X(x)H(W(\cdot\mid x))\) is linear. This proves concavity.

For the second assertion both \(P_X W\) as a joint law and \(P_X\otimes(P_XW)_Y\) as a product law depend linearly on the channel at fixed input. Apply joint convexity of divergence to these two mixtures.
\end{proof}

<!-- rigorous-expansion-2026 -->

### Discrete memoryless channels

\begin{definition}\label{definition-discrete-memoryless-channels}
A channel is a stochastic kernel
\(W(y\mid x)\) from input alphabet \(\mathcal X\) to output alphabet
\(\mathcal Y\). A discrete memoryless channel acts on blocks by
\[
W^n(y^n\mid x^n)=\prod_{i=1}^nW(y_i\mid x_i).
\]
\end{definition}

\begin{definition}\label{definition-discrete-memoryless-channels-2}
Its capacity is
\[
C=\max_{P_X}I(X;Y),
\]
where \(P_{XY}=P_XW\).
\end{definition}

### Mixing input distributions for a fixed channel {#concavity-in-the-input-law-1}

\begin{theorem}\label{theorem-concavity-in-the-input-law}
For fixed channel \(W\),
\(I(P_X,W)\) is concave in \(P_X\).
\end{theorem}

\begin{proof}
\[
I(X;Y)=H(P_XW)-\sum_xP_X(x)H\{W(\cdot\mid x)\}.
\]
The first term is entropy of a linear image of \(P_X\), hence concave; the second is linear. On a finite simplex, continuity ensures a maximizer exists.
\end{proof}

### Binary symmetric channel

\begin{theorem}\label{theorem-binary-symmetric-channel}
The binary symmetric channel
\(Y=X\oplus Z\), \(Z\sim\operatorname{Bernoulli}(\varepsilon)\), has capacity
\[
C=\log2-h_2(\varepsilon)
\]
nats per use, achieved by uniform input.
\end{theorem}

\begin{proof}
\(H(Y\mid X)=h_2(\varepsilon)\), independent of input. Thus
\[
I(X;Y)=H(Y)-h_2(\varepsilon)\le\log2-h_2(\varepsilon).
\]
Uniform \(X\) makes \(Y\) uniform and attains equality.
\end{proof}

### Binary erasure channel

\begin{theorem}\label{theorem-binary-erasure-channel}
A binary erasure channel with erasure probability \(\delta\) has capacity
\[
C=(1-\delta)\log2.
\]
\end{theorem}

\begin{proof}
Let \(E\) indicate erasure. Since \(E\) is independent of \(X\),
\[
I(X;Y,E)=I(X;E)+I(X;Y\mid E)
=(1-\delta)H(X).
\]
The erasure indicator is determined by \(Y\), so this equals \(I(X;Y)\). Maximize at uniform \(X\).
\end{proof}

### Weakly symmetric channels

\begin{theorem}\label{theorem-weakly-symmetric-channels}
If every row of the channel matrix is a permutation of every other row and all column sums agree, then uniform input achieves capacity
\[
C=\log|\mathcal Y|-H(W(\cdot\mid x)),
\]
where row entropy is independent of \(x\).
\end{theorem}

\begin{proof}
Conditional output entropy is the common row entropy for every input law. Uniform input and equal column sums make output uniform, maximizing \(H(Y)\). No other input can exceed \(\log|\mathcal Y|\).
\end{proof}

### Information-radius characterization

\begin{theorem}\label{theorem-information-radius-characterization}
\[
C=\min_{Q_Y}\max_xD\{W(\cdot\mid x)\|Q_Y\}.
\]
\end{theorem}

\begin{proof}
Apply the [finite-channel radius proof](/notes/information-theory/variational-formulas-information/#theorem-variational-characterization-of-channel-capacity) to these rows. The input simplex is compact and the entropy expression continuous. An optimizing input induces a center bounding every row divergence by \(C\), while the row average for that input equals \(C+D(P_Y^*\|Q_Y)\) at any candidate center. Therefore the infimum is attained and has value \(C\).
\end{proof}

### KKT conditions for capacity

\begin{theorem}\label{theorem-kkt-conditions-for-capacity}
An input law \(P_X^*\) with induced output \(P_Y^*\) is capacity-achieving if and only if
\[
D(W_x\|P_Y^*)\le C
\quad\text{for every }x,
\]
with equality for every \(x\) in the support of \(P_X^*\).
\end{theorem}

\begin{proof}
At an optimum the directional derivative toward row \(x\) equals \(D(W_x\|P_Y^*)-C\) by the entropy differentiation in Chapter 6. All reachable output coordinates are positive there. Hence each divergence is at most \(C\). Their \(P_X^*\)-average equals \(C\), forcing equality on every positive-weight row. Conversely equality on those rows makes the mutual information exactly \(C\), so the input is optimal.
\end{proof}

### Cost-constrained capacity

\begin{definition}\label{definition-cost-constrained-capacity}
With input cost \(c(x)\) and budget \(\Gamma\),
\[
C(\Gamma)=
\max_{P_X:\mathbb Ec(X)\le\Gamma}I(X;Y).
\]
\end{definition}

\(C(\Gamma)\) is nondecreasing and concave in \(\Gamma\). A Lagrange multiplier prices cost, and active inputs satisfy a modified divergence equality
\[
D(W_x\|P_Y^*)-\lambda c(x)=\text{constant}.
\]

### Feedback and memorylessness

Perfect causal feedback does not increase capacity of a discrete memoryless channel, although it can improve reliability and simplify coding. For channels with memory, feedback capacity is expressed through directed information and can increase.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
A binary erasure channel with erasure probability 0.2 leaves the full input uncertainty on erasures and none otherwise. Thus \(I=0.8H(X)\) and capacity is 0.8 bits.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
What if the input is deterministic?

\begin{hint}
Substitute its entropy.
\end{hint}

\begin{solution}
A fixed input has entropy zero. The information is zero despite the positive channel capacity.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Cover and Thomas, *Elements of Information Theory*, 2nd ed., Chapter 7 on channel capacity and coding.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
