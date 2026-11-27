import { writeFileSync } from "node:fs";

function svgCurve(point, intervals) {
  // Cubic Hermite interpolation keeps the strands smooth at cover and print sizes.
  const xy = p => p.map(n => Number(n.toFixed(2))).join(" ");
  function tangent(t) {
    const left = Math.max(0, t - 0.0001);
    const right = Math.min(1, t + 0.0001);
    const a = point(left);
    const b = point(right);
    return b.map((v, i) => (v - a[i]) / (right - left) / (3 * intervals));
  }
  let d = "M" + xy(point(0));
  for (let j = 0; j < intervals; j++) {
    const t = j / intervals;
    const next = (j + 1) / intervals;
    const a = point(t);
    const b = point(next);
    const da = tangent(t);
    const db = tangent(next);
    d += "C" + xy(a.map((v, i) => v + da[i])) + " " + xy(b.map((v, i) => v - db[i])) + " " + xy(b);
  }
  return d;
}

function rotaryCover() {
  const parts = [];
  const xy = p => p.map(n => Number(n.toFixed(2))).join(" ");
  const blue = "#4b7287";
  const ink = "#304d5e";
  const ochre = "#a67946";
  function point(t, radius, phi) {
    const u = radius * Math.cos(phi);
    const v = radius * Math.sin(phi);
    return [112 + 91 * t / 12 + 83 * u + 5 * v, 66 + 269 * t / 12 - 17 * u + 22 * v];
  }
  function stroke(d, color, width, opacity) {
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" opacity="${opacity}"/>`;
  }
  const start = point(0, 0, 0);
  const end = point(12, 0, 0);
  parts.push(`<path d="M${xy(start)}L${xy(end)}" fill="none" stroke="#8d9b9e" stroke-width=".6" stroke-dasharray="2 4" opacity=".55"/>`);
  for (const t of [0, 12]) {
    parts.push(stroke(svgCurve(s => point(t, 1, 2 * Math.PI * s), 8), "#85999f", .7, .6));
  }
  const bands = [
    { omega: Math.PI / 2, lo: .22, hi: .55, fibers: 5, color: ochre, edge: "#91613e" },
    { omega: Math.PI / 4, lo: .66, hi: 1, fibers: 7, color: blue, edge: ink },
  ];
  // Each translucent sheet is swept out by rotating a radial segment about the position axis.
  for (const b of bands) {
    const strand = (t, r) => point(t, r, t * b.omega);
    for (let t = 0; t < 12; t++) {
      const outer = svgCurve(s => strand(t + s, b.hi), 3);
      const inner = svgCurve(s => strand(t + 1 - s, b.lo), 3);
      const opacity = Math.sin((t + .5) * b.omega) >= 0 ? .10 : .045;
      parts.push(`<path d="${outer}${inner.replace("M","L")}Z" fill="${b.color}" opacity="${opacity}"/>`);
      parts.push(stroke(`M${xy(strand(t, b.lo))}L${xy(strand(t, b.hi))}`, b.color, .65, .32));
    }
    parts.push(stroke(`M${xy(strand(12, b.lo))}L${xy(strand(12, b.hi))}`, b.color, .85, .75));
    for (let j = 0; j < b.fibers; j++) {
      const r = b.lo + (b.hi - b.lo) * j / (b.fibers - 1);
      const outer = j === b.fibers - 1;
      const inner = j === 0;
      const halfTurn = Math.PI / b.omega;
      for (let t = 0; t < 12; t += halfTurn) {
        const front = Math.sin((t + halfTurn / 2) * b.omega) > 0;
        const d = svgCurve(s => strand(t + s * halfTurn, r), 5);
        parts.push(stroke(d, outer ? b.edge : b.color, outer ? 1.65 : inner ? 1 : .66,
          front ? (outer ? .98 : .70) : (outer ? .66 : .40)));
      }
    }
    for (let t = 0; t <= 12; t++) {
      const [x,y] = strand(t, b.hi);
      const r = t === 0 || t === 12 ? 2.55 : 1.45;
      parts.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}" fill="${b.edge}" stroke="white" stroke-width=".6"/>`);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 400" role="img" aria-labelledby="title desc">
  <title id="title">Rotary position embeddings</title>
  <desc id="desc">Two radial segments rotate along a common position axis. Over twelve token intervals, the blue ribbon turns one and a half times and the ochre ribbon turns three times. Dots record integer positions.</desc>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${parts.join("\n    ")}
  </g>
</svg>
`;
}

function valueGeometry() {
  const parts = [];
  const xy = p => p.map(n => Number(n.toFixed(2))).join(" ");
  const v = [[1,0], [0,2], [2,1]];
  const screen = ([x,y]) => [80 + 139*x, 310 - 139*y];
  function mean(weights) {
    const total = weights.reduce((a,b) => a+b);
    return screen([0,1].map(d => weights.reduce((sum,w,i) => sum + w*v[i][d], 0) / total));
  }
  function curve(b) {
    return svgCurve(t => mean([2*(1-t)**2, b*t*(1-t), t*t]), 30);
  }
  const mark = (p, color) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="${color}"/>`;
  const edge = d => `<path d="${d}" fill="none" stroke="#627778" stroke-width="1.15"/>`;
  parts.push(`<path d="M${v.map(value => xy(screen(value))).join("L")}Z" fill="#fbfaf6"/>`);
  for (const r of [.22, .4, .65, 1.6, 2.5, 4.5]) {
    parts.push(`<path d="M${xy(mean([2,0,r*r]))}L${xy(screen(v[1]))}" fill="none" stroke="#b89a66" stroke-width=".85" opacity=".5"/>`);
  }
  for (const b of [.24, .46, .78, 1.3, 2, 4.6, 6.8, 10, 15, 23]) {
    parts.push(`<path d="${curve(b)}" fill="none" stroke="#708c98" stroke-width="1.05" opacity=".70"/>`);
  }
  parts.push(edge(`M${v.map(value => xy(screen(value))).join("L")}Z`));
  parts.push(`<path d="${curve(3)}" fill="none" stroke="#416777" stroke-width="2"/>`);
  parts.push(`<path d="M${xy(mean([2,0,1]))}L${xy(screen(v[1]))}" fill="none" stroke="#9c733e" stroke-width="2"/>`);
  for (const value of v) parts.push(mark(screen(value),"#364d55"));
  parts.push(`<g font-family="Georgia, serif" font-size="20" font-style="italic" fill="#324853">
      <text x="215" y="334">v₁</text><text x="56" y="27">v₂</text><text x="370" y="175">v₃</text>
    </g>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 350" role="img" aria-labelledby="title desc">
  <title id="title">The geometry of three attention values</title>
  <desc id="desc">Blue curves sweep from value one to value three. Each gold line keeps the ratio of those two weights fixed while the output moves toward value two.</desc>
  <g stroke-linecap="round" stroke-linejoin="round">
    ${parts.join("\n    ")}
  </g>
</svg>
`;
}
const artwork = new URL("../assets/img/note-themes/", import.meta.url);
writeFileSync(new URL("transformers-rotary-positions.svg", artwork), rotaryCover());
writeFileSync(new URL("transformers-attention-values.svg", artwork), valueGeometry());
