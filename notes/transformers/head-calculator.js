const massSlider = document.getElementById("attention-mass");
const massLabel = document.getElementById("attention-mass-value");
const result = document.getElementById("attention-result");

const outputDot = document.getElementById("attention-output-dot");

function updateAttention() {
    const mass = Number(massSlider.value);
    const total = 2 + mass + 1;
    const weights = [2 / total, mass / total, 1 / total];
    const coordinates = [weights[0] + 2 * weights[2], 2 * weights[1] + weights[2]];
    const format = values => values.map(v => v.toFixed(3)).join(", ");
    // The figure maps value coordinates (x, y) to (80 + 139x, 310 - 139y).
    outputDot.setAttribute("cx", String(80 + 139 * coordinates[0]));
    outputDot.setAttribute("cy", String(310 - 139 * coordinates[1]));
    massLabel.value = String(mass);
    result.textContent = "Attention weights (" + format(weights) + "). Output (" + format(coordinates) + ").";
}

massSlider.addEventListener("input", updateAttention);
updateAttention();
