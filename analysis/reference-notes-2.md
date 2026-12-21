# Reference notes 2: a second sample, by inspection

Added in v1.5. Twenty frames from four videos of the reference channel that are **not** among the four measured in `visuals.md` (k01-k04: *Dying Is Complicated*, *How I Survived Late-Stage Cancer*, *You Will Only Like Half of This Video*, *Humanity's First Civilization*). The frames were supplied by hand as screenshots.

| Video | Frames | What the frames show |
|---|---|---|
| *The Most Terrifying Virus on Earth* | 4 | A red-orange horror scene with a skull-faced figure at a grave; a family on a teal gradient with short speech lines; a teal micro-world of cells with red glowing dots; four virus particles on a maroon-to-orange gradient |
| *Something Is Very Wrong Inside Neptune* | 4 | A flat yellow-orange ocean with an orange techno readout; a layered-planet diagram on black with a navy grid and leader lines; two green scenes with an astronaut, dust, sparkles and bokeh discs |
| *Why Humanity Will Never Leave The Solar System* | 8 | A navy sky with a violet rock and an orange ring under a pink-violet label; a split screen of a spacecraft and a crew; a galaxy with map pins and a rolling "Year ..." counter; two planets and a mascot; a camp under a night sky; a burgundy 1903 office with a pink date plate; a blue-to-indigo timeline stage with a glowing grid and notched tags |
| *Why Earth Sucks Compared to the Planet Hestia* | 4 | A split of a cold pale scene and a lush bright one with two thermometers; a bright cyan-and-yellow forest; a navy comparison card with rounded frames; a violet alien lab with a hologram |

## Limits

- **Twenty frames only, hand-picked.** The person who supplied them tried to leave out blue frames, so the sample leans away from blue.
- **Screenshots include the video player's controls** (progress bar, buttons, a replay graph). Those are not part of the picture. A fixed crop removed most of them for the rough counts below.
- **Frame-to-video assignment** follows the visible titles and the subject of each frame (two family and cell frames carry no title and were assigned to the virus video by subject).
- **The colour counts are rough.** They bin pixels by HSV hue (red/pink, orange/yellow, green, teal, blue/navy, purple/violet, plus black and neutral) on a 160 x 90 reduction. They do not follow the Lab definitions of `visuals.md` and must not be compared with its numbers.

## Rough hue-family shares (share of the picture)

| Video | Largest families |
|---|---|
| Virus | teal 37%, red/pink 29%, purple 20%, black 7% |
| Neptune | green 48%, yellow/orange 28%, black 12%, navy 4% |
| Solar System | navy 51%, purple 15%, red/pink 14%, teal 9% |
| Hestia | navy 33%, teal 26%, green 16%, purple 12% |

By frame, navy or purple was the largest family in 10 of the 20 frames: seven from the solar-system video, the Hestia comparison card, the violet alien lab, and one dark virus frame that bins as purple. In the other 10 the largest family was red, teal, black, yellow-orange, green or burgundy.

## Observations that feed the guide

Each of these is in `STYLE-GUIDE.md` section 15 and, where it can be drawn, in `engine/src/extras.js`.

1. **A colour world per scene.** Hue follows place and mood: red for threat, teal for the inside of a body, yellow-orange for heat and pressure, green for an alien deep, burgundy for the past, bright cyan and yellow for a good place, violet for a friendly machine interior, blue-to-indigo for data, navy for space.
2. **Vertical mood gradients in dark scenes**, often the only light source (teal floor glow, maroon to orange).
3. **The data stage:** blue-to-indigo gradient, perspective grid floor with a glow on the horizon, a faint grid on the wall. Used for timelines and comparisons.
4. **Timeline tags:** end dots, a line whose colour runs between the tags' colours, notched plates above the stops.
5. **Plates for time and place:** square-cornered pink plates (one flush with the top-left) and rounded pink pills for a timer or a rolling counter.
6. **Speech as text plus a curved tick** pointing at the speaker. A bubble appears only to hold a picture.
7. **Two type voices:** a rounded geometric sans for titles and labels, a squared technical face in orange or cyan for readouts in data scenes.
8. **Bokeh discs, sparkles and dust** fill wonder scenes more densely than section 6's quiet areas suggest.
9. **Light patterns:** soft horizontal stripes across a wall.
10. **Skin tones** range from dark brown to peach and orange and follow the character.

## What would make this a measurement

Measuring this sample the way `visuals.md` does needs one-minute clips at 1080p with no player controls, from several videos (at least two on space or physics), and a measurement script written to the definitions in section 14 of the style guide. Neither is part of the package.
