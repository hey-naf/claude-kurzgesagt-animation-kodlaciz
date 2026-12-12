# AGENTS.md

This repository is a reusable skill and rendering toolkit for 16:9, flat-vector explainer films. It is not a default video project: treat every requested film as new, using the user's topic, script, voice files, segment, and brief.

Before producing a video, read `SKILL.md` and `UNIVERSAL-VIDEO-DEFAULTS.md` and follow them. Read `STYLE-GUIDE.md` and `analysis/` as measured style references only; their observations are not production defaults and must not replace the universal profile or the current project's requirements.

- The worked example story is `stories/never-still/`. Its English narration text and notes are examples only; no narration audio or finished MP4 is included. Do not assume or reuse the example's story, script, timing, audio, assets, or score for a new video. The user may supply the script or ask you to draft one; when drafting, use `analysis/script.md` as a measured reference, not a fixed formula.
- The kit-testing workbench is `stories/playground/`; it is not part of the example film.
- Put each new story and its project-specific inputs and outputs under `stories/<name>/`.
- For any render that may outlast a turn, use `node render.mjs <story> --resume` and follow the resumable protocol in `SKILL.md`; the default renderer still streams frames without a cache.
- Setup: run `npm install` from `engine/`, install Python packages with `pip install -r requirements.txt`, and provide ffmpeg and Google Chrome (or set `CHROME_PATH`).
- Do not draw Kurzgesagt's birds, ducks, or logo. Make original figures with `engine/src/figure.js`.
- Reply to the user in English.
