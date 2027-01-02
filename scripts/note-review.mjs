// Regenerate the review queue from the audit of the current Jekyll build.
import {execFileSync} from "node:child_process";
import fs from "node:fs";
const audit=JSON.parse(execFileSync(process.execPath, ["scripts/audit-note-quality.mjs"], {encoding:"utf8", maxBuffer:16*1024*1024}));
const lines=["# Notes review queue", "",
    "Regenerate after a Jekyll build with ~node scripts/note-review.mjs~. This snapshot covers "+audit.audited+" material pages. Structural checks and editorial review are reported separately. A blank review queue does not certify mathematical correctness.",
    "", "Math History has a narrative standard. All technical subjects have the same depth and sourcing requirements. Pages with no marked example may already contain one in prose. Review repeated headings in context before merging material.",
    "", "## Subject overview", "", "| Subject | Pages | Missing goals | Exercise checks | Source checks | Check examples | Check outlines | Repeated headings¹ | Outlook |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---|"];
const details=[];
for (const record of audit.records) {
    const topic=record.note, rows=audit.editorial.filter(e=>e.path.startsWith("notes/"+topic+"/"));
    const count=flag=>rows.filter(r=>r.issues.some(s=>s.startsWith(flag))).length;
    const title=fs.readFileSync("_data/note_registry.yml","utf8").split("- slug: "+topic+"\n")[1].match(/^  title: (.+)$/m)[1];
    const outlook=topic==="math-history"?"Optional":audit.editorial.some(r=>r.path===topic+"/index.html")?"Add":"Present";
    lines.push("| ["+title+"](../notes/"+topic+"/) | "+[record.pages,...["learning goal","exercise section","chapter references","review application","check scope","review repeated"].map(count),outlook].join(" | ")+" |");
    const grouped=rows.filter(r=>["learning goal","exercise section and placement","chapter references"].every(k=>r.issues.includes(k)));
    if (!rows.length) continue;
    details.push("","### "+title,"");
    if(grouped.length) details.push("Add or complete the opening goal, exercise set with hints and solutions, and chapter references on "+grouped.length+" pages. Prioritize dependencies and consolidate overlapping sections before expanding.","");
    for (const row of rows) {
        const flags=row.issues.filter(s=>!grouped.includes(row)||!["learning goal","exercise section and placement","chapter references"].includes(s));
        if (flags.length) details.push("- ["+row.path.split("/")[2]+"](../"+row.path+") — "+flags.join(", "));
    }
}
lines.push("","¹ Number of pages with at least one repeated section heading. All columns count pages, not individual defects. A zero in Math History means the technical test is optional.","","## Specific review items","","The subject-wide tasks above apply even when no individual page is listed below. The full JSON audit records each page.",...details);
fs.writeFileSync("scripts/NOTES_REVIEW.md",lines.join("\n").replaceAll("~",String.fromCharCode(96))+"\n");
