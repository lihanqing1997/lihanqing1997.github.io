---
layout: note-detail
breadcrumb_child_label_en: "4. Group actions and orbit-stabilizer"
breadcrumb_child_label_fr: "4. Actions de groupes et orbite-stabilisateur"
breadcrumb_child_label_zh: "4. 群作用与轨道-稳定子"
note_back_url: "/notes/abstract-algebra/"
note_prev_url: "/notes/abstract-algebra/isomorphism-theorems/"
note_next_url: "/notes/abstract-algebra/sylow-theory/"
note_kind: chapter
note_chapter: 4
---
{% capture lesson %}

**Learning goal.** Count an orbit without listing its elements.
{: .note-learning-goal}

A group action is a way for an abstract group to act as symmetries of a set. It is the bridge from group structure to counting, geometry, conjugacy, and representation theory.

### Actions as homomorphisms into symmetric groups

\begin{definition}\label{definition-actions-as-homomorphisms-into-symmetric-groups}
A left action of \(G\) on a set \(X\) is a map \(G\times X\to X\), \((g,x)\mapsto g\cdot x\), such that \(e\cdot x=x\) and \((gh)\cdot x=g\cdot(h\cdot x)\). Equivalently, it is a homomorphism \(G\to\operatorname{Sym}(X)\).
\end{definition}

\begin{example}\label{example-actions-as-homomorphisms-into-symmetric-groups}
\(S_n\) acts on \(\{1,\ldots,n\}\). A group \(G\) acts on itself by left multiplication, and also by conjugation \(g\cdot x=gxg^{-1}\).
\end{example}

### Orbits and stabilizers

\begin{definition}\label{definition-orbits-and-stabilizers}
The orbit and stabilizer of \(x\in X\) are
\[
Gx=\{g\cdot x:g\in G\},
\qquad
G_x=\{g\in G:g\cdot x=x\}.
\]
\end{definition}

\begin{proposition}\label{proposition-orbits-and-stabilizers}
The orbits partition \(X\), and \(G_x\le G\) for every \(x\in X\).
\end{proposition}

\begin{proof}\label{proof-1}
The relation \(x\sim y\) if \(y=g\cdot x\) is reflexive, symmetric, and transitive, so its equivalence classes are the orbits. The stabilizer subgroup test follows from \((gh^{-1})\cdot x=g\cdot(h^{-1}\cdot x)=x\) when \(g,h\) fix \(x\).
\end{proof}

### Orbit-stabilizer theorem

\begin{theorem}\label{theorem-orbit-stabilizer-theorem}
If \(G\) is finite and acts on \(X\), then for every \(x\in X\),
\[
|Gx|=[G:G_x],
\qquad
|G|=|Gx|\,|G_x|.
\]
\end{theorem}

\begin{proof}\label{proof-2}
The map \(G/G_x\to Gx\), \(gG_x\mapsto g\cdot x\), is well-defined and bijective. Well-definedness and injectivity both use exactly the condition that elements differ by something stabilizing \(x\).
\end{proof}

### Conjugation and the class equation

\begin{theorem}\label{theorem-conjugation-and-the-class-equation}
If \(G\) is finite, conjugation gives the class equation
\[
|G|=|Z(G)|+\sum_i [G:C_G(x_i)],
\]
where the sum runs over representatives of noncentral conjugacy classes and \(C_G(x_i)\) is the centralizer of \(x_i\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-conjugation-and-the-class-equation}
Conjugacy classes are disjoint orbits for the conjugation action. The stabilizer of \(x\) consists of the elements commuting with it, namely \(C_G(x)\). Orbit-stabilizer gives the stated index. A singleton orbit is precisely a central element. Summing over all orbits proves the equation.
\end{proof}

\begin{corollary}\label{corollary-conjugation-and-the-class-equation}
Every finite \(p\)-group has nontrivial center.
\end{corollary}

\begin{proof}\label{proof-3}
In a \(p\)-group, every noncentral conjugacy class has size divisible by \(p\). The class equation gives \(|Z(G)|\equiv |G|\equiv0\pmod p\), so the center has at least \(p\) elements.
\end{proof}

### Burnside counting

\begin{theorem}\label{theorem-burnside-counting}
If a finite group \(G\) acts on a finite set \(X\), then the number of orbits is
\[
|X/G|=\frac{1}{|G|}\sum_{g\in G}|X^g|,
\]
where \(X^g=\{x\in X:g\cdot x=x\}\).
\end{theorem}

\begin{proof}\label{proof-of-theorem-burnside-counting}
Count pairs \((g,x)\) with \(gx=x\). Summing by \(g\) gives the displayed numerator. Summing by \(x\) gives the sum of stabilizer sizes. In one orbit each stabilizer has size \(|G|/|O|\) by orbit-stabilizer, so that orbit contributes \(|G|\). Divide by \(|G|\).
\end{proof}

\begin{example}\label{example-burnside-counting}
The rotations of a square act on colorings of its vertices with two colors. Burnside counting averages the number of colorings fixed by rotations of angles \(0,90,180,270\) degrees, giving \((16+2+4+2)/4=6\) rotational colorings.
\end{example}

{::nomarkdown}
{% include_relative _figure1.html %}
{:/nomarkdown}

### A worked application {#worked-application}

\begin{workedexample}\label{worked-application-case}
The rotations of a cube act transitively on six faces. Four rotations fix a chosen face, giving group order 24.
\end{workedexample}

### Exercises {#exercises}

\begin{exercises}
\begin{exercise}\label{exercise-application}
How many rotations fix a chosen vertex?

\begin{hint}
Use the eight vertices.
\end{hint}

\begin{solution}
The action is transitive on vertices, so each stabilizer has order \(24/8=3\).
\end{solution}
\end{exercise}
\end{exercises}

\begin{sources}
- Dummit and Foote, *Abstract Algebra*, 3rd ed., Chapters 1–4 on subgroups, quotient maps and actions.
\end{sources}

{% endcapture %}
{% include note-markdown.html %}
