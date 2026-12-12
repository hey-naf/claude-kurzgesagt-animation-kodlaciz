# Never Still

Worked example: an illustrated 40-second hook. 16:9, 1920 × 1080, 30 fps. Flat-vector explainer style, one narrator.

> **Timing warning — historical only:** The original narration recordings were omitted. The line starts, durations,
> scene/shot timing, beats, and audio-to-visual alignment documented here are historical measurements from the
> original recordings, which were in a different language, not timings for this English script. The illustrated 40-second timeline does **not** prove that this script
> fits 40 seconds. Record new narration and time it from its own audio before setting line starts, durations, shot
> boundaries, or visual beats. Treat the script text and shot descriptions below as a worked example, not a reusable
> edit. See `voice/voice-notes.md`.

For a new project, supply its narration in `voice/lines/L01.wav` through `L10.wav`. Until files exist,
`engine/audio/mix.py` warns once per missing line, skips it, and still renders the procedural effect mix. No speech is
ever generated or substituted by the engine.

## Idea

You sit still on a sofa. But the planet beneath you turns, the planet races around the Sun, and the Sun moves through
the galaxy.

The film shows this in four steps:

1. **Room.** You, apparently at rest.
2. **Three speeds.** The camera pulls back at each step as the speed grows: 1,300 km/h, 107,000 km/h, 230 km/s.
3. **Proof.** A counter tracks how far you travel while one sentence is spoken.
4. **Consequence.** There is no return to that point. We come back to the room, an invitation arrives, and the title lands.

The narrator speaks directly to the viewer as "you." Each number appears as it is spoken.

## Script (92 English words)

The English text is retained as a worked example. Line starts and durations below are historical measurements from the
omitted original narration, not timings for these English lines. The word counts are counts of the English text only;
they do not predict spoken duration or prove it fits the illustrated 40-second timeline. Re-time every new narration
from its own audio.

| # | English line | Historical start* | Historical duration* | English words |
|---|---|---|---|---|
| L01 | You are sitting completely still right now. | 0.70 s | 1.97 s | 7 |
| L02 | Or so you think. | 3.70 s | 0.94 s | 4 |
| L03 | The planet beneath you is turning at 1,300 kilometers per hour. | 6.40 s | 3.92 s | 11 |
| L04 | That planet is racing around the Sun at 107,000 kilometers per hour. | 11.48 s | 4.20 s | 12 |
| L05 | The Sun is moving through the galaxy at 230 kilometers per second. | 16.86 s | 4.19 s | 12 |
| L06 | By the time this sentence ends, you will be 1,000 kilometers from where you started. | 22.15 s | 3.85 s | 15 |
| L07 | And you will never return to that point. | 27.60 s | 2.16 s | 8 |
| L08 | There are no stops, no breaks, no fixed points in the universe. | 30.80 s | 3.65 s | 12 |
| L09 | Come, let's see where we're going together. | 34.90 s | 1.56 s | 7 |
| L10 | You never stop moving. | 37.90 s | 0.71 s | 4 |

*Historical timing definitions and measurements from the omitted original narration; do not apply to new audio.*

- **Start:** the second the line's audio file was placed in the film (`LINES` in the original `story.js`). The omitted
  recordings had 0.08 s of leading silence, so speech began that much later than the listed historical start.
- **Duration:** spoken audio excluding leading and trailing silence. The figures above were measured from those omitted
  recordings; they are not estimates of the English lines' durations.
- **Total speech:** 27.2 s in the omitted recording. The associated illustrated timeline had about 32% without speech.
- **Longest gap without speech:** 1.8 s in that recording, between L02 and L03.

These values describe only the original timing/alignment example. Do not use them as defaults or assume the English
script matches the illustrated edit. Record and measure new narration, then adjust line starts, shot boundaries, and
visual beats to its audio. The original `story.js` is an implementation reference, not proof of fit for new narration.

**Voice:** one narrator. Original voice recording is not shipped. Recording guidance is in
`voice/voice-notes.md`; supply new lines as `voice/lines/L01.wav` … `L10.wav`.

## Shots (8 shots, 7 scene modules)

There are seven joins in the illustrated example: six designed as flowing transitions and one hard cut (at the title
only). See `analysis/visuals.md` for how the measurement counted them in the sample film.

The shot seconds below describe the illustrated 40-second edit built around the omitted original narration. They are
historical, not timings for the English script, and they do not demonstrate that these English lines fit those shots.
Use the shot descriptions as a visual worked example; time any new edit from its own recorded narration.

| Historical seconds* | Shot | Line refs | On screen | How it joins to the next shot |
|---|---|---|---|---|
| 0–5.9 | `room` (`room.js`) | L01, L02 | Night, indoors. You looking at a phone on a sofa. A cone of lamplight, the moon and a city in the window, a cat on the rug, a clock ticking on the wall every second. The camera pushes in slowly. On "Or so you think" the room stirs: curtains, plant, the cat's tail. You lift your head and the phone drops to your lap. | In the last 0.7 seconds the lens flies out of the window at the Moon. The Moon's cream grows to fill the frame; the last frame is flat cream. |
| 5.9–11.08 | `earth` (`earth.js`) | L03 | The first frame is flat cream. The cream closes into a disc over one window light on the night side (0.36 s). The lens pulls back from that light; Earth enters the frame and turns. A "You" pin drops onto the globe. An arrow grows along the latitude beside it, labeled **1,300 km/h**, with "At this latitude" underneath. | In the last 0.45 seconds the lens flies back. Earth shrinks and comes to rest on the right of the frame, at an agreed point (`JOIN`). |
| 11.08–16.46 | `orbit` (`orbit.js`) | L04 | The same Earth in the same space; the lens is still flying back. The Sun on the left: halos, rays, arcs of flame at its edge. Orbits drawn as rows of small pills. Earth runs, leaving a trail of light behind it. Bottom right, a comparison: "Passenger jet · 900 km/h." Then a label tied to Earth: **107,000 km/h**. | In the last 0.45 seconds the lens pulls back 50×. The Sun is left as a single bright dot in the middle of the frame. |
| 16.46–21.75 | `galaxy` (`galaxy.js`) | L05 | The previous shot's sky thins out over 0.34 seconds; the galaxy comes up beneath it. That dot becomes one star of the tilted Milky Way. Spiral arms built from thousands of dots; a layered, glowing core in the middle. A "You're here" pin drops onto the Sun. The Sun's coming path extends as a glowing arrow. Label: **230 km/s**. | A cream circle grows out of the base of the pin and fills the frame. The last frames are flat cream. |
| 21.75–27.35 | `counter` (`counter.js`) | L06 | The film's only light scene: a flat information card on cream. The counter starts 0.3 s before its sentence, from 0 km at 230 km a second. The sofa slides along a track of 50 km pills; the pills it passes turn violet. | 350 km scale marker: "Scale -> 350 km." At 1,000 km the flag goes up and the counter jumps. | In the last 0.3 seconds the card's pieces shrink away and the sofa leaves to the right; the last frame is flat cream. In the next scene the cream closes into a disc over the "Where you started" marker (0.4 s). |
| 27.35–30.4 | `spiral` (`spiral.js`) | L07 | The Sun flies up and to the right with a tail of fire behind it. Three planets circle it, drawing corkscrew trails; a "You" label beside Earth. Bottom left, a dashed ring: "Where you started." It shrinks and fades through the shot. | In the last 0.4 seconds the lens dives at Earth; Earth's light fills the frame. The last frame is flat, very pale blue. |
| 30.4–36.7 | `room2` (`room.js`, `draw2`) | L08, L09 | The same room; the pale light disperses in 0.3 seconds. The stars in the window now streak. On "stops", "breaks", "fixed points" three badges appear (a stop sign, a pause mark, a map pin); each is swept away to the left on its "no". On "Come…" the lens closes in on the face. | Hard cut. |
| 36.7–40 | `title` (`title.js`) | L10 | Title card: a night running from navy down to violet, stars streaking sideways. The flying sofa as the emblem. **YOU** and **NEVER STILL** arrive letter by letter from the left (done in 1.2 s). Underneath, a line of pills marching right. The title does not settle; it slides slowly right. The narrator reads it out. | Film ends. |

## Historical beats: original audio-to-visual alignment

> These beat offsets and film timestamps describe alignment to the omitted original narration only. They are not
> alignment instructions for the English text. Re-identify every spoken beat from new narration before using or
> adapting any visual timing. The illustrated 40-second timeline is not evidence that this English script fits.

The original scenes counted from the moment a line started. The historical numbers below were constants in the
original scene files.

| Shot | Beat | Historical offset after line start | Historical film time |
|---|---|---|---|
| `room` | The room stirs, the head lifts | L02 + 0.5 s | 4.2 s |
| `earth` | "You" pin | L03 + 0.1 s | 6.5 s |
| `earth` | Arrow, then 1,300 km/h | L03 + 2.45 s | 8.85 s |
| `orbit` | Passenger jet | L04 + 1.4 s | 12.9 s |
| `orbit` | 107,000 km/h | L04 + 2.75 s | 14.2 s |
| `galaxy` | "You're here" pin | L05 + 0.28 s | 17.1 s |
| `galaxy` | The Sun's path starts to extend | L05 + 1.6 s | 18.5 s |
| `galaxy` | 230 km/s | L05 + 2.75 s | 19.6 s |
| `counter` | Counter and sofa start | L06 − 0.3 s | 21.85 s |
| `counter` | Scale marker · 350 km | L06 + 1.22 s | 23.4 s |
| `counter` | 1,000 km flag | L06 + 4.05 s | 26.2 s |
| `spiral` | "You" label | L07 + 0.3 s | 27.9 s |
| `room2` | Three badges | L08 + 0.6 / 1.55 / 2.65 s | 31.4 / 32.35 / 33.45 s |
| `room2` | Badges swept away | L08 + 1.1 / 1.9 / 3.35 s | 31.9 / 32.7 / 34.15 s |
| `title` | Last letter home | shot start + 1.16 s | 37.86 s |

The number-label speech moments were read from the omitted recording. In early drafts the labels ran 0.3–0.5 s late.
This is historical alignment data only; re-read and reposition every number label against the new recording before
using the visual design. Do not inherit these beat times.

## Label colors

One color carries one meaning across the whole film.

| Color | Meaning | Where |
|---|---|---|
| Pink plate, white text | The viewer | "You" (`earth`, `spiral`), "You're here" (`galaxy`), pins |
| Yellow plate, dark text | A speed or a distance | 1,300 km/h, 107,000 km/h, 230 km/s, the 1,000 km flag |
| Violet plate, white text | Starting point | "Where you started" (`counter` and `spiral`) |
| Dark violet plate | Comparison and scale | "Passenger jet · 900 km/h", "Scale -> 350 km" |

The three main number labels are all 64 px.

## Facts

| Claim | Basis | Decision in the film |
|---|---|---|
| Earth turns at 1,300 km/h | Equatorial rotation is about 1,670 km/h. Speed falls with latitude: 1,670 × cos 39° ≈ 1,300 km/h. 39° north is the latitude used by the sample marker. | The screen says "At this latitude". The number does not hold at another latitude. |
| Earth around the Sun at 107,000 km/h | Mean orbital speed is 29.8 km/s. 29.8 × 3,600 ≈ 107,000 km/h. | Rounded number spoken. |
| Passenger jet: 900 km/h | A round cruising speed, for comparison. | On screen only, not in the voice. Not checked against a source. |
| The Sun through the galaxy at 230 km/s | The Sun's speed around the galactic centre is about 230 km/s. | An approximate figure, spoken rounded. |
| "By the time this sentence ends, a thousand kilometres" | In the omitted recording, the sentence took 3.85 s. At 230 km/s that covers 885 km. 1,000 km needs 4.35 s. | In the historical edit, the counter starts 0.3 s before the line (`LEAD` in `counter.js`) and reaches 1,000 about 0.1 s after it ends; the flag goes up at that moment. Had the counter started with the line it would have shown 885 km at the end. These timings do not apply to a new read. |
| Reference distance for scale: 350 km | Straight-line distance for scale, rounded. | On screen only, as the "Scale -> 350 km" marker. |
| "You will never return to that point" | Because the Sun moves through the galaxy, Earth's path is not a closed circle but a lengthening spiral. | The spiral shot is a diagram: orbit sizes, lap times and the viewing angle are not to scale. |
| "No fixed point" | Speed is always measured against something; no absolutely motionless point is defined. | The third item of the negation list. |

**The three speeds are not added up.** Each is measured against something else: rotation against Earth's centre,
orbit against the Sun, 230 km/s against the galactic centre. That is why the film never gives a total; the counter
counts at 230 km/s only.

There is no bibliography file in this package. The numbers are ordinary textbook values. Verify each one against a
current source before publishing your own film, and name the source in the description.

## How the script follows the recipe

The recipe is in `analysis/script.md`: the patterns that came out of the reference channel's four hooks, applied to
the illustrated 40-second example. This timing is not validated for the English narration.

The table compares the retained English text with the recipe. Any seconds, pauses, percentages, or speech-gap figures
in the right column are historical measurements from the omitted recording and its illustrated edit, not properties of
a new English performance. Word counts refer to the English text only and do not establish speaking duration.

| Rule or pattern in `script.md` | Example observation (historical timing where applicable) |
|---|---|
| First sentence short, present tense, addressed to the viewer. No hello, no topic introduction. | "You are sitting completely still right now." 7 words. |
| First number inside the first 10 seconds, in an everyday unit. | The first number is 1,300 kilometers per hour; it appeared around second 9 in the historical edit. |
| At most 2–4 numbers in the hook. | 4 numbers spoken: 1,300, 107,000, 230, 1,000. |
| At most one question. | No question. Neither reference hook has one. |
| Explanation with a colon: setup first, then the answer. | L03, L04 and L05 follow that pattern. |
| One turn sentence that reverses the direction. | "Or so you think." The recipe starts it with "But"; here it is "Or". |
| An invitation in "we" language ends the hook, in its last 15%. | "Come, let's see where we're going together." It appeared at second 34.9 (87% of the film) in the historical edit. |
| 1.4–1.8 s of silence after the invitation, then the spoken title. | 1.4 s between L09 and L10. Then "You never stop moving." |
| At least 15% of the duration without speech; no single gap over 1.8 s. | 32% without speech. Longest gap 1.8 s. |
| 60–74 source-language words for the original 40-second hook (an unmeasured estimate) | 69 source-language words. |
| One or two sentences under 5 words. | L02 (4 words) and L10 (4 words). |

**Where it departs from the recipe**

- Beat 6 of the recipe asks for an identity metaphor built on a big number ("you are actually … a society"). This script puts a live experiment in its place: "By the time this sentence ends…".
- In the historical edit, the share without speech was 32%; reference hooks run 11–24%. The transitions fill the gaps.
- No single metaphor family was built. The script uses measurement instead of metaphor.
