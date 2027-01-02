import {levels,levelFor,inspectLesson,review,actions,maskCode} from "./proof-review.mjs";
import fs from "node:fs";
import path from "node:path";
import { auditNoteTemplate, auditNoteIndex, contents } from "./check-note-template.mjs";

const root = process.cwd();
const notesRoot = path.join(root, "notes");
const registryPath = path.join(root, "_data", "note_registry.yml");
const registrySource = fs.readFileSync(registryPath, "utf8");
const registrySlugs = [...registrySource.matchAll(/^- slug:\s*([a-z0-9-]+)\s*$/gm)]
    .map((match) => match[1]).filter(s=>s!=="math-history");
const failures = [];
for(const slug of new Set([...registrySlugs,...Object.values(levels).flat()])) {
    if(registrySlugs.filter(x=>x===slug).length!==1 || Object.values(levels).flat().filter(x=>x===slug).length!==1)
        failures.push(slug+": expected exactly one registry entry and one subject level");
}
const warnings = [];
const records = [];

function read(filePath) {
    return fs.readFileSync(filePath, "utf8");
}

function frontMatterValue(source, key) {
    const line = source.match(new RegExp(`^${key}:\\s*(.+?)\\s*$`, "m"))?.[1];
    if (!line) {
        return null;
    }
    if (
        (line.startsWith('"') && line.endsWith('"'))
        || (line.startsWith("'") && line.endsWith("'"))
    ) {
        return line.slice(1, -1);
    }
    return line;
}

function stripMarkup(source) {
    return source
        .replace(/^---[\s\S]*?---/, "")
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/&[a-z]+;/gi, " ")
        .replace(/\s+/g, " ")
        .trim();
}

const editorial = [], checks = [], kinds = {};
const detailFiles = fs.readdirSync(notesRoot, {recursive:true}).filter(p => p.split(path.sep)[0]!=="math-history" && /^[^/]+\/[^/]+\/index\.md$/.test(p.replaceAll("\\","/")));
const audited = new Set();
for (const note of registrySlugs) {
    const indexSource = read(path.join(notesRoot, note, "index.html"));
    failures.push(...auditNoteIndex(indexSource, note).map(m => note + "/index: " + m));
    const {main,extra,all} = contents(indexSource, note, "en");
    const files = detailFiles.filter(p => p.split(path.sep)[0] === note).map(p => p.split(path.sep)[1]);
    const kindOf = slug => frontMatterValue(read(path.join(notesRoot,note,slug,"index.md")), "note_kind");
    const others = all.filter(slug => !main.includes(slug) && !extra.includes(slug) && files.includes(slug));
    const slugs = [...new Set([...main,...extra,...others,...files])];
    const sequence = slugs.filter(slug => files.includes(slug) && kindOf(slug) !== "labs");
    const missing = files.filter(slug => !all.includes(slug));
    for (const slug of missing) failures.push(note + "/" + slug + ": missing from contents");
    for (const slug of all) if (!files.includes(slug)) failures.push(note + "/" + slug + ": missing source");
    const outlook=sequence.find(slug=>["research","reading"].includes(kindOf(slug)));
    if (levelFor(note)==="II" && (!outlook || outlook!==sequence.at(-1)))
        editorial.push({path:note + "/index.html",issues:["research outlook"]});
    const noteRecord = {
        note,
        level: levelFor(note), outlook:outlook||null, pages: files.length,
        characters: 0,
        proofBlocks: 0,
        exampleBlocks: 0,
        pagesWithFigures: 0,
        boilerplatePages: 0
    };

    for (let index = 0; index < slugs.length; index += 1) {
        const slug = slugs[index];
        const filePath = path.join(notesRoot, note, slug, "index.md");
        const relativePath = path.relative(root, filePath);
        if (!fs.existsSync(filePath)) {
            failures.push(`${relativePath}: linked page is missing`);
            continue;
        }

        // Statement numbering, disclosure panels and anchors exist after Liquid and Markdown.
        const md = read(filePath);
        const output = path.join(process.env.SITE_DIR || "_site", "notes", note, slug, "index.html");
        if (!fs.existsSync(output)) throw new Error("Build with Jekyll before auditing notes. Missing " + output);
        const article = read(output).match(/<article class="note-page note-body"[^>]*>([\s\S]*?)<\/article>/);
        if (!article) throw new Error("Missing note body in " + output);
        const source = md.slice(0, md.indexOf("\n---\n") + 5) + article[1].trim();
        audited.add(relativePath);
        const text = stripMarkup(source);
        const kind = frontMatterValue(source,"note_kind");
        kinds[kind]=(kinds[kind] || 0)+1;
        const position=sequence.indexOf(slug);
        const expectedPrevious = position <= 0 ? null : "/notes/"+note+"/"+sequence[position-1]+"/";
        const expectedNext = position < 0 || position+1 === sequence.length ? null : "/notes/"+note+"/"+sequence[position+1]+"/";
        const previous = frontMatterValue(source,"note_prev_url");
        const next = frontMatterValue(source,"note_next_url");
        const label = frontMatterValue(source,"breadcrumb_child_label_en");
        const chapter=main.includes(slug) ? String(main.indexOf(slug)+1) :
            kind === "topic" ? "T"+(extra.indexOf(slug)+1) : kind === "appendix" ?
            String.fromCharCode(65+extra.filter(s => files.includes(s) && kindOf(s)==="appendix").indexOf(slug)) : "R";
        const issues = new Set(), body=article[1];
        const hard = message => failures.push(relativePath+": "+message);
        if (frontMatterValue(source,"note_back_url") !== "/notes/"+note+"/") hard("wrong Back link");
        if (!text || !label || frontMatterValue(source,"layout") !== "note-detail") hard("missing chapter body, title or layout");
        if (body.includes("{::nomarkdown}") || /\\(?:begin|end)\{(?:definition|theorem|lemma|proof|exercise|hint|solution|workedexample|sources)\}/.test(body)) hard("unrendered note markup");
        if (kind === "labs") {
            if (!/class="note-learning-goal"/.test(body) || !/<pre\b/.test(body) || !/<details\b/.test(body) || !/download/.test(body)) issues.add("lab goal, runnable code, download and checks");
        } else {
            const errors = auditNoteTemplate(source,chapter);
            if (kind === "reading" && !/Self-study projects/i.test(body)) issues.add("guided reading projects");
            if (!/class="note-sources"/.test(body)) issues.add("chapter references");
            for (const message of errors) {
                if (/learning goal|sources|source section|section heading|Exercises|exercise list|stable ID|qualification status|mathematically named|research |project|proof title/.test(message)) {
                    issues.add(/learning goal/.test(message) ? "learning goal" :
                        /sources|source section/.test(message) && !/exercises/.test(message) ? "chapter references" :
                        /Exercises|exercise list|put exercises/.test(message) ? "exercise section and placement" : message);
                } else hard(message);
            }
            if (!/class="math-statement (?:example|counterexample|calculation)"/.test(body) && !["research","reading"].includes(kind))
                issues.add("review application or example in prose");
            const headings = [...body.matchAll(/<h3[^>]*>(.*?)<\/h3>/gs)].map(m=>stripMarkup(m[1]).replace(/^(?:[A-Z]?\d+|[A-Z])\.\d+\s+/,""));
            for (const h of headings) if (headings.filter(v=>v===h).length>1) issues.add("review repeated heading: "+h);
        }
        const lesson=inspectLesson(body,chapter,note,kind);
        for(const issue of lesson?.issues||[]) issues.add(issue);
        const argumentsFound=review(md);
        const visible=maskCode(md);
        for(const k of ["proof","solution","lemma","theorem","corollary","proposition"]) {
            const count=argumentsFound.filter(a=>a.kind===k).length;
            if(count!==visible.split("\\begin{"+k+"}").length-1 || count!==visible.split("\\end{"+k+"}").length-1)
                hard("unmatched or unindexed "+k);
            if(k==="proof" && count!==(body.match(/class="math-statement proof"/g)||[]).length)
                hard("source and rendered proof counts differ");
        }
        if(argumentsFound.some(a=>a.flags.includes("empty"))) hard("empty proof or solution");
        if (issues.size) editorial.push({path:relativePath, issues:[...issues]});
        checks.push({path:relativePath,kind,lesson,arguments:argumentsFound,results:(body.match(/data-result-number=/g)||[]).length,exercises:(body.match(/class="note-exercise-label"/g)||[]).length});
        if (previous !== expectedPrevious) {
            failures.push(`${relativePath}: previous page is ${previous ?? "missing"}, expected ${expectedPrevious ?? "none"}`);
        }
        if (next !== expectedNext) {
            failures.push(`${relativePath}: next page is ${next ?? "missing"}, expected ${expectedNext ?? "none"}`);
        }
        if (!["labs","reading"].includes(kind) && !label?.startsWith(chapter+". ")) {
            failures.push(`${relativePath}: breadcrumb numbering does not match position ${index + 1}`);
        }
        if (
            /records the objects, main results, proof mechanisms, and boundary cases needed for/.test(source)
            || /This page records the definitions, propositions, and proof mechanisms for/.test(source)
        ) {
            warnings.push(`${relativePath}: boilerplate introduction`);
            noteRecord.boilerplatePages += 1;
        }
        if (/<h3>(Definition|Proposition|Theorem|Proof|Remark)<\/h3>/.test(source)) {
            warnings.push(`${relativePath}: generic visible heading`);
        }

        noteRecord.characters += text.length;
        noteRecord.proofBlocks += (source.match(/class="math-statement proof"/g) || []).length;
        noteRecord.exampleBlocks += (source.match(/class="math-statement (?:example|counterexample)"/g) || []).length;
        if (/<(?:figure|svg|img)\b/.test(source)) {
            noteRecord.pagesWithFigures += 1;
        }
    }
    records.push(noteRecord);
}

const canonicalIndexes = fs.readdirSync(notesRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(notesRoot, entry.name, "index.html")))
    .map((entry) => entry.name)
    .filter((name) => name !== "math-history" && name !== "foundations-of-mathematics");
for (const note of canonicalIndexes) {
    if (!registrySlugs.includes(note)) {
        failures.push(`${note}: canonical note is absent from note_registry.yml`);
    }
}

const totals = records.reduce((total, record) => ({
    pages: total.pages + record.pages,
    characters: total.characters + record.characters,
    proofBlocks: total.proofBlocks + record.proofBlocks,
    exampleBlocks: total.exampleBlocks + record.exampleBlocks,
    pagesWithFigures: total.pagesWithFigures + record.pagesWithFigures,
    boilerplatePages: total.boilerplatePages + record.boilerplatePages
}), {
    pages: 0,
    characters: 0,
    proofBlocks: 0,
    exampleBlocks: 0,
    pagesWithFigures: 0,
    boilerplatePages: 0
});

if (audited.size !== detailFiles.length) failures.push("audit inventory differs from chapter files");
console.log(JSON.stringify({
    actions, audited:audited.size, kinds, editorial, checks,
    registryNotes: registrySlugs.length,
    totals,
    records,
    failures,
    warningCount: warnings.length,
    warnings
}, null, 2));

if (failures.length > 0 || (process.argv.includes("--strict") && (editorial.length || checks.some(c=>c.arguments.some(a=>a.flags.length))))) {
    process.exitCode = 1;
}
