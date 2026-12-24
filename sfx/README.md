# SFX — curated library

The sound-effect library after the Listening Room vote. **103 sounds, not 146.** 43 sounds were voted *never use* and removed on purpose (including 4 rejected whooshes).

## Contents

| Path | What it is |
|---|---|
| `*.mp3`, `manifest.json` | the kept sounds, named `<slug>.mp3` (this folder is the repo's `sfx/`) |
| `sfx-decisions.json` | how each kept sound was voted — **read this before choosing sounds** |
| `removed-never-use.txt` | the 43 rejected sounds. Not present. Do not request or invent them. |
| `sfx-votes.json` | raw export, kept for provenance |

`mix.py` reads `manifest.json` and `sfx-decisions.json` from this folder. With `ev` on a cue it picks and aligns the sound itself (see `SKILL.md`).

## How to read `sfx-decisions.json`

```
sounds[<name>] = {
  "super":  [events]   main choice for that moment — use this sound here
  "fits":   [events]   usable alternative — rotate with the super choice so nothing repeats
  "notes":  {event: text}   reviewer's instructions for that event — follow them
  "level":  1-5         whooshes only: the zoom length this sound fits
  "levelSelection": true    was flagged for leveling (record only)
  "needsReplacement": true  works, but a better sound may exist — low priority
}
```

- Event names are the 19 story beats this library was judged against: `label pop, number lands, pass-by, zoom, impact, ambience, transition, hard cut, title hit, counter tick, flag reached, clock sweep, reveal, glitch, shine, letter, motion, build-up, action`.
- **These are NOT mix.py cue types.** When writing cues map them: `label pop`→`label`, `number lands`→`number`, `pass-by`→`flyby`, `transition`→`transition`, `hard cut`→`cut`, `title hit`→`title`, `counter tick`→`tick`, `clock sweep`→`clock`, `flag reached`→`flag`, `letter`→`letter`.
- `zoom, impact, ambience, reveal, glitch, shine, motion, build-up, action` have **no procedural fallback** in mix.py — on those cues always pass `sfx: "<name>"` (and an `s` from the PROC list), or the cue is silent / needs a `gap` note.
- **`level` (whooshes)**: every kept whoosh was leveled by ear. The whoosh itself is unchanged; the level says which zoom length it fits:
  `1` = 0.5 s (quickest), `2` = 0.7 s, `3` = 1.0 s, `4` = 1.3 s, `5` = 4.0 s (cosmic).
  Use it when choosing between whooshes for a zoom/pass-by/transition of a given length.
- **`skipped`** (22 sounds): kept but unvoted. No opinion from the reviewer — place them by name and description wherever they genuinely help.
- **`removed`**: never-use sounds. They are gone from `sfx/`; a missing name is intentional.
- Notes like *"timing sync needed"* mean the sound is right but its hit does not land on the visual yet — fix with trimming/offset, not by swapping the sound.

## When placing sounds

- Follow the whoosh rule from `SKILL.md`: at most two whoosh-category cues in any rolling 30 seconds (`impact_whoosh`, `pass_by_*`, `whoosh_blow_flutter`, `long_whoosh`, `short_whoosh` … all `category: whoosh` count).
- `super`/`fits`/`notes` come from actual listening, so trust them over the name.
- Skipped sounds are fair game, but if one is used it should still be defensible from its description.
- If a sound is needed and absent (removed list), use a procedural fallback or a `gap` note — do not silently rename something else.
