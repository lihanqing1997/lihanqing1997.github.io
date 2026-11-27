import { colorNames, keyNames, createModel, makeDictionaries, predict, evaluate, makeTrainer } from "./lookup-model.js";

const trainButton = document.getElementById("train-lookup");
const select = document.getElementById("lookup-color");
const status = document.getElementById("lookup-status");
const prompt = document.getElementById("lookup-prompt");
const output = document.getElementById("lookup-output");
const dictionaries = makeDictionaries();
let model = createModel();

function showPrediction() {
    const dictionary = [0, Number(select.value), 2];
    prompt.textContent = dictionary.map((color, key) => keyNames[key] + "=" + colorNames[color]).join(", ") + ". Query: wug?";
    const { colors, other } = predict(model, dictionary, 1);
    const percent = value => (100 * value).toFixed(2) + "%";
    output.textContent = colorNames.map((name, i) => name + " " + percent(colors[i]))
        .concat("other tokens " + percent(other)).join(" · ");
}

function describe(score) {
    return score.correct + "/" + score.count + " correct, mean loss " + score.loss.toFixed(4) + " nats";
}

const initial = describe(evaluate(model, dictionaries.test));
status.textContent = "Before training: " + initial + " on held-out queries.";
trainButton.disabled = false;
select.addEventListener("change", showPrediction);
showPrediction();

trainButton.addEventListener("click", async () => {
    trainButton.disabled = true;
    try {
        model = createModel();
        const trainStep = makeTrainer(model, dictionaries.train);
        const steps = 500;
        for (let start = 0; start < steps; start += 10) {
            status.textContent = "Training: " + start + " of " + steps + " updates.";
            await new Promise(resolve => setTimeout(resolve, 0));
            for (let i = start; i < start + 10; i++) trainStep();
        }
        status.textContent = "Held-out queries before training: " + initial +
            ". After " + steps + " updates: " + describe(evaluate(model, dictionaries.test)) + ".";
        trainButton.textContent = "Repeat with the same seed";
    } catch (error) {
        status.textContent = "Training stopped. " + error.message;
    } finally {
        showPrediction();
        trainButton.disabled = false;
    }
});
