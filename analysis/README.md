# Kurzgesagt Analysis

Channel: **Kurzgesagt – In a Nutshell** (@kurzgesagt). Flat-vector 16:9 explainer films, 25.8 million subscribers.
Date: November 17, 2026. Thumbnail analysis is out of scope.

## What Was Examined

| What | How many | How |
|---|---|---|
| The channel's newest videos, examined closely | 4 | Frame-by-frame visuals, audio track, and subtitles measured |
| The channel's newest videos, with titles and metrics | 30 (26 films, 4 short announcements) | Topic, title, duration, views |

| Code | Video | Duration | Published | Views |
|---|---|---|---|---|
| k01 | Dying Is Complicated | 14:00 | November 10, 2026 | 4.96 M |
| k02 | How I Survived Late-Stage Cancer (A Fun Story) | 14:54 | October 27, 2026 | 8.80 M |
| k03 | You Will Only Like Half of This Video | 3:34 | October 20, 2026 | 5.85 M |
| k04 | We Finally Know More About Humanity's First Civilization | 17:31 | October 8, 2026 | 12.42 M |

k03 is not a film but a calendar promotion: its first 73 seconds are the hook; the rest is promotion.

**Windows**

- **Hook:** The visual report covers the video's first 60 seconds. The text report covers the section up to when the narrator reads the title aloud (58–118 sec). The audio report uses the same window, except that it ends at 98 seconds for k02.
- **Film:** The entire video excluding store and sponsor segments.
- **Range:** The minimum and maximum values across the four videos.

## Reports

| Report | Contents |
|---|---|
| [visuals.md](visuals.md) | Frame-by-frame visual measurements: motion, camera, editing, tone, color, texture. The sample film's column appears alongside the reference. |
| [audio.md](audio.md) | Audio-track measurements: level, voice and bed, spectrum, music, effects, stereo, end of hook. |
| [script.md](script.md) | Line-by-line breakdown of four hooks, metrics, body structure, 40-second hook recipe. |
| [channel_topics_titles.md](channel_topics_titles.md) | Topic groups, title patterns, duration, upload schedule. |

Raw data is in the `data/` folder: `visuals_k0?.json`, `transitions_k0?.json`, `audio_k0?.json`, `transcripts.json`, `channel.json`. The sample film's own measurements are `visuals_sample_*.json` and `transitions_sample_*.json`.

Measurement tools are not shared; measurement data is in `data/`.

## Findings

**Visuals** (all in [visuals.md](visuals.md))

1. **The visuals operate in two modes.** Three hooks are predominantly dark: dark-background frames account for 72.5–100%, very dark pixels 31.8–36.4%, and corner brightness is 0.32–0.48 of center brightness. k02's hook is light: 75.0% light-background frames and 0.4% very dark pixels. In the films, dark-background frames account for 42.5–74.9%.
2. **No outlines.** Thin dark lines account for 0.03–0.14% of pixels in hooks and 0.07–0.18% in films.
3. **Few colors, large quiet areas.** The four most common colors cover 43.1–73.5% of a hook frame. 90% of a frame fits within 14–38 color bins. Edges cross only 26.0–41.2% of tiles.
4. **Color gradients are a feature of the dark mode.** Among areas without edges, 23.5–45.6% of tiles contain gradients in dark hooks, compared with 1.0% in the light hook.

**Motion and camera** ([visuals.md](visuals.md))

5. **Something is always moving, but not in every frame.** Videos are 60 frames/sec. Motion occurs in 93.3–96.7% of hook seconds; 23.0–26.8% of frames are identical to the preceding frame. On average, 1.85–3.49% of pixels change from frame to frame.
6. **The camera moves more than half the time.** In hooks, it is static 30.8–46.6% of the time, pans 30.1–48.0%, pushes in 19.8–31.5%, and pulls out 13.1–34.8%. Median zoom speed is 7.4–12.6% per second.

**Editing** ([visuals.md](visuals.md))

7. **Shots are long.** The median interval between visual changes is 5.9–11.8 sec (hook), 5.2–8.7 sec (film). Hooks have 0.17–1.33 hard cuts and 0.17–0.50 flowing transitions per 10 seconds.
8. **Hard cuts are the majority.** In films, 46.4–84.8% of changes are hard cuts. Flowing transitions are short: median 0.23–0.30 sec.

**Color** ([visuals.md](visuals.md))

9. **Colors are saturated and skew purple.** Median Lab chroma in hooks is 28.5–47.5; purple, navy, and pink families account for 39.6–64.4%; warm colors for 5.4–12.3%. A frame contains 3–5 of the 24 color-wheel slices.

**Audio** (all in [audio.md](audio.md), four hooks)

10. **The level is consistent.** −14.8 to −16.2 LUFS; loudness range 1.6–2.9 LU; true peak −2.3 to −3.1 dBTP.
11. **The bed is 11–12 dB below the voice and does not rise when the voice stops.** Difference: 11.0–12.0 dB. All three separate estimates of ducking are small: mostly 0–2 dB, at most 4 dB.
12. **The bed is low-frequency, and the key is minor.** 79–85% of the power in gaps is below 250 Hz; above 4 kHz it is under 0.5%. Three hooks are in minor keys (G, D#, E). Tempo: 93–135 beats/min.
13. **The narrator almost never pauses; the level does not jump at the title.** Speech accounts for 70–84% of the hook; gaps longer than 0.6 sec account for 4–22% of its duration. The level difference at the title is −0.2 to +0.9 dB.

**Text** (all in [script.md](script.md))

14. **Hooks are long and follow a consistent structure.** 58–118 sec. Sequence: scene or claim, stakes, negation, “but” turn, invitation, spoken title. A negation list appears in all four hooks. The invitation begins at 84–88% of the way through the hook; there is a 1.4–1.8 sec pause before the title.
15. **Pacing is steady.** 2.52–2.54 words/sec in the film, 2.16–2.47 in the hook. The nonverbal share of the film is 14.5–15.5%. Each hook has at most one question and 0–4 numbers.
16. **A new idea about every 50 seconds.** Median beat duration is 48–54 sec; spoken section headings occur every 2–5 minutes.

**Topics and titles** (all in [channel_topics_titles.md](channel_topics_titles.md), 26 films)

17. **Space is the safest topic.** 7 films, median 8.6 million views, weakest at 4.5 million. The body is the largest group (11 films), but its median is 4.8 million: one person's story got 15.1 million, while “how the body works” got 3.7 million.
18. **The winning title reads like a news sentence.** Five titles with an event-reporting verb have a median of 12.4 million views; seven titles in the “X is + adjective” pattern have 5.0 million. Titles containing “You / Your” have 3.7 million, compared with 7.1 million for those that do not. Only one of the 26 titles contains a number.

**Sample film**

19. **The sample film is not within the reference range on every measure.** The measures outside the range are listed in the table at the end of [visuals.md](visuals.md).

## What Could Not Be Measured or Verified

**Visuals**
- Camera speeds were measured in coarse steps: median zoom speed takes only two values across the four videos (7.44 and 12.62). Read this as “about 7%.”
- The color-family measure counts saturated navy as purple. Read the finding “skews purple” with this definition in mind.
- Not measured: depth of field, number and size of glows, character movement, font and label sizes.
- How objects are shaded (flat fill, dark band, light band) and the characters' construction were assessed visually from frames.

**Audio**
- Music and effects could not be separated; the numbers combine both.
- Mid- and high-frequency effects under speech could not be counted.
- There is no exact ducking value; there are three indirect estimates.
- Half-time or double-time, and major versus relative minor, could not be distinguished.
- Attacks shorter than 10 milliseconds and frequencies above 16 kHz could not be measured. Instrument type and reverb were not measured.

**Text**
- Word timestamps come from automatic subtitles and are rounded to 0.1 seconds.
- Beat boundaries and “what it does” labels are based on one reading, not measurement.
- Four videos are a small sample: k02 is a personal story, and k03 is a promotion.
- Word budgets for languages other than English are estimates, not measurements.

**Channel**
- Views for 22 of the 30 videos are rounded to two significant digits; publication dates are approximate.
- Topic groups were assigned manually based on titles.
- The effect of title patterns cannot be separated from video age: the newest 7 films have a median of 11.0 million views, compared with 5.2 million for the older 19.

**Out of scope**
- Thumbnail analysis.
- Comments on the channel's own videos.
