# Stickman Documentary – Remotion

Hindi script → **frame-by-frame animated** 2D stickman video (red cap wala hero, har scene me asli animation:
walking, pointing, props ka move karna, camera zoom/pan). Koi image generate nahi hoti — sab kuch code se draw + animate hota hai.

## Setup (ek baar)
```bash
npm install
```
Node 18+ chahiye. Pehli render par Remotion apne aap headless Chrome download karta hai.

## Use
1. `src/data/script.json` kholo – har scene me `text` (Hindi line), `background`, `character`, `props`.
   Demo me 6 scenes already hain.
2. Live preview: `npm start`  (Remotion Studio, hot reload)
3. Check: `npm run validate`
4. Ek scene ka still: `npm run preview -- 3`  → `out/scene-3.png`
5. (Optional) Hindi voice-over:
   ```bash
   pip install edge-tts mutagen
   npm run tts
   ```
   Isse `public/audio/` me mp3 banti hain aur `durationSec` apne aap sahi ho jaata hai.
6. Final video: `npm run render` → `out/documentary.mp4`
   (`npm run render:fast` = half-size draft, `npm run render:scene -- 3` = sirf scene 3)

## AI agent ke saath use karna
`AGENTS.md` (Codex / generic agents) aur `.claude/skills/stickman-scene-director/SKILL.md` (Claude) dono me same workflow hai.
Agent ko bas apni Hindi script do — wo `prompts/VISUAL_PROMPT.md` ke rules se har line ka scene JSON banayega,
validate karega, preview dekhega aur render karega.

Sirf prompt chahiye (ChatGPT/Claude chat me)? `prompts/VISUAL_PROMPT.md` ke neeche Hindi line paste karo aur
`src/catalog.json` bhi saath me do – output ek scene JSON hoga jo `scenes[]` me paste karna hai.

## Structure
```
src/components/Stickman.tsx   locked character (SVG rig)
src/lib/poses.ts              actions: walk, run, wave, point, think, celebrate, sit, float ...
src/components/props.tsx      41 props      src/components/backgrounds.tsx   18 backgrounds
src/data/script.json          your video     src/catalog.json                 allowed ids
```

## Note
Remotion ka license: individuals aur chhoti teams ke liye free, badi companies ke liye paid – check karo remotion.dev/license.
