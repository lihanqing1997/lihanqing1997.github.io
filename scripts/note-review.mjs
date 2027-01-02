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
const queue=["# Technical notes review","",
    "See the [mathematical findings and corrections](NOTES_PROOF_REVIEW.md) and the [shared standard](NOTES_QUALITY_STANDARD.md). Math History is excluded. Select a subject to inspect its source ledger.","",
    "Run ~node scripts/note-review.mjs~ after building the matching revision. This report regenerates only after structural checks pass. The mathematical findings are maintained separately.","",
    "## Proof coverage","",
    "Counts after Pages refer to blocks. Claims include theorems, propositions, lemmas and corollaries. Cues overlap. Every argument still needs mathematical review.","",
    ...table(["Subject","Level","Pages","Proofs","Solutions","Claims",...Object.keys(audit.actions)])];
const structure=["","## Organization","",
    "Counts refer to pages needing a check. A prose example may already meet the objective. Repeated headings can be intentional. Outlook checks for a research or reading page at level III. Presence alone cannot establish quality.","",
    ...table(["Subject","Goals","Exercises","Sources","Examples","Repeated headings","Outlook"])];
const legend=Object.entries(audit.actions).map(([key,value])=>"- **"+key+"** — "+value);
fs.mkdirSync("scripts/reviews",{recursive:true});
for(const r of audit.records) {
    const slug=r.note;
    const title=registry.split("- slug: "+slug+"\n")[1].match(/^  title: (.+)$/m)[1];
    const p=audit.checks.filter(x=>x.path.split("/")[1]===slug);
    const link="["+title+"](reviews/"+slug+".md)";
    const outlook=r.level!=="III"?"Optional":issues.has(slug+"/index.html")?"Add or identify":"Present";
    queue.push(row([link,r.level,...counts(p)]));
    structure.push(row([link,...editorial(p),outlook]));
    const lines=["# "+title+" · Level "+r.level,"","[Review index](../NOTES_REVIEW.md) · [Close reading](../NOTES_PROOF_REVIEW.md) · Outlook — "+outlook,"",
        "Each link opens the Markdown source at the argument or claim. Read the preceding assumptions. Unmarked entries still require review. A trace flag may reflect a shared proof or a reference elsewhere.","",...legend,""];
    for(const c of p){
        const href="../../"+c.path;
        lines.push("## ["+c.path.split("/")[2]+"]("+href+") · "+c.kind,"",
            "Editorial checks — "+(issues.get(c.path)?.join(", ")||"none triggered"),"");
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
    ...structure,row(["Total",...editorial(audit.checks),""]));
fs.writeFileSync("scripts/NOTES_REVIEW.md",queue.join("\n").replaceAll("~",String.fromCharCode(96))+"\n");
