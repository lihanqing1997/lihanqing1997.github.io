// Small Gaussian variable-selection experiment. Bit j of a mask indicates X_(j+1).
export const n = 60, maxP = 12, prior = 0.2;
const logOdds = Math.log(prior / (1-prior));

function random(seed) {
    return () => {
        seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
        return (((t ^ (t >>> 14)) >>> 0) + .5) / 4294967296;
    };
}

// Hold the noise and base design fixed when a slider changes.
export function design(seed, p, rho, b) {
    const u = random(seed);
    const column = () => Float64Array.from({length:n}, () =>
        Math.sqrt(-2*Math.log(u())) * Math.cos(2*Math.PI*u()));
    const noise = column();
    const x = Array.from({length:p},column);
    const y = noise.map((v,i) => v + b*x[0][i]);
    x[1] = x[1].map((z,i) => rho*x[0][i] + Math.sqrt(1-rho*rho)*z);
    return {x,y};
}

function dot(a,b) {
    let s = 0;
    for (let i=0; i<a.length; ++i) s += a[i]*b[i];
    return s;
}

// Cholesky update for A_S = I + X_S'X_S. Extending the current support adds
// one diagonal pivot to log det(A_S) and one squared term to h_S' A_S^-1 h_S.
export function logWeights({x,y}) {
    const p = x.length;
    const gram = x.map((u,i) => x.map((v,j) => dot(u,v) + Number(i===j)));
    const h = x.map(u => dot(u,y));
    const lower = x.map(() => new Float64Array(p));
    const selected = [], z = new Float64Array(p);
    const logw = new Float64Array(1 << p);
    function visit(mask, first, depth) {
        for (let j=first; j<p; ++j) {
            const row = lower[depth];
            let pivot = gram[j][j], score = h[j];
            for (let k=0; k<depth; ++k) {
                let t = gram[j][selected[k]];
                for (let l=0; l<k; ++l) t -= lower[k][l]*row[l];
                row[k] = t / lower[k][k];
                pivot -= row[k]*row[k];
                score -= row[k]*z[k];
            }
            row[depth] = Math.sqrt(pivot);
            z[depth] = score/row[depth];
            selected[depth] = j;
            const next = mask | (1 << j);
            logw[next] = logw[mask] + logOdds + .5*(z[depth]**2-Math.log(pivot));
            visit(next,j+1,depth+1);
        }
    }
    visit(0,0,0);
    return logw;
}

function normalize(logw) {
    const max = Math.max(...logw);
    const weights = logw.map(l => Math.exp(l-max));
    const sum = weights.reduce((a,b) => a+b,0);
    return weights.map(w => w/sum);
}

function product(prob, skip = -1) {
    const q = new Float64Array(1 << prob.length);
    q[0] = 1;
    for (let j=0; j<prob.length; ++j) {
        if (j === skip) continue;
        const bit = 1 << j;
        for (let s=0; s<bit; ++s) {
            q[s+bit] = q[s]*prob[j];
            q[s] *= 1-prob[j];
        }
    }
    return q;
}

// Coordinate ascent on the collapsed ELBO, either unrestricted or with
// gamma_1 fixed. Expectations are exact sums in this small example.
export function fitProduct(logw,p,fixed = null) {
    const prob = new Float64Array(p).fill(prior);
    const start = fixed === null ? 0 : 1;
    if (start) prob[0] = fixed;
    for (let sweep=0; sweep<60; ++sweep) {
        let change = 0;
        for (let j=start; j<p; ++j) {
            const others = product(prob,j), bit = 1 << j;
            let logit = 0;
            for (let s=0; s<others.length; ++s) {
                if (!(s & bit)) logit += others[s]*(logw[s+bit]-logw[s]);
            }
            const next = 1/(1+Math.exp(-logit));
            change = Math.max(change,Math.abs(prob[j]-next));
            prob[j] = next;
        }
        if (change < 1e-9) break;
    }
    const q = product(prob);
    let bound = 0;
    for (let s=0; s<q.length; ++s) {
        if (q[s] > 0) bound += q[s]*(logw[s]-Math.log(q[s]));
    }
    return {q,bound};
}

export function joint(q) {
    const pair = [0,0,0,0];
    for (let s=0; s<q.length; ++s) pair[s & 3] += q[s];
    return pair;
}

function cover(masses) {
    const order = Array.from(masses.keys()).sort((a,b) => masses[b]-masses[a] || a-b);
    let mass = 0, size = 0;
    while (size < order.length && mass < .9-1e-14) mass += masses[order[size++]];
    return {order,mass,size};
}

export function analyze(seed,p,rho,b) {
    const logw = logWeights(design(seed,p,rho,b));
    const exact = normalize(logw);
    const model = cover(exact);
    // Each cell describes counts in the pair (row) and elsewhere (column).
    const cells = new Float64Array(9);
    for (let s=0; s<exact.length; ++s) {
        const row = (s&1) + ((s>>1)&1);
        const rest = s>>2;
        const col = !rest ? 0 : (rest & (rest-1)) ? 2 : 1;
        cells[3*row+col] += exact[s];
    }
    const regions = cover(cells);
    const independent = fitProduct(logw,p).q;
    // Two products live on disjoint halves. Their ELBO-optimal mixing
    // probabilities are proportional to exp(component bound).
    const absent = fitProduct(logw,p,0), present = fitProduct(logw,p,1);
    const weights = normalize([absent.bound,present.bound]);
    const mixture = absent.q.map((q,s) => weights[0]*q + weights[1]*present.q[s]);
    return {p,logw,exact,model,cells,regions,independent,mixture};
}

// A teaching example of stratified importance sampling. Four equally sized
// strata fix (gamma_1,gamma_2). Within each stratum use a pilot to learn a
// Bernoulli proposal, then take fresh draws. Weight both stages using the
// proposal that generated each sample, including its stratum probability.
export function sampleJoint({p,logw},budget,seed) {
    const u = random(seed);
    const perStage = budget/8;
    const sums = new Float64Array(4);
    const peak = Math.max(...logw);
    for (let k=0; k<4; ++k) {
        const prob = new Float64Array(p).fill(prior);
        const hits = new Float64Array(p);
        for (let stage=0; stage<2; ++stage) {
            let total = 0;
            for (let i=0; i<perStage; ++i) {
                let mask = k, logProposal = -Math.log(4);
                for (let j=2; j<p; ++j) {
                    const on = u()<prob[j];
                    if (on) mask |= 1 << j;
                    logProposal += Math.log(on ? prob[j] : 1-prob[j]);
                }
                const w = Math.exp(logw[mask]-peak-logProposal);
                total += w;
                if (!stage) for (let j=2; j<p; ++j) if (mask & (1<<j)) hits[j] += w;
            }
            sums[k] += total;
            if (!stage && total>0) {
                for (let j=2; j<p; ++j) prob[j] = .9*hits[j]/total + .1*prior;
            }
        }
    }
    const total = sums.reduce((a,b) => a+b,0);
    return Array.from(sums,w => w/total);
}

export function distance(a,b) {
    return a.reduce((sum,v,i) => sum + Math.abs(v-b[i]),0)/2;
}
