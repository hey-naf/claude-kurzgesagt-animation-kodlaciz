# Changelog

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
