import {sample, firstN, lastN, stepN, marginalCDF, normalCDF} from './sparse-regression.js?v=1';

const byId = id => document.getElementById('oi-' + id);
const controls = ['n', 'p', 'b', 'rho'].map(byId);
const [nInput] = controls;
const play = byId('play'), root = document.documentElement;
const initialSeed = 38;
let seed = initialSeed, fit = sample(seed), timer = null, frame = null;
let curve = [], curveKey = '', locale, format;
const blue = '#204e78', wine = '#84324a', green = '#15624f', grey = '#75899b';
const grid = '#d8dfe3', ink = '#72808b';
const localize = (en, fr, zh) => locale === 'zh' ? zh : locale === 'fr' ? fr : en;

function setLanguage() {
    locale = root.lang.split('-')[0];
    format = [0, 1, 2, 3].map(digits => new Intl.NumberFormat(locale,
        {minimumFractionDigits: digits, maximumFractionDigits: digits}));
    refreshPlay();
}
function number(x, digits = 0) {
    return format[digits].format(x).replace('-', '−');
}
function percentage(prob) {
    if (prob < 0.0005) return '<' + number(0.1, 1) + '%';
    if (prob > 0.9995) return '>' + number(99.9, 1) + '%';
    return number(prob * 100, 1) + '%';
}

// Build SVGs with native text and a localized summary for screen readers.
const NS = 'http://www.w3.org/2000/svg';
function element(parent, type, attrs) {
    const node = document.createElementNS(NS, type);
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key, value);
    parent.appendChild(node);
    return node;
}
function label(svg, x, y, value, anchor = 'middle', bold = false) {
    const t = element(svg, 'text', {x, y, 'text-anchor':anchor});
    if (bold) t.setAttribute('class','emphasis');
    t.textContent = value;
}
function line(svg, x1, y1, x2, y2, stroke, width = 1, dash = 'none') {
    element(svg,'line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash});
}
function path(svg, points, stroke, width = 2, dash = 'none') {
    element(svg,'polyline',{points:points.join(' '),stroke,fill:'none',
        'stroke-width':width,'stroke-linejoin':'round','stroke-dasharray':dash});
}
function point(svg, cx, cy, r, fill, stroke = 'white') {
    element(svg,'circle',{cx,cy,r,fill,stroke,'stroke-width':1.3});
}
function graph(id, value, description) {
    byId(id+'-value').textContent = /^[<>]/.test(value) ? value[0]+' '+value.slice(1) : '= '+value;
    const svg = byId(id);
    svg.replaceChildren();
    svg.setAttribute('aria-label', description);
    return svg;
}

function plotDistance(n, result) {
    const value = number(result.rms, 3);
    const svg = graph('radius',value,
        localize('Posterior RMS distance','Distance quadratique moyenne','后验均方根距离') +
        ' = ' + value + ', n = ' + n);
    const maximum = Math.max(...curve);
    const gap = maximum <= .5 ? .1 : maximum <= 1.25 ? .25 : maximum <= 2.5 ? .5 : 1;
    const ticks = Math.max(3,Math.ceil(maximum/gap));
    const top = ticks*gap;
    const x = i => 38 + 244*i/(curve.length-1);
    const y = d => 142 - 132*d/top;
    const at = (n-firstN)/stepN;
    for (let i=0; i<=ticks; ++i) {
        const v = i*gap;
        line(svg,38,y(v),282,y(v),i ? grid : ink);
        label(svg,31,y(v)+5,number(v, Number.isInteger(v) ? 0 : gap === .25 ? 2 : 1),'end');
    }
    for (const k of [firstN,100,200,300,lastN]) {
        const tick = x((k-firstN)/stepN);
        line(svg,tick,142,tick,146,ink);
        label(svg,tick,161,k);
    }
    label(svg,159,182,localize('Sample size n','Taille de l’échantillon n','样本量 n'));
    const points = curve.map((v, i) => x(i)+','+y(v));
    path(svg,points,'#a4b8c8',1.8);
    path(svg,points.slice(0,at+1),blue,2.4);
    line(svg,x(at),y(result.rms),x(at),142,blue,1.25,'3 3');
    point(svg,x(at),y(result.rms),4.8,blue);
}

function plotInclusion(result) {
    const {support,pip} = result;
    const others = Array.from({length:pip.length-4},(_,i) => i+4);
    others.sort((i,j) => pip[j]-pip[i]);
    const indices = [1,2,3,...others.slice(0,3)];
    const summary = indices.map(i => 'X'+i+' '+percentage(pip[i])).join(', ');
    const svg = graph('support',percentage(support),
        localize('Inclusion probabilities','Probabilités d’inclusion','入选概率')+' — '+summary);
    indices.forEach((i,row) => {
        const y = 14+24*row;
        const color = i <= 2 ? wine : (i === 3 ? blue : grey);
        label(svg,39,y+5,'X'+i,'end',i<=2);
        line(svg,48,y,230,y,'#e7ebed',6);
        line(svg,48,y,48+182*Math.min(1,pip[i]),y,color,6);
        label(svg,299,y+5,percentage(pip[i]),'end',i<=2);
    });
    line(svg,48,146,230,146,ink);
    for (const v of [0,.5,1]) label(svg,48+182*v,162,number(v*100)+'%');
    label(svg,151,182,localize('Inclusion probability','Probabilité d’inclusion','后验入选概率'));
}

function plotDistribution(result, b) {
    const {oracle,zero} = result;
    const value = percentage(zero);
    const svg = graph('cdf', value,
        localize('Posterior CDF and oracle CDF. Jump at zero',
            'Fonctions de répartition a posteriori et de l’oracle. Saut en zéro',
            '后验和先知累积分布函数。零点的跳跃') + ' ' + value);
    const lo = Math.min(-.12, oracle.mean-3.8*oracle.sd);
    const hi = Math.max(.2,b+.08,oracle.mean+3.8*oracle.sd);
    const x = v => 35+251*(v-lo)/(hi-lo), y = f => 142-131*f;
    for (const v of [0,.25,.5,.75,1]) {
        line(svg,35,y(v),286,y(v),v ? grid : ink);
        if (v*2%1===0) label(svg,28,y(v)+5,number(v,v===.5 ? 1 : 0),'end');
    }
    const step = [.1,.2,.25,.5,1,2].find(v => v >= (hi-lo)/5.8) || 3;
    const digits = step===.25 ? 2 : step<1 ? 1 : 0;
    for (let k = Math.ceil(lo/step); k <= Math.floor(hi/step); ++k) {
        const px = x(k*step);
        line(svg,px,142,px,146,ink);
        label(svg,px,161,k===0 ? '0' : number(k*step,digits));
    }
    line(svg,x(0),11,x(0),142,ink,1,'3 3');
    // Plot both one-sided limits to retain the point mass at beta_2 = 0.
    const posterior = [], reference = [];
    for (let k=0; k<=180; ++k) {
        const t = lo+(hi-lo)*k/180;
        if (t<0 && k<180 && lo+(hi-lo)*(k+1)/180 >= 0) {
            posterior.push(x(t)+','+y(marginalCDF(result,t)));
            posterior.push(x(0)+','+y(marginalCDF(result,0,true)));
            posterior.push(x(0)+','+y(marginalCDF(result,0)));
        } else {
            posterior.push(x(t)+','+y(marginalCDF(result,t)));
        }
        reference.push(x(t)+','+y(normalCDF((t-oracle.mean)/oracle.sd)));
    }
    path(svg,posterior,green,2.7);
    path(svg,reference,wine,1.8,'6 4');
    if (zero>.06) {
        point(svg,x(0),y(marginalCDF(result,0,true)),3.1,'white',green);
        point(svg,x(0),y(marginalCDF(result,0)),3.1,green,green);
    }
    line(svg,14,178,39,178,green,2.7);
    label(svg,46,182,localize('Posterior','A posteriori','后验分布'),'start');
    label(svg,158,182,'β₂','middle',true);
    line(svg,201,178,226,178,wine,1.8,'6 4');
    label(svg,233,182,localize('Oracle','Oracle','先知分布'),'start');
}

function render() {
    frame = null;
    const [n,p,b,rho] = controls.map(el => el.valueAsNumber);
    controls.forEach((el,i) => {
        document.getElementById(el.id+'-value').textContent = number(el.valueAsNumber, i>1 ? 2 : 0);
    });
    const key = [seed,p,b,rho].join('/');
    if (key !== curveKey) {
        curveKey = key;
        curve = [];
        for (let k=firstN; k<=lastN; k+=stepN) curve.push(fit(k,p,b,rho,false));
    }
    const result = fit(n,p,b,rho);
    plotDistance(n,result);
    plotInclusion(result);
    plotDistribution(result,b);
    byId('tie').hidden = rho !== 1;
}
function update() {
    if (frame === null) frame = requestAnimationFrame(render);
}
function refreshPlay() {
    play.classList.toggle('playing',timer !== null);
    play.textContent = timer === null ? localize('Play','Lecture','播放') : localize('Pause','Pause','暂停');
}
function stop() {
    clearInterval(timer);
    timer = null;
    refreshPlay();
}
play.addEventListener('click', () => {
    if (timer !== null) return stop();
    if (nInput.valueAsNumber >= lastN) nInput.value = firstN;
    update();
    timer = setInterval(() => {
        nInput.stepUp();
        update();
        if (nInput.valueAsNumber >= lastN) stop();
    },350);
    refreshPlay();
});
for (const input of controls) {
    input.addEventListener('input', () => { stop(); update(); });
}
byId('new').addEventListener('click', () => {
    stop();
    seed = (seed + 1) >>> 0;
    fit = sample(seed);
    update();
});
byId('reset').addEventListener('click', () => {
    stop();
    for (const input of controls) input.value = input.defaultValue;
    seed = initialSeed;
    fit = sample(seed);
    update();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
new MutationObserver(() => { setLanguage(); update(); }).observe(root,{attributes:true,attributeFilter:['lang']});
setLanguage();
render();
byId('lab').hidden = false;
