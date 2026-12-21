// world.js : colour worlds. Each scene picks the palette that fits its place and mood.
//
// A *world* is the colour environment of one location or mood: a backdrop gradient, the ink and glow colours that
// shadows and lights lean to, four object tones, and one accent. The film is not tied to a single palette: a launch
// pad at dusk, the inside of a body and a data stage can each have their own world. What stays fixed across worlds is
// the *meaning* colours of the film (who is pink, what a yellow plate is): those are set in the style lock and are
// never part of a world.
//
// Use:
//   import * as K from '/engine/src/kit.js';
//   import * as Wd from '/engine/src/world.js';
//   const w = Wd.get('dusk');                       // a starter world,  or
//   const w2 = Wd.make({ hue: 168, mood: 'calm', mode: 'dark' });   // a new one from a hue and a mood
//   Wd.use(w);                                      // sets K.pal.ink / K.pal.glow for dark() and lite()
//   Wd.paint(g, w);                                 // the backdrop gradient
//   const warnings = Wd.check(w);                   // [] when the world passes the guardrails
//
// The starter worlds are examples, not a menu: change any hex, or build your own with make(). Only the guardrails in
// check() are rules (they are the lessons in STYLE-GUIDE.md section 5 written as numbers).
import * as K from './kit.js';

// ---------------------------------------------------------------- colour maths
export function hsl(h, s, l) {                                          // degrees, 0..1, 0..1 -> '#rrggbb'
  h = ((h % 360) + 360) % 360; const a = s * Math.min(l, 1 - l);
  const f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return K.hex([f(0) * 255, f(8) * 255, f(4) * 255]);
}
export function toHsl(c) {                                              // '#rrggbb' -> [deg, 0..1, 0..1]
  const [r, g, b] = K.rgb(c).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
export function luminance(c) {                                          // relative luminance, WCAG
  const [r, g, b] = K.rgb(c).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
  return .2126 * r + .7152 * g + .0722 * b;
}
export function contrast(a, b) { const A = luminance(a), B = luminance(b); return (Math.max(A, B) + .05) / (Math.min(A, B) + .05); }
export const textOn = (bg, dark = '#1b0f52', light = '#ffffff') => contrast(bg, light) >= contrast(bg, dark) ? light : dark;   // legible type colour for a plate

// ---------------------------------------------------------------- starter worlds (hand-tuned; copy and change freely)
// wall: backdrop stops, top -> bottom.  mode: 'dark' (glowing, very dark wall), 'mid' (saturated mid-dark gradient),
// 'light' (flat bright, no glow). tones: deep < base < mid < light, for objects. accent: the one contrasting pop colour.
export const WORLDS = {
  space:    { mode: 'dark',  wall: ['#070628', '#100d47', '#14105a'], ink: '#1b0f52', glow: '#fff6c9', tones: { deep: '#1b1568', base: '#2a1f92', mid: '#4c3ad0', light: '#a99bff' }, accent: '#ff2e88', note: 'space, night, the cosmic scale; the default look of the example film' },
  dusk:     { mode: 'mid',   wall: ['#1d0d4a', '#6a2a78', '#e0703c'], ink: '#2a0f4a', glow: '#ffe0a8', tones: { deep: '#4a1a78', base: '#a0408f', mid: '#f0705a', light: '#ffc27a' }, accent: '#2fd6c9', note: 'beginnings and endings, places on Earth, calm with a little ache' },
  danger:   { mode: 'mid',   wall: ['#2b0a1c', '#8c1c1c', '#ee4a1c'], ink: '#3a0c1c', glow: '#ffd9a0', tones: { deep: '#4a0f26', base: '#c42a1e', mid: '#ff7a2a', light: '#ffc27a' }, accent: '#ffd23f', note: 'threat, disease, war, things going wrong' },
  body:     { mode: 'mid',   wall: ['#001f2a', '#03404a', '#0b7a80'], ink: '#032a33', glow: '#d9fff2', tones: { deep: '#04323d', base: '#0b6b75', mid: '#19a7a0', light: '#7fe6d0' }, accent: '#ff7a45', note: 'inside a body, cells, microscopic and wet places' },
  heat:     { mode: 'light', wall: ['#ef6a0a', '#ffa21c', '#ffe27a'], ink: '#7a2a00', glow: '#fffbe0', tones: { deep: '#c2480a', base: '#f58a12', mid: '#ffb83a', light: '#fff0a0' }, accent: '#6b1a5a', note: 'heat, pressure, desert, furnace; warm and almost flat' },
  deep:     { mode: 'mid',   wall: ['#0b3d16', '#3f9a10', '#2cc9a0'], ink: '#0a2e1a', glow: '#f4ffb4', tones: { deep: '#0e4a1c', base: '#1c8a3a', mid: '#a6e22a', light: '#e6ff7a' }, accent: '#ffe53a', note: 'alien oceans, jungles, the unknown and the living' },
  history:  { mode: 'mid',   wall: ['#33081f', '#661a3a', '#a64a2c'], ink: '#2a0a22', glow: '#ffd7a8', tones: { deep: '#4a1030', base: '#8a2850', mid: '#e08a4a', light: '#ffd0a0' }, accent: '#ff3d77', note: 'the past, interiors with old light, offices and archives' },
  daylight: { mode: 'light', wall: ['#27d4f2', '#86e8ee', '#fff4a8'], ink: '#14506e', glow: '#ffffff', tones: { deep: '#1d8fb0', base: '#3fc6c0', mid: '#8ee08a', light: '#e8ffb0' }, accent: '#ff7a3d', note: 'a good place, optimism, daytime nature' },
  stage:    { mode: 'mid',   wall: ['#00b8f0', '#1b2bd8', '#180c78'], ink: '#0a0a50', glow: '#aaf6ff', tones: { deep: '#14106e', base: '#3a44f0', mid: '#8a5cff', light: '#c4d4ff' }, accent: '#ff3d77', note: 'data, timelines, comparisons: pair with gridStage() in extras.js', grid: true },
  lilac:    { mode: 'light', wall: ['#8a6ae6', '#b9a2ff', '#dccfff'], ink: '#2a1470', glow: '#fff0ff', tones: { deep: '#4a2fb0', base: '#8a5be0', mid: '#c08cf0', light: '#efe0ff' }, accent: '#2fd6a8', note: 'interiors of friendly machines and aliens, laboratories' },
  card:     { mode: 'light', wall: ['#fffbc8', '#fffbc8', '#fffbc8'], ink: '#1b0f52', glow: '#fff6c9', tones: { deep: '#2a1470', base: '#6a3cff', mid: '#ff5a9a', light: '#ffc21f' }, accent: '#ff2e88', note: 'flat information cards: no glow, no gradient, no vignette; objects use saturated tones on the cream' },
};
export const get = name => { const w = WORLDS[name]; if (!w) throw new Error(`unknown world: ${name}`); return { name, ...w }; };

// ---------------------------------------------------------------- make: a world from a hue and a mood
// hue: 0..360 of the main colour.  mode: 'dark' | 'mid' | 'light'.
// mood: 'calm' (quiet, low contrast) | 'tense' (high contrast, hot accent) | 'wonder' (bright glow, wide hue sweep) | 'warm' (soft, close hues)
export function make({ hue = 250, mood = 'calm', mode = 'dark', name = 'custom', accentHue = null } = {}) {
  const M = { calm: { s: .55, sweep: 14, gl: .84, ac: 150 }, tense: { s: .72, sweep: -22, gl: .80, ac: 180 }, wonder: { s: .82, sweep: 34, gl: .92, ac: 165 }, warm: { s: .6, sweep: 8, gl: .86, ac: 190 } }[mood] || { s: .6, sweep: 14, gl: .85, ac: 160 };
  const L = { dark: [.07, .11, .16], mid: [.13, .24, .40], light: [.62, .78, .92] }[mode];
  const s = M.s * (mode === 'light' ? 1.15 : 1), h2 = hue + M.sweep, h3 = hue + M.sweep * 2;
  const wall = [hsl(hue, s, L[0]), hsl(h2, s, L[1]), hsl(h3, s, L[2])];
  const ink = hsl(hue - 4, Math.min(.85, s + .12), .12);
  const glowHue = mode === 'light' ? hue + 40 : (hue > 160 && hue < 300 ? 48 : hue + 8);             // cool worlds glow warm, warm worlds glow with themselves
  const glow = mode === 'light' ? '#ffffff' : hsl(glowHue, .92, M.gl);
  const ts = Math.min(.9, s + .12);
  const tones = { deep: hsl(hue, ts, .20), base: hsl(h2, ts, .34), mid: hsl(h2, ts, .50), light: hsl(h3, Math.min(.95, ts + .1), .72) };
  const accent = hsl(accentHue == null ? hue + M.ac : accentHue, .85, mode === 'light' ? .52 : .60);
  return { name, mode, wall, ink, glow, tones, accent, note: `${mood} ${mode} world, hue ${hue}` };
}

// blend two worlds (k = 0..1): for a mood that shifts inside one scene
export function blend(a, b, k) {
  const m = (x, y) => K.mix(x, y, k);
  return { name: `${a.name}>${b.name}`, mode: k < .5 ? a.mode : b.mode, wall: a.wall.map((c, i) => m(c, b.wall[i])), ink: m(a.ink, b.ink), glow: m(a.glow, b.glow),
    tones: Object.fromEntries(Object.keys(a.tones).map(n => [n, m(a.tones[n], b.tones[n])])), accent: m(a.accent, b.accent), grid: k < .5 ? a.grid : b.grid };
}

// ---------------------------------------------------------------- using a world
export function use(w) { K.pal.ink = w.ink; K.pal.glow = w.glow; return w; }               // call at the start of a scene's draw()
export function paint(g, w) { K.backdrop(g, ...w.wall); }                                  // the backdrop gradient (a flat world has three equal stops)

// ---------------------------------------------------------------- guardrails: the lessons of STYLE-GUIDE.md section 5 as checks
// Returns a list of problems (empty = fine). These are the only rules on a world; hue, mood and contrast of hue are yours.
export function check(w) {
  const bad = [], lum = luminance, mid = w.wall[1];
  if (w.mode === 'dark' && lum(w.wall[0]) > .02) bad.push('dark world: the top of the wall is not genuinely dark (reference: 32-36% of pixels below 0.08 brightness)');
  if (w.mode === 'dark' && lum(w.wall[2]) > .05) bad.push('dark world: the bottom of the wall is too bright for a glowing look');
  if (w.mode === 'light' && lum(mid) < .35) bad.push('light world: the wall is too dark for a flat, bright scene');
  if (w.mode === 'mid' && (lum(mid) > .25 || lum(mid) < .012)) bad.push('mid world: the middle of the wall should be a saturated mid-dark colour');
  for (const [n, c] of Object.entries({ ...w.tones, accent: w.accent })) { const [, s] = toHsl(c); if (s < .22) bad.push(`${n} is grey (saturation ${s.toFixed(2)}): use a tinted tone, never grey or black fills`); }
  if (w.mode !== 'light' && contrast(w.glow, mid) < 3) bad.push('glow colour barely separates from the wall: lights will not read');
  if (Math.max(...Object.values(w.tones).map(c => contrast(c, mid))) < 2.2) bad.push('no object tone separates from the wall (contrast < 2.2): objects are told apart by colour alone, there are no outlines');
  if (lum(w.ink) >= lum(w.tones.deep)) bad.push('ink must be darker than the deep tone, or shadows will not show');
  const hues = new Set(Object.values(w.tones).concat(w.accent).map(c => Math.round(toHsl(c)[0] / 15)));
  if (hues.size > 6) bad.push('too many hue families in the object tones: keep 3-5 tones per scene');
  return bad;
}
