# Kurzgesagt: Audio Measurements

Only the **audio track** of four films was measured (48 kHz, stereo). The hook and the rest of each film were kept separate.
The tables were generated automatically from measurement files. Data: `data/audio_k01.json` … `data/audio_k04.json` (including second-by-second curves, event lists, and gap lists for the hooks).

| Code | Video | Hook (sec) | Film (sec) |
|---|---|---|---|
| k01 | Dying Is Complicated | 12.06 – 70.4 | 70.4 – 762 |
| k02 | How I Survived Late-Stage Cancer (A Fun Story) | 0 – 98 | 98 – 725 |
| k03 | You Will Only Like Half of This Video | 0 – 73 | none (the rest is a calendar promotion) |
| k04 | We Finally Know More About Humanity's First Civilization | 0 – 80 | 80 – 941 |

- The first 12 seconds of k01 are a live-action store announcement; they were excluded from measurement.
- The k01 film window contains a sponsor break (2:30–3:49 according to the script analysis). It was not measured separately.
- The script analysis counts k02's hook through the 118th second. The audio measurement ends the hook at the 98th second.
- All timestamps use the video's own clock.

## In Brief

1. **Everything is around −15 LUFS.** The four hooks range from −14.8 to −16.2 LUFS, loudness range is 1.6–2.9 LU, and true peak is between −2.3 and −3.1 dBTP.
2. **The bed is 11–12 dB below the voice.** The narrator speaks at −14 to −16 LUFS; the music and effects left during pauses sit at −25 to −27 LUFS. The difference across the full films is 10–14 dB. In the unweighted measure (RMS), the difference is 8–9 dB.
3. **The music is not ducked under the voice.** The bed does not rise when the voice stops. Across three separate estimates, the difference is mostly 0–2 dB and at most 4 dB.
4. **The narrator almost never pauses.** Speech accounts for 70–84% of the hook. Gaps longer than 0.6 seconds make up 4–22% of its duration; median gap length is 0.7–0.9 seconds, and the longest hook gap is 1.2 seconds.
5. **The bed is low-frequency.** 79–85% of the power in hook gaps is below 250 Hz; less than 0.5% is above 4 kHz. The spectral centroid is 190–250 Hz.
6. **The tempo is steady, but not everywhere.** The k02 and k03 hooks have a pulse throughout (130 and 101 or 135 beats/min). The k01 and k04 hooks begin freely, with the pulse entering later. In the films, a pulse is present in 46–87% of 12-second windows.
7. **The key is minor.** k01 is G minor, k03 D# minor, and k04 E minor. The k02 hook is ambiguous between B major and E minor.
8. **There is no hit at the title.** The mix level is the same before and after the hook (difference −0.2 to +0.9 dB). What happens is a 0.7–1.2 second gap, the bed audible by itself, and a low-frequency swell within two seconds.

## How It Was Measured

- **Speech and gaps:** The narrator is centered. In the 300–4000 Hz band, the mid channel (left + right) rises 20–60 dB above the side channel (left − right) while the narrator is speaking. This difference and level were measured in 10-millisecond steps; locations without an automatic-subtitle word nearby were not counted as speech. The 4–10 kHz band was also checked for “s, f, sh” sounds.
  - Silences shorter than 0.25 seconds count as part of speech.
  - 0.25–0.6 seconds: **short pause** (breath within a sentence).
  - Longer than 0.6 seconds: **gap**. For level measurements, the first 0.10 seconds and last 0.05 seconds of each gap were trimmed.
- **Level:** ITU-R BS.1770 (LUFS). Integrated level, loudness range, and true peak come from ffmpeg's `ebur128` filter; speech and gap levels use the same weighting, without gating.
- **Event:** A sudden increase in the spectrum (spectral flux) is counted as an event when the curve rises above the local median by at least 4 times its own variability. Events were searched for separately in three bands: 40–200, 200–2000, and 2000–16000 Hz. Music notes and effects are on the same track, so both count together. Counts are also given for thresholds 3 and 6; changing the threshold changes the count, but not the ranking.
- **Pulse:** Autocorrelation on four streams the narrator does not reach (the mid channel's 22–64 Hz band and three side-channel bands). The score is the mean autocorrelation at 1, 2, 3, and 4 times the best beat duration in the 80–160 beats/min range (0–1). Threshold: the 99th percentile of scores from randomly ordered 0.25-second segments of the same windows.
- **Key:** Histogram of 12 pitch classes from spectrum peaks; correlation with Krumhansl–Kessler major and minor profiles.

The method was tested on an artificial mix with known values. The mix was encoded using the same codec (AAC 128 kb/s).

| Measure | Ground truth | Measured |
|---|---|---|
| Tempo (beats/min) | 104 | 103.9 |
| Key | E minor | E minor (r 0.85) |
| Narrator pitch (Hz) | 115 | 116 |
| Bed below voice (unweighted, dB) | 12.3 | 12.4 |
| Ducking (none in the mix), three estimates (dB) | 0 | −0.2 / −0.2 / +0.2 |
| Events in gaps, per second | 3.3 | 3.8 |
| Rise time of a 3 ms attack (ms) | 3 | 10 |

The last row shows a limitation: rise times below 10 milliseconds cannot be measured.

## Audio Level

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Integrated level (LUFS) | −14.8 | −16.2 | −15.2 | −15.0 | −15.0 | −15.8 | −14.9 | |
| Loudness range, LRA (LU) | 2.7 | 2.9 | 1.6 | 2.4 | 2.5 | 2.5 | 2.5 | smaller = more consistent level |
| True peak (dBTP) | −3.0 | −3.1 | −2.8 | −2.3 | −2.6 | −3.0 | −2.3 | |
| Short-term level, 3 sec: min / median / max | −19.2 / −15.3 / −13.5 | −20.0 / −16.6 / −14.3 | −17.2 / −15.4 / −14.1 | −18.0 / −15.3 / −13.1 | −30.0 / −15.1 / −12.8 | −19.9 / −16.2 / −13.9 | −32.9 / −15.1 / −12.4 | LUFS |
| Momentary level, 0.4 sec: min / median / max | −39.4 / −15.1 / −11.3 | −31.4 / −16.6 / −12.0 | −36.4 / −15.3 / −11.6 | −43.3 / −15.3 / −11.0 | −75.1 / −15.1 / −11.1 | −46.5 / −16.2 / −11.2 | −36.4 / −15.0 / −9.8 | LUFS |

- **The four hooks are −15 ± 1 LUFS.** The full films are similar: −14.9 to −15.8.
- **The level barely moves.** Loudness range is 1.6–2.9 LU. In the hooks, 3-second levels stay between −20 and −13 LUFS.
- **The peak does not reach −1:** it is −2.3 to −3.1 dBTP. The measured file is audio re-encoded by YouTube; the original file's peak may be slightly different.
- **True silence is rare.** In the hooks, the minimum momentary level is −31 to −43 LUFS. It drops to −75 LUFS at one point in the k01 film.

## Voice and Bed

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| While speech is active (LUFS) | −13.9 | −15.8 | −14.7 | −14.2 | −14.3 | −15.3 | −14.2 | voice + bed underneath |
| In gaps, when voice is silent for over 0.6 sec (LUFS) | −25.4 | −27.3 | −26.6 | −25.2 | −25.0 | −28.8 | −23.9 | music + effects only |
| **Difference: bed below voice (dB)** | **11.5** | **11.5** | **12.0** | **11.0** | **10.7** | **13.5** | **9.7** | K-weighted (LUFS) |
| Same difference, unweighted (dB RMS) | 9.0 | 8.5 | 8.3 | 8.9 | 8.5 | 11.8 | 7.8 | K-weighting undercounts low frequencies in the bed |
| In a short pause, 0.25–0.6 sec (LUFS) | −24.0 | −28.6 | −25.8 | −25.6 | −24.6 | −29.6 | −23.9 | includes breath sounds |
| Gap − short pause (dB) | −1.4 | 1.3 | −0.9 | 0.4 | −0.4 | 0.8 | 0.0 | how much the bed rises when the voice stops |
| 22–64 Hz band: gap − speech (dB) | −0.3 | 4.3 | 4.1 | 1.0 | 0.6 | 1.7 | −0.5 | band least reached by the narrator |
| Side channel: gap − speech (dB) | −1.6 | 1.4 | 3.9 | 0.5 | −0.4 | 3.2 | 1.1 | narrator absent from the side channel |
| Difference in 300–4000 Hz band (dB) | 13.1 | 15.4 | 14.1 | 12.3 | 13.8 | 16.2 | 11.1 | bed is even further back in the voice's own band |
| Share containing speech (%) | 70.2 | 83.1 | 83.6 | 77.3 | 79.9 | 79.9 | 80.1 | |
| Share containing gaps (%) | 22.3 | 9.0 | 3.8 | 12.1 | 9.9 | 11.2 | 10.3 | silences longer than 0.6 sec |
| Gaps per minute | 14.4 | 6.7 | 3.3 | 9.8 | 7.0 | 7.9 | 7.0 | |
| Median gap duration (sec) | 0.91 | 0.78 | 0.68 | 0.67 | 0.76 | 0.83 | 0.82 | |
| Longest gap (sec) | 1.23 | 1.08 | 0.73 | 1.18 | 2.34 | 1.38 | 3.41 | |

- **The bed is 11–12 dB below the voice.** Hook differences are 11.0–12.0 dB; film differences are 9.7–13.5 dB. In the unweighted measure (RMS), hook differences are 8.3–9.0 dB: the bed's power is concentrated at low frequencies, which K-weighting undercounts.
- **The bed is further back in the voice's own band:** 12–15 dB in 300–4000 Hz (hooks). The bed's power is concentrated below this band, so the voice is easy to hear.
- **There is no or very little ducking.** Three separate estimates are available, all small:
  - The difference between gaps and short pauses is −1.4 to +1.3 dB. Short pauses contain breath sounds, so this row makes the bed look a little louder.
  - The difference in the 22–64 Hz band is −0.5 to +4.3 dB. The narrator's “p” and “b” plosives leak into this band: in k01 and k04, 25–31% of words starting with those letters have a 22–64 Hz event nearby, compared with 14–17% of other words.
  - The difference in the side channel is −1.6 to +3.9 dB. The codec suppresses the side channel while the narrator speaks, so this number is an upper bound on actual ducking.
  - The largest differences occur in the two hooks with a strong pulse (k02, k03): up to 4 dB.
  - The bed slowly rises within gaps: in the films, the level 0.8 seconds after the voice ends is 0.7–1.9 dB above its level 0.2 seconds after the voice ends (k01 −25.9 → −24.0; k02 −29.0 → −27.6; k04 −23.9 → −23.2 LUFS). Only longer gaps reach the 0.8-second mark (10–12 gaps).
- **Gaps are short and frequent.** 3–14 gaps per minute, each with a median duration of 0.7–0.9 seconds. The music plays alone for at most 1.2 seconds at a time in hooks, and 3.4 seconds in films.

## Spectrum

In gaps (music + effects). Octave-band levels are in dB relative to the total power of that section:

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| 31.5 Hz | −7.7 | −4.6 | −9.1 | −7.8 | −8.1 | −9.5 | −8.8 | |
| 63 Hz | −3.8 | −8.4 | −2.6 | −5.7 | −3.8 | −5.1 | −4.9 | |
| 125 Hz | −7.4 | −6.1 | −10.2 | −6.0 | −7.2 | −6.5 | −6.3 | |
| 250 Hz | −10.0 | −7.8 | −10.8 | −8.3 | −9.3 | −7.6 | −8.9 | |
| 500 Hz | −11.7 | −11.9 | −9.5 | −9.4 | −11.8 | −9.8 | −9.8 | |
| 1 kHz | −13.5 | −15.7 | −16.5 | −17.0 | −15.3 | −13.0 | −13.5 | |
| 2 kHz | −18.7 | −24.6 | −19.6 | −14.8 | −20.1 | −18.9 | −17.3 | |
| 4 kHz | −22.7 | −27.1 | −24.9 | −25.9 | −23.9 | −23.0 | −20.7 | |
| 8 kHz | −25.5 | −29.2 | −26.3 | −28.5 | −24.4 | −25.8 | −25.6 | |
| 16 kHz | −31.4 | −30.5 | −37.8 | −36.5 | −29.4 | −29.3 | −31.2 | |
| Spectral centroid (Hz) | 237 | 187 | 192 | 246 | 227 | 274 | 282 | power-weighted average frequency |

While the narrator is speaking (voice + bed):

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| 31.5 Hz | −13.5 | −18.9 | −21.8 | −17.6 | −16.3 | −24.6 | −15.3 | |
| 63 Hz | −11.5 | −16.0 | −15.2 | −12.4 | −11.6 | −16.2 | −12.2 | |
| 125 Hz | −6.9 | −7.4 | −8.0 | −7.1 | −7.3 | −7.9 | −7.9 | |
| 250 Hz | −6.3 | −5.6 | −5.3 | −5.1 | −5.8 | −5.2 | −5.5 | |
| 500 Hz | −7.2 | −5.6 | −5.9 | −7.0 | −6.4 | −5.2 | −6.5 | |
| 1 kHz | −10.7 | −10.4 | −9.7 | −11.8 | −10.4 | −10.3 | −10.4 | |
| 2 kHz | −13.2 | −12.9 | −12.3 | −13.2 | −12.9 | −13.1 | −13.0 | |
| 4 kHz | −12.1 | −14.1 | −14.0 | −13.2 | −13.8 | −14.9 | −13.7 | |
| 8 kHz | −12.9 | −14.1 | −14.4 | −12.9 | −14.2 | −14.7 | −12.4 | |
| 16 kHz | −20.5 | −24.1 | −22.3 | −21.3 | −21.9 | −24.6 | −22.5 | |
| Spectral centroid (Hz) | 1127 | 919 | 960 | 1048 | 942 | 856 | 1075 | |

Distribution of power across bands in gaps:

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Sub (20–60 Hz), % | 46.7 | 44.3 | 50.0 | 35.5 | 38.9 | 29.9 | 29.3 | |
| Bass (60–250 Hz), % | 34.0 | 40.9 | 33.2 | 43.5 | 44.7 | 46.0 | 46.9 | |
| Mid (250–4000 Hz), % | 18.8 | 14.6 | 16.4 | 20.6 | 15.7 | 23.6 | 23.2 | |
| High (4000–10000 Hz), % | 0.36 | 0.17 | 0.33 | 0.29 | 0.49 | 0.45 | 0.52 | |
| Air (10000–20000 Hz), % | 0.10 | 0.11 | 0.04 | 0.04 | 0.20 | 0.18 | 0.11 | |

- **The strongest octave is 63 Hz** (31.5 Hz in the k02 hook). Below 250 Hz are 79–85% of hook power and 76–84% of film power.
- **Slope:** From 63 Hz to 1 kHz, it falls by about 2–3.5 dB per octave; from 1 kHz to 8 kHz, it falls by 3–4.5 dB per octave.
- **Very little high-frequency energy:** 0.3–0.7% of power is above 4 kHz. The bed has no bright layer; high-frequency sounds are short events (see “Effects” below).
- **Speech:** Strongest bands are 250 and 500 Hz; 2–8 kHz is flat (−12 to −15 dB). Its spectral centroid is 860–1130 Hz, four times that of the bed.
- **The 16 kHz row is unreliable.** The source is AAC 128 kb/s: the 20 kHz band is 92–95 dB below the strongest band, meaning the codec has cut off the top end.

## Music

### Pulse and Tempo

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Tempo across entire hook (comb score) | 129.7 (0.06) | 129.7 (0.28) | 134.8 (0.36) | 92.8 (0.13) | – | – | – | beats/min; score 0–1, random order yields 0.03–0.04 |
| Windows with a pulse (%) | 38 | 93 | 100 | 33 | 46 | 87 | 67 | 12-second windows, above random threshold |
| Strong pulse (%) | 0 | 80 | 100 | 25 | 30 | 79 | 45 | comb score above 0.2 |
| Median comb score | 0.11 | 0.32 | 0.39 | 0.08 | 0.12 | 0.38 | 0.18 | |
| Random threshold (99%) | 0.12 | 0.12 | 0.11 | 0.10 | 0.12 | 0.13 | 0.11 | |
| Tempo clusters: beats/min (share of windows) | 130 (38%) | 130 (80%), 87 (13%) | 135 (73%), 101 (27%) | 93 (25%), 100 (8%) | 130 (34%), 100 (4%), 97 (3%) | 102 (36%), 116 (23%), 130 (23%) | 104 (42%), 98 (14%), 106 (4%) | three most frequent tempos |

- **The k02 and k03 hooks have a pulse from start to finish.** k02 is at 130 beats/min; there is a low thump in the 22–64 Hz band on every beat (once every 0.46 seconds). In k03, the low thump arrives every 0.30 seconds (eighth notes at 101 beats/min).
- **The k01 and k04 hooks start freely.** In k01, the score is just above the random threshold (0.13; seconds 36–60, 130 beats/min); there is never a strong pulse. In k04, the pulse enters at the 54th second (93 beats/min, score 0.35).
- **Tempos are steady, between 93 and 135.** In sections with a pulse, adjacent windows return the same tempo (difference under 1.5%).
  - k01 film: 130. Only seconds 148–190 are at 100 (inside the sponsor break).
  - k02 film: three sections. Seconds 98–278 are at 130; 314–542 at 102–103; 542–722 at 116.
  - k04 film: seconds 80–146 at 98–101; 170–650 at 104–105; 656–728 at 97.
- **Uncertainty:** the method searches for beats between 80 and 160. Half-time, double-time, and 4:3 tempo ratios cannot be distinguished: k03's 135 and 101, and k04's 139 and 104, may be two readings of the same passage.

### Key

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| In gaps: top two keys (r) | G min (0.78) · A# maj (0.65) | B maj (0.77) · E min (0.65) | D# min (0.70) · F# maj (0.60) | E min (0.84) · G maj (0.64) | G min (0.72) · C min (0.62) | A min (0.67) · A maj (0.62) | E min (0.79) · G maj (0.74) | r = profile correlation |
| In side channel, full duration | G min (0.88) · A# maj (0.74) | B maj (0.75) · E min (0.74) | D# min (0.91) · D# maj (0.67) | E min (0.79) · G maj (0.79) | G min (0.81) · A# maj (0.64) | A maj (0.76) · A min (0.64) | E min (0.87) · G maj (0.83) | no narrator; codec affects it |
| Tuning deviation (cents) | 18 | 14 | 18 | 12 | 19 | 13 | 15 | random audio: 25 |

Share of pitch classes in gaps (60–2000 Hz, %):

| Section | C | C# | D | D# | E | F | F# | G | G# | A | A# | B |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| k01 hook | 11 | 6 | 14 | 11 | 5 | 9 | 4 | 13 | 6 | 7 | 10 | 5 |
| k02 hook | 8 | 6 | 3 | 11 | 16 | 2 | 8 | 9 | 4 | 3 | 6 | 25 |
| k03 hook | 13 | 12 | 4 | 21 | 4 | 4 | 20 | 3 | 8 | 3 | 5 | 3 |
| k04 hook | 12 | 2 | 6 | 2 | 17 | 2 | 4 | 15 | 6 | 10 | 9 | 15 |
| k01 film | 13 | 7 | 12 | 8 | 7 | 6 | 5 | 12 | 6 | 7 | 10 | 7 |
| k02 film | 12 | 8 | 7 | 4 | 11 | 4 | 9 | 8 | 8 | 14 | 2 | 13 |
| k04 film | 11 | 6 | 10 | 4 | 12 | 5 | 8 | 13 | 3 | 7 | 4 | 18 |

- **Three hooks are minor:** k01 G minor, k03 D# minor, k04 E minor. Gaps and side channel agree.
- **k02 is ambiguous:** B and E pitches dominate the hook, between B major and E minor. The film centers on A (A minor or A major).
- **The mode is uncertain.** In most cases, the second-place key is the relative major, which uses the same notes (G minor ↔ A# major, E minor ↔ G major). The gaps are too short to reliably distinguish them.
- Tuning deviation is 12–19 cents (25 in random audio). The music is pitched, but the histogram contains noise.

### Sound Range

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Bass peak, 30–130 Hz (Hz) | 42 – 85 (E1–E2), median 54 | 40 – 120 (E1–A#2), median 50 | 48 – 80 (G1–D#2), median 66 | 37 – 123 (D1–B2), median 54 | 40 – 104 (D#1–G#2), median 65 | 43 – 110 (F1–A2), median 74 | 41 – 116 (E1–A#2), median 65 | strongest low peak in gaps |
| Body, strongest peak above 150 Hz (Hz) | 159 – 622 (D#3–D#5), median 283 | 156 – 391 (D#3–G4), median 247 | 157 – 370 (D#3–F#4), median 365 | 164 – 661 (E3–E5), median 236 | 161 – 659 (E3–E5), median 261 | 165 – 554 (E3–C#5), median 247 | 170 – 649 (E3–E5), median 294 | includes sustained sounds |
| Strongest frequency above 150 Hz of newly starting sounds (Hz) | 167 – 339 (E3–E4), median 295 | 157 – 624 (D#3–D#5), median 246 | 156 – 364 (D#3–F#4), median 258 | 171 – 1733 (F3–A6), median 661 | 153 – 607 (D#3–D#5), median 223 | 158 – 597 (D#3–D5), median 254 | 176 – 706 (F3–F5), median 331 | strongest tone added by each event |

- **Bass:** 40–120 Hz (E1–B2), median 50–74 Hz.
- **Body:** 160–660 Hz (D#3–E5), median 236–365 Hz. The lower limit is the measurement's own limit (150 Hz).
- **Newly starting notes** are in the same range: median 220–330 Hz. Only the k04 hook has higher notes (median 661 Hz, up to 1.7 kHz).
- These rows show the strongest spectral peak; it is often, but not always, the fundamental of the note.

### Note Density

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Events in gaps, per second | 0.7 | 7.5 | 5.8 | 2.3 | 2.1 | 4.8 | 3.4 | threshold 4 |
| Same, sensitive threshold (3) | 1.9 | 7.8 | 7.5 | 2.6 | 3.2 | 5.8 | 4.7 | |
| Same, strict threshold (6) | 0.2 | 5.2 | 3.2 | 1.3 | 1.3 | 3.6 | 2.4 | |
| Measured gap duration (sec) | 9.9 | 6.4 | 1.9 | 6.8 | 50.4 | 52.0 | 66.2 | edges trimmed |

- **Sparse in the free-flowing hooks:** 0.7 events per second in k01, 2.3 in k04.
- **Frequent in the pulsing hooks:** 5.8 in k03, 7.5 in k02. At 130 beats/min, sixteenth notes make 8.7 per second; k02's count is close to this.
- Only 1.9 seconds of gaps were measured in the k03 hook; that column is rough.

### Attack

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Event rise time, median (ms) | 26 | 36 | 24 | 24 | 30 | 24 | 21 | 10% → 90%; measurement floor ~10 ms |
| Hard, under 15 ms (%) | 29 | 29 | 20 | 29 | 26 | 34 | 41 | |
| Medium, 15–60 ms (%) | 71 | 58 | 60 | 50 | 52 | 54 | 43 | |
| Soft, over 60 ms (%) | 0 | 13 | 20 | 21 | 23 | 11 | 16 | |
| Swells (at least 6 dB), per 10 sec of gaps | 6.0 | 9.4 | 21.3 | 10.2 | 7.7 | 9.0 | 8.6 | level of the full mix |
| Median swell duration (ms) | 210 | 173 | 85 | 103 | 105 | 48 | 81 | measurement floor 40 ms |
| Swells slower than 100 ms (%) | 67 | 83 | 50 | 57 | 51 | 26 | 44 | |

- **Notes start softly.** Median event rise time is 21–36 ms. 20–41% are at the measurement floor (hard); 0–23% take longer than 60 ms.
- **Swells are slow.** In gaps, the median duration of moments when the level rises by at least 6 dB is 85–210 ms in hooks; at least half take over 100 ms. Median step: 7–10 dB.
- Most slow swells do not count as events: the flux measure catches sudden starts, not a pad fading in over 0.2 seconds.

## Effects

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Events per 10 sec in gaps, all | 7 | 75 | 58 | 23 | 21 | 48 | 34 | music + effects |
| Low band (40–200 Hz) | 0 | 16 | 21 | 2 | 5 | 11 | 8 | beat, bass note |
| Mid band (200–2000 Hz) | 4 | 30 | 27 | 12 | 12 | 31 | 20 | note, pop |
| High band (over 2000 Hz) | 3 | 64 | 48 | 15 | 11 | 35 | 25 | click, chime, sparkle |
| Share by band: low / mid / high (%) | 0 / 57 / 43 | 14 / 27 / 59 | 22 / 28 / 50 | 5 / 42 / 52 | 19 / 42 / 39 | 14 / 40 / 45 | 15 / 38 / 47 | ratio among the three rows |
| Added energy: low / mid / high (%) | 59 / 36 / 6 | 44 / 54 / 2 | 71 / 26 / 3 | 55 / 43 / 2 | 69 / 28 / 4 | 46 / 49 / 5 | 46 / 48 / 6 | mean per event |
| Events per 10 sec at strict threshold (6) | 2 | 52 | 32 | 13 | 13 | 36 | 24 | only prominent events |
| 22–64 Hz events under speech per 10 sec | 10.7 | 19.0 | 20.0 | 7.4 | 7.0 | 15.3 | 7.0 | |
| 22–64 Hz events in gaps per 10 sec | 6.0 | 10.9 | 26.6 | 4.4 | 6.1 | 10.0 | 4.7 | |

- **Music and effects could not be separated.** The counts combine both. The same event can appear in multiple bands; the “all” row is their union.
- **High-frequency events are numerous but low in energy.** 39–59% of the three-band count is high frequency, but only 2–6% of added energy is. Energy sits in the low and mid bands.
- **Low-frequency events are sparse:** 0–21 per 10 seconds of gaps.
- **Under speech:** Mid- and high-frequency events could not be distinguished from the narrator's syllables. Only the 22–64 Hz band could be counted: 7–20 events per 10 seconds under speech, 4–27 in gaps. “P” and “b” plosives are also mixed into the under-speech count.

## Stereo

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Mid / side, full mix (dB) | 12.5 | 19.4 | 16.0 | 13.7 | 13.1 | 18.7 | 14.3 | high because the narrator is centered |
| Mid / side, in gaps (dB) | 5.6 | 10.1 | 3.3 | 3.8 | 4.9 | 3.8 | 5.3 | music + effects |
| Side-channel power share in gaps (%) | 22 | 9 | 32 | 29 | 25 | 30 | 23 | |
| Left–right correlation in gaps | 0.57 | 0.82 | 0.36 | 0.41 | 0.51 | 0.41 | 0.55 | 1 = mono |
| Mid / side in sub band (dB) | 9.2 | 14.3 | 2.1 | 5.4 | 5.9 | 5.2 | 7.4 | |
| In bass band | 4.4 | 9.2 | 5.9 | 2.9 | 5.0 | 3.5 | 5.4 | |
| In mid band | 1.9 | 5.6 | 2.7 | 3.5 | 2.3 | 2.5 | 3.2 | widest band |
| In high band | 3.4 | 2.0 | 1.6 | 4.2 | 3.8 | 4.0 | 4.5 | |

- **The narrator is centered.** In the full mix, the mid channel is 12–19 dB above the side channel.
- **The bed is wide.** In gaps, the difference falls to 3–6 dB (10 dB in the k02 hook); 22–32% of power is in the side channel (9% in the k02 hook).
- **The mid band is widest** (250–4000 Hz): mid / side is 1.9–3.5 dB (5.6 in the k02 hook). The sub band is more centered in most places.

## Narrator

| Measure | k01 hook | k02 hook | k03 hook | k04 hook | k01 film | k02 film | k04 film | Note |
|---|---|---|---|---|---|---|---|---|
| Voice pitch, median (Hz) | 113 | 122 | 127 | 108 | 114 | 118 | 108 | |
| Note | A#2 | B2 | B2 | A2 | A#2 | A#2 | A2 | |
| 10% – 90% (Hz) | 84 – 170 | 88 – 180 | 88 – 185 | 79 – 158 | 82 – 164 | 86 – 178 | 81 – 159 | intonation range |

Speech rate is in the script analysis.

## End of the Hook

| Measure | k01 | k02 | k03 | k04 | Note |
|---|---|---|---|---|---|
| Hook end time (sec) | 70.4 | 98.0 | 73.0 | 80.0 | |
| Previous 5 sec → next 5 sec (LUFS) | −15.7 → −15.9 | −15.8 → −15.0 | −15.3 → −15.0 | −15.6 → −15.6 | includes voice |
| Bed: previous 10 sec → next 10 sec (LUFS) | −21.3 → −25.5 | −28.2 → −27.1 | −28.9 → −26.2 | −25.5 → −25.7 | moments when voice is silent only |
| Bed step (dB) | −4.2 | 1.1 | 2.7 | −0.2 | |
| 22–64 Hz step (dB) | −10.4 | 3.7 | −4.5 | 0.2 | did the bass enter or leave? |
| Side-channel step (dB) | −9.2 | 1.0 | −2.5 | 0.5 | |
| Quietest moment (sec, LUFS) | 72.9 sec, −32.1 | 98.0 sec, −28.6 | 73.5 sec, −39.1 | 80.0 sec, −25.7 | within ±3 sec, 0.4-sec level |
| Low-frequency peak (sec, ×) | 71.6 sec, 7.8× | 99.9 sec, 27.7× | 71.3 sec, 8.3× | 79.0 sec, 14.8× | below 250 Hz, relative to median of preceding 60 sec |
| Nearby gaps (sec) | 69.3–70.4; 72.5–73.8 | – | 70.2–70.8 | 79.3–80.5 | ±4 sec |

- **The mix level does not change:** difference between the previous and next 5 seconds is −0.2 to +0.9 dB.
- **k01:** music fades under the title sentence (bed drops 4 dB, 22–64 Hz band drops 10 dB). After the sentence there is 0.2–0.4 seconds of near-silence (−31 to −32 LUFS), then a new section begins.
- **k02:** no gap. A low swell occurs 1.5–2.5 seconds after the hook, while the narrator is speaking (power below 250 Hz is 28 times the median).
- **k03:** a low beat occurs in the 0.7-second gap before the final sentence (at 70.5 seconds); the bass drops out completely after 73 seconds.
- **k04:** during a 1.2-second gap, the bed plays alone (−25 LUFS) with three soft notes. No level step; the music continues as the same piece.

## The Hook, Second by Second

Band levels are from half-second windows (dBFS); “side” is the side-channel level. Estimated details are marked.

### k01 (12.1 – 70.4 sec)

- **12.1–14.8 sec:** The narrator speaks the first sentence (−13 LUFS). The sub band (20–60 Hz) is −22 to −27 dBFS; seven low pulses occur between 12.1 and 13.5, mostly in pairs (0.18–0.23 sec apart). Possibly a heartbeat effect (estimate).
- **14.8–20.6 sec:** Four gaps in six seconds. The bed alone is −28 LUFS, or 14–15 dB below the voice. Almost all of it is below 250 Hz (mid band −36 to −45, high −49 to −68 dBFS). At 18.3, 19.6, and 20.2 seconds, swells rise 6–12 dB over 200–225 ms.
- **26–39 sec:** The bed nearly disappears. The sub band is −45 to −50 dBFS (13–18 dB below before), side channel −41 to −50. Gaps at 33.0 and 36.5 seconds are −35 and −37 LUFS, 22 dB below the voice. The only prominent event is at 28.4 seconds (385 Hz).
- **39.0–41 sec:** Music enters. The sub band rises from −49 to −26 dBFS in one second; the side channel rises from −46 to −31. After this, gaps are −23 to −27 LUFS.
- **44–62 sec:** Steady bed (sub −27 to −40, side −27 to −38). A weak pulse (130 beats/min, score 0.13).
- **63–66 sec:** Swell. The sub band rises from −29 to −15 dBFS (at 65.0 sec), side channel from −28 to −18. It returns to its previous level at 68 seconds.
- **69.3–73.8 sec:** 1.1-second gap, then the title sentence. The bed fades during the sentence (sub −26 to −43, side −32 to −47). At 72.5 seconds, −31 LUFS. At 72.7 seconds, a new section begins with a soft note (233 Hz, +22 dB over 65 ms); the bass returns at 73 seconds.

### k04 (0 – 80 sec)

- **0–1.4 sec:** The film opens from silence (first half-second: −44 LUFS). The narrator starts at 0.6 sec; no music: side channel −61 dBFS. The bed enters at 1.4 sec (side −29, sub −27).
- **4–10 sec:** The bass drops out (sub −39 to −43), while the pad remains (side −30 to −34). Gaps are −24 LUFS.
- **10.5–12.2 sec:** Low swell. Sub rises from −32 to −24; at 12.0 sec, a low note (82 Hz) with a high click over it (1.6 kHz).
- **19.9–21.1 sec:** 1.2-second gap. The bed alone is −26 to −24 LUFS, with a swell rising over 410 ms.
- **27.5–30 sec:** Swell peaks at the end of the sentence (at 28.0 sec, sub −22, side −24). Then a 1.2-second gap: −28 LUFS, low notes (47–70 Hz), no highs (−53 dBFS).
- **30–43 sec:** The side channel narrows (−45 to −49 dBFS at 32–33 and 42–43 sec): the bed narrows. Two mid notes at 38.3 and 38.5 sec (398 and 661 Hz).
- **43.2–44.5 sec:** Emphasis. An 11 dB swell in the gap; at 44.0 sec, sub −23, side −26.
- **54–78 sec:** Steady pulse (93 beats/min). Sub −34 to −39, side −30 to −44.
- **79.3–80.5 sec:** End of the hook. 1.2-second gap, bed at −25 LUFS, three soft notes (165, 392, 82 Hz). No silence, no hit.

### k02 and k03, Briefly

- **k02:** The first two seconds are dry voice, no music (digital silence in the side channel). Music enters in the first gap, with two notes at 2.2–2.4 sec (247 and 169 Hz). A low thump at 9.5–10.5 sec (sub −24 dBFS, at least 20 dB above before). After the music enters, there is a steady pulse at 130 beats/min.
- **k03:** Pulsing from start to finish. A low thump in the gap at 70.2–70.8 sec (sub rises from −43 to −27, side from −40 to −26); the next sentence begins over this thump.

## What Could Not Be Measured

- **Mid- and high-frequency effects under speech.** These could not be separated from the narrator's syllables; only the 22–64 Hz band was counted under speech.
- **Separating music from effects.** They are on the same track; it is not possible to say which event is a note and which is an effect. Events that align with the music grid and those that do not were also not separated.
- **Frequencies above 16 kHz.** The source is AAC 128 kb/s; the codec cuts them off.
- **Exact ducking value.** There are three indirect estimates; they are all small, but none is perfect.
- **Half-time, double-time, and 4:3 tempo ratios.** The search range for beats was 80–160.
- **Distinguishing major from relative minor.** Gaps are short.
- **Attacks shorter than 10 milliseconds.**
- **Instrument type, timbre, reverb time.** Not measured.

## Targets for a Copy

For a 40-second hook, based on the ranges of the four hooks:

- **Integrated level:** −15 LUFS (range −14.8 to −16.2). Loudness range below 3 LU. True peak around −2.5 dBTP.
- **Voice:** −14 to −15 LUFS while speaking.
- **Bed:** −25 to −27 LUFS in gaps, or 11–12 dB below the voice (8–9 dB by unweighted RMS). 12–15 dB below in the 300–4000 Hz band.
- **Ducking:** none or at most 2 dB. Let the bed play at a steady level; notes and swells provide movement.
- **Gaps:** speech covers 70–84% of the duration. 2–10 gaps in 40 seconds, each 0.7–1.2 seconds.
- **Band balance (bed):** sub 35–50%, bass 33–44%, mid 15–21%, less than 0.5% above 4 kHz. Strongest octave: 63 Hz. Spectral centroid: 190–250 Hz.
- **Tempo:** two options.
  - Start freely and bring in the pulse later (k01, k04: 93 or 130 beats/min).
  - Use a steady pulse from the start (k02: 130; k03: 101 or 135 beats/min).
- **Key:** minor. E minor or G minor.
- **Sound range:** bass E1–B2 (40–120 Hz, median 50–66 Hz). Body D#3–E5 (160–660 Hz), median 240–360 Hz (A#3–F#4). New notes 150–700 Hz. Only occasional sparkles above 700 Hz.
- **Note density:** 0.7–2.3 per second in free sections; 5.8–7.5 in pulsing sections.
- **Attack:** soft onset, median 24–36 ms. Swells: 7–10 dB, 85–210 ms.
- **Effect bands (in a 10-second gap):** low 0–21, mid 4–30, high 3–64 events. High-frequency events are numerous but account for 2–6% of energy.
- **Stereo:** voice centered. Mid / side in the bed: 3–6 dB (22–32% of power in the side channel); widest band 250–4000 Hz, sub more centered.
- **Title moment:** no level step (0 ± 1 dB). A 0.7–1.2-second gap immediately before. A low swell within two seconds (power below 250 Hz is 8–28 times the median). Optional k01 pattern: music fades under the title sentence, near-silence for 0.2–0.4 seconds, then a new section enters with a soft note.
