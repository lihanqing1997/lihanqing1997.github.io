const trace = document.getElementById("decoder-trace");
const firstToken = trace.querySelector("#trace-first");
const secondToken = trace.querySelector("#trace-second");
const targetToken = trace.querySelector("#trace-target");
const stepButton = trace.querySelector("#trace-step");
const resetButton = trace.querySelector("#trace-reset");
const statusText = trace.querySelector("#trace-status");
let biasB = 0;

function readTrace() {
    const firstB = Number(firstToken.value === "B");
    const secondB = Number(secondToken.value === "B");
    const meanB = (firstB + secondB) / 2;
    const mean = [1 - meanB, meanB];
    const hidden = [1 - secondB + mean[0], secondB + mean[1]];
    const logits = [hidden[0] * Math.LN2, hidden[1] * Math.LN2 + biasB];
    const peak = Math.max(...logits);
    const logSum = peak + Math.log(Math.exp(logits[0] - peak) + Math.exp(logits[1] - peak));
    const probabilities = logits.map(z => Math.exp(z - logSum));
    const target = Number(targetToken.value === "B");
    return { mean, hidden, logits, probabilities, loss: logSum - logits[target], gradient: probabilities[1] - target };
}

function showTrace(message = "") {
    const state = readTrace();
    function show(id, value) {
        const format = n => n.toFixed(4);
        trace.querySelector("#trace-" + id).textContent = Array.isArray(value)
            ? "(" + value.map(format).join(", ") + ")" : format(value);
    }
    show("head", state.mean);
    show("hidden", state.hidden);
    show("bias", biasB);
    show("logits", state.logits);
    show("probs", state.probabilities);
    show("loss", state.loss);
    show("grad", state.gradient);
    statusText.textContent = message;
}

for (const select of [firstToken, secondToken, targetToken]) {
    select.addEventListener("change", () => showTrace("Prediction scored with the current bias."));
}
stepButton.addEventListener("click", () => {
    const oldBias = biasB;
    const gradient = readTrace().gradient;
    biasB -= 0.3 * gradient;
    showTrace("Bias update: " + oldBias.toFixed(4) + " − 0.3 × (" + gradient.toFixed(4) + ") = " + biasB.toFixed(4) + ".");
});
resetButton.addEventListener("click", () => {
    biasB = 0;
    showTrace("Bias reset to zero.");
});
stepButton.disabled = false;
resetButton.disabled = false;
showTrace();
