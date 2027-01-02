// A source inventory and triage pass. Never infer validity from size or labels.
export const levels = {
    I: "linear-algebra abstract-algebra real-analysis complex-analysis functional-analysis general-topology differential-geometry number-theory optimization optimal-transport numerical-analysis differential-equations information-theory information-geometry".split(" "),
    II: "probability-theory empirical-processes statistical-inference statistical-decision-theory statistical-learning".split(" "),
    III: "survival-analysis bayesian-statistics causal-inference reinforcement-learning transformers".split(" ")
};
export const levelFor = slug => Object.keys(levels).find(k => levels[k].includes(slug));
export const actions = {
    outline:"Locate a complete companion argument or supply the missing steps.",
    trace:"Locate support in prose, another section or a cited result. Supply a proof if absent.",
    external:"Verify the precise source, scope and hypotheses of this imported result.",
    shortcut:"Inspect the flagged transition and fill any omitted reasoning.",
    compact:"Reproduce this short argument and check every implication, including equality cases.",
    exchange:"Verify the convergence mode and hypotheses for the interchange.",
    scope:"Compare the qualified argument with every part of the stated claim.",
    prose:"Check the argument outside a dedicated proof or solution block.",
    empty:"Supply the missing argument."
};
export function maskCode(source) {
    return source.replace(/^(?:\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^(?:\x60{3,}|~{3,})\s*$|<!--[\s\S]*?-->/gm,
        m => m.replace(/[^\n]/g," "));
}
export function review(source) {
    const clean = maskCode(source);
    const line = pos => clean.slice(0,pos).split("\n").length;
    const entries=[];
    let pending;
    const tokens=/^#{1,6}\s+.*$|\\begin\{(proof|solution|theorem|lemma|proposition|corollary|exercise|example|workedexample|calculation|remark|counterexample|definition)\}([^\n]*)|^(?:\*{0,2})(?:Proof|Derivation|Solution|Argument)(?: (?:sketch|outline))?[.:* ]|^(?:This (?:proves|establishes|completes|shows)|To prove|We (?:prove|derive|show that)|It suffices to show|The proof (?:uses|follows|is))\b/gmi;
    for (const m of clean.matchAll(tokens)) {
        const start=m.index, kind=m[1]?.toLowerCase(), header=m[2]||"";
        if (start < (entries.at(-1)?.end || 0)) continue;
        if ((!kind && m[0][0]==="#") || kind==="exercise") {pending=null;continue;}
        const claim=/^(theorem|lemma|proposition|corollary)$/.test(kind);
        const argument=kind==="proof" || kind==="solution";
        const close=kind ? "\\end{"+kind+"}" : "";
        const stop=kind ? clean.indexOf(close,start+m[0].length) : clean.indexOf("\n",start);
        const end=stop<0?clean.length:stop+close.length;
        const body=clean.slice(start,end).replace(/\\(?:begin|end|label)\{[^}]*\}/g,"").replace(/^\[[^\n]*?\]/,"").trim();
        const flags=[];
        if(claim) {
            const ext=/data-result-status="external"/.test(clean.slice(start,end+50)) || /\bexternal\b/i.test(header);
            flags.push(ext?"external":"trace");
        } else if(argument) {
            if(!body) flags.push("empty");
            if(/outline|sketch/i.test(header)) flags.push("outline");
            else if(/^\[/.test(header)) flags.push("scope");
            if(body.length<160) flags.push("compact");
            if(kind==="proof" && pending?.flags.includes("trace")) pending.flags=[];
            pending=null;
        } else if(!kind || /\b(?:we prove|proof|to prove|it suffices to show|we show that)\b/i.test(body)) {
            flags.push("prose");
            if(/proof (?:outline|sketch)/i.test(body)) flags.push("outline");
        } else continue;
        const evidence={};
        if(!claim) for(const [name,re] of Object.entries({
            shortcut:/\b(?:obvious(?:ly)?|clearly|trivial(?:ly)?|immediate(?:ly)?|similarly|omitted|routine|left to the reader|standard (?:argument|calculation|proof)|it is easy|straightforward|details are|one can show)\b/i,
            exchange:/\b(?:dominated convergence|monotone convergence|fubini|tonelli|interchang\w*|exchang\w* the order|differentiat\w* under|pass\w* to the limit)\b/i
        })) {
            const hit=body.match(re);
            if(hit){ flags.push(name); evidence[name]=hit[0]; }
        }
        const item={kind:kind||"argument",line:line(start),flags,evidence};
        Object.defineProperty(item,"end",{value:end});
        entries.push(item);
        if(claim) pending=item;
    }
    return entries;
}
