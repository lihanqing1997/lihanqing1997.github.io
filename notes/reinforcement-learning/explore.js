/* The data and plots are computed locally. A seed identifies an entire simulation. */
(() => {
  "use strict";
  const colors = ["#126961", "#aa4a28", "#60468b"];
  const fixed = (x,n=2) => Number(x).toFixed(n);
  const rng = seed => () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (n,fn) => Array.from({length:n},(_,i)=>fn(i));
  const text = (x,y,s,a="middle") => '<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+s+'</text>';
  const svg = (content,title,height=255) =>
    '<svg viewBox="0 0 500 '+height+'" role="img" aria-label="'+title+'">'+content+'</svg>';
  const line = (a,b,c,d,color,extra="") =>
    '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+color+'" '+extra+'/>';
  function plot(series, lo, hi, bottom, top, xTitle, yTitle, mark, guides=[]) {
    const X=x=>62+414*(x-lo)/(hi-lo), Y=y=>199-158*(y-bottom)/(top-bottom);
    const label=x=>String(+fixed(x,2));
    let g=text(58,22,yTitle,"start");
    for(const y of [...new Set([bottom, top, bottom<0 && top>0 ? 0 : (top+bottom)/2])]) {
      g+=line(62,Y(y),476,Y(y),y===0?"#8b9ea9":"#dbe4e7")+text(54,Y(y)+5,label(y),"end");
    }
    for (const x of [lo,(lo+hi)/2,hi]) g+=text(X(x),221,label(x));
    g+=text(269,247,xTitle);
    for (const x of guides) g+=line(X(x),41,X(x),199,"#82929b",'stroke-dasharray="4 4"');
    series.forEach((ys,j)=>{
      const pts=ys.map((y,i)=>fixed(X(lo+(hi-lo)*i/(ys.length-1)))+","+fixed(Y(y)));
      g+='<polyline points="'+pts.join(" ")+'" stroke="'+colors[j]+'" stroke-width="2.8" stroke-linejoin="round" fill="none" '+(j===1?'stroke-dasharray="7 4"':'')+'/>';
    });
    if(mark) g+='<circle cx="'+X(mark[0])+'" cy="'+Y(mark[1])+'" r="5.4" fill="#172e49" stroke="white" stroke-width="1.6"/>';
    return svg(g,yTitle+" by "+xTitle);
  }
  function grid([steps,gamma]) {
    const goal=4, wall=7, cols=5, cells=20;
    const neighbors=i=>[i-cols,i+cols,i-1,i+1].filter(j=>j>=0&&j<cells&&j!==wall&&
      Math.abs(j%cols-i%cols)+Math.abs(Math.floor(j/cols)-Math.floor(i/cols))===1);
    let v=Array(cells).fill(0);
    for(let k=0;k<steps;k++) v=v.map((_,i)=>i===goal||i===wall?0:Math.max(...neighbors(i).map(j=>j===goal?1:gamma*v[j])));
    const drawing=v.map((val,i)=>{
      const x=4+99*(i%cols), y=4+59*Math.floor(i/cols);
      const color=i===wall?"#c8ced0":i===goal?"#f8d79e":"rgba(21,137,119,"+(0.04+val*0.48)+")";
      return '<rect x="'+x+'" y="'+y+'" width="95" height="55" rx="3" fill="'+color+'"/>'+
        text(x+47.5,y+34,i===wall?"Wall":i===goal?"+1 goal":fixed(val,3));
    }).join("");
    return [svg(drawing,"Grid after "+steps+" sweeps. Lower left value "+fixed(v[15],3),240),
      "Lower left value "+fixed(v[15],3)+". "+v.filter(x=>x>0).length+" of 18 nonterminal cells have positive value. The goal pays on entry and has zero continuation."];
  }
  function walk([alpha,gamma,lambda,seed]){
    // An unbiased walk on 0,...,6 pays one on first hitting 6. Solve its Bellman system by iteration.
    let exact=Array(7).fill(0);
    for(let k=0;k<260;k++) exact=exact.map((v,i)=>i===0||i===6?0:
      0.5*(gamma*exact[i-1]+(i===5?1:gamma*exact[i+1])));
    const zero=()=>Array(7).fill(0), V=[zero(),zero(),zero()], rand=rng(seed);
    const rmse=v=>Math.sqrt(v.reduce((s,x,i)=>s+(x-exact[i])**2,0)/5);
    const curves=V.map(v=>[rmse(v)]);
    for(let e=0;e<100;e++){
      let s=3, trace=zero(),path=[];
      while(s>0&&s<6){
        const t=s+(rand()<0.5?-1:1), r=+(t===6);
        path.push([s,r]);
        V[0][s]+=alpha*(r+gamma*V[0][t]-V[0][s]);
        const d=r+gamma*V[2][t]-V[2][s];
        for(let j=1;j<=5;j++){
          trace[j]=gamma*lambda*trace[j]+(s===j?1:0);
          V[2][j]+=alpha*d*trace[j];
        }
        s=t;
      }
      let G=0;
      // Compute fixed episode returns first, then update every visit in chronological order.
      for(let i=path.length-1;i>=0;i--) path[i][1]=G=path[i][1]+gamma*G;
      for(const [i,g] of path) V[1][i]+=alpha*(g-V[1][i]);
      V.forEach((v,j)=>curves[j].push(rmse(v)));
    }
    const max=Math.max(0.1,Math.ceil(10*Math.max(...curves.flat()))/10);
    return [plot(curves,0,100,0,max,"Completed episodes","Root mean squared error"),
      "After 100 episodes, TD(0) "+fixed(rmse(V[0]),3)+", every-visit MC "+fixed(rmse(V[1]),3)+", TD(λ) "+fixed(rmse(V[2]),3)+". Exact start value "+fixed(exact[3],3)+". At λ = 0 the two TD curves coincide."];
  }
  function bandit([eps,runs,seed]){
    const means=[0.45,0.6], T=200, curves=[Array(T+1).fill(0),Array(T+1).fill(0)];
    for(let k=0;k<runs;k++){
      const rand=rng(seed+Math.imul(104729,k));
      const streams=means.map(p=>range(T,()=>+(rand()<p)));
      for(let j=0;j<2;j++){
        const count=[0,0],sum=[0,0];
        let regret=0;
        for(let t=0;t<T;t++){
          const u=i=>sum[i]/count[i]+(j===1?Math.sqrt(2*Math.log(t+1)/count[i]):0);
          let a=t<2?t:j===0&&rand()<eps?+(rand()<0.5):u(1)===u(0)?+(rand()<0.5):+(u(1)>u(0));
          sum[a]+=streams[a][count[a]++];
          regret+=means[1]-means[a];
          curves[j][t+1]+=regret/runs;
        }
      }
    }
    return [plot(curves,0,T,0,Math.ceil(Math.max(1,...curves.map(y=>y[T]))),"Pulls","Mean cumulative pseudo-regret"),
      "At 200 pulls, ε-greedy "+fixed(curves[0][T])+" and UCB1 "+fixed(curves[1][T])+". Each pull of the weaker arm costs 0.15 in expected reward."];
  }
  const models={
    robot:["When is charging worth it?","Adjust the success probability and discount. The point marks the expected return from charging.",[["Success p",0,1,0.01,0.8],["Discount γ",0,1,0.01,0.9]],["Recharge","Deliver now"],([p,g])=>{
      const v=-1+8*p*g;
      return [plot([range(101,i=>-1+8*g*i/100),Array(101).fill(4)],0,1,-1,7,"Success probability","Expected return",[p,v]),
        "Charge "+fixed(v)+" · deliver 4.00. "+(Math.abs(v-4)<1e-8?"The two choices tie.":v>4?"Recharge.":"Deliver now.")+(8*g>=5?" Break-even p = "+fixed(5/(8*g),3)+".":" Even certain success cannot pay for the delay.")];
    }],
    grid:["Bellman sweeps","Move north, south, east or west. Entering the goal pays one. All other moves pay zero. Start with a zero table and advance one sweep at a time.",[["Sweeps",0,10,1,3],["Discount γ",0.1,0.99,0.01,0.9]],[],grid],
    walk:["One random walk, three estimators","Start at 3. Move left or right with equal probability until reaching 0 or 6. Only arrival at 6 pays one. Compare all five nonterminal predictions with their Bellman solution on the same episodes, starting at zero.",[["Step α",0.01,0.2,0.01,0.08],["Discount γ",0.5,1,0.01,0.95],["Trace λ",0,1,0.05,0.7],["Seed",1,99,1,7]],["TD(0)","MC","TD(λ)"],walk],
    gradient:["A policy in one parameter","A binary action earns 5 or 1. Move the logit to compare expected reward with its slope.",[["Logit θ",-6,6,0.1,0]],["Expected reward","Derivative"],([x])=>{
      const p=z=>1/(1+Math.exp(-z)),v=z=>1+4*p(z),d=z=>4*p(z)*(1-p(z));
      return [plot([v,d].map(f=>range(121,i=>f(-6+i/10))),-6,6,0,5,"Logit θ","Reward and derivative",[x,v(x)],[x]),
        "Probability of action one "+fixed(p(x),3)+". Expected reward "+fixed(v(x),3)+". Gradient "+fixed(d(x),3)+"."];
    }],
    ppo:["Where does clipping stop the gradient?","Change the sign of the advantage. Follow the solid curve and inspect which side becomes flat.",[["Ratio r",0,2,0.01,1.5],["Advantage A",-5,5,0.5,3],["Clip ε",0.05,0.5,0.05,0.2]],["PPO objective","Unclipped"],([r,a,e])=>{
      const f=x=>Math.min(x*a,Math.max(1-e,Math.min(1+e,x))*a),m=2*Math.max(1,Math.abs(a));
      const flat=a>0?r>1+e:a<0?r<1-e:true;
      const kink=a!==0&&Math.abs(r-(1+Math.sign(a)*e))<1e-8;
      return [plot([range(201,i=>f(i/100)),[0,2*a]],0,2,a<0?-m:0,a<0?0:m,"Current / old probability","Surrogate contribution",[r,f(r)],[1-e,1+e]),
        "Raw "+fixed(r*a)+" · PPO "+fixed(f(r))+". "+(kink?"At the kink the one-sided slopes differ.":"Local slope "+fixed(flat?0:a)+".")];
    }],
    tokens:["What moves the odds?","Two responses compete. The gap is the reward of the first minus that of the second. The dashed line is the reference probability.",[["Reference q",0.01,0.99,0.01,0.1],["Reward gap",-4,4,0.05,2.2],["Penalty τ",0.1,3,0.05,1]],["Optimal probability","Reference"],([q,g,t])=>{
      const p=x=>1/(1+(1-q)/q*Math.exp(-x/t));
      return [plot([range(161,i=>p(-4+i/20)),[q,q]],-4,4,0,1,"Reward gap","Probability of first response",[g,p(g)]),
        "First response "+fixed(100*p(g),1)+"% · second "+fixed(100*(1-p(g)),1)+"%. Even odds require a gap of "+fixed(t*Math.log((1-q)/q),3)+"."];
    }],
    bandit:["Explore two uncertain arms","Success probabilities are 0.45 and 0.60. Pull each arm once, then use ε-greedy or UCB1. Increase the number of runs before drawing conclusions.",[["Exploration ε",0,1,0.01,0.1],["Runs",1,100,1,20],["Seed",1,99,1,9]],["ε-greedy","UCB1"],bandit]
  };
  for(const el of document.querySelectorAll(".rl-interactive[data-model]")){
    const [title,caption,params,keys,compute]=models[el.dataset.model];
    el.innerHTML="<h4>"+title+"</h4><p>"+caption+'</p><div class="rl-controls"></div><div class="rl-key">'+
      keys.map((k,i)=>'<span><i style="color:'+colors[i]+(i===1?';border-top-style:dashed':'')+'"></i>'+k+'</span>').join("")+
      '</div><div class="rl-chart"></div><output class="rl-read" aria-live="polite"></output><button type="button">Reset</button>';
    const inputs=params.map(([name,min,max,step,value],i)=>{
      const label=document.createElement("label");
      label.innerHTML=name+' <output></output><input type="range" aria-label="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">';
      el.querySelector(".rl-controls").append(label);
      return label.querySelector("input");
    });
    function paint(){
      const values=inputs.map((input,i)=>{
        const x=Number(input.value);
        input.parentNode.querySelector("output").textContent=fixed(x,params[i][3]===1?0:2);
        return x;
      });
      const [graphic,summary]=compute(values);
      el.querySelector(".rl-chart").innerHTML=graphic;
      el.querySelector(".rl-read").textContent=summary;
    }
    for(const input of inputs) input.addEventListener("input",paint);
    el.querySelector("button").addEventListener("click",()=>{inputs.forEach((x,i)=>x.value=params[i][4]);paint()});
    paint();
  }
})();
