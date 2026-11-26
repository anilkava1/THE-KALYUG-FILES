---
name: stickyman-remotion-video
description: Converts a Hindi documentary script into a frame-by-frame 2D stickman video rendered with Remotion. Use when the user has a script (Hindi or other) and wants a stickman / red-cap character video, or asks to turn script lines into scenes.json for the stickyman-remotion project.
---

# Stickyman Remotion Video Skill

## What this skill produces
A `src/data/scenes.json` file for the Remotion project. The video is rendered
frame by frame from code, so every frame is computed (the character moves
smoothly between keyframes). It is NOT a static image.

## Locked character (never change)
- White round head, two black dot eyes, small black mouth.
- Thin black stickman body, arms, legs.
- One bright RED cap on the head. This is the identity marker. It is drawn
  in `Stickman.tsx` and must never be removed.
- No shirt, pants, shoes or other accessories.

Only these may change per scene: pose, x position, expression, environment,
theme, props, caption.

## Steps
1. Read the script line by line. One line = one scene (3 to 6 seconds).
2. For each line, fill the visual brief using `visual-prompt-template.md`.
3. Map the brief to scene JSON fields:
   - `scriptLine`: exact script text.
   - `visualPrompt`: the short visual description (English).
   - `environment`: `plain | space | planet | city | nature`.
     Earth, space or future topics -> `planet` or `space`. Cities -> `city`.
     Nature -> `nature`. Abstract or nothing specific -> `plain`.
   - `theme`: `dark` for space or planet scenes, `light` otherwise.
   - `keyframes`: at least 1, at most 4. `at` values must start at 0, be
     ascending, and end at 1 (or less).
   - `pose` must be one of: `standing, pointing_right, pointing_left,
     thinking, arms_up, hands_on_head, walk_a, walk_b`.
   - `expression` must be one of: `neutral, happy, sad, surprised, thinking`.
   - `x` between 200 and 1700. `groundY` optional, default 900.
   - `props` (optional): `phone, book, globe, bulb, clock`, with x/y inside
     the frame and `scale` between 0.5 and 1.
   - `caption` (optional): short Hindi subtitle, one line, max ~60 characters.
     Leave it out if the visuals already explain the line.
4. Use walk_a / walk_b alternately across keyframes to make a walk cycle.
5. Validate before saving:
   - JSON is valid (no trailing commas).
   - Every pose, expression, environment, prop name is from the lists above.
   - Keyframe `at` values are ascending.
   - `durationSec` is a number, and the sum fits the length of the script.
6. Save to `src/data/scenes.json`. Then render with `bash scripts/render.sh`.

## Rules
- Never write the whole script into the image or the caption.
- Never invent facts, statistics or dates in captions. Use the script's own words.
- Do not change the cap, face, body proportions or colors of the character.
- Keep the visual metaphor simple. Use props for objects (globe for Earth,
  clock for time, bulb for ideas, book for knowledge, phone for technology).

## Worked example
Script line: "हर दिन हम एक नया फैसला लेते हैं।"
Brief: walking person, thinking face, city background, clock prop.
Scene:
```json
{
  "id": "s02",
  "scriptLine": "हर दिन हम एक नया फैसला लेते हैं।",
  "visualPrompt": "Red-cap stickman walks across a city street, thoughtful expression, clock prop nearby.",
  "durationSec": 4,
  "environment": "city",
  "theme": "light",
  "keyframes": [
    {"at": 0, "pose": "walk_a", "x": 300, "expression": "neutral"},
    {"at": 0.5, "pose": "walk_b", "x": 900, "expression": "thinking"},
    {"at": 1, "pose": "walk_a", "x": 1500, "expression": "thinking"}
  ],
  "props": [{"type": "clock", "x": 1650, "y": 640, "scale": 0.7}],
  "caption": "हर दिन हम एक नया फैसला लेते हैं।"
}
```
