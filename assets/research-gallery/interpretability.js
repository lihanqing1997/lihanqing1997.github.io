import {train, example, predict, enumerate} from './position-lookup.js?v=1';
import {all, bits, counts, headList, evaluate} from './head-masks.js?v=1';

const get = key => document.getElementById('ml-'+key);
const html = document.documentElement;
const presets = [0,8,16,24,152]; // Disabled heads: none, 4, 5, 4+5, 4+5+8.
const initial = () => ({query:2, x:[0,0,1,0,1]});
const query=get('query');
const weights = get('weights'), table = get('mask-table'), presetTable = get('presets');
const controls = [get('set'),get('budget'),get('threshold')];
const showAll = get('show-all'), plot = get('landscape');
const blue = '#204e78', wine = '#84324a', green = '#15624f';
let net, results, language, formats, input, ex, active = all, family, selected = null;
const t = (en,fr,zh) => language==='zh' ? zh : language==='fr' ? fr : en;
const num = (x,d=0) => formats[d].format(x);
const pct = (p,d=2) => {
    const step = 10**(-d), unit = unitSign();
    if (p>0 && 100*p<step/2) return '<'+num(step,d)+unit;
    if (p<1 && 100*p>100-step/2) return '>'+num(100-step,d)+unit;
    return num(100*p,d)+unit;
};
const none = () => t('None','Aucune','无');
const names = m => headList(m).join(', ') || '∅';
const alternatives = m => headList(m).join(t(' or ',' ou ',' 或 '));
const target = () => input.x[input.query];
const prediction = mask => predict(ex,mask);
const unitSign = () => language==='fr' ? ' %' : '%';
function make(parent,tag,value) {
    const element = document.createElement(tag);
    if (value!==undefined) element.textContent = value;
    parent.appendChild(element);
    return element;
}
function button(parent,onClick) {
    const control = make(parent,'button');
    control.type = 'button';
    control.addEventListener('click',onClick);
    return control;
}
function rowControl(row,onClick) {
    const header = make(row,'th');
    header.scope = 'row';
    const control = button(header,onClick);
    row.addEventListener('click',event => {
        if (event.target.closest('button')) return;
        control.focus({preventScroll:true});
        control.click();
    });
    return control;
}

function initializeDemo() {
    input.x.forEach((_,i)=>{
        button(get('records'),()=>{
            input.x[i]^=1;
            renderInput();
        });
    });
    bits.forEach((bit,i) => {
        const row = weights.tBodies[0].insertRow();
        rowControl(row,() => setMask(active^bit)).textContent = i+1;
        for (let j=0;j<6;++j) row.insertCell();
    });
    for (const off of presets) {
        const row = presetTable.tBodies[0].insertRow();
        rowControl(row,() => setMask(all^off));
        row.insertCell();
        row.insertCell();
    }
    query.addEventListener('change',() => {
        input.query=Number(query.value);
        renderInput();
    });
    get('new').addEventListener('click',()=>{
        input.x=input.x.map(()=>Math.floor(2*Math.random()));
        input.query=Math.floor(5*Math.random());
        renderInput();
    });
    get('reset').addEventListener('click',() => {
        input=initial();
        active = all;
        renderInput();
    });
}

function renderInput() {
    query.value=input.query;
    const headings=weights.tHead.rows[0].cells;
    input.x.forEach((v,i)=>{
        const record = get('records').children[i];
        record.textContent = (i+1)+' · '+v;
        record.setAttribute('aria-label',t('Bit ','Bit ','第 ')+(i+1)+t(' is ',' vaut ',' 位为 ')+v+
            t('. Flip bit','. Inverser le bit','，翻转该位'));
        record.classList.toggle('queried',i===input.query);
        headings[i+1].textContent=i+1;
        headings[i+1].classList.toggle('queried',i===input.query);
    });
    headings[6].textContent=t('Effect','Effet','贡献');
    ex=example(net,input.query,input.x);
    ex.weights.forEach((row,i)=>{
        const cells=weights.tBodies[0].rows[i].cells;
        cells[0].firstChild.setAttribute('aria-label',t('Head ','Tête ','注意力头 ')+(i+1));
        row.forEach((v,j)=>{
            const cell=cells[j+1];
            cell.textContent=num(100*v,1);
            cell.title=pct(v,3);
            cell.style.setProperty('--shade',.025+.36*v);
        });
    });
    const truth=target();
    presets.forEach((off,i) => {
        const pred = prediction(all^off), cells=presetTable.tBodies[0].rows[i].cells;
        const control = cells[0].firstChild;
        control.textContent = off ? headList(off).join(' + ') : none();
        control.setAttribute('aria-label',off ? t('Remove heads ','Désactiver les têtes ','关闭头 ')+names(off) :
            t('Enable all heads','Activer toutes les têtes','开启所有头'));
        cells[1].textContent = pred.answer;
        cells[2].textContent = pct(pred.probs[truth]);
        cells[2].className = pred.answer===truth ? 'pass' : 'fail';
    });
    setMask(active);
    if (family) inspect();
}

function setMask(mask) {
    active = mask;
    bits.forEach((bit,i) => {
        const row = weights.tBodies[0].rows[i], on = !!(mask&bit);
        row.classList.toggle('muted',!on);
        const cell=row.cells[6], z=ex.contributions[i];
        cell.textContent=on ? (z>0?'+':'')+num(z,2) : '—';
        cell.className=on ? (z>0 ? 'pass' : 'fail') : '';
        row.querySelector('button').setAttribute('aria-pressed',on);
    });
    presets.forEach((off,i) => {
        const row = presetTable.tBodies[0].rows[i], chosen = (all^off)===mask;
        row.classList.toggle('chosen',chosen);
        row.querySelector('button').setAttribute('aria-pressed',chosen);
    });
    const pred=prediction(mask), y=target();
    pred.probs.forEach((v,i) => {
        const row=get('bars').children[i];
        row.classList.toggle('truth',i===y);
        row.querySelector('.ml-track span').style.width = (100*v)+'%';
        row.lastElementChild.textContent=pct(v);
    });
    const n=counts[mask], guess=pred.answer;
    get('answer').textContent = t(
        n+'/8 heads on · Predicted '+guess+' · Correct value '+y,
        n+'/8 actives · Prédiction '+guess+' · Valeur réelle '+y,
        '开启 '+n+'/8 · 预测值 '+guess+' · 正确值 '+y);
    get('answer').className = guess===y ? 'pass' : 'fail';
}

// Spread points sideways only. The vertical coordinate always reports accuracy.
function svg(tag,attrs,value) {
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [attr,v] of Object.entries(attrs)) el.setAttribute(attr,v);
    if (value!==undefined) el.textContent=value;
    plot.appendChild(el);
    return el;
}
function drawLandscape() {
    const {correct,n,k,threshold,order,accepted} = family;
    const kept = new Set(accepted);
    const floor = threshold>=350 ? 30 : 0;
    const x = i=> 54 + 45.5*i;
    const y = percent => 209-(percent-floor)*193/(100-floor);
    plot.replaceChildren();
    plot.setAttribute('aria-label',t('Accuracy by head count','Exactitude par nombre de têtes','各头数下的准确率')+
        '. '+get('count').textContent);
    const line = (x1,y1,x2,y2,stroke,dash='none') => svg('line',{x1,y1,x2,y2,stroke,'stroke-dasharray':dash});
    const text = (x,y,s,anchor='middle')=> svg('text',{x,y,'text-anchor':anchor},s);
    for (const a of floor===30 ? [30,40,50,60,70,80,90,100] : [0,20,40,60,80,100]) {
        line(41,y(a),440,y(a),'#d5dfe4');
        text(37,y(a)+4,a+'%','end');
    }
    for(let i=0;i<=8;++i) text(x(i),228,i).setAttribute('class',i===k?'em':'');
    text(239,252,t('Active heads','Têtes actives','开启的头数'));
    const edge = Math.min(x(k+.5),440);
    const limit=y(threshold/10);
    svg('rect',{x:41,y:6,width:edge-41,height:limit-6,fill:green,'fill-opacity':.055});
    line(41,limit,440,limit,wine,'5 4');
    if(k<8) line(edge,6,edge,209,blue,'3 3');
    const placed = Array.from({length:9},()=>[]);
    const positions = new Array(256);
    for(const mask of order) {
        const j=counts[mask], cy=y(100*correct[mask]/n);
        let dx=0, best=-1;
        for (const offset of [0,-6,6,-12,12,-18,18,-3,3,-9,9,-15,15]) {
            let gap=Infinity;
            for (const prev of placed[j]) {
                if (cy-prev.y<8) gap=Math.min(gap,(prev.x-offset)**2+(cy-prev.y)**2);
            }
            if (gap>best) {best=gap; dx=offset;}
            if (gap>=36) break;
        }
        placed[j].push({x:dx,y:cy});
        positions[mask]={cx:x(j)+dx,cy};
    }
    // Draw accepted points last to keep them visible.
    for(const mask of [...order.filter(m=>!kept.has(m)),...accepted]) {
        const pass=kept.has(mask);
        const node=svg('circle',{...positions[mask],r:pass?3.65:2.55,fill:pass?green:'#94a7b2',
            opacity:pass?1:.78,stroke:'white','stroke-width':.35,'data-mask':mask});
        const title=document.createElementNS(plot.namespaceURI,'title');
        title.textContent=names(mask)+' · '+pct(correct[mask]/n,3);
        node.appendChild(title);
    }
    svg('circle',{...positions[selected],r:6.6,fill:'none',stroke:wine,'stroke-width':1.9,'pointer-events':'none'});
}

function renderRows() {
    const tbody=table.tBodies[0], {accepted,order,correct,n} = family;
    const list=showAll.checked ? order : accepted;
    const kept=new Set(accepted);
    const fragment=document.createDocumentFragment();
    for (const mask of list) {
        const row=document.createElement('tr');
        row.dataset.mask=mask;
        row.classList.toggle('pass',kept.has(mask));
        const choose=rowControl(row,()=>chooseMask(mask));
        choose.textContent=counts[mask];
        choose.setAttribute('aria-label',t('Active heads ','Têtes actives ','开启的头 ')+names(mask)+' · '+pct(correct[mask]/n));
        for (const bit of bits) {
            const c=row.insertCell();
            c.textContent = mask&bit ? '●' : '·';
            c.className = mask&bit ? 'on' : 'off';
        }
        row.insertCell().textContent=pct(correct[mask]/n);
        fragment.appendChild(row);
    }
    tbody.replaceChildren(fragment);
    table.hidden=!list.length;
    table.parentElement.scrollTop=0;
    get('empty').hidden=!!list.length;
    get('empty').textContent=t('No mask meets both limits. Increase the budget or lower the accuracy threshold.',
        'Aucun masque ne satisfait les deux contraintes. Augmentez le budget ou abaissez le seuil.',
        '没有掩码同时满足两个条件。请增加头数上限或降低准确率阈值。');
    get('count').textContent=accepted.length+' / 256';
}
function inspect() {
    const {correct,n,accepted}=family;
    const score=correct[selected];
    const pred=prediction(selected);
    const tag=accepted.includes(selected) ? t('Pass','Admissible','达标') : t('Outside limits','Hors limites','未达标');
    const queryValue=String(pred.answer);
    const info=t('Prediction','Prédiction','预测')+' '+queryValue;
    get('inspect').textContent = tag+' · {'+names(selected)+'} · '+num(score)+'/'+num(n)+' ('+pct(score/n,3)+') · '+info;
    if (!selected) get('inspect').textContent=get('inspect').textContent.replace('{∅}','∅');
}
function chooseMask(mask,reveal=false) {
    selected=mask;
    if (!showAll.checked && family.accepted.length && !family.accepted.includes(mask)) {
        showAll.checked=true;
        renderRows();
    }
    for (const row of table.tBodies[0].rows) {
        const on=Number(row.dataset.mask)===selected;
        row.classList.toggle('chosen',on);
        row.querySelector('button').setAttribute('aria-pressed',on);
        if (on && reveal) {
            const pane=table.parentElement;
            pane.scrollTop=Math.max(0,row.offsetTop-pane.clientHeight/2+row.clientHeight/2);
        }
    }
    inspect();
    drawLandscape();
}


function summarize() {
    const {accepted,required,groups,minimum,best,correct,n}=family;
    const empty=!accepted.length;
    get('common').textContent = empty ? '—' : required ? names(required) : none();
    get('minimum').textContent = empty ? '—' : minimum;
    get('groups').textContent = empty ? '—' : !groups.length ?
        t('None','Aucun','无') : groups.length===1 ? alternatives(groups[0]) :
        t(groups.length+' groups',groups.length+' groupes',groups.length+' 组');
    const more=get('group-list');
    more.hidden=groups.length<2;
    const list=get('alternatives');
    list.replaceChildren();
    if (!more.hidden) for (const g of groups) make(list,'li',alternatives(g));
    const explanation=get('interpret');
    if (empty) {
        const score=pct(correct[best]/n,3);
        explanation.textContent=t('The best accuracy within this budget is '+score+'. No head requirement can be inferred.',
            'Le meilleur taux de réussite dans ce budget est de '+score+'. On ne peut en déduire aucune exigence.',
            '当前头数上限下，最高准确率为 '+score+'。无法判断哪些头是必需的。');
    } else if (!required && accepted.includes(0)) {
        explanation.textContent=t('Even the network with all eight heads switched off meets this threshold.',
            'Même avec les huit têtes désactivées, le réseau atteint ce seuil.',
            '即使关闭所有八个头，模型也能达标。');
    } else if (!groups.length) {
        explanation.textContent=t('Keeping just the indispensable heads is enough to meet the target.',
            'Les têtes indispensables suffisent à elles seules pour atteindre le seuil.',
            '只保留必需的头就能达标。');
    } else if (groups.length===1) {
        const g=names(groups[0]);
        explanation.textContent=t('Every acceptable mask keeps at least one head from {'+g+'}. Each of these heads can be omitted in some acceptable mask.',
            'Chaque masque admissible conserve au moins une tête parmi {'+g+'}. Chacune peut être absente d’un masque admissible.',
            '每个达标的掩码都至少保留 {'+g+'} 中的一个头，但其中任意一个头都可以在某个达标的掩码中被移除。');
    } else {
        explanation.textContent=t('Every acceptable mask keeps at least one head from each group listed below. A head can belong to several groups.',
            'Chaque masque admissible conserve au moins une tête de chaque groupe ci-dessous. Une tête peut appartenir à plusieurs groupes.',
            '每个达标的掩码都必须从下列每组中至少保留一个头。一个头可以属于多个组。');
    }
}

function refreshFamily() {
    const [dataset,budget,threshold]=controls;
    const n=dataset.value==='full' ? results.nFull : results.nConflict;
    const k=budget.valueAsNumber, tau=Math.round(10*threshold.valueAsNumber);
    get('budget-value').textContent=k;
    const value=num(tau/10,1)+unitSign();
    get('threshold-value').textContent=value;
    get('lower').disabled=tau===0;
    get('raise').disabled=tau===1000;
    threshold.setAttribute('aria-valuetext',value);
    family=evaluate(results[dataset.value],n,k,tau);
    const retain=selected!==null && (showAll.checked || family.accepted.includes(selected));
    renderRows();
    summarize();
    chooseMask(retain ? selected : family.best,true);
}

function localize() {
    language=html.lang.split('-')[0] || 'en';
    formats=[0,1,2,3].map(d=>new Intl.NumberFormat(language,{minimumFractionDigits:d,maximumFractionDigits:d}));
    controls[0].options[0].textContent=t('All inputs','Toutes les entrées','全部输入')+' · '+num(results.nFull);
    controls[0].options[1].textContent=t('Conflicting bits','Bits en conflit','冲突输入')+' · '+num(results.nConflict);
    get('lower').setAttribute('aria-label',t('Lower threshold by 0.1 percentage point','Abaisser le seuil de 0,1 point de pourcentage','将准确率下限降低 0.1 个百分点'));
    get('raise').setAttribute('aria-label',t('Raise threshold by 0.1 percentage point','Relever le seuil de 0,1 point de pourcentage','将准确率下限提高 0.1 个百分点'));
    renderInput();
    refreshFamily();
}

function initializeExplorer() {
    controls[0].addEventListener('change',refreshFamily);
    for (const slider of controls.slice(1)) slider.addEventListener('input',refreshFamily);
    for (const [id,delta] of [['lower',-1],['raise',1]]) {
        get(id).addEventListener('click',()=>{
            controls[2].stepUp(delta);
            refreshFamily();
        });
    }
    showAll.addEventListener('change',refreshFamily);
    get('defaults').addEventListener('click',()=>{
        controls[0].value='full';
        controls[1].value=3;
        controls[2].value=95;
        showAll.checked=false;
        selected=null;
        refreshFamily();
    });
    plot.addEventListener('click',event=>{
        const point=event.target.closest('circle[data-mask]');
        if (!point) return;
        const mask=Number(point.dataset.mask);
        if (!showAll.checked && !family.accepted.length) {
            showAll.checked=true;
            renderRows();
        }
        chooseMask(mask,true);
    });
    get('apply').addEventListener('click',()=>setMask(selected));
}

function loadExperiment() {
    try {
        net=train();
        results=enumerate(net);
        input=initial();
        initializeDemo();
        initializeExplorer();
        localize();
        new MutationObserver(localize).observe(html,{attributes:true,attributeFilter:['lang']});
        get('demo').hidden=false;
        get('explorer').hidden=false;
    } catch (error) {
        console.error(error);
        get('error').hidden=false;
    }
}
loadExperiment();
