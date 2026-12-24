# Changelog

## v1.6.2 (24 December 2026)

- Library levels now use the listening page's gain formula (effects sit lower under the narration; spiky sounds drop least). Ceiling and whoosh rule unchanged.
- `glitch_1` and `glitch_3`: dropped their trim entries (accidental drags); they use default placement.
- Added `sfx/sfx-trims.json`: Naf's hand-set cuts and placement, applied by `mix.py` at mix time (mp3 files unchanged).
- Default alignment now matches the listening page: first audible sample for `label pop` and `number lands`, loudest point for other events.

## v1.6 (23 December 2026)

**Curated sound library.** `sfx/` now holds 103 voted sounds (43 rejected ones removed), with `sfx-decisions.json`, `removed-never-use.txt` and `README.md`.

**`engine/audio/mix.py`:**
- Cues can give `ev` (19 events); the mixer picks `super` first, rotates `fits`, matches whoosh level to the move length and respects the whoosh limit.
- Sounds are aligned on their loudest point or first audible sample, by event.
- Library files are matched by loudness instead of peak (see v1.6.1 for the final balance).
- Tails fade out at the next shot cut.
- A loud overlap no longer turns down the whole effects stem.
- The report lists each placement, its vote and the reviewer's notes.

Docs and `Instructions-v6.4.docx` (was v6.3) updated to match. No music: unchanged.

## v1.5 (21 December 2026)

**Palette freedom.** The palette is no longer fixed per film: each scene picks a colour world from its place and mood.
- New `engine/src/world.js`: eleven starter worlds (`space`, `dusk`, `danger`, `body`, `heat`, `deep`, `history`, `daylight`, `stage`, `lilac`, `card`), `make()` for new ones, `blend()`, `use()`, `paint()`, and `check()` for the guardrails.
- `STYLE-GUIDE.md`: new section 5b (colour worlds, mood table, guardrails, process), new section 15 (a second sample by inspection), a note on section 12 (the example palette is one world among many).
- `SKILL.md`, `AGENTS.md`, `README.md`, `UNIVERSAL-VIDEO-DEFAULTS.md`: palette freedom, the new files, and the lessons about navy and dark mode scoped to the worlds they apply to.

**New helpers** in `engine/src/extras.js`: `gridStage`, `bokeh`, `say`, `plate`, `dial`, `timeline`, `arrow`, `axes`, `trace`.

**New `stories/worlds/`:** a swatch book that renders every starter world and each helper.

**`analysis/reference-notes-2.md`:** the second sample, with its limits stated.

**`Instructions-v6.3.docx`** (was v6.2): the lock carries meaning colours and lists colour worlds; Appendix D's Locations block asks for a colour world; ownership of the scene palette is stated; corrected the stale "This is v6.1" row, the lock page range, and the nine-subject count.

**`engine/render.mjs`:** `NO_SANDBOX=1` adds Chrome's `--no-sandbox` for containers that run as root.

Unchanged: the delivery profile, audio and mixing, the SFX library, the figure code, the example film, and the measured analysis of k01-k04.
