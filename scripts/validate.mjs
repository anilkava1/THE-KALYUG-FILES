// Validates src/data/script.json against src/catalog.json.
// Exit code 1 on errors so an agent (or CI) can loop until the script is clean.
import fs from 'node:fs';

const script = JSON.parse(fs.readFileSync('src/data/script.json', 'utf8'));
const cat = JSON.parse(fs.readFileSync('src/catalog.json', 'utf8'));

const errors = [];
const warns = [];
const err = (i, m) => errors.push(`scene ${i + 1}: ${m}`);
const warn = (i, m) => warns.push(`scene ${i + 1}: ${m}`);

const inCanvas = (v, max) => typeof v === 'number' && v >= -400 && v <= max + 400;

if (!script.meta || !script.meta.fps) errors.push('meta.fps missing');
if (!Array.isArray(script.scenes) || script.scenes.length === 0) errors.push('scenes[] is empty');

(script.scenes ?? []).forEach((s, i) => {
  if (!s.text || typeof s.text !== 'string') err(i, 'text (Hindi narration) missing');
  if (!(s.background in cat.backgrounds)) err(i, `unknown background "${s.background}"`);
  if (s.durationSec !== undefined && !(s.durationSec > 0.5)) err(i, 'durationSec must be > 0.5');
  if (s.transition && !cat.transitions.includes(s.transition)) err(i, `unknown transition "${s.transition}"`);
  if (s.audio && !fs.existsSync(`public/audio/${s.audio}`)) warn(i, `audio file public/audio/${s.audio} not found (run npm run tts)`);

  const ch = s.character;
  if (ch) {
    const keys = [ch, ...(ch.moves ?? [])];
    keys.forEach((k, j) => {
      const tag = j === 0 ? 'character' : `character.moves[${j - 1}]`;
      if (k.action && !(k.action in cat.actions)) err(i, `${tag}: unknown action "${k.action}"`);
      if (k.mood && !(k.mood in cat.moods)) err(i, `${tag}: unknown mood "${k.mood}"`);
      if (k.x !== undefined && !inCanvas(k.x, 1920)) warn(i, `${tag}: x=${k.x} far outside canvas`);
      if (j > 0 && k.at === undefined) err(i, `${tag}: "at" (seconds) is required`);
      if (k.at !== undefined && s.durationSec && k.at > s.durationSec) warn(i, `${tag}: at=${k.at} is after scene end`);
    });
    if (ch.x === undefined) err(i, 'character.x missing');
    for (const forbidden of ['color', 'hat', 'shirt', 'outfit', 'cap', 'clothes']) {
      if (forbidden in ch) err(i, `character.${forbidden} is not allowed – the character design is locked`);
    }
  }

  (s.props ?? []).forEach((p, j) => {
    if (!(p.type in cat.props)) err(i, `props[${j}]: unknown type "${p.type}"`);
    if (!inCanvas(p.x, 1920) || !inCanvas(p.y, 1080)) warn(i, `props[${j}] (${p.type}) far outside canvas`);
    if (p.y > 780 && p.y < 1080 && !p.to) warn(i, `props[${j}] (${p.type}) y=${p.y} may collide with the subtitle band`);
    if (p.anim && !cat.propAnims.includes(p.anim)) err(i, `props[${j}]: unknown anim "${p.anim}"`);
    if (p.to && (typeof p.to.x !== 'number' || typeof p.to.y !== 'number')) err(i, `props[${j}].to needs x and y`);
  });
  if ((s.props ?? []).length > 10) warn(i, 'more than 10 props – keep scenes simple');

  (s.labels ?? []).forEach((l, j) => {
    if (!l.text || l.x === undefined || l.y === undefined) err(i, `labels[${j}] needs text, x, y`);
  });

  const hasMotion =
    (ch && ((ch.moves ?? []).length > 0 || !['idle'].includes(ch.action ?? 'idle'))) ||
    (s.props ?? []).some((p) => p.to || (p.anim && p.anim !== 'none') || p.type === 'rocket' || p.type === 'wind_turbine');
  if (!hasMotion) warn(i, 'no visible motion – add an action, prop anim or camera move');
  if (!ch && !(s.props ?? []).length) warn(i, 'no character and no props – scene may feel empty');
});

if (warns.length) console.log('Warnings:\n  ' + warns.join('\n  '));
if (errors.length) {
  console.error('Errors:\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log(`script.json OK – ${script.scenes.length} scenes`);
