// Regenerate the index and source ledgers. Leave mathematical findings intact.
import {execFileSync} from "node:child_process";
import fs from "node:fs";
const audit=JSON.parse(execFileSync(process.execPath, ["scripts/audit-note-quality.mjs"], {encoding:"utf8",maxBuffer:64*1024*1024}));
const registry=fs.readFileSync("_data/note_registry.yml","utf8");
const issues=new Map(audit.editorial.map(x=>[x.path,x.issues]));
const table=(cols)=>["| "+cols.join(" | ")+" |","|"+cols.map(()=>"---").join("|")+"|"];
const row=cols=>"| "+cols.join(" | ")+" |";
const args=p=>p.flatMap(page=>page.arguments);
const size=(a,f)=>a.filter(f).length;
const counts=p=>{
    const a=args(p);
    return [p.length,...["proof","solution"].map(k=>size(a,x=>x.kind===k)),
        size(a,x=>["theorem","proposition","corollary","lemma"].includes(x.kind)),
        ...Object.keys(audit.actions).map(f=>size(a,x=>x.flags.includes(f)))];
};
const editorial=p=>["learning goal","exercise section","chapter references","review application","review repeated"].map(f=>
    size(p,c=>issues.get(c.path)?.some(s=>s.startsWith(f))));
const teaching=p=>p.filter(c=>c.lesson?.teaching);
const countIssue=(p,key)=>size(p,c=>c.lesson?.issues.includes(key));
const layout=p=>[size(p,c=>c.lesson),...["section numbering","collapsible contents","quick links"].map(k=>countIssue(p,k)),
    teaching(p).length,countIssue(p,"review worked example"),teaching(p).reduce((n,c)=>n+c.exercises,0)];
const layoutRows=["","## Presentation and practice","",
    "First three checks count pages needing review among non-lab pages. Numbering includes substantive subsections. Contents must be collapsed and cover main sections in order. Quick links must lead to the subject and applicable closing sections. Teaching includes chapters, topics and appendices. Worked counts teaching pages without a labeled worked example. Inspect calculations and prose before adding material. Problems counts individual exercises on teaching pages.","",
    ...table(["Subject","Non-lab","Numbering","Contents","Quick links","Teaching","Worked","Problems"])];
const practice=["","## Exercise distribution","",
    "Teaching pages only. Compare the counts with 3–6 for I and 5–10 for II. Counts outside a range prompt a check of difficulty and coverage. They do not determine compliance.","",
    ...table(["Subject","Typical range","None","Below range, nonzero","Within","Above"])];
const prompts=["assumption analysis","limitations","research connection"];
const researchRows=["","## Standard II reading priorities","",
    "Counts show teaching pages where a text search found no cue for the indicated topic. Even a positive match can be incidental. Review assumptions, sharpness, method, reusable lemmas and actual papers directly. The outlook column in Organization checks for a final reading or research page. An ordinary chapter may already contain much of that material.","",
    ...table(["Subject","Teaching",...prompts,"Outlook"])];
const queue=["# Technical notes review","",
    "Internal standards only. Standard I covers "+audit.records.filter(r=>r.level==="I").length+" background subjects. Standard II covers "+audit.records.filter(r=>r.level==="II").length+" research subjects. Both require complete proofs. Public categories are unchanged.","",
    "Start with the [current mathematical audit](NOTES_AUDIT.md). Review the [organization](#organization), [presentation](#presentation-and-practice) and [research checks](#standard-ii-reading-priorities).","",
    "See the [mathematical findings and corrections](NOTES_PROOF_REVIEW.md) and the [shared standard](NOTES_QUALITY_STANDARD.md). Math History is excluded. Select a subject to inspect its source ledger.","",
    "Run ~node scripts/note-review.mjs~ after building the matching revision. This report regenerates only after structural checks pass. The mathematical findings are maintained separately.","",
    "## Proof coverage","",
    "Counts after Pages refer to blocks. Claims include theorems, propositions, lemmas and corollaries. Cues overlap. Every argument still needs mathematical review.","",
    ...table(["Subject","Standard","Pages","Proofs","Solutions","Claims",...Object.keys(audit.actions)])];
const structure=["","## Organization","",
    "Counts refer to pages needing a check. A prose example may already meet the objective. Repeated headings can be intentional. Outlook checks for a research or reading page under Standard II. Presence alone cannot establish quality.","",
    ...table(["Subject","Goals","Exercises","Sources","Examples","Repeated headings","Outlook"])];
const legend=Object.entries(audit.actions).map(([key,value])=>"- **"+key+"** — "+value);
fs.mkdirSync("scripts/reviews",{recursive:true});
for(const r of audit.records) {
    const slug=r.note;
    const title=registry.split("- slug: "+slug+"\n")[1].match(/^  title: (.+)$/m)[1];
    const p=audit.checks.filter(x=>x.path.split("/")[1]===slug);
    const link="["+title+"](reviews/"+slug+".md)";
    const outlook=r.level!=="II"?"Optional":issues.has(slug+"/index.html")?"Identify or complete":"Present";
    queue.push(row([link,r.level,...counts(p)]));
    const [lo,hi]=r.level==="II"?[5,10]:[3,6], lessons=teaching(p);
    practice.push(row([link,lo+"–"+hi,size(lessons,c=>!c.exercises),size(lessons,c=>c.exercises>0 && c.exercises<lo),
        size(lessons,c=>c.exercises>=lo && c.exercises<=hi),size(lessons,c=>c.exercises>hi)]));
    layoutRows.push(row([link,...layout(p)]));
    if(r.level==="II") researchRows.push(row([link,teaching(p).length,...prompts.map(k=>size(p,c=>c.lesson?.research.includes(k))),outlook]));
    structure.push(row([link,...editorial(p),outlook]));
    const lines=["# "+title+" · Standard "+r.level,"","[Review index](../NOTES_REVIEW.md) · [Revision record](../NOTES_AUDIT.md#revision-record) · [Original close reading](../NOTES_AUDIT.md#"+slug+") · Outlook — "+outlook,"",
        "Each link opens the Markdown source at the argument or claim. Read the preceding assumptions. Unmarked entries still require review. A trace flag may reflect a shared proof or a reference elsewhere.","",...legend,""];
    lines.push("Check motivation, prerequisites, proof strategy, all assumptions and implications, counterexamples, applications and exercise solutions. "+
        (r.level==="II"?"Trace core arguments to papers, test limitations and verify the subject outlook. Typical practice range 5–10.":"Preserve useful advanced arguments. Typical practice range 3–6.")+" Counts are guidance only.","");
    for(const c of p){
        const href="../../"+c.path;
        lines.push("## ["+c.path.split("/")[2]+"]("+href+") · "+c.kind,"",
            "Editorial checks — "+(issues.get(c.path)?.join(", ")||"none triggered"),"");
        if(c.lesson) {
            const w=c.lesson.wrong[0];
            lines.push("Main sections "+c.lesson.sections+" · Labeled worked examples "+c.lesson.worked+" · Exercises "+c.exercises+
                (w?" · First numbering check at "+(w.id||"unnamed heading")+" (expected "+w.expected+")":"")+".","");
        }
        if(!c.arguments.length) lines.push("No indexed argument or formal claim. Inspect prose, calculations and examples directly.","");
        else for(const x of c.arguments) {
            const labels=x.flags.map(f=>f+(x.evidence[f]?" (“"+x.evidence[f]+"”)":""));
            lines.push("- ["+x.kind+" L"+x.line+"]("+href+"#L"+x.line+")"+(labels.length?" — "+labels.join(", "):""));
        }
        lines.push("");
    }
    fs.writeFileSync("scripts/reviews/"+slug+".md",lines.join("\n").trimEnd()+"\n");
}
queue.push(row(["Total","",...counts(audit.checks)]),"","## How to use the cues","",...legend,"",
    "A claim is paired heuristically with the first proof before a new section, exercise or another claim. An outline retains its flag even where a full companion exists. External tags or titles trigger a source check. Compact means fewer than 160 source characters after removing labels and delimiters. Shortcut and exchange use selected phrases. Scope indicates a custom proof title. Prose detects selected labels and argument phrases in examples and remarks. Untagged reasoning, mathematical validity, citation accuracy and the quality of a research connection require direct reading.",
    ...structure,row(["Total",...editorial(audit.checks),""]),...layoutRows,row(["Total",...layout(audit.checks)]),...practice,...researchRows);
fs.writeFileSync("scripts/NOTES_REVIEW.md",queue.join("\n").replaceAll("~",String.fromCharCode(96))+"\n");
