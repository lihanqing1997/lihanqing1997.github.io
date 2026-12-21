// A self-contained, synthetic position-lookup experiment. No external data.
// Fit eight two-dimensional cross-attention heads on all 5 * 32 inputs.
// Q and K have shape [head, position, coordinate], flattened in that order.
const array = n => new Float64Array(n);
const strings = Array.from({length:32},(_,m) =>
    Array.from({length:5},(_,j)=> (m>>(4-j))&1));

function init(seed) {
    // A deterministic sequence for this educational example.
    function uniform() {
        seed=(Math.imul(1664525,seed)+1013904223)>>>0;
        return (seed+.5)/4294967296;
    }
    const normal=()=>Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform());
    const draw=(n,sd)=>array(n).map(()=>sd*normal());
    return {q:draw(80,3),k:draw(80,3),w:draw(8,.5)};
}

function attention({q,k},i) {
    return Array.from({length:8},(_,h)=>{
        const offset=10*h+2*i;
        const raw=Array.from({length:5},(_,j)=>{
            const target=10*h+2*j;
            return (q[offset]*k[target]+q[offset+1]*k[target+1])/Math.SQRT2;
        });
        const peak=Math.max(...raw);
        const exp=raw.map(v=>Math.exp(v-peak));
        const sum=exp.reduce((x,y)=>x+y,0);
        return exp.map(e=>e/sum);
    });
}

function aggregate(row,x) {
    let z=0;
    for (let j=0;j<5;++j) z+=row[j]*(2*x[j]-1);
    return z;
}

// Differentiate average binary cross-entropy over the complete truth table.
function gradient(net) {
    const g={q:array(80),k:array(80),w:array(8)};
    for (let i=0;i<5;++i) {
        const a=attention(net,i);
        const da=array(40), z=array(8);
        for (const x of strings) {
            let logit=0;
            for (let h=0;h<8;++h) {
                z[h]=aggregate(a[h],x);
                logit+=net.w[h]*z[h];
            }
            const error=(1/(1+Math.exp(-logit))-x[i])/160;
            for (let h=0;h<8;++h) {
                g.w[h]+=error*z[h];
                for (let j=0;j<5;++j) da[5*h+j]+=error*net.w[h]*(2*x[j]-1);
            }
        }
        for (let h=0;h<8;++h) {
            let mean=0;
            for (let j=0;j<5;++j) mean+=a[h][j]*da[5*h+j];
            for (let j=0;j<5;++j) {
                const d=a[h][j]*(da[5*h+j]-mean)/Math.SQRT2;
                for (let c=0;c<2;++c) {
                    const u=10*h+2*i+c, v=10*h+2*j+c;
                    g.q[u]+=d*net.k[v];
                    g.k[v]+=d*net.q[u];
                }
            }
        }
    }
    return g;
}

export function train(seed=171,steps=80) {
    const net=init(seed);
    const state=Object.keys(net).map(key=>{
        const p=net[key];
        return {key,p,m:array(p.length),v:array(p.length)};
    });
    for (let t=1;t<=steps;++t) {
        const grad=gradient(net);
        const b1=1-.9**t, b2=1-.999**t;
        for (const {key,p,m,v} of state) {
            for (let j=0;j<p.length;++j) {
                const g=grad[key][j];
                m[j]=.9*m[j]+.1*g;
                v[j]=.999*v[j]+.001*g*g;
                p[j]-=.04*(m[j]/b1)/(Math.sqrt(v[j]/b2)+1e-8);
            }
        }
    }
    return net;
}

export function example(net,i,x) {
    const weights=attention(net,i);
    const contributions=weights.map((row,h)=>net.w[h]*aggregate(row,x));
    return {weights,contributions};
}

export function predict(ex,mask) {
    let logit=0;
    for (let h=0;h<8;++h) if (mask & (1<<h)) logit+=ex.contributions[h];
    const p=1/(1+Math.exp(-logit));
    return {logit,answer:Number(logit>0),probs:[1-p,p]};
}

// Both evaluations use the same fitted network. The second restricts the
// inputs to those with at least three distractors opposing the requested bit.
export function enumerate(net) {
    const full=Array(256).fill(0), conflict=Array(256).fill(0);
    let nFull=0,nConflict=0;
    for (const x of strings) {
        for (let i=0;i<5;++i) {
            const difficult=x.filter(v=>v!==x[i]).length>=3;
            const ex=example(net,i,x);
            nFull++;
            if (difficult) nConflict++;
            for (let m=0;m<256;++m) {
                if (predict(ex,m).answer===x[i]) {
                    full[m]++;
                    if (difficult) conflict[m]++;
                }
            }
        }
    }
    return {full,conflict,nFull,nConflict};
}
