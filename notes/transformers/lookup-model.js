// A one-block causal decoder for the dictionary exercise.
// The objective scores only the final (query) row. Earlier keys and values
// still receive gradients. Computing the other output rows would not change it.
export const keyNames = ["dax", "wug", "zep"];
export const colorNames = ["red", "green", "blue", "gold"];
const bindingCount = keyNames.length * colorNames.length;
const answerOffset = bindingCount + keyNames.length;
const vocabularySize = answerOffset + colorNames.length;
const width = 12;
const hiddenWidth = 24;

function seededRandom(seed) {
    let state = seed >>> 0;
    return () => {
        state = (Math.imul(1664525, state) + 1013904223) >>> 0;
        return state / 4294967296;
    };
}

function parameter(rows, columns, random) {
    const count = rows * columns;
    const bound = Math.sqrt(6 / (rows + columns));
    return {
        rows, columns,
        value: Float64Array.from({ length: count }, () => (2 * random() - 1) * bound),
        gradient: new Float64Array(count),
        firstMoment: new Float64Array(count),
        secondMoment: new Float64Array(count)
    };
}

function project(x, matrix) {
    const y = new Float64Array(matrix.columns);
    for (let i = 0; i < x.length; i++) {
        for (let j = 0; j < y.length; j++) {
            y[j] += x[i] * matrix.value[i * y.length + j];
        }
    }
    return y;
}

// For y = x W, accumulate x^T dy in W and return dy W^T.
function backProject(x, matrix, dy) {
    const dx = new Float64Array(x.length);
    for (let i = 0; i < x.length; i++) {
        for (let j = 0; j < dy.length; j++) {
            const index = i * dy.length + j;
            matrix.gradient[index] += x[i] * dy[j];
            dx[i] += dy[j] * matrix.value[index];
        }
    }
    return dx;
}

function addScaled(target, vector, scale = 1) {
    for (let j = 0; j < target.length; j++) target[j] += scale * vector[j];
    return target;
}

function dot(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i++) sum += a[i] * b[i];
    return sum;
}

function softmax(scores) {
    const max = Math.max(...scores);
    const mass = Float64Array.from(scores, score => Math.exp(score - max));
    const sum = mass.reduce((a, b) => a + b, 0);
    return mass.map(value => value / sum);
}

export function createModel(seed = 429) {
    const random = seededRandom(seed);
    return {
        E: parameter(vocabularySize, width, random),
        Q: parameter(width, width, random),
        K: parameter(width, width, random),
        V: parameter(width, width, random),
        O: parameter(width, width, random),
        F1: parameter(width, hiddenWidth, random),
        F2: parameter(hiddenWidth, width, random),
        U: parameter(width, vocabularySize, random)
    };
}

function forward(model, ids) {
    const inputs = ids.map(id => model.E.value.subarray(id * width, (id + 1) * width));
    const last = inputs[inputs.length - 1];
    const query = project(last, model.Q);
    const keys = inputs.map(x => project(x, model.K));
    const values = inputs.map(x => project(x, model.V));
    const weights = softmax(keys.map(k => dot(query, k) / Math.sqrt(width)));
    const context = new Float64Array(width);
    values.forEach((v, i) => addScaled(context, v, weights[i]));
    const residual = addScaled(project(context, model.O), last);
    const active = project(residual, model.F1).map(value => Math.max(0, value));
    const hidden = addScaled(project(active, model.F2), residual);
    const probabilities = softmax(project(hidden, model.U));
    return { inputs, last, query, keys, values, weights, context, residual, active, hidden, probabilities };
}

function accumulateGradient(model, ids, answer) {
    const { inputs, last, query, keys, values, weights, context, residual, active, hidden, probabilities } = forward(model, ids);
    const dz = probabilities.slice();
    dz[answer] -= 1;
    const dh = backProject(hidden, model.U, dz);
    const da = backProject(active, model.F2, dh);
    const df = da.map((value, i) => active[i] > 0 ? value : 0);
    const db = addScaled(backProject(residual, model.F1, df), dh);
    const dc = backProject(context, model.O, db);
    const dq = new Float64Array(width);
    const weightedMean = dot(dc, context);
    const inputGradients = [];
    for (let i = 0; i < inputs.length; i++) {
        // The derivative of the attention output with respect to its i-th score
        // is a_i (v_i - context), as derived in the one-head lesson.
        const ds = weights[i] * (dot(dc, values[i]) - weightedMean);
        const scaled = ds / Math.sqrt(width);
        addScaled(dq, keys[i], scaled);
        const dk = query.map(v => v * scaled);
        const dv = dc.map(v => v * weights[i]);
        inputGradients.push(addScaled(backProject(inputs[i], model.K, dk),
                                      backProject(inputs[i], model.V, dv)));
    }
    const lastGradient = inputGradients[inputGradients.length - 1];
    addScaled(lastGradient, db);
    addScaled(lastGradient, backProject(last, model.Q, dq));
    ids.forEach((id, i) => {
        const row = model.E.gradient.subarray(id * width, (id + 1) * width);
        addScaled(row, inputGradients[i]);
    });
}

function stepAdam(model, step, batchSize) {
    const beta1 = 0.9, beta2 = 0.999, rate = 0.006;
    const mCorrection = 1 - beta1 ** step;
    const vCorrection = 1 - beta2 ** step;
    for (const p of Object.values(model)) {
        for (let j = 0; j < p.value.length; j++) {
            const g = p.gradient[j] / batchSize;
            p.firstMoment[j] = beta1 * p.firstMoment[j] + (1 - beta1) * g;
            p.secondMoment[j] = beta2 * p.secondMoment[j] + (1 - beta2) * g * g;
            const m = p.firstMoment[j] / mCorrection, v = p.secondMoment[j] / vCorrection;
            p.value[j] -= rate * m / (Math.sqrt(v) + 1e-8);
            p.gradient[j] = 0;
        }
    }
}

export function makeDictionaries() {
    const train = [], test = [];
    for (let a = 0; a < 4; a++) {
        for (let b = 0; b < 4; b++) {
            for (let c = 0; c < 4; c++) {
                const subset = (a + b + c) % 4 === 0 ? test : train;
                subset.push([a, b, c]);
            }
        }
    }
    return { train, test };
}

function encode(dictionary, queryKey, order = [0, 1, 2]) {
    const ids = order.map(key => 4 * key + dictionary[key]);
    ids.push(bindingCount + queryKey);
    return ids;
}

export function predict(model, dictionary, queryKey) {
    const { probabilities } = forward(model, encode(dictionary, queryKey));
    const colors = probabilities.slice(answerOffset);
    const other = probabilities.slice(0, answerOffset).reduce((a, b) => a + b, 0);
    return { colors, other };
}

export function evaluate(model, dictionaries) {
    let correct = 0, negativeLogLikelihood = 0, count = 0;
    for (const dictionary of dictionaries) {
        for (let q = 0; q < keyNames.length; q++) {
            const { probabilities } = forward(model, encode(dictionary, q));
            const answer = answerOffset + dictionary[q];
            const winner = probabilities.indexOf(Math.max(...probabilities));
            correct += Number(winner === answer);
            negativeLogLikelihood -= Math.log(probabilities[answer]);
            count++;
        }
    }
    return { correct, count, loss: negativeLogLikelihood / count };
}

export function makeTrainer(model, dictionaries, seed = 2026) {
    const random = seededRandom(seed);
    let step = 0;
    return function trainStep(batchSize = 8) {
        for (let sample = 0; sample < batchSize; sample++) {
            const dictionary = dictionaries[Math.floor(random() * dictionaries.length)];
            const query = Math.floor(random() * keyNames.length);
            const order = [0, 1, 2];
            for (let i = order.length - 1; i > 0; i--) {
                const j = Math.floor(random() * (i + 1));
                [order[i], order[j]] = [order[j], order[i]];
            }
            accumulateGradient(model, encode(dictionary, query, order), answerOffset + dictionary[query]);
        }
        stepAdam(model, ++step, batchSize);
    };
}
