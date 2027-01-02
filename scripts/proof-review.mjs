// A source inventory and triage pass. Never infer validity from size or labels.
export const levels = {
    I: "linear-algebra abstract-algebra real-analysis complex-analysis functional-analysis general-topology differential-geometry number-theory optimization optimal-transport numerical-analysis differential-equations information-theory information-geometry probability-theory empirical-processes statistical-decision-theory statistical-learning causal-inference reinforcement-learning transformers".split(" "),
    II: "bayesian-statistics statistical-inference survival-analysis".split(" ")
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

// Inspect the rendered lesson. Numbering is independent of statement numbers.
export function inspectLesson(html,chapter,subject,kind) {
    if(kind==="labs") return null;
    const issues=[];
    const clean=html.replace(/<(script|style|pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi,"")
        .replace(/<section\b[^>]*class="rl-alg"[^>]*>[\s\S]*?<\/section>/g,"");
    const hs=[...clean.split(/<h3\b[^>]*id="(?:exercises|sources-and-further-reading)"/)[0]
        .matchAll(/<h([34])\b([^>]*)>(.*?)<\/h\1>/gs)];
    const ids=[],wrong=[];
    let i=0,j=0;
    for(const [,depth,attrs,title] of hs){
        const id=attrs.match(/\bid="([^"]+)"/)?.[1];
        if(depth==="3"){ids.push(id); i++;j=0;} else j++;
        const want=chapter+"."+i+(depth==="4"?"."+j:"");
        if(!i || title.replace(/<[^>]+>/g,"").trim().split(/\s+/)[0]!==want)
            wrong.push({id,expected:want});
    }
    if(!ids.length || wrong.length) issues.push("section numbering");
    const links=s=>[...s.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1]);
    const toc=clean.match(/<details\b(?![^>]*\bopen\b)[^>]*>\s*<summary>\s*Sections\s*<\/summary>([\s\S]*?)<\/details>/i);
    const targets=links(toc?.[1]||"");
    if(!ids.length || ids.some((id,n)=>!id || targets[n]!=="#"+id) || targets.length!==ids.length)
        issues.push("collapsible contents");
    const required=["/notes/"+subject+"/","#sources-and-further-reading"];
    if(kind!=="research") required.push("#exercises");
    const nav=[...clean.matchAll(/<nav\b[^>]*>([\s\S]*?)<\/nav>/g)];
    if(!nav.some(m=>required.every(h=>links(m[1]).includes(h)))) issues.push("quick links");
    const worked=(clean.match(/class="statement-title"[^>]*>(?:<a[^>]*>)?Worked example\b/gi)||[]).length;
    const teaching=["chapter","topic","appendix"].includes(kind);
    if(teaching && !worked) issues.push("review worked example");
    const research=[];
    if(levelFor(subject)==="II" && teaching){
        const text=clean.replace(/<[^>]+>/g," ").replace(/\s+/g," ");
        for(const [name,pattern] of [
            ["assumption analysis",/\b(assumptions?|conditions?|regularity|requires?|provided that)\b/i],
            ["limitations",/\b(fails?|failure|counterexample|limitations?|sharpness|cannot|breaks? down|not sufficient)\b/i],
            ["research connection",/\b(papers?|literature|research|et al\.|doi|arxiv|19\d\d|20[012]\d)\b/i]
        ]) if(!pattern.test(text)) research.push(name);
        if(research.length) issues.push("research cues absent — "+research.join(", "));
    }
    return {issues,teaching,sections:ids.length,wrong,worked,research};
}
