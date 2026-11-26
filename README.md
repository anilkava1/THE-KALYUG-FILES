# Stickyman Remotion Video Generator

Hindi script -> frame-by-frame 2D stickman video (red-cap character) using Remotion.

## Kaise chalana hai

1. Node.js 18+ install karein.
2. Is folder mein jaayein aur chalayein:
   ```
   npm install
   npm start          # preview / studio khulega, scenes check karne ke liye
   bash scripts/render.sh   # final MP4: out/stickman-video.mp4
   ```
3. Script ko scenes mein badalne ke liye `skill/SKILL.md` aur `skill/AGENT.md`
   use karein (Claude ko ye files dein, aur script dein). Output
   `src/data/scenes.json` mein aayega.
4. Voiceover chahiye to MP3 `public/voiceover.mp3` mein rakhein aur
   `scenes.json` mein top par `"audio": "voiceover.mp3"` likhein.

## Files
- `src/Stickman.tsx`  - locked character (white head, black stick body, RED cap)
- `src/poses.ts`      - pose presets (standing, pointing, walk, arms up...)
- `src/Background.tsx`- environments (plain, space, planet, city, nature)
- `src/Prop.tsx`      - props (phone, book, globe, bulb, clock)
- `src/StoryVideo.tsx`- frame-by-frame animation and scene timing
- `src/data/scenes.json` - your script converted to scenes
- `skill/`            - SKILL.md, AGENT.md, visual-prompt-template.md

## Important notes
- Remotion video code se render hota hai, image generator se nahi. Image prompt
  ko `visual-prompt-template.md` ke through structured scene data mein badla gaya hai.
- Ye project custom stickman components use karta hai, isliye character har frame
  mein same rehta hai (red cap, same proportions).
- Hindi captions ke liye system mein "Noto Sans Devanagari" font ho to better dikhega.
- Voiceover, BGM aur lip-sync is project mein optional hain; abhi scene timing script
  line ki length par based hai.
