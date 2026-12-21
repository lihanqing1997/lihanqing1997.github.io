// Gaussian GARCH(1,1), sample autocorrelations and a one-constraint EL example.
// All examples are generated here. The published observations live in reported-tests.js.
export function randomStream(seed) {
    return () => {
        seed=(Math.imul(1664525,seed)+1013904223)>>>0;
        return (seed+.5)/4294967296;
    };
}

export function shocks(n,seed) {
    const next=randomStream(seed);
    return Array.from({length:n},()=>Math.sqrt(-2*Math.log(next()))*Math.cos(2*Math.PI*next()));
}

// Start at the unconditional variance and discard the initial transient.
export function garch(z,n,alpha,beta) {
    const omega=1-alpha-beta;
    if (alpha<0 || beta<0 || !(omega>0) || n>z.length) throw Error('Invalid GARCH parameters');
    const r=[],sigma=[];
    let variance=1;
    for(let i=0;i<z.length;i++) {
        const sd=Math.sqrt(variance), value=z[i]*sd;
        if (i>=z.length-n) {
            r.push(value);
            sigma.push(sd);
        }
        variance=omega+alpha*value*value+beta*variance;
    }
    return {r,sigma,fourth:(alpha+beta)**2+2*alpha**2};
}

export const square=x=>x*x;
export const mean=x=>x.reduce((total,v)=>total+v,0)/x.length;
export function acf(x,lags=1) {
    const mu=mean(x), d=x.map(v=>v-mu);
    const scale=d.reduce((s,v)=>s+v*v,0);
    return Array.from({length:lags},(_,k)=>{
        const lag=k+1;
        let sum=0;
        for (let t=lag;t<d.length;t++) sum+=d[t]*d[t-lag];
        return scale ? sum/scale : 0;
    });
}

export function describe(r) {
    const avg=mean(r);
    const sd=Math.sqrt(r.reduce((s,x)=>s+(x-avg)**2,0)/(r.length-1));
    return [avg,sd,acf(r)[0],acf(r.map(square))[0]];
}

export function pair(seed) {
    const x=garch(shocks(1096,seed),96,.21,.755).r;
    const next=randomStream(seed^0x74b1702d);
    const y=[...x];
    for (let i=y.length-1;i>0;i--) {
        const j=Math.floor(next()*(i+1));
        [y[i],y[j]]=[y[j],y[i]];
    }
    const original=Number(next()>.5);
    return {original,series:original?[y,x]:[x,y]};
}

// Six consecutive errors give five products. Both signs are always present.
// The dual score is strictly decreasing on the interval of positive denominators.
export function likelihood(last) {
    const errors=[1,1,-2,-1,1,last];
    const g=errors.slice(1).map((e,i)=>e*errors[i]);
    const score=l=>g.reduce((s,v)=>s+v/(1+l*v),0);
    let low=-1/Math.max(...g), high=-1/Math.min(...g);
    for(let j=0;j<64;j++) {
        const mid=(low+high)/2;
        if(score(mid)>0) low=mid;
        else high=mid;
    }
    const lambda=last===0 ? 0 : (low+high)/2;
    const p=g.map(v=>1/(g.length*(1+lambda*v)));
    const terms=p.map((v,i)=>v*g[i]);
    const deviance=2*g.reduce((s,v)=>s+Math.log1p(lambda*v),0);
    return {errors,g,lambda,p,terms,deviance,raw:mean(g)};
}
