---
layout: note-detail
breadcrumb_child_label_en: "5. Sylow theory"
breadcrumb_child_label_fr: "5. Théorie de Sylow"
breadcrumb_child_label_zh: "5. 西罗理论"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/group-actions-and-orbit-stabilizer/"
note_next_url: "/notes/abstract-algebra/rings-ideals-and-quotient-rings/"
note_kind: chapter
note_chapter: 5
---
{% capture lesson %}

**Learning goal.** Apply both Sylow restrictions.
{: .note-learning-goal}

Sylow theory is the main tool for extracting subgroup information from the prime factorization of a finite group order. It turns divisibility into existence, conjugacy, and counting constraints.

### p-groups and Sylow subgroups

\begin{definition}\label{definition-p-groups-and-sylow-subgroups}
A finite group is a \(p\)-group if its order is a power of a prime \(p\). If \(|G|=p^am\) with \(p\nmid m\), a Sylow \(p\)-subgroup is a subgroup of order \(p^a\).
\end{definition}

\begin{lemma}\label{lemma-p-groups-and-sylow-subgroups}
If \(G\) is a finite \(p\)-group, then \(Z(G)\ne\{e\}\). Consequently every group of order \(p^2\) is abelian.
\end{lemma}

\begin{proof}\label{proof-1}
The nontrivial center follows from the class equation. If \(|G|=p^2\), then \(|Z(G)|\) is \(p\) or \(p^2\). If it were \(p\), then \(G/Z(G)\) would be cyclic, which forces \(G\) abelian, contradicting \(|Z(G)|=p\).
\end{proof}

### The Sylow theorems

\begin{theorem}\label{theorem-the-sylow-theorems}
Let \(|G|=p^am\) with \(p\nmid m\). Then: Sylow \(p\)-subgroups exist; any two are conjugate; the number \(n_p\) of Sylow \(p\)-subgroups satisfies
\[
n_p\equiv1\pmod p,
\qquad
n_p\mid m.
\]
\end{theorem}

\begin{proof}\label{proof-of-theorem-the-sylow-theorems}
Let \(G\) act by left translation on its subsets of size \(p^a\). Their number is congruent to \(m\) modulo \(p\), by taking the coefficient of \(t^{p^a}\) in \((1+t)^{p^am}\equiv(1+t^{p^a})^m\). Some orbit has size prime to \(p\). Its stabilizer has order divisible by \(p^a\) and acts freely on the stabilized subset, so its order also divides \(p^a\). This gives a Sylow group \(P\).

Any \(p\)-subgroup acting on the \(m\) cosets of \(P\) has a fixed coset because nontrivial orbit sizes are multiples of \(p\). It is therefore contained in a conjugate of \(P\), proving conjugacy for Sylow groups. Their number is \([G:N_G(P)]\), dividing \(m\) since \(P\subset N_G(P)\). Under conjugation by \(P\) a fixed Sylow group \(Q\) is normalized by \(P\). Then \(PQ\) is a \(p\)-subgroup, so maximality forces \(P=Q\). Counting fixed points modulo \(p\) gives one.
\end{proof}

\begin{remark}\label{remark-the-sylow-theorems}
The congruence and divisibility conditions are often more useful than the existence statement: they frequently force \(n_p=1\), which means the Sylow subgroup is normal.
\end{remark}

### Normal Sylow subgroups

\begin{proposition}\label{proposition-normal-sylow-subgroups}
A Sylow \(p\)-subgroup \(P\) is normal in \(G\) iff it is the unique Sylow \(p\)-subgroup.
\end{proposition}

\begin{proof}\label{proof-2}
If \(P\trianglelefteq G\), every conjugate \(gPg^{-1}\) equals \(P\), and Sylow conjugacy says all Sylow \(p\)-subgroups are conjugates of \(P\). Conversely, uniqueness makes \(gPg^{-1}=P\) for every \(g\).
\end{proof}

\begin{example}\label{example-normal-sylow-subgroups}
A group of order \(15=3\cdot5\) has \(n_5\equiv1\pmod5\) and \(n_5\mid3\), so \(n_5=1\). It also has \(n_3\equiv1\pmod3\) and \(n_3\mid5\), so \(n_3=1\) or \(10\); the divisibility condition rules out \(10\), hence \(n_3=1\). Both Sylow subgroups are normal.
\end{example}

### Groups of order pq

\begin{theorem}\label{theorem-groups-of-order-pq}
Let \(p<q\) be primes. If \(p\nmid(q-1)\), then every group of order \(pq\) is cyclic. If \(p\mid(q-1)\), there may also be a nonabelian semidirect product.
\end{theorem}

\begin{proof}\label{proof-of-theorem-groups-of-order-pq}
The number of Sylow \(q\)-groups divides \(p\) and is one modulo \(q\), hence equals one. The number of Sylow \(p\)-groups divides \(q\) and is one modulo \(p\). If \(p\) does not divide \(q-1\), both subgroups are normal. Their commutators lie in their trivial intersection and their product has size \(pq\), so the product of generators has order \(pq\). If \(p\) divides \(q-1\), the cyclic automorphism group of \(C_q\) has order \(q-1\) and contains an element of order \(p\). Its nontrivial action gives a nonabelian semidirect product.
\end{proof}

\begin{example}\label{example-groups-of-order-pq}
Groups of order \(21\) need not be cyclic because \(3\mid(7-1)\). A nontrivial homomorphism \(C_3\to\operatorname{Aut}(C_7)\cong C_6\) produces a nonabelian semidirect product \(C_7\rtimes C_3\).
\end{example}

### Non-simplicity tests

\begin{proposition}\label{proposition-non-simplicity-tests}
If the Sylow counting conditions force \(n_p=1\) for some prime divisor \(p\) of \(|G|\), then \(G\) is not simple unless the Sylow subgroup is trivial or all of \(G\).
\end{proposition}

\begin{proof}\label{proof-of-proposition-non-simplicity-tests}
Every conjugate of a Sylow subgroup has the same order, so uniqueness forces each conjugate to be that subgroup itself. A proper nonidentity such subgroup is normal, which contradicts simplicity.
\end{proof}

\begin{calculation}\label{calculation-non-simplicity-tests}
If \(|G|=45=3^2\cdot5\), then \(n_5\equiv1\pmod5\) and \(n_5\mid9\). Hence \(n_5=1\), so the subgroup of order \(5\) is normal and \(G\) is not simple.
\end{calculation}

### How to use the theorem without overusing it

\begin{remark}\label{remark-how-to-use-the-theorem-without-overusing-it}
Sylow theory gives subgroup counts but not automatically the whole group structure. Once normal Sylow subgroups are known, one still needs to decide how the subgroups combine, usually through direct or semidirect products.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For order 15, the number of Sylow 5-subgroups divides three and is one modulo five. Only one works, hence normality.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repeat for order 20.

\begin{hint}
List divisors of four.
\end{hint}

\begin{solution}
Among 1, 2 and 4 only 1 is one modulo five. The unique subgroup of order five is normal.
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 1–4 on subgroups, quotient maps and actions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
