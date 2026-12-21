// worlds : swatch book for the colour worlds and v1.5 helpers. Not a film: a bench to look at palettes and helpers.
import { ORDER, showcase, stage, speech, diagram } from './scenes.js';
export const FPS = 30, NAME = 'worlds', SEG = 2.4;
export const LINES = [], CUES = [];
const mods = [...ORDER.map(n => ({ draw: (g, t, u) => showcase(g, t, u, n) })), { draw: stage }, { draw: speech }, { draw: diagram }];
export const SHOTS = mods.map((m, i) => ({ id: i < ORDER.length ? ORDER[i] : ['stage', 'speech', 'diagram'][i - ORDER.length], m, t0: i * SEG, t1: (i + 1) * SEG, say: [] }));
export const DUR = SHOTS.length * SEG;
export function frame(g, t, ctx) {
  const s = SHOTS.find(s => t < s.t1) || SHOTS[SHOTS.length - 1];
  return s.m.draw(g, t - s.t0, { dur: s.t1 - s.t0, T: t, fps: ctx.fps, say: [] });
}
