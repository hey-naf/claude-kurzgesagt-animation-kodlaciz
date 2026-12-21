// extras.js : drawing helpers for data stages, diagrams and clocks. Same grammar as kit.js (flat fills, no outlines,
// colour by meaning). Added in v1.5 after studying a second sample of the reference (STYLE-GUIDE.md section 15).
//   gridStage  glowing perspective grid floor (and optional wall grid) for data, timeline and diagram scenes
//   bokeh      soft drifting discs, a layer of out-of-focus light
//   say        spoken line: text with a short curved tick pointing at the speaker (no speech bubble)
//   plate      label plate with a pointer notch (up or down); colour carries the meaning
//   dial       round dial: bezel, face, ticks, hands (a clock, a gauge, a watch)
//   timeline   a line with end dots, gradient colour and notched plates above the stops
//   arrow      drawn arrow (the font has no arrow glyph)
//   axes       two axes with arrowheads and labels
//   trace      draws a polyline progressively (k = 0..1), for worldlines, paths and curves
import * as K from './kit.js';
const { W, H, TAU, P, fill, stroke, rgba, mix, lin, rad, text, rng, clamp, seg, lerp } = K;

// ---------------------------------------------------------------- gridStage
// Draw the backdrop first (K.backdrop or Wd.paint), then this. Lines fade with distance; the floor slides toward the viewer.
//   horizon  y of the horizon          vx  x of the vanishing point
//   line     colour of the lines       glowC  colour of the glow along the horizon
//   cols     number of floor columns   rows  number of floor rows
//   speed    floor scroll, rows per second (0 = still)    a  line alpha    w  line width at the bottom edge
//   wall     true: also a flat grid on the wall above the horizon (cell px)
export function gridStage(g, t, o = {}) {
  const { horizon = 650, vx = W / 2, line = '#5a6bff', glowC = '#7ff0ff', cols = 24, rows = 9, speed = .25, a = .6, w = 4, wall = true, cell = 120 } = o;
  g.save();
  if (wall) {
    g.lineWidth = 2; g.strokeStyle = rgba(line, a * .35);
    g.beginPath(); for (let x = (vx % cell) - cell; x < W + cell; x += cell) { g.moveTo(x, 0); g.lineTo(x, horizon); } for (let y = horizon; y > -cell; y -= cell) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
  }
  g.beginPath(); g.rect(0, horizon, W, H - horizon); g.clip();
  const f = (t * speed) % 1;
  for (let i = 0; i <= rows + 1; i++) {                                     // rows: spacing grows toward the viewer
    const k = (i + f) / (rows + 1), y = horizon + (H - horizon + 80) * Math.pow(k, 2.1);
    g.strokeStyle = rgba(line, a * Math.pow(k, .55)); g.lineWidth = Math.max(1.5, w * k);
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
  }
  for (let j = -cols / 2; j <= cols / 2; j++) {                              // columns converge on the vanishing point
    const xb = vx + j * (W * 2.2 / cols), kk = Math.abs(j) / (cols / 2);
    g.strokeStyle = rgba(line, a * (1 - kk * .6)); g.lineWidth = w * .8;
    g.beginPath(); g.moveTo(vx + (xb - vx) * .05, horizon); g.lineTo(xb, H + 80); g.stroke();
  }
  g.restore();
  const gl = lin(g, 0, horizon - 120, 0, horizon + 140, rgba(glowC, 0), [.45, rgba(glowC, .30)], rgba(glowC, 0));   // the glow along the horizon
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gl; g.fillRect(0, horizon - 120, W, 260); g.restore();
}

// ---------------------------------------------------------------- bokeh
// Out-of-focus discs that drift and breathe. cols: array of colours. Flat translucent fills, soft only by low alpha.
export function bokeh(g, seed, n, t, box = [0, 0, W, H], cols = ['#ffffff'], o = {}) {
  const { rmin = 40, rmax = 150, a = .16, drift = [7, -4] } = o, r = rng(seed);
  g.save();
  for (let i = 0; i < n; i++) {
    const rr = rmin + (rmax - rmin) * Math.pow(r(), 1.6), sp = .5 + r(), ph = r() * TAU, c = cols[i % cols.length];
    const x = box[0] + ((r() * box[2] + t * drift[0] * sp) % box[2] + box[2]) % box[2], y = box[1] + ((r() * box[3] + t * drift[1] * sp) % box[3] + box[3]) % box[3];
    g.globalAlpha = a * (.5 + .5 * Math.sin(t * .35 * sp + ph)) * (.5 + r() * .5) + a * .25; g.fillStyle = c;
    g.beginPath(); g.arc(x, y, rr, 0, TAU); g.fill();
  }
  g.restore();
}

// ---------------------------------------------------------------- say
// A spoken line without a bubble: the text and a short curved tick that points toward the speaker.
//   side 'l' | 'r' : the tick hangs under the left or right end of the text and leans toward the speaker
//   k 0..1 : pop-in
export function say(g, s, x, y, o = {}) {
  const { size = 44, weight = 700, fill: f = '#ffffff', side = 'l', k = 1, tick = null } = o;
  if (k <= 0) return 0;
  g.save(); g.translate(x, y); g.scale(k, k); g.translate(-x, -y);
  const w = text(g, s, x, y, { size, weight, fill: f, alpha: clamp(k * 2) });
  const sx = side === 'l' ? x - w / 2 + size * .55 : x + w / 2 - size * .55, d = side === 'l' ? -1 : 1, y0 = y + size * .78;
  stroke(g, P.curve([[sx, y0], [sx + d * size * .04, y0 + size * .34], [sx + d * size * .2, y0 + size * .62], [sx + d * size * .46, y0 + size * .78]], 1.1), tick || f, Math.max(5, size * .13));
  g.restore(); return w;
}

// ---------------------------------------------------------------- plate
// Label plate with a pointer notch. notch: 'd' (points down) | 'u' | null.  Type is at least 30 px.
//   bg, fg    colours (use textOn(bg) from world.js for a legible fg)      k  0..1 pop
//   rect      true: square corners (a plate that sits in a frame corner)
export function plate(g, s, x, y, o = {}) {
  const { size = 38, bg = '#ff3d77', fg = '#ffffff', notch = 'd', k = 1, weight = 700, rect = false, padX = .75, padY = .55 } = o;
  if (k <= 0) return 0;
  g.save(); g.font = `${weight} ${size}px ${K.FONT}`;
  const tw = g.measureText(s).width, w = tw + size * padX * 2, h = size * (1 + padY * 2), ny = size * .5;
  g.translate(x, y); g.scale(k, k);
  g.beginPath();
  if (rect) g.rect(-w / 2, -h / 2, w, h); else g.roundRect(-w / 2, -h / 2, w, h, h * .12);
  if (notch === 'd') { g.moveTo(-ny, h / 2 - 1); g.lineTo(0, h / 2 + ny * .9); g.lineTo(ny, h / 2 - 1); g.closePath(); }
  if (notch === 'u') { g.moveTo(-ny, -h / 2 + 1); g.lineTo(0, -h / 2 - ny * .9); g.lineTo(ny, -h / 2 + 1); g.closePath(); }
  g.fillStyle = bg; g.fill();
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, size * .04);
  g.restore(); return w;
}

// ---------------------------------------------------------------- dial
// A round dial. Hands are { a, len, w, c } with a in turns (0 = up, .25 = right), len and w as fractions of r.
//   bezel  ring colour (the owner's colour: it says whose clock this is)   face, band  face colour and its shadow band
//   ticks  number of ticks (0 = none); every (ticks/4)th tick is longer
export function dial(g, x, y, r, o = {}) {
  const { bezel = '#ff2e88', face = '#fffbea', band = '#f6e88a', ticks = 12, tickC = '#2a1470', hands = [], pivot = null, bw = .15, k = 1 } = o;
  if (k <= 0) return;
  g.save(); g.translate(x, y); g.scale(k, k); g.translate(-x, -y);
  K.solid(g, P.circle(x, y, r * (1 + bw)), { fill: bezel, dark: [r * .05, r * .07], lite: [-r * .04, -r * .05] });
  K.solid(g, P.circle(x, y, r), { fill: face, dark: [r * .045, r * .06, band] });
  for (let i = 0; i < ticks; i++) {
    const a = i / ticks * TAU - Math.PI / 2, major = ticks >= 4 && i % Math.max(1, ticks / 4) === 0, r0 = r * (major ? .72 : .8), r1 = r * .9;
    stroke(g, P.curve([[x + r0 * Math.cos(a), y + r0 * Math.sin(a)], [x + r1 * Math.cos(a), y + r1 * Math.sin(a)]]), tickC, r * (major ? .06 : .04));
  }
  for (const h of hands) {
    const a = h.a * TAU - Math.PI / 2, L = h.len * r, tail = r * .12;
    stroke(g, P.curve([[x - tail * Math.cos(a), y - tail * Math.sin(a)], [x + L * Math.cos(a), y + L * Math.sin(a)]]), h.c || tickC, (h.w || .08) * r);
  }
  fill(g, P.circle(x, y, r * .09), pivot || bezel);
  g.restore();
}

// ---------------------------------------------------------------- timeline
// stops: [{ k: 0..1 along the line, label, c: colour, [fg] }, ...]. prog 0..1 draws the line left to right.
export function timeline(g, o = {}) {
  const { x0 = 360, x1 = 1560, y = 560, stops = [], prog = 1, w = 14, dot = 24, size = 38, labelDy = -90, t = 0 } = o;
  const p1 = lerp(x0, x1, prog);
  if (stops.length) {
    const grad = g.createLinearGradient(x0, 0, x1, 0); stops.forEach(s => grad.addColorStop(clamp(s.k), s.c));
    g.save(); g.beginPath(); g.rect(x0 - 40, y - 60, p1 - x0 + 40, 120); g.clip(); stroke(g, P.curve([[x0, y], [x1, y]]), grad, w); g.restore();
  }
  for (const s of stops) {
    const sx = lerp(x0, x1, s.k), kk = seg(prog, s.k - .08, s.k);
    if (kk <= 0) continue;
    plate(g, s.label, sx, y + labelDy, { size, bg: s.c, fg: s.fg || '#ffffff', notch: 'd', k: K.back(kk) });
    g.save(); g.translate(sx, y); g.scale(K.back(kk), K.back(kk)); fill(g, P.circle(0, 0, dot), '#ffffff'); fill(g, P.circle(0, 0, dot * .55), s.c); g.restore();
  }
}

// ---------------------------------------------------------------- arrow, axes, trace
// arrow: from (x0, y0) to (x1, y1); k 0..1 grows it. head: size of the head in px.
export function arrow(g, x0, y0, x1, y1, c = '#ffffff', w = 10, o = {}) {
  const { head = w * 2.6, k = 1 } = o; if (k <= 0) return;
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0) * k, ex = x0 + L * Math.cos(a), ey = y0 + L * Math.sin(a);
  if (L > head * .8) stroke(g, P.curve([[x0, y0], [ex - head * .6 * Math.cos(a), ey - head * .6 * Math.sin(a)]]), c, w);
  const px = -Math.sin(a), py = Math.cos(a), bx = ex - head * Math.cos(a), by = ey - head * Math.sin(a);
  fill(g, P.poly([[ex, ey], [bx + px * head * .55, by + py * head * .55], [bx - px * head * .55, by - py * head * .55]], head * .12), c);
}
// axes: origin (x, y), width w to the right, height h upward. Labels are drawn at the arrow tips.
export function axes(g, x, y, w, h, o = {}) {
  const { c = '#ffffff', lw = 8, xl = '', yl = '', size = 34, k = 1 } = o;
  arrow(g, x, y, x + w, y, c, lw, { k }); arrow(g, x, y, x, y - h, c, lw, { k });
  if (xl) text(g, xl, x + w, y + size * 1.2, { size, weight: 600, fill: c, align: 'right', alpha: k });
  if (yl) text(g, yl, x + size * .6, y - h - size * .2, { size, weight: 600, fill: c, align: 'left', alpha: k });
}
// trace: draw a polyline from its start up to fraction k of its length. A flat pill-ended line, no outline.
export function trace(g, pts, c, w = 10, k = 1) {
  if (k <= 0) return; const seglen = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seglen.push(d); tot += d; }
  let left = tot * clamp(k); const out = [pts[0]];
  for (let i = 1; i < pts.length && left > 0; i++) { const d = seglen[i - 1]; if (left >= d) { out.push(pts[i]); left -= d; } else { const f = left / d; out.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); left = 0; } }
  if (out.length > 1) stroke(g, g2 => { g2.moveTo(out[0][0], out[0][1]); for (let i = 1; i < out.length; i++) g2.lineTo(out[i][0], out[i][1]); }, c, w);
}
