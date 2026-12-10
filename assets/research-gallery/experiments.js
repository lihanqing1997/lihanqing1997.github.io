(() => {
  "use strict";
  const root = document.querySelector("[data-research-experiment]");
  if (!root) return;
  const kind = root.dataset.researchExperiment;
  const names = "ABCDE";
  const text = (en, fr, zh) => {
    const lang = document.documentElement.lang || "en";
    return lang.startsWith("zh") ? zh : lang.startsWith("fr") ? fr : en;
  };
  const fmt = (x, digits = 1) => x.toLocaleString(document.documentElement.lang || "en", {minimumFractionDigits: digits, maximumFractionDigits: digits});
  function make(tag, parent, value, cls) {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    if (cls) node.className = cls;
    parent.append(node);
    return node;
  }
  function button(parent, label, id, action, options = {}) {
    const el = make("button", parent, label);
    el.type = "button"; el.dataset.control = id;
    if (options.pressed !== undefined) el.setAttribute("aria-pressed", String(options.pressed));
    if (options.name) el.setAttribute("aria-label", options.name);
    el.disabled = Boolean(options.disabled);
    el.onclick = () => { action(); render(id); };
    return el;
  }
  function dataTable(parent, headings, caption) {
    const table = make("table", parent, undefined, "rg-data");
    if (caption) make("caption", table, caption);
    const header = make("tr", make("thead", table));
    for (const title of headings) make("th", header, title).scope = "col";
    return make("tbody", table);
  }
  const actions = () => make("div", root, undefined, "rg-actions");
  const status = (v) => { root.parentElement.querySelector(".rg-result").textContent = v; };
  function random(seed) {
    return () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return (seed + 0.5) / 4294967296; };
  }
  const normal = rng => Math.sqrt(-2 * Math.log(rng())) * Math.cos(2 * Math.PI * rng());
  let round = 0, state;
  function reset() {
    const rng = random(17823 + 8161 * (++round));
    if (kind === "inference") {
      const truth = Math.floor(rng() * 5);
      state = {truth, count:0, scores:[0,0,0,0,0], seen:[0,0,0,0,0], chosen:0, last:null, result:false,
        draws:Array.from({length:5}, (_,i) => Array.from({length:12}, () => normal(rng) + Number(i === truth)))};
    } else if (kind === "models") {
      state = {selected:[false,false,false,false], paired:round % 2 === 0, checked:false};
    } else if (kind === "networks") {
      state = {mask:15, tested:null, saved:new Set(), trials:new Map()};
    } else {
      const raw = Array.from({length:96}, (_,i) => normal(rng) * ((i>=23 && i<43)||(i>=68 && i<79) ? 2.4 : 0.35));
      const mixed = raw.slice();
      for (let i=mixed.length-1;i>0;i--) { const j=Math.floor(rng()*(i+1)); [mixed[i],mixed[j]]=[mixed[j],mixed[i]]; }
      const original = rng() < 0.5 ? 0 : 1;
      state = {series:original ? [mixed,raw] : [raw,mixed], original, guess:null};
    }
  }
  function restart(label) { button(actions(), label, "restart", reset); }
  function inference() {
    const s=state, m=Math.max(...s.scores), weights=s.scores.map(x=>Math.exp(x-m)), total=weights.reduce((a,b)=>a+b);
    make("p",root,text("Measurements left","Mesures restantes","剩余测量次数")+" · "+(12-s.count),"rg-count");
    const body=dataTable(root, [
      text("Channel","Canal","通道"), text("Readings","Mesures","测量次数"),
      text("Posterior probability","Probabilité a posteriori","后验概率"), text("Observe","Observer","观测")
    ]);
    weights.forEach((w,i)=>{
      const row=make("tr",body), prob=100*w/total;
      make("th",row,names[i]).scope="row";
      make("td",row,s.seen[i]);
      const cell=make("td",row,fmt(prob)+"%"),meter=make("div",cell,undefined,"rg-track");
      make("span",meter).style.width=prob+"%";
      button(make("td",row),text("Measure","Mesurer","测量")+" "+names[i],"measure"+i,()=>{
        const y=s.draws[i][s.seen[i]++]; s.scores[i]+=y-0.5; s.last=[i,y]; s.count++;
      },{disabled:s.result||s.count>=12});
    });
    const answer=actions(),label=make("label",answer,text("My signal","Mon signal","我选择的通道")+" ");
    const select=make("select",label);select.dataset.control="guess";select.disabled=s.result;
    for(let i=0;i<5;i++){const opt=make("option",select,names[i]);opt.value=i;opt.selected=s.chosen===i;}
    select.onchange=()=>{s.chosen=Number(select.value);};
    button(answer,text("Reveal signal","Révéler le signal","揭晓信号"),"reveal",()=>{s.result=true;},{disabled:s.result});
    if(s.result){status((s.chosen===s.truth?text("Correct. ","Exact. ","猜对了。"):text("The hidden signal was elsewhere. ","Le signal se trouvait ailleurs. ","信号在另一个通道。"))+text("Signal: ","Signal : ","真实信号：")+names[s.truth]+".");restart(text("New signal","Nouveau signal","新一轮"));}
    else status(s.last?text("Latest measurement","Dernière mesure","最近一次测量")+" · "+names[s.last[0]]+" = "+fmt(s.last[1],2):text("All five channels start equally likely.","Les cinq canaux sont équiprobables au départ.","五个通道的初始概率相同。"));
  }
  function models() {
    const s=state, p=s.paired?[45,5,5,45]:[5,45,45,5];
    const labels=[text("Neither","Aucun","都不选"),text("A only","A seul","仅 A"),text("B only","B seul","仅 B"),text("Both","Les deux","都选")];
    const body=dataTable(root, [text("Model","Modèle","模型"),text("B absent","B absent","不选 B"),text("B present","B présent","选择 B")]);
    body.parentElement.classList.add("rg-matrix");
    for (let a=0;a<2;a++){
      const row=make("tr",body);
      make("th",row,a?text("A present","A présent","选择 A"):text("A absent","A absent","不选 A")).scope="row";
      for(let b=0;b<2;b++){
        const i=a+2*b;
        button(make("td",row),labels[i]+" · "+p[i]+"%","cell"+i,()=>{s.selected[i]=!s.selected[i];s.checked=false;},{pressed:s.selected[i]});
      }
    }
    const covered=p.reduce((a,v,i)=>a+(s.selected[i]?v:0),0),size=s.selected.filter(Boolean).length;
    make("p",root,text("Mass covered","Probabilité couverte","已覆盖概率")+" · "+covered+"%","rg-count");
    const row=actions(); button(row,text("Check collection","Vérifier le choix","检查选择"),"check",()=>{s.checked=true;});
    button(row,text("Switch distribution","Changer de distribution","切换分布"),"restart",reset);
    status(!s.checked?text("Select models to build your collection.","Sélectionnez les modèles de votre ensemble.","请点击模型以构造集合。"):covered<90?text("Below 90%. Which remaining model adds the most mass?","Moins de 90 %. Quel modèle ajouterait le plus de probabilité ?","还不到 90%。添加哪个模型能增加最多的概率？"):size>2?text("You reached 90%. Can you do it with fewer models?","Vous avez atteint 90 %. Pouvez-vous utiliser moins de modèles ?","已达到 90%。能否用更少的模型？"):s.paired?text("Minimal: the predictors enter or leave together with 90% probability.","Minimum atteint : les deux entrent ou sortent ensemble avec 90 % de probabilité.","已是最小集合：两个变量同时进入或退出的概率为 90%。"):text("Minimal: exactly one predictor is included with 90% probability.","Minimum atteint : exactement un prédicteur est inclus avec 90 % de probabilité.","已是最小集合：恰好选择一个变量的概率为 90%。"));
  }
  function networks() {
    const s=state, row=actions();for(let i=0;i<4;i++)button(row,text("Head ","Tête ","头 ")+names[i],"head"+i,()=>{s.mask^=1<<i;s.tested=null;},{pressed:Boolean(s.mask&(1<<i))});
    const diagram=document.createElementNS("http://www.w3.org/2000/svg","svg");
    diagram.setAttribute("viewBox","0 0 420 96");diagram.setAttribute("class","rg-circuit");diagram.setAttribute("aria-hidden","true");root.append(diagram);
    const node=(tag,attrs,word)=>{const el=document.createElementNS(diagram.namespaceURI,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));if(word)el.textContent=word;diagram.append(el);};
    for(let i=0;i<4;i++){
      const x=78+i*88,on=Boolean(s.mask&(1<<i));
      node("path",{d:"M "+x+" 32 C "+x+" 58 210 48 210 75",fill:"none",stroke:on?"#377663":"#b8c1b8","stroke-width":on?2:1,"stroke-dasharray":on?"none":"3 4"});
      node("circle",{cx:x,cy:21,r:13,fill:on?"#245d4f":"white",stroke:on?"#245d4f":"#a3aea0"});
      node("text",{x,y:26,"text-anchor":"middle",fill:on?"#fff":"#495950","font-size":15},names[i]);
    }
    node("rect",{x:190,y:67,width:40,height:25,rx:6,fill:"white",stroke:"#799383"});
    node("text",{x:210,y:85,"text-anchor":"middle",fill:"#224b40","font-size":16},s.tested===null?"…":s.tested?"is":"?");
    make("p",root,"The key to the cabinets ___ missing.","rg-sentence").lang="en";
    button(actions(),text("Test circuit","Tester le circuit","测试电路"),"test",()=>{s.tested=Boolean((s.mask&3)&&(s.mask&4));s.trials.set(s.mask,s.tested);if(s.tested)s.saved.add(s.mask);});
    const spell=n=>[0,1,2,3].filter(i=>n&(1<<i)).map(i=>names[i]).join("+");
    if(s.trials.size){
      const body=dataTable(root,[text("Active heads","Têtes actives","启用的头"),text("Circuit output","Sortie du circuit","电路输出")],text("Configurations tested","Configurations testées","已测试的配置"));
      for(const [mask,works] of [...s.trials].reverse()){
        const row=make("tr",body);
        make("th",row,spell(mask)||text("None","Aucune","无")).scope="row";
        make("td",row,works?"is":text("No cue","Aucun indice","没有线索"));
      }
    }
    status(s.saved.has(5)&&s.saved.has(6)?text("Solved. C is required, and either A or B supplies the other cue. D can be removed.","Résolu. C est nécessaire et A ou B fournit l’autre indice. D peut être retirée.","解开了！C 必不可少，A 或 B 提供另一条线索。D 可以移除。"):s.tested===null?text("Test your selected heads to reveal the circuit’s output.","Testez les têtes sélectionnées pour voir la sortie.","测试选中的头，观察电路输出。"):s.tested?text("Output: “is”. This configuration works. Try removing or exchanging a head.","Sortie : « is ». Ce circuit fonctionne. Essayez de retirer ou d’échanger une tête.","输出为 is。此配置可行。试着移除或替换一个头。"):text("No verb cue reaches the output. Restore a head and test again.","Aucun indice verbal n’arrive à la sortie. Rétablissez une tête et réessayez.","线索未能到达输出端。恢复一个头再试。"));
    if(s.trials.size)restart(text("Start over","Recommencer","重新开始"));
  }
  function squaredLag(values) {
    const v=values.map(x=>x*x),a=v.slice(0,-1),b=v.slice(1),mean=x=>x.reduce((s,z)=>s+z,0)/x.length;
    const ma=mean(a),mb=mean(b);let cov=0,va=0,vb=0;
    a.forEach((x,i)=>{cov+=(x-ma)*(b[i]-mb);va+=(x-ma)**2;vb+=(b[i]-mb)**2;});return cov/Math.sqrt(va*vb);
  }
  function strip(parent,values,limit,id) {
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("viewBox","35 0 517 92");svg.setAttribute("role","img");
    svg.setAttribute("aria-label",text("Simulated daily returns, sequence ","Rendements quotidiens simulés, série ","模拟日收益率，序列 ")+names[id]); parent.append(svg);
    const add=(tag,attrs,caption)=>{const el=document.createElementNS(svg.namespaceURI,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));if(caption)el.textContent=caption;svg.append(el);};
    add("line",{x1:35,y1:46,x2:551,y2:46,stroke:"#c6cec3"});

    add("polyline",{points:values.map((v,i)=>(36+i*514/(values.length-1)).toFixed(1)+","+(46-40*v/limit).toFixed(1)).join(" "),fill:"none",stroke:"#316e60","stroke-width":1.8});
  }
  function time(){
    const s=state,limit=Math.max(...s.series[0].map(Math.abs));s.series.forEach((v,i)=>{
      const block=make("div",root,undefined,"rg-strip");
      make("strong",block,names[i]);
      const ticks=make("div",block,undefined,"rg-ticks");
      for(const t of ["+"+fmt(limit)+"%","0%","−"+fmt(limit)+"%"])make("span",ticks,t);
      strip(block,v,limit,i);
      if(i===1){
        const days=make("div",block,undefined,"rg-days");
        make("span",days,text("Day 1","Jour 1","第1天"));
        make("span",days,text("Day 96","Jour 96","第96天"));
      }
    });
    const row=actions();for(let i=0;i<2;i++)button(row,text("Choose ","Choisir ","选择 ")+names[i],"choose"+i,()=>{s.guess=i;},{disabled:s.guess!==null});
    if(s.guess===null)status(text("Look for stretches of large swings.","Cherchez des périodes de fortes fluctuations.","注意寻找大幅波动连续出现的区段。"));
    else {
      status((s.guess===s.original?text("Correct. ","Exact. ","猜对了。"):text("Look again. ","Regardez de nouveau. ","再观察一下。"))+text("Original sequence: ","Série d’origine : ","原序列：")+names[s.original]+".");
      const body=dataTable(root,[text("Statistic","Statistique","统计量"),"A","B"],text("What did shuffling change?","Qu’a changé le mélange ?","打乱顺序改变了什么？"));
      const mean=v=>v.reduce((a,b)=>a+b,0)/v.length;
      const sd=v=>{const m=mean(v);return Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(v.length-1));};
      const stats=[
        [text("Mean return","Rendement moyen","平均收益率"),mean,"%"],
        [text("Standard deviation","Écart-type","标准差"),sd,"%"],
        [text("Lag-one correlation of squared returns","Corrélation des carrés au retard un","平方收益率的一阶相关"),squaredLag,""]
      ];
      for(const [title,stat,unit] of stats){
        const row=make("tr",body);make("th",row,title).scope="row";
        for(const v of s.series)make("td",row,fmt(stat(v),2)+unit, "rg-value");
      }
      restart(text("New pair","Nouvelle paire","换一组"));
    }
  }
  const games={inference,models,networks,time};
  function render(focusId) {
    root.replaceChildren();games[kind]();
    if(focusId){const el=root.querySelector('[data-control="'+focusId+'"]:not(:disabled)') || root.querySelector("button:not(:disabled)");if(el)el.focus({preventScroll:true});}
  }
  reset();render();
  new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
