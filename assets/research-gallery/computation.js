import {analyze, joint, sampleJoint, distance} from './model-space.js?v=1';

const byId = key => document.getElementById('bc-'+key);
const controls = ['p','rho','b','budget'].map(byId).filter(Boolean);
const matrices = Array.from(document.querySelectorAll('.bc-matrix'));
const rows = Array.from(document.querySelectorAll('#bc-patterns tbody tr'));
const root = document.documentElement;
const initialSeed = 8;
let dataSeed = initialSeed, drawSeed = initialSeed+99, cache, cacheKey, frame = null;
let locale, formats;
const t = (en,fr,zh) => locale === 'fr' ? fr : locale === 'zh' ? zh : en;
const num = (v,digits=0) => formats[digits].format(v);
const blue = '#204e78', wine = '#84324a', green = '#15624f', gray = '#c8d0d5';
const keys = [1,2,3,0]; // bit 0 selects X1, bit 1 selects X2
const colors = [blue,wine,green,gray];

function pct(v,digits=1) {
    const unit = 10**(-digits);
    if (v>0 && 100*v<unit/2) return '<'+num(unit,digits)+'%';
    if (v<1 && 100*v>100-unit/2) return '>'+num(100-unit,digits)+'%';
    return num(100*v,digits)+'%';
}
function tv(v) {
    return v>0 && v<.0005 ? '<'+num(.001,3) : num(v,3);
}
function language() {
    locale = root.lang.split('-')[0];
    formats = [0,1,2,3].map(k => new Intl.NumberFormat(locale,
        {minimumFractionDigits:k,maximumFractionDigits:k}));
    for (const input of controls) updateLabel(input);
    for (const matrix of matrices) score(matrix);
    for (const text of document.querySelectorAll('.bc-band svg text, .bc-band h3 > span:last-child')) {
        text.textContent = text.textContent.replace(/[.,]/,locale==='fr' ? ',' : '.');
    }
    for (const row of rows) {
        row.cells[5].textContent = num(+row.dataset.models);
        row.cells[6].lastChild.textContent = pct(+row.dataset.prob,2);
    }
    if (rows.length) selectRegion();
    if (controls.length) render();
}

function score(matrix) {
    const chosen = Array.from(matrix.querySelectorAll('button[aria-pressed="true"]'));
    const mass = chosen.reduce((s,c) => s + Number(c.dataset.mass),0);
    const progress = matrix.querySelector('.bc-progress');
    progress.classList.toggle('solved',mass===90);
    const result = mass === 90 ? t('Two cells suffice','Deux cases suffisent','两格即可达标') :
        mass > 90 ? t('Try fewer cells','Essayez moins de cases','试着减少格子') :
        t((90-mass)+'% to go','Encore '+(90-mass)+' %','还差 '+(90-mass)+'%');
    progress.textContent = t('Selected '+mass+'%','Sélection '+mass+' %','已选 '+mass+'%')+' · '+result;
    progress.hidden = false;
}
for (const matrix of matrices) {
    for (const cell of matrix.querySelectorAll('button')) {
        cell.disabled = false;
        cell.addEventListener('click', () => {
            cell.setAttribute('aria-pressed',cell.getAttribute('aria-pressed')!=='true');
            score(matrix);
        });
    }
}
byId('clear')?.addEventListener('click', () => {
    for (const matrix of matrices) {
        for (const cell of matrix.querySelectorAll('button')) cell.setAttribute('aria-pressed','false');
        score(matrix);
    }
});

// Localized SVG plots. Every mark also has a numeric or text equivalent.
function element(parent,name,attrs={}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg',name);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    parent.appendChild(node);
    return node;
}
function label(svg,x,y,txt,anchor='middle',cls='') {
    const node = element(svg,'text',{x,y,'text-anchor':anchor,class:cls});
    node.textContent = txt;
    return node;
}
function chart(key,stat,description) {
    const svg = byId(key);
    svg.replaceChildren();
    byId(key+'-stat').textContent = stat;
    svg.setAttribute('aria-label',description);
    return svg;
}
function rankPlot({p,exact,model}) {
    const indices = model.order.slice(0,6);
    const other = 1-indices.reduce((s,k) => s+exact[k],0);
    const labels = indices.map(k => {
        const selected = [];
        for (let j=0;j<p;++j) if (k & (1<<j)) selected.push('X'+(j+1));
        return (selected.join(', ') || '∅')+' '+pct(exact[k]);
    });
    const total = num(exact.length);
    const svg = chart('rank',t(total+' candidate models',total+' modèles possibles',total+' 个候选模型'),labels.join(' · '));
    const x = j => 13+(j+.5)*202/p;
    for (let j=0;j<p;++j) label(svg,x(j),15,j+1,'middle',j<2 ? 'bold' : '');
    label(svg,298,15,t('Mass','Masse','概率'),'end');
    for (const [i,k] of indices.entries()) {
        const y = 34+i*24;
        const g = element(svg,'g');
        element(g,'title').textContent = labels[i];
        for (let j=0;j<p;++j) {
            const active = k & (1<<j);
            const color = j===0 ? blue : j===1 ? wine : green;
            element(g,'circle',{cx:x(j),cy:y,r:active ? 5 : 2.2,fill:active ? color : '#c5cdd2'});
        }
        label(g,298,y+5,pct(exact[k],2),'end','bold');
    }
    element(svg,'path',{d:'M6 172H298',stroke:'#bdc7cd'});
    label(svg,6,191,t('All remaining models','Tous les autres modèles','其余模型合计'),'start');
    label(svg,298,191,pct(other,2),'end');
}

function jointPlot(distributions) {
    const names = [t('Exact','Exacte','精确分布'),t('Independent','Indépendante','独立近似'),
        t('Mixture','Mélange','混合近似'),t('Sampler','Échantillonnage','采样估计')];
    const labels = [t('Only X₁','X₁ seul','仅 X₁'),t('Only X₂','X₂ seul','仅 X₂'),
        t('Both','Les deux','都选'),t('Neither','Aucun','都不选')];
    const exact = distributions[0], one = pct(exact[1]+exact[2],2);
    const description = distributions.map((v,i) => names[i]+' '+
        keys.map((k,j)=>labels[j]+' '+pct(v[k],2)).join(', ')).join(' · ');
    const svg = chart('joint', t('Exactly one','Un seul','恰好一个')+' · '+one,description);
    const body = byId('values').tBodies[0];
    body.replaceChildren();
    distributions.forEach((v,i) => {
        const y = 13+37*i, error = tv(distance(v,exact));
        label(svg,2,y,names[i],'start','bold');
        if (i) label(svg,299,y,'TV '+error,'end');
        const row = body.insertRow();
        const head = document.createElement('th');
        head.scope = 'row';
        head.textContent = names[i];
        row.appendChild(head);
        let x = 2;
        keys.forEach((k,j) => {
            const w = 297*v[k];
            const block = element(svg,'rect',{x,y:y+5,width:w,height:12,fill:colors[j]});
            element(block,'title').textContent = labels[j]+' '+pct(v[k],2);
            x += w;
            row.insertCell().textContent = pct(v[k],2);
        });
        row.insertCell().textContent = error;
    });
    labels.forEach((txt,i) => {
        const x = i%2 ? 165 : 16, y = 157+21*Math.floor(i/2);
        element(svg,'rect',{x,y,width:14,height:11,fill:colors[i]});
        label(svg,x+21,y+11,txt,'start');
    });
}

function regionPlot({regions,cells,model}) {
    const kept = regions.order.slice(0,regions.size);
    const pairs = t('In pair','Dans la paire','两变量中');
    const rest = t('Among other predictors','Parmi les autres prédicteurs','其余变量中');
    const description = Array.from(cells,(v,i) => pairs+' '+Math.floor(i/3)+', '+rest+' '+
        ['0','1','2+'][i%3]+' · '+pct(v));
    const svg = chart('regions',t('Outlined','Encadré','框内合计')+' · '+pct(regions.mass,2),description.join(' · '));
    label(svg,177,15,rest);
    label(svg,0,0,pairs).setAttribute('transform','translate(14 117) rotate(-90)');
    ['0','1','2+'].forEach((v,i) => {
        label(svg,98+79*i,38,v,'middle','bold');
        label(svg,39,76+50*i,i,'middle','bold');
    });
    cells.forEach((v,i) => {
        const x = 61+(i%3)*79, y = 47+50*Math.floor(i/3);
        const g = element(svg,'g');
        element(g,'title').textContent = description[i];
        element(g,'rect',{x,y,width:74,height:46,fill:green,'fill-opacity':v>.48 ? .9 : .04+.5*Math.sqrt(v),
            stroke:kept.includes(i) ? green : 'none','stroke-width':1.8});
        label(g,x+37,y+29,pct(v),'middle',v>.48 ? 'inverse' : kept.includes(i) ? 'bold' : '');
    });
    const a=num(model.size), b=regions.size;
    byId('summary').textContent = t(
        'Covering 90% of the posterior takes at least '+a+' individual '+(model.size===1?'model':'models')+
        ' or '+b+' of the nine count patterns.',
        'Pour couvrir 90 % de la masse a posteriori, il faut au minimum '+a+' modèle'+(model.size===1?'':'s')+
        ' ou '+b+' des neuf motifs.',
        '要覆盖至少 90% 的后验概率，至少需要 '+a+' 个单独模型，或九种计数模式中的 '+b+' 种。');
}

function render() {
    frame = null;
    const [p,rho,b,exponent] = controls.map(c => c.valueAsNumber);
    const key = [dataSeed,p,rho,b].join('/');
    if (key!==cacheKey) {
        cache = analyze(dataSeed,p,rho,b);
        cacheKey = key;
    }
    byId('tie').hidden = rho!==1;
    const sample = sampleJoint(cache,2**exponent,drawSeed);
    rankPlot(cache);
    jointPlot([joint(cache.exact),joint(cache.independent),joint(cache.mixture),sample]);
    regionPlot(cache);
}
function updateLabel(c) {
    const v=c.valueAsNumber;
    const value = c===controls[3] ? num(2**v) : num(v,c===controls[0] ? 0 : 2);
    document.getElementById(c.id+'-value').textContent=value;
    c.setAttribute('aria-valuetext',value);
}
for (const c of controls) {
    c.addEventListener('input',() => {
        updateLabel(c);
        if (frame===null) frame=requestAnimationFrame(render);
    });
}
byId('new')?.addEventListener('click',() => { ++dataSeed; ++drawSeed; render(); });
byId('sample')?.addEventListener('click',() => { ++drawSeed; render(); });
byId('reset')?.addEventListener('click',() => {
    for (const c of controls) {
        c.value = c.defaultValue;
        updateLabel(c);
    }
    dataSeed = initialSeed;
    drawSeed = initialSeed+99;
    render();
});

// The Tecator table already contains the individual region masses, without
// renormalizing after selection. A four-channel group has 1, 4 or 11 subsets.
function selectRegion() {
    const chosen = rows.find(r => r.querySelector('input').checked) || rows[0];
    for (const row of rows) row.classList.toggle('chosen',row===chosen);
    const code = chosen.dataset.pattern.split('').map(Number);
    const id = chosen.querySelector('input').value;
    const container = byId('selected');
    container.replaceChildren();
    const heading = document.createElement('h3');
    heading.textContent = t('Region '+id,'Région '+id,'区域 '+id)+' · '+pct(+chosen.dataset.prob,2);
    container.appendChild(heading);
    const list = document.createElement('ul');
    const counts = code.map(c => [1,4,11][c]);
    for (const [i,k] of code.entries()) {
        const name='ABCD'[i];
        const item=document.createElement('li');
        const pattern = [t('No channels','Aucun canal','不选'),t('One channel','Un canal','恰好一个'),
            t('At least two','Au moins deux','至少两个')][k];
        const left = document.createElement('span');
        left.textContent = name+' · '+pattern;
        const right = document.createElement('span');
        right.textContent = t(counts[i]+(k ? ' ways' : ' way'),counts[i]+' choix',counts[i]+' 种');
        item.append(left,right);
        list.appendChild(item);
    }
    const line=document.createElement('div'), total=num(Number(chosen.dataset.models));
    line.className = 'bc-product';
    line.textContent = counts.join(' × ')+' = '+t(total+' models',total+' modèles',total+' 个模型');
    container.append(list,line);
}
for (const row of rows) {
    const radio = row.querySelector('input');
    radio.addEventListener('change', selectRegion);
    row.addEventListener('click',event => {
        if (event.target.closest('label')) return;
        radio.click();
        radio.focus({preventScroll:true});
    });
}
new MutationObserver(language).observe(root,{attributes:true,attributeFilter:['lang']});
language();
for (const widget of document.querySelectorAll('#bc-lab, #bc-explanation, .bc-challenge')) {
    widget.hidden = false;
}
