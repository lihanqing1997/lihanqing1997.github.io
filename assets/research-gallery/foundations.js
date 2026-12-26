// Keep links to experiments bookmarked before the topic pages were split.
const moved = JSON.parse(document.querySelector('script[data-moved]')?.dataset.moved || '{}');
function followSection() {
    const id = location.hash.slice(1);
    if (Object.prototype.hasOwnProperty.call(moved, id)) {
        location.replace(new URL(moved[id] + '/' + location.hash, location.href));
    }
}
followSection();
window.addEventListener('hashchange', followSection);

const experiments = {
    models(k) {
        return [9 / (9 + k), k / (9 + k)];
    },
    risk(m) {
        const q = m / 10;
        return [q, 1 - q, q * (1 - q)];
    },
    draws(blocks) {
        return [0.75 ** (4 * blocks), 0];
    },
    heads() {
        return [.81, .96, .92, .99];
    }
};
function mount(panel) {
    const key = panel.dataset.experiment;
    const slider = panel.querySelector('input');
    const rows = panel.querySelectorAll('.focus-row');
    const output = panel.querySelector('output');
    function update() {
        const locale = document.documentElement.lang || 'en';
        const pct = new Intl.NumberFormat(locale, {style:'percent', maximumFractionDigits:key === 'draws' ? 2 : 1});
        const number = new Intl.NumberFormat(locale, {maximumFractionDigits:3});
        const v = slider.valueAsNumber;
        const value = key === 'heads' ? pct.format(v/100) : number.format(key === 'draws' ? 4*v : v);
        output.textContent = value;
        slider.setAttribute('aria-valuetext', value);
        experiments[key](v).forEach((fraction,i) => {
            const row = rows[i];
            const info = key === 'risk' && i === 2;
            const qualifies = key === 'heads' && fraction >= v / 100;
            const scale = info ? 0.25 : 1;
            row.classList.toggle('qualifies', qualifies);
            row.querySelector('i').style.width = (100*fraction/scale) + '%';
            row.querySelector('b').textContent = (qualifies ? '✓ ' : '') +
                (info ? number.format(fraction) : pct.format(fraction));
        });
    }
    slider.addEventListener('input', update);
    new MutationObserver(update).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    update();
    panel.hidden = false;
}
document.querySelectorAll('[data-experiment]').forEach(mount);
