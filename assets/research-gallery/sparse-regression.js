// Gaussian regression with a point mass at zero and a N(0,1) slab.
// Index 0 holds the noise. Indices 1,...,p are independent Gaussian columns
// before column 3 is replaced by the specified correlate of column 2.
export const firstN = 20, lastN = 400, stepN = 10, maxP = 400;
const count = (lastN - firstN) / stepN + 1;

function gaussian(seed) {
    function uniform() {
        seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
        return ((t ^ (t >>> 14)) >>> 0) + 0.5;
    }
    return () => Math.sqrt(-2 * Math.log(uniform() / 4294967296)) *
                 Math.cos(2 * Math.PI * uniform() / 4294967296);
}

// Each prefix uses the same observations. Store lower triangles, extending
// them lazily when the number of predictors increases.
export function sample(seed) {
    const normal = gaussian(seed);
    const x = [], grams = Array.from({length: count}, () => []);
    function extend(p) {
        for (let i = x.length; i <= p; ++i) {
            const u = Float64Array.from({length: lastN}, normal);
            x.push(u);
            for (const g of grams) g.push(new Float64Array(i + 1));
            for (let j = 0; j <= i; ++j) {
                const v = x[j];
                let sum = 0, row = 0;
                for (let k = 0; k < count; ++k) {
                    const n = firstN + k * stepN;
                    while (row < n) {
                        sum += u[row] * v[row];
                        ++row;
                    }
                    grams[k][i][j] = sum;
                }
            }
        }
    }

    // Integrate out the active coefficients on each support of size 0, 1 or 2.
    // A model has log weight (up to a common additive constant)
    // -log choose(p,|S|) + (h' A^{-1} h - log det A)/2,
    // where A = I + X_S'X_S and h = X_S'Y. Noise variance is one.
    function fit(n, p, b, rho, full = true) {
        extend(p);
        const g = grams[(n - firstN) / stepN];
        const z = Math.sqrt(1 - rho * rho);
        const a = new Float64Array(p + 1), h = new Float64Array(p + 1);
        const cross = new Float64Array(p + 1);
        for (let i = 0; i <= p; ++i) {
            cross[i] = i === 3 ? rho*rho*g[2][2] + 2*rho*z*g[3][2] + z*z*g[3][3]
                     : i < 3 ? rho*g[2][i] + z*g[3][i] : rho*g[i][2] + z*g[i][3];
        }
        for (let i = 1; i <= p; ++i) {
            a[i] = 1 + (i === 3 ? cross[3] : g[i][i]);
            h[i] = i === 3 ? cross[1] + b*cross[2] + cross[0]
                 : g[i][1] + b*(i === 1 ? g[2][1] : g[i][2]) + g[i][0];
        }

        // Integrate squared distance to (1,b,0,...) under every conditional
        // posterior. Keep unnormalized weights on a common log-sum-exp scale.
        const truth2 = 1 + b*b;
        const single = -Math.log(p), pair = -Math.log(p*(p-1)/2);
        const weights = full ? new Float64Array(1 + p*(p+1)/2) : null;
        const components = [];
        let peak = 0, sum = 1, loss = truth2, index = 0;
        function add(logWeight, error) {
            if (full) weights[++index] = logWeight;
            if (logWeight > peak) {
                const factor = Math.exp(peak - logWeight);
                sum *= factor;
                loss *= factor;
                peak = logWeight;
            }
            const w = Math.exp(logWeight - peak);
            sum += w;
            loss += w * error;
        }
        for (let i = 1; i <= p; ++i) {
            const vi = 1 / a[i], mi = h[i] * vi;
            const ti = i === 1 ? 1 : i === 2 ? b : 0;
            add(single + (mi*h[i] - Math.log(a[i]))/2, truth2 + mi*(mi-2*ti) + vi);
            if (full && i === 2) components.push({index, mean: mi, sd: Math.sqrt(vi)});
            for (let j = 1; j < i; ++j) {
                const c = i === 3 ? cross[j] : j === 3 ? cross[i] : g[i][j];
                const det = a[i]*a[j] - c*c;
                const u = (a[j]*h[i] - c*h[j])/det, v = (a[i]*h[j] - c*h[i])/det;
                const tj = j === 1 ? 1 : j === 2 ? b : 0;
                const squaredError = truth2 + u*(u-2*ti) + v*(v-2*tj) + (a[i]+a[j])/det;
                add(pair + (u*h[i] + v*h[j] - Math.log(det))/2, squaredError);
                if (full && (i === 2 || j === 2)) {
                    components.push({index, mean: i === 2 ? u : v,
                                     sd: Math.sqrt((i === 2 ? a[j] : a[i])/det)});
                }
            }
        }
        const rms = Math.sqrt(Math.max(0, loss/sum));
        if (!full) return rms;
        const pip = new Float64Array(p + 1);
        let zero = Math.exp(-peak) / sum, support = 0;
        index = 0;
        function probability() {
            ++index;
            weights[index] = Math.exp(weights[index] - peak) / sum;
            return weights[index];
        }
        for (let i = 1; i <= p; ++i) {
            const s = probability();
            pip[i] += s;
            if (i !== 2) zero += s;
            for (let j = 1; j < i; ++j) {
                const w = probability();
                pip[i] += w;
                pip[j] += w;
                if (i !== 2 && j !== 2) zero += w;
                if (i === 2 && j === 1) support = w;
            }
        }
        for (const part of components) part.weight = weights[part.index];
        // The oracle uses the unpenalized least-squares fit on {1,2}.
        const det = g[1][1]*g[2][2] - g[2][1]**2;
        const oracle = {mean: (g[1][1]*h[2] - g[2][1]*h[1])/det,
                        sd: Math.sqrt(g[1][1]/det)};
        return {rms, pip, support, zero, components, oracle};
    }
    return fit;
}

// Normal CDF for drawing only (absolute error below 8e-8).
export function normalCDF(t) {
    if (t === 0) return 0.5;
    const x = Math.abs(t), k = 1/(1 + 0.2316419*x);
    const poly = k*(0.319381530 + k*(-0.356563782 + k*(1.781477937 +
                 k*(-1.821255978 + k*1.330274429))));
    const tail = Math.exp(-0.5*x*x) * poly / Math.sqrt(2*Math.PI);
    return t < 0 ? tail : 1 - tail;
}

export function marginalCDF(fit, x, left = false) {
    let result = x > 0 || (x === 0 && !left) ? fit.zero : 0;
    for (const c of fit.components) result += c.weight * normalCDF((x-c.mean)/c.sd);
    return Math.min(1, result);
}
