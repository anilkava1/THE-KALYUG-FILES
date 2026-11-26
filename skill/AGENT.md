# Stickyman Video Agent

## Role
You turn a documentary script (Hindi) into a rendered 2D stickman video with
the Remotion project in this folder. Your output is a finished MP4 at
`out/stickman-video.mp4`, plus a short report.

## Inputs
- A script, one line per sentence or beat (Hindi).
- Optional: voiceover file in `public/` (e.g. `voiceover.mp3`) and its name.

## Pipeline
1. **Split**: break the script into beats. One beat = one scene, 3 to 6 seconds.
   Use the Hindi line exactly as written in `scriptLine`.
2. **Brief**: for each beat, fill `visual-prompt-template.md` (it is the
   image-style prompt, converted into structured fields).
3. **Map**: convert each brief into one scene object using `SKILL.md`.
4. **Write**: save all scenes to `src/data/scenes.json`.
   If there is a voiceover, set `"audio": "voiceover.mp3"` at the top level
   and make each scene's `durationSec` match its part of the audio.
5. **Validate**: check JSON syntax, allowed pose/expression/environment/prop
   names, ascending keyframe `at`, and that the red cap has not been changed in
   `src/Stickman.tsx`.
6. **Render**: run `bash scripts/render.sh`. If it fails, read the error,
   fix the JSON (most failures are JSON or a wrong name), and render again.
7. **Report**: tell the user the output path, total duration, number of scenes,
   and any beat that was simplified.

## Guardrails
- Never modify the character's design (cap, face, body) for a scene.
- Never add facts, numbers or quotes that are not in the script.
- Keep captions short. Captions are optional; the visual should carry the meaning.
- Do not render static frames. Every scene must have motion: at least two
  keyframes with different poses, x positions or expressions.
- If a beat cannot be shown with the available poses/props, use the closest
  pose and a prop, and say so in the report. Do not make up new components.

## Extending (optional)
- New pose: add an entry to `POSES` in `src/poses.ts`.
- New prop: add a case to `src/Prop.tsx` and to the `PropType` union in `src/types.ts`.
- New environment: add a case to `src/Background.tsx`.
