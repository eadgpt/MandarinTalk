// Ink-wash (水墨) scenery drawn in code — no image files.
//   MTArt.scene(name, { brush })  → SVG string for a banner or card
//   MTArt.backdrop()              → faint mountains for the page background
// A module picks its picture with  art: "pagoda"  in its file; otherwise the default below is used.
// Colours come from CSS: --wash (ink), --paper (background behind the art), --accent (red sun seal).
// Business scenes (cards, desk, bank, factory, port...) are near the end of the list.
// CSS classes: w = ink fill, st = ink line, pp = paper fill, sp = paper line, seal = red.
(function () {
"use strict";
const W = 800, H = 300;
let uid = 0, brushId = null;   // set while drawing a banner: roughens mountain edges only

const DEFAULT = {
  home: "home", changi: "jewel", airport: "airport", cabin: "window", industry: "clouds",
  meetings: "skyline", negotiation: "tea", office: "city", banquet: "lanterns",
  hotel: "pagoda", transport: "train", everyday: "noodles", mine: "bamboo"
};
const AREA = { aviation: "clouds", business: "skyline", travel: "pagoda" };

function rng(seed) {
  let a = 0;
  for (const c of String(seed)) a = (a * 31 + c.charCodeAt(0)) >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const f = n => Math.round(n * 10) / 10;

/* ── mountains: pointed peaks that fade into mist ── */
function ridge(r, base, amp, peaks, x0 = 0, x1 = W, bottom = H) {
  const P = [];
  for (let i = 0; i < peaks; i++) P.push({ x: x0 + r() * (x1 - x0), h: amp * (0.35 + 0.65 * r()), s: (x1 - x0) * (0.04 + 0.1 * r()) });
  let d = `M${x0 - 20},${bottom}`;
  for (let x = x0 - 20; x <= x1 + 20; x += 6) {
    let y = 0;
    for (const p of P) { const k = Math.abs(x - p.x) / p.s; y = Math.max(y, p.h * Math.exp(-Math.pow(k, 1.25))); }
    y += amp * 0.05 * (r() - 0.5) + amp * 0.04 * Math.sin(x * 0.09);
    d += ` L${x},${f(base - y)}`;
  }
  return d + ` L${x1 + 20},${bottom}Z`;
}
function grad(top, bottom, op, cls = "ws") {
  const id = "mt-g" + (++uid);
  return { id, def: `<linearGradient id="${id}" x1="0" y1="${top}" x2="0" y2="${bottom}" gradientUnits="userSpaceOnUse"><stop offset="0" class="${cls}" stop-opacity="${op}"/><stop offset="1" class="${cls}" stop-opacity="0"/></linearGradient>` };
}
// Three layers: far (pale, tall), middle, near (dark, low).
function mountains(r, o = {}) {
  const k = o.scale || 1, defs = [], out = [];
  [[o.far ?? 200, 130 * k, 6, 0.15], [o.mid ?? 238, 95 * k, 5, 0.24], [o.near ?? 285, 70 * k, 4, 0.4]].forEach(([base, amp, n, op], i) => {
    if (o.layers && !o.layers.includes(i)) return;
    const g = grad(base - amp, base + 50, op * (o.strength || 1));
    defs.push(g.def);
    out.push(`<path d="${ridge(r, base, amp, n)}" fill="url(#${g.id})"/>`);
  });
  return { defs: defs.join(""), body: brushId ? `<g filter="url(#${brushId})">${out.join("")}</g>` : out.join("") };
}
const mist = (y, h, op = 0.9) => { const g = grad(y + h, y, op, "pps"); return { defs: g.def, body: `<rect x="-20" y="${y}" width="${W + 40}" height="${h}" fill="url(#${g.id})"/>` }; };
const sun = (x, y, rad, op = 0.78) => `<circle cx="${x}" cy="${y}" r="${rad}" class="seal" opacity="${op}"/>`;
const birds = (x, y, s = 1) => `<g class="st" stroke-width="1.6" stroke-linecap="round" opacity=".55" transform="translate(${x},${y}) scale(${s})"><g class="mv-birds"><path d="M0,0 q5,-5 10,0 q5,-5 10,0"/><path d="M26,-10 q4,-4 8,0 q4,-4 8,0"/><path d="M14,-20 q3,-3 6,0 q3,-3 6,0"/></g></g>`;
const cloud = (x, y, s) => `<g class="w" opacity=".34" transform="translate(${x},${y}) scale(${s})"><path class="mv-cloud" d="M-34,8 a9,9 0 0 1 4,-17 a15,15 0 0 1 27,-5 a12,12 0 0 1 20,5 a9,9 0 0 1 9,17Z"/></g>`;
const obj = (x, y, s, inner, op = 0.82, rot = 0) => `<g class="w" opacity="${op}" transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}</g>`;

/* ── objects (drawn around 0,0) ── */
const PLANE = `<g class="mv-plane"><path d="M52,0 C52,-3 46,-4.5 40,-4.5 L9,-4.5 L-9,-46 L-18,-46 L-8,-4.5 L-37,-4.5 L-49,-18 L-55,-18 L-49,-3 L-53,-1 L-53,1 L-49,3 L-55,18 L-49,18 L-37,4.5 L-8,4.5 L-18,46 L-9,46 L9,4.5 L40,4.5 C46,4.5 52,3 52,0Z"/><rect x="-6" y="-26" width="12" height="5" rx="2.5"/><rect x="-6" y="21" width="12" height="5" rx="2.5"/></g>`;
function tower() {
  return `<rect x="-5" y="-110" width="10" height="110"/><path d="M-17,-110 L17,-110 L22,-126 L-22,-126Z"/><rect class="pp" x="-15" y="-123" width="30" height="7"/><path d="M-15,-126 L15,-126 L10,-133 L-10,-133Z"/><rect x="-1" y="-150" width="2" height="18"/><circle class="seal mv-lamp" cx="0" cy="-152" r="5"/>`;
}
function terminal() {
  let w = "";
  for (let x = -150; x <= 140; x += 20) w += `<rect class="pp" x="${x}" y="-16" width="12" height="9" rx="1"/>`;
  return `<path d="M-165,0 L-165,-24 Q0,-58 165,-24 L165,0Z"/>${w}`;
}
function pagoda() {
  let g = "", y = 0;
  for (let i = 0; i < 5; i++) {
    const w = 46 - i * 7, bh = 15 - i;
    g += `<rect x="${f(-w * 0.55)}" y="${y - bh}" width="${f(w * 1.1)}" height="${bh}"/><rect class="pp" x="-3" y="${y - bh + 3}" width="6" height="${bh - 5}"/>`;
    y -= bh;
    g += `<path d="M${-w - 6},${y - 4} Q${-w},${y + 1} ${f(-w * 0.82)},${y} L${f(w * 0.82)},${y} Q${w},${y + 1} ${w + 6},${y - 4} L${f(w * 0.45)},${y - 12} L${f(-w * 0.45)},${y - 12}Z"/>`;
    y -= 12;
  }
  return g + `<rect x="-1.5" y="${y - 26}" width="3" height="26"/><circle cx="0" cy="${y - 10}" r="3.5"/><circle cx="0" cy="${y - 18}" r="2.5"/>`;
}
function lantern(op = 0.85) {
  return `<g class="mv-sway"><rect x="-0.8" y="-90" width="1.6" height="70"/><rect x="-9" y="-24" width="18" height="5" rx="1"/>`
    + `<ellipse cx="0" cy="0" rx="20" ry="20" class="seal" opacity="${op}"/>`
    + `<g class="st" stroke-width="1.3" opacity=".45"><ellipse cx="0" cy="0" rx="10" ry="20"/><line x1="0" y1="-20" x2="0" y2="20"/></g>`
    + `<rect x="-9" y="19" width="18" height="5" rx="1"/><rect x="-1" y="24" width="2" height="16"/><path d="M-4,40 L4,40 L2,48 L-2,48Z"/></g>`;
}
function teapot() {
  return `<path d="M-30,0 C-41,-6 -43,-30 -25,-40 L25,-40 C43,-30 41,-6 30,0Z"/><path d="M-14,-40 C-12,-50 12,-50 14,-40Z"/><circle cx="0" cy="-52" r="4"/>`
    + `<path d="M28,-28 C45,-30 50,-46 58,-53 L62,-50 C55,-38 48,-18 32,-12Z"/><path class="st" stroke-width="5" d="M-28,-34 C-53,-37 -53,-6 -31,-10"/>`
    + `<path class="pp" d="M-26,-22 L26,-22 L26,-18 L-26,-18Z" opacity=".5"/>`;
}
const cup = `<path d="M-13,0 C-16,-4 -17,-12 -17,-17 L17,-17 C17,-12 16,-4 13,0Z"/>`;
const steam = (x, y, s = 1) => `<g class="st" stroke-width="2" stroke-linecap="round" opacity=".32" transform="translate(${x},${y}) scale(${s})"><path class="mv-steam" d="M0,0 c-7,-8 7,-14 0,-22 c-7,-8 7,-14 0,-22"/><path class="mv-steam" d="M12,-6 c-6,-7 6,-12 0,-19 c-6,-7 6,-12 0,-19"/></g>`;
function shanghai() {
  return `<rect x="-200" y="-40" width="34" height="40"/><rect x="-162" y="-62" width="26" height="62"/><rect x="-132" y="-48" width="30" height="48"/>`
    + `<g><rect x="-98" y="-150" width="3" height="150"/><circle cx="-96.5" cy="-48" r="15"/><circle cx="-96.5" cy="-104" r="11"/><circle cx="-96.5" cy="-136" r="5"/>`
    + `<path d="M-97,-48 L-118,0 L-112,0 L-97,-40 L-82,0 L-76,0Z"/><rect x="-97.8" y="-175" width="2.6" height="26"/></g><circle class="seal mv-lamp" cx="-96.5" cy="-177" r="5"/><circle class="seal mv-lamp" cx="0" cy="-187" r="5"/>`
    + `<rect x="-70" y="-72" width="24" height="72"/><rect x="-42" y="-95" width="20" height="95"/>`
    + `<path d="M-14,0 L-14,-100 L-10,-100 L-10,-128 L-6,-128 L-6,-148 L-3,-148 L-3,-170 L-1,-185 L1,-185 L3,-170 L3,-148 L6,-148 L6,-128 L10,-128 L10,-100 L14,-100 L14,0Z"/>`
    + `<path d="M22,0 C22,-90 26,-170 38,-215 L44,-215 C50,-170 56,-90 56,0Z"/>`
    + `<path d="M64,0 L67,-178 L89,-178 L92,0Z"/><path class="pp" d="M71,-168 L85,-168 L83,-156 L73,-156Z"/>`
    + `<rect x="100" y="-82" width="26" height="82"/><rect x="130" y="-58" width="22" height="58"/><rect x="156" y="-36" width="40" height="36"/>`;
}
function city(r) {
  let g = "", x = -210, lit = 0;
  while (x < 200) {
    const w = 18 + r() * 26, h = 40 + r() * 140;
    g += `<rect x="${f(x)}" y="${f(-h)}" width="${f(w)}" height="${f(h)}"/>`;
    for (let wy = -h + 8; wy < -10; wy += 14) for (let wx = x + 4; wx < x + w - 6; wx += 9) if (r() < 0.22) g += `<rect class="pp${(++lit % 5) ? "" : " mv-window"}" x="${f(wx)}" y="${f(wy)}" width="4" height="6" opacity=".8"/>`;
    if (r() < 0.25) g += `<rect x="${f(x + w / 2 - 1)}" y="${f(-h - 18)}" width="2" height="18"/>`;
    x += w + 3;
  }
  return g;
}
function train() {
  let g = `<g class="mv-train"><path d="M-230,0 L150,0 C190,0 214,-9 226,-22 C212,-32 188,-34 150,-34 L-230,-34Z"/><rect class="pp" x="-220" y="-25" width="360" height="8" rx="3"/>`;
  for (let x = -140; x < 150; x += 95) g += `<rect class="pp" x="${x}" y="-34" width="2" height="34"/>`;
  return g + "</g>";
}
function viaduct() {
  let g = `<rect x="-420" y="0" width="840" height="8"/>`;
  for (let x = -400; x <= 400; x += 80) g += `<path d="M${x - 5},8 L${x + 5},8 L${x + 8},110 L${x - 8},110Z"/>`;
  return g;
}
function bowl() {
  return `<path d="M-55,0 C-55,34 55,34 55,0Z"/><rect x="-22" y="28" width="44" height="6" rx="2"/><ellipse cx="0" cy="0" rx="55" ry="7" class="pp" opacity=".55"/>`
    + `<g class="st" stroke-width="3" stroke-linecap="round" opacity=".9"><line x1="8" y1="-6" x2="70" y2="-68"/><line x1="20" y1="-2" x2="84" y2="-58"/></g>`;
}
function bamboo(r) {
  let g = "";
  [[-40, 230], [0, 270], [36, 210]].forEach(([x, h]) => {
    g += `<rect x="${x - 4}" y="${-h}" width="8" height="${h}" rx="3"/>`;
    for (let y = -30; y > -h; y -= 42) g += `<rect class="pp" x="${x - 5}" y="${y}" width="10" height="2" opacity=".7"/>`;
  });
  const leaf = `M0,0 C12,-4 34,-4 48,0 C34,4 12,4 0,0Z`;
  [[-36, -190, -20], [-36, -190, 15], [4, -230, -35], [4, -230, 10], [4, -150, 30], [40, -170, -150], [40, -170, 170], [-36, -110, 160]].forEach(([x, y, a]) =>
    g += `<path d="${leaf}" transform="translate(${x},${y}) rotate(${a + (r() - 0.5) * 20})"/>`);
  return g;
}

// Jewel: a glass dome that dips in the middle, with the waterfall falling through the gap.
function dome() {
  let g = `<path d="M-175,0 C-180,-72 -112,-112 -42,-106 C-22,-104 -9,-96 0,-84 C9,-96 22,-104 42,-106 C112,-112 180,-72 175,0Z"/>`;
  [-140, -100, -60, 60, 100, 140].forEach(x => g += `<path class="sp" stroke-width="2" opacity=".5" d="M${x},0 Q${f(x * 0.95)},-62 ${f(x * 0.6)},-102"/>`);
  g += `<path class="sp" stroke-width="2" opacity=".4" d="M-170,-42 Q0,-66 170,-42"/>`;
  return g + `<path class="pp" opacity=".92" d="M-6,-86 L6,-86 L11,0 L-11,0Z"/><ellipse class="pp" cx="0" cy="-1" rx="36" ry="7" opacity=".6"/><g class="st mv-fall" stroke-width="2.4" stroke-dasharray="13 11"><path d="M-4,-84 L-6,-3"/><path d="M0.5,-84 L0.5,-3"/><path d="M4.5,-84 L6.5,-3"/></g>`;
}

/* ── scenes ── */
const SCENES = {
  home(r) {
    const m = mountains(r), mi = mist(240, 60);
    return { defs: m.defs + mi.defs, body: sun(610, 112, 30) + m.body + mi.body + obj(470, 140, 0.7, PLANE, 0.72, -12) + birds(300, 105, 1) };
  },
  airport(r) {
    const m = mountains(r, { scale: 0.7, layers: [0, 1] }), mi = mist(200, 70);
    return { defs: m.defs + mi.defs, body: sun(250, 70, 26) + m.body + mi.body + obj(580, 266, 1, terminal(), 0.7) + obj(720, 266, 0.95, tower(), 0.75)
      + obj(430, 110, 0.75, PLANE, 0.8, -20) + `<rect x="0" y="266" width="${W}" height="3" class="w" opacity=".35"/>` };
  },
  jewel(r) {
    const m = mountains(r, { layers: [0, 1], strength: 0.75 }), mi = mist(205, 70);
    return { defs: m.defs + mi.defs, body: sun(270, 72, 26) + m.body + mi.body + obj(590, 268, 1, dome(), 0.74) + obj(400, 100, 0.6, PLANE, 0.7, -14)
      + `<rect x="0" y="268" width="${W}" height="2" class="w" opacity=".3"/>` };
  },
  window(r) {
    const m = mountains(r, { layers: [0, 1], strength: 0.8 });
    const id = "mt-c" + (++uid), inner = mountains(r, { far: 210, mid: 235, near: 270, scale: 0.6 });
    return { defs: m.defs + inner.defs + `<clipPath id="${id}"><rect x="540" y="45" width="150" height="210" rx="70"/></clipPath>`,
      body: m.body + `<g clip-path="url(#${id})"><rect class="pp" x="540" y="45" width="150" height="210"/>${sun(640, 120, 18)}${cloud(575, 168, 1)}${cloud(655, 208, 0.8)}${inner.body}<rect class="w" x="540" y="45" width="150" height="36" opacity=".14"/></g>`
        + `<rect class="st" x="540" y="45" width="150" height="210" rx="70" stroke-width="9" opacity=".6"/><rect class="st" x="526" y="31" width="178" height="238" rx="84" stroke-width="2.5" opacity=".3"/>` };
  },
  clouds(r) {
    const m = mountains(r, { far: 190, mid: 215, near: 250 }), mi = mist(150, 150, 1);
    return { defs: m.defs + mi.defs, body: sun(330, 80, 30) + m.body + mi.body + obj(560, 120, 0.75, PLANE, 0.8, -8) + obj(660, 160, 0.55, PLANE, 0.6, -8) + birds(150, 120, 0.8) };
  },
  skyline(r) {
    const m = mountains(r, { layers: [0], strength: 0.9 }), mi = mist(230, 70);
    return { defs: m.defs + mi.defs, body: sun(290, 90, 28) + m.body + obj(590, 262, 1, shanghai(), 0.72) + mi.body + `<rect x="0" y="268" width="${W}" height="2" class="w" opacity=".3"/>` };
  },
  tea(r) {
    const m = mountains(r, { layers: [0, 1], strength: 0.8 }), mi = mist(200, 60);
    return { defs: m.defs + mi.defs, body: sun(700, 70, 26) + m.body + mi.body
      + `<rect class="w" x="440" y="252" width="340" height="7" rx="2" opacity=".7"/><rect class="w" x="460" y="259" width="7" height="40" opacity=".6"/><rect class="w" x="752" y="259" width="7" height="40" opacity=".6"/>`
      + obj(590, 252, 1.2, teapot(), 0.8) + obj(690, 252, 1, cup, 0.8) + obj(740, 252, 1, cup, 0.8) + steam(690, 225, 0.8) + steam(560, 180, 0.9) };
  },
  city(r) {
    const m = mountains(r, { layers: [0], strength: 0.8 }), mi = mist(225, 75);
    return { defs: m.defs + mi.defs, body: sun(330, 80, 26) + m.body + obj(590, 268, 1, city(r), 0.66) + mi.body + birds(230, 130, 0.9) };
  },
  lanterns(r) {
    const m = mountains(r, { layers: [0, 1], strength: 0.75 }), mi = mist(200, 100);
    return { defs: m.defs + mi.defs, body: m.body + mi.body + `<path class="st" d="M420,6 Q600,40 790,6" stroke-width="1.5" opacity=".4"/>`
      + obj(500, 110, 1, lantern(), 1) + obj(610, 128, 1.15, lantern(), 1) + obj(720, 106, 0.95, lantern(), 1) + obj(640, 248, 0.75, bowl(), 0.75) };
  },
  pagoda(r) {
    const m = mountains(r, { near: 290 }), mi = mist(235, 65);
    const hill = grad(150, 300, 0.45);
    return { defs: m.defs + mi.defs + hill.def, body: sun(450, 70, 30) + m.body + `<path d="M520,300 C560,220 600,196 640,194 C690,194 730,230 780,300Z" fill="url(#${hill.id})"/>`
      + obj(640, 198, 0.95, pagoda(), 0.8) + mi.body + birds(330, 110, 1) };
  },
  train(r) {
    const m = mountains(r, { far: 190, mid: 220, near: 300 }), mi = mist(220, 80);
    return { defs: m.defs + mi.defs, body: sun(250, 70, 28) + m.body + obj(560, 205, 1, viaduct(), 0.55) + obj(530, 203, 1, train(), 0.82) + mi.body };
  },
  noodles(r) {
    const m = mountains(r, { layers: [0, 1], strength: 0.75 }), mi = mist(190, 110);
    return { defs: m.defs + mi.defs, body: sun(330, 80, 24) + m.body + mi.body + obj(620, 230, 1.15, bowl(), 0.8) + steam(600, 200, 1.1)
      + obj(720, 80, 0.75, lantern(), 1) + obj(520, 70, 0.6, lantern(), 1) };
  },
  bamboo(r) {
    const m = mountains(r, { layers: [0, 1], strength: 0.8 }), mi = mist(210, 90);
    return { defs: m.defs + mi.defs, body: sun(420, 80, 26) + m.body + mi.body + obj(650, 300, 1, bamboo(r), 0.7) };
  }
};

/* ── business scenes ── */
const floor = (y = 268) => `<rect x="0" y="${y}" width="${W}" height="2" class="w" opacity=".3"/>`;
const plainScene = inner => () => ({ defs: "", body: inner });
function boxAt(x, y, w, h) { return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="2"/><rect class="pp" x="${x + w / 2 - 4}" y="${y - h}" width="8" height="${h * 0.42}" opacity=".75"/><rect class="pp" x="${x + 6}" y="${y - 14}" width="${w * 0.28}" height="6" opacity=".6"/>`; }
const card = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-72" y="-42" width="144" height="84" rx="6"/><rect class="pp" x="-58" y="-26" width="58" height="11" rx="2"/><rect class="pp" x="-58" y="-6" width="84" height="5" rx="2" opacity=".7"/><rect class="pp" x="-58" y="6" width="70" height="5" rx="2" opacity=".7"/><rect class="pp" x="-58" y="18" width="78" height="5" rx="2" opacity=".7"/><rect class="seal" x="38" y="8" width="20" height="20" rx="3"/></g>`;
const glass = (x, y, rot, cls) => `<g transform="translate(${x},${y}) rotate(${rot})"><g class="${cls}"><path d="M-24,-96 L24,-96 C24,-62 14,-48 3,-45 L3,-8 L20,0 L-20,0 L-3,-8 L-3,-45 C-14,-48 -24,-62 -24,-96Z"/><path class="seal" d="M-21,-78 L21,-78 C19,-61 11,-52 0,-51 C-11,-52 -19,-61 -21,-78Z"/></g></g>`;
const chair = (x, hired) => `<g transform="translate(${x},268)"><rect ${hired ? 'class="seal"' : ""} x="-22" y="-104" width="44" height="52" rx="8"/><rect ${hired ? 'class="seal"' : ""} x="-26" y="-46" width="52" height="9" rx="4"/><rect x="-20" y="-52" width="4" height="8"/><rect x="16" y="-52" width="4" height="8"/><path d="M-22,-37 L-18,-37 L-23,0 L-27,0Z M18,-37 L22,-37 L27,0 L23,0Z"/></g>`;
function abacus() {
  let g = `<path fill-rule="evenodd" d="M-140,-150 h280 a8,8 0 0 1 8,8 v134 a8,8 0 0 1 -8,8 h-280 a8,8 0 0 1 -8,-8 v-134 a8,8 0 0 1 8,-8Z M-132,-138 v34 h264 v-34Z M-132,-96 v84 h264 v-84Z"/>`;
  for (let i = 0; i < 7; i++) {
    const x = -108 + i * 36, up = (i * 5) % 3 ? 0 : 1, n = (i * 3 + 2) % 5;
    g += `<rect x="${x - 1}" y="-138" width="2" height="126"/><ellipse class="${up ? "seal" : ""}" cx="${x}" cy="${up ? -111 : -130}" rx="14" ry="6.5"/>`;
    for (let k = 0; k < 5; k++) g += `<ellipse class="${k < n ? "seal" : ""}${i === 3 && k === n - 1 ? " mv-bead" : ""}" cx="${x}" cy="${k < n ? -88 + k * 13.5 : -20 - (4 - k) * 13.5}" rx="14" ry="6.2"/>`;
  }
  return g;
}
function factory() {
  let g = `<rect x="-150" y="-70" width="300" height="70"/>`;
  for (let i = 0; i < 4; i++) g += `<path d="M${-150 + i * 60},-70 L${-150 + i * 60},-104 L${-90 + i * 60},-70Z"/>`;
  g += `<rect x="98" y="-176" width="17" height="110"/><rect x="126" y="-150" width="17" height="84"/><rect class="seal" x="98" y="-164" width="17" height="8"/>`;
  for (let i = 0; i < 6; i++) g += `<rect class="pp${i % 2 ? " mv-window" : ""}" x="${-134 + i * 38}" y="-50" width="24" height="16" rx="1" opacity=".85"/>`;
  return g + `<rect class="pp" x="98" y="-34" width="34" height="34" opacity=".55"/>`;
}
function bank() {
  let g = `<path d="M-130,-112 L0,-172 L130,-112Z"/><circle class="pp" cx="0" cy="-131" r="13"/><rect class="seal" x="-6" y="-137" width="12" height="12"/><rect x="-124" y="-108" width="248" height="11"/>`;
  for (let i = 0; i < 6; i++) g += `<path d="M${-112 + i * 40},-94 h24 v6 h-4 v66 h4 v6 h-24 v-6 h4 v-66 h-4Z"/>`;
  return g + `<rect x="-128" y="-14" width="256" height="7"/><rect x="-140" y="-7" width="280" height="7"/>`;
}
function shopfront() {
  let g = `<rect x="-128" y="-118" width="256" height="118"/><rect class="pp" x="-112" y="-72" width="128" height="56" opacity=".85"/><rect class="pp" x="38" y="-76" width="62" height="76" opacity=".7"/><circle cx="48" cy="-38" r="3"/>`;
  for (let i = 0; i < 8; i++) g += `<path class="${i % 2 ? "seal" : ""}" d="M${-140 + i * 35},-126 h35 v28 a17.5,12 0 0 1 -35,0Z"/>`;
  g += `<rect x="-104" y="-44" width="112" height="4"/>`;
  [-96, -70, -44, -18].forEach((x, i) => g += `<rect x="${x}" y="${-44 - 14 - i % 2 * 6}" width="16" height="${14 + i % 2 * 6}" rx="2"/><rect x="${x + 4}" y="-32" width="18" height="16" rx="2"/>`);
  return g + `<rect x="-70" y="-156" width="140" height="26" rx="4"/><rect class="pp" x="-46" y="-147" width="92" height="7" rx="2" opacity=".8"/>`;
}
function ship() {
  let g = `<g class="mv-ship"><path d="M-170,-34 L176,-34 L150,0 L-146,0Z"/><rect x="104" y="-88" width="42" height="54"/><rect class="pp" x="110" y="-80" width="30" height="8"/><rect x="118" y="-108" width="9" height="20"/>`;
  for (let c = 0; c < 6; c++) for (let r = 0; r < 2 + (c * 7) % 3; r++) g += `<rect class="${(c + r * 2) % 4 === 1 ? "seal" : ""}" x="${-150 + c * 41}" y="${-54 - r * 19}" width="38" height="17" rx="1" opacity="${0.75 + (c + r) % 2 * 0.25}"/>`;
  return g + `</g>`;
}
function report() {
  let g = `<path d="M-140,-160 h4 v156 h290 v4 h-294Z"/>`;
  [44, 62, 54, 86, 104, 136].forEach((h, i) => g += `<rect class="mv-bar${i === 5 ? " seal" : ""}" x="${-116 + i * 44}" y="${-4 - h}" width="28" height="${h}" rx="2"/>`);
  return g + `<path class="st" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M-102,-66 L-58,-84 L-14,-76 L30,-110 L74,-128 L116,-162"/>`;
}
function paper() {
  let g = `<path d="M-92,-196 h150 l30,30 v166 h-180Z"/><path class="pp" d="M58,-196 l30,30 h-30Z" opacity=".55"/><rect class="pp" x="-52" y="-176" width="88" height="11" rx="2"/>`;
  [0, 1, 2, 3, 4].forEach(i => g += `<rect class="pp" x="-72" y="${-146 + i * 17}" width="${i === 4 ? 82 : 138}" height="5" rx="2" opacity=".65"/>`);
  return g + `<rect class="pp" x="-72" y="-24" width="62" height="3"/><g class="mv-stamp"><rect class="seal" x="20" y="-56" width="42" height="42" rx="4"/><path class="pp" d="M29,-47 h24 v4 h-10 v7 h10 v4 h-10 v9 h-4 v-9 h-10 v-4 h10 v-7 h-10Z" opacity=".9"/></g>`
    + `<g transform="translate(112,-34) rotate(28)"><rect x="-5" y="-120" width="10" height="112" rx="4"/><path d="M-7,-10 L7,-10 L0,16Z"/></g>`;
}
Object.assign(SCENES, {
  cards: plainScene(obj(0, 0, 1, card(545, 128, -12), 0.6) + obj(0, 0, 1, card(660, 190, 8), 0.95)),
  desk: plainScene(`<g class="w" opacity=".8"><rect x="436" y="246" width="350" height="8" rx="2"/><rect x="456" y="254" width="7" height="46"/><rect x="760" y="254" width="7" height="46"/></g>`
    + obj(604, 246, 1.15, `<rect x="-52" y="-74" width="104" height="66" rx="6"/><rect class="pp" x="-45" y="-67" width="90" height="52" opacity=".9"/><path d="M-66,0 L66,0 L56,-8 L-56,-8Z"/><rect x="-34" y="-56" width="42" height="5"/><rect x="-34" y="-45" width="60" height="5" opacity=".6"/><rect class="seal" x="16" y="-32" width="18" height="10" rx="2"/>`, 0.82)
    + obj(724, 246, 1, `<rect x="-22" y="-6" width="44" height="6" rx="3"/><path class="st" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M0,-6 L14,-62 L-14,-104"/><path d="M-14,-116 L-46,-90 L-22,-70 L2,-104Z"/><circle class="seal" cx="-32" cy="-76" r="8"/>`, 0.82) + obj(508, 246, 0.9, cup, 0.8) + steam(506, 222, 0.7)),
  folder: plainScene(obj(606, 262, 1.05, `<path d="M-110,-150 h70 l14,16 h118 v20 h-202Z"/><rect class="pp" x="-84" y="-128" width="150" height="60" opacity=".85"/><rect x="-70" y="-116" width="80" height="6"/><rect x="-70" y="-103" width="112" height="5" opacity=".6"/><path d="M-122,-88 h232 l-14,88 h-206Z"/><rect class="pp" x="-60" y="-58" width="64" height="16" rx="3" opacity=".8"/>`, 0.8)
    + `<g class="mv-search"><circle class="st" cx="714" cy="146" r="30" stroke-width="9"/><path class="st" d="M736,168 L764,198" stroke-width="12" stroke-linecap="round"/><circle class="seal" cx="714" cy="146" r="9"/></g>`),
  bank: plainScene(obj(610, 268, 1.05, bank(), 0.78) + floor()),
  hall: plainScene(obj(606, 268, 1, `<rect x="-112" y="-190" width="224" height="112" rx="4"/><rect class="pp" x="-102" y="-180" width="204" height="92" opacity=".9"/><rect x="-82" y="-160" width="86" height="9"/><rect x="-82" y="-142" width="62" height="6" opacity=".6"/><rect x="-82" y="-129" width="74" height="6" opacity=".6"/><circle class="seal" cx="58" cy="-134" r="24"/>`
    + [-140, -96, -52, -8, 36, 80, 124].map(x => `<path d="M${x - 16},-22 a17,17 0 0 1 34,0 v22 h-34Z"/><circle cx="${x + 1}" cy="-46" r="11"/>`).join(""), 0.76) + floor()),
  factory: plainScene(obj(606, 268, 1, factory(), 0.78) + steam(702, 84, 1.2) + steam(731, 112, 1) + floor()),
  shop: plainScene(obj(612, 268, 1.05, shopfront(), 0.8) + floor()),
  abacus: plainScene(obj(612, 246, 1.05, abacus(), 0.8)),
  cups: plainScene(obj(0, 0, 1, glass(572, 250, 11, "mv-clinkl") + glass(662, 250, -11, "mv-clinkr"), 0.82) + `<g class="st mv-spark" stroke-width="4" stroke-linecap="round"><path d="M617,118 V96 M596,124 L584,108 M638,124 L650,108"/></g>` + obj(745, 252, 1, lantern(), 0) + `<rect class="w" x="470" y="252" width="310" height="7" rx="2" opacity=".6"/>`),
  parcel: plainScene(obj(0, 0, 1, boxAt(498, 268, 116, 78) + boxAt(624, 268, 104, 98) + boxAt(540, 188, 78, 56), 0.78) + `<g class="mv-return"><path class="st" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M664,146 C664,96 744,92 750,140 M734,126 L751,144 L766,124"/></g>` + floor()),
  port: plainScene(obj(590, 262, 1, ship(), 0.8) + obj(728, 262, 1, `<path d="M-6,0 L-6,-178 L6,-178 L6,0Z M-120,-178 L52,-178 L52,-168 L-120,-168Z M0,-206 L-90,-178 L-84,-178 L0,-200 L44,-178 L50,-178Z"/><rect x="-86" y="-168" width="2" height="34"/><rect class="seal" x="-102" y="-134" width="34" height="16"/>`, 0.6) + `<path class="st" stroke-width="3" opacity=".5" d="M400,268 q14,-8 28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0"/>`),
  chairs: plainScene(obj(0, 0, 1, chair(505) + chair(580) + chair(655, 1) + chair(730), 0.8) + floor()),
  chart: plainScene(obj(606, 266, 1.05, report(), 0.8)),
  contract: plainScene(obj(606, 276, 1.05, paper(), 0.8))
});

function brushFilter() {
  const id = "mt-b" + (++uid);
  return { id, def: `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>` };
}

window.MTArt = {
  pick(mod) { return (mod && (mod.art || DEFAULT[mod.id] || AREA[mod.area])) || "home"; },
  scene(name, opt = {}) {
    const make = SCENES[name] || SCENES.home;
    const b = opt.brush ? brushFilter() : null;
    brushId = b && b.id;
    const s = make(rng(name + (opt.seed || "")));
    brushId = null;
    const defs = s.defs + (b ? b.def : ""), body = s.body;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="${opt.align || "xMidYMid"} slice" aria-hidden="true" focusable="false"><defs>${defs}</defs>${body}</svg>`;
  },
  backdrop() {
    const r = rng("backdrop"), defs = [], out = [];
    [[300, 170, 7, 0.07], [360, 120, 6, 0.1]].forEach(([base, amp, n, op]) => {
      const g = grad(base - amp, base + 40, op); defs.push(g.def);
      out.push(`<path d="${ridge(r, base, amp, n, 0, 1200, 400)}" fill="url(#${g.id})"/>`);
    });
    return `<svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><defs>${defs.join("")}</defs>${out.join("")}</svg>`;
  },
  names: Object.keys(SCENES)
};
})();
