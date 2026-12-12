# Never Still: voice notes

## Status and timing warning

The original narration recordings were omitted. This folder contains the English script text and recording notes, not a
finished voice track.

`story.js` describes an illustrated 40-second example edit. That timeline was aligned to the omitted original
recording; it does **not** show that the English script fits 40 seconds. The old measurements in
`lines/durations.json` are historical data for that recording only. Do not use them as English line durations or as
recording targets. The historical line starts, durations, beats, and alignment are documented in
`../SCRIPT.md`.

## Recording new narration

- Use the English lines in `lines.json` as the text for this worked example.
- Record one consistent narrator, either as a continuous take with clear pauses or as separate lines.
- For separate files, use `lines/L01.wav` through `lines/L10.wav`.
- Measure the new audio itself, including speech duration and leading/trailing silence. Replace or regenerate
  `lines/durations.json` from those measurements before using it.
- Re-time line starts, shot boundaries, and visual beats against the new recording. Adjust the edit if the English
  narration does not fit; do not stretch or assume the existing 40-second timeline is valid.
- Rebuild and listen to the mix after adding the files. The mix script skips missing narration files and can still
  render its procedural effect mix; music and ambience are off by default, and it does not generate or substitute speech.

A possible delivery direction for this example: calm, warm, clear, conversational, with a light hint of dry humour.
Keep the pace natural, and use pauses that serve the new read rather than matching any old timing.