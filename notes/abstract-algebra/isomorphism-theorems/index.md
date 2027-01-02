---
layout: note-detail
breadcrumb_child_label_en: "3. Isomorphism theorems"
breadcrumb_child_label_fr: "3. Théorèmes d’isomorphisme"
breadcrumb_child_label_zh: "3. 同构定理"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/cosets-and-quotient-groups/"
note_next_url: "/notes/abstract-algebra/group-actions-and-orbit-stabilizer/"
note_kind: chapter
note_chapter: 3
---
{% capture lesson %}

**Learning goal.** Identify a quotient from a surjection.
{: .note-learning-goal}

The isomorphism theorems explain why kernels, images, quotients, and subobjects fit together so rigidly. They are the main grammar of algebraic comparison.

### The first isomorphism theorem

\begin{theorem}\label{theorem-the-first-isomorphism-theorem}
If \(\varphi:G\to H\) is a group homomorphism, then
\[
G/\ker\varphi\cong \operatorname{im}\varphi,
\qquad g\ker\varphi\mapsto \varphi(g).
\]
\end{theorem}

\begin{proof}\label{proof-1}
The proposed map is well-defined because \(g\ker\varphi=h\ker\varphi\) iff \(h^{-1}g\in\ker\varphi\), iff \(\varphi(g)=\varphi(h)\). It is a surjective homomorphism onto \(\operatorname{im}\varphi\), and its kernel is the identity coset.
\end{proof}

\begin{example}\label{example-the-first-isomorphism-theorem}
The sign map \(\operatorname{sgn}:S_n\to\{\pm1\}\) has kernel \(A_n\). Hence \(S_n/A_n\cong C_2\). This turns parity of permutations into a quotient group.
\end{example}

### The correspondence theorem

\begin{theorem}\label{theorem-the-correspondence-theorem}
Let \(N\trianglelefteq G\). Subgroups of \(G/N\) correspond bijectively to subgroups \(K\le G\) containing \(N\), by
\[
K\longmapsto K/N,
\qquad
\overline K\longmapsto \pi^{-1}(\overline K).
\]
Normal subgroups correspond to normal subgroups.
\end{theorem}

\begin{proof}\label{proof-of-theorem-the-correspondence-theorem}
For a subgroup \(K\), the inverse image of its image under the quotient map is \(KN\), equal to \(K\) if it contains \(N\). In the other direction surjectivity makes the image of each full preimage equal the original subgroup. These operations preserve inclusion. Conjugation commutes with taking the image, and every conjugating coset lifts to an element of \(G\), so normality holds on either side exactly when it holds on the other.
\end{proof}

\begin{remark}\label{remark-the-correspondence-theorem}
This theorem says quotienting does not destroy subgroup information above the kernel; it repackages it inside \(G/N\).
\end{remark}

### The second isomorphism theorem

\begin{theorem}\label{theorem-the-second-isomorphism-theorem}
If \(A\le G\) and \(N\trianglelefteq G\), then \(AN\le G\), \(A\cap N\trianglelefteq A\), and
\[
A/(A\cap N)\cong AN/N.
\]
\end{theorem}

\begin{proof}\label{proof-2}
For the quotient map \(\pi:G\to G/N\), the image \(\pi(A)\) is a subgroup. Since \(\pi(x)=\pi(a)\) exactly when \(x\in aN\), its preimage is \(AN\), a subgroup containing \(N\). The restriction to \(A\) has kernel \(A\cap N\), normal in \(A\) because kernels are normal. Its image consists precisely of the cosets of \(N\) in \(AN\). The first isomorphism theorem thus gives \(A/(A\cap N)\cong AN/N\).
\end{proof}

### The third isomorphism theorem

\begin{theorem}\label{theorem-the-third-isomorphism-theorem}
If \(N\trianglelefteq K\trianglelefteq G\), then \(K/N\trianglelefteq G/N\) and
\[
(G/N)/(K/N)\cong G/K.
\]
\end{theorem}

\begin{proof}\label{proof-3}
Define \(G/N\to G/K\) by \(gN\mapsto gK\). This is well-defined because \(N\subset K\). Its kernel is \(K/N\), and the first isomorphism theorem gives the result.
\end{proof}

### Exact sequences as compressed isomorphism data

\begin{definition}\label{definition-exact-sequences-as-compressed-isomorphism-data}
A sequence \(1\to A\xrightarrow{i}B\xrightarrow{p}C\to1\) is exact if \(i\) is injective, \(p\) is surjective, and \(\operatorname{im}i=\ker p\). Then \(C\cong B/i(A)\).
\end{definition}

\begin{example}\label{example-exact-sequences-as-compressed-isomorphism-data}
The sequence
\[
1\to A_n\to S_n\xrightarrow{\operatorname{sgn}} C_2\to1
\]
is exact. It records \(S_n/A_n\cong C_2\) and packages the kernel-image relation in one line.
\end{example}

### A warning about canonical isomorphisms

\begin{remark}\label{remark-a-warning-about-canonical-isomorphisms}
The isomorphism theorems usually produce canonical maps. This is stronger than merely saying two groups have the same size or abstract isomorphism type: the map is built from the original homomorphism or quotient map.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
Evaluation at 2 maps \(\mathbb R[x]\) onto the reals with kernel \((x-2)\). The quotient is a copy of \(\mathbb R\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Evaluate real polynomials at \(i\). Find the quotient.

\begin{hint}
Divide by \(x^2+1\).
\end{hint}

\begin{solution}
The remainder \(a+bx\) vanishes at \(i\) only if \(a=b=0\). Every complex number is a remainder value, giving quotient \(\mathbb C\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 1–4 on subgroups, quotient maps and actions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
