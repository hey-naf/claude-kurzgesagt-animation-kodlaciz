// worlds : a swatch book for the colour worlds and the v1.5 helpers (not part of any film).
// One shot per starter world, then one shot each for the data stage, a spoken line and a diagram.
import * as K from '/engine/src/kit.js';
import * as Wd from '/engine/src/world.js';
import * as X from '/engine/src/extras.js';
import { person } from '/engine/src/figure.js';
const { W, H, P, fill, rgba, text, pop, seg } = K;

export const ORDER = ['space', 'dusk', 'danger', 'body', 'heat', 'deep', 'history', 'daylight', 'stage', 'lilac', 'card'];

function strip(g, w, y) {                                              // the world's colours as a row of swatches
  const cols = [...w.wall, w.tones.deep, w.tones.base, w.tones.mid, w.tones.light, w.accent, w.ink, w.glow];
  const sz = 64, gap = 14, x0 = W / 2 - (cols.length * (sz + gap) - gap) / 2;
  cols.forEach((c, i) => { K.solid(g, P.rrect(x0 + i * (sz + gap), y, sz, sz, 16), { fill: c, dark: [3, 5, K.dark(c, .25)] }); });
}

export function showcase(g, t, u, name) {
  const w = Wd.use(Wd.get(name)), dur = u.dur;
  Wd.paint(g, w);
  if (w.grid) X.gridStage(g, t, { line: w.tones.light, glowC: w.glow, horizon: 700 });
  if (w.mode === 'dark') K.stars(g, 11, 220, u.T, [0, 0, W, 760]);
  if (w.mode === 'light' && name !== 'card') X.bokeh(g, 5, 14, u.T, [0, 0, W, H], [w.glow, w.tones.light, w.tones.mid], { a: .2 });
  if (w.mode === 'mid') X.bokeh(g, 9, 9, u.T, [0, 0, W, H], [w.tones.light, w.glow], { a: .09, rmin: 60, rmax: 190 });
  K.motes(g, 3, 40, u.T, [0, 0, W, H], w.mode === 'light' ? w.tones.deep : w.glow, .5, 3);

  const cx = 1330, cy = 440, R = 235 + 8 * Math.sin(t * 1.2);               // a hero object
  if (w.mode !== 'light') K.glow(g, cx, cy, R * 1.9, w.glow, .35);
  K.solid(g, P.circle(cx, cy, R), { fill: w.tones.base, dark: [R * .16, R * .2], lite: [-R * .12, -R * .14], sheen: [cx - R * .3, cy - R * .35, R * .8, w.glow, w.mode === 'light' ? .12 : .22] });
  K.solid(g, P.circle(cx + R * .32, cy + R * .1, R * .3), { fill: w.tones.mid, dark: [R * .05, R * .07], lite: [-R * .04, -R * .05] });
  K.solid(g, P.circle(cx - R * .38, cy - R * .22, R * .16), { fill: w.tones.light, dark: [R * .03, R * .04] });

  const k = pop(t, .15);                                                // a person, coloured from the world
  g.save(); g.translate(560, 0); g.scale(k, k); g.translate(-560, 0);
  person(g, { x: 560, y: 290, s: 1.3, c: { skin: '#ffb08a', hair: w.ink, top: w.tones.mid, bottom: K.mix(w.tones.base, w.ink, .3), shoe: w.ink, cheek: '#ff7a8a' }, pose: { handL: [-70, 150], handR: [70, 150], breath: .5 + .5 * Math.sin(t * 2) }, head: { look: [.3, -.1], mouth: 'smile', hair: 'bob', blink: t % 2.4 < .12 ? 1 : 0 } });
  g.restore();

  X.plate(g, K.toUpper(name), 960, 120, { bg: w.accent, fg: Wd.textOn(w.accent, w.ink), size: 48, notch: null, k: pop(t, .05) });
  text(g, w.note, 960, 890, { size: 34, weight: 600, fill: w.mode === 'light' ? w.ink : '#ffffff', alpha: seg(t, .25, .6) });
  strip(g, w, 950);
  return { vig: w.mode === 'dark' ? .14 : 0 };
}

export function stage(g, t, u) {                                       // data stage: grid, two clocks, a timeline
  const w = Wd.use(Wd.get('stage'));
  Wd.paint(g, w); X.gridStage(g, t, { line: '#8fa6ff', glowC: '#7ff0ff', horizon: 690 });
  const yr = u.T * .35, k = pop(t, .1);
  X.dial(g, 700, 290, 120, { bezel: '#ff2e88', k, hands: [{ a: yr % 1, len: .72, w: .08 }] });
  X.dial(g, 1220, 290, 120, { bezel: '#39d7ff', k: pop(t, .25), hands: [{ a: (yr * .6) % 1, len: .72, w: .08 }] });
  X.plate(g, 'YOU', 700, 500, { bg: '#ff2e88', fg: '#ffffff', size: 34, notch: null, k });
  X.plate(g, 'SISTER', 1220, 500, { bg: '#39d7ff', fg: '#1b0f52', size: 34, notch: null, k: pop(t, .25) });
  X.timeline(g, { x0: 420, x1: 1500, y: 860, labelDy: -100, prog: K.eio(seg(t, .3, 1.5)), stops: [
    { k: 0, label: '0 YEARS', c: '#ffb02e', fg: '#1b0f52' }, { k: .5, label: '5 YEARS', c: '#ff3d77' }, { k: 1, label: '10 YEARS', c: '#a064ff' }] });
  return { vig: 0 };
}

export function speech(g, t, u) {                                      // a spoken line: text and a tick, no bubble
  const w = Wd.use(Wd.get('body'));
  Wd.paint(g, w); X.bokeh(g, 21, 16, u.T, [0, 0, W, H], [w.tones.light, w.glow], { a: .1 });
  K.motes(g, 6, 50, u.T, [0, 0, W, H], w.glow, .5, 3);
  person(g, { x: 760, y: 360, s: 1.7, c: { skin: '#a8623a', hair: '#1a0d10', top: '#ffb02e', bottom: '#2a5fa8', shoe: w.ink, cheek: '#7a3a22' }, pose: { handL: [-90, 140], handR: [100, 120], breath: .5 + .5 * Math.sin(t * 2) }, head: { look: [.2, 0], mouth: t % 1 < .5 ? 'open' : 'small', hair: 'short' } });
  X.say(g, 'All good!', 980, 210, { size: 56, side: 'l', k: pop(t, .2) });
  X.say(g, 'Never gonna find me!', 1330, 520, { size: 52, side: 'r', k: pop(t, .8) });
  X.arrow(g, 1500, 820, 1500 + 220 * K.eout(seg(t, .5, 1.2)), 820, '#ffffff', 12, { k: 1 });
  return { vig: .1 };
}

export function diagram(g, t, u) {                                     // flat card: axes, two traces, arrows, plates
  const w = Wd.use(Wd.get('card'));
  Wd.paint(g, w);
  const a = K.eio(seg(t, .2, 1.6)), ox = 330, oy = 900;
  X.axes(g, ox, oy, 1180, 740, { c: '#2a1470', xl: 'SPACE', yl: 'TIME', k: K.eout(seg(t, 0, .5)) });
  X.trace(g, [[ox, oy], [ox, oy - 700]], '#ff2e88', 14, a);                                                     // stays home
  X.trace(g, [[ox, oy], [ox + 520, oy - 300], [ox, oy - 700]], '#39d7ff', 14, a);                              // goes out and back
  X.plate(g, 'YOU', ox + 120, oy - 360, { bg: '#ff2e88', fg: '#ffffff', size: 34, notch: null, k: pop(t, 1.3) });
  X.plate(g, 'SISTER', ox + 520, oy - 390, { bg: '#39d7ff', fg: '#1b0f52', size: 34, notch: 'd', k: pop(t, 1.4) });
  X.arrow(g, 1000, 720, 1500, 720, '#2a1470', 12, { k: K.eout(seg(t, .8, 1.6)) });
  X.dial(g, 1500, 300, 110, { bezel: '#ff2e88', hands: [{ a: u.T * .35 % 1, len: .72, w: .08 }, { a: u.T * .035 % 1, len: .5, w: .1 }], k: pop(t, .4) });
  X.plate(g, '10 YEARS', 1500, 560, { bg: '#ffd23f', fg: '#1b0f52', size: 40, notch: 'u', k: pop(t, 1.5) });
  return { vig: 0 };
}
