# Visual Prompt Template (Stickman Documentary)

This is the converted version of the image prompt. In the Remotion pipeline,
the prompt is not sent to an image model. It is turned into the structured
fields of `scenes.json`. The table below shows the mapping.

## Character lock (always)
- Simple white circular head, two black dot eyes, small black mouth.
- Thin black stickman body, arms, legs. Consistent proportions and line weight.
- One small bright RED baseball cap on top of the head (permanent identity marker).
- No shirt, no pants, no hoodie, no shoes, no other accessories.

## Style (always)
- Flat 2D, clean black outlines, minimal cartoon environments.
- Professional educational documentary look, easy for Hindi-speaking audiences.
- 16:9 landscape. No photorealism, no 3D, no realistic humans.
- No text inside the image unless a number or label is essential.

## Script-to-visual rules
1. Understand the exact meaning of the Hindi line.
2. Show the scene that communicates that meaning.
3. Include the red-cap stickman when the line involves a person (activity,
   observation, explanation, reaction).
4. Earth, space, technology, nature, cities or future -> matching environment.
5. Use props when the stickman interacts with an object.
6. Expression must match the narration.
7. Abstract ideas -> visual metaphor (e.g. a bulb for an idea, a clock for time).
8. Keep continuity with the previous scene.
9. Never add random unrelated scenes.

## Mapping: brief -> scenes.json

| Brief item                          | JSON field                          |
|-------------------------------------|-------------------------------------|
| Exact Hindi script line             | `scriptLine`                        |
| One-sentence visual description     | `visualPrompt`                      |
| Earth / space / future setting      | `environment`: `planet` or `space`  |
| City / urban                        | `environment`: `city`               |
| Nature / outdoors                   | `environment`: `nature`             |
| Plain / abstract                    | `environment`: `plain`              |
| Dark background (space, night)      | `theme`: `dark`                     |
| Light background                    | `theme`: `light`                    |
| Standing, pointing, thinking, walking, arms up | `keyframes[].pose`       |
| Happy, sad, surprised, thinking, neutral       | `keyframes[].expression` |
| Where the figure stands on screen   | `keyframes[].x`                     |
| Object the figure uses or shows     | `props[]`                           |
| On-screen Hindi subtitle (optional) | `caption`                           |

## Filled example
Script: "और यही फैसले भविष्य बनाते हैं।"
Brief: red-cap stickman raises arms in a sunny park, happy and surprised.
-> environment `nature`, theme `light`, keyframes standing -> arms_up,
   expression neutral -> happy -> surprised, caption as the script line.
