import type {Scene, ScriptFile} from '../types';

export const estimateDuration = (text: string) =>
  Math.max(3, text.trim().split(/\s+/).length * 0.42 + 0.8);

export const sceneSeconds = (s: Scene) => s.durationSec ?? estimateDuration(s.text);

export interface SceneTiming {
  start: number;   // narration start frame
  base: number;    // narration length in frames
  lead: number;    // frames the scene starts early to crossfade in
  from: number;    // sequence start frame
  duration: number;
}

export const layout = (script: ScriptFile): SceneTiming[] => {
  const {fps, transitionFrames = 10} = script.meta;
  let cursor = 0;
  return script.scenes.map((s, i) => {
    const base = Math.max(1, Math.round(sceneSeconds(s) * fps));
    const lead = i > 0 && (s.transition ?? 'fade') !== 'none' ? transitionFrames : 0;
    const item = {start: cursor, base, lead, from: cursor - lead, duration: base + lead};
    cursor += base;
    return item;
  });
};

export const totalFrames = (script: ScriptFile) => {
  const l = layout(script);
  const last = l[l.length - 1];
  return last ? last.start + last.base : 1;
};
