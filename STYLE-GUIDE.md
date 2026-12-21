# Vector Style: Style Guide

This guide is for a person or model creating a new scene in this visual style. Each rule is accompanied by measured values.

**Sources of the measurements**

- Reference: the four newest videos on the Kurzgesagt – In a Nutshell channel as of November 17, 2026 (k01–k04).
- Image measurements are in `analysis/visuals.md`, audio measurements in `analysis/audio.md`, and text measurements in `analysis/script.md`. Raw data is in `analysis/data/`.
- **Hook:** for image measurements, the first 60 seconds of the video. For audio and text measurements, the section up to the narrator reading the title (58–118 s).
- **Film:** the complete video excluding merch and sponsor sections.
- **Range:** the lowest and highest value among the four videos. Example: "hook 23.0–26.8%."
- Items marked "by inspection" were judged by looking at frames, not measured.
- The example film's own measurements and out-of-range values are in `analysis/visuals.md`, alongside the reference values.

Definitions of the measurements are in section 14.

## 1. Frame and motion

| Rule | Measurement | In the kit |
|---|---|---|
| 1920 × 1080 source frames at 60 fps | Four reference videos | The renderer uses the universal 30 fps delivery rate; see `UNIVERSAL-VIDEO-DEFAULTS.md` |
| 60 fps source cadence | Repeated-frame measurements: hooks 0.2–1.7%, films 0.1–0.7% | Every source frame was analysed; output is separately locked to 30 fps |
| No second is completely still | Seconds containing motion: hook 93.3–96.7%, film 91.8–95.9% | `wob`, `motes`, `stars`: something moves even in a still scene |
| Not every frame moves | Identical to previous frame: hook 23.0–26.8%, film 21.6–31.0% | Leave brief pauses between movements |
| Full stillness is brief | Longest still interval: hook 2.27–4.12 s, film 3.38–6.22 s | |
| Motion covers a small area | Pixels changing frame to frame, average: hook 1.85–3.49%, film 2.67–2.91% | Keep the background still while objects move |

- New elements **pop** into a scene in the kit: `pop(t, t0)` goes from 0 to 1 in 0.34 seconds and slightly overshoots.
- A frame is a function of time alone. The same timestamp always produces the same frame.

## 2. How the image changes

There are two types of change:

- **Hard cut:** more than half of the image changes in one frame.
- **Flowing transition:** more than a quarter of the image changes in every frame for at least 0.1 seconds. Examples include a fast camera move or a shape covering the frame.

| Measurement | Hook | Film |
|---|---|---|
| Hard cuts per 10 seconds | 0.17–1.33 | 0.35–1.23 |
| Flowing transitions per 10 seconds | 0.17–0.50 | 0.14–0.41 |
| Hard-cut share of all changes | 25.0–88.9% | 46.4–84.8% |
| Median flowing-transition duration | 0.18–0.49 s | 0.23–0.30 s |
| Median interval between changes | 5.88–11.78 s | 5.20–8.67 s |

- **Shots are long.** The median interval between changes is 5–12 seconds. Motion within the shot carries the image, rather than cutting.
- **Hard cuts are the majority.** In the film window, three of four videos have hard cuts for three-quarters or more of all changes (75.0%, 79.1%, 84.8%); k01 has 46.4%.
- **Flowing transitions are short:** between a quarter and half a second.
- **In the kit:** a flowing transition is a fast camera move or a shape covering the frame during the final 0.3–0.7 seconds of a scene. The next scene starts from the same state (see `SKILL.md`, "How scenes join").
- The example film uses flowing transitions more often than the reference: 6 of its 7 joins were designed this way. Do not be afraid to use hard cuts in a new film.

## 3. Camera

| Measurement | Hook | Film |
|---|---|---|
| Static | 30.8–46.6% | 41.5–44.8% |
| Panning | 30.1–48.0% | 35.0–43.3% |
| Pushing in | 19.8–31.5% | 16.9–25.8% |
| Pulling back | 13.1–34.8% | 18.2–22.3% |
| Median zoom speed | 7.44–12.62% per second | 7.44–12.62% per second |
| Median pan speed | 4.42–9.38% of frame width per second | 4.42–6.99% per second |

Panning and zooming can happen at the same time, so the percentages can add up to more than 100%.

- **The camera moves for more than half the time.**
- **Make movement visible.** Either hold still or push in by 5–7% per second. A 2% per-second push looks static both to the eye and in measurements.
- **In the kit:** `Cam` looks into a single flat world. `layer(g, cam, par, fn, blur)` applies the camera to a layer: if `par` is below 1, the layer is farther away (moves and scales less); if above 1, it is closer. `blur` defocuses the layer.
- Speeds were measured in coarse steps (section 14). Depth of field was not measured.

## 4. Two modes

The channel uses two distinct looks. Three hooks are predominantly dark (k01, k03, k04); one is predominantly light (k02).

| Measurement (hook) | Dark, glowing mode (k01, k03, k04) | Light, flat mode (k02) |
|---|---|---|
| Background | Dark-background frames: 72.5–100% | Light-background frames: 75.0% |
| Median brightness | 0.089–0.169 | 0.741 |
| Darkest 5% | 0.023–0.048 | 0.243 |
| Very dark pixels (below 0.08) | 31.8–36.4% | 0.4% |
| Corner / center brightness | 0.318–0.478 | 1.237 |
| Edge-free tiles containing a gradient | 23.5–45.6% | 1.0% |
| Share of the four most common colors | 43.1–64.4% | 73.5% |
| Color bins covering 90% of the frame | 14–38 | 16 |

Across the full films, the two modes are mixed: dark-background frames are 42.5–74.9%, and light-background frames are 9.6–39.0%.

**Dark, glowing mode**
- The background is flat and dark; a third of the frame is nearly black.
- Light is drawn as a shape: halo, cone, or rays. Between a quarter and half of edge-free areas contain a gradient.
- Corners are one-third to one-half as bright as the center.
- In the kit: use `backdrop` or a flat fill, then `glow`, `beam`, and `rays`; finish with a low `vig` value.

**Light, flat mode**
- Use a single light background color. Fills are flat: no gradients or halos.
- No vignette: corners are not darker than the center.
- Four colors cover three-quarters of the frame.
- In the kit: use a flat background, shapes one or two tones away from it, no `glow`, and `vig: 0` (example: `counter.js`).

## 5. Color

| Rule | Measurement |
|---|---|
| Saturated color | Median Lab chroma: hook 28.5–47.5, film 31.5–48.6. Most saturated 10%: 54.3–80.5 and 63.2–78.3 |
| Purple family is often the largest share | Purple, navy, pink: hook 39.6–64.4%, film 21.1–68.4%. Largest in three of four videos in both the hook and film windows |
| Blue and turquoise | Hook 6.2–21.0%, film 5.6–25.2% |
| Green depends on the subject | Hook 0.9–39.7%, film 3.4–20.8% |
| Few warm colors in the hook | Red, orange, yellow: hook 5.4–12.3%. Film 6.1–35.3%; the historical film k04 is highest |
| Few hue families per frame | 3–5 of the 24 hue-wheel slices (hook and film) |
| Almost no gray or black areas | Colored pixels: hook 88.2–98.9%, film 91.6–99.2% (`analysis/data/visuals_k0?.json`, `colored_pixel_pct`) |

- **Shadows are not black.** Each scene's shadows lean toward its ink color (dark purple or navy), and its lights toward its glow color (by inspection). In the kit, use `K.pal.ink` and `K.pal.glow`; `dark(color, k)` and `lite(color, k)` blend toward them.
- **Navy counts as purple.** The measurement groups saturated navy with the purple family. A blue-family color needs green in its hue: `#0f3f7a` is blue, while `#100d47` falls in the purple family. This is a note about how the measurement classifies colors, not a reason to prefer navy: see section 5b.
- **Use 3–5 tones in a scene:** background family, main object color, an accent, and a light color. Background details can use the background's hue in tones one or two steps lighter or darker ("tone on tone").

## 5b. Palette freedom: colour worlds

The numbers in section 5 describe four videos (k01-k04). They are an outcome of those videos' subjects, not a rule that every scene must be purple or navy. A second sample (section 15: virus, Neptune, leaving the solar system, a planet called Hestia) shows the same channel changing the colour of the whole backdrop with the place and the mood of the scene: red for threat, teal inside a body, yellow-orange for heat and pressure, green for an alien deep, burgundy for the past, bright cyan and yellow for a good place, and a blue-to-indigo stage with a glowing grid for data. Navy is the colour of *space*, not of the style.

**Rule: pick the palette of each scene from its place and mood.** The model is free to choose any hue family, in any starter world of `engine/src/world.js` or in a new one built with `make()`. Only the guardrails below are fixed.

| Mood or place | Starter world | Why |
|---|---|---|
| Space, night, cosmic scale | `space` | Dark, glowing, deep violet-navy |
| Beginnings, endings, places on Earth | `dusk` | Violet to amber, calm with a little ache |
| Threat, disease, war | `danger` | Dark wine to hot red-orange |
| Inside a body, wet, microscopic | `body` | Teal-black to teal |
| Heat, pressure, desert | `heat` | Warm and almost flat, no glow |
| Alien ocean, jungle, the unknown | `deep` | Green to turquoise with lime light |
| The past, offices, archives | `history` | Burgundy with old amber light |
| A good place, daytime nature | `daylight` | Flat bright cyan to yellow, no vignette |
| Data, timelines, comparisons | `stage` | Blue to indigo; add `gridStage()` |
| Friendly machines, aliens, labs | `lilac` | Light violet |
| Flat information cards | `card` | Cream, no glow, no gradient |

**Guardrails (what `check(world)` tests):**
- **Tint, never grey or black.** Every tone and the accent keeps a clear hue (saturation at least 0.22). Shadows lean to the world's ink and lights to its glow (`K.pal`, section 5).
- **3-5 tones per scene.** Deep, base, mid and light, plus one accent; no more than about six hue families.
- **Dark worlds are genuinely dark and glow; light worlds are flat.** Dark: the wall stays under about 2% relative luminance at the top. Light: no glow, no vignette. Mid worlds are a saturated mid-dark gradient.
- **Objects are told apart by colour alone** (there are no outlines): at least one tone must separate from the wall by a contrast of 2.2.
- **Ink is darker than the deep tone,** or shadows do not show.
- **Legible type.** Use `textOn(bg)` for type on a plate; keep 30 px or more.

**Process for a film:**
1. Read the script scene by scene and note place and mood in the lock. The lock fixes *meaning colours* (who is pink, what a yellow plate is) and lists the worlds the film uses; it does not fix one palette.
2. At the start of each scene: `const w = Wd.use(Wd.get('dusk'))` (or `Wd.make({...})`), then `Wd.paint(g, w)`. Draw objects from `w.tones`, the accent from `w.accent`.
3. Run `Wd.check(w)` for any world you build or change and fix what it reports.
4. Keep one world for a whole location or mood. Change worlds at a cut, or use `Wd.blend(a, b, k)` when the mood shifts inside one scene. Do not change world on every cut.
5. A meaning colour must stay legible in every world it appears in. If pink disappears on a red wall, put it on a plate (a plate carries its own background) or change the world.
6. The purple share of a film is a result, not a target. A film built from several worlds will land outside the 40-64% range, and that is fine.

## 6. Surface

| Rule | Measurement |
|---|---|
| No outlines | Dark thin-line pixels: hook 0.03–0.14%, film 0.07–0.18% |
| Very few light thin lines | Hook 0.03–0.20%, film 0.10–0.26% |
| Most of the frame is quiet | Tiles crossed by an edge: hook 26.0–41.2%, film 34.1–46.6% |
| Restrained detail | Hard edges per 1,000-pixel scan line: hook 19.9–31.7, film 25.7–35.9 |
| Few colors, large areas | Most common single color: hook 20.2–50.6%. Four most common colors: hook 43.1–73.5%, film 42.7–76.6% |
| Few intermediate tones | Color bins covering 90% of the frame: hook 14–38, film 14–40 |
| Gradients depend on mode | Edge-free tiles containing a gradient: hook 1.0–45.6%, film 7.5–45.6% (see section 4) |

**How to paint an object (by inspection; the kit's `solid` function)**

1. One flat fill.
2. A darker band following one side's edge.
3. A lighter band on the other side, or a pill-shaped highlight.
4. Optionally, a soft, rounded patch of light (`sheen`) or a second thin highlight (`rim`) inside it.

- Use rounded corners and pill-shaped ends (`P.rrect`, `P.pill`, `P.poly`, `P.blob`).
- If a line is needed, make it a shape: thick, with rounded ends. Fine marks such as orbits can use small pills or a dashed line.
- **Quiet areas are part of the look.** Do not decorate every part of a wall. At least 59% of tiles should have no edge crossing them (hook).

## 7. Light

- **Draw light; do not calculate it** (by inspection). There are three forms:

| Form | Description | In the kit |
|---|---|---|
| Halo | Light spilling beyond its source, fading from center to edge | `glow(g, x, y, r, color, a)` |
| Cone | Light directed downward from a source; lamp or headlight | `beam(g, x0, y0, w0, x1, y1, w1, color, a)` |
| Rays | Slices around a center; sun or title | `rays(g, x, y, r0, r1, n, color, a, rot)` |

- The area where light falls is also a flat shape: moonlight on the ground can be a quadrilateral, and a lamp's pool of light an ellipse.
- **Corners:** in dark mode, corner brightness is 0.318–0.478 of center brightness (hook). Across the films, it is 0.356–0.948.
- **Dark corners come from composition:** a flat dark background with a bright subject in the center. A vignette layer that darkens the frame and broad halos create hundreds of intermediate tones; the color-bin count rises far above 14–38.
- In the kit, the vignette is controlled by `vig` returned from `draw`. In the example film, it is 0.14 in the room, 0.42–0.46 in space scenes, and 0 on the light card.
- **Do not vignette over a bright subject.** In the sun scene, the vignette is drawn beneath the sun (`K.vignette`), and the final `vig` stays at 0.15.
- Halo count and size were not measured.

## 8. Characters

The channel's own characters (birds and ducks) are not in the kit and will not be included; they belong to the channel. The kit includes a human and a cat designed for this package (`engine/src/figure.js`). The rules below were judged by looking at frames, not measured.

| Part | Rule | In the kit (figure units: head is 100 wide) |
|---|---|---|
| Head | Large, with rounded corners | 100 × 104, corner radius 44. Standing height about 4.5 heads |
| Hair | One flat shape with a pill-shaped highlight | `hair`: `'short'`, `'bob'`, `'bun'`, `'none'` |
| Eyes | Dark ovals, spaced apart, each with a white dot | 9.5 × 11.5; centers 23 to either side. `look`, `blink` |
| Eyebrows | Short, thick, hair-colored | `brow`: −1 (frown) … 1 (surprised) |
| Cheeks | Soft, translucent ovals | |
| Nose | None | |
| Mouth | Small, single shape | `mouth`: `'smile'`, `'flat'`, `'small'`, `'o'`, `'open'` |
| Skin | Not a realistic skin tone; use a palette color | Default `#ff8f8f`. Shadows lean toward the ink color |
| Torso | Broad at the shoulders, rounded-corner trapezoid | Dark band at lower right, light band at upper left |
| Neck | In the head's shadow | One tone darker than the dark band on the chin |
| Arms and legs | Outlined-free, single bent pill shape | Two-bone solver (`ik`); elbows are curved, not angular |
| Hands | Round, no fingers | Draw last to cover the edge of held objects. `holdL`, `holdR` draw an object in a hand |

Three lessons from drawing the figure (notes in `figure.js`):

- **Put a dark band under the arm.** Otherwise, an arm in the body's color blends into the torso.
- **A seated figure's leg uses two shapes:** a lower leg hanging from the knee (dark, in the torso's shadow) and the end of a thigh facing the viewer (a short, lit cap). Without the cap, the figure can read as standing.
- **Cheeks do not extend past the chin;** clip them inside the head.

**Acting** (used in the example film):
- Breathing (`breath`), blinking (`blink`), gaze (`look`), eyebrows, mouth, and head tilt (`tilt`).
- A reaction combines two or three changes: the head lifts, eyebrows rise, and the mouth becomes `'o'`.
- Specify poses with targets, not angles: `handL`, `handR`, `footL`, and `footR` are the destinations for the hands and feet.

The cat swishes its tail (`tail`), looks (`look`), moves its ears (`ear`), and blinks.

Character motion in the reference was not measured.

## 9. Labels and type

The reference's font and label sizes were not measured. The values here are kit decisions.

- **Font:** Poppins (open-licensed). Loaded faces: 500, 600, 700, 800, and 700 italic. Do not use other faces.
- **Label** (`tag`): a small, flat-color plate with rounded corners and text. Optionally, one end can form an arrow point (`tip`). It pops in (`k`).

| Use | Size (1080p) | Weight |
|---|---|---|
| Subject label (viewer, location marker, origin) | 30–34 px; shrinks as the marker recedes | 700 |
| Comparison label (e.g. "Passenger aircraft · 900 km/h") | 30–34 px | 600–700 |
| Key number in a shot (e.g. "107,000 km/h") | 64 px, consistent across all three scenes | 800 |
| Small number label (marker, counter speed) | 32–36 px | 800 |
| Explanatory text (e.g. "at this latitude") | 36 px | 600 |
| Large counter number | 178 px | 800 |
| Title | 84 px and 150 px, two lines | 800 |

**One color, one meaning.** In the example film, label colors have the same meaning across scenes:

| Plate | Meaning |
|---|---|
| Pink with white type | Viewer marker and location indicator |
| Yellow with dark type | A speed or distance: 1,300 km/h, 107,000 km/h, 230 km/s, 1,000 km |
| Purple with white type | Starting point |
| Dark purple with white type | Comparison: passenger aircraft, reference route |

- **Show a number when it is spoken.** Calculate the label timing from the line's start time.
- **Remove labels early:** just before the fast motion that ends the scene.
- **English text:** use `toUpper` for uppercase and `num` for number formatting; both use the `en-US` locale in `engine/src/kit.js`.
- **Prevent running numbers from jittering:** place digits in equal-width cells (`mono` in `counter.js`).
- **Title:** letters arrive one at a time. A letter's shadow is not blurred; it is a flat copy of the same letter in another color, offset slightly downward.

## 10. Audio

Measurements are from the audio tracks of the four hooks (`analysis/audio.md`).

| Rule | Reference (four hooks) | `mix.py` |
|---|---|---|
| Consistent loudness | −14.8 to −16.2 LUFS; loudness range 1.6–2.9 LU | Normalizes the mix to −14 LUFS |
| Peak has headroom | −2.3 to −3.1 dBTP | Limits true peak to −1.5 dBTP |
| Bed below speech | 11.0–12.0 dB (8.3–9.0 dB with unweighted measurement) | No bed by default; a project-supplied bed must be set to this relationship |
| Music does not rise during speech pauses | Difference mostly 0–2 dB, maximum 4 dB | No music by default; do not add ducking that makes the bed pump |
| Bed is low-frequency weighted | 79–85% of power below 250 Hz; under 0.5% above 4 kHz; center 190–250 Hz | A project-supplied bed should measure in this range; the script reports the mix level |
| Minor key | k01 G minor, k03 D♯ minor, k04 E minor; k02 ambiguous | Not prescribed; follows the project's approved score |
| Steady tempo | 93–135 beats/min; two hooks have a pulse from the start, two introduce it later | Not prescribed; follows the project's approved score |
| Note density | 0.7–2.3 events/s without pulse, 5.8–7.5 with pulse | Not prescribed |
| Effects are small | High-frequency events are numerous (43–59%) but account for 2–6% of energy | Short, soft procedural cue sounds; low hit under major moments |
| Narrator centered | Median pitch 108–127 Hz | Voice centered; effects spread left and right |
| No loudness jump at title | 0.7–1.2 s of silence beforehand; loudness difference −0.2 to +0.9 dB; a low swell within two seconds | Title cue is a low hit and whoosh over the continuing level |

- **Give each visual event a sound:** transition, label, number, counter tick, marker, title letters. Names are listed in `SKILL.md`.
- **Music builds with the film in the reference:** each shot adds a layer. The pulse stops on the card, the counter becomes instrumental, and the pulse stops at the title. The bundled mixer does not ship a score; apply this only to a project-supplied bed.
- Music and effects could not be separated in the reference; instrument types and reverb were not measured.
- Balance the mix using measurements; make the final decision by listening.

## 11. Narration

Measurements are from subtitles for four videos (`analysis/script.md`). Word counts are based on English text.

| Rule | Measurement |
|---|---|
| Long hook | 58–118 s |
| Short opening sentence; no greeting, topic name, or channel name | 6–12 words |
| Steady pace | 2.16–2.47 words/s in the hook, 2.52–2.54 in the film. 2.77–2.99 while speaking |
| Frequent, short breaths | Non-speech share: 11–24% in the hook, 14.5–15.5% in the film. Longest pause 1.4–1.8 s |
| Few questions | 0–1 per hook |
| Few numbers, introduced early | 0–4 per hook. In two films, the first number appears at about 10 seconds |
| Negation list | All four hooks use a pattern like "not A, not B, not C" |
| One pivot sentence | Begins with "But" |
| Hook ends with an invitation | Uses "we" language; starts this way in 84–88% of hooks |
| Title is read aloud | 1.4–1.8 s of silence beforehand |
| Medium-length sentences | Film median 13–15 words, with occasional short, under-five-word punches |

- **Address the audience to fit the topic:** second person for a personal topic, first person singular for a personal recollection, and first person plural for a collective or historical topic.
- **Use one family of metaphors per film.** Establish it in the hook and use words from the same family through the ending.
- **Keep humor dry and brief:** follow a sentence about a disaster with a plain two-to-four-word judgment.
- **Do not hide uncertainty:** say "we do not know," then give two or three possibilities.
- **No "subscribe" or "like" requests within the film.**
- The 40-second hook template in `analysis/script.md` estimates 84–102 English words by compressing the shortest measured English hook. Treat that as a starting point, not a universal word budget.

## 12. Example film palette

Colors from the example film, taken from the `C` objects at the start of scene files. This is **one** palette, the one of a space film: it is the starter world `space`. Other worlds are in `engine/src/world.js` (section 5b).

| Role | Color | Where |
|---|---|---|
| Ink (basis for shadows) | `#1b0f52` | All scenes |
| Glow (basis for lights) | `#fff6c9`, `#fffbc8` | All scenes |
| Dark background, room | `#100d47` wall, `#0c0a3a` floor | Room |
| Dark background, space (top-to-bottom gradient) | `#070628` → `#0a1848` → `#0c2f6a` | World, orbit |
| | `#070628` → `#14105a` | Galaxy |
| | `#06102e` → `#0b3566` | Spiral |
| Dark background, title | `#07062a` → `#1b1568` → `#4c3ad0` | Title |
| Light background | `#fffbc8`; tones `#fbf2a8`, `#f6e88a`, `#f6c962`, `#e9b23e`; highlight `#fffbea` | Counter card |
| Type on light background | `#2a1470` | Counter card |
| Purples | `#2a1f92`, `#4c3ad0`, `#7b4dff` | Galaxy arms, origin and comparison labels |
| Pink | `#ff2e88` (dark `#c2187a`, light `#ff7fb5`) | Viewer and location labels, markers, title shadow |
| Sofa | `#e8336d` (dark `#9c1c66`, light `#ff6a8f`) | Room, counter, title |
| Mint green | `#3fe0b5` (dark `#2bc79c`) | Land shapes, hooded top |
| Cyan | `#39d7ff` | Atmosphere, phone light, world trail |
| Blue | `#2b8cf0`, `#1668d0` ocean; `#4b5bff` trousers; `#0f3f7a`, `#15559a` plant | World, room |
| Warm colors | `#ffd23f` yellow, `#ffb347` amber, `#ff9a3d` orange, `#ff6a4d` coral | Number labels, lamp, sun, galaxy core |
| Rug | `#c9502e`, `#e8703a` | Room |
| Skin and hair | `#ff8f8f`, `#2a1470` | Character |

- Each scene sets its own ink and glow colors at the start (`K.pal.ink`, `K.pal.glow`).
- In dark scenes, use purples one or two tones lighter than the background for tone-on-tone details: frame `#2b2496`, distant clouds `#0c0a44`, `#100d50`, `#120f58`.

## 13. Before delivering a scene

**Frame**
- [ ] `FPS = 30` for the universal delivery profile. Each scene is a pure function of `t`; the same timestamp always yields the same frame. Source reference measurements may use a different cadence; delivery cadence is set in `UNIVERSAL-VIDEO-DEFAULTS.md`.
- [ ] Inspect a full-size 1920 × 1080 frame, not only a small contact sheet.

**Surface and color**
- [ ] No shape has an outline.
- [ ] Every object has a flat fill, one dark band, and one light band or highlight.
- [ ] Shadows lean toward the ink color; lights lean toward the glow color. Avoid black and gray.
- [ ] The frame uses 3–5 tones. The purple family covers no more than two-thirds of the frame.
- [ ] Colors intended to read as blue contain green in their hue.
- [ ] Large, flat, quiet areas remain. Decoration does not cover everything.
- [ ] The four most common colors cover at least 43% of the frame.

**Mode**
- [ ] Dark mode: background is flat and dark, the bright subject is centered, and corners are dark through composition. Keep `vig` low.
- [ ] Light mode: no `glow`, no gradient, `vig: 0`.
- [ ] No vignette falls over a bright subject.

**Motion and camera**
- [ ] No second of the scene is completely still.
- [ ] Not everything moves at once; include pauses.
- [ ] The camera is either still or visibly moving (5–7% push per second or a clear pan).

**Type and narration**
- [ ] Labels appear with the spoken words; their timings are calculated from `u.say`.
- [ ] Labels leave before the motion that ends the scene.
- [ ] Uppercase and numbers use `toUpper` and `num` (both `en-US`).

**Join**
- [ ] The scene's first frame matches the previous scene's final frame, and its final frame matches the next scene's first frame.
- [ ] Every visual event has an audio cue.

## 14. Measurement definitions

| Measurement | In plain language |
|---|---|
| Brightness | 0 is black; 1 is white |
| Identical to previous frame | A frame indistinguishable from the one before it. A high value means the image often holds still |
| "Every-other" frame | A single repeated frame between two moving frames. A trace of animation made at 30 fps |
| Hard cut | More than half of the image changes in one frame, while the frames before and after are relatively still |
| Flowing transition | More than a quarter of the image changes in every frame for at least 0.1 seconds |
| Static, pan, push, pull | Measures how much the frame moves and scales every 0.1 seconds. If both are very small, the camera is counted as static |
| Zoom and pan speed | Median of moving intervals only. The measurement uses coarse steps: zoom medians across four videos and the example film take only three values (5.89, 7.44, 12.62). Read as "about 7%." |
| Dark / light background frame | Classified as dark or light according to the most common color in the frame |
| Corner / center brightness | Average brightness of the four corners divided by brightness at the center of the frame. Below 1 means darker corners |
| Chroma | Saturation in Lab color space. 0 is gray; higher values are more vivid |
| Color family | Colored pixels are divided into four families by hue angle: warm, green, blue, and purple. Saturated navy and pink fall in the purple family |
| Hue count | The color wheel is divided into 24 slices. Count slices with a significant share of the frame |
| Tile | The frame is divided into 48 × 27 tiles. `analysis/visuals.md` calls these 20-pixel tiles; because measurement uses a half-size frame, tiles are 40 pixels at 1920 × 1080 |
| Hard edge | An abrupt color change between neighboring pixels |
| Tile crossed by an edge | A tile containing at least one hard edge. A low value means the frame has many quiet areas |
| Gradient in an edge-free tile | If color still changes by more than 0.02 in a tile with no edge, it is not a flat fill; it contains a gradient or halo |
| Dark thin line (outline) | Pixels belonging to a thin line that is distinctly darker than the pixels on either side |
| Color bin | Each color channel is rounded to 16 levels, producing 4,096 bins. Count the smallest number of most common bins needed to cover 90% of the frame. Few bins mean a few flat colors; many bins mean many intermediate tones |
| Share of the four most common colors | Area covered by the four most common color bins |
| LUFS, LU, dBTP | Perceived loudness, loudness range, and true peak |

## 15. Second reference sample (by inspection)

Twenty frames from four more videos of the reference channel, supplied by hand as screenshots: *The Most Terrifying Virus on Earth* (4 frames), *Something Is Very Wrong Inside Neptune* (4), *Why Humanity Will Never Leave The Solar System* (8) and *Why Earth Sucks Compared to the Planet Hestia* (4). None of them is among k01-k04. The sample is small and was picked by hand, with an effort to avoid blue frames; the screenshots include the player's controls. **These are observations, not measurements:** the rough colour shares below use a simple hue binning on a fixed crop, not the definitions of section 14, and cannot be compared with the numbers in section 5. Full notes: `analysis/reference-notes-2.md`.

| Video | Dominant hue families (rough share of the picture) |
|---|---|
| Virus | teal 37%, red/pink 29%, purple 20% |
| Neptune | green 48%, yellow/orange 28%, black 12% |
| Solar System | navy 51%, purple 15%, red/pink 14% |
| Hestia | navy 33%, teal 26%, green 16% |

What the frames show that sections 1-14 do not say:
- **One colour world per scene.** The backdrop changes hue with place and mood (section 5b). Even in a space video, a scene set in an office in 1903 is burgundy and orange.
- **Vertical mood gradients in dark scenes** (dark teal to a lit teal floor; maroon to orange) are common, and often the only light source.
- **A data stage:** blue to indigo gradient, a glowing perspective grid on the floor and a faint grid on the wall, for timelines and comparisons (`gridStage()`).
- **Timeline tags:** a line with end dots, its colour running from tag to tag (orange to pink to violet), with a notched plate above each stop (`timeline()`, `plate()`).
- **Plates for time and place:** square-cornered pink plates (one of them flush with the top-left of the frame) carry a date or a place; rounded pink pills carry a running timer or a counter with rolling digits. In the solar-system video, pink is the colour of time and place.
- **Speech without a bubble:** short white text with a small curved tick pointing at the speaker (`say()`). In this sample a bubble appears only to hold a picture.
- **Two type voices:** a rounded geometric sans for titles and labels, and a squared technical face in orange or cyan for readouts and layers in data scenes. The kit loads only Poppins (section 9); adding a second face is an engine change.
- **Out-of-focus discs and sparkles** (`bokeh()`, `sparkle()`), with dust-like particles, fill wonder and magic scenes. They are denser than section 6's "quiet areas" suggest.
- **Light patterns on walls:** soft horizontal stripes of light (they look like window blinds) cross a room scene.
- **Skin tones follow the character and the scene:** from dark brown to peach and orange. They are not locked to one palette.
