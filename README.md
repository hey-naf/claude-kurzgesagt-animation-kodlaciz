# Kurzgesagt Explainer

A reusable toolkit for making 16:9, Kurzgesagt-inspired explainer films with Canvas 2D and deterministic, frame-by-frame Puppeteer capture. It includes a drawing engine, a worked example story, a small kit-testing scene, reusable sound effects, and measured visual and audio references.

This repository is a skill and toolkit, not a preselected video project. Treat each requested video as new: use the user's topic, script, voice files, and requirements. The included stories are examples, not assumed inputs or defaults.

## About this repository

This is an English-first, production-ready distribution of the **kurzgesagt-stili** engine created by **[kodlaciz](https://github.com/kodlaciz)** — original repository: [kodlaciz/kurzgesagt-stili](https://github.com/kodlaciz/kurzgesagt-stili), MIT licensed.

kodlaciz designed and built the drawing kit, the scene grammar, the example film, and the measured style analysis. That work is the reason this package exists, and the visual engine here is unchanged. This distribution adds a production layer on top of it:

- **`Instructions-v6.2.docx`** — the full production document: locked delivery profile, per-sentence voiceover handling, sound policy, render and review workflow, and delivery rules.
- **Style locks named after the story number** (`18. Part 1.md` → `18. STYLE-LOCK.md`), so a multi-part film cannot drift or be renamed by a later part.
- **Opt-in resumable rendering** (`--resume`) for long films: atomic frame writes, skipping finished frames, and a source fingerprint that refuses a cache built from different scene files.
- **Library-first sound effects:** the mixer loads `sfx/` recordings when a cue names one, synthesizes only genuine gaps, enforces a whoosh budget, and reports every generated sound.
- **English by default** throughout prose, filenames, and examples.

If you want the original engine without the production packaging, start at the upstream repository.

## Examples

These contact sheets come from a **126-second explainer about the exoplanet HD 189733 b**, produced end to end with this engine: Canvas 2D scenes, deterministic frame capture, narration placed one sentence at a time, and a sound mix built from the bundled effect library. Each sheet holds six frames from consecutive beats. Descriptions of every sheet are in [`Examples/`](Examples/README.md).

![Contact sheet: habitable-zone worlds, the solar system, and 6,400+ confirmed planets](Examples/skill-1-t2.jpg)
*Breathable sky, twin suns, warm oceans; the solar system; 6,400+ confirmed planets.*

![Contact sheet: the planet line-up, measured and unknown orbits, 64 light-years](Examples/skill-1-t3.jpg)
*The planet line-up, measured versus unknown orbits, and 64 light-years to HD 189733 b.*

![Contact sheet: warm oceans, the star, and the cobalt-blue planet](Examples/skill-1-t4.jpg)
*The star at 64 light-years, and the cobalt-blue planet beside it.*

![Contact sheet: Hubble transit measurement, water, no solid ground](Examples/skill-1-t5.jpg)
*Hubble measuring an atmosphere during transit; liquid water; "no solid ground".*

![Contact sheet: silicate haze, glass, a 2.2-day orbit, 1,800 °F](Examples/skill-1-t6.jpg)
*Silicate haze, the raw material of glass; a 2.2-day orbit; 1,800+ °F; one side always facing the glare.*

![Contact sheet: James Webb spectrum, quartz, 5,000 mph winds](Examples/skill-1-t7.jpg)
*James Webb's measured spectrum; quartz is silica; 5,000 mph winds.*

![Contact sheet: the expected storm, no drop seen, hydrogen sulfide](Examples/skill-1-t8.jpg)
*The expected storm, "no drop seen", hydrogen sulfide, toxic air.*

## Which guidance is authoritative?

- **[Universal video production defaults](UNIVERSAL-VIDEO-DEFAULTS.md)** defines the default workflow and final delivery profile. Follow it unless the user supplies a different standard.
- **[Style guide](STYLE-GUIDE.md)** and **[`analysis/`](analysis/)** contain measured observations from reference videos. They are reference material, not production defaults; use them to understand the style, not to override the universal video profile or the current project's brief.
- **[SKILL.md](SKILL.md)** explains how to use the engine and its drawing API.

An earlier version of this package shipped a compressed sample MP4. It has been removed: this repository ships no video sample, which keeps the download small. Render the example locally if you want to see it; rendered videos belong in each story's ignored `out/` directory.

## Included stories and references

- `stories/never-still/` is a worked example: `story.js` assembles its scenes, `SCRIPT.md` documents the example, and `voice/` contains narration text and notes. The narration audio files are not included; supply project-specific recordings before expecting a voiced mix.
- `stories/playground/` is a small workbench for testing the kit and its drawing elements. It is not part of the example film.
- `sfx/` contains the preferred reusable sound-effects library and its manifest. The bundled mixer loads a library file when a cue names it with `sfx`, and falls back to procedural synthesis only for a sound the library does not contain.
- `analysis/` contains reports and raw measurements of reference videos. These describe what was measured; they are not preset settings for new projects.

The project is an independent, Kurzgesagt-inspired implementation. It is not affiliated with Kurzgesagt and contains none of the channel's artwork, characters, footage, or audio. Make original characters and visuals for each project.

## Quick start

| Requirement | Used for |
|---|---|
| Node.js 18 or newer | `render.mjs` and `serve.mjs` |
| Google Chrome | Drawing the frames |
| ffmpeg | Turning frames into video; also used by the audio mix. It must be callable from the command line. |
| Python 3 and NumPy | Audio mix (`pip install -r requirements.txt`) |

```bash
cd engine
npm install
node render.mjs never-still --stills=2,9.5,15,20.5,26.6,29,33.6,38.5
node render.mjs never-still --cues
python audio/mix.py ../stories/never-still
node render.mjs never-still --name=never-still_v1
node render.mjs never-still --resume --name=never-still_v1   # resumable frame cache
```

The commands above use `never-still` only as an example of the engine interface. For a new video, substitute its own story directory and follow the universal profile and project instructions.

In order:

1. **`npm install`** installs `puppeteer-core`, which drives the browser.
2. **`--stills`** captures the chosen seconds. The contact sheet is written to `stories/never-still/out/stills.jpg`, and full-size frames go in `out/stills/`. Look at these first.
3. **`--cues`** writes the audio cues and line timings to `stories/never-still/audio/cues.json`.
4. **`mix.py`** places the voice lines, synthesizes the project-approved effects, and writes `audio/mix.wav`. Music and ambience are off by default and require an explicit project-specific bed.
5. **`--name`** renders the film: 1920 × 1080, 30 frames per second, 40 seconds. The output is `out/never-still_v1.mp4`. If `audio/mix.wav` exists, it is included; otherwise the film is silent.

The renderer may produce an intermediate MP4. Apply the final master settings from [UNIVERSAL-VIDEO-DEFAULTS.md](UNIVERSAL-VIDEO-DEFAULTS.md) in the final encode.

### Options

| Option | What it does |
|---|---|
| `--stills=1,5.5,12` | Produces a contact sheet of those seconds instead of a film |
| `--cols=4` | Sets the contact sheet's column count (default 3) |
| `--name=…` | Sets the output name. Use it without an extension for a film (`--name=demo`), and with an extension for a contact sheet (`--name=room.jpg`) |
| `--scale=0.5` | Renders a half-size draft |
| `--from=10 --to=16` | Renders only one part of the film |
| `--crf=16` | Sets video quality (default 16; a higher value produces a smaller file) |
| `--cues` | Writes `cues.json` only, then exits |
| `--resume` | Writes deterministic PNG frames to a cache, skips existing frames, then encodes |
| `--cacheonly` | Fills the `--resume` frame cache and exits without encoding |
| `--frames=DIR` | Chooses a different frame-cache directory (implies `--resume`) |

### Live preview

```bash
node serve.mjs
```

The command prints an address such as `http://127.0.0.1:8123/engine/index.html?story=never-still`. Open it in a browser to play the film on a loop.

- `&t=22` starts the film at 22 seconds.
- `&scale=0.5` halves the canvas size.
- To use another port, run `node serve.mjs 9000`.

### If something goes wrong

- **Chrome cannot be found:** `render.mjs` looks for Chrome in the standard installation locations on Windows, Linux, and macOS. If yours is elsewhere, set the `CHROME_PATH` environment variable or add the path to the `CHROME` list at the top of the file.
- **`mix.py` cannot find a line file:** `stories/<story>/voice/lines/` should contain one `.wav` for every ID in `LINES`. Missing lines are skipped with a warning, so the mix still renders its effect track but has no narration for those lines. The sample's narration audio is not shipped; add your own recordings before expecting a voiced mix.
- **An interrupted `--resume` render restarted at frame 0:** the cache path was different, or the process was killed before any frame was written. Check the log and the frame count. Do not delete a cache just because the process died; rerun the same command.
- **`--resume` refused the cache:** a story file or render setting changed. Move `out/frames_full/` (or the `--frames=` directory) to the Recycle Bin and rerun, or choose a new `--frames=` path. Never mix old and new scene frames.
- **The film is silent:** `audio/mix.wav` is missing. Run steps 3 and 4 first.

The toolkit was developed and tested on Windows.

## Folders

| Path | Contents |
|---|---|
| `engine/src/kit.js` | Drawing language: timing, color, paths, `solid` (fill plus dark and light bands), light, camera and layers, type and labels, and the finishing pass (vignette, grain) |
| `engine/src/figure.js` | People and a cat: head, facial expressions, two-bone arms and legs |
| `engine/src/main.js` | Loads the story and exposes `window.render(t)` to draw one frame |
| `engine/render.mjs` | Frame-by-frame rendering: captures each frame from the browser and sends it to ffmpeg, with an optional resumable frame cache |
| `engine/serve.mjs` | Small local server for live preview |
| `engine/audio/mix.py` | Per-line voice placement, library-first SFX, procedural fallback for gaps, SFX policy report, and loudness normalization. Music and ambience are silent by default |
| `engine/fonts/` | Poppins font files and their license |
| `stories/never-still/` | Example story: `story.js` (the edit), one file per scene, `SCRIPT.md`, and `voice/` |
| `stories/playground/` | A small workbench for trying the kit: figures, labels, and a halo |
| `Examples/` | Contact sheets from a 126-second test film: repository documentation, not part of the downloadable package |
| `STYLE-GUIDE.md` | The style rules, each with its measured value |
| `SKILL.md` | Usage guide for the agent: work order, kit functions, and lessons learned |
| `AGENTS.md` | First steps for an AI opening the repository |
| `analysis/` | Four reports and a summary: `README.md`, `script.md` (text), `audio.md` (audio), `channel_topics_titles.md` (topics and titles), and `visuals.md` (visuals) |
| `analysis/data/` | Raw measurement data (JSON): four reference videos and the example film's measurements |
| `requirements.txt` | Python packages |

Measurement reports and data live in `analysis/`: `analysis/README.md` is the summary, `analysis/visuals.md` contains the visual measurements (including the example film's column), and `analysis/data/` holds the raw numbers.

## What the package includes

- The engine and drawing kit described above.
- The complete source of the example story: 8 shots and 7 scene files.
- The example's narration text and notes: `voice/lines.json` and `voice/voice-notes.md`. The narration audio itself is not shipped.
- The film on paper: `stories/never-still/SCRIPT.md` (text, shots, and facts).
- Five weights of the Poppins font, including Latin Extended glyphs.
- Measurement reports and raw measurement data: `analysis/`.
- No finished sample MP4. Render the example locally to produce one.

## What the package does not include

- **Reference videos and frames.** They are not distributed.
- **The channel's characters and logo.** The birds, ducks, and logo belong to the channel and were deliberately left out of the kit. The person and cat in the kit were drawn for this package.
- **Measurement tools.** The tools are not shared; the measurement data is in `analysis/data/`.
- The commands above can produce a mix and a local video render (1920 × 1080, 30 frames per second); the rendered file is not a shipped sample.
- **No default score.** The bundled mixer leaves music and ambience silent. If a project explicitly asks for music, add a project-specific bed and keep it at the measured relationship to the voice.
- **A ready-made object library.** Drawings such as the Earth, Sun, galaxy, and sofa are not part of the kit; they live in the example story's scene files and can be used as references.
- **A longer film.** The example is 40 seconds. This package has not been used to make a longer film.

The example film is not within the reference range on every measurement. The measurements where it falls outside the range are listed at the end of `analysis/visuals.md`.

## Starting a new film

The work order, scene-file rules, and kit functions are in [SKILL.md](SKILL.md). Read [STYLE-GUIDE.md](STYLE-GUIDE.md) before drawing, and follow [UNIVERSAL-VIDEO-DEFAULTS.md](UNIVERSAL-VIDEO-DEFAULTS.md) for delivery.

## License and sources

- **Code:** MIT (`LICENSE`), © 2026 Kodla Çiz (kodlaciz). This repository is a modified copy of [kodlaciz/kurzgesagt-stili](https://github.com/kodlaciz/kurzgesagt-stili), released under the same MIT license; the original copyright notice is preserved unchanged.
- **Font:** Poppins, SIL Open Font License 1.1 (`engine/fonts/OFL.txt`).
- **Visual source:** Kurzgesagt – In a Nutshell (@kurzgesagt). This package is an independent work that measures and takes inspiration from the channel's visual language; it is not affiliated with the channel and contains none of its artwork, characters, or videos.
- **Example narration:** Not shipped. Supply your own voice recordings for a new project.

## Credits

- **Original engine, visual style system, and example film:** [kodlaciz](https://github.com/kodlaciz) — [github.com/kodlaciz/kurzgesagt-stili](https://github.com/kodlaciz/kurzgesagt-stili). The design and animation work is theirs; credit for the look belongs there.
- **English documentation, packaging, resumable render path, and sound-policy changes:** [Naf (@hey-naf)](https://github.com/hey-naf).
- **Visual inspiration:** Kurzgesagt – In a Nutshell. Not affiliated; no channel artwork, characters, or footage is included.
