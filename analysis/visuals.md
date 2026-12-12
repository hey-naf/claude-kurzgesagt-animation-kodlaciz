# Visual Measurements

We measured the channel's four newest videos as of November 17, 2026, frame by frame. The numbers here show measurements derived from pixels, not opinions. Every rule in the style guide is based on a row in these tables.

| Code | Video | Duration | Hook (first 60 sec measured) | Body |
|---|---|---|---|---|
| k01 | Dying Is Complicated | 14:00 | 0:12 – 1:12 (the 12-second live-action ad at the start was excluded) | 0:12 – 12:42 |
| k02 | How I Survived Late-Stage Cancer | 14:54 | 0:00 – 1:00 | 0:00 – 12:05 |
| k03 | You Will Only Like Half of This Video | 3:34 | 0:00 – 1:00 | 0:00 – 1:13 (the rest is a calendar promotion) |
| k04 | Humanity's First Civilization | 17:31 | 0:00 – 1:00 | 0:00 – 15:41 |

All videos are 1920 × 1080, 60 frames per second. The body is the part of the video excluding store and sponsor segments.

## How We Measured

- **Motion and editing:** We compared every frame with the previous one. If more than half the image changes in a single frame while the frames immediately before and after are steady, that is a hard cut. If more than a quarter of the image changes in every frame for at least 0.1 seconds, that is a flowing transition: a fast camera move or a shape covering the frame.
- **Camera:** We measured the amount of panning and scaling in each frame every 0.1 seconds.
- **Color and tone:** We measured two frames per second in Lab color space. Color families are separated by Lab hue angle; this measurement counts saturated navy as part of the purple family.
- **Texture:** We divided each frame into 20-pixel tiles. A tile carries a gradient if it contains no hard edge and its color changes by more than 0.02.

## Hook: First 60 Seconds

“Range” is the minimum and maximum values across the four videos. In the demo columns, the ◦ mark indicates that a value is more than 15% of the range width beyond the range. Smaller deviations are not marked: four videos are a small sample, and the range endpoints are not exact limits.

| Measure | k01 | k02 | k03 | k04 | Range | Demo v1 | Demo v2 | Demo v3 | Demo v4 |
|---|---|---|---|---|---|---|---|---|---|
| **Motion** | | | | | | | | | |
| Frames identical to previous (%) | 23.1 | 25.5 | 23.0 | 26.8 | 23.0 – 26.8 | 13.8 ◦ | 14.3 ◦ | 13.5 ◦ | 13.6 ◦ |
| “Double” frames, i.e. a 30 fps trace (%) | 0.9 | 1.4 | 0.2 | 1.7 | 0.2 – 1.7 | 0.2 | 0.4 | 0.2 | 0.3 |
| Seconds containing motion (%) | 93.3 | 95.0 | 95.0 | 96.7 | 93.3 – 96.7 | 97.5 ◦ | 97.5 ◦ | 97.5 ◦ | 97.5 ◦ |
| Longest completely frozen moment (sec) | 4.12 | 2.27 | 3.38 | 2.48 | 2.27 – 4.12 | 1.47 ◦ | 2.18 | 2.23 | 2.23 |
| Average pixels changed from frame to frame (%) | 3.05 | 3.49 | 1.97 | 1.85 | 1.85 – 3.49 | 3.90 ◦ | 3.78 ◦ | 3.58 | 3.56 |
| Frames in which almost nothing changes (%) | 54.9 | 36.2 | 40.4 | 55.1 | 36.2 – 55.1 | 46.3 | 46.0 | 46.3 | 46.2 |
| **Camera** | | | | | | | | | |
| Static (%) | 46.6 | 45.1 | 42.6 | 30.8 | 30.8 – 46.6 | 51.0 ◦ | 50.4 ◦ | 50.0 ◦ | 46.5 |
| Panning (%) | 30.1 | 48.0 | 36.6 | 46.0 | 30.1 – 48.0 | 30.5 | 30.1 | 31.9 | 36.4 |
| Pushing in (%) | 31.5 | 19.8 | 25.5 | 28.6 | 19.8 – 31.5 | 31.5 | 33.2 | 34.2 ◦ | 36.4 ◦ |
| Pulling out (%) | 17.3 | 13.1 | 19.5 | 34.8 | 13.1 – 34.8 | 16.7 | 15.9 | 14.5 | 15.1 |
| Median zoom speed (% / sec) | 7.44 | 7.44 | 7.44 | 12.62 | 7.44 – 12.62 | 5.89 ◦ | 5.89 ◦ | 5.89 ◦ | 7.44 |
| Median pan speed (% of frame width / sec) | 9.38 | 6.25 | 4.42 | 9.38 | 4.42 – 9.38 | 17.68 ◦ | 20.96 ◦ | 13.98 ◦ | 8.84 |
| **Editing** | | | | | | | | | |
| Hard cuts (per 10 sec) | 0.17 | 0.67 | 1.33 | 0.17 | 0.17 – 1.33 | 0.25 | 0.25 | 0.25 | 0.25 |
| Flowing transitions (per 10 sec) | 0.33 | 0.17 | 0.17 | 0.50 | 0.17 – 0.50 | 1.25 ◦ | 1.00 ◦ | 0.75 ◦ | 0.75 ◦ |
| Hard cuts as a share of changes (%) | 33.3 | 80.0 | 88.9 | 25.0 | 25.0 – 88.9 | 16.7 | 20.0 | 25.0 | 25.0 |
| Median flowing-transition duration (sec) | 0.49 | 0.20 | 0.30 | 0.18 | 0.18 – 0.49 | 0.23 | 0.28 | 0.33 | 0.33 |
| Median interval between visual changes (sec) | 10.72 | 7.37 | 5.88 | 11.78 | 5.88 – 11.78 | 5.45 | 6.03 | 5.37 | 5.37 |
| **Tone** | | | | | | | | | |
| Brightness, darkest 5% | 0.023 | 0.243 | 0.039 | 0.048 | 0.023 – 0.243 | 0.048 | 0.049 | 0.050 | 0.050 |
| Median brightness | 0.132 | 0.741 | 0.169 | 0.089 | 0.089 – 0.741 | 0.143 | 0.167 | 0.167 | 0.167 |
| Brightness, brightest 5% | 0.898 | 0.940 | 0.640 | 0.283 | 0.283 – 0.940 | 0.632 | 0.636 | 0.637 | 0.636 |
| Very dark pixels, below 0.08 (%) | 36.4 | 0.4 | 31.8 | 31.8 | 0.4 – 36.4 | 30.2 | 23.7 | 23.7 | 23.7 |
| Very bright pixels, above 0.9 (%) | 5.45 | 22.32 | 0.97 | 0.00 | 0.00 – 22.32 | 0.85 | 0.96 | 0.76 | 0.76 |
| Corner / center brightness | 0.478 | 1.237 | 0.318 | 0.398 | 0.318 – 1.237 | 0.395 | 0.393 | 0.387 | 0.387 |
| Dark-background frames (%) | 83.3 | 18.3 | 72.5 | 100.0 | 18.3 – 100.0 | 82.5 | 82.5 | 83.8 | 83.8 |
| Light-background frames (%) | 16.7 | 75.0 | 8.3 | 0.0 | 0.0 – 75.0 | 15.0 | 15.0 | 15.0 | 15.0 |
| **Color** | | | | | | | | | |
| Median saturation (Lab chroma) | 47.5 | 40.6 | 38.8 | 28.5 | 28.5 – 47.5 | 42.3 | 42.3 | 41.1 | 41.1 |
| Most vivid 10% saturation | 56.0 | 69.5 | 80.5 | 54.3 | 54.3 – 80.5 | 68.4 | 68.6 | 62.1 | 62.2 |
| Purple / navy / pink family (%) | 64.4 | 39.6 | 61.3 | 56.7 | 39.6 – 64.4 | 73.7 ◦ | 67.5 | 66.4 | 66.4 |
| Blue / turquoise family (%) | 6.2 | 11.3 | 21.0 | 7.8 | 6.2 – 21.0 | 6.2 | 12.3 | 12.1 | 12.1 |
| Green family (%) | 15.3 | 39.7 | 7.3 | 0.9 | 0.9 – 39.7 | 1.1 | 14.4 | 15.4 | 15.4 |
| Warm family: red, orange, yellow (%) | 7.8 | 7.1 | 5.4 | 12.3 | 5.4 – 12.3 | 17.8 ◦ | 4.4 | 4.7 | 4.7 |
| Number of hues in the same frame (out of 24 slices) | 3 | 4 | 5 | 4 | 3 – 5 | 2 | 3 | 3 | 3 |
| **Texture** | | | | | | | | | |
| Tiles with gradients in edgeless areas (%) | 44.5 | 1.0 | 45.6 | 23.5 | 1.0 – 45.6 | 46.5 | 46.5 | 43.7 | 44.4 |
| Hard edges (per 1000-pixel scan line) | 19.9 | 31.7 | 31.1 | 21.9 | 19.9 – 31.7 | 38.1 ◦ | 37.5 ◦ | 35.3 ◦ | 34.7 ◦ |
| 20 px tiles crossed by an edge (%) | 26.0 | 38.6 | 41.2 | 35.2 | 26.0 – 41.2 | 54.0 ◦ | 49.6 ◦ | 48.0 ◦ | 45.5 ◦ |
| Thin dark lines, i.e. outlines (%) | 0.06 | 0.11 | 0.14 | 0.03 | 0.03 – 0.14 | 0.14 | 0.13 | 0.15 | 0.15 |
| Thin light lines (%) | 0.03 | 0.15 | 0.20 | 0.09 | 0.03 – 0.20 | 0.63 ◦ | 0.61 ◦ | 0.58 ◦ | 0.57 ◦ |
| Share of most common single color (%) | 20.9 | 50.6 | 20.2 | 31.4 | 20.2 – 50.6 | 17.8 | 16.6 | 16.7 | 16.8 |
| Share of 4 most common colors (%) | 50.1 | 73.5 | 43.1 | 64.4 | 43.1 – 73.5 | 47.7 | 40.3 | 41.6 | 41.6 |
| Number of color bins covering 90% of the frame | 25 | 16 | 38 | 14 | 14 – 38 | 38 | 41 | 39 | 40 |

## Body: Entire Video

| Measure | k01 | k02 | k03 | k04 | Range |
|---|---|---|---|---|---|
| **Motion** | | | | | |
| Frames identical to previous (%) | 24.1 | 21.6 | 22.6 | 31.0 | 21.6 – 31.0 |
| “Double” frames, i.e. a 30 fps trace (%) | 0.7 | 0.7 | 0.1 | 0.7 | 0.1 – 0.7 |
| Seconds containing motion (%) | 93.5 | 94.2 | 95.9 | 91.8 | 91.8 – 95.9 |
| Longest completely frozen moment (sec) | 6.22 | 4.60 | 3.38 | 5.05 | 3.38 – 6.22 |
| Average pixels changed from frame to frame (%) | 2.67 | 2.76 | 2.72 | 2.91 | 2.67 – 2.91 |
| Frames in which almost nothing changes (%) | 43.7 | 36.2 | 37.8 | 47.7 | 36.2 – 47.7 |
| **Camera** | | | | | |
| Static (%) | 43.5 | 42.3 | 41.5 | 44.8 | 41.5 – 44.8 |
| Panning (%) | 38.6 | 39.0 | 35.0 | 43.3 | 35.0 – 43.3 |
| Pushing in (%) | 24.6 | 23.5 | 25.8 | 16.9 | 16.9 – 25.8 |
| Pulling out (%) | 22.2 | 20.8 | 22.3 | 18.2 | 18.2 – 22.3 |
| Median zoom speed (% / sec) | 12.62 | 7.44 | 7.44 | 7.44 | 7.44 – 12.62 |
| Median pan speed (% of frame width / sec) | 6.99 | 6.25 | 4.42 | 6.99 | 4.42 – 6.99 |
| **Editing** | | | | | |
| Hard cuts (per 10 sec) | 0.35 | 0.77 | 1.23 | 0.77 | 0.35 – 1.23 |
| Flowing transitions (per 10 sec) | 0.40 | 0.14 | 0.41 | 0.20 | 0.14 – 0.41 |
| Hard cuts as a share of changes (%) | 46.4 | 84.8 | 75.0 | 79.1 | 46.4 – 84.8 |
| Median flowing-transition duration (sec) | 0.24 | 0.23 | 0.30 | 0.27 | 0.23 – 0.30 |
| Median interval between visual changes (sec) | 8.67 | 8.00 | 5.20 | 7.37 | 5.20 – 8.67 |
| **Tone** | | | | | |
| Brightness, darkest 5% | 0.034 | 0.142 | 0.049 | 0.137 | 0.034 – 0.142 |
| Median brightness | 0.094 | 0.330 | 0.206 | 0.445 | 0.094 – 0.445 |
| Brightness, brightest 5% | 0.545 | 0.835 | 0.744 | 0.804 | 0.545 – 0.835 |
| Very dark pixels, below 0.08 (%) | 39.5 | 1.5 | 28.9 | 0.1 | 0.1 – 39.5 |
| Very bright pixels, above 0.9 (%) | 0.38 | 2.18 | 1.22 | 1.06 | 0.38 – 2.18 |
| Corner / center brightness | 0.742 | 0.948 | 0.356 | 0.942 | 0.356 – 0.948 |
| Dark-background frames (%) | 74.9 | 44.6 | 69.2 | 42.5 | 42.5 – 74.9 |
| Light-background frames (%) | 16.7 | 39.0 | 9.6 | 33.2 | 9.6 – 39.0 |
| **Color** | | | | | |
| Median saturation (Lab chroma) | 46.6 | 48.6 | 42.0 | 31.5 | 31.5 – 48.6 |
| Most vivid 10% saturation | 72.3 | 70.4 | 78.3 | 63.2 | 63.2 – 78.3 |
| Purple / navy / pink family (%) | 68.4 | 53.7 | 54.6 | 21.1 | 21.1 – 68.4 |
| Blue / turquoise family (%) | 10.3 | 5.6 | 25.2 | 14.5 | 5.6 – 25.2 |
| Green family (%) | 3.4 | 20.8 | 9.4 | 14.2 | 3.4 – 20.8 |
| Warm family: red, orange, yellow (%) | 11.6 | 12.6 | 6.1 | 35.3 | 6.1 – 35.3 |
| Number of hues in the same frame (out of 24 slices) | 3 | 3 | 5 | 5 | 3 – 5 |
| **Texture** | | | | | |
| Tiles with gradients in edgeless areas (%) | 43.3 | 7.5 | 45.6 | 31.0 | 7.5 – 45.6 |
| Hard edges (per 1000-pixel scan line) | 25.7 | 30.9 | 32.0 | 35.9 | 25.7 – 35.9 |
| 20 px tiles crossed by an edge (%) | 34.1 | 36.5 | 42.9 | 46.6 | 34.1 – 46.6 |
| Thin dark lines, i.e. outlines (%) | 0.07 | 0.12 | 0.14 | 0.18 | 0.07 – 0.18 |
| Thin light lines (%) | 0.10 | 0.14 | 0.21 | 0.26 | 0.10 – 0.26 |
| Share of most common single color (%) | 25.8 | 37.8 | 19.9 | 21.9 | 19.9 – 37.8 |
| Share of 4 most common colors (%) | 55.3 | 76.6 | 42.7 | 50.4 | 42.7 – 76.6 |
| Number of color bins covering 90% of the frame | 23 | 14 | 40 | 30 | 14 – 40 |

## Demo v4: Measures Outside the Range

| Measure | Demo | Reference range |
|---|---|---|
| Frames identical to previous (%) | 13.6 | 23.0 – 26.8 |
| Seconds containing motion (%) | 97.5 | 93.3 – 96.7 |
| Pushing in (%) | 36.4 | 19.8 – 31.5 |
| Flowing transitions (per 10 sec) | 0.75 | 0.17 – 0.50 |
| Hard edges (per 1000-pixel scan line) | 34.7 | 19.9 – 31.7 |
| 20 px tiles crossed by an edge (%) | 45.5 | 26.0 – 41.2 |
| Thin light lines (%) | 0.57 | 0.03 – 0.20 |

## Why Some Demo Measures Fall Outside the Range

The tables above come from measurements; this section was written manually. The demo was measured across four versions; the number of measures outside the range fell from 13 to 7. We intentionally left the remaining seven. Below are the reasons, and why we did not change them, under three headings.

**1. The demo has more motion than the reference**

- Relevant measures: frames identical to previous, seconds containing motion.
- The reference holds the image still in a quarter of its frames. In the demo, stars, dust, breathing, and camera never stop; the share of identical frames is half that of the reference.
- We left this intentionally: stillness could have been added to the scenes, but continuous motion felt better to us in a 40-second hook.

**2. The camera pushes in too much; transitions are more active than the reference**

- Relevant measures: share of time pushing in, number of flowing transitions.
- The demo pushes in in almost every scene: 36% of measured moments (reference: 20–32%).
- Six of the seven connections in the 40-second demo were designed as flowing transitions: a quick lens flight or a shape covering the frame. The measure counts three of them as flowing transitions (0.75 per 10 seconds). The reference uses one or two in the same duration and connects the rest with hard cuts.
- In the first three versions, the share of static camera, zoom speed, and pan speed were also outside the range; all three are within range in the final version. The camera did not change; only the number of stars was reduced: the measure misreads motion in star-filled frames. Camera rows are rough indicators.
- We intentionally left the flowing transitions: the film's idea is a journey that never stops, and the scenes flowing into each other supports that.
- The zoom-speed measure uses coarse steps: the four videos and demo produce only three values (5.89, 7.44, 12.62).

**3. The room scene is crowded; the galaxy and orbit scenes are built from small elements**

- Relevant measures: hard edges, tiles crossed by an edge, thin light lines.
- The same three measures for each scene in the final version (median of each scene):

| Scene | Duration (sec) | Hard edges | Tiles crossed by an edge (%) | Thin light lines (%) |
|---|---|---|---|---|
| Room (opening) | 5.9 | 38.8 | 60.2 | 0.46 |
| Earth | 5.2 | 21.3 | 31.1 | 0.41 |
| Orbit | 5.4 | 24.2 | 53.6 | 0.63 |
| Galaxy | 5.3 | 47.0 | 48.1 | 0.92 |
| Counter card | 5.6 | 38.9 | 43.4 | 0.70 |
| Spiral | 3.1 | 34.2 | 34.3 | 1.09 |
| Room (return) | 6.3 | 39.4 | 58.2 | 0.60 |
| Title | 3.3 | 29.4 | 44.1 | 0.48 |
| **Reference range (hook)** | | 19.9 – 31.7 | 26.0 – 41.2 | 0.03 – 0.20 |

- **The room accounts for the largest share.** Twelve seconds of the film take place in the room, and edges cross 60% of the tiles. The shot is wide, with lots of objects (sofa, lamp, clock, painting, window and city, curtain, plant, coffee table, cat), each small in the frame. The reference's interior shots show the subject large. Fixing this would have meant rebuilding the room from scratch. We looked at it and deliberately left it: we liked the room better this way.
- The **galaxy** is made of thousands of dots; the **orbit** is made of rays and pill-shaped orbits. Both score high on these measures.
- **The Earth scene is within range.** When the small stars were reduced from 1,300 to 480, the share of tiles crossed by an edge fell from 37% to 31%; the same change lowered the orbit scene from 64% to 54%.
- **Thin light lines are high in every scene.** The measure counts every light-colored shape thinner than about 12 pixels at 1080p: stars, text, glow pills, light bands on objects, light trails. The kit's light bands and glow pills are 4–10 pixels. We did not measure what keeps this share low in the reference (thicker bands or fewer glows).
- Compared with the body ranges (entire films), the difference is smaller: hard edges are 25.7–35.9 there, and tiles crossed by edges are 34.1–46.6%.

**Measures within range**

- Color families: in the first version, the purple family was 73.7% and the warm family 17.8%. Both came within or close to the range in the second version.
- Tone, saturation, share of dark- and light-background frames, corner / center brightness, outlines (thin dark lines), number of hard cuts, duration of flowing transitions.

**What the measure cannot see**

- None of the rows in the table measures drawing quality. An independent frame-by-frame review found 14 flaws not visible in the measurements (single-frame jumps in connections, a seated figure that reads as standing, label color changing from scene to scene). All were fixed.
- Audio was measured but not listened to: no person verified how the mix sounds. Measured: −15.4 LUFS, true peak −2.4 dBTP, bed 12.4 dB below the voice (reference 11.0–12.0). Loudness range is 3.9 LU (reference 1.6–2.9): the demo has more nonverbal time than the reference, and the level drops during those periods.
