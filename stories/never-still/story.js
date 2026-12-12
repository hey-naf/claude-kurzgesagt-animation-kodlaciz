// story.js : "Never Still" (You Never Stand Still), a 40-second hook in the flat-vector explainer look.
// One file per scene; this file is the edit: which scene plays when, when each line is spoken, where the sounds fall.
// Narration is supplied per project and is not shipped: the line files voice/lines/L01.wav … L10.wav are added by the
// user. Until they exist, the scenes still animate on the timings below and audio/mix.py warns and skips each line.
import * as room from './room.js';
import * as earth from './earth.js';
import * as orbit from './orbit.js';
import * as galaxy from './galaxy.js';
import * as counter from './counter.js';
import * as spiral from './spiral.js';
import * as title from './title.js';

export const DUR = 40, FPS = 30, NAME = 'never-still';
// [line id, second it starts]. The words are in voice/lines.json, the sound in voice/lines/<id>.wav.
export const LINES = [['L01', .7], ['L02', 3.7], ['L03', 6.4], ['L04', 11.48], ['L05', 16.86], ['L06', 22.15], ['L07', 27.6], ['L08', 30.8], ['L09', 34.9], ['L10', 37.9]];
const at = id => LINES.find(l => l[0] === id)[1];
// One scene flows into the next (a fast lens move or a shape that takes over the frame); only the title arrives on a
// hard cut. A scene starts about 0.4 s before its line, and holds its number on screen for 1.6 s after it pops.
export const SHOTS = [
  { id: 'room',    m: room,    t0: 0,     t1: 5.9,   say: ['L01', 'L02'] },   // the room: "you are sitting still. Or so you think."
  { id: 'earth',   m: earth,   t0: 5.9,   t1: 11.08, say: ['L03'] },          // the planet turns: 1,300 km/h
  { id: 'orbit',   m: orbit,   t0: 11.08, t1: 16.46, say: ['L04'] },          // it races round the Sun: 107,000 km/h
  { id: 'galaxy',  m: galaxy,  t0: 16.46, t1: 21.75, say: ['L05'] },          // the Sun moves through the galaxy: 230 km/s
  { id: 'counter', m: counter, t0: 21.75, t1: 27.35, say: ['L06'] },          // a live counter: 1,000 km by the end of the sentence
  { id: 'spiral',  m: spiral,  t0: 27.35, t1: 30.4,  say: ['L07'] },          // the corkscrew path: you never come back
  { id: 'room2',   m: { draw: room.draw2 }, t0: 30.4, t1: 36.7, say: ['L08', 'L09'] },   // the room again: no stop, no pause, no fixed point
  { id: 'title',   m: title,   t0: 36.7,  t1: 40,    say: ['L10'] },          // the title
];
const shot = id => SHOTS.find(s => s.id === id);

// Sound cues for audio/mix.py: { t, s (procedural fallback), sfx (library name), lvl, off, n, g, pan }
// This example keeps its original procedural cues; new projects should set sfx to a name in sfx/manifest.json.
export const CUES = [];
const cue = (t, s, o = {}) => CUES.push({ t: +t.toFixed(3), s, ...o });
for (const s of SHOTS.slice(1)) cue(s.t0, s.id === 'title' ? 'cut' : 'transition');
for (const id of ['room', 'room2']) for (let t = shot(id).t0 + 1; t < shot(id).t1 - .5; t++) cue(t, 'clock');   // the wall clock ticks
cue(at('L03') + .2, 'label', { n: 0, pan: -.2 });                      // the "You" pin
cue(at('L03') + 2.45, 'label', { n: 1, pan: .2 }); cue(at('L03') + 2.75, 'number', { pan: .3 });       // the arrow, then 1,300 km/h
cue(at('L04') + 1.4, 'label', { n: 0, pan: .5 }); cue(at('L04') + 2.75, 'number', { pan: .2 });        // the jet, then 107,000 km/h
cue(at('L05') + .28, 'label', { n: 0 }); cue(at('L05') + 1.6, 'label', { n: 2, pan: .2 }); cue(at('L05') + 2.75, 'number', { pan: .3 });   // pin, arc, 230 km/s
const KM0 = at('L06') - counter.LEAD;                                   // the counter starts a moment before its sentence
for (let k = 1; k < 20; k++) cue(KM0 + k * 50 / 230, 'tick', { n: k / 20, pan: -.4 + k * .04 });       // the counter: one tick every 50 km
cue(KM0 + 350 / 230, 'label', { n: 1, pan: -.3 }); cue(KM0 + 1000 / 230, 'flag');                  // reference marker, then the thousandth kilometre
cue(shot('spiral').t0 + .2, 'flyby', { d: shot('spiral').t1 - shot('spiral').t0 - .4 });
room.NOUN.forEach((x, i) => cue(at('L08') + x, 'label', { n: i, pan: .15 })); room.NONE.forEach(x => cue(at('L08') + x + .16, 'transition', { g: .45 }));
for (let i = 0; i < 11; i++) cue(shot('title').t0 + .42 + i * .04 + .34, 'letter', { n: i, pan: -.5 + i * .1 });   // each letter of NEVER STILL lands
cue(shot('title').t0 + 1.16, 'title');

export function frame(g, t, ctx) {
  const s = SHOTS.find(s => t < s.t1) || SHOTS[SHOTS.length - 1];
  return s.m.draw(g, t - s.t0, { dur: s.t1 - s.t0, T: t, fps: ctx.fps, say: s.say.map(id => at(id) - s.t0) });
}
