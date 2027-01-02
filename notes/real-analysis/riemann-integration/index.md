---
layout: note-detail
breadcrumb_child_label_en: "18. Riemann and Darboux integration"
breadcrumb_child_label_fr: "18. Intégration de Riemann et de Darboux"
breadcrumb_child_label_zh: "18. 黎曼与 Darboux 积分"
note_back_url: "/notes/real-analysis/"
note_prev_url: "/notes/real-analysis/convex-functions-and-monotone-functions/"
note_next_url: "/notes/real-analysis/riemann-stieltjes-integration/"
note_kind: chapter
note_chapter: 18
---
{% capture lesson %}

**Learning goal.** Calculate a Darboux gap.
{: .note-learning-goal}

Riemann integration measures area by refining partitions of the domain. Darboux sums expose the exact criterion for when upper and lower approximations meet.

### Upper and lower Darboux sums

The Riemann integral exists when all sufficiently fine upper and lower step approximations agree.

\begin{definition}\label{definition-upper-and-lower-darboux-sums}
For a bounded \(f:[a,b]\to\mathbb R\) and partition \(P\), define \(U(f,P)=\sum_i M_i\Delta x_i\) and \(L(f,P)=\sum_i m_i\Delta x_i\), where \(M_i=\sup_{[x_{i-1},x_i]}f\) and \(m_i=\inf_{[x_{i-1},x_i]}f\).
\end{definition}

\begin{lemma}[refinement monotonicity]\label{lemma-refinement-monotonicity}
If \(P'\) refines \(P\), then
\[
L(f,P)\le L(f,P')\le U(f,P')\le U(f,P).
\]
For any two partitions \(P,Q\), \(L(f,P)\le U(f,Q)\).
\end{lemma}

\begin{proof}
Adding one partition point splits an interval into two. Each new supremum is at most the old supremum and each new infimum at least the old infimum, proving the first chain by iteration. The common refinement \(P\cup Q\) gives
\[
L(f,P)\le L(f,P\cup Q)\le U(f,P\cup Q)\le U(f,Q).
\]
\end{proof}

\begin{theorem}\label{theorem-upper-and-lower-darboux-sums}
\(f\) is Riemann integrable if and only if for every \(\varepsilon>0\) there is a partition \(P\) with \(U(f,P)-L(f,P)\lt \varepsilon\).
\end{theorem}

\begin{proof}
Define
\[
\overline{\int_a^b}f=\inf_PU(f,P),\qquad
\underline{\int_a^b}f=\sup_PL(f,P).
\]
The lemma gives lower integral \(\le\) upper integral. If \(U(f,P)-L(f,P)<\varepsilon\), then
\[
0\le\overline{\int}f-\underline{\int}f
\le U(f,P)-L(f,P)<\varepsilon,
\]
so the two integrals agree. Conversely, if they agree at \(I\), choose \(P_1,P_2\) with \(U(f,P_1)<I+\varepsilon/2\) and \(L(f,P_2)>I-\varepsilon/2\). Their common refinement \(P=P_1\cup P_2\) satisfies \(U(f,P)-L(f,P)<\varepsilon\).
\end{proof}

\begin{theorem}[tagged-sum criterion]\label{theorem-tagged-sum-criterion}
A bounded \(f\) is Riemann integrable with integral \(I\) if and only if for every \(\varepsilon>0\) there is \(\delta>0\) such that every tagged partition \((P,\xi)\) with mesh \(\|P\|<\delta\) satisfies
\[
\left|\sum_i f(\xi_i)\Delta x_i-I\right|<\varepsilon.
\]
\end{theorem}

\begin{proof}
Let \(|f|\le M\) and choose a fixed partition with upper minus lower sum below \(\varepsilon/2\). Insert its interior breakpoints into a fine tagged partition, retaining tags on unaffected intervals. The new tagged sum lies between the fixed lower and upper sums, as does \(I\). At most \(k\) old intervals are split if there are \(k\) breakpoints. The change is bounded by \(2Mk\) times the mesh.

Make this less than \(\varepsilon/2\). Conversely take a partition of mesh below the asserted threshold. Over all choices of tags the supremum of its sums is its upper sum and the infimum is its lower sum, since finitely many interval suprema can be approached independently. Both are within \(\varepsilon\) of \(I\). Sending \(\varepsilon\) to zero gives equality of the Darboux integrals with value \(I\).
\end{proof}

### Continuous functions are integrable

Uniform continuity on a compact interval controls oscillation on small subintervals.

\begin{theorem}\label{theorem-continuous-functions-are-integrable}
Every continuous function on \([a,b]\) is Riemann integrable.
\end{theorem}

\begin{proof}
By uniform continuity, choose \(\delta\) so that \(|x-y|\lt \delta\Rightarrow |f(x)-f(y)|\lt \varepsilon/(b-a)\). For any partition with mesh below \(\delta\), the oscillation on each subinterval is below \(\varepsilon/(b-a)\), hence \(U(f,P)-L(f,P)\lt \varepsilon\).
\end{proof}

### Lebesgue criterion for Riemann integrability

Riemann integrability is exactly continuity except on a null set.

\begin{theorem}\label{theorem-lebesgue-criterion-for-riemann-integrability}
A bounded function on \([a,b]\) is Riemann integrable if and only if its set of discontinuities has Lebesgue measure zero.
\end{theorem}

\begin{proof}
Define the oscillation
\[
\omega_f(x)=\inf_{r>0}\sup\{|f(s)-f(t)|:s,t\in[a,b]\cap B(x,r)\}.
\]
Then \(f\) is continuous at \(x\) exactly when \(\omega_f(x)=0\), and \(D_m=\{\omega_f\ge1/m\}\) is closed. Thus the discontinuity set is \(D=\bigcup_mD_m\).

Suppose \(f\) is integrable. Choose \(P\) with Darboux gap \(<\varepsilon/m\). Apart from finitely many partition endpoints, every point of \(D_m\) lies in a partition interval whose oscillation is at least \(1/m\). The total length of those intervals is at most
\[
m\sum_i(M_i-m_i)\Delta x_i<m(\varepsilon/m)=\varepsilon.
\]
Small neighborhoods of the finitely many endpoints add arbitrarily little length. Hence each \(D_m\), and therefore \(D\), is null.

Conversely, suppose \(D\) is null and \(|f|\le M\). For a prescribed \(\varepsilon\), choose \(m\) so that \((b-a)/m<\varepsilon/2\). Cover compact \(D_m\) by finitely many open intervals of total length \(<\varepsilon/(8M)\). On the compact complement, every point has a neighborhood on which the oscillation is \(<1/m\); a finite subcover gives a partition fine enough that intervals not meeting the exceptional cover have oscillation \(<1/m\). Exceptional intervals contribute at most \(2M\) times total length, while the others contribute at most \((b-a)/m\). The Darboux gap is \(<\varepsilon\).
\end{proof}

\begin{example}[Dirichlet and Thomae functions]\label{example-dirichlet-and-thomae-functions}
The indicator \(\mathbf1_{\mathbb Q}\) is discontinuous everywhere, hence not Riemann integrable. Thomae's function
\[
t(x)=
\begin{cases}
1/q,&x=p/q\text{ in lowest terms},\\
0,&x\notin\mathbb Q,
\end{cases}
\]
is continuous at every irrational and discontinuous at every rational. Its discontinuity set is countable, so it is Riemann integrable with integral \(0\).
\end{example}

### Algebra and order

Integrable functions form a stable ordered vector space.

\begin{proposition}\label{proposition-algebra-and-order}
If \(f,g\) are Riemann integrable, then \(af+bg\), \(fg\), \(|f|\), \(\max(f,g)\), and \(\min(f,g)\) are Riemann integrable.
\end{proposition}

\begin{proof}
The discontinuities of these combinations are contained in the union of the discontinuity sets of \(f\) and \(g\), except for operations involving continuous maps on \(\mathbb R^2\). Since finite unions of null sets are null, the Lebesgue criterion applies.
\end{proof}

### Relation to Lebesgue integration

The Riemann integral is a special case of the Lebesgue integral.

\begin{theorem}\label{theorem-relation-to-lebesgue-integration}
If \(f\) is Riemann integrable on \([a,b]\), then \(f\) is Lebesgue integrable and the two integrals agree.
\end{theorem}

\begin{proof}
By the Lebesgue criterion, \(f\) is continuous almost everywhere and therefore Lebesgue measurable; boundedness on a finite interval makes it integrable. For each partition choose lower and upper step functions \(\ell_P\le f\le u_P\) whose integrals are \(L(f,P)\) and \(U(f,P)\). Given \(\varepsilon>0\), choose \(P\) with \(\int(u_P-\ell_P)<\varepsilon\). Then
\[
L(f,P)\le\int_a^b f\,\mathrm{d}x\le U(f,P),
\]
and both endpoints can be made arbitrarily close to the Riemann integral. Hence the two integrals agree.
\end{proof}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
For \(f(x)=x\) on \([0,1]\), \(n\) equal cells each contribute \(1/n^2\) to the gap, giving \(1/n\).
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
Repeat for \(x^2\).

\begin{hint}
Telescope the successive endpoint differences.
\end{hint}

\begin{solution}
Each oscillation is the increase in the function. The increases sum to one, and multiplying by the common width gives \(1/n\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Rudin, *Principles of Mathematical Analysis*, 3rd ed., Chapter 6 on the Riemann–Stieltjes integral and functions of bounded variation.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
