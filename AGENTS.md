# AGENTS.md

This repository is a reusable skill and rendering toolkit for 16:9, flat-vector explainer films. It is not a default video project: treat every requested film as new, using the user's topic, script, voice files, segment, and brief.

Before producing a video, read `SKILL.md` and `UNIVERSAL-VIDEO-DEFAULTS.md` and follow them. Read `STYLE-GUIDE.md` and `analysis/` as measured style references only; their observations are not production defaults and must not replace the universal profile or the current project's requirements.

- The worked example story is `stories/never-still/`. Its English narration text and notes are examples only; no narration audio or finished MP4 is included. Do not assume or reuse the example's story, script, timing, audio, assets, or score for a new video. The user may supply the script or ask you to draft one; when drafting, use `analysis/script.md` as a measured reference, not a fixed formula.
- The kit-testing workbench is `stories/playground/`; it is not part of the example film.
- `stories/worlds/` is a swatch book for the colour worlds and the data-stage helpers (`engine/src/extras.js`); it is not part of any film.
- Put each new story and its project-specific inputs and outputs under `stories/<name>/`.
- For any render that may outlast a turn, use `node render.mjs <story> --resume` and follow the resumable protocol in `SKILL.md`; the default renderer still streams frames without a cache.
- Setup: run `npm install` from `engine/`, install Python packages with `pip install -r requirements.txt`, and provide ffmpeg and Google Chrome (or set `CHROME_PATH`; set `NO_SANDBOX=1` when running as root).
- **Choose the palette of each scene from its place and mood** (`engine/src/world.js`, `STYLE-GUIDE.md` section 5b). Starter worlds are examples, not a menu; run `check()` on a world you build. Meaning colours belong to the style lock and are never part of a world. Do not default to navy or purple unless the scene is space, night or the cosmic scale.
- **Sound effects:** give cues an `ev` (one of 19 events) and let `mix.py` pick from Naf's votes in `sfx/sfx-decisions.json`. Trust the votes over file names, never request a removed sound, and read `audio/sfx-report.txt`. Silence is fine: add a sound only for a visible event.
- Do not draw Kurzgesagt's birds, ducks, or logo. Make original figures with `engine/src/figure.js`.
- Reply to the user in English.
