// A set of heads is encoded by an integer from 0 to 255. Bit h retains head h+1.
export const all = 255;
export const bits = Array.from({length:8},(_,i)=>1<<i);
export const headList = mask => bits.flatMap((bit,i)=>mask & bit ? [i+1] : []);
export const counts = Array.from({length:256},(_,mask)=>headList(mask).length);

// Return all inclusion-minimal sets hitting every acceptable mask. Distinct
// singleton hits are exactly the indispensable heads. An empty family has
// no interpretable constraints. If the empty mask qualifies, no set hits it.
function requiredGroups(accepted) {
    const minimal = [];
    for (let g=1;g<=all;++g) {
        // Every proper submask is numerically smaller and was tested first.
        if (minimal.some(m=>(g&m)===m)) continue;
        if (accepted.every(s=>(s&g)!==0)) minimal.push(g);
    }
    return minimal.filter(g=>counts[g]>1).sort((a,b)=>counts[a]-counts[b] || a-b);
}

// Threshold is in tenths of a percentage point. Compare integer counts before
// rounding. The two evaluations have different denominators.
export function evaluate(correct,n,k,threshold) {
    const order = Array.from(correct.keys()).sort((a,b) =>
        correct[b]-correct[a] || counts[a]-counts[b] || a-b);
    const affordable = order.filter(s=>counts[s]<=k);
    const accepted = affordable.filter(s=>1000*correct[s]>=threshold*n);
    const required = accepted.length ? accepted.reduce((a,b)=>a&b,all) : null;
    const groups = accepted.length ? requiredGroups(accepted) : [];
    const minimum = accepted.length ? Math.min(...accepted.map(s=>counts[s])) : null;
    return {correct,n,k,threshold,order,accepted,required,groups,minimum,best:affordable[0]};
}
