---
layout: note-detail
breadcrumb_child_label_en: "9. Do-calculus"
breadcrumb_child_label_fr: "9. Calcul do"
breadcrumb_child_label_zh: "9. do-演算"
note_back_url: "/notes/causal-inference/"
note_prev_url: "/notes/causal-inference/back-door-adjustment/"
note_next_url: "/notes/causal-inference/front-door-adjustment/"
note_kind: chapter
note_chapter: 9
---
{% capture lesson %}

**Learning goal.** Distinguish action from observation in a simple graph.
{: .note-learning-goal}

Do-calculus is a sound and complete symbolic calculus for identifying interventional distributions from a causal graph. It manipulates actions and observations by applying conditional-independence statements in surgically modified graphs.

### Graph surgery notation

\begin{definition}\label{definition-graph-surgery-notation}
\(G_{\overline X}\) deletes arrows into \(X\);
\(G_{\underline X}\) deletes arrows out of \(X\);
and \(G_{\overline X,\underline Z}\) performs both operations.
For \(Z\) and conditioning set \(W\), let
\[
Z(W)=Z\setminus\operatorname{An}(W)_{G_{\overline X}}
\]
when stating Rule 3.
\end{definition}

### Rule 1: insertion and deletion of observations

\begin{theorem}[Rule 1]\label{theorem-rule-1}
If
\[
Y\perp_d Z\mid X,W
\quad\text{in }G_{\overline X},
\]
then
\[
p(y\mid\operatorname{do}(x),z,w)
=
p(y\mid\operatorname{do}(x),w).
\]
\end{theorem}

\begin{proof}
In the postintervention model represented by \(G_{\overline X}\), the global Markov theorem gives
\(Y\perp Z\mid X,W\). Conditioning on the fixed intervention value \(x\) yields the equality.
\end{proof}

### Rule 2: action-observation exchange

\begin{theorem}[Rule 2]\label{theorem-rule-2}
If
\[
Y\perp_d Z\mid X,W
\quad\text{in }G_{\overline X,\underline Z},
\]
then
\[
p(y\mid\operatorname{do}(x),\operatorname{do}(z),w)
=
p(y\mid\operatorname{do}(x),z,w).
\]
\end{theorem}

\begin{proof}
Work with disjoint variable sets in a causal DAG with the truncated-factorization intervention semantics and well-defined conditional laws. In the experiment fixing \(X=x\), split each \(Z\) node into its natural value and a supplied value sent to its children. To study a fixed setting \(z\), send that constant to each child and keep the natural draw for the conditioning comparison.

For multiple \(Z\) nodes, route arrows between them through the supplied parent values as well. The natural draws no longer have outgoing arrows. Their joint conditional law with the other variables therefore factorizes according to the graph in the hypothesis. The global Markov property makes the law of \(Y\) at fixed \(w\) unchanged by conditioning on these natural draws being \(z\).

After marginalizing the natural draws the law is the intervention on both \(X\) and \(Z\). When these draws are conditioned to equal \(z\), each child sees exactly the input that it would have received in the ordinary experiment fixing \(X\) and observing \(Z=z\). The likelihood factors, including those for the natural draws, agree on this slice, hence the normalized conditional laws agree. For density versions use the factorization at common support points. These are the two sides of Rule 2.
\end{proof}

### Rule 3: insertion and deletion of actions

\begin{theorem}[Rule 3]\label{theorem-rule-3}
If
\[
Y\perp_d Z\mid X,W
\quad\text{in }G_{\overline X,\overline{Z(W)}},
\]
then
\[
p(y\mid\operatorname{do}(x),\operatorname{do}(z),w)
=
p(y\mid\operatorname{do}(x),w).
\]
\end{theorem}

\begin{proof}[Application of the intervention deletion theorem.]
Use the intervention deletion theorem in Pearl, *Causality*, 2nd ed., Theorem 3.4.1, Rule 3. Its graphical soundness for multiple simultaneous interventions is the imported part. Apply it within a causal DAG with disjoint sets and positive conditioning probabilities or defined conditional densities. First delete incoming arrows to \(X\) since that intervention is held fixed on both sides. In this graph split \(Z\) according to whether a directed path reaches a node of \(W\).

The nonancestors are precisely \(Z(W)\) and only their incoming edges are removed in the test graph. The stated separation is thus the theorem's deletion condition. It permits dropping the action on \(Z\) with \(w\) held fixed. If \(W\) is empty all of \(Z\) is eligible for edge removal. With a descendant in \(W\), deleting all incoming edges indiscriminately could instead erase a path induced by conditioning.
\end{proof}

### Back-door adjustment from the rules

\begin{proposition}\label{proposition-back-door-adjustment-from-the-rules}
If \(Z\) satisfies the
back-door criterion,
\[
p(y\mid\operatorname{do}(x))
=\sum_zp(y\mid x,z)p(z).
\]
\end{proposition}

\begin{proof}
Expand
\[
p(y\mid\operatorname{do}(x))
=\sum_zp(y\mid\operatorname{do}(x),z)
p(z\mid\operatorname{do}(x)).
\]
Rule 2 exchanges action \(x\) for observation \(x\) in the first factor because \(Z\) blocks back-door paths. Rule 3 removes the action from the second factor because \(Z\) has no descendants of \(X\). This gives \(p(y\mid x,z)p(z)\).
\end{proof}

### Front-door identification as a derivation

\begin{theorem}\label{theorem-front-door-identification-as-a-derivation}
Under the front-door graphical criterion for mediator \(M\),
\[
p(y\mid\operatorname{do}(x))
=
\sum_m p(m\mid x)
\sum_{x'}p(y\mid m,x')p(x').
\]
\end{theorem}

\begin{proof}
Factor the interventional law over the mediator:
\[
p_x(y)=\sum_m p_x(y\mid m)p_x(m).
\]
No open back-door path from \(X\) to \(M\) implies \(p_x(m)=p(m\mid x)\) by Rule 2. For the first factor, fixing \(X\) cuts its incoming arrows. The front-door condition that \(X\) blocks all mediator–outcome back-door paths therefore permits exchanging the observation of \(M\) for an action by Rule 2, giving \(p_{x,m}(y)\). All directed paths from \(X\) to \(Y\) go through \(M\). Once \(M\) is fixed, removing incoming arrows to \(X\) leaves no active path from \(X\) to \(Y\) without conditioning, so Rule 3 gives \(p_{x,m}(y)=p_m(y)\).

Expand \(p_m(y)=\sum_{x'}p_m(y\mid x')p_m(x')\). A mediator downstream of \(X\) cannot affect \(X\) by intervention, giving \(p_m(x')=p(x')\). Adjustment for \(X\) blocks the back-door paths from \(M\) to \(Y\), so Rule 2 gives \(p_m(y\mid x')=p(y\mid m,x')\). Substitute both identities in the first sum. These conditionals require observational support for the combinations being averaged.
\end{proof}

### Identification and the ID algorithm

In semi-Markovian models with latent confounding represented by bidirected edges, the ID algorithm recursively decomposes interventional queries into districts, applies ancestral restriction, and detects hedge structures. It returns an observed-data functional exactly when the query is identifiable.

\begin{definition}\label{definition-identification-and-the-id-algorithm}
A hedge for
\(P_x(y)\) is a pair of nested confounded forests satisfying specific root and intervention conditions. Its presence witnesses two causal models with the same observational law but different target intervention laws.
\end{definition}

### Completeness

\begin{theorem}\label{theorem-completeness}
For causal effects in semi-Markovian graphical models, if a query is identifiable from the observational distribution, then it can be derived by do-calculus together with ordinary probability manipulations.
\end{theorem}

\begin{proof}[Application of the completeness theorem.]
This uses the completeness result of Shpitser and Pearl, [Identification of Joint Interventional Distributions](https://aaai.org/Papers/AAAI/2006/AAAI06-191.pdf), Theorem 7. The external ingredient is that the recursive ID construction either succeeds by transformations expressible in the rules or supplies a hedge witnessing nonidentification.

Here the input law is observational, the graph is semi-Markovian and the target is an unconditional interventional distribution \(P_x(y)\) for disjoint observed sets. Under identifiability the second outcome is impossible, since its two models have the same observational law and different targets. The successful derivation therefore exists. Conditional, selection and transport queries require their own reductions.
\end{proof}

### Conditional effects and selection bias

Identifying \(p(y\mid\operatorname{do}(x),z)\) is not equivalent to identifying the joint \(p(y,z\mid\operatorname{do}(x))\) and dividing if \(z\) is post-treatment or affected by selection. The IDC algorithm first uses Rule 2 to move eligible conditioned variables into interventions and then invokes ID. Similar extensions handle transportability by adding selection nodes.

### What do-calculus does not provide

The calculus answers whether and how a population interventional distribution is a functional of observed distributions. It does not choose a finite-sample estimator, guarantee positivity, control nuisance estimation, or validate the graph. Identification is the first layer; estimation and sensitivity are separate layers.

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In the unconfounded chain \(X\to M\to Y\), intervening on \(M=m\) removes its incoming edge. The outcome distribution is \(p(y\mid m)\) since no back-door path remains.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Does \(X\) still affect \(Y\) when \(M\) is fixed by intervention?

\begin{hint}
Inspect the remaining arrows.
\end{hint}

\begin{solution}
The only directed path from \(X\) to \(Y\) passed through the removed edge. The postintervention outcome law has no dependence on \(X\) in this graph.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Pearl, *Causality*, 2nd ed., Chapter 3 on intervention, graphical criteria and identification.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
