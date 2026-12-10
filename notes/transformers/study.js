// Small tables keep the numerical values visible to keyboard and screen-reader users.
function tableCell(row, value, kind = "td") {
    const cell = document.createElement(kind);
    cell.textContent = value;
    row.append(cell);
    return cell;
}

function renderMask(panel) {
    const inputs = ["B", "A", "E", "B", "C"];
    const targets = ["A", "E", "B", "C", "E"];
    const group = [1, 1, 1, 2, 2];
    const cross = panel.querySelector("[name=cross]").checked;
    const boundary = panel.querySelector("[name=boundary]").checked;
    const selected = Number(panel.querySelector("[name=row]").value) - 1;
    const body = panel.querySelector("tbody");
    body.replaceChildren();
    inputs.forEach((token, t) => {
        const row = body.insertRow();
        if (t === selected) row.className = "tf-selected";
        tableCell(row, (t + 1) + " " + token, "th").scope = "row";
        for (let j = 0; j < inputs.length; j++) {
            const allowed = j <= t && (cross || group[j] === group[t]);
            const cell = tableCell(row, allowed ? "1" : "0");
            cell.className = allowed ? "tf-visible" : "tf-blocked";
        }
        tableCell(row, t === 2 && !boundary ? "skip" : targets[t]);
    });
    const visible = inputs.filter((_, j) => j <= selected && (cross || group[j] === group[selected]));
    const graded = selected !== 2 || boundary;
    panel.querySelector("output").textContent = "Row " + (selected + 1) + " reads [" + visible.join(", ") +
        "]. " + (graded ? "It predicts " + targets[selected] + "." : "Its cross-document target is skipped.") +
        " Scored transitions in the packed sequence: " + (boundary ? 5 : 4) + ".";
}

function renderStopping(panel) {
    const p = Number(panel.querySelector("[name=success]").value);
    const f = Number(panel.querySelector("[name=false-accept]").value);
    const k = Number(panel.querySelector("[name=cap]").value);
    const reject = (1 - p) * (1 - f);
    let reach = 1, correct = 0, falseStop = 0, attempts = 0;
    const body = panel.querySelector("tbody");
    body.replaceChildren();
    for (let j = 1; j <= k; j++) {
        const row = body.insertRow();
        tableCell(row, j, "th").scope = "row";
        const good = reach * p;
        const bad = reach * (1 - p) * f;
        [reach, good, bad].forEach(v => tableCell(row, v.toFixed(4)));
        correct += good;
        falseStop += bad;
        attempts += reach;
        reach *= reject;
    }
    panel.querySelector("output").textContent = "Returned correct " + correct.toFixed(4) +
        " · returned wrong " + falseStop.toFixed(4) + " · no acceptance " + reach.toFixed(4) +
        " · expected attempts " + attempts.toFixed(3) + ".";
}

function renderCache(panel) {
    const heads = Number(panel.querySelector("[name=kv]").value);
    const tokens = Number(panel.querySelector("[name=tokens]").value);
    const bytes = 2 * 32 * tokens * heads * 128 * 2;
    const mib = bytes / (1024 * 1024);
    panel.querySelector("output").textContent = (32 / heads) + " query head" + (heads === 32 ? "" : "s") +
        " per key–value head. Cache payload " + mib.toLocaleString("en-US") + " MiB, or " +
        (mib / 1024).toFixed(3) + " GiB. Full multi-head attention at the same length uses " +
        (mib * 32 / heads).toLocaleString("en-US") + " MiB.";
}

const renderers = { mask: renderMask, stopping: renderStopping, cache: renderCache };

for (const panel of document.querySelectorAll("[data-tf-experiment]")) {
    const render = renderers[panel.dataset.tfExperiment];
    if (!render) continue;
    panel.hidden = false;
    panel.addEventListener("change", () => render(panel));
    render(panel);
}
