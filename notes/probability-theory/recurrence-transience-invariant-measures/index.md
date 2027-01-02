---
layout: note-detail
breadcrumb_child_label_en: "33. Recurrence, transience, and invariant measures"
breadcrumb_child_label_fr: "33. Récurrence, transience et mesures invariantes"
breadcrumb_child_label_zh: "33. 常返、暂留与不变测度"
note_back_url: "/notes/probability-theory/"
note_prev_url: "/notes/probability-theory/markov-processes-semigroups/"
note_next_url: "/notes/probability-theory/ergodic-theorems/"
note_kind: chapter
note_chapter: 33
---
{% capture lesson %}

**Learning goal.** Normalize cycle counts to find stationary masses and distinguish recurrence from convergence of transition probabilities.
{: .note-learning-goal}

Recurrence classifies whether a chain repeatedly returns to a state; positive recurrence asks whether the mean return time is finite; invariant probabilities describe equilibrium. For irreducible countable chains these ideas fit exactly: an invariant probability exists precisely in the positive recurrent case, and its mass at a state is the reciprocal mean return time.

### Communication classes and periods

\begin{definition}\label{definition-communication-classes-and-periods}
For a countable-state Markov chain with transition matrix \(P\), write
\(i\to j\) if \(P^n(i,j)>0\) for some \(n\ge0\), and
\(i\leftrightarrow j\) if both \(i\to j\) and \(j\to i\). Communication is an equivalence relation. The chain is irreducible if all states communicate.
\end{definition}

\begin{definition}\label{definition-communication-classes-and-periods-2}
The period of a state is
\[
d(i)=\gcd\{n\ge1:P^n(i,i)>0\}.
\]
Communicating states have the same period. An irreducible chain is aperiodic if this common period is one.
\end{definition}

\begin{proof}[Proof of class invariance.]
If
\(i\to j\) in \(r\) steps and \(j\to i\) in \(s\) steps, every return to \(i\) in \(n\) steps produces a return to \(j\) in \(s+n+r\) steps. Comparing differences of such return times in both directions shows the two gcds coincide.
\end{proof}

### Returns and Green functions

\begin{definition}\label{definition-returns-and-green-functions}
Let
\[
T_j=\inf\{n\ge0:X_n=j\},\qquad
T_i^+=\inf\{n\ge1:X_n=i\}.
\]
State \(i\) is recurrent if
\(P_i(T_i^+<\infty)=1\), and transient otherwise. A recurrent state is positive recurrent if
\(\mathbb E_iT_i^+<\infty\), and null recurrent if this expectation is infinite.
\end{definition}

\begin{theorem}[Green-function criterion]\label{theorem-green-function-criterion}
For any state \(i\),
\[
i\text{ is recurrent}
\quad\Longleftrightarrow\quad
G(i,i):=\sum_{n=0}^{\infty}P^n(i,i)=\infty.
\]
If \(f_i=P_i(T_i^+<\infty)<1\), then
\[
G(i,i)=\frac1{1-f_i}.
\]
\end{theorem}

\begin{proof}
Let
\(N_i=\sum_{n\ge0}1_{\{X_n=i\}}\) be the total number of visits when
\(X_0=i\). Tonelli gives
\[
\mathbb E_iN_i=\sum_{n\ge0}P^n(i,i)=G(i,i).
\]
By the strong Markov property at each return, after every visit the probability of another return is \(f_i\), independently of the pre-return history in the renewal sense. Hence
\[
P_i(N_i\ge k)=f_i^{k-1},
\qquad k\ge1,
\]
and
\[
\mathbb E_iN_i=\sum_{k\ge1}f_i^{k-1}.
\]
This equals \(1/(1-f_i)\) if \(f_i<1\) and diverges if \(f_i=1\).
\end{proof}

\begin{proposition}\label{proposition-returns-and-green-functions}
Recurrence and transience are class properties: if \(i\leftrightarrow j\), then \(i\) is recurrent if and only if \(j\) is recurrent.
\end{proposition}

\begin{proof}
Choose \(r,s\) with
\(P^r(i,j)>0\) and \(P^s(j,i)>0\). Chapman-Kolmogorov gives
\[
P^{r+n+s}(i,i)\ge P^r(i,j)P^n(j,j)P^s(j,i).
\]
Summing over \(n\) shows that \(G(j,j)=\infty\) implies
\(G(i,i)=\infty\). Reverse \(i,j\) for the converse.
\end{proof}

### Invariant and reversible measures

\begin{definition}\label{definition-invariant-and-reversible-measures}
A measure \(\pi\) is invariant for a kernel \(P\) if
\[
\pi P(A)=\int P(x,A)\pi(\mathrm{d} x)=\pi(A).
\]
On a countable space this is
\[
\pi_j=\sum_i\pi_iP(i,j).
\]
It is reversible if the detailed-balance identities hold:
\[
\pi_iP(i,j)=\pi_jP(j,i)\qquad\text{for all }i,j.
\]
\end{definition}

\begin{proposition}\label{proposition-invariant-and-reversible-measures}
Detailed balance implies invariance. Under the stationary law \(\pi\), reversibility means
\[
(X_0,\ldots,X_n)\stackrel d=(X_n,\ldots,X_0).
\]
\end{proposition}

\begin{proof}
Summing detailed balance over \(i\) gives
\[
\sum_i\pi_iP(i,j)=\pi_j\sum_iP(j,i)=\pi_j.
\]
For path reversal,
\[
\pi_{i_0}P(i_0,i_1)\cdots P(i_{n-1},i_n)
\]
can be reversed one factor at a time using detailed balance, producing
\(\pi_{i_n}P(i_n,i_{n-1})\cdots P(i_1,i_0)\).
\end{proof}

### Positive recurrence and stationary probabilities

\begin{theorem}\label{theorem-positive-recurrence-and-stationary-probabilities}
An irreducible countable-state chain admits an invariant probability \(\pi\) if and only if it is positive recurrent. In that case \(\pi\) is unique and
\[
\pi_i=\frac1{\mathbb E_iT_i^+}.
\]
\end{theorem}

\begin{proof}
Fix \(i\) and write \(\tau=T_i^+\). First assume a stationary probability \(\pi\). Every \(\pi_i>0\) since some state has positive mass and a positive-probability path to \(i\). Under stationarity the events that time \(k\) is the last visit to \(i\) are disjoint and each has probability \(\pi_i P_i(\tau=\infty)\). Their sum is finite, forcing recurrence. By irreducibility any \(j\) hits \(i\) almost surely: otherwise following a simple path from \(i\) to \(j\) and then avoiding \(i\) would contradict recurrence.

Decompose \(P_\pi(X_n=j)\) by the last visit to \(i\) at or before \(n\). A visit at time \(n-k\) with no later return contributes \(\pi_iP_i(X_k=j,\tau>k)\) by the Markov property. The probability of no visit tends to zero by the hitting argument. Hence
\[
\pi_j=\pi_i\sum_{k\ge0}P_i(X_k=j,\tau>k)=\pi_i\nu_j.
\]
Summing in \(j\) by Tonelli gives \(1=\pi_i E_i\tau\). This proves positive recurrence and determines every coordinate uniquely.

Conversely if \(E_i\tau<\infty\), the cycle counts \(\nu_j\) above sum to this mean. Conditioning at \(k\) on \(\{k<\tau\}\) gives \((\nu P)_j=E_i\sum_{k=1}^\tau1_{\{X_k=j\}}\). The omitted initial and added final states both equal \(i\), so this equals \(\nu_j\). Normalize by \(E_i\tau\) to obtain the invariant probability.
\end{proof}

\begin{example}[birth-death chain]\label{example-birth-death-chain}
On
\(\mathbb N_0\), suppose \(P(i,i+1)=p_i\),
\(P(i,i-1)=q_i\) for \(i\ge1\), with a reflecting rule at zero. Detailed balance recursively requires
\[
\pi_{i+1}=\pi_i\frac{p_i}{q_{i+1}},
\]
hence
\[
\pi_i\propto
\prod_{k=0}^{i-1}\frac{p_k}{q_{k+1}}.
\]
A stationary probability exists exactly when this sequence is summable.
\end{example}

### Convergence to equilibrium

\begin{theorem}[finite-state ergodic convergence]\label{theorem-finite-state-ergodic-convergence}
If a finite-state chain is irreducible and aperiodic, then it has a unique invariant probability \(\pi\) and
\[
P^n(i,j)\to\pi_j
\]
for every \(i,j\). Equivalently,
\(\|P^n(i,\cdot)-\pi\|_{\mathrm{TV}}\to0\).
\end{theorem}

\begin{proof}
A finite collection of return lengths at a fixed state has gcd one because the successive gcd values stabilize. Their nonnegative sums include all sufficiently large integers: modulo the first length the generated residues form a subgroup (finite multiples give inverses), hence all residues by gcd one. Choose one nonnegative sum per residue and add copies of the first length. Concatenating with fixed paths into and out of the state shows \(P^m(i,j)>0\) simultaneously for all pairs for sufficiently large \(m\), by finiteness.

A stationary law exists since the averages \(n^{-1}\sum_{k<n}\delta_i P^k\) have a convergent subsequence in the finite simplex and multiplication by \(P\) changes only the endpoints divided by \(n\). Put \(a_j=\min_iP^m(i,j)\), \(\epsilon=\sum_j a_j>0\). If \(\epsilon=1\) all rows coincide. Otherwise subtract the common vector \(a\) and divide by \(1-\epsilon\) to get a stochastic matrix. Such matrices contract total variation by the triangle inequality on the sum of absolute coordinates. The common vector cancels between probability laws, so every \(m\) steps contract distance to stationarity by \(1-\epsilon\). Remaining steps cannot increase distance. This proves convergence and uniqueness.
\end{proof}

\begin{remark}\label{remark-convergence-to-equilibrium}
A null recurrent chain returns almost surely but has no finite invariant mass. The simple symmetric walk on \(\mathbb Z\) is the standard example: counting measure is invariant, but cannot be normalized to a probability.
\end{remark}

\begin{workedexample}[Alternating states]\label{application-33}
The deterministic two-state flip returns in exactly two steps. Its invariant masses are both \(1/2\), but starting from state one its probability there alternates between one and zero. Periodicity blocks ordinary convergence.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{practice-33}
Replace the flip by staying with probability \(1/4\) and flipping otherwise. How fast does the first-state probability converge?

\begin{hint}
Subtract one half in the scalar recursion.
\end{hint}

\begin{solution}
The update is \(p_{n+1}=p_n/4+3(1-p_n)/4\). Hence \(p_{n+1}-1/2=-(p_n-1/2)/2\). Iteration gives an alternating error of magnitude \(2^{-n}|p_0-1/2|\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Durrett, *Probability: Theory and Examples*, 5th ed., Chapter 5.
- Norris, Markov Chains, §§1.5–1.8, for return times and invariant measures.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
