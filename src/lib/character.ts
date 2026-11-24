import type {Action, CharacterSpec, CharKey, Facing, Mood} from '../types';
import {clamp, easeInOut, lerp} from './math';
import {lerpPose, poseFor} from './poses';
import type {Pose} from '../types';

export interface ResolvedChar {
  x: number;
  y: number;
  scale: number;
  facing: Facing;
  action: Action;
  mood: Mood;
  talking: boolean;
  pose: Pose;
}

interface FullKey {
  at: number; x: number; y: number; scale: number;
  action: Action; mood: Mood; facing: Facing; facingAuto: boolean; talking: boolean;
}

const isLoco = (a: Action) => a === 'walk' || a === 'run';

const buildKeys = (spec: CharacterSpec): FullKey[] => {
  const first: FullKey = {
    at: 0,
    x: spec.x ?? 600,
    y: spec.y ?? 0,
    scale: spec.scale ?? 1.6,
    action: spec.action ?? 'idle',
    mood: spec.mood ?? 'neutral',
    facing: spec.facing ?? 'right',
    facingAuto: spec.facing === undefined,
    talking: spec.talking ?? true,
  };
  const keys: FullKey[] = [first];
  const moves = [...(spec.moves ?? [])].sort((a: CharKey, b: CharKey) => (a.at ?? 0) - (b.at ?? 0));
  for (const m of moves) {
    const prev = keys[keys.length - 1];
    keys.push({
      at: m.at ?? prev.at + 1,
      x: m.x ?? prev.x,
      y: m.y ?? prev.y,
      scale: m.scale ?? prev.scale,
      action: m.action ?? prev.action,
      mood: m.mood ?? prev.mood,
      facing: m.facing ?? prev.facing,
      facingAuto: m.facing === undefined ? prev.facingAuto : false,
      talking: m.talking ?? prev.talking,
    });
  }
  return keys;
};

export const resolveCharacter = (spec: CharacterSpec, t: number): ResolvedChar => {
  const keys = buildKeys(spec);
  let idx = 0;
  for (let i = 0; i < keys.length; i++) if (keys[i].at <= t) idx = i;
  const cur = keys[idx];
  const next = keys[idx + 1];
  const prev = keys[idx - 1];

  let x = cur.x, y = cur.y, scale = cur.scale;
  let facing = cur.facing;
  if (next) {
    const raw = clamp((t - cur.at) / Math.max(0.001, next.at - cur.at));
    const k = isLoco(cur.action) ? raw : easeInOut(raw);
    x = lerp(cur.x, next.x, k);
    y = lerp(cur.y, next.y, k);
    scale = lerp(cur.scale, next.scale, k);
    if (cur.facingAuto && isLoco(cur.action) && next.x !== cur.x) {
      facing = next.x > cur.x ? 'right' : 'left';
    }
  }

  const blend = idx === 0 ? 1 : easeInOut(clamp((t - cur.at) / 0.3));
  const poseNow = poseFor(cur.action, t);
  const pose = prev && blend < 1 ? lerpPose(poseFor(prev.action, t), poseNow, blend) : poseNow;

  return {x, y, scale, facing, action: cur.action, mood: cur.mood, talking: cur.talking, pose};
};

/** Mouth openness 0..1 – syllable-like flapping with small pauses. */
export const mouthOpenAt = (t: number): number => {
  const gate = Math.sin(t * 3.1) > -0.55 ? 1 : 0;
  return gate * Math.abs(Math.sin(t * 11.5)) * (0.55 + 0.45 * Math.sin(t * 4.3));
};
