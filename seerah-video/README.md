# My Beloved Nabi ﷺ — video kit

The tools that build the Seerah video series for children: two-minute episodes in A2 English,
with Urdu Nastaliq subtitles, a 16:9 full video and a 9:16 reel cut.

## Series rules (from the series bible)

- **Never depict** the Prophet ﷺ, any prophet, his wives or daughters, angels or Companions, in any form:
  no figure, silhouette, hands, or light shaped like a person.
- Show places, objects, nature, light, calligraphy and maps instead. The only characters are the two
  present-day listener children (a girl and a boy).
- No music. Narration only (the cloned voice "Danish Tufail" on ElevenLabs).
- Episode shape: hook → story → Word Box (3 words) → lesson + action → salawat → sign-off with the next episode.
- Every script gets a scholar review before it is published.

## Files

| File | What it does |
|---|---|
| `kit_head.html` | Page, styles, fonts, drawing helpers (Kaabah, camels, tents, palms, clouds, the two children) |
| `kit_tail.html` | Shared render loop: scene switching, Urdu subtitles, badge, reel layout, font preloading |
| `epNN/scenes.js` | The episode's scenes: `EP = {n, title, badgeEnd}` and a list of `scene(start, end, html, update)` |
| `build_timeline.py` | Matches the transcript to the script, adds pauses, writes `timeline.json` and the timed narration |
| `assemble.py` | Joins head + scenes + tail into `epNN.html` |
| `renderEp.cjs` | Renders stills, the 16:9 video or the 9:16 reel with Playwright and ffmpeg |
| `fonts/` | Amiri, Fraunces, Fredoka, Noto Nastaliq Urdu (Google Fonts, SIL Open Font License) |

Each episode folder holds:
- `epNN-script.txt`: one spoken line per row.
- `urdu.json`: per line, `[[sentences, urdu_text], ...]`.
- `voice-prompt.txt`: the script with ElevenLabs v4 audio tags.
- `config.json`: the pauses after each line.
- `reel.json`: the reel segments.
- `audio/take-1.mp3`: the chosen voice take.
- `audio/words1.json`: its word timings.

## Making an episode

1. Write `epNN/epNN-script.txt` and `epNN/urdu.json` (one entry per script line).
2. Voice: ElevenLabs `eleven_v4`, voice "Danish Tufail", prompt = `voice-prompt.txt` (2 takes, about 900 credits each).
   Keep the take with the livelier range (higher LRA in `ffmpeg -af ebur128`). Save it as `audio/take-1.mp3`.
3. Transcribe the take with Scribe and save the word list as `audio/words1.json`.
4. `python3 build_timeline.py epNN`. Tune the pauses in `config.json` and run it again.
5. Write `epNN/scenes.js`, then `python3 assemble.py epNN`.
6. Check frames: `node renderEp.cjs epNN stills 5,20,40` (saved to `epNN/stills/`).
7. Full video: `node renderEp.cjs epNN video out/epNN.mp4`.
8. Reel: write `epNN/reel.json`, check with `node renderEp.cjs epNN reel-stills 1,20`, then `node renderEp.cjs epNN reel out/epNN-reel.mp4`.

Needs Node with Playwright (Chromium), Python 3 and ffmpeg. Keep visuals above y ≈ 900 in the middle of the
16:9 frame, where the subtitles sit.
