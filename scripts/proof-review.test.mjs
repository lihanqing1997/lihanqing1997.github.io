import test from "node:test";
import assert from "node:assert/strict";
import {review,levelFor} from "./proof-review.mjs";
const claim="\\begin{lemma}\nA\n\\end{lemma}\n";
const proof="\\begin{proof}\nApply Lemma 1 with x=0.\n\\end{proof}\n";
test("levels differ only in emphasis",()=>{
    assert.deepEqual(["real-analysis","empirical-processes","transformers","math-history"].map(levelFor),["I","II","III",undefined]);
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
