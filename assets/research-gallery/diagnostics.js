import {acf, square, pair, describe, garch, shocks, likelihood} from './time-series.js?v=1';
import {sizeRows, markets} from './reported-tests.js?v=1';

const get=key=>document.getElementById('ts-'+key);
const root=document.documentElement;
const blue='#204e78', wine='#84324a', green='#15624f', rule='#d3dce1';
const colors=[green,blue,wine], methods=['WEL','EL','LB'];
const names=['A','B'];
const presets={constant:[0,0],cluster:[180,770],persistent:[111,888]};
let language,formats;
let game=pair(42),guess=null,gameSeed=42;
let labSeed=12, innovations=shocks(10600,labSeed);
let sample=3, market=4;
const t=(en,fr,zh)=>language==='fr'?fr:language==='zh'?zh:en;
const num=(x,d=0)=>formats[d].format(Math.abs(x)<.5*10**(-d)?0:x).replace('-','−');
const pct=(v,d=2)=>num(100*v,d)+(language==='fr'?' %':'%');
const lineText=(key,label)=>{get(key).textContent=label;};
function make(parent,tag,label) {
    const el=document.createElement(tag);
    if(label!==undefined) el.textContent=label;
    parent.appendChild(el);
    return el;
}
function rowHeader(row,label) {
    const el=make(row,'th',label);
    el.scope='row';
    return el;
}
// A button provides keyboard access to each selectable table row.
function rowButton(row,action) {
    const button=make(rowHeader(row),'button');
    button.type='button';
    button.addEventListener('click',action);
    row.addEventListener('click',event=>{
        if (!event.target.closest('button')) {
            button.focus({preventScroll:true});
            button.click();
        }
    });
    return button;
}
function mark(row,on) {
    row.classList.toggle('selected',on);
    row.querySelector('button').setAttribute('aria-pressed',on);
}
function svg(parent,name,attrs,label) {
    const node=document.createElementNS('http://www.w3.org/2000/svg',name);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    if(label!==undefined) node.textContent=label;
    parent.appendChild(node);
    return node;
}
function axes(key,height,description) {
    const plot=get(key), width=Math.max(264,Math.round(plot.clientWidth));
    plot.replaceChildren();
    plot.setAttribute('viewBox','0 0 '+width+' '+height);
    plot.setAttribute('aria-label',description);
    function line(x1,y1,x2,y2,stroke=rule,dash='none',thickness=1) {
        return svg(plot,'line',{x1,y1,x2,y2,stroke,'stroke-width':thickness,'stroke-dasharray':dash});
    }
    function text(x,y,label,align='middle',fill='#415461') {
        return svg(plot,'text',{x,y,'text-anchor':align,fill},label);
    }
    return {plot,width,height,line,text};
}
function bound(value) {
    const v=Math.max(value,.001), unit=10**Math.floor(Math.log10(v));
    return unit*[1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(base=>base*unit>=v);
}
function path(values,x,y) {
    return values.map((v,i)=>(i?'L':'M')+x(i).toFixed(2)+','+y(v).toFixed(2)).join('');
}

// For either half of the game the y-axis uses exactly the same range.
function series(key,values,limit,kind,title) {
    const gamePlot=kind==='game', vol=kind==='vol';
    const {plot,width,height,line,text}=axes(key,gamePlot?172:149,title);
    const left=gamePlot?47:39,right=width-17,top=11,bottom=height-26;
    const x=i=>left+(right-left)*i/(values.length-1);
    const y=v=>bottom-(bottom-top)*(vol?v/limit:(v+limit)/(2*limit));
    const fmt=v=>num(v,Number.isInteger(v)?0:Math.abs(v*10-Math.round(v*10))<.00001?1:2);
    for (const v of vol?[0,limit/2,limit]:[-limit,0,limit]) {
        line(left,y(v),right,y(v),v===0?'#90a1ac':rule);
        text(left-6,y(v)+4,fmt(v)+(gamePlot?'%':''),'end');
    }
    for (const day of gamePlot?[1,24,48,72,96]:[1,150,300,450,600]) {
        line(x(day-1),bottom,x(day-1),bottom+4,'#90a1ac');
        text(x(day-1),bottom+18,day);
    }
    if(vol) {
        svg(plot,'path',{d:path(values,x,y)+'L'+right+' '+bottom+'H'+left+'Z',fill:green,'fill-opacity':.08});
    }
    svg(plot,'path',{d:path(values,x,y),stroke:vol?green:blue,'stroke-width':gamePlot?1.75:vol?1.35:1.02,
        fill:'none','stroke-linejoin':'round','stroke-linecap':'round'});
}
function correlogram(key,values,limit,color,title) {
    const first=t('Lag 1','Retard 1','滞后 1')+'   '+num(values[0],3);
    lineText(key+'-value',first);
    const {plot,width,height,line,text}=axes(key,149,title+'. '+first);
    const left=40,right=width-8,top=11,bottom=height-26;
    const step=(right-left)/values.length;
    const x=i=>left+(i+.5)*step;
    const y=v=>bottom-(bottom-top)*(v+limit)/(2*limit);
    for (const v of [-limit,0,limit]) {
        line(left,y(v),right,y(v),v===0?'#90a1ac':rule);
        text(left-5,y(v)+4,v?num(v,2):'0','end');
    }
    values.forEach((v,i)=>{
        const rect=svg(plot,'rect',{x:x(i)-step*.32, y:Math.min(y(0),y(v)),width:step*.64,
            height:Math.abs(y(v)-y(0)),fill:color});
        svg(rect,'title',{},t('Lag ','Retard ','滞后 ')+(i+1)+' · '+num(v,3));
    });
    for (const lag of [1,5,10,15,20]) text(x(lag-1),bottom+18,lag);
}
function drawPair() {
    const limit=bound(Math.max(...game.series[0].map(Math.abs)));
    game.series.forEach((values,i)=>{
        const key='series-'+names[i];
        const status=guess===null?'':i===game.original?t('Original','Originale','原始'):t('Shuffled','Mélangée','打乱');
        lineText(key+'-value',status);
        series(key,values,limit,'game',t('Daily returns, series ','Rendements journaliers, série ','日收益率序列 ')+names[i]+' '+status);
    });
}
function showGame() {
    drawPair();
    const picked=guess!==null;
    names.forEach((name,i)=>{
        const b=get('pick-'+name);
        b.disabled=picked;
        b.classList.toggle('answer',picked && i===game.original);
        b.classList.toggle('wrong',picked && i===guess && guess!==game.original);
        b.setAttribute('aria-pressed',i===guess);
    });
    get('reveal').hidden=!picked;
    if (!picked) {
        lineText('verdict',t('Both plots use the same scale. Days run from 1 to 96.',
            'Même échelle pour les deux séries, du jour 1 au jour 96.','两图纵轴尺度相同，横轴为第 1 至 96 天。'));
        return;
    }
    const original=names[game.original];
    lineText('verdict',(guess===game.original?t('Correct. ','Exact. ','答对了。'):t('You chose the shuffled series. ','Vous avez choisi la série mélangée. ','你选中了打乱的序列。'))+
        t('Series '+original+' is the original.','La série '+original+' est la série initiale.','原始序列是 '+original+'。'));
    const rows=get('summary').tBodies[0];
    rows.replaceChildren();
    const stats=game.series.map(describe);
    const labels=[t('Mean return','Rendement moyen','平均收益率'),t('Standard deviation','Écart-type','标准差'),
        t('Lag 1, returns','Retard 1, rendements','收益率一阶自相关'),
        t('Lag 1, squared returns','Retard 1, carrés','收益率平方一阶自相关')];
    labels.forEach((label,j)=>{
        const row=rows.insertRow();
        rowHeader(row,label);
        for (const v of stats) row.insertCell().textContent=j<2?pct(v[j]/100,3):num(v[j],3);
    });
}

function drawSimulation() {
    const a=get('alpha'),b=get('beta');
    const A=a.valueAsNumber,B=b.valueAsNumber;
    const alpha=A/1000,beta=B/1000;
    a.max=999-B;
    b.max=999-A;
    for(const [key,v] of [['alpha',alpha],['beta',beta]]) {
        lineText(key+'-val',num(v,3));
        get(key).setAttribute('aria-valuetext',num(v,3));
    }
    lineText('total',num(alpha+beta,3));
    for(const [key,ab] of Object.entries(presets)) get(key).setAttribute('aria-pressed',A===ab[0] && B===ab[1]);
    const {r,sigma,fourth}=garch(innovations,600,alpha,beta);
    const rAcf=acf(r,20),sqAcf=acf(r.map(square),20);
    const cap=Math.min(1,bound(Math.max(.15,...rAcf.map(Math.abs),...sqAcf.map(Math.abs))));
    series('returns',r,bound(Math.max(...r.map(Math.abs))),'returns',t('600 returns in percent','600 rendements en pourcentage','600 期收益率（%）'));
    series('sigma',sigma,bound(1.02*Math.max(...sigma)),'vol',t('Conditional standard deviation','Écart-type conditionnel','条件标准差'));
    correlogram('acf-r',rAcf,cap,blue,t('Returns','Rendements','收益率'));
    correlogram('acf-sq',sqAcf,cap,green,t('Squared returns','Carrés des rendements','收益率平方'));
    const note=get('moment');
    note.classList.toggle('caution',fourth>=1);
    if(fourth>=1) {
        note.textContent=t('The fourth moment is infinite here. The bars for squared returns describe this sample only. Their population correlations are undefined.',
            'Le moment d’ordre quatre est ici infini. Les barres des carrés décrivent seulement cet échantillon. Les corrélations théoriques correspondantes sont indéfinies.',
            '此时四阶矩无穷大。收益率平方的自相关图只描述当前样本，对应的总体相关系数没有定义。');
    } else if (A===0) {
        note.textContent=t('Conditional volatility stays at 1%. Any spikes in the two sample autocorrelation plots come from sampling variation.',
            'La volatilité conditionnelle reste à 1 %. Les pics des deux graphiques d’autocorrélation sont dus aux fluctuations d’échantillonnage.',
            '条件波动率固定为 1%。两幅样本自相关图出现的尖峰来自抽样波动。');
    } else {
        note.textContent=t('At lag one, the sample correlation is '+num(rAcf[0],3)+' for returns and '+num(sqAcf[0],3)+' for squared returns.',
            'Au premier retard, la corrélation empirique vaut '+num(rAcf[0],3)+' pour les rendements et '+num(sqAcf[0],3)+' pour leurs carrés.',
            '收益率的一阶样本自相关为 '+num(rAcf[0],3)+'，收益率平方的为 '+num(sqAcf[0],3)+'。');
    }
}

// The comparison uses only the published null rows. Sample sizes are distinct settings.
const rowsForRegime=()=>sizeRows.filter(r=>r.regime===get('regime').value);
function drawCalibration() {
    const rows=rowsForRegime(), nominal=Number(get('level').value);
    const {plot,width,height,line,text}=axes('chart',254,t('Rejection rates. Values are in the adjacent table.',
        'Taux de rejet. Les valeurs figurent dans le tableau.','原假设下的拒绝率，数值见表。'));
    const left=40,right=width-12,top=11,bottom=height-44;
    // Horizontal distance represents the ratio of sample sizes.
    const span=Math.log(rows.at(-1).n/rows[0].n);
    const x=i=>left+16+(right-left-32)*Math.log(rows[i].n/rows[0].n)/span;
    const y=v=>bottom-(bottom-top)*v/.35;
    const col=Math.min(32,(x(1)-x(0))*.46);
    svg(plot,'rect',{x:x(sample)-col/2,y:top,width:col,height:bottom-top,fill:blue,'fill-opacity':.06});
    for (let tick=0;tick<=35;tick+=5) {
        const target=tick===nominal, level=y(tick/100);
        line(left,level,right,level,target?'#393d44':rule,target?'5 4':'none',target?1.45:1);
        text(left-6,level+4,tick+'%','end',target?'#14263a':'#50616c').setAttribute('font-weight',target?'bold':'normal');
    }
    rows.forEach((r,i)=>{
        const node=text(x(i),bottom+18,num(r.n));
        if(i===sample) node.setAttribute('font-weight','bold');
    });
    text((left+right)/2,height-3,t('Sample size (log scale)','Taille de l’échantillon (échelle log)','样本量（对数刻度）'));
    for (const j of [2,1,0]) {
        const vals=rows.map(r=>r[nominal][j]);
        svg(plot,'path',{d:path(vals,x,y),fill:'none',stroke:colors[j],'stroke-width':2.2});
        vals.forEach((v,i)=>{
            const cx=x(i),cy=y(v),fill=colors[j],r=4;
            if (j===2) svg(plot,'circle',{cx,cy,r,fill});
            if (j===1) svg(plot,'rect',{x:cx-r,y:cy-r,width:2*r,height:2*r,fill});
            if (j===0) svg(plot,'path',{d:'M'+cx+' '+(cy-5.3)+'l5.3 5.3 -5.3 5.3 -5.3 -5.3Z',fill,stroke:'white','stroke-width':.6});
        });
    }
    rows.forEach((r,i)=>{
        const start=i===0?left:(x(i-1)+x(i))/2;
        const end=i===rows.length-1?right:(x(i)+x(i+1))/2;
        const rect=svg(plot,'rect',{x:start,y:0,width:end-start,height:bottom+24,fill:'transparent','data-index':i});
        svg(rect,'title',{},'n = '+num(r.n)+' · '+[2,1,0].map(j=>methods[j]+' '+pct(r[nominal][j])).join(' · '));
    });
}
function showCalibration() {
    const rows=rowsForRegime(), level=Number(get('level').value);
    const body=get('rates').tBodies[0];
    rows.forEach((r,i)=>{
        const row=body.rows[i];
        row.querySelector('button').textContent=num(r.n);
        mark(row,i===sample);
        for (const j of [2,1,0]) row.cells[3-j].textContent=pct(r[level][j]);
    });
    const current=rows[sample], rate=current[level], n=num(current.n);
    const distance=j=>Math.abs(rate[j]*100-level);
    const best=[0,1,2].filter(j=>distance(j)<=Math.min(...[0,1,2].map(distance))+1e-8);
    const top=best.map(j=>methods[j]).join(t(' and ',' et ',' 和 '));
    const gap=distance(best[0]), delta=num(gap,2), goal=pct(level/100,0);
    const msg=get('difference');
    msg.replaceChildren();
    make(msg,'strong','n = '+n+' · '+goal+' ');
    make(msg,'span',t(top+(best.length===1?' is':' are')+' closest to the nominal level. The gap is '+delta+(Math.abs(gap-1)<1e-8?' percentage point.':' percentage points.'),
        top+(best.length===1?' est le plus proche':' sont les plus proches')+' du seuil nominal. Écart de '+delta+(gap<2?' point':' points')+' de pourcentage.',
        top+' 最接近名义水平，相差 '+delta+' 个百分点。'));
    drawCalibration();
}

function showWeights() {
    const last=get('end').valueAsNumber;
    const {errors,g,p,terms,raw,deviance}=likelihood(last);
    lineText('last',num(last,1));
    get('end').setAttribute('aria-valuetext',num(last,1));
    const body=get('probs').tBodies[0];
    body.replaceChildren();
    g.forEach((v,i)=>{
        const row=body.insertRow();
        rowHeader(row,'('+num(errors[i])+', '+num(errors[i+1],i===4?1:0)+')');
        row.insertCell().textContent=num(v,i===4?1:0);
        const cell=row.insertCell(), track=make(cell,'span');
        track.className='ts-weight';
        const bar=make(track,'span');
        bar.style.width=(200*p[i])+'%'; // scale from zero to 0.5
        make(cell,'span',pct(p[i],1));
        row.insertCell().textContent=num(terms[i],3);
        row.classList.toggle('changed',i===4);
    });
    lineText('raw',num(raw,3));
    lineText('balanced',num(terms.reduce((sum,v)=>sum+v,0),3));
    lineText('dev',num(deviance,3));
}
function pValue(value) {
    return value<.0001 ? num(value*1e11,4)+'×10⁻¹¹' : num(value,4);
}
function showMarkets() {
    const freq=get('frequency').value, cutoff=Number(get('cutoff').value)/100;
    const body=get('market-table').tBodies[0],counts=[0,0,0];
    const label=v=>v<cutoff ? t('Reject','Rejet','拒绝') : t('Do not reject','Non-rejet','不拒绝');
    markets.forEach((m,i)=>{
        const row=body.rows[i], name=t(...m.name);
        row.querySelector('button').textContent=name;
        mark(row,i===market);
        for (const j of [2,1,0]) {
            const cell=row.cells[3-j], v=m[freq][j+1];
            const opacity=.018+.3*Math.min(1,-Math.log10(v)/3);
            cell.style.backgroundColor='rgba(32,78,120,'+opacity+')';
            cell.textContent=pValue(v);
            cell.classList.toggle('reject',v<cutoff);
            cell.classList.toggle('tiny',v<.0001);
            cell.title=methods[j]+' · '+name+' · '+label(v);
            cell.setAttribute('aria-label',pValue(v)+', '+label(v));
            if (v<cutoff) counts[j]++;
        }
    });
    const entry=markets[market], focus=get('focus');
    focus.replaceChildren();
    make(focus,'h3',t(...entry.name));
    for (const key of ['daily','monthly']) {
        const [period,...ps]=entry[key];
        const block=make(focus,'div');
        block.className='ts-window';
        block.classList.toggle('active',key===freq);
        make(block,'strong',key==='daily'?t('Daily','Données journalières','日度'):t('Monthly','Données mensuelles','月度'));
        make(block,'div',period.replace('–',' – ')).className='ts-dates';
        const decisions=[2,1,0].filter(j=>ps[j]<cutoff).map(j=>methods[j]);
        const list=decisions.join(', ');
        const msg=decisions.length===0 ? t('No test rejects','Aucun rejet','均不拒绝') :
            decisions.length===3 ? t('All three tests reject','Les trois tests rejettent','三个检验均拒绝') :
            t(list+(decisions.length===1?' rejects':' reject'),'Rejet par '+list,list+' 拒绝');
        make(block,'div',pct(cutoff,0)+' · '+msg);
    }
    const summary=[2,1,0].map(j=>methods[j]+' '+counts[j]+'/8').join('   ·   ');
    lineText('counts',t('Rejections by test','Rejets par test','各检验拒绝原假设的市场数')+'   ·   '+summary);
}

function localize() {
    language=root.lang.split('-')[0] || 'en';
    formats=[0,1,2,3,4].map(d=>new Intl.NumberFormat(language,{minimumFractionDigits:d,maximumFractionDigits:d}));
    for (const option of document.querySelectorAll('.ts option[data-en]')) option.textContent=option.dataset[language]||option.dataset.en;
    if (get('pick-A')) showGame();
    if (get('alpha')) drawSimulation();
    if (get('regime')) showCalibration();
    if (get('end')) showWeights();
    if (get('frequency')) showMarkets();
}
function bind() {
    names.forEach((v,i)=>get('pick-'+v)?.addEventListener('click',()=>{
        if(guess!==null) return;
        guess=i;
        showGame();
        get('again').focus({preventScroll:true});
    }));
    get('again')?.addEventListener('click',()=>{
        game=pair(++gameSeed);
        guess=null;
        showGame();
        get('pick-A').focus({preventScroll:true});
    });
    for (const key of ['alpha','beta']) get(key)?.addEventListener('input',drawSimulation);
    for (const [key,[a,b]] of Object.entries(presets)) get(key)?.addEventListener('click',()=>{
        get('alpha').max=get('beta').max=999;
        get('alpha').value=a;
        get('beta').value=b;
        drawSimulation();
    });
    get('redraw')?.addEventListener('click',()=>{
        innovations=shocks(10600,++labSeed);
        drawSimulation();
    });
    for (const key of ['regime','level']) get(key)?.addEventListener('change',showCalibration);
    for (const key of ['frequency','cutoff']) get(key)?.addEventListener('change',showMarkets);
    for (const [id,n,choose] of [
        ['rates',4,i=>{sample=i;showCalibration();}],
        ['market-table',8,i=>{market=i;showMarkets();}]
    ]) {
        if (!get(id)) continue;
        const body=get(id).tBodies[0];
        for (let i=0;i<n;i++) {
            const row=body.insertRow();
            rowButton(row,()=>choose(i));
            for(let j=0;j<3;j++) row.insertCell();
        }
    }
    get('chart')?.addEventListener('click',event=>{
        const rect=event.target.closest('[data-index]');
        if(rect) {
            sample=Number(rect.dataset.index);
            showCalibration();
        }
    });
    get('end')?.addEventListener('input',showWeights);
    for (const [key,value] of [['equal',0],['extreme',12]]) get(key)?.addEventListener('click',()=>{
        get('end').value=value;
        showWeights();
    });
}
try {
    bind();
    document.querySelectorAll('.ts-widget').forEach(el=>{el.hidden=false;});
    localize();
    new MutationObserver(localize).observe(root,{attributes:true,attributeFilter:['lang']});
    let lastWidth=0;
    const onResize=()=>{
        const width=document.querySelector('.ts').clientWidth;
        if(width===lastWidth) return;
        lastWidth=width;
        if (get('pick-A')) drawPair();
        if (get('alpha')) drawSimulation();
        if (get('regime')) drawCalibration();
    };
    if (typeof ResizeObserver==='function') new ResizeObserver(onResize).observe(document.querySelector('.ts'));
    else window.addEventListener('resize',onResize);
} catch(error) {
    get('error').hidden=false;
    console.error(error);
}
