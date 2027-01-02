import test from "node:test";
import assert from "node:assert/strict";
import {review,levelFor,levels,inspectLesson} from "./proof-review.mjs";
const claim="\\begin{lemma}\nA\n\\end{lemma}\n";
const proof="\\begin{proof}\nApply Lemma 1 with x=0.\n\\end{proof}\n";
test("levels differ only in emphasis",()=>{
    assert.equal(levels.I.length,21);
    assert.deepEqual([...levels.II].sort(),["bayesian-statistics","statistical-inference","survival-analysis"]);
    assert.equal(new Set(Object.values(levels).flat()).size,24);
    assert.deepEqual(["real-analysis","empirical-processes","transformers","math-history"].map(levelFor),["I","I","I",undefined]);
});
test("compact proofs have a review cue without a missing proof verdict",()=>{
    const [a,b]=review(claim+proof);
    assert.deepEqual(a.flags,[]);
    assert.deepEqual(b.flags,["compact"]);
    assert.equal(b.line,4);
});
test("prevent pairing across sections or intervening results",()=>{
    assert.deepEqual(review(claim+"### New\n"+claim+claim+proof).slice(0,3).map(x=>x.flags),[["trace"],["trace"],[]]);
});
test("outlines and companion proofs stay individually visible",()=>{
    const rows=review(claim+proof.replace("{proof}","{proof}[Proof outline of necessity.]")+proof);
    assert.ok(rows[1].flags.includes("outline"));
    assert.ok(!rows[2].flags.includes("outline"));
});
test("external declarations and empty arguments",()=>{
    const rows=review(claim+'{: data-result-status="external"}\n\\begin{proof}\n\\end{proof}');
    assert.deepEqual(rows[0].flags,["external"]);
    assert.ok(rows[1].flags.includes("empty"));
});
test("solutions, prose and fenced examples",()=>{
    const rows=review("~~~\n"+claim+"~~~\nProof. In prose\n\\begin{exercise}\n\\begin{solution}\nClearly apply Fubini.\n\\end{solution}\n\\end{exercise}");
    assert.deepEqual(rows.map(x=>x.kind),["argument","solution"]);
    assert.ok(rows[1].flags.includes("shortcut") && rows[1].flags.includes("exchange"));
});
const lesson='<nav><a href="/notes/real-analysis/">Contents</a><a href="#exercises">Exercises</a><a href="#sources-and-further-reading">Sources</a></nav>'+
    '<details><summary>Sections</summary><ol><li><a href="#a">Area</a></li></ol></details>'+
    '<h3 id="a">3.1 Area</h3><h4 id="b">3.1.1 Unit square</h4><span class="statement-title"><a>Worked example 3.1.</a></span><h3 id="exercises">Exercises</h3>';
const inspect=s=>inspectLesson(s,"3","real-analysis","chapter");
test("ordered sections with separate closing headings",()=>{
    assert.deepEqual(inspect(lesson).issues,[]);
    assert.deepEqual(inspect(lesson.replace("3.1.1","3.2.1")).wrong,[{id:"b",expected:"3.1.1"}]);
    assert.equal(inspectLesson(lesson,"3","real-analysis","labs"),null);
});
test("check targets, collapsed state and teaching examples",()=>{
    assert.deepEqual(inspect(lesson.replace("#a","#b")).issues,["collapsible contents"]);
    assert.deepEqual(inspect(lesson.replace("<details>","<details open>")).issues,["collapsible contents"]);
    assert.deepEqual(inspect(lesson.replace("#exercises","#bad")).issues,["quick links"]);
    assert.deepEqual(inspect(lesson.replace("Worked example","Example")).issues,["review worked example"]);
});
test("research prompts are restricted to research subjects and exclude code",()=>{
    assert.deepEqual(inspect(lesson).research,[]);
    assert.equal(inspectLesson(lesson+"<pre>paper failure assumptions</pre>","3","survival-analysis","chapter").research.length,3);
    assert.deepEqual(inspectLesson(lesson+"<p>Research paper about failure of assumptions.</p>","3","survival-analysis","chapter").research,[]);
});
test("topic and appendix prefixes are preserved",()=>{
    for(const id of ["T3","B","R"]) assert.deepEqual(inspectLesson(lesson.replaceAll("3.1",id+".1"),id,"real-analysis","topic").wrong,[]);
});
