# AGENTS.md — Stickman Documentary Video Project

Goal: turn a **Hindi documentary script** into a **frame-by-frame animated 2D stickman video**
(MP4) with Remotion. Each script line becomes one animated scene described in JSON.
No image generation is involved — everything is drawn and animated by code.

## Files you care about
| File | Purpose |
|---|---|
| `prompts/VISUAL_PROMPT.md` | The scene-director prompt (rules + JSON format). Read it first. |
| `src/catalog.json` | Every allowed background, prop, action, mood, transition. |
| `src/data/script.json` | **The only file you normally edit.** `meta` + `scenes[]`. |
| `.claude/skills/stickman-scene-director/SKILL.md` | Same workflow packaged as a Claude skill. |
| `scripts/validate.mjs` | Checks script.json against the catalog. |

## Workflow (follow in order)
1. Read `prompts/VISUAL_PROMPT.md` and `src/catalog.json`.
2. Split the user's Hindi script into lines — one sentence / one idea = one scene. Keep the text exactly as given.
3. For each line create one scene object following the prompt and append it to `scenes[]` in `src/data/script.json`.
4. Run `npm run validate` and fix every error. Treat warnings (no motion, props in subtitle band) seriously.
5. Optional but recommended: `npm run preview -- <scene number> [frame]` renders `out/scene-N.png`; open it and check composition. Fix overlaps, empty scenes, wrong props.
6. If voice-over is wanted: `pip install edge-tts mutagen && npm run tts` (writes `public/audio/*.mp3`, sets `audio` + real `durationSec`).
7. Render: `npm run render` → `out/documentary.mp4` (`npm run render:fast` for a half-size draft, `npm run render:scene -- 3` for one scene). `npm start` opens the live Remotion Studio.

## Hard rules
- **Never change the stickman** (`src/components/Stickman.tsx`): white round head, dot eyes, small black mouth, thin black body, ONE red cap, nothing else. Do not add clothes, shoes, accessories or colour options.
- Every scene must contain motion (character action change/move, prop `to`/`anim`, or camera move).
- Use only ids from `catalog.json`. If a needed prop is missing, combine existing ones or add a new component to `src/components/props.tsx` **and** to `catalog.json`.
- Do not write the full script inside the picture; use `labels` only for short essential text (years, numbers, names).
- Keep props within y 120–780 (the bottom band shows subtitles).
- Hindi `text` is shown as subtitles and spoken by TTS — do not translate or paraphrase it.
- Keep continuity between neighbouring scenes (era, place, mood).

## Extending the project
- New background → add a component in `src/components/backgrounds.tsx`, register it in `BACKGROUNDS`, add to `catalog.json`.
- New action/pose → add a function in `src/lib/poses.ts` (`ACTIONS`), the `Action` type in `src/types.ts`, and `catalog.json`.
- Background music → add `<Audio src={staticFile('music.mp3')} volume={0.12} />` in `src/DocuVideo.tsx`.
