# Universal Kurzgesagt Video Production Defaults

This repository is a reusable skill. Treat each user's topic, script, voice files, and segment as a new video project. Existing repo stories are worked examples, not assumed project inputs. Never carry a topic, script, character, style lock, timing, or asset from an earlier project into a new one.

## Per-video workflow

1. Read the user's complete script for story and continuity, then read the requested segment. If the script is split into parts, animate only the requested part.
2. Read this repo's skill instructions and references. Use the repo's Kurzgesagt-inspired visual grammar, while making the subject matter and visual treatment specific to the supplied project.
3. The style lock is named with the story number, the same number that prefixes the part files: `18. Part 1.md` means `18. STYLE-LOCK.md`. For Part 1, create that file from the full script, covering recurring characters, locations, objects, palette (the fixed meaning colours plus the colour worlds the film uses, each chosen from the place and mood of its scenes), type, motion, sound character, and continuity. For later parts of the same video, use the supplied lock as written and never regenerate or rename it. Never reuse a lock from a different video.
4. The voiceover ZIP contains one WAV per sentence. Verify count, order, and duplicates against the segment script; trim only dead air outside each sentence. Keep the files separate in `voice/lines/` — never concatenate them into one `voiceover.wav`. Keep narration verbatim and ordered. Do not generate replacement speech unless the user explicitly asks. If required clips are missing or conflict, stop and report the exact issue.
5. Use the repo's existing renderer. For any render that may outlast a turn, use `node render.mjs <story> --resume`, which writes an atomic frame cache, skips finished frames, and refuses a cache built from different story files. The repo-root `sfx/` library and `sfx/manifest.json` are the preferred effect pool; a cue selects a recording with `sfx`. Use procedural synthesis only for a sound the library lacks, at a low level, and report every generated sound. No more than two whoosh-category cues in any rolling 30 seconds. Default to no music.
6. Render previews/contact sheets and inspect frames before the final master. After the master exists, inspect the encoded file and fix every defect found. Report honestly what was and was not checked.

## Locked delivery defaults

Unless the user explicitly provides a different production standard, use this final master profile. Source-reference measurements and measured examples are descriptive; they do not override the delivery profile or the current project's brief:

- 1920×1080, horizontal 16:9, constant 30 fps.
- H.264 High, progressive, yuv420p, BT.709.
- 8,000 kbps target video bitrate, two-pass, closed GOP 15 frames (`-g 15 -keyint_min 15 -sc_threshold 0`).
- AAC-LC, stereo, 48 kHz, 384 kbps.
- Integrated loudness -14 LUFS, true peak ≤ -1.5 dBTP.
- MP4 with `+faststart`.
- No music by default. The repo-root `sfx/` library and manifest are available for project mixing.
- Fades follow the part's place in the larger video: start fade-in only at the beginning, final fade-out only at the end, and clean hard joins between middle parts.

The repository renderer may create intermediate MP4s with different codecs/bitrates. Treat those as intermediates. Apply the final master settings above in the final encode; do not change core renderer code solely to set delivery encoding. Compose natively for landscape 16:9; do not stretch or silently crop portrait layouts.

## Master and Plan A delivery

Keep the full-quality master in the project output folder. This repo includes root `index.html` and `make_download.py` for the byte-identical SHA-256 download page:

1. Run `python make_download.py "<master.mp4>" "<output>/DELIVERY" --badge P<n> --heading "<video title> Part <n>" [--spec "Label=value" ...].
2. Copy the repo-root `index.html` to `DELIVERY/`; change only its `<title>` to `<video title> Part <n> Master Download`.
3. Verify the manifest and chunks reconstruct the original master's SHA-256.
4. Publish the page using the available host publishing capability and return its private one-click link plus the original master SHA-256. Do not substitute a plain attachment, re-encode, compress, or time-split the master.
5. If the host rejects `manifest.json` and the chunk files as extra files for a plain page, use the documented host-compatible fallback: embed the manifest in the page, upload the chunks as page assets, and point the page at those asset URLs without changing its SHA-256 verification. Disclose that edit. If the page still cannot publish, report the exact blocker; never claim an unpublished link.

Keep project inputs, generated style locks, renders, and delivery assets inside that video's project/output folder, not at the reusable skill repo root.
