---
name: kurzgesagt-explainer
description: Creates 16:9 films in a flat-vector explainer style (unoutlined shapes, hand-drawn light on dark backgrounds, flat information cards on light backgrounds, a colour world chosen per scene from its place and mood; measured from the look of the Kurzgesagt – In a Nutshell channel). Uses Canvas 2D only and captures frames individually. Use when the user asks for a "vector-style video," a "Kurzgesagt-style explainer animation," a "hook in this style," or a new story for the `kurzgesagt-explainer` engine.
---

# kurzgesagt-explainer

Everything is drawn in code on a single 2D canvas. Units are pixels in a 1920 × 1080 frame. A story is a function that draws the frame for a given time: the same time always produces the same frame. Puppeteer calls `window.render(t)` for every frame and sends the PNGs to ffmpeg. Remotion is not needed; there is no real-time clock.

Borrow the style, not the characters. Do not draw the channel's birds, ducks, or logo; they are intentionally not included in the kit.

## Files

- `engine/src/main.js`: loads `stories/<story>/story.js`, draws the frame at time `t`, then applies the finishing pass (`finish`). Loads all five font weights before the first frame.
- `engine/src/kit.js`: the visual language. Timing, color, paths, `solid`, light, camera and layers, type and labels, finishing pass. See the API below.
- `engine/src/figure.js`: human (`person`, `head`), cat (`cat`), and two-bone arm and leg solver (`ik`).
- `engine/src/world.js`: **colour worlds** (v1.5). Each scene picks the palette that fits its place and mood: starter worlds, `make()` for new ones, `check()` for the guardrails, `use()` and `paint()` to apply one. See "Palette freedom" below.
- `engine/src/extras.js`: data-stage and diagram helpers (v1.5): `gridStage`, `bokeh`, `say`, `plate`, `dial`, `timeline`, `arrow`, `axes`, `trace`.
- `engine/render.mjs`: frame-by-frame capture, contact sheets, `cues.json`, audio muxing, and an opt-in resumable frame cache.
- `engine/serve.mjs`: local server and live preview.
- **`engine/audio/mix.py`:** per-line voice placement with conservative dead-air trim, library-first SFX, procedural fallback for genuine gaps, an SFX policy report, and loudness normalization. Music and ambience are disabled by default; add only a project-specific, user-approved bed. The repo-root `sfx/` folder is the preferred effect pool (`sfx/manifest.json`); a cue selects a recording with `sfx: "name"`. Procedural synthesis is used only when that sound is absent.
- `stories/never-still/`: example. `story.js` assembles the film; each scene is a separate file (`room.js`, `earth.js`, `orbit.js`, `galaxy.js`, `counter.js`, `spiral.js`, `title.js`). `SCRIPT.md` is the written version of the film; `voice/` contains the narration text, recording notes, and original timing data.
- `stories/playground/`: a small workbench for testing the kit (figures, labels, a halo). It is not part of the film.
- `stories/worlds/`: a swatch book (v1.5): every starter world on one hero shot, plus a data stage with two dials and a timeline, a spoken line, and a diagram card. Render its stills to see what a world or a helper looks like before using it. It is not part of any film.
- `STYLE-GUIDE.md`: measured rules and checklist (section 5b: palette freedom; section 15: a second sample by inspection). Read it before drawing.

## Rendering a video

```bash
cd engine
node render.mjs <story> --stills=2,9.5,15              # contact sheet first, every time
node render.mjs <story> --cues                         # audio/cues.json: audio cues, line and shot timings
python audio/mix.py ../stories/<story>                 # voice + effects -> audio/mix.wav (music silent by default)
node render.mjs <story> --name=<story>_v1             # 1920x1080, FPS from story.js
node render.mjs <story> --resume --name=<story>_v1     # resumable frame cache, then encode
```

On a machine that runs as root (a container, a sandbox) set `NO_SANDBOX=1` so Chrome starts, and point `CHROME_PATH` at the Chrome binary.

Other options: `--scale=0.5` (draft), `--from=10 --to=16` (a segment), `--cols=4`, `--crf=16`, `--resume`, `--cacheonly`, `--frames=DIR`. Live preview: `node serve.mjs`, then `/engine/index.html?story=<story>&t=12`.

`--resume` is opt-in. It writes global frame numbers to `out/frames_full/` (or `frames_x<scale>/`), writes each PNG through a `.tmp` file and an atomic rename, skips frames that already exist, and encodes only after the set is complete. A `.cache.json` fingerprint covers the story files and render settings; a changed scene or `--from`/`--to`/`--scale` refuses the old cache instead of mixing stale frames. `--cacheonly` fills the cache and exits; `--frames=DIR` chooses a different cache.

### Workflow

1. **Text.** Write according to the recipe at the end of `analysis/script.md`. Put lines in `voice/lines.json`. Record the source for every number in `SCRIPT.md`.
2. **Audio.** Use the narration supplied for the project. Generate or re-record it only when explicitly requested. The user supplies one WAV per sentence; keep each sentence as its own file in `voice/lines/L01.wav` … Never concatenate them into a single `voiceover.wav`. Trim only dead air outside the sentence, then measure every file.
3. **`story.js`.** Put each line's start time in `LINES` and the shots in `SHOTS`. Calculate timings from that project's measured durations: a shot may start before its line; keep key information on screen long enough to read. Choose the gaps between sentences from the actual trimmed durations.
4. **Scenes, one at a time.** Keep each scene in its own file. Finish one first and use it as the model for the others.
5. **Frames.** Use `--stills` to inspect just after every beat and the first and last frame of every shot. Full-size frames are in `out/stills/`; inspect those, not just the small contact sheet.
6. **Mix.** Run `--cues`, then `mix.py` for a quick pass, or `mix.py --strict` for a new project after curating library cues. Read its output: loudness, true peak, and `audio/sfx-report.txt`. The bundled 40-second example predates the whoosh rule and will report violations by design; a new project must pass `--strict`. It does not add music or ambience by default.
7. **Render.** Use `--resume` for any render that could outlast a turn.
8. **Measure and compare.** Ranges are in `STYLE-GUIDE.md` and `analysis/visuals.md`. Measurement tools are not included; measurement data is in `analysis/data/`. Definitions are in `analysis/visuals.md` ("How we measured") and section 14 of the style guide. Use the same definitions for your own measurements, or at least apply the checklist to full-size frames.

## Scene module contract

```js
// stories/<story>/story.js
import * as room from './room.js';
export const DUR = 40, FPS = 30, NAME = 'story';
export const LINES = [['L01', .7], ['L02', 3.7]];                 // [line ID, start time in seconds]
const at = id => LINES.find(l => l[0] === id)[1];
export const SHOTS = [{ id: 'room', m: room, t0: 0, t1: 5.9, say: ['L01', 'L02'] }];
export const CUES = [];                                            // audio cues: { t, s, n, g, pan, d }
export function frame(g, t, ctx) {
  const s = SHOTS.find(s => t < s.t1) || SHOTS[SHOTS.length - 1];
  return s.m.draw(g, t - s.t0, { dur: s.t1 - s.t0, T: t, fps: ctx.fps, say: s.say.map(id => at(id) - s.t0) });
}
```

```js
// stories/<story>/<scene>.js
import * as K from '/engine/src/kit.js';
export function draw(g, t, u) {
  K.pal.ink = '#1b0f52'; K.pal.glow = '#fff6c9';                   // each scene sets its own ink and glow colors (or pick a world: Wd.use(Wd.get('dusk')))
  const SAY = u.say[0];                                            // line start, in shot time
  const NUM = SAY + 2.75;                                          // time the number is spoken, read from the recording
  const OUT = u.dur - .45, OFF = OUT - .18;                        // exit motion; labels leave before it
  // ... drawing ...
  return { vig: 0 };
}
```

| Name | Meaning |
|---|---|
| `g` | 2D canvas context, scaled to 1920 × 1080 units |
| `t` | Shot-local time: seconds elapsed since the shot began |
| `u.dur` | Shot duration (`t1 − t0`) |
| `u.say` | Start times of the shot's lines, in shot time. `u.say[0]` is the first line |
| `u.T` | Film time. Use for things that should not restart at a cut, such as star twinkle or drift |
| `u.fps` | Frame rate |
| returned `vig`, `vigColor` | Finishing-pass vignette strength (0 = none) and color |
| returned `grain` | Finishing-pass grain (0 = none). The example film does not use it |

Rules:

- **Calculate named beats** from `u.say` and `u.dur`: `const NUM = u.say[0] + 2.75`. Do not hard-code absolute film times in a scene. When audio is re-recorded, only `story.js` should need to change.
- **Do not retain state between frames.** Contact sheets jump between times. Use `rng(seed)` and `hash(i, j)` for randomness; do not use `Math.random`.
- **`K.pal` is shared.** All scenes use the same object; set `ink` and `glow` at the start of each `draw`.
- **Set `FPS`.** If omitted, `main.js` uses 30.
- `story.js` exports `DUR`, `FPS`, `NAME`, `LINES`, `SHOTS`, `CUES`, and `frame`; optionally, it can export `setup(ctx)`.

### How scenes join

Write a join as a **state**: the outgoing scene's final frame and the incoming scene's first frame show the same thing. The example film has seven joins:

| Join | Outgoing scene ending | Incoming scene opening |
|---|---|---|
| `room` → `earth` | Last 0.7 s: the camera moves from a window toward a celestial subject. A circle grows from its cream-colored surface; the final frame is flat cream | First frame is flat cream. Within 0.36 s, a circle closes over a single window light; the camera starts 14× closer to that light and pulls back over 0.5 s |
| `earth` → `orbit` | Last 0.45 s: the subject holds at `JOIN` (x 1240, y 560, radius 36) | Imports `JOIN`; same subject, position, and size, with the camera 6× closer |
| `orbit` → `galaxy` | Last 0.45 s: the camera pulls back 50×; the central light is a single bright point | Same point at frame center; camera pulls back from 7.5× closer. The previous scene's sky remains overlaid for the first 0.34 s, then thins out |
| `galaxy` → `counter` | Last 0.4 s: a cream circle covers the frame; final frames are flat cream | Opening frames are flat cream; elements then pop into view |
| `counter` → `spiral` | Last 0.3 s: card elements shrink away, and a foreground object exits from the right; final frame is flat cream | First frame is flat cream; within 0.4 s a circle closes over a marker |
| `spiral` → `room2` | Last 0.4 s: the camera dives toward the subject and its light fills the frame; final frame is flat, very light blue (`#eaf6ff`) | A field of the same color disperses over 0.32 s |
| `room2` → `title` | Hard cut | |

- **Keep shared state in one place and import it.** `earth.js` exports the space (`space`), subject (`globe`), and exit state (`JOIN`, `SPACE_OUT`, `POOL`); `orbit.js` uses them. This makes the cut invisible. `orbit.js` also exports the sky it leaves behind (`endSpace`); `galaxy.js` uses it in its opening frames.
- **Use the same form for the same transition.** Cream joins use one shape: a cream circle that grows from a point or closes over a point. In `earth.js`, `galaxy.js`, and `spiral.js`, the circle has a yellow edge.
- **Keep exit motion short:** the final 0.3–0.7 s of the shot. Labels leave 0.14–0.18 s before it.
- **Describe the state numerically** so a scene can be written without seeing its neighbor: "final frame is flat cream," "subject is small, right of center, at these coordinates."
- Flowing transitions are a minority in the reference (see section 2 of `STYLE-GUIDE.md`). Hard cuts need no setup.

### How cues reach mix.py

1. `story.js` adds a record to the `CUES` array for each visual event: `{ t, s, n, g, pan, d }`. Calculate the time from a line: `cue(at('L04') + 2.75, 'number', { pan: .2 })`.
2. `main.js` puts these on the page along with `LINES` and `SHOTS`.
3. Every time it runs, `render.mjs` rewrites `stories/<story>/audio/cues.json`: `{ DUR, cues, lines, shots }`. With `--cues`, it writes this file and exits.
4. `mix.py` reads the file: it places lines using `lines` and synthesizes one effect for each record in `cues`. `shots` is available to project code; the bundled script does not build a score from it.

| `s` | Sound | Extra field |
|---|---|---|
| `transition` | Flowing transition: 0.62 s of whoosh, starting 0.32 s before the transition | |
| `cut` | Hard cut: short whoosh and a low hit | |
| `label` | Label pop: short, upward-bending sound | Higher `n` produces a higher pitch |
| `number` | Key number: low hit, pop, and a high chime | |
| `tick` | Counter tick | Higher `n` produces a higher pitch |
| `clock` | Wall clock | |
| `flag` | Reaching a target: two chimes and a hit | |
| `title` | Title: heavy low hit and whoosh | |
| `letter` | Each title letter | `n` is the letter index |
| `flyby` | A large object passing: long whoosh | `d` is the duration |

### The curated library: ask for an event, not a file (v1.6)

`sfx/` holds 103 sounds that Naf kept after listening to them. `sfx/sfx-decisions.json` records the votes. Read it and `sfx/README.md` before writing cues. **Trust the votes over the sound names; you cannot hear the files.**

Give each cue an `ev` and leave `sfx` out. The mixer picks a `super` sound first, then rotates through `fits`:

```js
cue(at('L04') + 2.75, 'number', { ev: 'number lands' });
cue(at('L06'), 'zoom', { ev: 'zoom', d: 1.3 });        // d = length of the move: whooshes are chosen by level
cue(at('L09'), 'motion', { ev: 'motion', d: 6 });      // d = how long it keeps moving
```

The 19 events: `label pop`, `number lands`, `pass-by`, `zoom`, `impact`, `ambience`, `transition`, `hard cut`, `title hit`, `counter tick`, `flag reached`, `clock sweep`, `reveal`, `glitch`, `shine`, `letter` (one cue per letter), `motion`, `build-up`, `action`. Set the cue time to **the moment the thing happens on screen**; do not subtract a lead-in yourself.

- **Alignment is automatic** and matches how the sounds were auditioned: `label pop` and `number lands` start on the first audible sample; `ambience` and `motion` start at the cue; every other event lands the loudest point on the cue. A sound listed in `sfx/sfx-trims.json` is cut and placed exactly as Naf set it by hand (except under `ambience` and `motion`). Override with `align: 'peak' | 'onset' | 'start'`; a cue with `off` is placed by hand.
- **Tails end at the next shot cut** (except `transition`, `zoom`, `pass-by`). `carry: true` lets a sound ring over the cut; `end` sets an absolute fade-out time.
- **To name a sound yourself,** add `sfx: 'icon_pop'` (any name in `sfx/manifest.json`, including the unvoted "skipped" ones). Never ask for a name in `sfx/removed-never-use.txt`.
- **Read the report.** `audio/sfx-report.txt` lists every placement with its vote and anything to check, including the reviewer's notes. If a voted sound does not fit the picture, keep the vote and tell Naf where it did not fit.
- A cue with neither `ev` nor `sfx` uses the procedural fallback named by `s`, as before. `zoom`, `impact`, `ambience`, `reveal`, `glitch`, `shine`, `motion`, `build-up` and `action` have no fallback.

`lvl` is a 0–1 level trim (default 1). If a sound is genuinely absent, add a `gap: "what was on screen"` note and report it.

`g` is gain for every sound (default 1). `pan` ranges from −1 (left) to 1 (right); only `label`, `number`, `tick`, and `letter` use it.

- **Library first.** The mixer gives library files the same relative balance as the listening page and applies `g * lvl`. The SFX stem has a −14 dBFS peak ceiling; only the moments that exceed it are turned down. Keep effects under the voice; lower `lvl` rather than raising the voice.
- **Whoosh rule.** No more than two whoosh-category cues in any rolling 30 seconds (automatic picks respect it). Count manifest category `whoosh` plus procedural `transition`, `cut`, `title`, and `flyby`. Do not put a whoosh on every cut.
- **An unrecognized sound name is silent and does not raise an error.** To add a procedural sound, add a branch in `mix.py`. `--strict` fails on whoosh violations, missing library names, or an unmarked procedural fallback.
- **Music is project-specific and off by default.** Do not reuse the `never-still` example score for another story. If the current user explicitly wants music, build an appropriate project-local bed. Otherwise leave the music stem silent.
- **Do not edit `cues.json` by hand;** each render overwrites it. Cues belong in `story.js`. Mix settings are in `mix.py`; adapt them to the current project rather than treating values inferred from the example as defaults.
- Line files are `voice/lines/<ID>.wav`. The mixer conservatively trims dead air outside the spoken sentence with a short safety handle; still measure each file before aligning it. It never merges the files.

## Palette freedom (v1.5)

**The palette is not fixed. Each scene gets the palette that fits its place and mood.** The model chooses; only the guardrails are rules.

```js
import * as Wd from '/engine/src/world.js';
export function draw(g, t, u) {
  const w = Wd.use(Wd.get('danger'));          // a starter world; or Wd.make({ hue: 168, mood: 'calm', mode: 'dark' }); sets K.pal.ink and K.pal.glow
  Wd.paint(g, w);                              // backdrop gradient; w.wall holds the stops
  // objects: w.tones.deep < base < mid < light, one accent: w.accent; type on a plate: Wd.textOn(bg)
}
```

How to choose (details in `STYLE-GUIDE.md` section 5b):
1. Read the scene's place and mood: space/night, a place on Earth, threat, inside a body, heat, an alien deep, the past, a good place, data, a lab, a flat card. The starter worlds are `space`, `dusk`, `danger`, `body`, `heat`, `deep`, `history`, `daylight`, `stage`, `lilac`, `card`. They are examples: change any hex, or build your own.
2. Keep one world for a whole location or mood. Change worlds at a cut, or `Wd.blend(a, b, k)` when the mood shifts in one scene. Never change world on every cut.
3. The **meaning colours** (who is pink, what a yellow plate is, what coral means) belong to the style lock and are **not** part of a world. Keep each meaning colour legible in every world: put it on a plate if the wall swallows it.
4. Run `Wd.check(w)` on a world you build or change; fix what it reports (grey tones, a wall that is not dark enough for a glowing look, no object tone that separates from the wall, ink lighter than the deep tone).
5. Look at the world before using it: render `stories/worlds` stills, or copy its `showcase()`.
6. The purple share of a film is a result, not a target.

`gridStage` pairs with the `stage` world for data, timelines and comparisons. `dial` draws a clock, a watch or a gauge; `timeline`, `plate`, `arrow`, `axes` and `trace` build diagrams; `say` is a spoken line (text plus a curved tick, no bubble); `bokeh` adds out-of-focus light.

## Kit API

All functions are in `engine/src/kit.js`. Scene files can import them with `import * as K` or import names individually.

**Numbers and timing**

| Name | What it does |
|---|---|
| `W`, `H`, `TAU` | 1920, 1080, 2π |
| `clamp(x, a = 0, b = 1)` | Clamps `x` to the range |
| `lerp(a, b, k)` | Linear interpolation from `a` to `b` |
| `seg(t, a, b)` | 0 before `a`, 1 after `b`, linear between. The basis of every beat |
| `smooth(x)` | Smooth start and end |
| `eout(x)`, `ein(x)`, `eio(x)` | Starts fast and slows; starts slow and speeds up; both |
| `back(x, s = 1.7)` | Overshoots the target slightly, then settles |
| `pop(t, t0, d = .34, s = 1.7)` | 0 → 1 pop starting at `t0` |
| `wob(t, f, ph = 0)` | Sine wave oscillating `f` times per second, −1 … 1 |
| `hash(i, j = 0)` | Always returns the same 0 … 1 value for two numbers |
| `rng(seed)` | Seeded random generator: the same film on every render |

**Color**

| Name | What it does |
|---|---|
| `rgb(hex)`, `hex([r, g, b])` | Converts between a color and an array of numbers |
| `mix(a, b, k)` | Blends two colors |
| `rgba(hex, a)` | Adds transparency |
| `pal` | `{ ink, glow }`: the two colors used as the basis for shadows and light. Set per scene |
| `dark(c, k = .32)` | Blends a color toward the ink color: shadow tone |
| `lite(c, k = .3)` | Blends a color toward the glow color: light tone |
| `lin(g, x0, y0, x1, y1, ...stops)` | Linear gradient. A stop is a color or `[position, color]` |
| `rad(g, x, y, r0, r1, ...stops)` | Radial gradient |

**Paths and painting.** `P.*` returns a function that adds a subpath.

| Name | What it does |
|---|---|
| `P.circle(x, y, r)` | Circle |
| `P.ellipse(x, y, rx, ry, rot = 0)` | Ellipse |
| `P.rrect(x, y, w, h, r)` | Rounded rectangle. `r` is a number or an array for the four corners |
| `P.pill(x0, y0, x1, y1, w)` | Pill: thick rounded-end line as a filled shape |
| `P.poly(pts, r = 0)` | Polygon with rounded corners. `r` is a number or an array per corner |
| `P.blob(pts, k = 1)` | Closed, smooth curve through the points |
| `P.curve(pts, k = 1)` | Open curve through the points (for lines) |
| `P.join(...paths)` | Combines several paths into one |
| `fill(g, p, style)` | Fills a path |
| `stroke(g, p, style, w, cap = 'round')` | Draws a path with a rounded-end stroke |
| `clipTo(g, p, fn)` | Clips drawing inside the path for `fn` |
| `solid(g, p, o)` | Single object in the house style. `o.fill` is the fill; `o.dark`, `o.lite`, `o.rim`: `[dx, dy, color]`, the direction the band faces; `o.sheen`: `[x, y, r, color, a]`; `o.gloss`: `[[x0, y0, x1, y1, w, a, color], …]` pill-shaped highlights; `o.inner`: extra detail clipped inside the shape; `o.base`: base color used to calculate bands when the fill is a gradient |

**Light**

| Name | What it does |
|---|---|
| `glow(g, x, y, r, c, a = 1, op = 'screen')` | Halo: light spilling beyond the source and fading toward the edge |
| `beam(g, x0, y0, w0, x1, y1, w1, c, a = .5, op = 'screen')` | Cone: light widening from `(x0, y0)` toward `(x1, y1)` |
| `rays(g, x, y, r0, r1, n, c, a = .12, rot = 0, op = 'screen')` | `n` ray slices around a center |
| `backdrop(g, ...stops)` | Fills the frame with a top-to-bottom gradient |
| `vignette(g, a = .35, c = '#05021a', r0 = .45, r1 = 1.02)` | Darkens corners. Use inside a scene, below the bright subject |

**Small details that fill scenes**

| Name | What it does |
|---|---|
| `stars(g, seed, n, t, box, cols, size = 1)` | Twinkling stars |
| `motes(g, seed, n, t, box, c, a = .5, size = 3, drift = [6, -10])` | Drifting dust: nothing stays completely still on screen |
| `sparkle(g, x, y, r, c = '#ffffff', a = 1, rot = 0)` | Four-point sparkle |

**Camera**

| Name | What it does |
|---|---|
| `new Cam(x, y, z, r)`, `cam.set(x, y, z = 1, r = 0)` | Look-at point, zoom, rotation. Set it on every frame |
| `cam.apply(g, par = 1)` | Applies the camera transform |
| `layer(g, cam, par, fn, blur = 0, alpha = 1)` | Renders `fn` through the camera. `par` 1: the focus plane; lower values are farther away, higher values are closer. `blur`: defocus amount (pixels at 1080 height) |

**Type**

| Name | What it does |
|---|---|
| `FONT` | `'Poppins'` |
| `toUpper(s)` | Uppercases using the `en-US` locale |
| `num(v, d = 0)` | Number formatting in English (`en-US`): `107,000`, `1.5` |
| `text(g, s, x, y, o)` | Text. `o`: `size` 48, `weight` 700, `fill`, `align` `'center'`, `base` `'middle'`, `italic`, `ls` (letter spacing), `alpha`. Returns width |
| `tag(g, s, x, y, o)` | Colored name plate. `o`: `size` 34, `bg` `'#ff2e88'`, `fg`, `k` (0 … 1 pop), `tip` `'r'` or `'l'` (arrow point), `align`, `weight` 700. Returns width |

**Finishing pass**

| Name | What it does |
|---|---|
| `finish(g, look, frame)` | Called by `main.js` at the end of each frame: `look.vig`, `look.vigColor`, `look.grain`. Scenes do not call it |

**Figures** (`engine/src/figure.js`). Figures are drawn in their own units: head is 100 wide, origin is the base of the neck.

| Name | What it does |
|---|---|
| `SKIN` | Default palette: `skin`, `hair`, `top`, `bottom`, `shoe`, `cheek`, `eye` |
| `person(g, o)` | Human. `o`: `x`, `y` (neck base), `s` (scale), `c` (palette), `pose`, `head` |
| `pose` | `sit`, `lean`, `handL`, `handR`, `footL`, `footR` (target points), `bendL`, `bendR` (elbow direction), `hood`, `breath` 0 … 1, `holdL`, `holdR` (objects drawn in the hands) |
| `head(g, x, y, o)` | Head. `o`: `c`, `look` `[x, y]` −1 … 1, `blink` 0 … 1, `mouth`, `brow` −1 … 1, `hair`, `tilt`, `light` `[dx, dy]`. In `person`, also `dx`, `dy` |
| `cat(g, o)` | Cat. `o`: `x`, `y` (below the body), `s`, `c`, `eye`, `tail`, `look`, `ear`, `blink` |
| `ik(ax, ay, bx, by, l1, l2, bend = 1)` | Two-bone solver: returns the elbow position from a root, target, and two lengths |

**Colour worlds** (`engine/src/world.js`, v1.5)

| Name | What it does |
|---|---|
| `WORLDS`, `get(name)` | The starter worlds. A world is `{ name, mode, wall: [top, mid, bottom], ink, glow, tones: { deep, base, mid, light }, accent, note }`; `mode` is `'dark'`, `'mid'` or `'light'` |
| `make({ hue, mood, mode, name, accentHue })` | Builds a world. `hue` 0-360; `mood` `'calm'`, `'tense'`, `'wonder'` or `'warm'`; `mode` `'dark'`, `'mid'` or `'light'` |
| `blend(a, b, k)` | Mixes two worlds (0-1) for a mood that shifts inside a scene |
| `use(w)`, `paint(g, w)` | Sets `K.pal.ink` and `K.pal.glow`; paints the backdrop gradient |
| `check(w)` | Returns a list of guardrail problems (empty = fine) |
| `textOn(bg, dark, light)`, `contrast(a, b)`, `luminance(c)` | Legible type colour for a plate; WCAG contrast; relative luminance |
| `hsl(h, s, l)`, `toHsl(c)` | Conversions: degrees, 0-1, 0-1, and hex |

**Data stages, diagrams and clocks** (`engine/src/extras.js`, v1.5)

| Name | What it does |
|---|---|
| `gridStage(g, t, o)` | Glowing perspective grid floor (and wall grid). `o`: `horizon`, `vx`, `line`, `glowC`, `cols`, `rows`, `speed`, `a`, `w`, `wall`, `cell`. Draw the backdrop first |
| `bokeh(g, seed, n, t, box, cols, o)` | Drifting out-of-focus discs. `o`: `rmin`, `rmax`, `a`, `drift` |
| `say(g, s, x, y, o)` | Spoken line: text and a curved tick toward the speaker. `o`: `size`, `weight`, `fill`, `side` `'l'` or `'r'`, `k` |
| `plate(g, s, x, y, o)` | Label plate with a pointer notch. `o`: `size` 38, `bg`, `fg`, `notch` `'d'`, `'u'` or null, `k`, `rect` |
| `dial(g, x, y, r, o)` | Round dial. `o`: `bezel`, `face`, `band`, `ticks`, `tickC`, `hands` `[{ a (turns, 0 = up), len, w, c }]`, `pivot`, `bw`, `k` |
| `timeline(g, o)` | Line with end dots and notched plates. `o`: `x0`, `x1`, `y`, `stops` `[{ k, label, c, fg }]`, `prog` 0-1, `w`, `dot`, `size`, `labelDy` |
| `arrow(g, x0, y0, x1, y1, c, w, o)` | Drawn arrow. `o`: `head`, `k` (0-1 growth) |
| `axes(g, x, y, w, h, o)` | Two axes with arrowheads. `o`: `c`, `lw`, `xl`, `yl`, `size`, `k` |
| `trace(g, pts, c, w, k)` | Draws a polyline up to fraction `k` of its length |

## Style in numbers

From the four reference hooks (first 60 s). See `STYLE-GUIDE.md` for all measurements and full-film values.

- 1920 × 1080, 30 fps. Motion occurs in 93–97% of seconds; 23–27% of frames are identical to the previous frame.
- Camera is static 31–47% of the time. Median push-in per second is 7.4–12.6%.
- Per 10 s: 0.17–1.33 hard cuts, 0.17–0.50 flowing transitions. Median interval between changes is 5.9–11.8 s.
- No outlines: dark thin-line pixels are 0.03–0.14%.
- Edges cross 26–41% of tiles; the rest are quiet areas.
- The four most common colors cover 43–74% of the frame. 90% of the frame fits in 14–38 color bins.
- 3–5 of the 24 hue slices appear in one frame. Purple family: 40–64%.
- Dark mode (three hooks): very dark pixels 32–36%, corner brightness is 0.32–0.48 of center brightness, and 24–46% of edge-free tiles contain a gradient.
- Light mode (the k02 hook): very dark pixels 0.4%, corner/center brightness 1.24, gradient tiles 1.0%.
- Audio: −14.8 to −16.2 LUFS; bed 11–12 dB below speech; 79–85% of bed power below 250 Hz; music does not rise during speech silence.
- Text: 2.2–2.5 English words per second in the hook, 11–24% without speech, at most one question, 0–4 numbers.

## Lessons learned the hard way

**Color and tone**
- **Navy counts as purple.** This matters only when you measure against the purple reference: with colour worlds (palette freedom, above) the purple share is an outcome, not a target. The first room scene measured 93% in the purple family (reference: 40–64%). Saturated navy falls into the purple family in Lab; blue-family colors need green in the hue (for example, `#0f3f7a`). Correction: shift sky and plants toward blue-turquoise, and the rug toward orange.
- **Dark worlds must be genuinely dark.** In a dark (glowing) world only 14% of pixels were below 0.08 brightness (reference: 32–36%). Correction: use one flat, dark wall colour (the `space` world uses `#100d47`). This applies to dark worlds only; mid and light worlds are a different look (`Wd.check` tells which is which).
- **Vignette layers and broad halos create intermediate tones.** 86 color bins were needed for 90% of the frame (reference: 14–38). The reference's dark corners come from composition: a flat dark background and a bright subject in the middle. Correction: set room `vig` to 0.14 and keep halos small.
- **Do not vignette over a bright subject.** The final vignette grayed the sun. Its `vig` was kept at 0.15; darkness was drawn on the background before the sun (`K.vignette(g, .32)`).
- **Leave quiet areas.** Decoration across the entire wall raised the share of tiles crossed by an edge to 62% (reference: 26–41%).

**Motion**
- **A 2% push-in per second is invisible.** 57% of frames were identical to the previous frame (reference: 23–27%). The reference pushes in about 7% per second. Correction: push in about 5% per second and add a drift (in the room, 1.00 → 1.22 over 5.2 s).
- **Do not let small details grow too large under a close lens.** In scenes starting 6–14× closer, dots turn into disks. Scale them more slowly than the zoom (`galaxy.js`: `Math.pow(z, -.55)`; `orbit.js`: `GROW`).
- **Use film time for motion that should not restart at a cut** (`u.T`). This keeps space shared by two shots still at the cut.

**Drawing**
- **`solid` cuts through overlapping paths.** Bands use the even-odd rule; a shape with overlapping subpaths gets holes in its bands. Draw overlapping parts as separate `solid` shapes or write a separate banding method like `banded` in `earth.js`.
- **An arm in the body's color blends into the body.** Draw a dark band under the arm (`figure.js`).
- **A seated figure can read as standing.** Make the leg from two shapes: a dark lower leg hanging from the knee, and a lit end of the thigh facing the viewer (`figure.js`).
- **Dots alone read as confetti.** The galaxy arms became legible when flat bands were drawn beneath the dots.
- **Two round marks side by side read as eyes.** Surface marks on the sun are deliberately irregular for this reason.
- **Hide a label when it passes over a bright object.** In `spiral.js`, the location label closes and reopens as it passes in front of the sun.
- **Palette per scene, meaning per film.** The backdrop changes with the scene's place and mood; a meaning colour never changes (see "Palette freedom").
- **Give each color one meaning throughout the film.** In the example, pink marks the viewer (pins, the viewer label, and the location marker); a yellow plate with dark type marks a speed or distance; purple marks the starting point; dark purple marks a comparison.
- **Do not fly title letters in from far away.** Letters starting more than 110 pixels away pass over letters that have already settled (`title.js`: `FROM`).
- **Do not cut from a blue scene to a purple scene in one frame.** `galaxy.js` fades the previous scene's sky over the first 0.34 s; otherwise, the background color changes in one frame.
- **Use only defined font faces:** 500, 600, 700, 800, and 700 italic. `main.js` loads these before the first frame; initial labels using an unloaded face render in the fallback font.
- **A running number can jitter.** Draw digits in equal-width cells (`counter.js`: `mono`).
- **The font has no arrow glyph.** Draw the arrow (`counter.js`: `plate`).
- **Inspect small details at full size.** Contact-sheet frames are 640 × 360; subtle defects are not visible there.
- **Text that cannot be read on a phone is useless.** Text below 30 px at 1080p was unreadable on a phone; the comparison label grew from 26 to 34 and route numbers from 22 to 30.
- **A tilted round sign reads as a magnifying glass.** The stop sign is angular for this reason.
- **A blurred shape close to the lens reads as a smudge in a small frame.** Foreground leaves in the room were removed.
- **Every small star is a detail.** Reducing small stars in the world scene from 1,300 to 480 lowered the share of tiles crossed by edges from 37% to 31% (reference: 26–41%). Tonal cloud shapes, not stars, carry depth.
- **Too many objects in a wide shot clutter the frame.** In the room, edges cross 60% of tiles (reference: 26–41%); this is the main reason the film's surface metrics fall outside the range. Enlarge the subject and reduce the props.

**Audio and script**
- **Generate narration in one pass and split at pauses.** Tone stays consistent from line to line. Split at pauses of 0.6 s or longer: paragraph pauses measured 0.7–0.8 s, and a colon pause measured 0.5 s.
- **Do not split with `ffmpeg -ss`.** It silently wrote empty files for lines in the second half of the recording. Split with the `atrim` filter and check every file's duration.
- **Read the spoken-number time from the recording.** Inspect the line's audio-level curve; do not guess. In early drafts, labels were 0.3–0.5 s out of sync.
- **Check a spoken number against the recording duration.** Saying "By the end of this sentence, one thousand kilometers" takes 3.9 s; at 230 km/s that is 885 km, while 1,000 km requires 4.35 s. When the counter started with the sentence, it reached 1,000 half a second after the sentence ended. It now starts 0.3 s before the sentence (`counter.js`: `LEAD`) and the flag lands at the end of the sentence.
- **The first music bed was too strong in the original score.** 93% of its power was below 250 Hz (reference: 79–85%). The bundled mixer ships no music; if a project adds a bed, measure this share and keep it in range.
- **An unrecognized sound name is silent.** If you added a new name to `CUES`, add its implementation to `mix.py`.

**Joins**
- **Test a join with two frames:** place one scene's last frame beside the next scene's first frame. The first full film had one-frame jumps at three joins; all three were visible in this two-frame check.
- **A scene joining to a flat color must clear itself.** The counter card joins to flat cream; its elements shrink away during the last 0.3 s (`counter.js`: `left`, `pk`). Otherwise, the entire card disappears in one frame.
- **Have someone who did not write the scenes review the film frame by frame.** Independent review found 14 issues; four were rated "must fix," and none appeared in the metrics.

**Workflow**
- **Keep scenes in separate files and calculate beats from `u.say` and `u.dur`.** When the final audio arrived, only `story.js` changed.
- **Scenes can be written in parallel.** Three agents wrote three pairs of scenes from one written brief. It included the kit, a finished model scene, measured targets, and how each scene should begin and end. Because joins were written as states, adjacent scenes matched without their authors seeing one another's work.
- **Matching the measurements does not guarantee matching the image.** Even when measurements fall within range, a frame may read differently from the reference. Independent frame-by-frame review found 14 issues that none of the metrics revealed. Always inspect your own frames at full size.
