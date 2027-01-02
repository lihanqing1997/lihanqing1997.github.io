---
layout: note-detail
breadcrumb_child_label_en: "20. Exact sequences and dimension counts"
breadcrumb_child_label_fr: "20. Suites exactes et comptes de dimension"
breadcrumb_child_label_zh: "20. 正合列与维数计数"
note_back_url: "/notes/linear-algebra/"
note_prev_url: "/notes/linear-algebra/exterior-algebra-and-orientation/"
note_kind: chapter
note_chapter: 20
---
{% capture lesson %}

**Learning goal.** Determine an unknown dimension from exactness.
{: .note-learning-goal}

Exact sequences compress kernel-image bookkeeping into diagrams. They are a language for saying that one linear construction loses exactly the information that the next one receives.

### Exactness

\begin{definition}\label{definition-exactness}
A sequence of vector spaces and linear maps
\[
\cdots\to V_{i-1}\xrightarrow{T_{i-1}}V_i\xrightarrow{T_i}V_{i+1}\to\cdots
\]
is exact at \(V_i\) if \(\operatorname{im}T_{i-1}=\ker T_i\). It is exact if it is exact at every displayed middle term.
\end{definition}

\begin{example}\label{example-exactness}
For any linear map \(T:V\to W\), the sequence
\[
0\to\ker T\to V\xrightarrow{T}\operatorname{im}T\to0
\]
is exact. This is the rank-nullity theorem written as a diagram.
\end{example}

### Short exact sequences

\begin{definition}\label{definition-short-exact-sequences}
A short exact sequence is an exact sequence
\[
0\to U\xrightarrow{i}V\xrightarrow{p}W\to0.
\]
This means \(i\) is injective, \(p\) is surjective, and \(\operatorname{im}i=\ker p\).
\end{definition}

\begin{theorem}\label{theorem-short-exact-sequences}
If
\[
0\to U\to V\to W\to0
\]
is a short exact sequence of finite-dimensional vector spaces, then
\[
\dim V=\dim U+
\dim W.
\]
\end{theorem}

\begin{proof}\label{proof-1}
Identify \(U\) with its image in \(V\). The quotient map \(V\to W\) has kernel \(U\), so by the first isomorphism theorem \(V/U\cong W\). Therefore \(\dim W=\dim V-
\dim U\).
\end{proof}

### Splitting

\begin{theorem}\label{theorem-splitting}
Every short exact sequence of vector spaces splits: if
\[
0\to U\xrightarrow{i}V\xrightarrow{p}W\to0
\]
is exact, then there exists a linear map \(s:W\to V\) with \(p\circ s=I_W\), and
\[
V\cong U\oplus W.
\]
\end{theorem}

\begin{proof}\label{proof-2}
Choose a basis \((w_j)\) of \(W\). Since \(p\) is surjective, choose \(v_j\in V\) with \(p(v_j)=w_j\), and define \(s(w_j)=v_j\). Then \(p\circ s=I_W\). Every \(v\in V\) decomposes as \((v-sp(v))+sp(v)\), with the first term in \(\ker p=\operatorname{im}i\).
\end{proof}

### Commutative diagrams

\begin{proposition}\label{proposition-commutative-diagrams}
A diagram commutes when all paths with the same start and end give the same linear map. For example, saying
\[
\begin{array}{ccc}
V&\xrightarrow{T}&W\\
\downarrow &&\downarrow\\
V'&\xrightarrow{T'}&W'
\end{array}
\]
commutes means \(aT=T'b\), where \(b:V\to V'\) and \(a:W\to W'\) are the vertical maps.
\end{proposition}

\begin{proof}\label{proof-of-proposition-commutative-diagrams}
Apply both paths to an arbitrary \(v\in V\). The upper then right path gives \(a(Tv)\), while the left then lower path gives \(T'(bv)\). These coincide for every \(v\) precisely when the displayed map identity holds. It suffices to check a basis by linearity.
\end{proof}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### Dimension from long exact chains

\begin{proposition}\label{proposition-dimension-from-long-exact-chains}
If
\[
0\to V_0\to V_1\to\cdots\to V_n\to0
\]
is exact and all spaces are finite-dimensional, then the alternating sum of dimensions is zero:
\[
\sum_{i=0}^n(-1)^i\dim V_i=0.
\]
\end{proposition}

\begin{proof}\label{proof-of-proposition-dimension-from-long-exact-chains}
Let \(r_i\) be the rank of the map out of \(V_i\) and set \(r_{-1}=r_n=0\) for the boundary maps. Exactness makes the kernel at \(V_i\) have dimension \(r_{i-1}\). Rank-nullity gives \(\dim V_i=r_{i-1}+r_i\). In the alternating sum each interior rank occurs twice with opposite signs and both boundary ranks vanish.
\end{proof}

\begin{remark}\label{remark-dimension-from-long-exact-chains}
Exact sequences are not extra abstraction for its own sake. They prevent mistakes by forcing every lost dimension to appear as a kernel and every visible dimension to appear as an image.
\end{remark}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
In \(0\to U\to V\to W\to0\), dimensions 3 and 7 for \(U,V\) give \(\dim W=4\) since the kernel has dimension three.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
In \(0\to A\to B\to C\to D\to0\) let the first three dimensions be 2, 5, 7. Find the last.

\begin{hint}
Compute the middle rank.
\end{hint}

\begin{solution}
The image in \(C\) has dimension \(5-2=3\) and equals the kernel of \(C\to D\). Surjectivity gives \(\dim D=7-3=4\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., §10.5 on exact sequences.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
